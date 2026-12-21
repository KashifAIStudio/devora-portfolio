import { profile } from '../data/content';

/**
 * KN monogram and name. Renders as a link back to the top of the page.
 */
export default function Logo({ withRole = false, onClick }) {
  return (
    <a
      href="#home"
      className="brand"
      aria-label={`${profile.name} — back to top`}
      onClick={onClick}
    >
      <span className="brand__mark" aria-hidden="true">
        {profile.initials}
      </span>
      <span className="brand__text">
        <span className="brand__name">{profile.name}</span>
        {withRole && <span className="brand__role">{profile.title}</span>}
      </span>
    </a>
  );
}
