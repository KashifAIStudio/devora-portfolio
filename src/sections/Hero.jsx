import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react';
import { hero, profile } from '../data/content';
import GithubIcon from '../components/GithubIcon';
import HeroVisual from '../components/HeroVisual';
import Marquee from '../components/Marquee';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__badge hero-anim">
            <span className="pulse-dot" aria-hidden="true" />
            {hero.badge}
          </p>

          <h1 id="hero-title" className="hero__title hero-anim" style={{ '--d': '80ms' }}>
            {hero.heading.lead}{' '}
            <em className="accent-serif">{hero.heading.accent}</em>{' '}
            {hero.heading.middle}{' '}
            <em className="accent-gradient">{hero.heading.end}</em>
          </h1>

          <p className="hero__intro hero-anim" style={{ '--d': '180ms' }}>
            {hero.intro}
          </p>

          <div className="hero__actions hero-anim" style={{ '--d': '260ms' }}>
            <a className="btn btn--primary" href="#projects">
              Explore My Work
              <ArrowDownRight size={17} strokeWidth={2} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href="#contact">
              Let&apos;s Connect
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__foot hero-anim" style={{ '--d': '340ms' }}>
            <a
              className="hero__github"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon size={18} />
              <span>{profile.githubLabel}</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <span className="hero__note">Currently learning HTML, CSS &amp; JavaScript</span>
          </div>
        </div>

        <div className="hero__visual-wrap hero-anim" style={{ '--d': '220ms' }}>
          <HeroVisual />
        </div>
      </div>

      <Marquee />
    </section>
  );
}
