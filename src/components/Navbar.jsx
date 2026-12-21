import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/content';
import useActiveSection from '../hooks/useActiveSection';
import useScrolled from '../hooks/useScrolled';
import GithubIcon from './GithubIcon';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const sectionIds = navLinks.map((link) => link.id);

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(24);
  const active = useActiveSection(sectionIds);
  const panelRef = useRef(null);
  const menuButtonRef = useRef(null);

  const closeMenu = useCallback(() => {
    setOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  // While the mobile menu is open: lock page scroll, trap focus and close on Escape.
  useEffect(() => {
    if (!open) return undefined;

    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const getFocusable = () =>
      panel ? Array.from(panel.querySelectorAll('a[href], button:not([disabled])')) : [];

    getFocusable()[0]?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== 'Tab') return;

      const items = getFocusable();
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktopQuery = window.matchMedia('(min-width: 1080px)');
    const handleBreakpoint = (event) => {
      if (event.matches) closeMenu();
    };

    document.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleBreakpoint);
    };
  }, [open, closeMenu]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`.trim()}>
        <div className="container site-header__inner">
          <Logo />

          <nav className="primary-nav" aria-label="Primary">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav-link ${isActive ? 'is-active' : ''}`.trim()}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="header__actions">
            <a
              className="icon-btn header__github"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kashif Noor on GitHub (opens in a new tab)"
              title="GitHub"
            >
              <GithubIcon size={18} />
            </a>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <a className="btn btn--primary btn--sm header__cta" href="#contact">
              Let&apos;s Connect
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              className="icon-btn menu-btn"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={20} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          ref={panelRef}
        >
          <div className="container mobile-menu__top">
            <Logo onClick={() => setOpen(false)} />
            <button
              type="button"
              className="icon-btn"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <X size={20} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>

          <nav className="container mobile-menu__nav" aria-label="Mobile">
            <ul className="mobile-menu__links">
              {navLinks.map((link, index) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={`mobile-link ${isActive ? 'is-active' : ''}`.trim()}
                      style={{ '--i': index }}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <span className="mobile-link__num" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {link.label}
                      <ArrowUpRight
                        className="mobile-link__arrow"
                        size={22}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="container mobile-menu__foot">
            <a className="mobile-menu__contact" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="mobile-menu__row">
              <a
                className="mobile-menu__github"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon size={16} />
                GitHub
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
