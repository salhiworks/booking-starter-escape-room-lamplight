import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';
import { Photo } from './Photo';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

export function Visit({ values, business, opening, onRetry }: VisitProps) {
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      {values['visit.photo'] && <Photo className="visit__close" image={values['visit.photo']} sizes="(min-width: 60rem) 50vw, 100vw" />}
      <div className="visit__words">
        <h2 id="visit-title">
          <Emphasis text={values['visit.title']} />
        </h2>
        <Contact business={business} />
        {values['visit.note'] && <p className="visit__note">{values['visit.note']}</p>}
        <div className="visit__hours">
          <OpenStatus opening={opening} />
          <Hours business={business} opening={opening} onRetry={onRetry} />
        </div>
      </div>
    </section>
  );
}
