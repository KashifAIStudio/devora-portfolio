import { about } from '../data/content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          index="01"
          label={about.eyebrow}
          titleLead={about.titleLead}
          titleAccent={about.titleAccent}
          titleId="about-title"
        />

        <div className="about__grid">
          <Reveal className="about__left">
            <p className="about__lead">{about.lead}</p>

            <blockquote className="about__quote">“{about.quote}</blockquote>

            <dl className="about__facts">
              {about.facts.map((fact) => (
                <div className="about__fact" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="about__right">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal
                as="p"
                key={paragraph.slice(0, 24)}
                className={`about__para ${index === 0 ? 'about__para--lead' : ''}`.trim()}
                delay={index * 80}
              >
                {paragraph}
              </Reveal>
            ))}

            <div className="about__principles">
              {about.principles.map(({ icon: Icon, title, text }, index) => (
                <Reveal as="article" key={title} className="principle" delay={index * 70}>
                  <span className="principle__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <h3 className="principle__title">{title}</h3>
                  <p className="principle__text">{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
