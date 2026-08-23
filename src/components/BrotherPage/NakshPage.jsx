import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../../stores/useStore'
import { BROTHERS } from '../../utils/constants'
import PhotoViewer from './PhotoViewer'
import PhotoSwipeCard from './PhotoSwipeCard'
import usePausableTimeout from '../../hooks/usePausableTimeout'

// 1. Intro Phase
const IntroPhase = ({ onNext }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 1 }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center' }}
    >
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1.5 }}
        style={{
          fontFamily: "'Cinzel Decorative', serif",
          fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
          color: '#5B0E2D',
          letterSpacing: '0.15em',
          marginBottom: '3rem'
        }}
      >
        One brother. Two effects.
      </motion.h2>

      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.0, duration: 1 }}
        onClick={onNext}
        style={{
          background: 'transparent',
          border: '1px solid #D4A843',
          padding: '1rem 3rem',
          borderRadius: '30px',
          fontFamily: "'Poppins', sans-serif",
          fontSize: '0.9rem',
          letterSpacing: '0.2em',
          color: '#5B0E2D',
          cursor: 'pointer',
          boxShadow: '0 4px 15px rgba(212, 168, 67, 0.2)'
        }}
        whileHover={{ scale: 1.05, background: 'rgba(212, 168, 67, 0.1)' }}
        whileTap={{ scale: 0.95 }}
      >
        SEE THE EFFECT →
      </motion.button>
    </motion.div>
  )
}

// 2. The Toggle Effect Phase
const EffectPhase = ({ brother, onComplete, onImageClick }) => {
  // 'blessing' or 'problem'
  const [mode, setMode] = useState('blessing')
  const [hasToggled, setHasToggled] = useState(false)

  const toggleMode = () => {
    setMode(prev => prev === 'blessing' ? 'problem' : 'blessing')
    setHasToggled(true)
  }

  // Generate particles based on mode
  const particles = Array.from({ length: 20 })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 1 }}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', width: '100%', position: 'relative'
      }}
    >
      {/* Dynamic Background Overlay */}
      <motion.div
        animate={{
          background: mode === 'blessing' 
            ? 'radial-gradient(circle, rgba(212,168,67,0.3) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(91,14,45,0.6) 0%, transparent 80%)'
        }}
        transition={{ duration: 0.8 }}
        style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}
      />

      {/* Particles */}
      {particles.map((_, i) => {
        const isBlessing = mode === 'blessing'
        return (
          <motion.div
            key={i + (isBlessing ? 'b' : 'p')}
            initial={{ opacity: 0, y: isBlessing ? 50 : 0, x: isBlessing ? 0 : (Math.random() - 0.5) * 100 }}
            animate={{ 
              opacity: [0, 0.8, 0],
              y: isBlessing ? -100 - Math.random() * 100 : (Math.random() - 0.5) * 200,
              x: isBlessing ? (Math.random() - 0.5) * 100 : (Math.random() - 0.5) * 200,
              rotate: isBlessing ? 0 : Math.random() * 360
            }}
            transition={{ 
              duration: isBlessing ? 3 + Math.random() * 2 : 0.5 + Math.random(), 
              repeat: Infinity,
              ease: isBlessing ? "easeOut" : "linear"
            }}
            style={{
              position: 'absolute',
              width: isBlessing ? 4 : 6,
              height: isBlessing ? 4 : 6,
              borderRadius: '50%',
              background: isBlessing ? '#D4A843' : '#7A133C',
              left: `${50 + (Math.random() - 0.5) * 80}%`,
              top: `${50 + (Math.random() - 0.5) * 80}%`,
              zIndex: 1,
              pointerEvents: 'none'
            }}
          />
        )
      })}

      {/* Mode Text */}
      <div style={{ height: '60px', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <AnimatePresence mode="wait">
          <motion.p
            key={mode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontSize: '1.8rem',
              color: mode === 'blessing' ? '#3A081B' : '#FFFDF8',
              fontWeight: 600,
              textShadow: mode === 'blessing' ? 'none' : '0 2px 10px rgba(0,0,0,0.5)'
            }}
          >
            {mode === 'blessing' ? "Actually... he's pretty great. ❤️" : "Okay, enough compliments. 😂"}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* The Photo */}
      <div style={{ width: 'min(420px, 90vw)', height: 'min(550px, 75vh)', position: 'relative', marginTop: '2rem' }}>
        <AnimatePresence mode="wait">
          <PhotoSwipeCard
            key={mode}
            src={mode === 'blessing' ? brother.photo : '/images/brothers/naksh2.jpg'}
            alt="Naksh"
            initialRotate={0}
            zIndex={10}
            onClick={() => onImageClick(mode === 'blessing' ? brother.photo : '/images/brothers/naksh2.jpg')}
            className={mode === 'problem' ? "wobble-shake" : ""}
          />
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div style={{ marginTop: '3rem', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
        <motion.button
          onClick={toggleMode}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            background: mode === 'blessing' ? '#7A133C' : '#D4A843',
            color: '#FFFDF8',
            border: 'none',
            padding: '0.8rem 2rem',
            borderRadius: '30px',
            fontFamily: "'Poppins', sans-serif",
            fontSize: '0.85rem',
            letterSpacing: '0.1em',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
          }}
        >
          SWITCH TO {mode === 'blessing' ? 'SERIOUS' : 'CUTE'} MODE
        </motion.button>

        <AnimatePresence>
          {hasToggled && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={onComplete}
              style={{
                background: 'transparent',
                border: 'none',
                color: mode === 'blessing' ? '#5B0E2D' : '#D4A843',
                fontFamily: "'Cinzel Decorative', serif",
                fontSize: '1rem',
                cursor: 'pointer',
                textDecoration: 'underline',
                textUnderlineOffset: '4px'
              }}
            >
              See the truth →
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

// 3. Truth Phase
const TruthPhase = ({ brother, onComplete }) => {
  const [step, setStep] = useState(0)

  usePausableTimeout(() => setStep(1), 1000)
  usePausableTimeout(() => setStep(2), 2500)
  usePausableTimeout(() => setStep(3), 5000)
  usePausableTimeout(() => onComplete(), 8000)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center' }}
    >
      <div style={{ height: '120px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1rem' }}>
        <AnimatePresence>
          {step >= 1 && (
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ fontFamily: "'Poppins', sans-serif", color: '#5B0E2D', fontSize: '1.2rem', fontWeight: 600, letterSpacing: '0.1em' }}
            >
              Confidence: 100%
            </motion.p>
          )}
          {step >= 2 && (
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ fontFamily: "'Poppins', sans-serif", color: '#7A133C', fontSize: '1.2rem', fontWeight: 600, letterSpacing: '0.1em' }}
            >
              Patience required: 2% 😂
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div style={{ height: '60px', marginTop: '3rem' }}>
        <AnimatePresence>
          {step >= 3 && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: '#3A081B', fontSize: '1.8rem', fontWeight: 600 }}
            >
              But somehow, I wouldn't change him. ❤️
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

// 4. Letter Phase (Exact same text animation as Arham/Veeranshh)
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

export default function NakshPage({ brotherId }) {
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
        animate={{ opacity: phase === 3 ? 0.6 : 0 }}
        transition={{ duration: 2 }}
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(circle, transparent 30%, #5B0E2D 150%)'
        }}
      />

      <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <AnimatePresence mode="wait">
          {phase === 0 && <IntroPhase key="intro" onNext={handleNextPhase} />}
          {phase === 1 && <EffectPhase key="effect" brother={brother} onComplete={handleNextPhase} onImageClick={setViewerImage} />}
          {phase === 2 && <TruthPhase key="truth" onComplete={handleNextPhase} />}
          {phase === 3 && <LetterPhase key="letter" brother={brother} />}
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
