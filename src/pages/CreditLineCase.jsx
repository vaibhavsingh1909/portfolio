import { useEffect, useState } from 'react';
import './CryptoExchangeCase.css';
import Footer from '../components/Footer';

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'challenge', label: 'Challenge' },
  { id: 'mobile-journey', label: 'Mobile journey' },
  { id: 'trust-risk', label: 'Servicing & risk' },
  { id: 'csat-feedback', label: 'CSAT' },
];

const heroBanner = '/optimized/credit.webp';

const mobileScreens = [
  'approval loan status - mobile/If not calculated.svg',
  'approval loan status - mobile/Loan Dashboard.svg',
  'approval loan status - mobile/Loan Dashboard - Scroll Interaction.svg',
];

const supportingScreens = [
  'approval loan status - mobile/Loan dashboard- Overdue EMI.svg',
  'Active loan -  Details page.svg',
  'Your Credit Activity.svg',
];

const csatFlows = [
  { stars: 5, steps: [4, 0, 1, 2, 3] },
  { stars: 4, steps: [3, 0, 1, 2] },
  { stars: 3, steps: [1, 0] },
  { stars: 2, steps: [1, 0] },
  { stars: 1, steps: [3, 0, 1, 2] },
];

function asset(path) {
  return `/Credit%20line%20for%20businesses/${path.split('/').map(encodeURIComponent).join('/')}`;
}

function label(path) {
  return path.split('/').pop().replace(/\.[^.]+$/, '');
}

function Shot({ src, alt, className = '' }) {
  return (
    <figure className={`raw-shot credit-phone-shot ${className}`}>
      <img src={asset(src)} alt={alt || label(src)} loading="lazy" />
    </figure>
  );
}

function ImageGrid({ items }) {
  return (
    <div className="image-grid image-grid--three credit-phone-grid">
      {items.map((src) => (
        <Shot key={src} src={src} />
      ))}
    </div>
  );
}

export default function CreditLineCase() {
  const [activeId, setActiveId] = useState(sections[0].id);

  useEffect(() => {
    const targets = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
    setActiveId(id);
  };

  return (
    <div className="coinome-page credit-line-page">
      <header className="magazine-header">
        <div className="masthead">
          <div className="title">PORTFOLIO MAGAZINE</div>
          <a className="case-author" href="#top">Vaibhav Singh</a>
        </div>
        <div className="sub-row">
          <a className="back" href="#work">← Selected work</a>
          <span className="scroll-cue">Scroll to explore</span>
        </div>
        <div className="case-summary">
          <p className="case-kicker">CredFlow · Mobile · Shipped</p>
          <h1>Credit Line for Businesses</h1>
          <p className="lede">How much can I draw today? What do I owe next? I designed the mobile dashboard around those two questions for small business owners.</p>
        </div>
        <figure className="hero-banner credit-hero-banner">
          <img
            src={heroBanner}
            alt="Credit Line for Businesses case study cover"
          />
        </figure>
      </header>

      <div className="layout">
        <aside className="side-menu" aria-label="Case study navigation">
          <div className="menu-label">Navigation</div>
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <button
                  type="button"
                  className={activeId === section.id ? 'active' : undefined}
                  onClick={() => scrollToSection(section.id)}
                >
                  {section.label}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <article>
          <section className="case-opening" id="overview">
            <div className="note">
              <div className="note-title">My role</div>
              <div className="note-body">
                I extended CredFlow’s existing design system across onboarding, underwriting
                and repayment. I worked on these mobile journeys in 2024.
              </div>
            </div>
          </section>

          <section id="challenge">
            <h2>Approval and available credit mean different things</h2>
            <p>
              A business owner can see a proposed limit while documents are still under review.
              Showing that figure like an available balance could suggest they can borrow immediately.
              I used the same space to answer a different question at each stage.
            </p>
            <ul className="copy-list">
              <li><strong>During verification</strong> — show where the application stands and what happens next.</li>
              <li><strong>Once active</strong> — distinguish the amount available to draw from the total limit.</li>
              <li><strong>When a payment is late</strong> — separate overdue instalments from upcoming ones.</li>
            </ul>
          </section>

          <section id="mobile-journey">
            <h2>From application to active credit</h2>
            <p>
              The application tracker gives way to a balance and a repayment schedule.
              Withdraw and Pay stay in reach at the bottom of the screen as the owner scrolls
              through instalments.
            </p>
            <ImageGrid items={mobileScreens} />
          </section>

          <section id="trust-risk">
            <h2>When a payment is overdue</h2>
            <p>
              An overdue count on the dashboard flags what needs attention. Loan details and
              payment history sit one level deeper, so the owner can check the record without
              scanning a full statement first.
            </p>
            <ImageGrid items={supportingScreens} />
            <details>
              <summary>View regulatory due dates</summary>
              <ImageGrid items={['Upcoming Regulatory  Due Dates.svg', 'Upcoming Regulatory  Due Dates - scroll state.svg']} />
            </details>
          </section>

          <section id="csat-feedback">
            <h2>CSAT &amp; feedback</h2>
            <p>
              A rating-driven feedback layer that branches by score — high scores move fast, low
              scores get a clear path to explain what went wrong.
            </p>
            {csatFlows.map(({ stars, steps }) => (
              <details key={stars}>
                <summary>{stars}-star feedback · {steps.length} screens</summary>
                <div className="image-grid image-grid--three credit-phone-grid">
                  {steps.map((step, index) => (
                    <figure className="raw-shot credit-phone-shot" key={step}>
                      <img
                        src={`/optimized/csat-${stars}-home${step ? '-' + step : ''}.webp`}
                        alt={`${stars}-star feedback, step ${index + 1} of ${steps.length}`}
                        loading="lazy"
                      />
                    </figure>
                  ))}
                </div>
              </details>
            ))}
          </section>

          <nav className="pager">
            <a href="#/work/payout-module">
              <div className="label">Previous case</div>
              ← Wallets &amp; Bulk Payouts
            </a>
            <a href="#/work/los" className="next">
              <div className="label">Next case</div>
              Loan Origination System →
            </a>
          </nav>
        </article>
      </div>

      <Footer />
    </div>
  );
}
