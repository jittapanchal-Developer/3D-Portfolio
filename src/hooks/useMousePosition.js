import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Returns normalized mouse position values from -1 to 1.
 * Used by the 3D scene for subtle mouse-reactive animations.
 */
export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const frameRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (frameRef.current) return;

    frameRef.current = requestAnimationFrame(() => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setPosition({ x, y });
      frameRef.current = null;
    });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [handleMouseMove]);

  return position;
}
