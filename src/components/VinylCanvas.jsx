import { useEffect, useRef } from 'react';
import { drawVinyl } from '../lib/vinyl.js';

/** Rotating record behind the hero. Animation pauses off-screen and for reduced motion. */
export default function VinylCanvas({ reduced }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let size = 0;
    let visible = true;
    let raf;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawVinyl(ctx, size, 0);
    };
    const loop = (t) => {
      if (visible && !reduced) drawVinyl(ctx, size, t);
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    resize();
    window.addEventListener('resize', resize);
    document.fonts?.ready.then(() => drawVinyl(ctx, size, 0));
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [reduced]);

  return <canvas id="vin" ref={ref} aria-hidden="true" />;
}
