import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../../stores/useStore'

/**
 * CinematicLoader — Dark luxury loading sequence.
 * Now serves as a fallback / brief loading screen.
 * The main cinematic experience is handled by CinematicRakhi.
 */
export default function CinematicLoader() {
  const finishLoading = useStore((s) => s.finishLoading)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const timers = []
    timers.push(setTimeout(() => setPhase(1), 800))
    timers.push(setTimeout(() => setPhase(2), 1800))
    timers.push(setTimeout(() => setPhase(3), 3000))
    timers.push(setTimeout(() => finishLoading(), 3600))
    return () => timers.forEach(clearTimeout)
  }, [finishLoading])

  const handleSkip = useCallback(() => {
    finishLoading()
  }, [finishLoading])

  return (
    <AnimatePresence>
      {phase < 3 && (
        <motion.div
          className="loader-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#0D0D0F',
            overflow: 'hidden',
          }}
        >
          {/* Subtle warm glow */}
          <div style={{
            position: 'absolute',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(201, 168, 76, 0.04) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          {/* Thread Left */}
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: phase >= 0 ? 1 : 0 }}
            transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
            style={{
              position: 'absolute',
              left: '10%',
              top: '50%',
              width: '40%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #C9A84C, #E8C55A)',
              transformOrigin: 'left center',
              boxShadow: '0 0 12px rgba(201, 168, 76, 0.3)',
            }}
          />

          {/* Thread Right */}
          <motion.div
            initial={{ scaleX: 0, originX: 1 }}
            animate={{ scaleX: phase >= 0 ? 1 : 0 }}
            transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1], delay: 0.15 }}
            style={{
              position: 'absolute',
              right: '10%',
              top: '50%',
              width: '40%',
              height: '1px',
              background: 'linear-gradient(90deg, #E8C55A, #C9A84C, transparent)',
              transformOrigin: 'right center',
              boxShadow: '0 0 12px rgba(201, 168, 76, 0.3)',
            }}
          />

          {/* Center glow */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: phase >= 1 ? 1 : 0, opacity: phase >= 1 ? 1 : 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            style={{
              width: 16,
              height: 16,
              borderRadius: '50%',
              background: 'radial-gradient(circle, #E8C55A, rgba(201, 168, 76, 0))',
              boxShadow: '0 0 40px rgba(232, 197, 90, 0.4)',
            }}
          />

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 20 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{
              marginTop: '3rem',
              textAlign: 'center',
              zIndex: 2,
            }}
          >
            <h1 style={{
              fontFamily: "'Cinzel Decorative', serif",
              fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #C9A84C 0%, #E8C55A 50%, #C9A84C 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '0.1em',
              marginBottom: '0.5rem',
            }}>
              Threads That Never Break
            </h1>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(0.85rem, 1.8vw, 1rem)',
              fontStyle: 'italic',
              color: '#C9A84C',
              letterSpacing: '0.15em',
              opacity: 0.6,
            }}>
              Happy Raksha Bandhan
            </p>
          </motion.div>

          {/* Skip */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 1 ? 0.5 : 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            onClick={handleSkip}
            style={{
              position: 'absolute',
              bottom: '2rem',
              right: '2rem',
              padding: '0.5rem 1.2rem',
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.75rem',
              fontWeight: 500,
              color: '#E8D5B5',
              background: 'rgba(201, 168, 76, 0.08)',
              border: '1px solid rgba(201, 168, 76, 0.2)',
              borderRadius: '50px',
              cursor: 'pointer',
              letterSpacing: '0.08em',
              backdropFilter: 'blur(8px)',
              zIndex: 3,
            }}
          >
            Skip →
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
