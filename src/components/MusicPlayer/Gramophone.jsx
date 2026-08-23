import React, { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import useStore from '../../stores/useStore'

/**
 * Gramophone — Persistent music player in the bottom-left corner.
 * Gold/maroon festive circular button, play/pause state.
 * No autoplay. Ready for /public/audio/rakhi-song.mp3
 */
export default function Gramophone() {
  const isMusicPlaying = useStore((s) => s.isMusicPlaying)
  const musicVolume = useStore((s) => s.musicVolume)
  const toggleMusic = useStore((s) => s.toggleMusic)
  const audioRef = useRef(null)

  // Smooth fade logic for play/pause and volume changes
  useEffect(() => {
    if (!audioRef.current) return
    const audio = audioRef.current

    // Set playing state immediately if needed to trigger the fade, or just use play() and then fade volume.
    if (isMusicPlaying && audio.paused) {
      audio.play().catch(() => {})
    }

    // Interval to fade the volume towards targetVolume
    const targetVolume = isMusicPlaying ? musicVolume : 0
    const step = 0.05
    
    // Clear any existing fade interval attached to the audio element to prevent overlaps
    if (audio._fadeInterval) {
      clearInterval(audio._fadeInterval)
    }

    audio._fadeInterval = setInterval(() => {
       let diff = targetVolume - audio.volume
       if (Math.abs(diff) < step) {
          audio.volume = targetVolume
          if (targetVolume === 0) {
             audio.pause()
          }
          clearInterval(audio._fadeInterval)
       } else {
          audio.volume += diff > 0 ? step : -step
       }
    }, 50)

    return () => clearInterval(audio._fadeInterval)
  }, [isMusicPlaying, musicVolume])

  // Initialize audio at 10 seconds and handle manual looping
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleLoaded = () => {
      if (audio.currentTime < 10) {
        audio.currentTime = 10
      }
    }

    const handleEnded = () => {
      audio.currentTime = 10
      if (useStore.getState().isMusicPlaying) {
        audio.play().catch(() => {})
      }
    }

    audio.addEventListener('loadedmetadata', handleLoaded)
    audio.addEventListener('ended', handleEnded)

    // Fallback if metadata is already loaded
    if (audio.readyState >= 1 && audio.currentTime < 10) {
      audio.currentTime = 10
    }

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoaded)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [])

  return (
    <>
      {/* Audio element */}
      <audio ref={audioRef} src="/audio/tenu-sang-rakhna.mp3" preload="auto" />

      <motion.button
        initial={{ opacity: 0, scale: 0.6, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        onClick={toggleMusic}
        title={isMusicPlaying ? 'Pause music' : 'Play music'}
        aria-label={isMusicPlaying ? 'Pause Music' : 'Play Music'}
        style={{
          position: 'fixed',
          bottom: '1.5rem',
          left: '1.5rem',
          zIndex: 100,
          width: '50px',
          height: '50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: isMusicPlaying
            ? 'linear-gradient(135deg, #7B1E2B, #5B0E2D)'
            : 'rgba(26, 12, 18, 0.75)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(201, 168, 76, 0.45)',
          borderRadius: '50%',
          cursor: 'pointer',
          boxShadow: isMusicPlaying
            ? '0 0 18px rgba(201,168,76,0.5), 0 4px 16px rgba(0,0,0,0.4)'
            : '0 4px 16px rgba(0, 0, 0, 0.35)',
          outline: 'none',
          transition: 'background 0.4s ease, box-shadow 0.4s ease',
        }}
      >
        {isMusicPlaying ? (
          /* Spinning music note when playing */
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            style={{ fontSize: '1.3rem', display: 'block', lineHeight: 1 }}
          >
            🎵
          </motion.span>
        ) : (
          /* Static dim note when paused */
          <span style={{ fontSize: '1.3rem', opacity: 0.55, display: 'block', lineHeight: 1 }}>
            🎵
          </span>
        )}

        {/* Pulsing glow ring when playing */}
        {isMusicPlaying && (
          <motion.span
            animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              inset: -4,
              borderRadius: '50%',
              border: '1.5px solid rgba(201,168,76,0.6)',
              pointerEvents: 'none',
            }}
          />
        )}
      </motion.button>
    </>
  )
}
