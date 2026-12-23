import { formatClockTime, formatDate } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { ordered } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * The first screen's headline, answered. Point at the button and the lamp goes out. #book, #book-title and
 * <BookingFallback> stay: every Book link lands here while booking is off.
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const open = business.status === 'ready' ? business.data : null;
  const last = open ? lastStep(open.policies.autoConfirm) : null;
  const first = services.status === 'ready' ? (ordered(services.data)[0] ?? null) : null;
  const next = useNextTime(open, first);
  return (
    <section id="book" className="putout" aria-labelledby="book-title">
      <div className="putout__photo">
        {values['book.lit'] && <Photo image={values['book.lit']} sizes="max(100vw, 60rem)" />}
        {values['book.dark'] && (
          <div className="putout__dark" aria-hidden="true">
            <Photo image={{ ...values['book.dark'], alt: '' }} sizes="max(100vw, 60rem)" />
          </div>
        )}
      </div>
      <div className="putout__words">
        <h2 id="book-title">
          <Emphasis text={values['book.title']} />
        </h2>
        {ready ? (
          <>
            {values['book.intro'] && <p className="putout__intro">{values['book.intro']}</p>}
            {next && open && (
              <p className="putout__next">
                The room is next free on {formatDate(next.date, open.locale, { weekday: 'long', day: 'numeric', month: 'long' })} at{' '}
                {formatClockTime(next.slot.time, open.locale)}.
              </p>
            )}
            <a className="btn btn--big putout__button" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
            {last && <p className="putout__last">{last.text}</p>}
          </>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </div>
    </section>
  );
}
