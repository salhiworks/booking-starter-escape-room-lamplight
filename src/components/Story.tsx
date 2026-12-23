import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** The story of the room, on a sheet of her own paper left across the photograph's edge. */
export function Story({ values }: { values: SiteValues }) {
  const paragraphs = values['story.text'].split(/\n\s*\n/).filter((p) => p.trim());
  return (
    <section id="story" className="story" aria-labelledby="story-title">
      {values['story.photo'] && <Photo className="story__photo" image={values['story.photo']} sizes="max(100vw, 50rem)" />}
      <h2 id="story-title" className="story__title">
        <Emphasis text={values['story.title']} />
      </h2>
      <div className="story__sheet">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </section>
  );
}
