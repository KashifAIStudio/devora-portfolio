import { marqueeItems } from '../data/content';

function MarqueeList() {
  return (
    <ul className="marquee__list">
      {marqueeItems.map((item) => (
        <li key={item} className="marquee__item">
          <span>{item}</span>
          <span className="marquee__star" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Decorative editorial ticker between the hero and the about section.
 * The list is repeated so the loop is seamless.
 */
export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        <MarqueeList />
        <MarqueeList />
      </div>
    </div>
  );
}
