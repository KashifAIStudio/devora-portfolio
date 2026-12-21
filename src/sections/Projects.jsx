import { ArrowUpRight, CircleCheck } from 'lucide-react';
import { profile, projects } from '../data/content';
import GithubIcon from '../components/GithubIcon';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

export default function Projects() {
  const { featured, next } = projects;
  const NextIcon = next.icon;

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          index="03"
          label={projects.eyebrow}
          titleLead={projects.titleLead}
          titleAccent={projects.titleAccent}
          description={projects.description}
          titleId="projects-title"
        />

        <Reveal className="project-featured">
          <div className="project-featured__content">
            <div className="project-featured__meta">
              <span className="status status--progress">
                <span className="status__dot" aria-hidden="true" />
                {featured.status}
              </span>
              <span className="project-featured__type">Personal project</span>
            </div>

            <h3 className="project-featured__title">{featured.name}</h3>
            <p className="project-featured__summary">{featured.summary}</p>
            <p className="project-featured__desc">{featured.description}</p>

            <ul className="project-featured__highlights">
              {featured.highlights.map((item) => (
                <li key={item}>
                  <CircleCheck size={17} strokeWidth={1.8} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <ul className="tag-list" aria-label="Built with">
              {featured.stack.map((tool) => (
                <li key={tool} className="tag">
                  {tool}
                </li>
              ))}
            </ul>

            <div className="project-featured__foot">
              <a
                className="btn btn--ghost btn--sm"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon size={16} />
                Follow my progress on GitHub
                <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <p className="project-featured__note">{featured.repoNote}</p>
            </div>
          </div>

          <div className="project-featured__visual" aria-hidden="true">
            <div className="mock-window">
              <div className="mock-window__bar">
                <i />
                <i />
                <i />
                <small>devora-portfolio</small>
              </div>
              <div className="mock-window__body">
                <div className="mock-hero">
                  <span className="mock-logo">KN</span>
                  <span className="mock-nav">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <span className="mock-line mock-line--xl" />
                <span className="mock-line mock-line--lg" />
                <span className="mock-line mock-line--md" />
                <div className="mock-btns">
                  <span className="mock-btn mock-btn--primary" />
                  <span className="mock-btn mock-btn--ghost" />
                </div>
                <div className="mock-preview">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>

            <span className="mock-badge">
              <span className="status__dot" />
              Building now
            </span>
          </div>
        </Reveal>

        <Reveal className="project-next" delay={120}>
          <span className="project-next__icon" aria-hidden="true">
            <NextIcon size={22} strokeWidth={1.7} />
          </span>
          <div>
            <p className="project-next__label">{next.label}</p>
            <h3 className="project-next__title">{next.title}</h3>
            <p className="project-next__text">{next.text}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
