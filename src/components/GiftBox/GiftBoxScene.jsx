import React from 'react'
import { motion } from 'framer-motion'
import useStore from '../../stores/useStore'
import { BROTHERS } from '../../utils/constants'

/**
 * BrothersSelectionScene — Directly show sibling cards for selection.
 * Bright festive theme.
 */
export default function GiftBoxScene() {
  const setActiveBrother = useStore((s) => s.setActiveBrother)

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
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: '100%',
          padding: '0 1rem',
        }}
      >
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #D4A843 0%, #EBB432 50%, #D4A843 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '0.06em',
            marginBottom: '0.5rem',
            textAlign: 'center',
          }}
        >
          Choose Your Brother
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{
            width: 60,
            height: 1,
            background: 'linear-gradient(90deg, transparent, #D4A843, transparent)',
            marginBottom: '2rem',
          }}
        />

        {/* Cards Grid */}
        <div 
          className="custom-scrollbar"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1.2rem',
            justifyContent: 'center',
            maxWidth: '100%',
            padding: '1rem', // room for hover/shadows
          }}
        >
          {BROTHERS.map((bro, index) => (
            <motion.div
              key={bro.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.5 + index * 0.12,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              whileHover={{ y: -8, scale: 1.04, boxShadow: '0 16px 48px rgba(91, 14, 45, 0.12), 0 0 24px rgba(212, 168, 67, 0.2)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveBrother(bro.id)}
              style={{
                width: '160px',
                height: '90px',
                flexShrink: 0,
                padding: '1rem',
                background: 'rgba(255, 253, 248, 0.85)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(212, 168, 67, 0.2)',
                borderRadius: '16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem',
                cursor: 'pointer',
                transition: 'all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                boxShadow: '0 4px 24px rgba(91, 14, 45, 0.04)',
              }}
            >

              {/* Name */}
              <p style={{
                fontFamily: "'Caveat', cursive",
                fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
                fontWeight: 600,
                color: '#5B0E2D',
                textAlign: 'center',
              }}>
                {bro.name}
              </p>

              {/* Subtle gold underline */}
              <div style={{
                width: '30px',
                height: '1px',
                background: 'linear-gradient(90deg, transparent, #D4A843, transparent)',
              }} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
