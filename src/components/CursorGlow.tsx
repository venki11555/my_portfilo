import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

export function CursorGlow() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const [visible, setVisible] = useState(false);
  const [isPointerFine, setIsPointerFine] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setIsPointerFine(finePointer);
    if (!finePointer || prefersReducedMotion) return;

    const handleMove = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReducedMotion]);

  if (!isPointerFine || prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        opacity: visible ? 1 : 0,
        background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(99, 102, 241, 0.085), rgba(6, 182, 212, 0.035) 38%, transparent 70%)`,
      }}
    />
  );
}
