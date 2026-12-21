import { ArrowUp } from 'lucide-react';
import useScrolled from '../hooks/useScrolled';

/**
 * Floating button that appears after scrolling and returns to the top.
 */
export default function ScrollToTop() {
  const visible = useScrolled(640);

  const handleClick = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });

    const skipLink = document.querySelector('.skip-link');
    if (skipLink) skipLink.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      className={`scroll-top ${visible ? 'is-visible' : ''}`.trim()}
      onClick={handleClick}
      aria-label="Scroll back to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <ArrowUp size={19} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
