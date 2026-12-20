import ScreenPreview from '../components/ScreenPreview';
import { useEffect, useState } from 'react';
import './CryptoExchangeCase.css';
import Footer from '../components/Footer';

const sections = [
  { id: 'background', label: 'The decision' },
  { id: 'initial-screens', label: 'Initial screens' },
  { id: 'customers', label: 'Customers' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'bulk-payouts', label: 'Bulk payouts' },
  { id: 'conclusion', label: 'Outcome' },
];

const initialScreens = [
  'screencapture-payouts-hatio-tech-dashboard-2021-09-16-14_10_04 2.svg',
  'screencapture-payouts-hatio-tech-dashboard-2021-11-09-15_29_49.svg',
  'screencapture-payouts-hatio-tech-payout-links-2021-11-10-10_08_21.svg',
  'screencapture-payouts-hatio-tech-payout-links-2021-11-10-10_11_45.svg',
  'screencapture-payouts-hatio-tech-payouts-2021-11-10-10_11_57.svg',
  'screencapture-payouts-hatio-tech-payouts-bulk-2021-11-10-10_11_33.svg',
];

const dashboardWireframes = [
  'Dashboard 64.svg',
  'Dashboard 65.svg',
  'Dashboard 66.svg',
  'Sub-Wallet Details Page.svg',
  'Wallet settings 2.svg',
  'Suspend action.svg',
];

const dashboardFinal = [
  'Wallet-dashboard.svg',
  'Wallet-dashboard-1.svg',
  'Wallet-dashboard-3.svg',
  'Wallet-dashboard-4.svg',
  'Wallet-dashboard-5.svg',
  'Wallet-dashboard-6.svg',
  'Sub Wallet-create.svg',
  'Wallet-dashboard-2.svg',
];

const bulkInitial = [
  'screencapture-payouts-hatio-xyz-payouts-bulk-2021-12-24-11_43_30.svg',
  'screencapture-payouts-hatio-xyz-payouts-bulk-2021-12-24-11_43_42.svg',
  'screencapture-payouts-hatio-xyz-payouts-bulk-2021-12-24-11_44_24.svg',
  'screencapture-payouts-hatio-xyz-payouts-bulk-2021-12-24-11_45_00.svg',
];

const bulkFinal = [
  'Payout detail popup.svg',
  'Payout detail popup-1.svg',
];

const screenSizes = {
  'screencapture-payouts-hatio-tech-dashboard-2021-09-16-14_10_04 2.svg': { width: 409, height: 204 },
  'screencapture-payouts-hatio-tech-dashboard-2021-11-09-15_29_49.svg': { width: 409, height: 204 },
  'screencapture-payouts-hatio-tech-payout-links-2021-11-10-10_08_21.svg': { width: 409, height: 204 },
  'screencapture-payouts-hatio-tech-payout-links-2021-11-10-10_11_45.svg': { width: 409, height: 204 },
  'screencapture-payouts-hatio-tech-payouts-2021-11-10-10_11_57.svg': { width: 409, height: 204 },
  'screencapture-payouts-hatio-tech-payouts-bulk-2021-11-10-10_11_33.svg': { width: 409, height: 204 },
  'Dashboard 64.svg': { width: 401, height: 247 },
  'Dashboard 65.svg': { width: 405, height: 247 },
  'Dashboard 66.svg': { width: 405, height: 247 },
  'Sub-Wallet Details Page.svg': { width: 409, height: 247 },
  'Wallet settings 2.svg': { width: 409, height: 247 },
  'Suspend action.svg': { width: 401, height: 247 },
  'Wallet-dashboard.svg': { width: 842, height: 527 },
  'Wallet-dashboard-1.svg': { width: 842, height: 527 },
  'Wallet-dashboard-2.svg': { width: 842, height: 1344 },
  'Wallet-dashboard-3.svg': { width: 842, height: 492 },
  'Wallet-dashboard-4.svg': { width: 842, height: 517 },
  'Wallet-dashboard-5.svg': { width: 842, height: 517 },
  'Wallet-dashboard-6.svg': { width: 842, height: 517 },
  'Sub Wallet-create.svg': { width: 842, height: 916 },
  'screencapture-payouts-hatio-xyz-payouts-bulk-2021-12-24-11_43_30.svg': { width: 409, height: 247 },
  'screencapture-payouts-hatio-xyz-payouts-bulk-2021-12-24-11_43_42.svg': { width: 409, height: 247 },
  'screencapture-payouts-hatio-xyz-payouts-bulk-2021-12-24-11_44_24.svg': { width: 409, height: 273 },
  'screencapture-payouts-hatio-xyz-payouts-bulk-2021-12-24-11_45_00.svg': { width: 409, height: 273 },
  'Payout detail popup.svg': { width: 842, height: 509 },
  'Payout detail popup-1.svg': { width: 842, height: 509 },
};

function asset(name) {
  return `/bulk%20payout/${encodeURIComponent(name)}`;
}

function Shot({ src, alt, className = '' }) {
  const description = src.startsWith('screencapture') ? 'Original payout screen' : src.replace(/\.svg$/, '').replaceAll('-', ' ');
  return (
    <ScreenPreview src={asset(src)} alt={alt || description} {...screenSizes[src]} className={className} />
  );
}

function PairGrid({ items }) {
  const rows = [];
  for (let i = 0; i < items.length; i += 2) {
    rows.push(items.slice(i, i + 2));
  }

  return (
    <div className="pair-grid">
      {rows.map((row) => {
        const rowRatio = Math.max(
          ...row.map((src) => {
            const size = screenSizes[src] || { width: 842, height: 527 };
            return size.width / size.height;
          })
        );
        return (
          <div
            key={row[0]}
            className={`pair-row${row.length === 1 ? ' pair-row--single' : ''}`}
            style={{ '--row-ratio': `${rowRatio} / 1` }}
          >
            {row.map((src) => (
              <Shot key={src} src={src} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

function ImageStack({ items }) {
  return (
    <div className="full-shot-stack">
      {items.map((src) => (
        <Shot key={src} src={src} />
      ))}
    </div>
  );
}

export default function PayoutModuleCase() {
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
    <div className="coinome-page payout-page">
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
          <p className="case-kicker">Hatio Tech · Web · Shipped</p>
          <h1>Wallets &amp; Bulk Payouts</h1>
          <p className="lede">I redesigned how finance teams review a batch of payments before sending money. Hatio onboarded <strong>three new clients in the two weeks after the redesign</strong>.</p>
        </div>
        <img className="hero-banner" src={asset('image 3.svg')} alt="Hatio payout case study cover" />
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
          <section className="case-opening">
            <div className="note">
              <div className="note-title">My role</div>
              <div className="note-body">
                I took the wallet and payout flows from research through wireframes, prototypes
                and final UI. I worked with engineers and stakeholders on what finance teams
                needed to see beyond the existing API and dashboard template.
              </div>
            </div>
          </section>

          <section id="background">
            <h2>Where should the flow slow down?</h2>
            <p>
              The original stepper interrupted routine work. But uploading a file and authorising
              its payments are different decisions. A faster upload alone wouldn’t help someone
              spot a mistake before money moved.
            </p>
            <p>
              I kept a preview between upload and processing, then a separate confirmation
              for the payout itself. Once the batch was submitted, the question changed from
              “Is this the right file?” to “Which payments went through?”
            </p>
            <ImageStack items={bulkFinal} />
          </section>

          <section id="initial-screens">
            <h2>Initial screens</h2>
            <p>
              These early screens show the starting point of the product: functional, but visually
              generic and difficult to use at scale. The dashboard patterns needed clearer
              hierarchy, better navigation, and flows that supported real payout operations.
            </p>
            <details><summary>See the six original screens</summary><PairGrid items={initialScreens} /></details>
          </section>

          <section id="customers">
            <h2>The target customers</h2>
            <p>
              Through initial research and technical sessions with stakeholders, I found that the
              target customers for payouts and bulk payouts could be broken into two broad groups.
            </p>
            <ul className="copy-list">
              <li><strong>Businesses with frequent payouts:</strong> e-commerce marketplaces, gig economy platforms, subscription services, and financial institutions that need to pay customers for completed transactions.</li>
              <li><strong>Businesses with large teams or distributors:</strong> remote companies, manufacturers, and distributors that need to process salaries, commissions, reimbursements, or distributor payments at scale.</li>
            </ul>
          </section>

          <section id="dashboard">
            <h2>Dashboard</h2>
            <h3>Dashboard - Wireframes</h3>
            <p>
              I explored dashboard and wallet-detail wireframes to improve the structure of master
              wallets, wallet details, recent transactions, virtual accounts, sub-wallets, and
              transaction history.
            </p>
            <details><summary>Explore the dashboard wireframes</summary><PairGrid items={dashboardWireframes} /></details>

            <h3>Dashboard - Final screens</h3>
            <p>
              After multiple iterations and stakeholder reviews, these were the final dashboard
              screens deployed on Hatio.in.
            </p>
            <ImageStack items={dashboardFinal.slice(0, 2)} />
            <details>
              <summary>Explore the remaining wallet screens</summary>
              <ImageStack items={dashboardFinal.slice(2)} />
            </details>
          </section>

          <section id="bulk-payouts">
            <h2>Bulk payouts</h2>
            <h3>Bulk payouts - Initial screens</h3>
            <p>
              Initial bulk payout screens were chaotic and used steppers that interrupted the user
              flow. The experience made it harder for users to create and execute bulk payouts
              smoothly.
            </p>
            <details><summary>See the original payout steps</summary><PairGrid items={bulkInitial} /></details>

            <h3>From upload to review</h3>
            <p>
              The final flow moves from file upload to preview, processing, confirmation and
              payment status. Keeping the review inside the dashboard gives the operator a
              place to return to after submitting the batch.
            </p>
          </section>

          <section id="conclusion">
            <h2>What happened after launch</h2>
            <p>
              The dashboard shipped on Hatio.in. We onboarded three clients in the next two weeks.
              That tells us about adoption. To assess the change to the flow itself, I’d look at
              how often teams correct a file before confirming and how many complete their first
              batch without help.
            </p>
          </section>

          <nav className="pager">
            <a href="#work">← Selected work</a>
            <a href="#/work/credit-line" className="next">
              <div className="label">Next case</div>
              Credit Line for Businesses →
            </a>
          </nav>
        </article>
      </div>

      <Footer />
    </div>
  );
}
