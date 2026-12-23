import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, ordered, priceTerms, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';
import { Photo } from './Photo';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** The fronts of the plan chest's five drawers. A sixth game starts again at the top one. */
const FRONTS = [1, 2, 3, 4, 5].map((n) => ({ src: `/photos/drawer-${n}-1200.webp`, alt: '' }));
const PULL = { src: '/photos/pull-160.webp', alt: '' };

/** The plan chest from the first screen, close up: one drawer per game, its name in the brass holder. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-GB';
  return (
    <section id="games" className="chest" aria-labelledby="games-title">
      <div className="chest__top">
        <h2 id="games-title">
          <Emphasis text={values['games.title']} />
        </h2>
        {values['games.intro'] && <p>{values['games.intro']}</p>}
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>The drawers are stuck: we couldn’t load the games just now.</p>
        </Notice>
      )}
      {services.status === 'ready' && (
        <ul role="list" className="drawers">
          {ordered(services.data).map((s, i) => {
            const { lead, goodFor } = splitDescription(s.description);
            const price = priceTerms(s, locale);
            return (
              <li key={s.id} className="drawer">
                <div className="drawer__front">
                  <Photo className="drawer__wood" image={FRONTS[i % FRONTS.length]} sizes="max(100vw, 75rem)" />
                  <h3 className="plate">
                    <span>{s.name}</span>
                  </h3>
                  <div className="drawer__what">
                    <p>{lead}</p>
                    {goodFor && <p className="drawer__for">Good for: {goodFor}</p>}
                  </div>
                  <p className="drawer__terms">
                    <span className="drawer__price">
                      {price.kind === 'from' && <small>from </small>}
                      {price.amount}
                    </span>
                    <span className="drawer__length">
                      <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                      <span className="sr-only">, {durationSpoken(s.durationMinutes)}</span>
                    </span>
                  </p>
                  <a className="drawer__pull" href="#book" onClick={bookLink(onBook, s.id)}>
                    <Photo className="drawer__brass" image={PULL} sizes="8rem" />
                    <span className="drawer__book">
                      Book<span className="sr-only"> {s.name}</span>
                    </span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
