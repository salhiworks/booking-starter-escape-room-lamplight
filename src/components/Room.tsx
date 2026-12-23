import type { CSSProperties, RefObject } from 'react';
import type { SiteValues } from '../lib/content';
import { useLamp } from '../lib/useLamp';
import { Photo } from './Photo';

type LabelId = 'lantern' | 'charts' | 'orrery' | 'lamp' | 'globe' | 'chest' | 'sextant' | 'barometer' | 'tea' | 'telescope' | 'bell';

/** Where each label is tied, in fractions of the room picture, left to right. `wide`: em.
    `red`: a letter of the lock's word. `roomy`: left out on phones, where the headline or a neighbour needs the space. */
const LABELS: readonly { id: LabelId; x: number; y: number; wide: number; turn: number; red?: true; roomy?: true }[] = [
  { id: 'lantern', x: 0.07, y: 0.7, wide: 6.3, turn: -2.5, red: true },
  { id: 'charts', x: 0.157, y: 0.69, wide: 6.6, turn: 1.5, roomy: true },
  { id: 'orrery', x: 0.268, y: 0.702, wide: 8.7, turn: 1.2, red: true },
  { id: 'lamp', x: 0.428, y: 0.686, wide: 8, turn: -1.4 },
  { id: 'globe', x: 0.628, y: 0.206, wide: 9.6, turn: 0, roomy: true },
  { id: 'sextant', x: 0.716, y: 0.69, wide: 7.4, turn: 2, red: true },
  { id: 'barometer', x: 0.79, y: 0.352, wide: 9.6, turn: 0 },
  { id: 'tea', x: 0.82, y: 0.556, wide: 9, turn: -1.5 },
  { id: 'chest', x: 0.832, y: 0.192, wide: 9, turn: -3, roomy: true },
  { id: 'telescope', x: 0.905, y: 0.6, wide: 8.6, turn: 1.8, red: true },
  { id: 'bell', x: 0.93, y: 0.21, wide: 6.9, turn: 0, roomy: true },
];

/** A slip of paper in her hand. In the dark every initial is the same brown; by lamplight four of them are red. */
function Slip({ text, red }: { text: string; red?: boolean }) {
  return (
    <span className="slip">
      <span className={red ? 'slip__first slip__first--red' : 'slip__first'}>{text.slice(0, 1)}</span>
      {text.slice(1)}
    </span>
  );
}

interface RoomProps {
  values: SiteValues;
  /** The first screen: a pointer anywhere on it carries the lamp. */
  stage: RefObject<HTMLElement | null>;
  /** The lock is open: every lamp in the room is lit. */
  lit: boolean;
}

/** The study in the dark, the same study lit, and the lamp that shows one inside the other. */
export function Room({ values, stage, lit }: RoomProps) {
  const { room, pan, lamp, inside, hold, nudge } = useLamp(stage, { x: 0.46, y: 0.5 }, { x: 0.262, y: 0.53 });
  const dark = values['hero.dark'];
  const bright = values['hero.lit'];
  const labels = LABELS.map((l) => ({ ...l, text: values[`label.${l.id}`].trim() })).filter((l) => l.text);
  const tie = (l: (typeof labels)[number]) => ({ '--x': l.x, '--y': l.y, '--turn': `${l.turn}deg`, '--wide': `${l.wide}em` }) as CSSProperties;
  // One picture, one file: the lamp, the desk lamp's pool and the lit room all show the same photograph.
  const sizes = '(orientation: landscape) 104vw, 125vw';
  const shine = bright && <Photo image={{ ...bright, alt: '' }} sizes={sizes} priority />;
  return (
    <div className={`room${lit ? ' is-lit' : ''}`} ref={room}>
      <div className="room__pan" ref={pan}>
        {dark && <Photo className="room__dark" image={dark} sizes={sizes} priority />}
        <div className="room__pool" aria-hidden="true">
          {shine}
        </div>
        <div className="room__lit" aria-hidden="true">
          {shine}
        </div>
        <ul role="list" className="labels" aria-label="The labels on her things. Press one to hold the lamp to it; the arrow keys move the lamp.">
          {labels.map((l) => (
            <li key={l.id} className={l.roomy ? 'label label--roomy' : 'label'} style={tie(l)}>
              <button type="button" onFocus={() => hold({ x: l.x, y: l.y - 0.07 })} onClick={() => hold({ x: l.x, y: l.y - 0.07 })} onKeyDown={nudge}>
                <span className="sr-only">
                  {l.text}
                  {l.red && ' The first letter is in red ink.'}
                </span>
                <span aria-hidden="true">
                  <Slip text={l.text} red={l.red} />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="lamp" ref={lamp} aria-hidden="true">
          <div className="lamp__in" ref={inside}>
            {shine}
            {labels.map((l) => (
              <div key={l.id} className={l.roomy ? 'label label--roomy' : 'label'} style={tie(l)}>
                <span className="label__copy">
                  <Slip text={l.text} red={l.red} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
