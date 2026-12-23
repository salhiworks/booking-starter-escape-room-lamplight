import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** Straight answers, beside the door they are about. */
export function Answers({ values }: { values: SiteValues }) {
  return (
    <section id="answers" className="answers" aria-labelledby="answers-title">
      {values['answers.photo'] && <Photo className="answers__door" image={values['answers.photo']} sizes="(min-width: 60rem) 42vw, 100vw" />}
      <div className="answers__words">
        <h2 id="answers-title">
          <Emphasis text={values['answers.title']} />
        </h2>
        <dl>
          {values['answers.items'].map((item) => (
            <div key={item.q}>
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
