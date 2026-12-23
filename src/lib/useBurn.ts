import { useEffect, useState } from 'react';
import type { RefObject } from 'react';

/**
 * How far the candle has burned: --burn on the section goes from 0 to 1 while its pinned part is on screen, and the
 * returned number is the mark the flame is at. The page scrolls as usual; with reduced motion nothing is pinned and
 * the candle stays whole (site.css).
 */
export function useBurn(section: RefObject<HTMLElement | null>, marks: number): number {
  const [now, setNow] = useState(0);
  useEffect(() => {
    const el = section.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const room = box.height - window.innerHeight;
      const burn = room > 40 ? Math.min(1, Math.max(0, -box.top / room)) : 0;
      el.style.setProperty('--burn', burn.toFixed(4));
      setNow(Math.floor(burn * (marks - 1) + 0.12));
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, [section, marks]);
  return now;
}
