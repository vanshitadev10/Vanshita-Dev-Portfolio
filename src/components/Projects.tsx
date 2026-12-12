import { earlierProjects, projects } from '../data/content';
import { ArrowUpRightIcon, GitHubIcon } from './Icons';
import { ExternalLink, Section } from './Section';

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built"
      intro="Full-stack and AI systems: LLM agents and RAG, event-driven microservices, real-time collaboration and high-concurrency booking."
    >
      <ul className="project-grid">
        {projects.map((p) => (
          <li key={p.name} className="reveal">
            <article className="card project">
              <header>
                <h3 className="project__name">{p.name}</h3>
                <p className="project__tagline">{p.tagline}</p>
              </header>
              <ul className="bullets bullets--compact">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <ul className="tags" aria-label={`${p.name} tech stack`}>
                {p.stack.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>

      <div className="earlier reveal">
        <h3 className="earlier__title">Earlier projects</h3>
        <ul className="earlier__list">
          {earlierProjects.map((p) => (
            <li key={p.name} className="earlier__item">
              <div>
                <p className="earlier__name">{p.name}</p>
                <p className="earlier__desc">{p.description}</p>
              </div>
              <div className="earlier__links">
                {p.live && (
                  <ExternalLink href={p.live} className="text-link">
                    Live <ArrowUpRightIcon size={16} />
                    <span className="sr-only"> demo of {p.name}</span>
                  </ExternalLink>
                )}
                {p.code && (
                  <ExternalLink href={p.code} className="text-link">
                    <GitHubIcon size={16} /> Code
                    <span className="sr-only"> for {p.name}</span>
                  </ExternalLink>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
