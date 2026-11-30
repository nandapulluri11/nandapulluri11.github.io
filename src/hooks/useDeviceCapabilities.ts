import { useEffect, useState } from 'react';

export function useDeviceCapabilities() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [isFinePointer, setIsFinePointer] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: fine) and (hover: hover)').matches
      : false
  );

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: fine) and (hover: hover)');

    const handleMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    const handlePointerChange = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);

    motionQuery.addEventListener('change', handleMotionChange);
    pointerQuery.addEventListener('change', handlePointerChange);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      pointerQuery.removeEventListener('change', handlePointerChange);
    };
  }, []);

  return { prefersReducedMotion, isFinePointer };
}
