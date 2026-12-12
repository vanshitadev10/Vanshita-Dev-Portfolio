import { achievements, certificatesFolder, certifications, education } from '../data/content';
import { ArrowUpRightIcon, AwardIcon, CapIcon } from './Icons';
import { ExternalLink, Section } from './Section';

export function Education() {
  return (
    <Section id="education" eyebrow="Education & achievements" title="Learning and recognition">
      <div className="edu-grid">
        <div className="card reveal">
          <h3 className="card__title">
            <CapIcon /> Education
          </h3>
          <ol className="edu-list">
            {education.map((e) => (
              <li key={e.school} className="edu">
                <p className="edu__school">{e.school}</p>
                <p className="edu__degree">{e.degree}</p>
                <p className="edu__meta">
                  {e.period}
                  {e.detail && <span> · {e.detail}</span>}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="card reveal">
          <h3 className="card__title">
            <AwardIcon /> Certifications
          </h3>
          <ul className="bullets">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <ExternalLink href={certificatesFolder} className="text-link">
            View certificates <ArrowUpRightIcon size={16} />
          </ExternalLink>

          <h3 className="card__title card__title--spaced">
            <AwardIcon /> Achievements
          </h3>
          <ul className="achievements">
            {achievements.map((a) => (
              <li key={a.title}>
                <p className="achievement__title">{a.title}</p>
                <p className="achievement__detail">
                  {a.detail}
                  {a.href && (
                    <>
                      {' '}
                      <ExternalLink href={a.href} className="text-link text-link--inline">
                        Code <ArrowUpRightIcon size={14} />
                      </ExternalLink>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
