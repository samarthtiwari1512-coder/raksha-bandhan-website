import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch'
import useStore from '../../stores/useStore'

export default function PhotoViewer({ src, onClose }) {
  const setViewerOpen = useStore((s) => s.setViewerOpen)

  // Prevent body scroll when viewer is open, add global class, and set global state
  useEffect(() => {
    if (src) {
      document.body.style.overflow = 'hidden'
      document.body.classList.add('viewer-open')
      setViewerOpen(true)
      
      return () => {
        document.body.style.overflow = 'auto'
        document.body.classList.remove('viewer-open')
        setViewerOpen(false)
      }
    }
  }, [src, setViewerOpen])

  return (
    <AnimatePresence>
      {src && (
        <motion.div
          className="photo-viewer-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999, // Ensure it's above everything including slides
            background: 'rgba(15, 5, 8, 0.95)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onClick={onClose} // Clicking background closes it
        >
          {/* Close Button */}
          <motion.button
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '2rem',
              right: '2rem',
              zIndex: 10000,
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(212, 168, 67, 0.3)',
              color: '#F8E8C0',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              fontSize: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            }}
            whileHover={{ scale: 1.1, background: 'rgba(212, 168, 67, 0.2)' }}
            whileTap={{ scale: 0.9 }}
          >
            ✕
          </motion.button>

          {/* Helper Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{
              position: 'absolute',
              bottom: '2rem',
              zIndex: 10000,
              color: 'rgba(212, 168, 67, 0.7)',
              fontFamily: "'Poppins', sans-serif",
              fontSize: '0.85rem',
              letterSpacing: '0.1em',
              pointerEvents: 'none',
              background: 'rgba(0,0,0,0.4)',
              padding: '0.5rem 1.5rem',
              borderRadius: '20px',
            }}
          >
            Scroll or Pinch to Zoom • Drag to Pan
          </motion.div>

          {/* Zoom Wrapper */}
          <div 
            style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={(e) => e.stopPropagation()} // Prevent close when interacting with image area
            onPointerDown={(e) => e.stopPropagation()} // Prevent slide swipe from triggering
          >
            <TransformWrapper
              initialScale={1}
              minScale={0.5}
              maxScale={4}
              centerOnInit
              wheel={{ step: 0.1 }}
              doubleClick={{ step: 0.5 }}
            >
              <TransformComponent wrapperStyle={{ width: '100vw', height: '100vh' }}>
                <motion.img 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  src={src} 
                  alt="Zoomed Memory" 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 20px 60px rgba(0,0,0,0.5))',
                  }} 
                  draggable={false}
                />
              </TransformComponent>
            </TransformWrapper>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
