import { useEffect, useRef, useCallback } from 'react'
import useStore from '../stores/useStore'

/**
 * useEasterEggs — Global keyboard & mouse easter eggs.
 *
 * - Press "R"     → Toggle Rakhi festival theme overlay
 * - Press "Space" → Petal explosion from cursor position
 * - Mouse idle 5s → Fireflies gather around cursor
 * - Konami code   → Secret message
 */
export default function useEasterEggs() {
  const showEasterEgg = useStore((s) => s.showEasterEgg)
  const hideEasterEgg = useStore((s) => s.hideEasterEgg)
  const idleTimerRef = useRef(null)
  const firefliesRef = useRef(null)
  const konamiRef = useRef([])
  const festiveOverlayRef = useRef(null)
  const petalContainerRef = useRef(null)

  const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']

  // ── Petal Explosion ──
  const createPetalExplosion = useCallback((x, y) => {
    if (!petalContainerRef.current) {
      const container = document.createElement('div')
      container.id = 'petal-explosion-container'
      container.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9998;overflow:hidden;'
      document.body.appendChild(container)
      petalContainerRef.current = container
    }

    const petals = ['🌸', '🌺', '💮', '🏵️', '🌷', '✿']
    const count = 20

    for (let i = 0; i < count; i++) {
      const petal = document.createElement('div')
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5
      const velocity = 100 + Math.random() * 200
      const targetX = Math.cos(angle) * velocity
      const targetY = Math.sin(angle) * velocity
      const rotation = Math.random() * 720 - 360

      petal.textContent = petals[Math.floor(Math.random() * petals.length)]
      petal.style.cssText = `
        position:absolute;
        left:${x}px;top:${y}px;
        font-size:${14 + Math.random() * 12}px;
        pointer-events:none;
        transition: all ${0.6 + Math.random() * 0.4}s cubic-bezier(0.25,0.46,0.45,0.94);
        opacity:1;
        z-index:9999;
      `
      petalContainerRef.current.appendChild(petal)

      // Force reflow
      petal.getBoundingClientRect()

      requestAnimationFrame(() => {
        petal.style.transform = `translate(${targetX}px, ${targetY}px) rotate(${rotation}deg)`
        petal.style.opacity = '0'
      })

      setTimeout(() => petal.remove(), 1200)
    }
  }, [])

  // ── Festive Theme Toggle ──
  const toggleFestiveTheme = useCallback(() => {
    if (festiveOverlayRef.current) {
      festiveOverlayRef.current.remove()
      festiveOverlayRef.current = null
      return
    }

    const overlay = document.createElement('div')
    overlay.id = 'festive-overlay'
    overlay.style.cssText = `
      position:fixed;inset:0;pointer-events:none;z-index:9990;
      background: linear-gradient(135deg, rgba(255,140,0,0.06) 0%, rgba(255,69,0,0.04) 50%, rgba(255,215,0,0.06) 100%);
      mix-blend-mode: screen;
      animation: festive-pulse 3s ease-in-out infinite alternate;
    `

    // Add marigold decorations
    const marigolds = document.createElement('div')
    marigolds.style.cssText = `
      position:absolute;top:0;left:0;right:0;height:60px;
      display:flex;justify-content:center;gap:8px;padding:8px;
      background: linear-gradient(180deg, rgba(255,140,0,0.15) 0%, transparent 100%);
    `
    const flowers = '🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️🌼🏵️'
    marigolds.textContent = flowers
    marigolds.style.fontSize = '1.8rem'
    marigolds.style.letterSpacing = '4px'
    overlay.appendChild(marigolds)

    // Inject animation keyframe
    if (!document.getElementById('festive-keyframes')) {
      const style = document.createElement('style')
      style.id = 'festive-keyframes'
      style.textContent = `
        @keyframes festive-pulse {
          from { opacity: 0.6; }
          to { opacity: 1; }
        }
      `
      document.head.appendChild(style)
    }

    document.body.appendChild(overlay)
    festiveOverlayRef.current = overlay
  }, [])

  // ── Fireflies around cursor ──
  const startFireflies = useCallback((mouseX, mouseY) => {
    if (firefliesRef.current) return

    const container = document.createElement('div')
    container.id = 'firefly-container'
    container.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9997;'
    document.body.appendChild(container)

    const flies = []
    for (let i = 0; i < 8; i++) {
      const fly = document.createElement('div')
      const size = 3 + Math.random() * 4
      fly.style.cssText = `
        position:absolute;
        width:${size}px;height:${size}px;
        border-radius:50%;
        background:#FFD700;
        box-shadow:0 0 ${size * 2}px #FFD700, 0 0 ${size * 4}px rgba(255,215,0,0.3);
        pointer-events:none;
        transition: all 0.8s ease-out;
        opacity:0;
      `
      container.appendChild(fly)
      flies.push({
        el: fly,
        angle: (Math.PI * 2 * i) / 8,
        radius: 30 + Math.random() * 40,
        speed: 0.5 + Math.random() * 1,
        phase: Math.random() * Math.PI * 2,
      })

      // Fade in
      setTimeout(() => { fly.style.opacity = String(0.5 + Math.random() * 0.5) }, 100 + i * 50)
    }

    let animFrame
    let currentMouse = { x: mouseX, y: mouseY }

    const animate = () => {
      const t = Date.now() / 1000
      flies.forEach((f) => {
        const x = currentMouse.x + Math.cos(f.angle + t * f.speed + f.phase) * f.radius
        const y = currentMouse.y + Math.sin(f.angle + t * f.speed + f.phase) * f.radius
        f.el.style.left = `${x}px`
        f.el.style.top = `${y}px`
        f.el.style.opacity = String(0.3 + Math.sin(t * 3 + f.phase) * 0.4)
      })
      animFrame = requestAnimationFrame(animate)
    }

    animate()

    const onMove = (e) => {
      currentMouse = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', onMove)

    firefliesRef.current = {
      container,
      animFrame,
      onMove,
      cleanup: () => {
        cancelAnimationFrame(animFrame)
        window.removeEventListener('mousemove', onMove)
        // Fade out
        flies.forEach((f) => { f.el.style.opacity = '0' })
        setTimeout(() => container.remove(), 800)
        firefliesRef.current = null
      }
    }
  }, [])

  const stopFireflies = useCallback(() => {
    if (firefliesRef.current) {
      firefliesRef.current.cleanup()
    }
  }, [])

  // ── Main Effect ──
  useEffect(() => {
    let lastMouseMove = Date.now()
    let lastMousePos = { x: 0, y: 0 }

    const handleKeyDown = (e) => {
      // Space → petal explosion
      if (e.code === 'Space' && !e.target.closest('input, textarea, button')) {
        e.preventDefault()
        createPetalExplosion(lastMousePos.x, lastMousePos.y)
      }

      // R → festive theme
      if (e.key === 'r' || e.key === 'R') {
        if (!e.target.closest('input, textarea')) {
          toggleFestiveTheme()
        }
      }

      // Konami code tracking
      konamiRef.current.push(e.key)
      if (konamiRef.current.length > 10) konamiRef.current.shift()
      if (JSON.stringify(konamiRef.current) === JSON.stringify(KONAMI)) {
        showEasterEgg({ type: 'konami', message: '🎉 You found the secret! You are the best sibling ever! ❤️' })
        konamiRef.current = []
        setTimeout(hideEasterEgg, 4000)
      }
    }

    const handleMouseMove = (e) => {
      lastMouseMove = Date.now()
      lastMousePos = { x: e.clientX, y: e.clientY }
      stopFireflies()

      // Reset idle timer
      clearTimeout(idleTimerRef.current)
      idleTimerRef.current = setTimeout(() => {
        startFireflies(lastMousePos.x, lastMousePos.y)
      }, 5000)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('mousemove', handleMouseMove)
      clearTimeout(idleTimerRef.current)
      stopFireflies()
      if (festiveOverlayRef.current) festiveOverlayRef.current.remove()
    }
  }, [createPetalExplosion, toggleFestiveTheme, startFireflies, stopFireflies, showEasterEgg, hideEasterEgg])
}
