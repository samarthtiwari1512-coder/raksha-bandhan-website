import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../../stores/useStore'
import { BROTHERS } from '../../utils/constants'
import PhotoViewer from './PhotoViewer'
import PhotoSwipeCard from './PhotoSwipeCard'
import usePausableTimeout from '../../hooks/usePausableTimeout'

/**
 * VeeranshhPage — "The Chaos Archive"
 * A playful, chaotic, and eventually emotional interaction.
 */

// 1. Intro Phase
const IntroPhase = ({ onNext }) => {
  const [step, setStep] = useState(0)

  usePausableTimeout(() => setStep(1), 2000)
  usePausableTimeout(() => setStep(2), 4000)
  usePausableTimeout(() => onNext(), 6500)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8 }}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', height: '100%', textAlign: 'center'
      }}
    >
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.h2
            key="alert"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            style={{
              fontFamily: "'Cinzel Decorative', serif",
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              color: '#D4A843',
              letterSpacing: '0.1em'
            }}
          >
            ⚠️ ALERT ⚠️
          </motion.h2>
        )}
        {step === 1 && (
          <motion.h2
            key="entered"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            style={{
              fontFamily: "'Cinzel Decorative', serif",
              fontSize: 'clamp(1.2rem, 3vw, 2rem)',
              color: '#7A133C',
              letterSpacing: '0.15em'
            }}
          >
            VEERANSHH HAS ENTERED
          </motion.h2>
        )}
        {step === 2 && (
          <motion.h1
            key="title"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
            style={{
              fontFamily: "'Cinzel Decorative', serif",
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: 700,
              color: '#5B0E2D',
              letterSpacing: '0.1em'
            }}
          >
            VEERANSHH
          </motion.h1>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// 2. Photos Phase
const PhotosPhase = ({ onComplete }) => {
  const [photoIndex, setPhotoIndex] = useState(0)
  const [viewerImage, setViewerImage] = useState(null)

  useEffect(() => {
    if (photoIndex === 2) {
      onComplete()
    }
  }, [photoIndex, onComplete])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 1, type: 'spring' }}
      style={{
        position: 'relative', width: '100%', height: '100%',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
      }}
    >
      <div style={{ position: 'relative', width: 'min(420px, 90vw)', height: 'min(550px, 75vh)', zIndex: 10 }}>
        <AnimatePresence>
          {photoIndex <= 1 && (
            <PhotoSwipeCard
              key="photo1"
              src="/images/brothers/veeranshh1.jpg"
              alt="Veeranshh memory"
              initialRotate={-8}
              zIndex={photoIndex === 1 ? 20 : 10}
              isActive={photoIndex === 1}
              onSwipe={() => {
                if (photoIndex === 1) setPhotoIndex(2)
              }}
              onClick={() => {
                if (photoIndex === 1) setViewerImage("/images/brothers/veeranshh1.jpg")
              }}
              exitAnimation={{ x: -200, opacity: 0, rotate: -20 }}
            />
          )}

          {photoIndex === 0 && (
            <PhotoSwipeCard
              key="photo2"
              src="/images/brothers/veeranshh2.jpg"
              alt="Veeranshh memory"
              initialRotate={3}
              zIndex={20}
              isActive={photoIndex === 0}
              onSwipe={() => {
                if (photoIndex === 0) setPhotoIndex(1)
              }}
              onClick={() => {
                if (photoIndex === 0) setViewerImage("/images/brothers/veeranshh2.jpg")
              }}
              exitAnimation={{ x: 200, opacity: 0, rotate: 20 }}
            />
          )}
        </AnimatePresence>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        style={{
          marginTop: '2.5rem',
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '1.2rem',
          color: '#3A081B',
          fontWeight: 600,
          background: 'rgba(255, 255, 255, 0.6)',
          padding: '0.5rem 1.5rem',
          borderRadius: '20px',
          boxShadow: '0 4px 12px rgba(91, 14, 45, 0.05)'
        }}
      >
        {photoIndex === 0 ? "swipe it away..." : "keep swiping..."}
      </motion.p>

      {viewerImage && (
        <PhotoViewer src={viewerImage} onClose={() => setViewerImage(null)} />
      )}
    </motion.div>
  )
}

// 3. Chaos Meter Phase
const ChaosMeterPhase = ({ onComplete }) => {
  const [chaos, setChaos] = useState(0) // 0 to 100
  const [isBursting, setIsBursting] = useState(false)

  let text = "Suspiciously calm."
  if (chaos >= 20 && chaos < 40) text = "Something's happening..."
  if (chaos >= 40 && chaos < 60) text = "Yep. That's him."
  if (chaos >= 60 && chaos < 80) text = "Here we go again."
  if (chaos >= 80) text = "DRAMA LEVEL: VEERANSHHH 😂"

  const handleChange = (e) => {
    const val = parseInt(e.target.value)
    setChaos(val)
    if (val === 100 && !isBursting) {
      setIsBursting(true)
      setTimeout(() => {
        onComplete()
      }, 2500)
    }
  }

  // Wiggle calculation based on chaos
  const wiggleX = chaos > 0 ? (chaos / 100) * 10 : 0
  const wiggleRot = chaos > 0 ? (chaos / 100) * 5 : 0

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
      transition={{ duration: 1 }}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        height: '100%', width: '100%', padding: '2rem', textAlign: 'center', position: 'relative'
      }}
    >
      {/* Dynamic particles based on chaos level */}
      {chaos > 0 && Array.from({ length: Math.floor(chaos / 5) }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{
            opacity: [0, 0.8, 0],
            x: (Math.random() - 0.5) * 300,
            y: (Math.random() - 0.5) * 300,
            rotate: Math.random() * 360
          }}
          transition={{ duration: 1 + Math.random(), repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: Math.random() * 8 + 4,
            height: Math.random() * 8 + 4,
            background: Math.random() > 0.5 ? '#D4A843' : '#7A133C',
            borderRadius: '50%',
            zIndex: 0,
            pointerEvents: 'none'
          }}
        />
      ))}

      {/* Burst Particles */}
      {isBursting && Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={`burst-${i}`}
          initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          animate={{
            opacity: 0,
            x: (Math.random() - 0.5) * 800,
            y: (Math.random() - 0.5) * 800,
            scale: 0,
            rotate: Math.random() * 720
          }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{
            position: 'absolute',
            width: 12,
            height: 12,
            background: Math.random() > 0.5 ? '#D4A843' : '#5B0E2D',
            borderRadius: '2px',
            zIndex: 10,
            pointerEvents: 'none'
          }}
        />
      ))}

      <motion.div
        animate={{
          x: [-wiggleX, wiggleX, -wiggleX],
          rotate: [-wiggleRot, wiggleRot, -wiggleRot]
        }}
        transition={{ duration: 0.1, repeat: Infinity, ease: 'linear' }}
        style={{ zIndex: 5, width: '100%', maxWidth: '500px' }}
      >
        <h2 style={{
          fontFamily: "'Cinzel Decorative', serif",
          color: '#5B0E2D',
          fontSize: '2rem',
          marginBottom: '2rem'
        }}>
          HOW MUCH DRAMA?
        </h2>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', fontFamily: "'Poppins', sans-serif", fontWeight: 600, color: '#3A081B' }}>
          <span>CALM</span>
          <span>CHAOS</span>
        </div>

        <input 
          type="range" 
          min="0" 
          max="100" 
          value={chaos} 
          onChange={handleChange}
          disabled={isBursting}
          style={{
            width: '100%',
            appearance: 'none',
            height: '8px',
            background: `linear-gradient(90deg, #D4A843 ${chaos}%, #e0e0e0 ${chaos}%)`,
            borderRadius: '4px',
            outline: 'none',
            cursor: 'pointer',
            marginBottom: '2rem'
          }}
        />

        <motion.p
          key={text}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.5rem',
            color: chaos > 80 ? '#7A133C' : '#5B0E2D',
            fontWeight: 700,
            height: '40px'
          }}
        >
          {text}
        </motion.p>
      </motion.div>
    </motion.div>
  )
}

// 4. Envelope and Letter Phase
const LetterPhase = ({ brotherId }) => {
  const [isOpen, setIsOpen] = useState(false)
  const brother = BROTHERS.find(b => b.id === brotherId)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', width: '100%'
      }}
    >
      {!isOpen ? (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }} // Slowed down significantly
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 2 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontSize: '2rem',
              color: '#3A081B',
              marginBottom: '3rem',
              fontWeight: 600
            }}
          >
            Okay... jokes aside.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 3, duration: 1 }}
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
            position: 'relative',
            overflow: 'hidden' // for the golden thread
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
              if (word.includes("unfortunately") || word.includes("forever!")) {
                 return (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0 + i * 0.12, duration: 0.4 }}
                    style={{ display: 'inline-block', marginRight: '0.4rem', fontWeight: 'bold', color: '#5B0E2D', position: 'relative' }}
                  >
                    {word}
                    {word.includes("forever!") && (
                      <motion.svg
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ delay: 8.7, duration: 1.5, ease: "easeInOut" }}
                        style={{
                          position: 'absolute',
                          bottom: '-10px',
                          left: 0,
                          width: '100%',
                          height: '20px',
                          overflow: 'visible'
                        }}
                      >
                        <motion.path
                          d="M 0 10 Q 20 20 40 10 T 80 10"
                          fill="transparent"
                          stroke="#D4A843"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </motion.svg>
                    )}
                  </motion.span>
                )
              }
              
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

export default function VeeranshhPage({ brotherId }) {
  const setBrother = useStore(state => state.setActiveBrother)
  const [phase, setPhase] = useState(0) 
  // 0: Intro, 1: Photos, 2: Chaos Meter, 3: Letter

  const handleNextPhase = () => {
    setPhase(p => p + 1)
  }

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
        overflow: 'hidden' // hide any crazy particles
      }}
    >
      {/* Dynamic Background Effects depending on phase */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.2, backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")', pointerEvents: 'none' }} />
      
      {/* Warm Vignette for Letter Phase */}
      <motion.div 
        animate={{ opacity: phase === 3 ? 0.6 : 0.3 }}
        transition={{ duration: 2 }}
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(circle, transparent 30%, #5B0E2D 150%)'
        }}
      />

      {/* Main Content Area */}
      <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <AnimatePresence mode="wait">
          {phase === 0 && <IntroPhase key="phase0" onNext={handleNextPhase} />}
          {phase === 1 && <PhotosPhase key="phase1" onComplete={handleNextPhase} />}
          {phase === 2 && <ChaosMeterPhase key="phase2" onComplete={handleNextPhase} />}
          {phase === 3 && <LetterPhase key="phase3" brotherId={brotherId} />}
        </AnimatePresence>
      </div>

      {/* Persistent Back Button */}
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
