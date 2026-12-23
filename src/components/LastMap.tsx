import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** What is behind the lock: her last map, for the people who opened it. */
export function LastMap({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  return (
    <section id="map" className="lastmap" aria-labelledby="map-title">
      {values['map.photo'] && <Photo className="lastmap__sheet" image={values['map.photo']} sizes="max(100vw, 60rem)" />}
      <div className="lastmap__words">
        <h2 id="map-title">
          <Emphasis text={values['map.title']} />
        </h2>
        <p>{values['map.text']}</p>
        <a className="btn btn--ink" href="#book" onClick={bookLink(onBook, null, 'We opened the lock on your website.')}>
          Book, and say you opened it
        </a>
      </div>
    </section>
  );
}
