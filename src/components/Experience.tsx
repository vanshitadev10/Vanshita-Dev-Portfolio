import { experience } from '../data/content';
import { ArrowUpRightIcon } from './Icons';
import { ExternalLink, Section } from './Section';

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="timeline">
        {experience.map((job) => (
          <li key={`${job.company}-${job.role}`} className="timeline__item reveal">
            <article className="card job">
              <header className="job__header">
                <div>
                  <h3 className="job__role">{job.role}</h3>
                  <p className="job__company">
                    {job.company}
                    {job.location && <span className="muted"> · {job.location}</span>}
                  </p>
                </div>
                <p className="job__period">{job.period}</p>
              </header>

              {job.summary && <p className="job__summary">{job.summary}</p>}

              {job.engagements && (
                <div className="engagements">
                  {job.engagements.map((e) => (
                    <section key={e.title} className="engagement">
                      <h4 className="engagement__title">{e.title}</h4>
                      <ul className="bullets">
                        {e.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              )}

              {job.points && (
                <ul className="bullets">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}

              {job.link && (
                <ExternalLink href={job.link.href} className="text-link">
                  {job.link.label} <ArrowUpRightIcon size={16} />
                </ExternalLink>
              )}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
