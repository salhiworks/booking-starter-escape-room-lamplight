import { useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react';
import type { LockState } from '../lib/useLock';
import { Photo } from './Photo';

const BODY = { src: '/photos/lock-body-450.webp', alt: '' };
const SHACKLE = { src: '/photos/lock-shackle-380.webp', alt: '' };
const PLACE = ['First', 'Second', 'Third', 'Fourth'];

/**
 * The brass letter lock: a photograph with four real wheels in it. Drag a wheel, press its upper or lower half, or
 * focus it and type a letter or use the arrow keys (each wheel is a spinbutton).
 */
export function Lock({ lock }: { lock: LockState }) {
  const { wheels, turns, letters, open, showing, turn, toLetter } = lock;
  const box = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<{ wheel: number; y: number; by: number } | null>(null);

  const focusWheel = (i: number) => box.current?.querySelectorAll<HTMLElement>('[role="spinbutton"]')[i]?.focus();

  const onKey = (i: number) => (e: KeyboardEvent) => {
    if (open || e.metaKey || e.ctrlKey || e.altKey) return;
    const n = wheels[i].length;
    if (e.key === 'ArrowUp') turn(i, (t) => Math.round(t) - 1);
    else if (e.key === 'ArrowDown') turn(i, (t) => Math.round(t) + 1);
    else if (e.key === 'ArrowLeft') focusWheel(Math.max(0, i - 1));
    else if (e.key === 'ArrowRight') focusWheel(Math.min(3, i + 1));
    else if (e.key === 'Home') turn(i, (t) => Math.floor(Math.round(t) / n) * n);
    else if (e.key === 'End') turn(i, (t) => Math.floor(Math.round(t) / n) * n + n - 1);
    else if (/^\p{L}$/u.test(e.key)) {
      if (toLetter(i, e.key.toUpperCase())) focusWheel(Math.min(3, i + 1));
    } else return;
    e.preventDefault();
  };

  /** How far a drag has to go for one letter: the height of one face of the wheel. */
  const face = () => (box.current?.clientWidth ?? 320) * 0.12;

  const onDown = (i: number) => (e: PointerEvent<HTMLDivElement>) => {
    if (open || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ wheel: i, y: e.clientY, by: 0 });
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (drag) setDrag({ ...drag, by: (drag.y - e.clientY) / face() });
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag) return;
    const r = e.currentTarget.getBoundingClientRect();
    const pressed = Math.abs(drag.by) < 0.15;
    const by = pressed ? (e.clientY < r.top + r.height / 2 ? -1 : 1) : Math.round(drag.by);
    const { wheel } = drag;
    setDrag(null);
    if (by) turn(wheel, (t) => Math.round(t) + by);
  };

  return (
    <div className={`lock${open ? ' is-open' : ''}${showing ? ' is-showing' : ''}`} ref={box} role="group" aria-label="A brass lock with four letter wheels">
      <Photo className="lock__shackle" image={SHACKLE} sizes="18rem" priority />
      <Photo className="lock__body" image={BODY} sizes="22rem" priority />
      <span className="lock__mark lock__mark--left" aria-hidden="true" />
      <span className="lock__mark lock__mark--right" aria-hidden="true" />
      {wheels.map((wheel, i) => {
        const pulled = drag?.wheel === i;
        const at = turns[i] + (pulled ? drag.by : 0);
        return (
          <div
            key={i}
            className={`wheel${pulled ? ' is-held' : ''}`}
            style={{ '--i': i } as CSSProperties}
            role="spinbutton"
            tabIndex={open ? -1 : 0}
            aria-label={`${PLACE[i]} letter`}
            aria-valuenow={wheel.indexOf(letters[i])}
            aria-valuemin={0}
            aria-valuemax={wheel.length - 1}
            aria-valuetext={letters[i]}
            aria-readonly={open}
            onKeyDown={onKey(i)}
            onPointerDown={onDown(i)}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={() => setDrag(null)}
          >
            <span className="wheel__drum" aria-hidden="true" style={{ '--at': at } as CSSProperties}>
              {wheel.map((letter, k) => (
                <span key={letter} className="wheel__face" style={{ '--k': k } as CSSProperties}>
                  {letter}
                </span>
              ))}
            </span>
          </div>
        );
      })}
    </div>
  );
}
