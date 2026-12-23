import { useRef } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { initial } from '../content/lock';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { cheapest, money } from '../lib/services';
import { useLock } from '../lib/useLock';
import { Emphasis } from './Emphasis';
import { LastMap } from './LastMap';
import { Lock } from './Lock';
import { Room } from './Room';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

const RED = ['lantern', 'orrery', 'sextant', 'telescope'] as const;

/**
 * The first screen: a study in the dark, a lamp to carry round it, and a lock whose word is written on her things.
 * Booking is never behind the lock. Opening it lights the room and unrolls a map (LastMap).
 */
export function Hero({ values, services, business, onBook }: HeroProps) {
  const stage = useRef<HTMLElement>(null);
  const lock = useLock(RED.map((id) => initial(values[`label.${id}`])));
  const least = services.status === 'ready' ? cheapest(services.data) : null;
  return (
    <>
      <section id="top" className="hero" aria-labelledby="hero-title" ref={stage}>
        <Room values={values} stage={stage} lit={lock.open} />
        <h1 id="hero-title" className="hero__title">
          <Emphasis text={values['hero.title']} />
        </h1>
        <div className="desk">
          <div className="desk__say">
            <p className="desk__intro">{values['hero.intro']}</p>
            <p className="desk__book">
              <a className="btn" href="#book" onClick={bookLink(onBook)}>
                {values['hero.cta']}
              </a>
              {least && <span className="desk__price">from {money(least.priceCents ?? 0, least.currency, business?.locale ?? 'en-GB')} for all of you</span>}
            </p>
          </div>
          <div className="desk__puzzle">
            <div className="clue">
              {lock.open ? (
                <>
                  <p className="clue__open" role="status">
                    {values['lock.solved']}
                  </p>
                  <p className="clue__ways">
                    <a className="clue__link" href="#map">
                      Unroll her map
                    </a>
                    <button type="button" className="clue__link clue__link--quiet" onClick={lock.again}>
                      Lock it again
                    </button>
                  </p>
                </>
              ) : (
                <>
                  <p className="clue__text">{values['lock.clue']}</p>
                  <p className="clue__says" role="status">
                    {lock.says}
                  </p>
                  <button type="button" className="clue__link" onClick={lock.show}>
                    Show me the answer
                  </button>
                </>
              )}
            </div>
            <Lock lock={lock} />
          </div>
        </div>
      </section>
      {lock.open && <LastMap values={values} onBook={onBook} />}
    </>
  );
}
