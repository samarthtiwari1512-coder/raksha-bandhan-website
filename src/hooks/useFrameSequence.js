import { useRef, useEffect, useCallback, useState } from 'react'

/**
 * useFrameSequence — Canvas-based frame sequence engine.
 *
 * Progressively loads JPEG/WebP frames, renders them to a canvas,
 * and exposes play/pause/seek/reset controls.
 *
 * Features:
 * - Progressive loading: first PRELOAD_COUNT frames load immediately
 * - Remaining frames lazy-load in batches
 * - requestAnimationFrame rendering
 * - devicePixelRatio capped at DPR_CAP
 * - Responsive canvas sizing
 */

// ─── Configuration ───
const TOTAL_FRAMES = 250
const FRAME_PATH = '/rakhi-frames/ezgif-frame-'
const FRAME_EXT = '.jpg'
const FRAME_WIDTH = 1280
const FRAME_HEIGHT = 720
const FPS = 30

function padFrame(n) {
  return String(n).padStart(3, '0')
}

function frameSrc(index) {
  return `${FRAME_PATH}${padFrame(index)}${FRAME_EXT}`
}

export default function useFrameSequence(canvasRef) {
  const frames = useRef([])
  const currentFrame = useRef(0)
  const playing = useRef(false)
  const rafId = useRef(null)
  const lastTime = useRef(0)
  const loadedCount = useRef(0)
  const [progress, setProgress] = useState(0) // 0–1 load progress
  const [ready, setReady] = useState(false)
  const [playbackProgress, setPlaybackProgress] = useState(0) // 0–1

  // Initialize the frames array
  useEffect(() => {
    frames.current = new Array(TOTAL_FRAMES).fill(null)
  }, [])

  // Load a single frame
  const loadFrame = useCallback((index) => {
    return new Promise((resolve) => {
      if (frames.current[index]) {
        resolve(frames.current[index])
        return
      }
      const img = new Image()
      img.onload = () => {
        frames.current[index] = img
        loadedCount.current++
        setProgress(loadedCount.current / TOTAL_FRAMES)
        resolve(img)
      }
      img.onerror = (e) => {
        console.error("Failed to load frame:", img.src, e)
        // Still resolve to avoid blocking — frame will be null
        resolve(null)
      }
      img.src = frameSrc(index + 1) // frames are 1-indexed
    })
  }, [])

  // Preload all frames for maximum smoothness
  useEffect(() => {
    let cancelled = false

    async function loadAll() {
      // Load all frames concurrently to eliminate playback lag
      const promises = []
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        promises.push(loadFrame(i))
      }
      
      await Promise.all(promises)
      if (cancelled) return
      
      setReady(true)
    }

    loadAll()
    return () => { cancelled = true }
  }, [loadFrame])

  // Draw a specific frame to canvas
  const drawFrame = useCallback((frameIndex) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const img = frames.current[frameIndex]

    if (!img) {
      // Frame not loaded yet — find nearest loaded frame
      for (let i = frameIndex; i >= 0; i--) {
        if (frames.current[i]) {
          drawImageToCanvas(ctx, canvas, frames.current[i])
          return
        }
      }
      return
    }

    drawImageToCanvas(ctx, canvas, img)
  }, [canvasRef])

  // Render loop
  const tick = useCallback((timestamp) => {
    if (!playing.current) return

    const interval = 1000 / FPS
    const delta = timestamp - lastTime.current

    if (delta >= interval) {
      lastTime.current = timestamp - (delta % interval)

      if (currentFrame.current < TOTAL_FRAMES - 1) {
        currentFrame.current++
        drawFrame(currentFrame.current)
        setPlaybackProgress(currentFrame.current / (TOTAL_FRAMES - 1))
      } else {
        // Playback complete
        playing.current = false
        setPlaybackProgress(1)
        return
      }
    }

    rafId.current = requestAnimationFrame(tick)
  }, [drawFrame])

  // ─── Public API ───

  const play = useCallback(() => {
    if (playing.current) return
    playing.current = true
    lastTime.current = performance.now()
    rafId.current = requestAnimationFrame(tick)
  }, [tick])

  const pause = useCallback(() => {
    playing.current = false
    if (rafId.current) {
      cancelAnimationFrame(rafId.current)
      rafId.current = null
    }
  }, [])

  const seek = useCallback((p) => {
    // p is 0–1
    const frame = Math.round(p * (TOTAL_FRAMES - 1))
    currentFrame.current = frame
    drawFrame(frame)
    setPlaybackProgress(p)
  }, [drawFrame])

  const reset = useCallback(() => {
    pause()
    currentFrame.current = 0
    drawFrame(0)
    setPlaybackProgress(0)
  }, [pause, drawFrame])

  // Setup canvas sizing
  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const parent = canvas.parentElement
    if (!parent) return

    const dpr = window.devicePixelRatio || 1
    const displayWidth = parent.clientWidth || window.innerWidth
    const displayHeight = parent.clientHeight || window.innerHeight

    if (displayWidth === 0 || displayHeight === 0) return

    canvas.width = displayWidth * dpr
    canvas.height = displayHeight * dpr
    canvas.style.width = `${displayWidth}px`
    canvas.style.height = `${displayHeight}px`

    const ctx = canvas.getContext('2d')
    ctx.scale(dpr, dpr)

    // Redraw current frame after resize
    drawFrame(currentFrame.current)
  }, [canvasRef, drawFrame])

  // Handle resize
  useEffect(() => {
    setupCanvas()
    window.addEventListener('resize', setupCanvas)
    return () => {
      window.removeEventListener('resize', setupCanvas)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [setupCanvas])

  // Draw first frame when ready
  useEffect(() => {
    if (ready) {
      setupCanvas()
      drawFrame(0)
    }
  }, [ready, setupCanvas, drawFrame])

  return {
    play,
    pause,
    seek,
    reset,
    ready,
    progress,
    playbackProgress,
    totalFrames: TOTAL_FRAMES,
  }
}

// ─── Helper: draw image to cover canvas ───
function drawImageToCanvas(ctx, canvas, img) {
  const dpr = window.devicePixelRatio || 1
  const cw = canvas.width / dpr
  const ch = canvas.height / dpr

  // Cover: fill canvas while maintaining aspect ratio
  if (ch === 0 || cw === 0) return
  const imgRatio = img.width / img.height
  const canvasRatio = cw / ch

  let sx, sy, sw, sh

  if (canvasRatio > imgRatio) {
    // Canvas is wider — crop top/bottom
    sw = img.width
    sh = img.width / canvasRatio
    sx = 0
    sy = (img.height - sh) / 2
  } else {
    // Canvas is taller — crop left/right
    sh = img.height
    sw = img.height * canvasRatio
    sx = (img.width - sw) / 2
    sy = 0
  }

  ctx.clearRect(0, 0, cw, ch)
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch)
  console.log(`Drew image: canvas(${cw}x${ch}), img(${img.width}x${img.height}), src: ${img.src}`)
}
