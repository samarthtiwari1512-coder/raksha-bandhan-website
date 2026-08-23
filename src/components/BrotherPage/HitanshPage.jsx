import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../../stores/useStore'
import { BROTHERS } from '../../utils/constants'
import PhotoViewer from './PhotoViewer'
import usePausableTimeout from '../../hooks/usePausableTimeout'

// 1. Cinematic Phase (Intro + Photo Shift + Text Reveal)
const CinematicPhase = ({ brother, onComplete, onImageClick }) => {
  const [step, setStep] = useState(0) // 0: initial, 1: shift photo & text 1, 2: text 2, 3: text 3, 4: complete

  usePausableTimeout(
    () => setStep(2),
    step >= 1 && step < 2 ? 2500 : null
  )
  usePausableTimeout(
    () => setStep(3),
    step >= 1 && step < 3 ? 5000 : null
  )
  usePausableTimeout(
    () => onComplete(),
    step >= 1 ? 8000 : null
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
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', width: '100%' }}
    >
      <AnimatePresence>
        {step === 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1 }}
            style={{ textAlign: 'center', marginBottom: '2rem' }}
          >
            <h1 style={{ fontFamily: "'Cinzel Decorative', serif", color: '#5B0E2D', fontSize: '3rem', margin: 0, letterSpacing: '0.2em' }}>
              HITANSH
            </h1>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: '#7A133C', fontSize: '1.5rem', marginTop: '0.5rem' }}>
              My permanent headache. 😂
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '50vh' }}>
        
        {/* Hidden Typography Reveal */}
        <div style={{ position: 'absolute', zIndex: 5, textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '80vw' }}>
          <AnimatePresence>
            {step >= 1 && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ fontFamily: "'Poppins', sans-serif", color: '#5B0E2D', fontSize: '1.3rem', fontWeight: 500 }}
              >
                Behind all the irritating me 24/7...
              </motion.p>
            )}
            {step >= 2 && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ fontFamily: "'Poppins', sans-serif", color: '#7A133C', fontSize: '1.3rem', fontWeight: 500 }}
              >
                ...you're always there when I need you. ❤️
              </motion.p>
            )}
            {step >= 3 && (
              <motion.p
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: '#3A081B', fontSize: '2rem', fontWeight: 700, marginTop: '1rem' }}
              >
                One of my favourite idiots. 😭❤️
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Physical Photograph 1 */}
        <motion.div
          animate={step === 0 ? {
            x: 0, y: 0, rotate: -2, opacity: 1
          } : {
            x: -window.innerWidth * 0.22, // Move left
            y: 30,
            rotate: -12,
            opacity: 0.8,
            scale: 0.9
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          style={{
            position: 'absolute',
            zIndex: 10,
            width: 'min(420px, 90vw)',
            height: 'min(550px, 75vh)',
            background: '#fff',
            padding: '8px 8px 40px 8px',
            borderRadius: '6px',
            boxShadow: '0 12px 30px rgba(91,14,45,0.2)',
            backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")'
          }}
        >
          <img 
            src={brother.photo} 
            alt="Hitansh" 
            onClick={() => onImageClick(brother.photo)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '2px', cursor: 'pointer' }} 
          />
        </motion.div>

        {/* Physical Photograph 2 (Appears on click) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
          animate={step === 0 ? {
            opacity: 0, scale: 0.8, rotate: 0
          } : {
            x: window.innerWidth * 0.22, // Move right
            y: -10,
            rotate: 8,
            opacity: 0.8,
            scale: 0.9
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          style={{
            position: 'absolute',
            zIndex: 9,
            width: 'min(420px, 90vw)',
            height: 'min(550px, 75vh)',
            background: '#fff',
            padding: '8px 8px 40px 8px',
            borderRadius: '6px',
            boxShadow: '0 12px 30px rgba(91,14,45,0.2)',
            backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")'
          }}
        >
          <img 
            src="/images/brothers/hitansh2.jpg" 
            alt="Hitansh 2" 
            onClick={() => onImageClick("/images/brothers/hitansh2.jpg")}
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '2px', cursor: 'pointer' }} 
          />
        </motion.div>
      </div>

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
                border: '1px solid rgba(91,14,45,0.4)',
                padding: '0.8rem 2rem',
                borderRadius: '30px',
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.9rem',
                letterSpacing: '0.1em',
                cursor: 'pointer',
                backdropFilter: 'blur(5px)'
              }}
            >
              But there's more...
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

export default function HitanshPage({ brotherId }) {
  const setBrother = useStore(state => state.setActiveBrother)
  const brother = BROTHERS.find(b => b.id === brotherId)
  
  const [phase, setPhase] = useState(0) // 0: cinematic, 1: letter
  const [viewerImage, setViewerImage] = useState(null)

  const handleNextPhase = () => setPhase(p => p + 1)

  if (!brother) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #F8E8C0 0%, #E3C185 100%)',
        overflow: 'hidden'
      }}
    >
      <PhotoViewer src={viewerImage} onClose={() => setViewerImage(null)} />
      <div style={{ position: 'absolute', inset: 0, opacity: 0.2, backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")', pointerEvents: 'none' }} />
      
      <motion.div 
        animate={{ opacity: phase === 1 ? 0.6 : 0 }}
        transition={{ duration: 2 }}
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(circle, transparent 30%, #5B0E2D 150%)'
        }}
      />

      <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <AnimatePresence mode="wait">
          {phase === 0 && <CinematicPhase key="cinematic" brother={brother} onComplete={handleNextPhase} onImageClick={setViewerImage} />}
          {phase === 1 && <LetterPhase key="letter" brother={brother} />}
        </AnimatePresence>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={() => setBrother(null)}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 100,
          background: 'rgba(255, 255, 255, 0.8)',
          border: '1px solid rgba(212, 168, 67, 0.5)',
          padding: '0.8rem 2rem',
          borderRadius: '30px',
          fontFamily: "'Cinzel Decorative', serif",
          color: '#5B0E2D',
          fontWeight: 700,
          cursor: 'pointer',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}
        whileHover={{ scale: 1.05, background: '#FFF' }}
        whileTap={{ scale: 0.95 }}
      >
        Return to Wall
      </motion.button>
    </motion.div>
  )
}
