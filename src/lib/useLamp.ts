import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import type { KeyboardEvent, RefObject } from 'react';

/** Where the lamp is held, as fractions of the room picture (0,0 top left; 1,1 bottom right). */
export interface Spot {
  x: number;
  y: number;
}

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));

/**
 * The lamp: a round window onto the lit photograph, carried over the dark one. A pointer or a finger holds it, and
 * so does the keyboard (each label is a button that takes the lamp, and the arrow keys move it from there). Only
 * transforms change. When the picture is wider than the screen it slides as the lamp crosses, so the far side of
 * the room comes to the light and the lamp stays under the finger.
 */
export function useLamp(stage: RefObject<HTMLElement | null>, start: Spot, rest: Spot) {
  const room = useRef<HTMLDivElement>(null);
  const pan = useRef<HTMLDivElement>(null);
  const lamp = useRef<HTMLDivElement>(null);
  const inside = useRef<HTMLDivElement>(null);
  const at = useRef<Spot>(start);
  const to = useRef<Spot>(rest);
  const frame = useRef(0);
  const size = useRef({ screen: 0, width: 0, height: 0, drop: 0, lamp: 0 });

  const place = useCallback(() => {
    const { screen, width, height, lamp: d } = size.current;
    if (!pan.current || !lamp.current || !inside.current || !width) return;
    const spare = width - screen;
    const slide = spare > 0 ? -at.current.x * spare : -spare; // a picture narrower than the screen stands at the right
    const left = at.current.x * width - d / 2;
    const top = at.current.y * height - d / 2;
    pan.current.style.transform = `translate3d(${slide.toFixed(1)}px,0,0)`;
    lamp.current.style.transform = `translate3d(${left.toFixed(1)}px,${top.toFixed(1)}px,0)`;
    inside.current.style.transform = `translate3d(${(-left).toFixed(1)}px,${(-top).toFixed(1)}px,0)`;
  }, []);

  const move = useCallback(() => {
    if (frame.current) return;
    let last = performance.now();
    const step = (now: number) => {
      const ease = 1 - Math.exp(-(now - last) / 120);
      last = now;
      const dx = to.current.x - at.current.x;
      const dy = to.current.y - at.current.y;
      const near = Math.abs(dx) + Math.abs(dy) < 0.0006;
      at.current = near ? to.current : { x: at.current.x + dx * ease, y: at.current.y + dy * ease };
      place();
      frame.current = near ? 0 : requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [place]);

  /** Hold the lamp to a spot in the room. */
  const hold = useCallback(
    (spot: Spot) => {
      to.current = { x: clamp(spot.x, 0, 1), y: clamp(spot.y, 0.04, 0.84) };
      if (still()) {
        at.current = to.current;
        place();
      } else move();
    },
    [move, place],
  );

  /** Arrow keys carry the lamp on from wherever it is. */
  const nudge = useCallback(
    (event: KeyboardEvent) => {
      const by = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, -0.08], ArrowDown: [0, 0.08] }[event.key];
      if (!by) return;
      event.preventDefault();
      hold({ x: to.current.x + by[0], y: to.current.y + by[1] });
    },
    [hold],
  );

  useLayoutEffect(() => {
    const el = room.current;
    if (!el || !pan.current || !lamp.current) return;
    if (still()) at.current = to.current;
    const measure = () => {
      size.current = { screen: el.clientWidth, width: pan.current!.offsetWidth, height: pan.current!.offsetHeight, drop: pan.current!.offsetTop, lamp: lamp.current!.offsetWidth };
      place();
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    watch.observe(pan.current);
    return () => watch.disconnect();
  }, [place]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let finger: number | null = null;
    const follow = (e: PointerEvent) => {
      const box = room.current?.getBoundingClientRect();
      if (!box) return;
      const { screen, width, height, drop } = size.current;
      const x = e.clientX - box.left;
      hold({ x: width > screen ? x / screen : (x - (screen - width)) / width, y: (e.clientY - box.top - drop) / height });
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch' || !(e.target instanceof Element) || !e.target.closest('.room') || e.target.closest('button')) return;
      finger = e.pointerId;
      follow(e);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'touch' || e.pointerId === finger) follow(e);
    };
    const onUp = () => {
      finger = null;
    };
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    // The lamp is carried from the desk to its first place once both photographs are there.
    const begin = window.setTimeout(move, 500);
    return () => {
      window.clearTimeout(begin);
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [stage, hold, move]);

  return { room, pan, lamp, inside, hold, nudge };
}
