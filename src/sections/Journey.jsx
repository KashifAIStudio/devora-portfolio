import { journey } from '../data/content';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';

export default function Journey() {
  return (
    <section id="journey" className="section journey" aria-labelledby="journey-title">
      <div className="container">
        <SectionHeading
          index="04"
          label={journey.eyebrow}
          titleLead={journey.titleLead}
          titleAccent={journey.titleAccent}
          description={journey.description}
          titleId="journey-title"
        />

        <ol className="timeline">
          {journey.steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.number}
                className={`timeline__item timeline__item--${step.statusTone}`}
              >
                <span className="timeline__marker" aria-hidden="true">
                  {step.number}
                </span>

                <Reveal className="timeline__row" delay={index * 60}>
                  <div className="timeline__meta">
                    <span className="timeline__icon" aria-hidden="true">
                      <Icon size={15} strokeWidth={1.9} />
                    </span>
                    <span className="timeline__stage">{step.stage}</span>
                    <span className={`status status--${step.statusTone}`}>
                      <span className="status__dot" aria-hidden="true" />
                      {step.status}
                    </span>
                  </div>

                  <h3 className="timeline__title">{step.title}</h3>
                  <p className="timeline__text">{step.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
