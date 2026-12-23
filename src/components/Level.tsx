import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

const GLASS = { src: '/photos/barometer-600.webp', alt: '' };
/** The words round the dial, and where the needle stands for each (degrees from the top). */
const WEATHER = [
  { word: 'Gentle', at: -102 },
  { word: 'Fair', at: -34 },
  { word: 'Knotty', at: 34 },
  { word: 'Stormy', at: 102 },
];
const TICKS = Array.from({ length: 41 }, (_, i) => -130 + i * 6.5);

/** Her barometer, which always says rain, put to better use: say who is coming and it reads how hard the hour will feel. */
export function Level({ values, services, onBook }: { values: SiteValues; services: Resource<Service[]>; onBook: StartBooking }) {
  const groups = values['level.groups'];
  const [chosen, setChosen] = useState(0);
  const group = groups[Math.min(chosen, groups.length - 1)];
  if (!group) return null;
  const weather = WEATHER.find((w) => w.word.toLowerCase() === group.reading.trim().toLowerCase()) ?? WEATHER[1];
  const game = services.status === 'ready' ? serviceFor(services.data, group.game) : null;
  return (
    <section id="level" className="level" aria-labelledby="level-title">
      <div className="glass" aria-hidden="true">
        <Photo className="glass__brass" image={GLASS} sizes="(min-width: 60rem) 44rem, 110vw" />
        <svg className="glass__scale" viewBox="-100 -100 200 200">
          <defs>
            <path id="glass-arc" d="M -54.5 24.3 A 59.7 59.7 0 1 1 54.5 24.3" />
          </defs>
          {TICKS.map((a, i) => (
            <line key={a} x1="0" x2="0" y1="-73" y2={i % 5 ? -70 : -67} transform={`rotate(${a.toFixed(2)})`} />
          ))}
          {WEATHER.map((w) => (
            <text key={w.word} transform={`rotate(${w.at}) translate(0 -52)`} className={w === weather ? 'is-now' : undefined}>
              {w.word}
            </text>
          ))}
        </svg>
        <svg className="glass__needle" viewBox="-100 -100 200 200" style={{ '--read': `${weather.at}deg` } as CSSProperties}>
          <path d="M0 -48 L2.2 -30 L1.3 0 L2.4 22 A 5 5 0 1 1 -2.4 22 L-1.3 0 L-2.2 -30 Z" />
          <circle r="3.4" />
        </svg>
      </div>
      <div className="level__ask">
        <fieldset>
          <legend>
            <h2 id="level-title">
              <Emphasis text={values['level.title']} />
            </h2>
          </legend>
          {groups.map((g, i) => (
            <label key={g.who} className="who">
              <input type="radio" name="who" checked={g === group} onChange={() => setChosen(i)} />
              <span>{g.who}</span>
            </label>
          ))}
        </fieldset>
        <div className="level__answer" aria-live="polite">
          <p className="level__reading">{weather.word}.</p>
          <p className="level__advice">{group.advice}</p>
          {game && (
            <a className="textlink" href="#book" onClick={bookLink(onBook, game.id, `${group.who}.`)}>
              Book {game.name}
            </a>
          )}
        </div>
        {values['level.note'] && <p className="level__note">{values['level.note']}</p>}
      </div>
    </section>
  );
}
