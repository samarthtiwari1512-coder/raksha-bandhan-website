import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { QUOTES } from '../../utils/constants'

import useStore from '../../stores/useStore'

/**
 * EndingScene — Dark cinematic farewell.
 * Night sky with golden stars, rising lanterns, and final emotional quote.
 */
export default function EndingScene() {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    useStore.getState().setMusicVolume(0.15)
    
    const t1 = setTimeout(() => setPhase(1), 1500)
    const t2 = setTimeout(() => setPhase(2), 3500)
    return () => { clearTimeout(t1); clearTimeout(t2) }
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
      {/* Stars (subtle for bright theme) */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: 1 + Math.random() * 2,
              height: 1 + Math.random() * 2,
              borderRadius: '50%',
              background: '#D4A843',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 60}%`,
              opacity: 0.1 + Math.random() * 0.3,
              animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Rising Lanterns are now in GlobalBackground */}

      {/* Subtle ambient glow */}
      <div style={{
        position: 'absolute',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212, 168, 67, 0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Main Content */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
        zIndex: 2,
        padding: '0 2rem',
        maxWidth: '600px',
      }}>
        {/* Quote 1 */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 15 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
            fontWeight: 400,
            fontStyle: 'italic',
            color: '#5B0E2D',
            textAlign: 'center',
            lineHeight: 1.6,
          }}
        >
          {QUOTES.ending[0]}
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: phase >= 1 ? 1 : 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            width: 60,
            background: 'linear-gradient(90deg, transparent, #D4A843, transparent)',
          }}
        />

        {/* Quote 2 */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 15 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2rem, 6vw, 3.2rem)',
            fontWeight: 500,
            fontStyle: 'italic',
            color: '#D4A843',
            textAlign: 'center',
            lineHeight: 1.5,
          }}
        >
          {QUOTES.ending[1]}
        </motion.p>

        {/* Signature */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 2 ? 0.6 : 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            fontFamily: "'Caveat', cursive",
            fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
            color: '#5B0E2D',
            marginTop: '0.5rem',
            fontWeight: 500,
          }}
        >
          Happy Raksha Bandhan ❤️
        </motion.p>

        {/* Restart Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 20 }}
          transition={{ duration: 1, delay: 1.5 }}
          whileHover={{ scale: 1.05, boxShadow: '0 8px 24px rgba(212, 168, 67, 0.3)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => useStore.getState().resetExperience()}
          style={{
            marginTop: '3rem',
            padding: '10px 24px',
            background: 'rgba(255, 253, 248, 0.9)',
            border: '1px solid rgba(212, 168, 67, 0.5)',
            borderRadius: '30px',
            color: '#5B0E2D',
            fontFamily: "'Poppins', sans-serif",
            fontSize: '0.85rem',
            fontWeight: 500,
            letterSpacing: '0.05em',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 4px 12px rgba(91, 14, 45, 0.1)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <span style={{ fontSize: '1.2rem', paddingBottom: '2px' }}>↻</span> Experience it again
        </motion.button>
      </div>
    </div>
  )
}

