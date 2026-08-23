import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../../stores/useStore'
import { BROTHERS } from '../../utils/constants'
import PhotoViewer from './PhotoViewer'
import usePausableTimeout from '../../hooks/usePausableTimeout'

// 1. Thread Cinematic Phase
const CinematicPhase = ({ brother, onComplete, onImageClick }) => {
  const [step, setStep] = useState(0) 

  usePausableTimeout(
    () => setStep(2),
    step >= 1 && step < 2 ? 3500 : null
  )
  usePausableTimeout(
    () => setStep(3),
    step >= 1 && step < 3 ? 7000 : null
  )
  usePausableTimeout(
    () => setStep(4),
    step >= 1 && step < 4 ? 10500 : null
  )
  usePausableTimeout(
    () => setStep(5),
    step >= 1 && step < 5 ? 13500 : null
  )
  usePausableTimeout(
    () => onComplete(),
    step >= 1 ? 17000 : null
  )

  const handleReveal = () => {
    if (step === 0) {
      setStep(1)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 1 }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', width: '100%', position: 'relative' }}
    >
      {/* Title */}
      <AnimatePresence>
        {step === 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1 }}
            style={{ textAlign: 'center', marginBottom: '2rem', zIndex: 20 }}
          >
            <h1 style={{ fontFamily: "'Cinzel Decorative', serif", color: '#5B0E2D', fontSize: '3rem', margin: 0, letterSpacing: '0.2em' }}>
              MANAV
            </h1>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: '#D4A843', fontSize: '1.5rem', marginTop: '0.5rem' }}>
              Through thick & thin.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Central Animation Area */}
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '50vh' }}>
        
        {/* Threads Animation */}
        <AnimatePresence>
          {step >= 1 && step <= 3 && (
            <>
              {/* Left Thread (Support) */}
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: '30vw', opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, ease: "easeOut" }}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: '30%',
                  height: '2px',
                  background: 'linear-gradient(90deg, transparent, #D4A843)',
                  zIndex: 5
                }}
              />
              {/* Right Thread (Roast) */}
              {step >= 2 && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: '30vw', opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '70%',
                    height: '2px',
                    background: 'linear-gradient(270deg, transparent, #5B0E2D)',
                    zIndex: 5
                  }}
                />
              )}
            </>
          )}

          {/* Weaving Threads (Step 4+) */}
          {step >= 4 && (
             <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  zIndex: 4
                }}
             >
                {/* Abstract woven pattern in background */}
                <div style={{
                  width: '150px',
                  height: '150px',
                  border: '2px solid rgba(212, 168, 67, 0.3)',
                  borderRadius: '50%',
                  position: 'absolute',
                  borderTopColor: 'rgba(91, 14, 45, 0.4)'
                }} />
                <div style={{
                  width: '180px',
                  height: '180px',
                  border: '1px solid rgba(91, 14, 45, 0.2)',
                  borderRadius: '50%',
                  position: 'absolute',
                  borderBottomColor: 'rgba(212, 168, 67, 0.5)',
                  transform: 'rotate(45deg)'
                }} />
             </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Text Reveal */}
        <div style={{ position: 'absolute', zIndex: 15, textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '90vw', pointerEvents: 'none' }}>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="text1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 1 }}>
                <p style={{ fontFamily: "'Poppins', sans-serif", color: '#5B0E2D', fontSize: '1.2rem', fontWeight: 500, margin: 0 }}>
                  When I needed you...
                </p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: '#7A133C', fontSize: '1.8rem', fontWeight: 600, marginTop: '0.5rem' }}>
                  You were there. ❤️
                </p>
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="text2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 1 }}>
                <p style={{ fontFamily: "'Poppins', sans-serif", color: '#5B0E2D', fontSize: '1.2rem', fontWeight: 500, margin: 0 }}>
                  And when I needed someone to roast me...
                </p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: '#7A133C', fontSize: '1.8rem', fontWeight: 600, marginTop: '0.5rem' }}>
                  You were ALSO there. 😂
                </p>
              </motion.div>
            )}
            {step === 3 && (
              <motion.div key="text3" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 1 }}>
                <p style={{ fontFamily: "'Poppins', sans-serif", color: '#5B0E2D', fontSize: '1.4rem', fontWeight: 600, margin: 0, letterSpacing: '0.05em' }}>
                  Support system.
                </p>
                <p style={{ fontFamily: "'Poppins', sans-serif", color: '#7A133C', fontSize: '1.4rem', fontWeight: 600, margin: '0.2rem 0' }}>
                  Personal roasting machine.
                </p>
              </motion.div>
            )}
            {step === 4 && (
              <motion.div key="text4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }} transition={{ duration: 1.5 }}>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: '#3A081B', fontSize: '2rem', fontWeight: 700 }}>
                  Somehow... still one of my favourite people. ❤️
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Physical Photograph 1 (Support) */}
        <motion.div
          animate={
            step === 0 ? { x: 0, y: 0, rotate: 2, opacity: 1, scale: 1 } :
            step === 1 ? { x: -window.innerWidth * 0.25, y: -20, rotate: -8, opacity: 0.6, scale: 0.85 } :
            step >= 2 ? { x: -window.innerWidth * 0.35, y: -30, rotate: -15, opacity: 0.3, scale: 0.8 } : {}
          }
          transition={{ duration: 1.5, ease: "easeInOut" }}
          onClick={() => onImageClick("/images/brothers/manav1.jpg")}
          style={{
            position: 'absolute',
            zIndex: 10,
            width: 'min(420px, 90vw)',
            height: 'min(550px, 75vh)',
            background: '#fff',
            padding: '8px 8px 40px 8px',
            borderRadius: '6px',
            boxShadow: '0 12px 30px rgba(91,14,45,0.2)',
            backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")',
            cursor: 'pointer'
          }}
        >
          <img 
            src="/images/brothers/manav1.jpg"
            alt="Manav" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '2px', pointerEvents: 'none' }} 
          />
        </motion.div>

        {/* Physical Photograph 2 (Roast) */}
        <motion.div
          initial={{ x: window.innerWidth * 0.1, y: 50, rotate: 10, opacity: 0, scale: 0.7 }}
          animate={
            step === 2 ? { x: window.innerWidth * 0.25, y: 20, rotate: 8, opacity: 0.6, scale: 0.85 } :
            step >= 3 ? { x: window.innerWidth * 0.35, y: 30, rotate: 15, opacity: 0.3, scale: 0.8 } : {}
          }
          transition={{ duration: 1.5, ease: "easeInOut" }}
          onClick={() => onImageClick("/images/brothers/manav2.jpg")}
          style={{
            position: 'absolute',
            zIndex: 9,
            width: 'min(420px, 90vw)',
            height: 'min(550px, 75vh)',
            background: '#fff',
            padding: '8px 8px 40px 8px',
            borderRadius: '6px',
            boxShadow: '0 12px 30px rgba(91,14,45,0.2)',
            backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")',
            cursor: 'pointer'
          }}
        >
          <img 
            src="/images/brothers/manav2.jpg" 
            alt="Manav Roasting" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '2px', pointerEvents: 'none' }} 
          />
        </motion.div>
      </div>

      {/* Button to start interaction */}
      <AnimatePresence>
        {step === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1, duration: 1 }}
            style={{ marginTop: '2rem', zIndex: 20 }}
          >
            <motion.button
              onClick={handleReveal}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: 'transparent',
                color: '#5B0E2D',
                border: '1px solid rgba(212,168,67,0.6)',
                padding: '0.8rem 2rem',
                borderRadius: '30px',
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.9rem',
                letterSpacing: '0.1em',
                cursor: 'pointer',
                backdropFilter: 'blur(5px)'
              }}
            >
              Unravel the bond...
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// 2. Letter Phase
const LetterPhase = ({ brother }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', width: '100%' }}
    >
      {!isOpen ? (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            style={{
              padding: '2rem 3rem', background: 'rgba(255, 255, 255, 0.9)',
              border: '1px solid rgba(212, 168, 67, 0.4)', borderRadius: '12px',
              boxShadow: '0 8px 32px rgba(91, 14, 45, 0.1)', cursor: 'pointer', textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✉️</div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: '#5B0E2D', fontSize: '1.5rem', fontWeight: 600 }}>
              Read Letter
            </p>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ scaleY: 0, opacity: 0, originY: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            width: 'min(800px, 90vw)',
            padding: '3rem 2.5rem',
            background: '#FFFDF8',
            backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")',
            borderRadius: '8px',
            boxShadow: '0 12px 40px rgba(91, 14, 45, 0.15)',
            border: '1px solid rgba(212,168,67,0.2)',
            position: 'relative'
          }}
        >
          <motion.p 
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: 'clamp(1.5rem, 4vw, 1.8rem)',
              color: '#3A081B',
              lineHeight: 1.8,
              position: 'relative',
              zIndex: 2
            }}
          >
            {brother.letter.split(' ').map((word, i) => {
              return (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 + i * 0.12, duration: 0.4 }}
                  style={{ display: 'inline-block', marginRight: '0.4rem' }}
                >
                  {word}
                </motion.span>
              )
            })}
          </motion.p>
        </motion.div>
      )}
    </motion.div>
  )
}

export default function ManavPage({ brotherId }) {
  const setBrother = useStore(state => state.setActiveBrother)
  const brother = BROTHERS.find(b => b.id === brotherId)
  
  const [phase, setPhase] = useState(0) 
  const [viewerImage, setViewerImage] = useState(null)

  const handleNextPhase = () => setPhase(p => p + 1)

  if (!brother) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        width: '100%', height: '100%', position: 'relative', overflow: 'hidden'
      }}
    >
      <PhotoViewer src={viewerImage} onClose={() => setViewerImage(null)} />
      {/* Dynamic Background */}
      <motion.div
        animate={{
          background: phase === 0 
            ? 'radial-gradient(circle at center, #F4E7D3 0%, #E8D5B5 100%)' // Warm ivory
            : 'radial-gradient(circle at center, #F9F3E9 0%, #E8D5B5 100%)' // Slightly lighter
        }}
        transition={{ duration: 2 }}
        style={{ position: 'absolute', inset: 0, zIndex: 0 }}
      />
      
      {/* Floating Particles (Rakhi Aesthetic) */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', overflow: 'hidden' }}>
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              x: [0, i % 2 === 0 ? 15 : -15, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2
            }}
            style={{
              position: 'absolute',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              background: '#D4A843',
              borderRadius: '50%',
              boxShadow: '0 0 10px rgba(212, 168, 67, 0.5)'
            }}
          />
        ))}
      </div>

      <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <AnimatePresence mode="wait">
          {phase === 0 && <CinematicPhase key="cinematic" brother={brother} onComplete={handleNextPhase} onImageClick={setViewerImage} />}
          {phase === 1 && <LetterPhase key="letter" brother={brother} />}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          zIndex: 20
        }}
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setBrother(null)}
          style={{
            background: 'rgba(255, 255, 255, 0.8)',
            color: '#5B0E2D',
            border: '1px solid rgba(212, 168, 67, 0.3)',
            padding: '0.8rem 2rem',
            borderRadius: '30px',
            fontFamily: "'Cinzel Decorative', serif",
            fontSize: '0.9rem',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
            backdropFilter: 'blur(5px)'
          }}
        >
          RETURN TO WALL
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
