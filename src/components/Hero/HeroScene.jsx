import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import { QUOTES } from '../../utils/constants'

/**
 * HeroScene — Bright cinematic text-only hero.
 *
 * The Rakhi visual is handled by CinematicRakhi (frame sequence).
 * This scene is a quiet, breathing text reveal after the cinematic.
 *
 * Phase 0: Subtle gold decorative ring fades in
 * Phase 1: Quote reveal
 * Phase 2: "Happy Raksha Bandhan"
 * Phase 3: Instruction hint
 */
export default function HeroScene() {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 800)
    const t2 = setTimeout(() => setPhase(2), 3200)
    const t3 = setTimeout(() => setPhase(3), 5000)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  return (
    <div style={{
      width: '100%',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'transparent',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Subtle ambient glow behind text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 3, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          width: 'min(600px, 90vw)',
          height: 'min(600px, 90vw)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212, 168, 67, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Decorative ring — subtle */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -30 }}
        animate={{ opacity: 0.08, scale: 1, rotate: 0 }}
        transition={{ duration: 2.5, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          width: 'min(400px, 70vw)',
          height: 'min(400px, 70vw)',
          borderRadius: '50%',
          border: '1px solid rgba(212, 168, 67, 0.4)',
          boxShadow: '0 0 0 20px rgba(212, 168, 67, 0.05)',
        }}
      />

      {/* Inner ring */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 0.05, scale: 1 }}
        transition={{ duration: 3, ease: 'easeOut', delay: 0.3 }}
        style={{
          position: 'absolute',
          width: 'min(280px, 50vw)',
          height: 'min(280px, 50vw)',
          borderRadius: '50%',
          border: '1px solid rgba(212, 168, 67, 0.3)',
        }}
      />

      {/* Divider line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: phase >= 1 ? 1 : 0 }}
        transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
        style={{
          width: 80,
          height: 1,
          background: 'linear-gradient(90deg, transparent, #D4A843, transparent)',
          marginBottom: '2rem',
        }}
      />

      {/* Main Quote */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 20 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        style={{
          textAlign: 'center',
          padding: '0 2rem',
          maxWidth: '650px',
        }}
      >
        <p style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(1.3rem, 4vw, 2.4rem)',
          fontWeight: 400,
          fontStyle: 'italic',
          color: '#5B0E2D',
          lineHeight: 1.6,
          letterSpacing: '0.02em',
        }}>
          {QUOTES.hero.split('\n')[0]}
        </p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 10 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.6 }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1.3rem, 4vw, 2.4rem)',
            fontWeight: 400,
            fontStyle: 'italic',
            color: '#5B0E2D',
            lineHeight: 1.6,
            letterSpacing: '0.02em',
          }}
        >
          {QUOTES.hero.split('\n')[1]}
        </motion.p>
      </motion.div>

      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: phase >= 2 ? 1 : 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          width: 60,
          height: 1,
          background: 'linear-gradient(90deg, transparent, #D4A843, transparent)',
          margin: '2rem 0',
        }}
      />

      {/* Title — "Happy Raksha Bandhan" */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 10 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: 'clamp(1.8rem, 5vw, 3.2rem)',
          fontWeight: 700,
          background: 'linear-gradient(135deg, #D4A843 0%, #EBB432 50%, #D4A843 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '0.08em',
          textAlign: 'center',
          padding: '0 1rem',
          textShadow: 'none',
        }}
      >
        {QUOTES.heroSub}
      </motion.h1>

    </div>
  )
}
