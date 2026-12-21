import { ArrowUpRight, Mail } from 'lucide-react';
import { navLinks, profile } from '../data/content';
import GithubIcon from './GithubIcon';
import Logo from './Logo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo withRole />
            <p className="footer__tagline">{profile.tagline}</p>
            <div className="footer__socials">
              <a
                className="icon-btn"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                title="GitHub"
              >
                <GithubIcon size={18} />
              </a>
              <a
                className="icon-btn"
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                title="Email"
              >
                <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h2 className="footer__col-title">Navigate</h2>
            <ul className="footer__links">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a className="footer__link" href={`#${link.id}`}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h2 className="footer__col-title">Connect</h2>
            <ul className="footer__links">
              <li>
                <a className="footer__link" href={`mailto:${profile.email}`}>
                  <Mail size={15} strokeWidth={1.8} aria-hidden="true" />
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  className="footer__link"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon size={15} />
                  {profile.githubLabel}
                  <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {year} Kashif Noor. All rights reserved.</p>
          <p>Designed and built by Kashif Noor with React and Vite.</p>
        </div>
      </div>
    </footer>
  );
}
