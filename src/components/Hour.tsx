import { useRef } from 'react';
import type { CSSProperties } from 'react';
import type { SiteValues } from '../lib/content';
import { useBurn } from '../lib/useBurn';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

const FLAME = { src: '/photos/candle-top-190.webp', alt: '' };
const WAX = { src: '/photos/candle-base-450.webp', alt: '' };

/** The hour, drawn as a candle with marks in the wax. It burns down as the page is scrolled past it. */
export function Hour({ values }: { values: SiteValues }) {
  const section = useRef<HTMLElement>(null);
  const marks = values['hour.marks'];
  const now = useBurn(section, marks.length);
  return (
    <section id="hour" className="hour" aria-labelledby="hour-title" ref={section}>
      <div className="hour__stay">
        <div className="hour__say">
          <h2 id="hour-title">
            <Emphasis text={values['hour.title']} />
          </h2>
          {values['hour.text'] && <p>{values['hour.text']}</p>}
        </div>
        <div className="candle" style={{ '--marks': Math.max(1, marks.length - 1) } as CSSProperties}>
          <div className="candle__stand" aria-hidden="true">
            <div className="candle__wax">
              <div>
                <Photo image={WAX} sizes="20rem" />
              </div>
            </div>
            <Photo className="candle__dish" image={WAX} sizes="20rem" />
            <div className="candle__cut">
              <Photo className="candle__flame" image={FLAME} sizes="9rem" />
            </div>
          </div>
          <ol role="list" className="marks">
            {marks.map((m, i) => (
              <li key={m.when} className={i === now ? 'is-now' : undefined} style={{ '--i': i } as CSSProperties}>
                <h3>{m.when}</h3>
                <p>{m.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
