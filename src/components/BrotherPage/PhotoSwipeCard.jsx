import React, { useRef, useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

/**
 * A custom photo card component that handles drag, swipe, and snap back.
 * It uses native pointer events instead of framer-motion's declarative drag 
 * to ensure 100% reliability, prevent getting stuck, and allow precise control.
 */
export default function PhotoSwipeCard({
  src,
  alt = 'Photograph',
  onSwipe, // Called when dragged far enough
  onClick, // Called when clicked/tapped (without dragging)
  initialRotate = 0,
  isActive = true, // If false, dragging is disabled
  style = {},
  className = '',
  zIndex = 10,
  exitAnimation = null, // e.g. { x: 200, opacity: 0, rotate: 20 }
}) {
  const cardRef = useRef(null);
  
  // High-performance spring values for transforms
  const x = useSpring(0, { stiffness: 300, damping: 25 });
  const y = useSpring(0, { stiffness: 300, damping: 25 });
  // Map x movement to a slight rotation for physical feel
  const rotateDrag = useTransform(x, [-200, 200], [-15, 15]);
  const scale = useSpring(1, { stiffness: 300, damping: 20 });

  const dragState = useRef({
    isDragging: false,
    startX: 0,
    startY: 0,
    currentX: 0,
    currentY: 0,
    hasMoved: false
  });

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const onPointerDown = (e) => {
      if (!isActive) return;
      // Prevent browser default behaviors like text selection or image drag
      if (e.target.tagName.toLowerCase() === 'img') {
        e.preventDefault();
      }
      
      card.setPointerCapture(e.pointerId);
      
      dragState.current = {
        isDragging: true,
        startX: e.clientX,
        startY: e.clientY,
        currentX: 0,
        currentY: 0,
        hasMoved: false
      };
      
      scale.set(1.05); // slight lift effect
    };

    const onPointerMove = (e) => {
      if (!dragState.current.isDragging || !isActive) return;
      
      const dx = e.clientX - dragState.current.startX;
      const dy = e.clientY - dragState.current.startY;
      
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        dragState.current.hasMoved = true;
      }
      
      dragState.current.currentX = dx;
      dragState.current.currentY = dy;
      
      // Update springs instantly without layout thrashing
      x.set(dx);
      y.set(dy);
    };

    const onPointerUpOrCancel = (e) => {
      if (!dragState.current.isDragging) return;
      
      dragState.current.isDragging = false;
      card.releasePointerCapture(e.pointerId);
      scale.set(1); // Drop

      const dx = dragState.current.currentX;
      const dy = dragState.current.currentY;

      // Threshold for a successful swipe
      if (dragState.current.hasMoved && (Math.abs(dx) > 100 || Math.abs(dy) > 100)) {
        if (onSwipe) onSwipe();
        // The component above will likely unmount this card.
      } else {
        // Snap back
        x.set(0);
        y.set(0);
        
        // If it was just a click without moving, trigger onClick
        if (!dragState.current.hasMoved && onClick) {
          onClick();
        }
      }
    };

    card.addEventListener('pointerdown', onPointerDown);
    card.addEventListener('pointermove', onPointerMove);
    card.addEventListener('pointerup', onPointerUpOrCancel);
    card.addEventListener('pointercancel', onPointerUpOrCancel);

    // Prevent touch scrolling while interacting with the card
    const preventTouch = (e) => {
      if (dragState.current.isDragging) {
        e.preventDefault();
      }
    };
    card.addEventListener('touchmove', preventTouch, { passive: false });

    return () => {
      card.removeEventListener('pointerdown', onPointerDown);
      card.removeEventListener('pointermove', onPointerMove);
      card.removeEventListener('pointerup', onPointerUpOrCancel);
      card.removeEventListener('pointercancel', onPointerUpOrCancel);
      card.removeEventListener('touchmove', preventTouch);
    };
  }, [isActive, onSwipe, onClick, x, y, scale]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ rotate: initialRotate, scale: 0.9, opacity: 0 }}
      animate={{ rotate: initialRotate, scale: 1, opacity: 1, zIndex }}
      exit={exitAnimation || { opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      style={{
        position: 'absolute',
        inset: 0,
        x,
        y,
        scale,
        // Combine base rotation with drag rotation
        rotate: useTransform(() => initialRotate + rotateDrag.get()),
        background: '#fff',
        padding: '8px 8px 40px 8px', // Updated padding to fill 85-95%
        borderRadius: '6px',
        boxShadow: isActive 
          ? '0 12px 30px rgba(0,0,0,0.25)' 
          : '0 8px 24px rgba(0,0,0,0.15)',
        cursor: isActive ? 'grab' : 'auto',
        backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")',
        touchAction: 'none', // Critical for custom pointer events
        ...style
      }}
      className={className}
    >
      <img 
        src={src} 
        alt={alt} 
        style={{ 
          width: '100%', 
          height: '100%', 
          objectFit: 'cover', // Or contain based on image, but cover usually works well for photos if aspect ratio matches
          borderRadius: '2px', 
          pointerEvents: 'none' 
        }} 
        draggable={false} 
      />
    </motion.div>
  );
}
