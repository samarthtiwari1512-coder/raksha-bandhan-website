import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../../stores/useStore'

export default function EmotionalTransition() {
  const [phase, setPhase] = useState(0)
  const setCurrentScene = useStore((s) => s.setCurrentScene)

  useEffect(() => {
    // Orchestrate the timeline for intro and note
    const timers = [
      setTimeout(() => setPhase(1), 5000),   // Letter
      setTimeout(() => setPhase(2), 12000),  // Signature
    ]
    return () => timers.forEach(clearTimeout)
  }, [setCurrentScene])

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
      <AnimatePresence mode="wait">
        
        {/* PHASE 0: Intro */}
        {phase === 0 && (
          <motion.div
            key="phase0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem',
              textAlign: 'center', color: '#D4A843', fontFamily: "'Cormorant Garamond', serif"
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1 }}
              style={{ fontSize: 'clamp(1.5rem, 4vw, 2.2rem)', fontStyle: 'italic' }}
            >
              One last thing...
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5, duration: 1 }}
              style={{ fontSize: 'clamp(1.2rem, 3vw, 1.8rem)' }}
            >
              before you go ❤️
            </motion.div>
          </motion.div>
        )}

        {/* PHASE 1 & 2: Letter and Signature */}
        {(phase === 1 || phase === 2) && (
          <motion.div
            key="phase1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5 }}
            style={{
              width: 'min(90vw, 600px)',
              padding: 'clamp(2rem, 5vw, 3.5rem)',
              background: '#FFFDF8',
              backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")',
              borderRadius: '12px',
              boxShadow: '0 16px 40px rgba(91, 14, 45, 0.15), inset 0 0 40px rgba(212,168,67,0.05)',
              display: 'flex', flexDirection: 'column', gap: '1.5rem',
              color: '#5B0E2D', position: 'relative'
            }}
          >
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(1.4rem, 4vw, 1.8rem)',
              fontWeight: 600,
              fontStyle: 'italic',
              margin: 0
            }}>
              To my six favourite idiots... 🫶🏻
            </h2>

            <div style={{
              fontFamily: "'Caveat', cursive",
              fontSize: 'clamp(1.3rem, 3.5vw, 1.6rem)',
              lineHeight: 1.6,
              display: 'flex', flexDirection: 'column', gap: '1rem',
              color: '#3A081B'
            }}>
              <p>Happy Rakhi to all my amazing cousin brothers! 🪢❤️</p>
              <p>Grateful to have cousins who are more like lifelong friends, partners in crime, constant support systems, and the people who make every family gathering ten times more fun! 🫶🏻😂</p>
              <p>May our bond always stay this beautiful, full of love, laughter, endless memories, and of course, unlimited teasing! 🧿❤️</p>
              <p>So lucky to have you all in my life.</p>
              <p>Happy Raksha Bandhan! ✨</p>
            </div>

            {/* Signature */}
            <AnimatePresence>
              {phase === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  style={{ marginTop: '1rem', position: 'relative' }}
                >
                  <p style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 'clamp(1rem, 3vw, 1.2rem)',
                    fontStyle: 'italic',
                    marginBottom: '0.5rem',
                    color: '#7A133C'
                  }}>
                    With all my love, laughter & a lifetime of memories...
                  </p>
                  
                  <div style={{ display: 'inline-block', position: 'relative' }}>
                    <div style={{
                      fontFamily: "'Great Vibes', cursive",
                      fontSize: 'clamp(2.5rem, 7vw, 3.5rem)',
                      color: '#5B0E2D',
                      paddingRight: '1rem'
                    }}>
                      — Vruti ❤️
                    </div>
                    {/* Golden thread */}
                    <motion.svg
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.5, delay: 1, ease: 'easeInOut' }}
                      style={{
                        position: 'absolute',
                        bottom: '-5px', left: 0, width: '100%', height: '20px',
                        overflow: 'visible'
                      }}
                    >
                      <motion.path
                        d="M 0 10 Q 40 25 80 10 T 160 10 T 220 15"
                        fill="transparent"
                        stroke="#D4A843"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </motion.svg>
                  </div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5, duration: 1 }}
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
                      marginTop: '1.5rem',
                      color: '#7A133C',
                      letterSpacing: '0.05em'
                    }}
                  >
                    Always your sister. Always your home. 🫶🏻
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Next Button */}
      <AnimatePresence>
        {phase === 2 && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 3 }}
            whileHover={{ scale: 1.05, boxShadow: '0 8px 24px rgba(212, 168, 67, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentScene(7)}
            style={{
              position: 'absolute',
              bottom: 'clamp(1rem, 5vw, 3rem)',
              right: 'clamp(1rem, 5vw, 3rem)',
              padding: '12px 28px',
              background: 'rgba(255, 253, 248, 0.9)',
              border: '1px solid rgba(212, 168, 67, 0.5)',
              borderRadius: '30px',
              color: '#5B0E2D',
              fontFamily: "'Poppins', sans-serif",
              fontSize: '1rem',
              fontWeight: 500,
              letterSpacing: '0.05em',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 12px rgba(91, 14, 45, 0.1)',
              backdropFilter: 'blur(10px)',
              zIndex: 20
            }}
          >
            Next <span style={{ fontSize: '1.2rem', paddingBottom: '2px' }}>→</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
