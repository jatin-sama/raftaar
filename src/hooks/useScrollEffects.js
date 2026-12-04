import { useEffect } from 'react';

/** Drives the progress bar and the hero parallax variable from scroll position. */
export function useScrollEffects(barRef, reduced) {
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const root = document.documentElement;
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      if (barRef.current) barRef.current.style.transform = `scaleX(${window.scrollY / max})`;
      if (!reduced) root.style.setProperty('--py', window.scrollY);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [barRef, reduced]);
}
