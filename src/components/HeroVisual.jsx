import { Atom, Braces, Code2, Palette } from 'lucide-react';

const codeLines = [
  {
    n: 1,
    content: (
      <>
        <span className="tok-kw">const</span> <span className="tok-id">kashif</span>{' '}
        <span className="tok-p">=</span> <span className="tok-p">{'{'}</span>
      </>
    ),
  },
  {
    n: 2,
    indent: true,
    content: (
      <>
        <span className="tok-prop">role</span>
        <span className="tok-p">:</span>{' '}
        <span className="tok-str">'Aspiring Frontend Developer'</span>
        <span className="tok-p">,</span>
      </>
    ),
  },
  {
    n: 3,
    indent: true,
    content: (
      <>
        <span className="tok-prop">learning</span>
        <span className="tok-p">: [</span>
        <span className="tok-str">'HTML5'</span>
        <span className="tok-p">, </span>
        <span className="tok-str">'CSS3'</span>
        <span className="tok-p">, </span>
        <span className="tok-str">'JavaScript'</span>
        <span className="tok-p">],</span>
      </>
    ),
  },
  {
    n: 4,
    indent: true,
    content: (
      <>
        <span className="tok-prop">exploring</span>
        <span className="tok-p">: [</span>
        <span className="tok-str">'React'</span>
        <span className="tok-p">, </span>
        <span className="tok-str">'Tailwind CSS'</span>
        <span className="tok-p">],</span>
      </>
    ),
  },
  {
    n: 5,
    indent: true,
    content: (
      <>
        <span className="tok-prop">mindset</span>
        <span className="tok-p">:</span>{' '}
        <span className="tok-str">'curious, honest, consistent'</span>
        <span className="tok-p">,</span>
      </>
    ),
  },
  {
    n: 6,
    indent: true,
    content: (
      <>
        <span className="tok-prop">openTo</span>
        <span className="tok-p">:</span>{' '}
        <span className="tok-str">'learning &amp; collaboration'</span>
        <span className="tok-p">,</span>
      </>
    ),
  },
  {
    n: 7,
    content: <span className="tok-p">{'};'}</span>,
  },
];

const chips = [
  { key: 'html', icon: Code2, name: 'HTML5', note: 'Structure' },
  { key: 'css', icon: Palette, name: 'CSS3', note: 'Style & layout' },
  { key: 'js', icon: Braces, name: 'JavaScript', note: 'Interaction' },
  { key: 'react', icon: Atom, name: 'React', note: 'Exploring now' },
];

/**
 * Pure CSS / SVG hero artwork: a code editor card, floating skill chips
 * and soft orbiting rings. Decorative, so it is hidden from screen readers.
 */
export default function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-visual__glow hero-visual__glow--one" />
      <div className="hero-visual__glow hero-visual__glow--two" />
      <div className="hero-visual__ring hero-visual__ring--outer" />
      <div className="hero-visual__ring hero-visual__ring--inner" />

      <div className="code-card">
        <div className="code-card__bar">
          <span className="code-card__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="code-card__file">kashif.js</span>
          <span className="code-card__badge">JavaScript</span>
        </div>

        <div className="code-card__body">
          {codeLines.map((line) => (
            <div
              key={line.n}
              className={`code-line ${line.indent ? 'code-line--indent' : ''}`.trim()}
            >
              <span className="tok-ln">{line.n}</span>
              <span className="code-line__text">{line.content}</span>
            </div>
          ))}
        </div>

        <div className="code-card__status">
          <span className="pulse-dot" />
          <span>Always learning · always building</span>
        </div>
      </div>

      {chips.map(({ key, icon: Icon, name, note }) => (
        <div key={key} className={`float-chip float-chip--${key}`}>
          <span className="float-chip__icon">
            <Icon size={16} strokeWidth={1.9} />
          </span>
          <span>
            <strong>{name}</strong>
            <small>{note}</small>
          </span>
        </div>
      ))}
    </div>
  );
}
