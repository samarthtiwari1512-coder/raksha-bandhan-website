import { useEffect, useRef } from 'react';
import useStore from '../stores/useStore';

/**
 * A custom hook that behaves like setTimeout but pauses when `isViewerOpen` is true.
 * It resumes exactly where it left off when `isViewerOpen` becomes false.
 */
export default function usePausableTimeout(callback, delay) {
  const isViewerOpen = useStore((s) => s.isViewerOpen);
  
  const savedCallback = useRef(callback);
  const remainingTimeRef = useRef(delay);
  const startTimeRef = useRef(null);
  
  // Keep callback up to date
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // When delay changes, reset remaining time
  useEffect(() => {
    remainingTimeRef.current = delay;
  }, [delay]);

  useEffect(() => {
    if (delay === null) return;
    if (remainingTimeRef.current <= 0) return;
    if (isViewerOpen) return;

    // Start timer
    startTimeRef.current = Date.now();
    const id = setTimeout(() => {
      remainingTimeRef.current = 0;
      savedCallback.current();
    }, remainingTimeRef.current);

    return () => {
      clearTimeout(id);
      if (startTimeRef.current) {
        const elapsed = Date.now() - startTimeRef.current;
        remainingTimeRef.current = Math.max(0, remainingTimeRef.current - elapsed);
      }
    };
  }, [delay, isViewerOpen]);
}
