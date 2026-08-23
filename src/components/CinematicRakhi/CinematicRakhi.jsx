import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useFrameSequence from '../../hooks/useFrameSequence'

/**
 * CinematicRakhi — Premium Rakhi hero/reveal with cinematic formation animation.
 *
 * Uses the pre-rendered 250-frame JPG sequence for realistic 3D appearance.
 * Employs mix-blend-mode: screen to remove the black background of the JPGs.
 *
 * 5-stage formation sequence:
 *   1. Darkness — warm golden particles on dark background
 *   2. Threads enter from left/right edges
 *   3. Medallion (frame sequence) fades in with screen blending
 *   4. Threads connect to medallion, beads appear
 *   5. Transitions to interactive idle
 */

export default function CinematicRakhi({ onComplete }) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  
  const {
    seek,
    ready,
    progress,
    playbackProgress,
  } = useFrameSequence(canvasRef)

  const [fadeOut, setFadeOut] = useState(false)
  const [stage, setStage] = useState(-1) // -1=intro, 0=dark, 1=threads, 2=medallion, 3=connection, 4=complete, 5=idle

  // Interaction state
  const isDragging = useRef(false)
  const startX = useRef(0)
  const startProgress = useRef(0)

  // Ensure we redraw when stage changes to guarantee visibility
  useEffect(() => {
    if (ready && stage >= 2) {
      seek(playbackProgress)
    }
  }, [stage, ready, seek, playbackProgress])

  // Start sequence when frames are ready
  useEffect(() => {
    if (ready) {
      seek(0) // Draw first frame
      const timers = []
      timers.push(setTimeout(() => setStage(0), 4500))   // clear intro, go dark
      timers.push(setTimeout(() => setStage(1), 5000))   // threads enter
      timers.push(setTimeout(() => setStage(2), 7000))   // medallion
      timers.push(setTimeout(() => setStage(3), 8700))   // connection
      timers.push(setTimeout(() => setStage(4), 9900))   // complete
      timers.push(setTimeout(() => setStage(5), 11300))  // idle
      return () => timers.forEach(clearTimeout)
    }
  }, [ready, seek])

  // Drag handlers for 360 dial
  const handlePointerDown = useCallback((e) => {
    if (stage < 5) return
    isDragging.current = true
    startX.current = e.clientX
    startProgress.current = playbackProgress
    e.target.setPointerCapture(e.pointerId)
  }, [stage, playbackProgress])

  const handlePointerMove = useCallback((e) => {
    if (!isDragging.current) return
    const deltaX = e.clientX - startX.current
    // Sensitivity: sweeping across the screen rotates it roughly once
    const rawP = startProgress.current + (deltaX / window.innerWidth)
    // Wrap around 0-1
    const p = (rawP % 1 + 1) % 1
    seek(p)
  }, [seek])

  const handlePointerUp = useCallback((e) => {
    isDragging.current = false
    e.target.releasePointerCapture(e.pointerId)
  }, [])

  // Prevent scroll/zoom on touch
  useEffect(() => {
    const prevent = (e) => { if (isDragging.current) e.preventDefault() }
    const preventWheel = (e) => { if (containerRef.current?.contains(e.target)) e.preventDefault() }
    document.addEventListener('touchmove', prevent, { passive: false })
    document.addEventListener('wheel', preventWheel, { passive: false })
    return () => {
      document.removeEventListener('touchmove', prevent)
      document.removeEventListener('wheel', preventWheel)
    }
  }, [])

  const handleNext = useCallback(() => {
    setFadeOut(true)
    setTimeout(() => onComplete?.(), 700)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!fadeOut && (
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            background: '#0A0A0C',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* ── Stage -1: Intro Text ── */}
          <AnimatePresence>
            {stage === -1 && ready && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.8 } }}
                transition={{ duration: 1 }}
                style={{
                  position: 'absolute',
                  zIndex: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="200" height="40" viewBox="0 0 200 40" style={{ marginBottom: '1rem', overflow: 'visible' }}>
                  <motion.path
                    d="M 10 20 Q 50 0 100 20 T 190 20"
                    fill="none"
                    stroke="#D4A843"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />
                  <motion.circle
                    cx="190" cy="20" r="3" fill="#FFF"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
                    transition={{ duration: 1, delay: 1.8 }}
                  />
                </svg>
                <motion.h2
                  initial={{ opacity: 0, y: 10, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 1.5, delay: 1.5, ease: 'easeOut' }}
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                    color: '#D4A843',
                    fontWeight: 400,
                    fontStyle: 'italic',
                    letterSpacing: '0.05em',
                    textShadow: '0 0 20px rgba(212, 168, 67, 0.4)'
                  }}
                >
                  Threads that never break
                </motion.h2>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Stage 0/1: Warm ambient glow backdrop ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: stage >= 1 ? 0.6 : 0 }}
            transition={{ duration: 2 }}
            style={{
              position: 'absolute',
              width: '60vmin',
              height: '60vmin',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(201, 168, 76, 0.15) 0%, rgba(139, 100, 20, 0.05) 50%, transparent 70%)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />

          {/* ── Stage 1: Threads from left ── */}
          <motion.div
            initial={{ x: '-100vw', opacity: 0 }}
            animate={{
              x: stage >= 1 ? '-10%' : '-100vw',
              opacity: stage >= 4 ? 0 : stage >= 1 ? 1 : 0,
            }}
            transition={{ duration: 2.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              position: 'absolute',
              left: 0,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              pointerEvents: 'none',
              width: '50%',
            }}
          >
            <svg width="100%" height="60" viewBox="0 0 500 60" style={{ overflow: 'visible', width: '100%' }} preserveAspectRatio="none">
              <motion.path
                d="M0,25 Q100,15 200,28 Q300,38 400,25 Q450,20 500,30"
                fill="none"
                stroke="#8B2040"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: stage >= 1 ? 1 : 0 }}
                transition={{ duration: 2.5, delay: 0.2, ease: 'easeOut' }}
              />
              <motion.path
                d="M0,35 Q120,45 220,32 Q320,22 420,35 Q460,38 500,30"
                fill="none"
                stroke="#C9A84C"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: stage >= 1 ? 1 : 0 }}
                transition={{ duration: 2.5, delay: 0.4, ease: 'easeOut' }}
              />
              {stage >= 3 && [0.3, 0.5, 0.7, 0.9].map((t, i) => (
                <motion.circle
                  key={`lb-${i}`}
                  cx={t * 500}
                  cy={28 + Math.sin(t * 6) * 5}
                  r="4"
                  fill="#D4A843"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 0.9, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                />
              ))}
            </svg>
          </motion.div>

          {/* ── Stage 1: Threads from right ── */}
          <motion.div
            initial={{ x: '100vw', opacity: 0 }}
            animate={{
              x: stage >= 1 ? '10%' : '100vw',
              opacity: stage >= 4 ? 0 : stage >= 1 ? 1 : 0,
            }}
            transition={{ duration: 2.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              position: 'absolute',
              right: 0,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              pointerEvents: 'none',
              width: '50%',
            }}
          >
            <svg width="100%" height="60" viewBox="0 0 500 60" style={{ overflow: 'visible', transform: 'scaleX(-1)', width: '100%' }} preserveAspectRatio="none">
              <motion.path
                d="M0,25 Q100,15 200,28 Q300,38 400,25 Q450,20 500,30"
                fill="none"
                stroke="#8B2040"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: stage >= 1 ? 1 : 0 }}
                transition={{ duration: 2.5, delay: 0.2, ease: 'easeOut' }}
              />
              <motion.path
                d="M0,35 Q120,45 220,32 Q320,22 420,35 Q460,38 500,30"
                fill="none"
                stroke="#C9A84C"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: stage >= 1 ? 1 : 0 }}
                transition={{ duration: 2.5, delay: 0.4, ease: 'easeOut' }}
              />
              {stage >= 3 && [0.3, 0.5, 0.7, 0.9].map((t, i) => (
                <motion.circle
                  key={`rb-${i}`}
                  cx={t * 500}
                  cy={28 + Math.sin(t * 6) * 5}
                  r="4"
                  fill="#D4A843"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 0.9, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                />
              ))}
            </svg>
          </motion.div>

          {/* ── Stage 2+: Central 360 Dial Rakhi (Frame Sequence) ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{
              opacity: stage >= 2 ? 1 : 0,
              scale: stage >= 2 ? 1 : 0.92,
              y: stage >= 5 ? [0, -4, 0] : 0, // subtle idle float
            }}
            transition={{
              opacity: { duration: 1.2, ease: 'easeOut' },
              scale: { duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] },
              y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: stage >= 5 ? 'grab' : 'wait',
              touchAction: 'none', // Critical for preventing scroll during touch drag
            }}
          >
            {/* 
              mix-blend-mode: screen completely removes the black background 
              from the JPG sequence, making it look like a pure 3D object 
            */}
            <canvas
              ref={canvasRef}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                mixBlendMode: 'screen',
                pointerEvents: 'none',
              }}
            />
          </motion.div>

          {/* ── Soft shadow underneath ── */}
          {stage >= 4 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ duration: 1 }}
              style={{
                position: 'absolute',
                bottom: '18%',
                width: 'min(40vw, 300px)',
                height: '15px',
                borderRadius: '50%',
                background: 'radial-gradient(ellipse, rgba(201, 168, 76, 0.25) 0%, transparent 70%)',
                filter: 'blur(8px)',
                pointerEvents: 'none',
                zIndex: 3,
              }}
            />
          )}

          {/* ── Golden light sweep overlay ── */}
          {stage >= 2 && stage < 5 && (
            <motion.div
              initial={{ x: '-100vw' }}
              animate={{ x: '100vw' }}
              transition={{ duration: 2.5, delay: 0.5, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                top: '20%',
                left: 0,
                width: '30vw',
                height: '60%',
                background: 'linear-gradient(90deg, transparent, rgba(232, 197, 90, 0.15), transparent)',
                zIndex: 10,
                pointerEvents: 'none',
                transform: 'skewX(-20deg)',
              }}
            />
          )}

          {/* ── Golden Particles ── */}
          <div style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 6,
            overflow: 'hidden',
          }}>
            <GoldenParticles visible={stage >= 1} />
          </div>

          {/* ── Floating Diyas to hide diamond watermark ── */}
          {stage >= 1 && (
            <>
              <FloatingDiya position="left" />
              <FloatingDiya position="right" />
            </>
          )}

          {/* ── Loading indicator ── */}
          {!ready && (
            <div style={{
              position: 'absolute',
              zIndex: 10,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem',
            }}>
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
                fontStyle: 'italic',
                color: '#C9A84C',
                letterSpacing: '0.15em',
                opacity: 0.7,
              }}>
                Preparing your experience...
              </p>
              <div style={{
                width: '200px',
                height: '2px',
                background: 'rgba(201, 168, 76, 0.15)',
                borderRadius: '2px',
                overflow: 'hidden',
              }}>
                <motion.div
                  style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #C9A84C, #E8C55A)',
                    borderRadius: '2px',
                  }}
                  animate={{ width: `${progress * 100}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            </div>
          )}

          {/* ── Next button ── */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: stage >= 5 ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            onClick={handleNext}
            className="slideshow-nav-side next"
            aria-label="Next Slide"
            style={{
              zIndex: 20,
              pointerEvents: stage >= 5 ? 'auto' : 'none'
            }}
          >
            ›
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function GoldenParticles({ visible }) {
  const particles = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${10 + Math.random() * 80}%`,
      top: `${10 + Math.random() * 80}%`,
      size: 1.5 + Math.random() * 2,
      duration: 5 + Math.random() * 7,
      delay: Math.random() * 5,
      opacity: 0.1 + Math.random() * 0.2,
    }))
  }, [])

  if (!visible) return null

  return (
    <>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          style={{
            position: 'absolute',
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: '#C9A84C',
            boxShadow: `0 0 ${p.size * 3}px rgba(201, 168, 76, 0.3)`,
            pointerEvents: 'none',
          }}
          animate={{
            y: [0, -40 - Math.random() * 50, 0],
            opacity: [0, p.opacity, 0],
            scale: [0.3, 1, 0.3],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </>
  )
}

function FloatingDiya({ position = "right" }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, delay: 1 }}
      style={{
        position: 'absolute',
        bottom: '5.5rem',
        ...(position === 'right' ? { right: '7.5rem' } : { left: '7.5rem' }),
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      {/* Dark blocker behind diya to perfectly hide the watermark */}
      <div style={{
          position: 'absolute',
          width: '170px',
          height: '170px',
          background: 'radial-gradient(circle, rgba(10,10,12,1) 20%, rgba(10,10,12,0.7) 45%, transparent 70%)',
          zIndex: 0,
          pointerEvents: 'none',
      }} />

      {/* Flame */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          width: '35px',
          height: '52px',
          background: 'radial-gradient(ellipse at bottom, #FFF3B0, #FF9900, #FF4500)',
          borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
          boxShadow: '0 0 30px 12px rgba(255, 153, 0, 0.5), 0 0 60px 25px rgba(255, 69, 0, 0.3)',
          marginBottom: '-10px',
          zIndex: 2,
        }}
      />
      {/* Bowl */}
      <div
        style={{
          width: '95px',
          height: '38px',
          background: 'linear-gradient(135deg, #A0522D, #5C2E0B)',
          borderRadius: '0 0 40px 40px',
          boxShadow: 'inset 0 5px 10px rgba(0,0,0,0.6), 0 12px 25px rgba(0,0,0,0.8)',
          zIndex: 1,
          borderTop: '4px solid #CD853F',
        }}
      />
    </motion.div>
  )
}
