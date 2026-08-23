import React, { useEffect, Suspense, lazy, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from './stores/useStore'
import useEasterEggs from './hooks/useEasterEggs'
import GlobalBackground from './components/effects/GlobalBackground'

// Cinematic opening — not lazy (must be immediate)
import CinematicRakhi from './components/CinematicRakhi/CinematicRakhi'

// Lazy-load scenes for code splitting
const HeroScene = lazy(() => import('./components/Hero/HeroScene'))
const GiftBoxScene = lazy(() => import('./components/GiftBox/GiftBoxScene'))
const BrotherPage = lazy(() => import('./components/BrotherPage/BrotherPage'))
const PriyanshPage = lazy(() => import('./components/BrotherPage/PriyanshPage'))
const ArhamPage = lazy(() => import('./components/BrotherPage/ArhamPage'))
const VeeranshhPage = lazy(() => import('./components/BrotherPage/VeeranshhPage'))
const HitanshPage = lazy(() => import('./components/BrotherPage/HitanshPage'))
const NakshPage = lazy(() => import('./components/BrotherPage/NakshPage'))
const ManavPage = lazy(() => import('./components/BrotherPage/ManavPage'))
const WishesWall = lazy(() => import('./components/WishesWall/WishesWall'))
const RakhiCeremony = lazy(() => import('./components/RakhiCeremony/RakhiCeremony'))
const TreasureChest = lazy(() => import('./components/TreasureChest/TreasureChest'))
const EmotionalTransition = lazy(() => import('./components/Ending/EmotionalTransition'))
const EndingScene = lazy(() => import('./components/Ending/EndingScene'))
const Gramophone = lazy(() => import('./components/MusicPlayer/Gramophone'))
const EasterEggOverlay = lazy(() => import('./components/effects/EasterEggOverlay'))

const TOTAL_SCENES = 7

/**
 * App — Root component.
 * Dark cinematic luxury experience with frame-sequence opening.
 */
function App() {
  const cinematicComplete = useStore((s) => s.cinematicComplete)
  const setCinematicComplete = useStore((s) => s.setCinematicComplete)
  const activeBrother = useStore((s) => s.activeBrother)
  const currentScene = useStore((s) => s.currentScene)
  const setCurrentScene = useStore((s) => s.setCurrentScene)

  useEasterEggs()

  // Start at scene 1 after cinematic completes
  useEffect(() => {
    if (cinematicComplete && currentScene === 0) {
      setCurrentScene(1)
    }
  }, [cinematicComplete, currentScene, setCurrentScene])

  // Autoplay music on first user interaction
  useEffect(() => {
    const handleFirstInteraction = () => {
      const state = useStore.getState();
      if (!state.isMusicPlaying && !window.__musicStarted) {
        window.__musicStarted = true;
        state.playMusic();
      }
    };

    document.addEventListener('click', handleFirstInteraction, { once: true });
    document.addEventListener('touchstart', handleFirstInteraction, { once: true });

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, []);

  const handleCinematicComplete = useCallback(() => {
    setCinematicComplete()
  }, [setCinematicComplete])

  // Scene fallback — dark spinner
  const SceneFallback = (
    <div className="scene-fallback">
      <div className="spinner" />
    </div>
  )

  return (
    <>
      <GlobalBackground />

      {/* Cinematic Opening */}
      {!cinematicComplete && (
        <CinematicRakhi onComplete={handleCinematicComplete} />
      )}

      {/* Main Experience */}
      {cinematicComplete && (
        <>

          <Suspense fallback={null}>
            <EasterEggOverlay />
          </Suspense>

          {/* If a brother is selected, show their full page */}
          {activeBrother !== null ? (
            <Suspense fallback={SceneFallback}>
              {activeBrother === 6 ? (
                <ArhamPage brotherId={activeBrother} />
              ) : activeBrother === 5 ? (
                <VeeranshhPage brotherId={activeBrother} />
              ) : activeBrother === 4 ? (
                <HitanshPage brotherId={activeBrother} />
              ) : activeBrother === 3 ? (
                <NakshPage brotherId={activeBrother} />
              ) : activeBrother === 2 ? (
                <ManavPage brotherId={activeBrother} />
              ) : activeBrother === 1 ? (
                <PriyanshPage brotherId={activeBrother} />
              ) : (
                <BrotherPage brotherId={activeBrother} />
              )}
            </Suspense>
          ) : (
            <>
              {/* Slideshow Container */}
              <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative' }}>
                <AnimatePresence>
                  <motion.div
                    key={currentScene}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                  >
                    <Suspense fallback={SceneFallback}>
                      {currentScene === 1 && <HeroScene />}
                      {currentScene === 2 && <GiftBoxScene />}
                      {currentScene === 3 && <WishesWall />}
                      {currentScene === 4 && <RakhiCeremony />}
                      {currentScene === 5 && <TreasureChest />}
                      {currentScene === 6 && <EmotionalTransition />}
                      {currentScene === 7 && <EndingScene />}
                    </Suspense>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Left/Right Nav Arrows */}
              <button
                className="slideshow-nav-side prev"
                disabled={currentScene <= 1}
                onClick={() => setCurrentScene(currentScene - 1)}
                aria-label="Previous Slide"
              >
                ‹
              </button>
              {currentScene < 5 && (
                <button
                  className="slideshow-nav-side next"
                  disabled={currentScene >= TOTAL_SCENES}
                  onClick={() => setCurrentScene(currentScene + 1)}
                  aria-label="Next Slide"
                >
                  ›
                </button>
              )}

              {/* Slide Counter */}
              <div className="slideshow-indicator-badge">
                {currentScene} / {TOTAL_SCENES}
              </div>
            </>
          )}

          {/* Persistent Music Player */}
          <Suspense fallback={null}>
            <Gramophone />
          </Suspense>
        </>
      )}
    </>
  )
}

export default App
