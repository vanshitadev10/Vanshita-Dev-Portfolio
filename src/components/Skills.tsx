import { skills } from '../data/content';
import { Section } from './Section';

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="What I work with">
      <div className="skill-grid">
        {skills.map((g) => (
          <section key={g.group} className="card skill-group reveal" aria-labelledby={`skills-${g.group}`}>
            <h3 id={`skills-${g.group}`} className="skill-group__title">
              {g.group}
            </h3>
            <ul className="tags">
              {g.items.map((s) => (
                <li key={s} className="tag tag--soft">
                  {s}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}
