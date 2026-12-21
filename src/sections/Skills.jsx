import { Info } from 'lucide-react';
import { skillGroups, skillsIntro } from '../data/content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          index="02"
          label={skillsIntro.eyebrow}
          titleLead={skillsIntro.titleLead}
          titleAccent={skillsIntro.titleAccent}
          description={skillsIntro.description}
          titleId="skills-title"
        />

        {skillGroups.map((group) => (
          <div className={`skills-group skills-group--${group.id}`} key={group.id}>
            <Reveal className="skills-group__head">
              <div>
                <p className="skills-group__label">{group.label}</p>
                <h3 className="skills-group__title">{group.title}</h3>
              </div>
              <p className="skills-group__desc">{group.description}</p>
            </Reveal>

            <div className={`skills-grid skills-grid--${group.id}`}>
              {group.id === 'tools'
                ? group.items.map(({ icon: Icon, name, tagline }, index) => (
                    <Reveal
                      as="article"
                      key={name}
                      className="skill-card skill-card--tool"
                      delay={index * 70}
                    >
                      <span className="skill-card__icon" aria-hidden="true">
                        <Icon size={19} strokeWidth={1.8} />
                      </span>
                      <div>
                        <h4 className="skill-card__name">{name}</h4>
                        <p className="skill-card__tagline">{tagline}</p>
                      </div>
                    </Reveal>
                  ))
                : group.items.map(({ icon: Icon, name, tagline, details }, index) => (
                    <Reveal
                      as="article"
                      key={name}
                      className="skill-card"
                      delay={index * 80}
                    >
                      <div className="skill-card__top">
                        <span className="skill-card__icon" aria-hidden="true">
                          <Icon size={21} strokeWidth={1.7} />
                        </span>
                        <span className="skill-card__index" aria-hidden="true">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h4 className="skill-card__name">{name}</h4>
                      <p className="skill-card__tagline">{tagline}</p>

                      <ul className="skill-card__list">
                        {details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </Reveal>
                  ))}
            </div>
          </div>
        ))}

        <Reveal as="p" className="skills-note" delay={80}>
          <Info size={15} strokeWidth={1.8} aria-hidden="true" />
          <span>
            No percentages or invented ratings. The groups above show honestly where each skill
            stands in my journey.
          </span>
        </Reveal>
      </div>
    </section>
  );
}
