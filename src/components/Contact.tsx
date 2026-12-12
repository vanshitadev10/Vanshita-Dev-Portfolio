import { site } from '../data/content';
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';
import { ExternalLink } from './Section';

export function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__panel reveal">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="contact__title">
            Let's build something that works.
          </h2>
          <p className="contact__text">
            Have a question, a role or a project in mind? Email is the fastest way to reach me.
          </p>
          <div className="contact__actions">
            <ExternalLink href={`mailto:${site.email}`} className="button button--primary">
              <MailIcon size={18} /> {site.email}
            </ExternalLink>
            <ExternalLink href={site.linkedin} className="button button--ghost">
              <LinkedInIcon size={18} /> LinkedIn
            </ExternalLink>
            <ExternalLink href={site.github} className="button button--ghost">
              <GitHubIcon size={18} /> GitHub
            </ExternalLink>
            {site.resumeUrl && (
              <ExternalLink href={site.resumeUrl} className="button button--ghost">
                <FileIcon size={18} /> Resume
              </ExternalLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p className="muted">Built with React, TypeScript and Vite.</p>
      </div>
    </footer>
  );
}
