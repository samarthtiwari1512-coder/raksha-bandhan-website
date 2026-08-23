import React, { useMemo, useEffect } from 'react'
import { motion } from 'framer-motion'
import useStore from '../../stores/useStore'

/**
 * GlobalBackground — Persistent festive ambience layer behind all scenes.
 * Premium Raksha Bandhan evening aesthetic: lanterns, petals, golden particles, diya glows.
 * All animations are slow, elegant, and never cover content.
 */

// Seeded deterministic random so positions don't jump on re-render
function seeded(seed) {
  let x = Math.sin(seed + 1) * 10000
  return x - Math.floor(x)
}

export default function GlobalBackground() {
  const currentScene = useStore((s) => s.currentScene)

  // Pause animations when tab is hidden
  useEffect(() => {
    const handleVisibility = () => {
      // CSS animation-play-state will respect this class
      if (document.hidden) {
        document.body.classList.add('tab-hidden')
      } else {
        document.body.classList.remove('tab-hidden')
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  // 4 lanterns — fixed deterministic positions near edges
  const lanterns = useMemo(() => [
    { id: 0, left: 7, duration: 28, delay: 0, size: 38 },
    { id: 1, left: 88, duration: 34, delay: -12, size: 46 },
    { id: 2, left: 18, duration: 40, delay: -22, size: 30 },
    { id: 3, left: 80, duration: 25, delay: -8, size: 42 },
  ], [])

  // 20 tiny golden dust particles
  const dustParticles = useMemo(() =>
    Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: 5 + seeded(i * 7) * 90,
      startY: 30 + seeded(i * 11) * 60,
      duration: 18 + seeded(i * 3) * 20,
      delay: -(seeded(i * 17) * 30),
      size: 1.5 + seeded(i * 5) * 3,
      opacity: 0.3 + seeded(i * 9) * 0.4,
    })), [])

  // 8 marigold petals
  const petals = useMemo(() =>
    Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      left: 5 + seeded(i * 13) * 90,
      duration: 22 + seeded(i * 7) * 20,
      delay: -(seeded(i * 19) * 35),
      swayAmount: (seeded(i * 11) - 0.5) * 12,
    })), [])

  // 3 subtle diya glows at bottom edges
  const diyas = useMemo(() => [
    { id: 0, left: 8, bottom: 12 },
    { id: 1, left: 92, bottom: 10 },
    { id: 2, left: 50, bottom: 6 },
  ], [])

  // Determine background tint per scene
  const bgColor = currentScene === 4
    ? 'rgba(15, 5, 8, 0.85)'
    : currentScene >= 5
      ? 'rgba(22, 8, 14, 0.6)'
      : 'rgba(255, 252, 245, 0.0)'

  const showPetals = currentScene !== 4
  const reducedMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        backgroundColor: bgColor,
        transition: 'background-color 2.5s ease',
      }}
    >
      {/* ── Diya Glows (bottom edges) ── */}
      {!reducedMotion && diyas.map((d) => (
        <motion.div
          key={`diya-${d.id}`}
          animate={{ opacity: [0.06, 0.18, 0.08], scale: [1, 1.15, 1] }}
          transition={{ duration: 3 + d.id, repeat: Infinity, ease: 'easeInOut', delay: d.id * 0.8 }}
          style={{
            position: 'absolute',
            left: `${d.left}%`,
            bottom: `${d.bottom}%`,
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,166,0,0.9) 0%, rgba(255,100,0,0.3) 40%, transparent 70%)',
            transform: 'translate(-50%, 50%)',
          }}
        />
      ))}

      {/* ── Golden Dust Particles ── */}
      {!reducedMotion && dustParticles.map((p) => (
        <motion.div
          key={`dust-${p.id}`}
          animate={{
            y: [`${p.startY}vh`, `${p.startY - 25}vh`],
            opacity: [0, p.opacity, p.opacity * 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: 0,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            backgroundColor: '#D4A843',
            boxShadow: '0 0 4px rgba(212,168,67,0.9)',
          }}
        />
      ))}

      {/* ── Marigold Petals ── */}
      {!reducedMotion && showPetals && petals.map((p) => (
        <motion.div
          key={`petal-${p.id}`}
          animate={{
            y: ['-5vh', '108vh'],
            x: [`${p.left}vw`, `${p.left + p.swayAmount}vw`],
            rotate: [0, 360],
            opacity: [0, 0.75, 0.75, 0],
          }}
          transition={{
            y: { duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'linear' },
            x: { duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' },
            rotate: { duration: p.duration * 0.4, repeat: Infinity, ease: 'linear' },
            opacity: { duration: p.duration, repeat: Infinity, delay: p.delay, times: [0, 0.1, 0.85, 1] },
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '10px',
            height: '14px',
            background: 'linear-gradient(135deg, #FF8C00, #CC6600)',
            borderRadius: '60% 20% 60% 20%',
          }}
        />
      ))}

      {/* ── Floating Lanterns ── */}
      {!reducedMotion && lanterns.map((l) => (
        <motion.div
          key={`lantern-${l.id}`}
          animate={{ y: ['108vh', '-15vh'] }}
          transition={{
            duration: l.duration,
            repeat: Infinity,
            delay: l.delay,
            ease: 'linear',
          }}
          style={{ position: 'absolute', left: `${l.left}%` }}
        >
          <LanternSVG size={l.size} />
        </motion.div>
      ))}

      {/* ── Subtle Thread Motif (right edge) ── */}
      <svg
        width="100%"
        height="100%"
        style={{ position: 'absolute', inset: 0, opacity: 0.08, pointerEvents: 'none' }}
        preserveAspectRatio="none"
      >
        {/* Maroon thread */}
        <path
          d="M 96% 0% Q 85% 30% 98% 60% Q 88% 80% 95% 100%"
          fill="none"
          stroke="#7B1E2B"
          strokeWidth="1.5"
          strokeDasharray="8 6"
        />
        {/* Gold thread */}
        <path
          d="M 98% 0% Q 87% 35% 99% 65% Q 89% 82% 97% 100%"
          fill="none"
          stroke="#C99A2E"
          strokeWidth="0.8"
        />
        {/* Left edge thread */}
        <path
          d="M 2% 0% Q 12% 40% 1% 70% Q 10% 88% 3% 100%"
          fill="none"
          stroke="#7B1E2B"
          strokeWidth="1"
          strokeDasharray="6 8"
          opacity="0.6"
        />
      </svg>

      {/* ── Warm Bokeh Lights ── */}
      {!reducedMotion && [0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={`bokeh-${i}`}
          animate={{
            opacity: [0, 0.12, 0.06, 0.15, 0],
            scale: [0.8, 1.2, 0.9, 1.1, 0.8],
          }}
          transition={{
            duration: 8 + i * 2.5,
            repeat: Infinity,
            delay: -(i * 4),
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: `${[15, 80, 45, 5, 70][i]}%`,
            top: `${[20, 10, 60, 75, 45][i]}%`,
            width: `${[60, 80, 50, 70, 55][i]}px`,
            height: `${[60, 80, 50, 70, 55][i]}px`,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(${['255,200,100', '220,160,60', '255,180,80', '200,140,50', '240,190,70'][i]},0.8) 0%, transparent 70%)`,
            filter: 'blur(8px)',
          }}
        />
      ))}
    </div>
  )
}

function LanternSVG({ size = 36 }) {
  return (
    <motion.svg
      width={size}
      height={size * 1.5}
      viewBox="0 0 30 45"
      animate={{ rotate: [-3, 3, -3] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      style={{ filter: 'drop-shadow(0 6px 10px rgba(91,14,45,0.35))' }}
    >
      {/* Glow aura */}
      <ellipse cx="15" cy="24" rx="14" ry="16" fill="rgba(212,168,67,0.25)" />
      {/* Body */}
      <ellipse cx="15" cy="24" rx="9" ry="12" fill="#8B2040" opacity="0.88" />
      <ellipse cx="15" cy="24" rx="7" ry="10" fill="#D07A0A" opacity="0.75" />
      {/* Inner light */}
      <ellipse cx="15" cy="22" rx="3.5" ry="5" fill="#FFF3B0" />
      {/* String */}
      <line x1="15" y1="12" x2="15" y2="8" stroke="#C99A2E" strokeWidth="1.2" />
      {/* Tassel */}
      <line x1="13" y1="36" x2="12" y2="42" stroke="#8B2040" strokeWidth="0.8" />
      <line x1="15" y1="36" x2="15" y2="43" stroke="#8B2040" strokeWidth="0.8" />
      <line x1="17" y1="36" x2="18" y2="42" stroke="#8B2040" strokeWidth="0.8" />
    </motion.svg>
  )
}
