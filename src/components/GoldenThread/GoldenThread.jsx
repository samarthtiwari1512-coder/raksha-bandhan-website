import React, { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

/**
 * GoldenThread — A continuous golden silk thread visible as the user scrolls.
 *
 * Implemented as an SVG path that animates its stroke-dashoffset
 * based on scroll progress, creating a "drawing" effect.
 * The thread weaves across sections, reinforcing the Raksha Bandhan theme.
 */
export default function GoldenThread() {
  const containerRef = useRef(null)
  const [windowSize, setWindowSize] = useState({ w: 1200, h: 800 })

  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001,
  })

  // Window size tracking
  useEffect(() => {
    const updateSize = () => {
      setWindowSize({ w: window.innerWidth, h: window.innerHeight })
    }
    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  const w = windowSize.w
  const h = windowSize.h

  // The thread path — weaves across the page in a beautiful curve
  // Designed to go from top-left to bottom-right in graceful S-curves
  const threadPath = `
    M ${w * 0.1} 0
    C ${w * 0.3} ${h * 0.3}, ${w * 0.7} ${h * 0.1}, ${w * 0.9} ${h * 0.5}
    S ${w * 0.2} ${h * 0.7}, ${w * 0.5} ${h * 1.0}
    C ${w * 0.7} ${h * 1.2}, ${w * 0.1} ${h * 1.4}, ${w * 0.8} ${h * 1.8}
    S ${w * 0.3} ${h * 2.0}, ${w * 0.6} ${h * 2.5}
    C ${w * 0.8} ${h * 2.8}, ${w * 0.2} ${h * 3.0}, ${w * 0.5} ${h * 3.5}
    S ${w * 0.7} ${h * 3.8}, ${w * 0.4} ${h * 4.2}
    C ${w * 0.2} ${h * 4.5}, ${w * 0.8} ${h * 4.8}, ${w * 0.5} ${h * 5.2}
    S ${w * 0.3} ${h * 5.5}, ${w * 0.6} ${h * 6.0}
    C ${w * 0.8} ${h * 6.3}, ${w * 0.3} ${h * 6.6}, ${w * 0.5} ${h * 7.0}
  `.trim()

  // Approximate path length for dasharray/offset
  const pathLength = h * 10

  // Animate stroke-dashoffset based on scroll
  const dashOffset = useTransform(smoothProgress, [0, 1], [pathLength, 0])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
        overflow: 'hidden',
        opacity: 0.3,
        mixBlendMode: 'screen',
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${w} ${h * 7}`}
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '700vh',
        }}
      >
        <defs>
          <linearGradient id="thread-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0.8" />
            <stop offset="30%" stopColor="#D4A843" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#FFD700" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#D4A843" stopOpacity="0.4" />
          </linearGradient>
          <filter id="thread-glow">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Glow layer */}
        <motion.path
          d={threadPath}
          fill="none"
          stroke="url(#thread-gradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={pathLength}
          style={{ strokeDashoffset: dashOffset }}
          filter="url(#thread-glow)"
          opacity="0.4"
        />

        {/* Main thread */}
        <motion.path
          d={threadPath}
          fill="none"
          stroke="url(#thread-gradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray={pathLength}
          style={{ strokeDashoffset: dashOffset }}
        />
      </svg>

      {/* Thread particles — small dots along the thread path */}
      <ThreadParticles progress={smoothProgress} />
    </div>
  )
}

/**
 * Small glowing particles that follow the thread's tip
 */
function ThreadParticles({ progress }) {
  const [dots, setDots] = useState([])

  useEffect(() => {
    const unsubscribe = progress.on('change', (latest) => {
      // Spawn a particle at the thread tip
      if (Math.random() > 0.85) {
        const x = 30 + Math.sin(latest * Math.PI * 6) * 40 + Math.random() * 20
        const y = latest * 100

        setDots((prev) => {
          const newDots = [...prev, {
            id: Date.now() + Math.random(),
            x,
            y,
            opacity: 0.6 + Math.random() * 0.4,
            size: 2 + Math.random() * 3,
          }]
          // Keep only last 15 particles
          return newDots.slice(-15)
        })
      }
    })

    return unsubscribe
  }, [progress])

  return (
    <>
      {dots.map((dot) => (
        <motion.div
          key={dot.id}
          initial={{ opacity: dot.opacity, scale: 1 }}
          animate={{ opacity: 0, scale: 0, y: -10 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            width: dot.size,
            height: dot.size,
            borderRadius: '50%',
            background: '#FFD700',
            boxShadow: `0 0 ${dot.size * 2}px #FFD700`,
            pointerEvents: 'none',
          }}
        />
      ))}
    </>
  )
}
