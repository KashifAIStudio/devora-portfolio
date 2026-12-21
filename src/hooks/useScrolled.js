import { useEffect, useState } from 'react';

/**
 * True after the page has scrolled past `offset` pixels.
 * Drives the header background and the scroll-to-top button.
 */
export default function useScrolled(offset = 24) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > offset);

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [offset]);

  return scrolled;
}
