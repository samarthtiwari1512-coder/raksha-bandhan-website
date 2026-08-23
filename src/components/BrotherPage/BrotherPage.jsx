import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../../stores/useStore'
import { BROTHERS } from '../../utils/constants'
import PhotoViewer from './PhotoViewer'

/**
 * BrotherPage — Full-page individual sibling view.
 * Dark luxury layout: header, photo placeholder, envelope letter, memory card.
 */
export default function BrotherPage({ brotherId }) {
  const brother = BROTHERS.find((b) => b.id === brotherId)
  const clearActiveBrother = useStore((s) => s.clearActiveBrother)
  const openedEnvelopes = useStore((s) => s.openedEnvelopes)
  const openEnvelope = useStore((s) => s.openEnvelope)

  const isEnvelopeOpen = openedEnvelopes.has(brotherId)
  const [showLetter, setShowLetter] = useState(isEnvelopeOpen)
  const [typedText, setTypedText] = useState('')
  const [viewerImage, setViewerImage] = useState(null)

  if (!brother) return null

  // Typewriter effect for letter
  useEffect(() => {
    if (!showLetter || !brother.letter) return
    let i = 0
    setTypedText('')
    const interval = setInterval(() => {
      if (i < brother.letter.length) {
        setTypedText(brother.letter.slice(0, i + 1))
        i++
      } else {
        clearInterval(interval)
      }
    }, 30)
    return () => clearInterval(interval)
  }, [showLetter, brother.letter])

  const handleOpenEnvelope = () => {
    openEnvelope(brotherId)
    setShowLetter(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        width: '100%',
        height: '100vh',
        overflow: 'auto',
        background: 'transparent',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 'clamp(1.5rem, 4vw, 3rem) clamp(1rem, 3vw, 2rem)',
      }}
    >
      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        onClick={clearActiveBrother}
        style={{
          position: 'fixed',
          top: '1.5rem',
          left: '1.5rem',
          zIndex: 50,
          padding: '0.5rem 1.2rem',
          fontFamily: "'Poppins', sans-serif",
          fontSize: '0.8rem',
          fontWeight: 500,
          color: '#5B0E2D',
          background: 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(212, 168, 67, 0.4)',
          borderRadius: '50px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          boxShadow: '0 4px 16px rgba(91, 14, 45, 0.1)',
        }}
      >
        ← Back
      </motion.button>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{
          textAlign: 'center',
          marginTop: '2rem',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ fontSize: 'clamp(2.5rem, 6vw, 3.5rem)', marginBottom: '0.5rem' }}>
          {brother.icon}
        </div>
        <h1 style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
          fontWeight: 700,
          background: 'linear-gradient(135deg, #D4A843 0%, #EBB432 50%, #D4A843 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '0.06em',
        }}>
          {brother.name}
        </h1>
        <div style={{
          width: 60,
          height: 1,
          background: 'linear-gradient(90deg, transparent, #D4A843, transparent)',
          margin: '0.8rem auto 0',
        }} />
      </motion.div>

      {/* Photo Frame Placeholder */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        style={{
          width: 'min(280px, 70vw)',
          height: 'min(280px, 70vw)',
          background: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(212, 168, 67, 0.3)',
          borderRadius: '16px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.8rem',
          marginBottom: '1.5rem',
          boxShadow: '0 8px 32px rgba(91, 14, 45, 0.1)',
          overflow: 'hidden',
          cursor: brother.photo ? 'pointer' : 'default',
        }}
        onClick={() => {
          if (brother.photo) setViewerImage(brother.photo)
        }}
        whileHover={brother.photo ? { y: -4, boxShadow: '0 12px 40px rgba(91, 14, 45, 0.2)' } : {}}
      >
        {brother.photo ? (
          <img
            src={brother.photo}
            alt={brother.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '14px',
            }}
          />
        ) : (
          <>
            <div style={{ fontSize: '3rem', opacity: 0.2 }}>📷</div>
            <p style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.75rem',
              color: '#D4A843',
              opacity: 0.3,
              letterSpacing: '0.05em',
            }}>
              Photo coming soon
            </p>
          </>
        )}
      </motion.div>

      {/* Envelope / Letter Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        style={{
          width: 'min(800px, 90vw)',
          marginBottom: '1.5rem',
        }}
      >
        {!showLetter ? (
          /* Envelope */
          <motion.div
            whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(91, 14, 45, 0.15), 0 0 20px rgba(212, 168, 67, 0.2)' }}
            whileTap={{ scale: 0.98 }}
            onClick={handleOpenEnvelope}
            style={{
              width: '100%',
              padding: '2rem',
              background: 'rgba(255, 255, 255, 0.8)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(212, 168, 67, 0.3)',
              borderRadius: '16px',
              textAlign: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 24px rgba(91, 14, 45, 0.1)',
              transition: 'all 0.35s ease',
            }}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: '0.8rem' }}>✉️</div>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '1.1rem',
              fontStyle: 'italic',
              color: '#D4A843',
              opacity: 0.7,
            }}>
              Tap to read your letter
            </p>
          </motion.div>
        ) : (
          /* Opened Letter */
          <motion.div
            initial={{ opacity: 0, scaleY: 0.5, originY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              width: '100%',
              padding: 'clamp(1.5rem, 4vw, 2rem)',
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(212, 168, 67, 0.3)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(91, 14, 45, 0.15)',
            }}
          >
            <p style={{
              fontFamily: "'Caveat', cursive",
              fontSize: 'clamp(1.15rem, 2.5vw, 1.4rem)',
              color: '#5B0E2D',
              lineHeight: 1.7,
              minHeight: '3rem',
            }}>
              {typedText}
              <span style={{
                borderRight: '2px solid #D4A843',
                animation: 'typewriter-cursor 1s step-end infinite',
                marginLeft: '2px',
              }} />
            </p>
          </motion.div>
        )}
      </motion.div>

      {/* Memory Card */}
      {brother.memoryText && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          style={{
            width: 'min(400px, 90vw)',
            padding: '1.5rem',
            background: 'rgba(255, 255, 255, 0.7)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(212, 168, 67, 0.2)',
            borderRadius: '16px',
            textAlign: 'center',
            marginBottom: '2rem',
            boxShadow: '0 4px 20px rgba(91, 14, 45, 0.1)',
          }}
        >
          <p style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: '0.7rem',
            fontWeight: 600,
            color: '#D4A843',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '0.6rem',
          }}>
            Favourite Memory
          </p>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
            fontStyle: 'italic',
            color: '#5B0E2D',
          }}>
            "{brother.memoryText}"
          </p>
        </motion.div>
      )}

      {/* Fullscreen Photo Viewer */}
      {viewerImage && (
        <PhotoViewer src={viewerImage} onClose={() => setViewerImage(null)} />
      )}
    </motion.div>
  )
}
