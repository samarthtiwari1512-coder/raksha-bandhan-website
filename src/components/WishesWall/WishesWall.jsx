import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useSpring, useTransform, useMotionValue } from 'framer-motion'
import useStore from '../../stores/useStore'

export default function WishesWall() {
  const setCurrentScene = useStore((s) => s.setCurrentScene)
  const ceremonyStage = useStore((s) => s.ceremonyStage)
  const setCeremonyStage = useStore((s) => s.setCeremonyStage)
  const setRakhiDragPosition = useStore((s) => s.setRakhiDragPosition)

  const [message, setMessage] = useState("There's a little ceremony first.")
  
  // 2.5D tilt logic
  const containerRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springConfig = { damping: 30, stiffness: 100, mass: 1 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), springConfig)

  const handleMouseMove = (e) => {
    if (ceremonyStage >= 5) return // stop tilting if drag started
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  // Handle Rakhi Pick Up
  const handleRakhiPointerDown = (e) => {
    if (ceremonyStage !== 4) return
    e.preventDefault() // prevent native drag
    setRakhiDragPosition({ x: e.clientX, y: e.clientY })
    setCeremonyStage(5) // 5 = grabbed
    // Wait a tiny bit for React to flush, then hand off to RakhiCeremony (Scene 4)
    setTimeout(() => {
      setCurrentScene(4)
    }, 50) 
  }

  // Handle interactions
  const handleDiyaClick = () => {
    if (ceremonyStage === 0) {
      setCeremonyStage(1)
      setMessage("Light chases away the darkness.")
    }
  }

  const handleKumkumClick = () => {
    if (ceremonyStage === 1) {
      setCeremonyStage(2)
      setMessage("A blessing before the bond.")
    }
  }

  const handleSweetClick = () => {
    if (ceremonyStage === 2) {
      setCeremonyStage(3)
      setMessage("One for you... and one because I know you'll ask for more. 😌")
      
      // Auto progress to Rakhi Reveal after a short delay
      setTimeout(() => {
        setCeremonyStage(4)
        setMessage("Now, for the thread that never breaks.")
      }, 3000)
    }
  }

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={{
        width: '100%',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        position: 'relative',
        overflow: 'hidden',
        perspective: '1200px'
      }}
    >
      <AnimatePresence>
        {ceremonyStage < 5 && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            transition={{ duration: 0.8 }}
            style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
          >
            {/* Titles */}
            <div style={{ textAlign: 'center', zIndex: 10, flexShrink: 0, marginBottom: '2vh' }}>
              <h2 style={{
                fontFamily: "'Cinzel Decorative', serif",
                fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                color: '#D4A843',
                margin: 0,
                textShadow: '0 2px 10px rgba(212,168,67,0.3)',
                letterSpacing: '0.05em'
              }}>
                BEFORE THE RAKHI
              </h2>
              <AnimatePresence mode="wait">
                <motion.p
                  key={message}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 'clamp(1rem, 2vw, 1.3rem)',
                    color: '#5B0E2D',
                    marginTop: '0.5rem',
                    fontStyle: 'italic'
                  }}
                >
                  {message}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Progress Thread */}
            <div style={{ position: 'relative', width: '200px', height: '30px', zIndex: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0, marginBottom: '4vh' }}>
              <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'rgba(212,168,67,0.3)', zIndex: -1 }} />
              <motion.div 
                animate={{ width: `${Math.min((ceremonyStage / 3) * 100, 100)}%` }} 
                transition={{ duration: 0.8, ease: 'easeInOut' }}
                style={{ position: 'absolute', top: '50%', left: 0, height: '2px', background: '#D4A843', zIndex: -1, boxShadow: '0 0 8px #D4A843' }} 
              />
              {[0, 1, 2, 3].map(step => (
                <div key={step} style={{
                  width: '12px', height: '12px', borderRadius: '50%',
                  background: ceremonyStage >= step ? '#D4A843' : '#FDFBF7',
                  border: '2px solid #D4A843',
                  boxShadow: ceremonyStage >= step ? '0 0 10px #D4A843' : 'none',
                  transition: 'all 0.5s'
                }} />
              ))}
            </div>

            {/* 2.5D Thali Container */}
            <motion.div
              style={{
                width: 'min(650px, 92vw)',
                height: 'min(650px, 92vw)',
                maxHeight: '55vh', /* Ensure it doesn't overflow vertically on short screens */
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 1
              }}
            >
              {/* The Thali Base */}
              <div style={{
                position: 'absolute', inset: 0, borderRadius: '50%',
                background: 'radial-gradient(circle at 30% 30%, #FFE57F 0%, #FFD54F 20%, #D4A843 60%, #B38F36 100%)',
                boxShadow: '0 30px 60px rgba(91, 14, 45, 0.3), inset 0 -15px 40px rgba(179, 143, 54, 0.7), inset 0 15px 40px rgba(255, 255, 255, 0.6)',
                border: '4px solid rgba(255,253,248,0.5)',
                transform: 'translateZ(-10px)'
              }}>
                {/* Decorative Rings */}
                <div style={{ position: 'absolute', inset: '4%', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.4)', boxShadow: 'inset 0 0 30px rgba(179,143,54,0.4)' }} />
                <div style={{ position: 'absolute', inset: '12%', borderRadius: '50%', border: '1px dashed rgba(179,143,54,0.6)' }} />
                <div style={{ position: 'absolute', inset: '20%', borderRadius: '50%', background: 'conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.1) 45deg, transparent 90deg, rgba(255,255,255,0.1) 135deg, transparent 180deg, rgba(255,255,255,0.1) 225deg, transparent 270deg, rgba(255,255,255,0.1) 315deg, transparent 360deg)' }} />
              </div>

              {/* Ritual 1: Diya (Top) */}
              <motion.div 
                onClick={handleDiyaClick}
                whileHover={{ scale: ceremonyStage === 0 ? 1.05 : 1 }}
                style={{
                  position: 'absolute', top: '15%', left: '50%', marginLeft: '-45px',
                  width: '90px', height: '90px', cursor: ceremonyStage === 0 ? 'pointer' : 'default',
                  transform: 'translateZ(30px)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
              >
                {/* Diya Base */}
                <div style={{
                  position: 'absolute', bottom: '15px', width: '60px', height: '30px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #A85A32, #6E3018)',
                  boxShadow: '0 10px 15px rgba(0,0,0,0.3), inset 0 2px 5px rgba(255,255,255,0.3)',
                  border: '1px solid #C1734A'
                }}>
                  <div style={{ position: 'absolute', top: '-5px', left: '50%', marginLeft: '-25px', width: '50px', height: '20px', borderRadius: '50%', background: '#4A1D0B', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.8)' }} />
                </div>
                {/* Diya Flame */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: ceremonyStage >= 1 ? 1 : 0, scale: ceremonyStage >= 1 ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    position: 'absolute', bottom: '30px', width: '24px', height: '40px',
                    background: 'radial-gradient(ellipse at bottom, #FFF 0%, #FFE066 30%, #FF9900 60%, transparent 100%)',
                    borderRadius: '50% 50% 20% 20%',
                    filter: 'blur(1px)'
                  }}
                >
                  <motion.div 
                    animate={{ opacity: [0.6, 1, 0.7], scale: [0.95, 1.05, 0.9] }}
                    transition={{ duration: 0.15, repeat: Infinity, repeatType: 'reverse' }}
                    style={{ position: 'absolute', inset: -20, background: 'radial-gradient(circle, rgba(255,166,0,0.4) 0%, transparent 70%)', zIndex: -1, borderRadius: '50%' }}
                  />
                </motion.div>
                {ceremonyStage === 0 && <PulseRing />}
              </motion.div>

              {/* Ritual 2: Kumkum (Bottom Left) */}
              <motion.div
                onClick={handleKumkumClick}
                whileHover={{ scale: ceremonyStage === 1 ? 1.05 : 1 }}
                style={{
                  position: 'absolute', bottom: '25%', left: '20%',
                  width: '80px', height: '80px', cursor: ceremonyStage === 1 ? 'pointer' : 'default',
                  transform: 'translateZ(25px)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
              >
                <div style={{
                  position: 'absolute', width: '60px', height: '60px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #E6C27A, #B38F36)',
                  boxShadow: '0 8px 15px rgba(0,0,0,0.2), inset 0 2px 5px rgba(255,255,255,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'radial-gradient(circle, #931818, #5B0E2D)', boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.5)' }} />
                </div>
                {ceremonyStage === 1 && <PulseRing />}
                {/* Tilak Animation */}
                <AnimatePresence>
                  {ceremonyStage >= 2 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0, y: 0 }}
                      animate={{ opacity: [0, 1, 0], scale: 1.5, y: -40 }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                      style={{ position: 'absolute', width: '12px', height: '24px', background: '#931818', borderRadius: '50%', filter: 'blur(1px)' }}
                    />
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Ritual 3: Sweets (Bottom Right) */}
              <motion.div
                onClick={handleSweetClick}
                animate={ceremonyStage === 3 ? { y: -30, rotateZ: 5, scale: 1.1 } : { y: 0, rotateZ: 0, scale: 1 }}
                whileHover={{ scale: ceremonyStage === 2 ? 1.05 : 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                style={{
                  position: 'absolute', bottom: '25%', right: '20%',
                  width: '90px', height: '90px', cursor: ceremonyStage === 2 ? 'pointer' : 'default',
                  transform: 'translateZ(35px)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
              >
                <div style={{
                  position: 'absolute', width: '70px', height: '70px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #E6C27A, #B38F36)',
                  boxShadow: '0 8px 15px rgba(0,0,0,0.2), inset 0 2px 5px rgba(255,255,255,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <div style={{ width: '54px', height: '54px', borderRadius: '50%', background: '#F5E6CC', boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.2)' }}>
                    {/* The Sweet (Ladoo) */}
                    <div style={{ position: 'absolute', top: '10px', left: '15px', width: '25px', height: '25px', borderRadius: '50%', background: 'radial-gradient(circle at 30% 30%, #F5C542, #D4901C)', boxShadow: '2px 2px 4px rgba(0,0,0,0.2)' }} />
                    <div style={{ position: 'absolute', bottom: '12px', right: '12px', width: '28px', height: '28px', borderRadius: '50%', background: 'radial-gradient(circle at 30% 30%, #F5C542, #D4901C)', boxShadow: '2px 2px 4px rgba(0,0,0,0.2)' }} />
                  </div>
                </div>
                {ceremonyStage === 2 && <PulseRing />}
              </motion.div>

              {/* Ritual 4: Rakhi Reveal (Center) */}
              <AnimatePresence>
                {ceremonyStage >= 4 && (
                  <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 60, damping: 20 }}
                    style={{
                      position: 'absolute', top: '50%', left: '50%', marginLeft: '-80px', marginTop: '-80px',
                      width: '160px', height: '160px',
                      transform: 'translateZ(50px)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}
                  >
                    {/* Golden Glow Particles for Reveal */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 2] }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                      style={{ position: 'absolute', inset: -50, background: 'radial-gradient(circle, rgba(255,215,0,0.4) 0%, transparent 60%)', borderRadius: '50%' }}
                    />
                    
                    {/* Interactive Rakhi Object */}
                    <motion.div
                      onPointerDown={handleRakhiPointerDown}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 1.04 }}
                      animate={{ 
                        y: [0, -6, 0],
                        rotate: [-1, 1, -1] 
                      }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      style={{
                        position: 'relative', width: '100%', height: '100%', cursor: 'grab',
                        filter: 'drop-shadow(0 15px 25px rgba(0,0,0,0.3)) drop-shadow(0 4px 8px rgba(91,14,45,0.4))'
                      }}
                    >
                      <img 
                        src="/rakhi-transparent.png" 
                        alt="Rakhi" 
                        draggable={false}
                        style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }} 
                      />
                      {/* Pick Up Hint */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2, duration: 1 }}
                        style={{ position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)', textAlign: 'center', pointerEvents: 'none' }}
                      >
                        <p style={{ fontFamily: "'Cinzel Decorative', serif", color: '#5B0E2D', margin: 0, fontSize: '0.9rem', fontWeight: 600 }}>Take the Rakhi</p>
                        <p style={{ fontFamily: "'Cormorant Garamond', serif", color: '#8B2040', margin: 0, fontSize: '0.8rem', fontStyle: 'italic' }}>Carry it to his wrist.</p>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function PulseRing() {
  return (
    <motion.div
      animate={{ scale: [1, 1.5, 2], opacity: [0.8, 0, 0] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
      style={{
        position: 'absolute',
        inset: -10,
        borderRadius: '50%',
        border: '2px solid rgba(255,255,255,0.8)',
        zIndex: 10,
        pointerEvents: 'none'
      }}
    />
  )
}
