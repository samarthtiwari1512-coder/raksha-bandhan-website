import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../../stores/useStore'

/**
 * EasterEggOverlay — Shows a popup notification when an easter egg triggers.
 * Dark luxury theme.
 */
export default function EasterEggOverlay() {
  const easterEggPopup = useStore((s) => s.easterEggPopup)
  const hideEasterEgg = useStore((s) => s.hideEasterEgg)

  return (
    <AnimatePresence>
      {easterEggPopup && (
        <motion.div
          initial={{ opacity: 0, y: -30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
          onClick={hideEasterEgg}
          style={{
            position: 'fixed',
            top: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 200,
            padding: '1rem 2rem',
            background: 'rgba(26, 26, 30, 0.85)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(201, 168, 76, 0.3)',
            borderRadius: '16px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), 0 0 20px rgba(201, 168, 76, 0.06)',
            cursor: 'pointer',
            maxWidth: 'min(400px, 90vw)',
            textAlign: 'center',
          }}
        >
          <p style={{
            fontFamily: "'Caveat', cursive",
            fontSize: '1.2rem',
            color: '#E8D5B5',
            lineHeight: 1.4,
          }}>
            {easterEggPopup.message || 'You found a secret! 🎉'}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
