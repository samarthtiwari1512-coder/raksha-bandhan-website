import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../../stores/useStore'
import { BROTHERS } from '../../utils/constants'
import PhotoViewer from './PhotoViewer'
import PhotoSwipeCard from './PhotoSwipeCard'

/**
 * ArhamPage — "The Little Corner of My Heart"
 * A unique, cute, warm, and playful interaction for the youngest brother.
 */

const IntroPhase = ({ onNext }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.8 }}
    style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', height: '100%',
    }}
  >
    <motion.h1
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      style={{
        fontFamily: "'Cinzel Decorative', serif",
        fontSize: 'clamp(2rem, 5vw, 3rem)',
        fontWeight: 700,
        color: '#5B0E2D',
        marginBottom: '0.2rem',
        letterSpacing: '0.1em'
      }}
    >
      ARHAM
    </motion.h1>
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6 }}
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontStyle: 'italic',
        fontSize: '1.6rem',
        color: '#7A133C',
        marginBottom: '3rem',
        fontWeight: 600
      }}
    >
      my precious little brother ❤️
    </motion.p>

    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 100 }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}
      onClick={onNext}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1], filter: ['drop-shadow(0 0 4px #D4A843)', 'drop-shadow(0 0 12px #D4A843)', 'drop-shadow(0 0 4px #D4A843)'] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ fontSize: '4rem', marginBottom: '1rem', color: '#7A133C' }}
      >
        ❤️
      </motion.div>
      <motion.p
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{
          fontFamily: "'Poppins', sans-serif",
          fontSize: '1rem',
          color: '#3A081B',
          fontWeight: 600,
          letterSpacing: '0.05em',
          textAlign: 'center'
        }}
      >
        You've made a little corner in my heart.<br />
        <span style={{ fontSize: '0.85rem', color: '#7A133C', opacity: 0.8, display: 'block', marginTop: '0.5rem' }}>(Tap the heart to open)</span>
      </motion.p>
    </motion.div>
  </motion.div>
)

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
      {/* Background Golden Glow/Particles from the heart expanding */}
      <motion.div
        initial={{ opacity: 1, scale: 0.5 }}
        animate={{ opacity: 0, scale: 3 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        style={{
          position: 'absolute', width: 200, height: 200, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212,168,67,0.6) 0%, transparent 70%)',
          zIndex: 0, pointerEvents: 'none'
        }}
      />

      <div style={{ position: 'relative', width: 'min(420px, 90vw)', height: 'min(550px, 75vh)', zIndex: 10 }}>
        <AnimatePresence>
          {photoIndex <= 1 && (
            <PhotoSwipeCard
              key="photo2"
              src="/images/brothers/arham1.jpg"
              alt="Arham memory"
              initialRotate={-6}
              zIndex={photoIndex === 1 ? 20 : 10}
              isActive={photoIndex === 1}
              onSwipe={() => {
                if (photoIndex === 1) setPhotoIndex(2)
              }}
              onClick={() => {
                if (photoIndex === 1) setViewerImage("/images/brothers/arham1.jpg")
              }}
              exitAnimation={{ x: -200, opacity: 0, rotate: -20 }}
            />
          )}

          {photoIndex === 0 && (
            <PhotoSwipeCard
              key="photo1"
              src="/images/brothers/arham2.jpg"
              alt="Arham memory"
              initialRotate={2}
              zIndex={20}
              isActive={photoIndex === 0}
              onSwipe={() => {
                if (photoIndex === 0) setPhotoIndex(1)
              }}
              onClick={() => {
                if (photoIndex === 0) setViewerImage("/images/brothers/arham2.jpg")
              }}
              exitAnimation={{ x: 200, opacity: 0, rotate: 20 }}
            />
          )}
        </AnimatePresence>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ delay: 1 }}
        style={{
          marginTop: '3.5rem',
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: 'italic',
          color: '#3A081B',
          fontSize: '1.4rem',
          fontWeight: 600,
          textShadow: '0 2px 4px rgba(255,255,255,0.5)'
        }}
      >
        {photoIndex === 0 ? "there's another memory... (swipe it away)" : "swipe to read my letter..."}
      </motion.p>

      {/* Fullscreen Photo Viewer */}
      {viewerImage && (
        <PhotoViewer src={viewerImage} onClose={() => setViewerImage(null)} />
      )}
    </motion.div>
  )
}

const LetterPhase = ({ brother, onComplete }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%'
      }}
    >
      {!isOpen ? (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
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
            There's something I want you to know...
          </p>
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
            border: '1px solid rgba(212,168,67,0.2)'
          }}
        >
          <motion.p 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 1 },
              visible: { opacity: 1, transition: { delay: 1.0, staggerChildren: 0.12 } }
            }}
            style={{
              fontFamily: "'Caveat', cursive",
              fontSize: 'clamp(1.5rem, 4vw, 1.8rem)',
              color: '#3A081B',
              lineHeight: 1.6,
              margin: 0,
              fontWeight: 500,
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.3em'
            }}>
            {brother.letter.split(' ').map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.4 }}
              >
                {word}
              </motion.span>
            ))}
          </motion.p>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 + (brother.letter.split(' ').length * 0.12) + 0.5 }}
            onClick={onComplete}
            style={{
              marginTop: '2.5rem', background: 'transparent', border: 'none',
              fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic',
              color: '#7A133C', fontSize: '1.3rem', cursor: 'pointer', width: '100%',
              textAlign: 'center', fontWeight: 600
            }}
          >
            tap to close softly...
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  )
}

const EndingPhase = () => {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 1200)
    const t2 = setTimeout(() => setStep(2), 2400)
    const t3 = setTimeout(() => setStep(3), 3600)
    const t4 = setTimeout(() => setStep(4), 5000)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4) }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%'
      }}
    >
      <div style={{ height: '80px', display: 'flex', gap: '2rem', alignItems: 'center', marginBottom: '2rem' }}>
        <AnimatePresence>
          {step >= 1 && step < 4 && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, x: 50, opacity: 0 }}
              transition={{ type: 'spring' }}
              style={{ textAlign: 'center' }}
            >
              <div style={{ fontSize: '2rem' }}>✨</div>
              <div style={{ fontSize: '0.7rem', color: '#D4A843', fontFamily: "'Poppins', sans-serif", marginTop: '0.5rem', letterSpacing: '0.1em' }}>CHEER</div>
            </motion.div>
          )}
          {step >= 2 && step < 4 && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring' }}
              style={{ textAlign: 'center' }}
            >
              <div style={{ fontSize: '2rem' }}>🛡️</div>
              <div style={{ fontSize: '0.7rem', color: '#D4A843', fontFamily: "'Poppins', sans-serif", marginTop: '0.5rem', letterSpacing: '0.1em' }}>PROTECT</div>
            </motion.div>
          )}
          {step >= 3 && step < 4 && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, x: -50, opacity: 0 }}
              transition={{ type: 'spring' }}
              style={{ textAlign: 'center' }}
            >
              <div style={{ fontSize: '2rem' }}>🎁</div>
              <div style={{ fontSize: '0.7rem', color: '#D4A843', fontFamily: "'Poppins', sans-serif", marginTop: '0.5rem', letterSpacing: '0.1em' }}>SPOIL</div>
            </motion.div>
          )}

          {step >= 4 && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, filter: 'drop-shadow(0 0 20px rgba(212,168,67,0.8))' }}
              transition={{ duration: 1 }}
              style={{ fontSize: '3rem', color: '#7A133C' }}
            >
              ❤️
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {step >= 4 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            style={{ textAlign: 'center' }}
          >
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '1.8rem', color: '#3A081B', margin: '0.2rem 0', fontWeight: 600 }}>
              Always my little brother.
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '1.8rem', color: '#3A081B', margin: '0.2rem 0', fontWeight: 600 }}>
              Always my little one. ❤️
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function ArhamPage({ brotherId }) {
  const brother = BROTHERS.find((b) => b.id === brotherId)
  const clearActiveBrother = useStore((s) => s.clearActiveBrother)
  
  // 0: intro, 1: photos, 2: letter, 3: ending
  const [phase, setPhase] = useState(0)

  if (!brother) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        width: '100%', height: '100vh', overflow: 'hidden',
        background: 'linear-gradient(135deg, #F8E8C0 0%, #E3C185 100%)',
        position: 'relative'
      }}
    >
      <div style={{ position: 'absolute', inset: 0, opacity: 0.2, backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(circle, transparent 30%, #5B0E2D 150%)', opacity: 0.6 }} />

      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        onClick={clearActiveBrother}
        style={{
          position: 'absolute', top: '1.5rem', left: '1.5rem', zIndex: 50,
          padding: '0.5rem 1.2rem', fontFamily: "'Poppins', sans-serif", fontSize: '0.8rem',
          fontWeight: 500, color: '#5B0E2D', background: 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(12px)', border: '1px solid rgba(212, 168, 67, 0.4)',
          borderRadius: '50px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem',
          boxShadow: '0 4px 16px rgba(91, 14, 45, 0.1)',
        }}
      >
        ← Back
      </motion.button>

      <AnimatePresence mode="wait">
        {phase === 0 && <IntroPhase key="intro" onNext={() => setPhase(1)} />}
        {phase === 1 && <PhotosPhase key="photos" onComplete={() => setPhase(2)} />}
        {phase === 2 && <LetterPhase key="letter" brother={brother} onComplete={() => setPhase(3)} />}
        {phase === 3 && <EndingPhase key="ending" />}
      </AnimatePresence>

      <AnimatePresence>
        {phase === 3 && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3, duration: 1 }}
            onClick={clearActiveBrother}
            style={{
              position: 'absolute',
              bottom: '4rem',
              left: '50%',
              transform: 'translateX(-50%)',
              padding: '0.8rem 2rem',
              background: 'linear-gradient(135deg, #7B1E2B 0%, #5B0E2D 100%)',
              border: '1px solid rgba(212,168,67,0.45)',
              borderRadius: '30px',
              color: '#F8E8C0',
              fontFamily: "'Cinzel Decorative', serif",
              fontSize: '0.9rem',
              letterSpacing: '0.07em',
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(0,0,0,0.28)',
              zIndex: 60
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Go Back
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
