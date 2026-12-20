const highlights = [
  'Designing AI-assisted workflows and prototypes',
  'Simplifying data-heavy enterprise products',
  'Designing mobile banking and fintech experiences',
  'Building scalable design systems and tools',
  'Turning complex workflows into simple interfaces',
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-pill-single">
            <span className="hero-pill-lead">AI Workflows</span>
            <span className="hero-pill-domains">Consumer · Enterprise SaaS</span>
          </p>
          <h1>I make complex products feel simple.</h1>
          <ul className="hero-highlights" aria-label="Design focus">
            {highlights.map((line, index) => (
              <li key={line} style={{ '--line': index }}>{line}</li>
            ))}
          </ul>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <img className="hero-prop hero-prop--research hero-prop--fade" src="/optimized/research.webp" alt="" />
          <img className="hero-prop hero-prop--wireframe hero-prop--fade" src="/optimized/wireframe.webp" alt="" />
          <img className="hero-prop hero-prop--note-figma" src="/optimized/figma.webp" alt="" />
          <span className="hero-prop hero-prop--note-claude hero-prop--claude">
            <img src="/optimized/claude.webp" alt="" />
          </span>
          <figure className="hero-illustration">
            <img src="/optimized/designer.webp" width="1808" height="1454" fetchPriority="high" alt="" />
          </figure>
        </div>
        <a className="hero-explore" href="#work">
          Explore my work
          <svg width="14" height="20" viewBox="0 0 14 20" fill="none" stroke="currentColor" aria-hidden="true">
            <rect x="1" y="1" width="12" height="18" rx="6" strokeWidth="1.3" />
            <path className="scroll-wheel" d="M7 5v3" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
