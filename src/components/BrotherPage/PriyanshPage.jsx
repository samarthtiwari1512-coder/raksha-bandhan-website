import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../../stores/useStore'
import { BROTHERS } from '../../utils/constants'
import PhotoViewer from './PhotoViewer'
import usePausableTimeout from '../../hooks/usePausableTimeout'

// 1. Cinematic Phase (Vintage Intro & Advice)
const CinematicPhase = ({ brother, onComplete, onImageClick }) => {
  const [step, setStep] = useState(0)
  const [adviceClick, setAdviceClick] = useState(0)

  const adviceQuotes = [
    "Have you considered thinking about it?",
    "I told you this would happen.",
    "You should probably listen to me.",
    "Annoyingly... sometimes he's right. 😂"
  ]

  usePausableTimeout(() => setStep(1), step === 0 ? 2500 : null)
  usePausableTimeout(() => setStep(2), step === 1 ? 2500 : null) // 5000 total

  const handleAdviceClick = () => {
    if (adviceClick < adviceQuotes.length - 1) {
      setAdviceClick(prev => prev + 1)
    }
    if (adviceClick === adviceQuotes.length - 2) {
      setTimeout(() => onComplete(), 2500)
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
      <div style={{ position: 'absolute', top: '10%', textAlign: 'center', zIndex: 10 }}>
        <h1 style={{ fontFamily: "'Cinzel Decorative', serif", color: '#5B0E2D', fontSize: '2.5rem', margin: 0, letterSpacing: '0.2em' }}>
          PRIYANSH
        </h1>
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.p
              key="text1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: '#7A133C', fontSize: '1.5rem', marginTop: '0.5rem' }}
            >
              Younger by age.
            </motion.p>
          )}
          {step >= 1 && (
            <motion.p
              key="text2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: '#7A133C', fontSize: '1.5rem', marginTop: '0.5rem' }}
            >
              Elderly by soul. 😂
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '60vh', marginTop: '4rem' }}>
        <AnimatePresence>
          {step >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{
                position: 'absolute',
                zIndex: 5,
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
                alt="Priyansh" 
                onClick={() => onImageClick(brother.photo)}
                style={{ 
                  width: '100%', height: '100%', objectFit: 'cover', borderRadius: '2px', cursor: 'pointer',
                  filter: 'sepia(0.6) contrast(1.1) brightness(0.9)'
                }} 
              />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {step >= 2 && (
            <motion.div
              initial={{ opacity: 0, x: 50, rotate: 5 }}
              animate={{ opacity: 1, x: window.innerWidth > 768 ? 200 : 120, y: window.innerWidth > 768 ? 50 : 100, rotate: 10 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.8, type: 'spring' }}
              onClick={handleAdviceClick}
              whileHover={{ scale: 1.05, rotate: 12 }}
              whileTap={{ scale: 0.95 }}
              style={{
                position: 'absolute',
                zIndex: 15,
                width: 'min(240px, 60vw)',
                background: '#FFFDF8',
                border: '1px solid #D4A843',
                padding: '1.5rem',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(91,14,45,0.2)',
                cursor: 'pointer',
                textAlign: 'center',
                backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")'
              }}
            >
              <div style={{ fontSize: '0.7rem', color: '#D4A843', letterSpacing: '0.1em', fontWeight: 700, marginBottom: '0.8rem', fontFamily: "'Poppins', sans-serif" }}>
                PRIYANSH'S UNNECESSARY ADVICE™
              </div>
              
              <AnimatePresence mode="wait">
                <motion.p
                  key={adviceClick}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  style={{
                    fontFamily: "'Caveat', cursive",
                    color: adviceClick === adviceQuotes.length - 1 ? '#7A133C' : '#3A081B',
                    fontSize: adviceClick === adviceQuotes.length - 1 ? '1.4rem' : '1.3rem',
                    fontWeight: adviceClick === adviceQuotes.length - 1 ? 700 : 500,
                    margin: 0
                  }}
                >
                  "{adviceQuotes[adviceClick]}"
                </motion.p>
              </AnimatePresence>
              
              {adviceClick < adviceQuotes.length - 2 && (
                <div style={{ marginTop: '1rem', fontSize: '0.65rem', color: '#aaa', fontStyle: 'italic' }}>
                  (tap to receive more wisdom)
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

// 2. Emotional Transition Phase
const TransitionPhase = ({ brother, onComplete, onImageClick }) => {
  const [step, setStep] = useState(0)

  usePausableTimeout(() => setStep(1), 1000)
  usePausableTimeout(() => setStep(2), 3000)
  usePausableTimeout(() => setStep(3), 6000)
  usePausableTimeout(() => setStep(4), 9000)
  usePausableTimeout(() => onComplete(), 13000)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', width: '100%', position: 'relative' }}
    >
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '50vh' }}>
        
        {/* Photo 1 fading to natural */}
        <motion.div
          animate={step >= 1 ? { x: -window.innerWidth * 0.15, rotate: -8 } : { x: 0, rotate: 0 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          style={{
            position: 'absolute',
            zIndex: 10,
            width: 'min(280px, 60vw)',
            height: 'min(360px, 50vh)',
            background: '#fff',
            padding: '8px 8px 40px 8px',
            borderRadius: '4px',
            boxShadow: '0 15px 40px rgba(0,0,0,0.3)',
            backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")'
          }}
        >
          <motion.img 
            src={brother.photo} 
            alt="Priyansh" 
            onClick={() => onImageClick(brother.photo)}
            animate={{ filter: step >= 1 ? 'sepia(0) contrast(1) brightness(1)' : 'sepia(0.6) contrast(1.1) brightness(0.9)' }}
            transition={{ duration: 3 }}
            style={{ 
              width: '100%', height: '100%', objectFit: 'cover', borderRadius: '2px', cursor: 'pointer'
            }} 
          />
        </motion.div>

        {/* Photo 2 fading in */}
        <motion.div
          initial={{ opacity: 0, x: 0, rotate: 0 }}
          animate={step >= 1 ? { opacity: 1, x: window.innerWidth * 0.15, rotate: 8 } : { opacity: 0 }}
          transition={{ duration: 2, ease: "easeInOut", delay: 1 }}
          style={{
            position: 'absolute',
            zIndex: 9,
            width: 'min(280px, 60vw)',
            height: 'min(360px, 50vh)',
            background: '#fff',
            padding: '8px 8px 40px 8px',
            borderRadius: '4px',
            boxShadow: '0 15px 40px rgba(0,0,0,0.2)',
            backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")'
          }}
        >
          <img 
            src="/images/brothers/priyansh2.jpg" 
            alt="Priyansh 2" 
            onClick={() => onImageClick("/images/brothers/priyansh2.jpg")}
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '2px', cursor: 'pointer' }} 
          />
        </motion.div>
      </div>

      <div style={{ height: '80px', marginTop: '3rem', textAlign: 'center', zIndex: 15 }}>
        <AnimatePresence mode="wait">
          {step === 2 && (
            <motion.p
              key="t1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8 }}
              style={{ fontFamily: "'Poppins', sans-serif", color: '#5B0E2D', fontSize: '1.2rem', fontWeight: 500 }}
            >
              Jokes apart...
            </motion.p>
          )}
          {step === 3 && (
            <motion.p
              key="t2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8 }}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: '#7A133C', fontSize: '1.8rem', fontWeight: 600 }}
            >
              I'm genuinely lucky to have you. ❤️
            </motion.p>
          )}
          {step >= 4 && (
            <motion.p
              key="t3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              style={{ fontFamily: "'Cormorant Garamond', serif", color: '#5B0E2D', fontSize: '1.6rem', fontWeight: 600 }}
            >
              Some comfort only siblings understand.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

// 3. Letter Phase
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
              fontSize: 'clamp(1.2rem, 3vw, 1.5rem)',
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
                  transition={{ delay: 1.0 + i * 0.08, duration: 0.4 }}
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

export default function PriyanshPage({ brotherId }) {
  const setBrother = useStore(state => state.setActiveBrother)
  const brother = BROTHERS.find(b => b.id === brotherId)
  
  const [phase, setPhase] = useState(0) // 0: cinematic, 1: transition, 2: letter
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
        animate={{ opacity: phase === 2 ? 0.6 : 0 }}
        transition={{ duration: 2 }}
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(circle, transparent 30%, #5B0E2D 150%)'
        }}
      />

      <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <AnimatePresence mode="wait">
          {phase === 0 && <CinematicPhase key="cinematic" brother={brother} onComplete={handleNextPhase} onImageClick={setViewerImage} />}
          {phase === 1 && <TransitionPhase key="transition" brother={brother} onComplete={handleNextPhase} onImageClick={setViewerImage} />}
          {phase === 2 && <LetterPhase key="letter" brother={brother} />}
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
          cursor: 'pointer',
          letterSpacing: '0.1em'
        }}
        whileHover={{ background: 'rgba(212, 168, 67, 0.1)' }}
      >
        ← BACK TO WALL
      </motion.button>
    </motion.div>
  )
}
