import portrait from '../assets/vanshita.jpg';
import { hero, site, stats } from '../data/content';
import { ExternalLink } from './Section';
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from './Icons';

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy reveal">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            {hero.title}
            <span className="hero__tagline">{hero.tagline}</span>
          </h1>
          <p className="hero__intro">{hero.intro}</p>

          <div className="hero__actions">
            <a href="#projects" className="button button--primary">
              See my work
            </a>
            <a href="#contact" className="button button--ghost">
              Get in touch
            </a>
            {site.resumeUrl && (
              <ExternalLink href={site.resumeUrl} className="button button--ghost">
                <FileIcon size={18} /> Resume
              </ExternalLink>
            )}
          </div>

          <ul className="socials" aria-label="Profiles">
            <li>
              <ExternalLink href={site.github} className="social">
                <GitHubIcon />
                <span className="sr-only">GitHub</span>
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={site.linkedin} className="social">
                <LinkedInIcon />
                <span className="sr-only">LinkedIn</span>
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={`mailto:${site.email}`} className="social">
                <MailIcon />
                <span className="sr-only">Email</span>
              </ExternalLink>
            </li>
            <li className="socials__location">
              <MapPinIcon size={18} /> {site.location}
            </li>
          </ul>
        </div>

        <div className="hero__portrait reveal">
          <div className="portrait">
            <img src={portrait} alt="Portrait of Vanshita Dev" width={800} height={1000} fetchPriority="high" />
          </div>
        </div>
      </div>

      <div className="container">
        <ul className="stats reveal" aria-label="Highlights">
          {stats.map((s) => (
            <li key={s.label} className="stat">
              <span className="stat__value">{s.value}</span>
              <span className="stat__label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
