import { useEffect } from 'react';

/**
 * Adds `.in` to `.rv` elements and headings the first time they scroll into view.
 * Re-runs when the page (view) changes so newly mounted sections are picked up.
 */
export function useReveal(view) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.rv:not(.in), h2:not(.in)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [view]);
}
