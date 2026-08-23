import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { QUOTES } from '../../utils/constants'
import useStore from '../../stores/useStore'

/**
 * TreasureChest — QR code reveal scene.
 * Dark cinematic treasure box opens to reveal QR.
 */
export default function TreasureChest() {
  const setCurrentScene = useStore(s => s.setCurrentScene)
  const [opened, setOpened] = useState(false)
  const [scanned, setScanned] = useState(false)
  const [qrWarningShown, setQrWarningShown] = useState(false)
  const [showNext, setShowNext] = useState(false)

  useEffect(() => {
    if (opened) {
      const t = setTimeout(() => setShowNext(true), 2500)
      return () => clearTimeout(t)
    }
  }, [opened])

  const handleNext = () => {
    if (scanned) {
      setCurrentScene(6)
    } else {
      setQrWarningShown(true)
    }
  }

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
        {!opened ? (
          /* ─── Closed Chest ─── */
          <motion.div
            key="closed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.6 }}
            onClick={() => setOpened(true)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.5rem',
              cursor: 'pointer',
            }}
          >
              <motion.div
              whileHover={{ y: -5, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                width: 'min(280px, 65vw)',
                height: 'min(220px, 50vw)',
                position: 'relative',
              }}
            >
              {/* Chest Body */}
              <div style={{
                width: '100%',
                height: '60%',
                position: 'absolute',
                bottom: 0,
                background: 'linear-gradient(145deg, #B71C1C 0%, #880E4F 50%, #B71C1C 100%)',
                borderRadius: '6px 6px 10px 10px',
                boxShadow: '0 12px 40px rgba(91, 14, 45, 0.3)',
              }}>
                {/* Metal bands */}
                <div style={{
                  position: 'absolute',
                  left: '10%',
                  right: '10%',
                  top: '20%',
                  height: '3px',
                  background: '#EBB432',
                  borderRadius: '2px',
                }} />
                <div style={{
                  position: 'absolute',
                  left: '10%',
                  right: '10%',
                  bottom: '20%',
                  height: '3px',
                  background: '#EBB432',
                  borderRadius: '2px',
                }} />
              </div>

              {/* Chest Lid */}
              <div style={{
                width: '105%',
                height: '45%',
                position: 'absolute',
                top: 0,
                left: '-2.5%',
                background: 'linear-gradient(145deg, #C2185B 0%, #B71C1C 50%, #880E4F 100%)',
                borderRadius: '50% 50% 6px 6px / 60% 60% 6px 6px',
                boxShadow: '0 4px 16px rgba(91, 14, 45, 0.2)',
              }} />

              {/* Lock */}
              <div style={{
                position: 'absolute',
                top: '42%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '20px',
                height: '16px',
                background: '#C9A84C',
                borderRadius: '3px',
                zIndex: 2,
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.3)',
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '12px',
                  height: '10px',
                  border: '2px solid #C9A84C',
                  borderBottom: 'none',
                  borderRadius: '6px 6px 0 0',
                }} />
              </div>

              {/* Sparkle */}
              <motion.div
                animate={{ opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  position: 'absolute',
                  inset: -15,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(201, 168, 76, 0.08) 0%, transparent 70%)',
                  pointerEvents: 'none',
                }}
              />
            </motion.div>

            <motion.p
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                fontStyle: 'italic',
                color: '#5B0E2D',
              }}
            >
              Tap to unlock your gift 🎁
            </motion.p>
          </motion.div>
        ) : (
          /* ─── Opened: QR Code ─── */
          <motion.div
            key="opened"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.5rem',
            }}
          >
            {/* Title */}
            <h2 style={{
              fontFamily: "'Caveat', cursive",
              fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
              fontWeight: 600,
              color: '#5B0E2D',
              letterSpacing: '0.02em',
              textAlign: 'center',
            }}>
              {QUOTES.treasure}
            </h2>

            <div style={{
              width: 80,
              height: 2,
              background: 'linear-gradient(90deg, transparent, #D4A843, transparent)',
            }} />

            {/* QR Code Card */}
            <motion.div
              initial={{ rotateY: 90 }}
              animate={qrWarningShown && !scanned ? {
                x: [-10, 10, -10, 10, 0],
                rotateY: 0,
                scale: 1.05
              } : { 
                rotateY: 0, 
                scale: scanned ? 1.05 : 1, 
                boxShadow: scanned 
                  ? '0 0 40px rgba(212, 168, 67, 0.6), 0 16px 48px rgba(91, 14, 45, 0.2)' 
                  : '0 16px 48px rgba(91, 14, 45, 0.15), 0 0 32px rgba(212, 168, 67, 0.2)'
              }}
              transition={{ duration: qrWarningShown ? 0.4 : 0.6 }}
              onClick={() => setScanned(true)}
              style={{
                padding: 'clamp(1.5rem, 4vw, 2.5rem)',
                background: 'rgba(255, 253, 248, 0.9)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: scanned ? '2px solid rgba(212, 168, 67, 0.8)' : '1px solid rgba(212, 168, 67, 0.4)',
                borderRadius: '24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1.2rem',
                cursor: 'pointer',
                position: 'relative'
              }}
            >
              {scanned && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 1.5] }}
                  transition={{ duration: 1 }}
                  style={{
                    position: 'absolute',
                    inset: -20,
                    background: 'radial-gradient(circle, rgba(212,168,67,0.3) 0%, transparent 70%)',
                    borderRadius: '50%',
                    pointerEvents: 'none'
                  }}
                />
              )}

              <img
                src="/images/qr-code.jpg"
                alt="Scan to pay"
                style={{
                  width: Math.min(320, window.innerWidth * 0.75),
                  height: 'auto',
                  borderRadius: '16px',
                  border: '1px solid rgba(212, 168, 67, 0.3)',
                  pointerEvents: 'none',
                }}
              />

              <p style={{
                fontFamily: "'Caveat', cursive",
                fontSize: 'clamp(1.2rem, 3.5vw, 1.8rem)',
                color: qrWarningShown && !scanned ? '#D32F2F' : '#D4A843',
                textAlign: 'center',
                whiteSpace: 'pre-line',
                lineHeight: 1.3,
                fontWeight: 600,
                transition: 'color 0.3s ease'
              }}>
                {qrWarningShown && !scanned 
                  ? "Oye! 😭\nPehla scan kar, pachi agad vadhse! 😂❤️" 
                  : "Pehla aa scan kar 😌\nPachi j agad vadhva malse! 😂❤️"
                }
              </p>

              <p style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.75rem',
                color: '#5B0E2D',
                opacity: 0.6,
                letterSpacing: '0.05em',
                marginTop: '-0.5rem'
              }}>
                {scanned ? "Return gift unlocked ✨" : "Tap QR when scanned"}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Next Button */}
      <AnimatePresence>
        {opened && showNext && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="slideshow-nav-side next"
            onClick={handleNext}
            aria-label="Next Slide"
            style={{ zIndex: 100 }}
          >
            ›
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
