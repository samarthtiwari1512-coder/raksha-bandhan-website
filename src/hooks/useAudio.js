import { useCallback, useRef } from 'react'
import useStore from '../stores/useStore'

/**
 * useAudio — Lightweight sound effect system.
 *
 * Uses Web Audio API for low-latency playback of short sound effects.
 * Falls back gracefully if audio context can't be created.
 *
 * Sound effects are procedurally generated (no external files needed!)
 * using oscillators and noise — this ensures the site works offline
 * and we don't need to source royalty-free sound files.
 */

// Audio context singleton
let audioCtx = null

function getAudioContext() {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)()
    } catch {
      return null
    }
  }
  // Resume if suspended (autoplay policy)
  if (audioCtx.state === 'suspended') {
    audioCtx.resume()
  }
  return audioCtx
}

/**
 * Generate a short procedural sound effect.
 */
const SOUNDS = {
  // Tiny bell chime — general click
  bell: () => {
    const ctx = getAudioContext()
    if (!ctx) return
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(2200, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(1800, ctx.currentTime + 0.1)
    gain.gain.setValueAtTime(0.08, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3)
    osc.connect(gain).connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.3)
  },

  // Paper rustle — envelope
  paper: () => {
    const ctx = getAudioContext()
    if (!ctx) return
    const bufferSize = ctx.sampleRate * 0.25
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.15)) * 0.06
    }
    const source = ctx.createBufferSource()
    source.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 3000
    filter.Q.value = 0.8
    source.connect(filter).connect(ctx.destination)
    source.start()
  },

  // Glass clink — cube interaction
  glass: () => {
    const ctx = getAudioContext()
    if (!ctx) return
    const osc1 = ctx.createOscillator()
    const osc2 = ctx.createOscillator()
    const gain = ctx.createGain()
    osc1.type = 'sine'
    osc1.frequency.setValueAtTime(4200, ctx.currentTime)
    osc1.frequency.exponentialRampToValueAtTime(3800, ctx.currentTime + 0.08)
    osc2.type = 'sine'
    osc2.frequency.setValueAtTime(5400, ctx.currentTime)
    osc2.frequency.exponentialRampToValueAtTime(5000, ctx.currentTime + 0.06)
    gain.gain.setValueAtTime(0.04, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4)
    osc1.connect(gain)
    osc2.connect(gain)
    gain.connect(ctx.destination)
    osc1.start()
    osc2.start()
    osc1.stop(ctx.currentTime + 0.4)
    osc2.stop(ctx.currentTime + 0.4)
  },

  // Soft temple chime — rakhi ceremony
  chime: () => {
    const ctx = getAudioContext()
    if (!ctx) return
    const frequencies = [523.25, 659.25, 783.99] // C5, E5, G5
    frequencies.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, ctx.currentTime)
      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.08)
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + i * 0.08 + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.08 + 0.8)
      osc.connect(gain).connect(ctx.destination)
      osc.start(ctx.currentTime + i * 0.08)
      osc.stop(ctx.currentTime + i * 0.08 + 0.8)
    })
  },

  // Coin scatter — treasure chest
  coins: () => {
    const ctx = getAudioContext()
    if (!ctx) return
    for (let i = 0; i < 6; i++) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      const freq = 3000 + Math.random() * 2000
      const delay = i * 0.06
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay)
      osc.frequency.exponentialRampToValueAtTime(freq * 0.7, ctx.currentTime + delay + 0.1)
      gain.gain.setValueAtTime(0.03, ctx.currentTime + delay)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.15)
      osc.connect(gain).connect(ctx.destination)
      osc.start(ctx.currentTime + delay)
      osc.stop(ctx.currentTime + delay + 0.15)
    }
  },

  // Firework burst
  firework: () => {
    const ctx = getAudioContext()
    if (!ctx) return
    // Rising whistle
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(400, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(2000, ctx.currentTime + 0.3)
    gain.gain.setValueAtTime(0.02, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3)
    osc.connect(gain).connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.35)

    // Burst (noise)
    setTimeout(() => {
      const bufferSize = ctx.sampleRate * 0.3
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.1)) * 0.08
      }
      const source = ctx.createBufferSource()
      source.buffer = buffer
      source.connect(ctx.destination)
      source.start()
    }, 280)
  },

  // Soft whoosh — thread / transitions
  whoosh: () => {
    const ctx = getAudioContext()
    if (!ctx) return
    const bufferSize = ctx.sampleRate * 0.3
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize
      data[i] = (Math.random() * 2 - 1) * Math.sin(t * Math.PI) * 0.04
    }
    const source = ctx.createBufferSource()
    source.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(500, ctx.currentTime)
    filter.frequency.linearRampToValueAtTime(2000, ctx.currentTime + 0.15)
    filter.frequency.linearRampToValueAtTime(300, ctx.currentTime + 0.3)
    source.connect(filter).connect(ctx.destination)
    source.start()
  },

  // Confetti pop
  confetti: () => {
    const ctx = getAudioContext()
    if (!ctx) return
    const bufferSize = ctx.sampleRate * 0.08
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.05)) * 0.1
    }
    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.connect(ctx.destination)
    source.start()
  },
}

/**
 * Hook to play sounds. Respects the global soundEnabled setting.
 */
export default function useAudio() {
  const soundEnabled = useStore((s) => s.soundEnabled)

  const play = useCallback((soundName) => {
    if (!soundEnabled) return
    const fn = SOUNDS[soundName]
    if (fn) {
      try { fn() } catch { /* fail silently */ }
    }
  }, [soundEnabled])

  return { play }
}

// Also export a standalone play function for use outside React
export function playSound(soundName) {
  const fn = SOUNDS[soundName]
  if (fn) {
    try { fn() } catch { /* fail silently */ }
  }
}
