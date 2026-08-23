import React, {
  useState, useRef, useCallback, useEffect, useMemo
} from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../../stores/useStore'

/**
 * RakhiCeremony — Fully fixed drag-to-tie interaction.
 *
 * Architecture:
 * - Single wrapper div positioned absolutely at the RAKHI CENTER using
 *   top/left set imperatively. NO framer-motion x/y on the draggable element.
 * - pointer events + rAF for 60fps movement, zero React state during drag.
 * - Separate "tied" image permanently on the wrist after completion.
 */

// ── Wrist target (% of image container) ──────────────────────────────
// Tweak xPercent / yPercent if you want to shift the snap point on your photo
const WRIST = {
  xPercent: 36,   // brother's left wrist horizontal %
  yPercent: 38,   // brother's left wrist vertical %
  snapRadius: 90, // px – distance to trigger magnetic pull
}

const RAKHI_SIZE = 240 // px – desktop size

export default function RakhiCeremony() {
  const rakhiTied    = useStore((s) => s.rakhiTied)
  const tieRakhi     = useStore((s) => s.tieRakhi)
  const setScene     = useStore((s) => s.setCurrentScene)
  const stage        = useStore((s) => s.ceremonyStage)
  const dragInitPos  = useStore((s) => s.rakhiDragPosition)

  // UI phases: 'idle' | 'dragging' | 'snapping' | 'tied' | 'success'
  const [phase,        setPhase]        = useState('idle')
  const [nearWrist,    setNearWrist]    = useState(false)
  const [showFireworks, setShowFireworks] = useState(false)
  const [showSuccess,  setShowSuccess]  = useState(false)
  const [showArrow,    setShowArrow]    = useState(true)

  // ── DOM refs ─────────────────────────────────────────────────────────
  const containerRef   = useRef(null)  // outer scene container
  const imgRef         = useRef(null)  // photo container
  const rakhiWrapRef   = useRef(null)  // the draggable wrapper div
  const rafRef         = useRef(null)

  // ── Drag state refs (never trigger re-render during drag) ────────────
  const isDragging     = useRef(false)
  const pointerStart   = useRef({ x: 0, y: 0 })   // pointer px at dragstart
  const elemStart      = useRef({ x: 0, y: 0 })   // elem center px at dragstart
  const currentPos     = useRef({ x: 0, y: 0 })   // current elem center px
  const prevPointerX   = useRef(0)
  const nearRef        = useRef(false)

  // ── Measure helpers ──────────────────────────────────────────────────
  const getWristPx = useCallback(() => {
    const img = imgRef.current
    if (!img) return null
    const r = img.getBoundingClientRect()
    return {
      x: r.left + r.width  * (WRIST.xPercent / 100),
      y: r.top  + r.height * (WRIST.yPercent  / 100),
    }
  }, [])

  /** Returns the center position of the Rakhi rest (absolute px in viewport) */
  const getRakhiRestPx = useCallback(() => {
    const c = containerRef.current
    if (!c) return { x: window.innerWidth / 2, y: window.innerHeight * 0.30 }
    const r = c.getBoundingClientRect()
    return {
      x: r.left + r.width / 2,
      y: r.top  + r.height * 0.30,
    }
  }, [])

  /** Move the Rakhi wrapper so its center is at (cx, cy) in viewport px. */
  const setRakhiCenter = useCallback((cx, cy, rot = 0, scale = 1) => {
    const el = rakhiWrapRef.current
    if (!el) return
    el.style.left      = `${cx - RAKHI_SIZE / 2}px`
    el.style.top       = `${cy - RAKHI_SIZE / 2}px`
    el.style.transform = `rotate(${rot}deg) scale(${scale})`
  }, [])

  // ── Initialize Rakhi at its rest position ────────────────────────────
  useEffect(() => {
    if (rakhiTied) return
    const rest = getRakhiRestPx()
    currentPos.current = rest
    setRakhiCenter(rest.x, rest.y)
  }, [getRakhiRestPx, setRakhiCenter, rakhiTied])

  // ── Handle-off from WishesWall (user already holding pointer) ────────
  useEffect(() => {
    if (stage === 5 && !rakhiTied && phase === 'idle') {
      const rest = getRakhiRestPx()
      currentPos.current = rest
      pointerStart.current = { x: dragInitPos.x, y: dragInitPos.y }
      elemStart.current    = { ...rest }
      prevPointerX.current = dragInitPos.x
      isDragging.current   = true
      setPhase('dragging')
      setShowArrow(false)
    }
  }, [stage, rakhiTied, phase, getRakhiRestPx, dragInitPos])

  // ── Trigger the final snap / tying animation ─────────────────────────
  const triggerSnap = useCallback(() => {
    if (phase === 'snapping' || rakhiTied) return
    isDragging.current = false
    setPhase('snapping')
    setNearWrist(false)
    nearRef.current = false

    const wrist = getWristPx()
    if (!wrist) return

    const startX = currentPos.current.x
    const startY = currentPos.current.y
    const DURATION = 650 // ms
    const t0 = performance.now()

    ;(function animate(now) {
      const t  = Math.min((now - t0) / DURATION, 1)
      const e  = 1 - Math.pow(1 - t, 3)   // ease-out cubic
      const cx = startX + (wrist.x - startX) * e
      const cy = startY + (wrist.y - startY) * e
      const rot   = -15 * e
      const scale = 1 - 0.05 * e

      currentPos.current = { x: cx, y: cy }
      setRakhiCenter(cx, cy, rot, scale)

      if (t < 1) {
        requestAnimationFrame(animate)
      } else {
        // Done snapping
        tieRakhi()
        setPhase('tied')
        useStore.getState().setMusicVolume(0.4)
        setTimeout(() => {
          setShowFireworks(true)
          setTimeout(() => setShowSuccess(true), 700)
          setTimeout(() => useStore.getState().setMusicVolume(0.25), 4000)
        }, 400)
      }
    })(performance.now())
  }, [phase, rakhiTied, getWristPx, setRakhiCenter, tieRakhi])

  // ── Pointer Down (grab the Rakhi) ────────────────────────────────────
  const onPointerDown = useCallback((e) => {
    if (rakhiTied || phase === 'snapping') return
    e.preventDefault()
    e.stopPropagation()

    // Capture so we keep events even if pointer leaves element
    e.currentTarget.setPointerCapture(e.pointerId)

    pointerStart.current = { x: e.clientX, y: e.clientY }
    elemStart.current    = { ...currentPos.current }
    prevPointerX.current = e.clientX
    isDragging.current   = true
    setPhase('dragging')
    setShowArrow(false)
    useStore.getState().setMusicVolume(0.15)
  }, [rakhiTied, phase])

  // ── rAF-driven pointer move ───────────────────────────────────────────
  const onPointerMove = useCallback((e) => {
    if (!isDragging.current) return
    e.preventDefault()

    const clientX = e.clientX
    const clientY = e.clientY

    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      const dx = clientX - pointerStart.current.x
      const dy = clientY - pointerStart.current.y

      let cx = elemStart.current.x + dx
      let cy = elemStart.current.y + dy
      let rot   = 0
      let scale = 1.1

      // ── Magnetic pull toward wrist ──
      const wrist = getWristPx()
      if (wrist) {
        const dist = Math.hypot(cx - wrist.x, cy - wrist.y)
        const pullZone = WRIST.snapRadius * 2.5

        if (dist < pullZone) {
          const t = 1 - (dist / pullZone)
          const pull = t * 0.5
          cx = cx + (wrist.x - cx) * pull
          cy = cy + (wrist.y - cy) * pull
          rot = -15 * t
          scale = 1.1 - 0.1 * t

          if (!nearRef.current && dist < WRIST.snapRadius * 1.4) {
            nearRef.current = true
            setNearWrist(true)
          }
        } else {
          // Subtle tilt from movement speed
          const moveDelta = clientX - prevPointerX.current
          rot = Math.max(-12, Math.min(12, moveDelta * 0.5))

          if (nearRef.current) {
            nearRef.current = false
            setNearWrist(false)
          }
        }
      }

      prevPointerX.current = clientX
      currentPos.current   = { x: cx, y: cy }
      setRakhiCenter(cx, cy, rot, scale)
    })
  }, [getWristPx, setRakhiCenter])

  // ── Pointer Up (drop) ─────────────────────────────────────────────────
  const onPointerUp = useCallback((e) => {
    if (!isDragging.current) return
    isDragging.current = false
    if (rafRef.current) cancelAnimationFrame(rafRef.current)

    const wrist = getWristPx()
    if (wrist) {
      const dist = Math.hypot(
        currentPos.current.x - wrist.x,
        currentPos.current.y - wrist.y
      )
      if (dist < WRIST.snapRadius) {
        triggerSnap()
        return
      }
    }

    // Missed – spring back to rest
    const startX = currentPos.current.x
    const startY = currentPos.current.y
    const rest   = getRakhiRestPx()
    const DURATION = 480
    const t0 = performance.now()

    ;(function springBack(now) {
      const t  = Math.min((now - t0) / DURATION, 1)
      const e  = 1 - Math.pow(1 - t, 3)
      const cx = startX + (rest.x - startX) * e
      const cy = startY + (rest.y - startY) * e
      currentPos.current = { x: cx, y: cy }
      setRakhiCenter(cx, cy, 0, 1)
      if (t < 1) requestAnimationFrame(springBack)
      else {
        setPhase('idle')
        setShowArrow(true)
      }
    })(performance.now())
  }, [getWristPx, triggerSnap, getRakhiRestPx, setRakhiCenter])

  // ── Global pointer listeners (window) ────────────────────────────────
  useEffect(() => {
    const moveOpts = { passive: false }
    window.addEventListener('pointermove', onPointerMove, moveOpts)
    window.addEventListener('pointerup',   onPointerUp)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup',   onPointerUp)
    }
  }, [onPointerMove, onPointerUp])

  // Prevent page scroll on touch during drag
  useEffect(() => {
    const prevent = (e) => { if (isDragging.current) e.preventDefault() }
    document.addEventListener('touchmove', prevent, { passive: false })
    return () => document.removeEventListener('touchmove', prevent)
  }, [])

  // Re-position rakhi on window resize
  useEffect(() => {
    const onResize = () => {
      if (!isDragging.current && !rakhiTied && phase === 'idle') {
        const rest = getRakhiRestPx()
        currentPos.current = rest
        setRakhiCenter(rest.x, rest.y)
      }
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [rakhiTied, phase, getRakhiRestPx, setRakhiCenter])

  // ── Fireworks data (stable, no re-creates) ────────────────────────────
  const COLORS = ['#C9A84C', '#E8C55A', '#8B2040', '#D4A843', '#FF9900', '#6B1D30', '#E8D5B5']
  const fireworks = useMemo(() =>
    Array.from({ length: 60 }).map((_, i) => {
      const burst = i % 4
      const angle = (i / 15) * 360
      return {
        id: i, burst,
        color: COLORS[i % COLORS.length],
        angle,
        dist: 70 + (i % 12) * 14,
        size: 5 + (i % 5),
        dur: 1.2 + (i % 8) * 0.1,
        delay: burst * 0.18 + (i % 6) * 0.04,
      }
    }), [])

  const BURST_POS = [
    { x: '22%', y: '18%' },
    { x: '78%', y: '15%' },
    { x: '18%', y: '58%' },
    { x: '80%', y: '52%' },
  ]

  const rakhiHalfSize = RAKHI_SIZE / 2

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        touchAction: 'none',
        userSelect: 'none',
        background: 'transparent',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        position: 'relative'
      }}
    >
      {/* ── Title ───────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          width: '100%',
          textAlign: 'center',
          zIndex: 5,
          pointerEvents: 'none',
          marginTop: 'clamp(2rem, 5vh, 4rem)',
          flexShrink: 0
        }}
      >
        <h2 style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: 'clamp(1rem, 2.8vw, 1.5rem)',
          fontWeight: 700,
          background: 'linear-gradient(135deg, #D4A843, #EBB432, #D4A843)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '0.05em',
          margin: 0,
        }}>
          Tie the Rakhi
        </h2>
        {!rakhiTied && (
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(0.8rem, 1.8vw, 1rem)',
            fontStyle: 'italic',
            color: '#5B0E2D',
            opacity: 0.85,
            marginTop: '0.25rem',
            margin: '0.25rem 0 0',
          }}>
            Drag the Rakhi to his left wrist
          </p>
        )}
      </motion.div>

      {/* ── Draggable Rakhi ──────────────────────────────────────────── */}
      {!rakhiTied && (
        <>
          {/*
            This is positioned ABSOLUTELY with top/left set imperatively.
            We NEVER use framer-motion x/y on this element to avoid conflicts.
          */}
          <div
            ref={rakhiWrapRef}
            onPointerDown={onPointerDown}
            style={{
              position: 'absolute',
              width:  RAKHI_SIZE,
              height: RAKHI_SIZE,
              cursor: isDragging.current ? 'grabbing' : 'grab',
              touchAction: 'none',
              zIndex: 20,
              willChange: 'left, top, transform',
              // start off-screen until useEffect places it correctly
              left: '-9999px',
              top:  '-9999px',
            }}
          >
            {/* Soft ambient shadow beneath Rakhi */}
            <div style={{
              position: 'absolute',
              bottom: -18,
              left: '10%',
              width: '80%',
              height: 28,
              borderRadius: '50%',
              background: 'radial-gradient(ellipse, rgba(91,14,45,0.35) 0%, transparent 70%)',
              filter: 'blur(6px)',
              pointerEvents: 'none',
            }} />

            {/* Near-wrist glow ring */}
            {nearWrist && (
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                style={{
                  position: 'absolute',
                  inset: -16,
                  borderRadius: '50%',
                  border: '2px solid rgba(212,168,67,0.7)',
                  boxShadow: '0 0 20px rgba(212,168,67,0.5)',
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* The Rakhi image — no black background */}
            <motion.img
              src="/rakhi-transparent.png"
              alt="Rakhi"
              draggable={false}
              animate={phase === 'idle' ? {
                y: [0, -10, 0],
                rotate: [-1.5, 1.5, -1.5],
              } : {}}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                pointerEvents: 'none',
                display: 'block',
                // 2.5D premium look
                filter: nearWrist
                  ? 'drop-shadow(0 0 18px rgba(212,168,67,0.8)) drop-shadow(0 8px 24px rgba(0,0,0,0.45))'
                  : 'drop-shadow(0 8px 20px rgba(0,0,0,0.4)) drop-shadow(0 2px 6px rgba(91,14,45,0.3))',
                transition: 'filter 0.35s ease',
              }}
            />

            {/* Subtle highlight sweep overlay */}
            <div style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 55%)',
              pointerEvents: 'none',
            }} />
          </div>

          {/* ── Directional guide arrow (idle only) ────────────────── */}
          {showArrow && phase === 'idle' && (
            <ArrowGuide
              containerRef={containerRef}
              imgRef={imgRef}
              rakhiSize={RAKHI_SIZE}
            />
          )}

          {/* ── Wrist proximity glow (in image layer) ──────────────── */}
          {nearWrist && (
            <WristGlow imgRef={imgRef} />
          )}
        </>
      )}

      {/* ── Hands photograph ────────────────────────────────────────── */}
      <motion.div
        ref={imgRef}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
        style={{
          width: '100%',
          flex: 1,
          zIndex: 2,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Top fade into background */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: '100px',
          background: 'linear-gradient(to bottom, #FFFDF8, transparent)',
          zIndex: 4, pointerEvents: 'none',
        }} />
        {/* Side fades */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, rgba(255,253,248,0.55) 0%, transparent 10%, transparent 90%, rgba(255,253,248,0.55) 100%)',
          zIndex: 4, pointerEvents: 'none',
        }} />

        <img
          src="/rakhi-hands.jpg"
          alt="Hands for tying rakhi"
          draggable={false}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 28%',
            display: 'block',
          }}
        />

        {/* ── Rakhi permanently on wrist after tying ────────────────── */}
        {rakhiTied && (
          <motion.div
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, type: 'spring', stiffness: 140, damping: 14 }}
            style={{
              position: 'absolute',
              left:   `${WRIST.xPercent}%`,
              top:    `${WRIST.yPercent}%`,
              transform: 'translate(-50%, -50%) rotate(-15deg)',
              zIndex: 5,
              pointerEvents: 'none',
            }}
          >
            <img
              src="/rakhi-transparent.png"
              alt="Rakhi tied on wrist"
              draggable={false}
              style={{
                width: '160px',
                height: '160px',
                objectFit: 'contain',
                display: 'block',
                filter: 'drop-shadow(0 6px 16px rgba(0,0,0,0.45)) drop-shadow(0 0 12px rgba(212,168,67,0.5))',
              }}
            />
            {/* Ambient golden glow */}
            <div style={{
              position: 'absolute', inset: -24, borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(212,168,67,0.35) 0%, transparent 70%)',
              zIndex: -1,
            }} />

            {/* Thread wrap SVG */}
            <svg
              style={{
                position: 'absolute',
                left: -40, top: -30,
                width: 240, height: 200,
                overflow: 'visible',
                pointerEvents: 'none',
                zIndex: 6,
              }}
              viewBox="0 0 240 200"
            >
              <motion.path
                d="M 30 110 Q 120 82 210 110 Q 235 122 210 138 Q 120 162 30 138 Q 8 126 30 110"
                fill="none"
                stroke="#7B1E2B"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.75 }}
                transition={{ duration: 1.1, delay: 0.15, ease: 'easeInOut' }}
              />
              <motion.path
                d="M 32 113 Q 120 86 208 113"
                fill="none"
                stroke="#C99A2E"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.65 }}
                transition={{ duration: 0.85, delay: 0.45, ease: 'easeInOut' }}
              />
            </svg>
          </motion.div>
        )}
      </motion.div>

      {/* ── Fireworks ───────────────────────────────────────────────── */}
      <AnimatePresence>
        {showFireworks && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute', inset: 0,
              zIndex: 18, pointerEvents: 'none', overflow: 'hidden',
            }}
          >
            {BURST_POS.map((bp, bi) => (
              <div
                key={bi}
                style={{ position: 'absolute', left: bp.x, top: bp.y }}
              >
                {fireworks.filter((f) => f.burst === bi).map((f) => (
                  <motion.div
                    key={f.id}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{
                      x: Math.cos((f.angle * Math.PI) / 180) * f.dist,
                      y: Math.sin((f.angle * Math.PI) / 180) * f.dist,
                      opacity: 0,
                      scale: 0.2,
                    }}
                    transition={{
                      duration: f.dur,
                      delay: f.delay,
                      ease: [0.15, 0.9, 0.35, 1],
                    }}
                    style={{
                      position: 'absolute',
                      width: f.size, height: f.size,
                      borderRadius: f.id % 3 === 0 ? '50%' : '2px',
                      background: f.color,
                      boxShadow: `0 0 ${f.size + 2}px ${f.color}`,
                    }}
                  />
                ))}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Success overlay ─────────────────────────────────────────── */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            style={{
              position: 'absolute', inset: 0,
              zIndex: 30,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(255,253,248,0.12)',
              backdropFilter: 'blur(3px)',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, type: 'spring', stiffness: 110 }}
              style={{
                padding: 'clamp(1.8rem, 5vw, 3rem) clamp(2rem, 6vw, 4rem)',
                background: 'rgba(255,253,248,0.96)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(212,168,67,0.5)',
                borderRadius: '28px',
                textAlign: 'center',
                boxShadow: '0 24px 70px rgba(91,14,45,0.22), 0 0 60px rgba(212,168,67,0.12)',
                maxWidth: 'min(430px, 88vw)',
              }}
            >
              {/* Decorative top thread */}
              <div style={{
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #D4A843 30%, #7B1E2B 50%, #D4A843 70%, transparent)',
                borderRadius: '2px',
                marginBottom: '1.4rem',
              }} />

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                style={{
                  fontFamily: "'Cinzel Decorative', serif",
                  fontSize: 'clamp(1.4rem, 4vw, 2.1rem)',
                  color: '#5B0E2D',
                  margin: 0,
                  lineHeight: 1.3,
                }}
              >
                Rakhi Tied ❤️
              </motion.p>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                style={{
                  height: '1px',
                  background: 'linear-gradient(90deg, transparent, #D4A843, transparent)',
                  margin: '1.2rem auto',
                  width: '75%',
                }}
              />

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: 'italic',
                  fontSize: 'clamp(1rem, 2.8vw, 1.3rem)',
                  color: '#7B1E2B',
                  margin: 0,
                  lineHeight: 1.7,
                }}
              >
                Some bonds are tied forever.
              </motion.p>

              <motion.button
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2, type: 'spring', stiffness: 120 }}
                whileHover={{ scale: 1.06, boxShadow: '0 8px 24px rgba(212,168,67,0.45)' }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setScene(5)}
                style={{
                  marginTop: '1.8rem',
                  padding: '0.7rem 2.6rem',
                  background: 'linear-gradient(135deg, #7B1E2B 0%, #5B0E2D 100%)',
                  border: '1px solid rgba(212,168,67,0.45)',
                  borderRadius: '30px',
                  color: '#F8E8C0',
                  fontFamily: "'Cinzel Decorative', serif",
                  fontSize: '0.85rem',
                  letterSpacing: '0.07em',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.28)',
                }}
              >
                Continue →
              </motion.button>

              {/* Decorative bottom thread */}
              <div style={{
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #7B1E2B 30%, #D4A843 50%, #7B1E2B 70%, transparent)',
                borderRadius: '2px',
                marginTop: '1.4rem',
              }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Directional guide arrow ───────────────────────────────────────────
function ArrowGuide({ containerRef, imgRef, rakhiSize }) {
  const [path, setPath] = useState(null)
  const [labelY, setLabelY] = useState(0)

  useEffect(() => {
    function compute() {
      const cont = containerRef.current
      const img  = imgRef.current
      if (!cont || !img) return

      const cr = cont.getBoundingClientRect()
      const ir = img.getBoundingClientRect()

      // Rakhi center (relative to container)
      const rakhiCx = cr.width / 2
      const rakhiCy = cr.height * 0.30

      // Wrist center (relative to container)
      const wristCx = (ir.left - cr.left) + ir.width  * (WRIST.xPercent / 100)
      const wristCy = (ir.top  - cr.top)  + ir.height * (WRIST.yPercent / 100)

      // Start arrow just below rakhi
      const startX = rakhiCx
      const startY = rakhiCy + rakhiSize / 2 + 20

      // Control point
      const cpX = (startX + wristCx) / 2 + 50
      const cpY = (startY + wristCy) / 2 - 30

      setPath(`M ${startX} ${startY} Q ${cpX} ${cpY} ${wristCx} ${wristCy}`)
      setLabelY(startY + 30)
    }

    compute()
    window.addEventListener('resize', compute)
    return () => window.removeEventListener('resize', compute)
  }, [containerRef, imgRef, rakhiSize])

  if (!path) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ delay: 1.8, duration: 0.8 }}
      style={{
        position: 'absolute', inset: 0,
        zIndex: 10, pointerEvents: 'none',
      }}
    >
      <svg
        width="100%" height="100%"
        style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
      >
        <defs>
          <marker
            id="arrow-head"
            markerWidth="10" markerHeight="7"
            refX="9" refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="rgba(212,168,67,0.8)" />
          </marker>
        </defs>

        <motion.path
          d={path}
          fill="none"
          stroke="rgba(212,168,67,0.65)"
          strokeWidth="1.8"
          strokeDasharray="9 6"
          markerEnd="url(#arrow-head)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 2, ease: 'easeInOut' }}
        />
      </svg>

      <motion.p
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: 'absolute',
          top: labelY,
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: 'italic',
          fontSize: 'clamp(0.8rem, 1.8vw, 1rem)',
          color: '#C99A2E',
          whiteSpace: 'nowrap',
          textShadow: '0 1px 8px rgba(255,255,255,0.9)',
          margin: 0,
        }}
      >
        Drag the Rakhi to his wrist →
      </motion.p>
    </motion.div>
  )
}

// ── Wrist proximity glow indicator ───────────────────────────────────
function WristGlow({ imgRef }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: [0.4, 0.85, 0.4], scale: [0.85, 1.15, 0.85] }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        height: '60%',
        zIndex: 3,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: `${WRIST.xPercent}%`,
          top:  `${WRIST.yPercent}%`,
          transform: 'translate(-50%, -50%)',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212,168,67,0.55) 0%, transparent 68%)',
          boxShadow: '0 0 30px rgba(212,168,67,0.4)',
        }}
      />
    </motion.div>
  )
}
