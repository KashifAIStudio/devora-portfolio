import Reveal from './Reveal';

/**
 * Shared section header: numbered eyebrow, display title with a serif accent,
 * and an optional short description.
 */
export default function SectionHeading({
  index,
  label,
  titleLead,
  titleAccent,
  description,
  titleId,
}) {
  return (
    <div className="section-head">
      <Reveal as="p" className="eyebrow">
        <span className="eyebrow__index">{index}</span>
        <span className="eyebrow__line" aria-hidden="true" />
        <span>{label}</span>
      </Reveal>

      <Reveal as="h2" id={titleId} className="section-title" delay={80}>
        {titleLead}{' '}
        <em className="section-title__accent">{titleAccent}</em>
      </Reveal>

      {description && (
        <Reveal as="p" className="section-desc" delay={160}>
          {description}
        </Reveal>
      )}
    </div>
  );
}
