import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { REPLIES, START, wheelsFor } from '../content/lock';

const mod = (n: number, m: number) => ((n % m) + m) % m;

/**
 * The lock's state: four wheels, where each one stands (an ever-growing number, so a wheel always turns the short
 * way and never spins back), whether it is open, and what it says to the words people try.
 */
export function useLock(word: readonly string[]) {
  const key = word.join('');
  const wheels = useMemo(() => wheelsFor([...key]), [key]);
  const start = useMemo(() => wheels.map((w, i) => Math.max(0, w.indexOf(START[i]))), [wheels]);
  const [turns, setTurns] = useState(start);
  const [open, setOpen] = useState(false);
  const [showing, setShowing] = useState(false);
  const [says, setSays] = useState('');
  const touched = useRef(false);

  const letters = turns.map((t, i) => wheels[i][mod(Math.round(t), wheels[i].length)]);
  const now = letters.join('');

  // The bolt moves a moment after the wheels have stopped.
  useEffect(() => {
    if (open || !touched.current) return;
    const right = now === key;
    const wait = window.setTimeout(() => {
      setSays(right ? '' : (REPLIES[now] ?? ''));
      if (right) setOpen(true);
    }, showing ? 1500 : 480);
    return () => window.clearTimeout(wait);
  }, [now, key, open, showing]);

  const turn = useCallback((wheel: number, to: (t: number) => number) => {
    touched.current = true;
    setShowing(false);
    setTurns((all) => all.map((t, i) => (i === wheel ? to(t) : t)));
  }, []);

  /** Turns a wheel to a typed letter by the shorter way. False when the letter is not on it. */
  const toLetter = useCallback(
    (wheel: number, letter: string): boolean => {
      const n = wheels[wheel].length;
      const want = wheels[wheel].indexOf(letter);
      if (want < 0) {
        setSays(`There is no ${letter} on this wheel.`);
        return false;
      }
      turn(wheel, (t) => {
        const ahead = mod(want - Math.round(t), n);
        return Math.round(t) + (ahead > n / 2 ? ahead - n : ahead);
      });
      return true;
    },
    [turn, wheels],
  );

  /** "Show me the answer": every wheel runs once round and stops on its letter. */
  const show = useCallback(() => {
    touched.current = true;
    setSays('');
    setShowing(true);
    setTurns((all) => all.map((t, i) => Math.round(t) + wheels[i].length + mod(wheels[i].indexOf(key[i]) - Math.round(t), wheels[i].length)));
  }, [wheels, key]);

  const again = useCallback(() => {
    touched.current = false;
    setOpen(false);
    setShowing(false);
    setSays('');
    setTurns(start);
  }, [start]);

  return { wheels, turns, letters, open, showing, says, turn, toLetter, show, again };
}

export type LockState = ReturnType<typeof useLock>;
