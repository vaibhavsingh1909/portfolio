import { useEffect, useRef, useState } from 'react';
import './CryptoExchangeCase.css';
import Footer from '../components/Footer';

const sections = [
  { id: 'background', label: 'Background' },
  { id: 'process', label: 'Process' },
  { id: 'onboarding', label: 'Onboarding' },
  { id: 'social-login', label: 'Social login?' },
  { id: 'bank-account', label: 'Bank account' },
  { id: 'settings', label: 'Settings' },
  { id: 'coin-details', label: 'Coin details' },
  { id: 'conclusion', label: 'Conclusion' },
];

// Onboarding — web flow screens (Coinome create-account, OTP, etc.)
const onboardingWeb = [
  'Frame 427320958.svg',
  'Frame 427320959.svg',
  'Frame 427320960.svg',
  'Frame 427320961.svg',
];

// Onboarding — mobile flow screens (welcome, email, OTP, mobile OTP)
const onboardingMobile = [
  'Android Large - 443.svg',
  'Android Large - 454.svg',
  'Android Large - 455.svg',
  'Android Large - 456.svg',
  'Android Large - 457.svg',
  'Android Large - 458.svg',
];

// Add bank account — mobile flow (entry → confirm → verified)
const bankMobile = [
  'Enter bank details.svg',
  'Enter bank details-1.svg',
  'Enter bank details-2.svg',
  'Confirm bank details.svg',
  'Confirm bank details-1.svg',
  'Bank account verified.svg',
];

// Add bank account — web flow (842×474 panel screens)
const bankWeb = [
  'Bank Details_Empty Field.svg',
  'Bank Details_Empty Field-1.svg',
  'Bank Details_Empty Field-2.svg',
  'Bank Details_Empty Field-3.svg',
  'Bank Details_Filled.svg',
  'Bank Details_Filled-1.svg',
];

// Settings-adjacent support surfaces exported with the PDF.
const settingsScreens = [
  'Invoives.svg',
  'feedback.svg',
];

// Coin details / alerts surfaces from the PDF
const coinDetailScreens = [
  'All alert expanded list.svg',
  'All alert expanded list-1.svg',
  'All alert expanded list-2.svg',
  'All alert expanded list-3.svg',
];

function asset(name) {
  return `/Crypto%20exchange/${encodeURIComponent(name)}`;
}

function Shot({ src, alt, className = '' }) {
  return (
    <figure className={`raw-shot ${className}`}>
      <img src={asset(src)} alt={alt || src.replace(/\.[^.]+$/, '')} loading="lazy" />
    </figure>
  );
}

function ImageGrid({ items, columns = 'three' }) {
  return (
    <div className={`image-grid image-grid--${columns}`}>
      {items.map((src) => (
        <Shot key={src} src={src} />
      ))}
    </div>
  );
}

export default function CryptoExchangeCase() {
  const pageRef = useRef(null);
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
    <div className="coinome-page" ref={pageRef}>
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
          <p className="case-kicker">Hatio Tech · Mobile + Web · Design handoff</p>
          <h1>Coinome Crypto Exchange</h1>
          <p className="lede">Social login looked like a shortcut, but customers would still need to verify their email and phone. I designed the signup and bank verification flows for mobile and web.</p>
        </div>
        <img className="hero-banner" src={asset('image 3.svg')} alt="Coinome case study cover" />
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
              <div className="note-title">Confidentiality</div>
              <div className="note-body">
                This document and its contents are considered confidential (NDA). Please do not
                share this file or use any of its assets without permission.
              </div>
            </div>
          </section>

          <section id="background">
            <h2>Designing verification across two platforms</h2>
            <p>
              I was one of six designers on Coinome. I worked on onboarding, linking a bank
              account and managing price alerts. I mapped the flows with product managers,
              built prototypes for testing and reviewed implementation constraints with engineers.
            </p>
          </section>

          <section id="process">
            <h2>Research and prototyping</h2>
            <p>
              We interviewed users and compared other exchanges before prototyping the
              signup flow. A key question was whether a social sign-in button could
              actually remove a step.
            </p>
            <details>
              <summary>View the design process</summary>
              <Shot src="image 1498.svg" alt="Design process diagram" className="raw-shot--wide" />
            </details>
          </section>

          <section id="onboarding">
            <h2>Onboarding</h2>
            <h3>Onboarding — Web</h3>
            <ImageGrid items={onboardingWeb} columns="one" />

            <h3>Onboarding — Mobile</h3>
            <ImageGrid items={onboardingMobile} columns="two" />
          </section>

          <section id="social-login">
            <h2>Why not social login?</h2>
            <Shot
              src="image 1499.svg"
              alt="Social login illustration"
              className="raw-shot--narrow"
            />
            <p>
              Coinome required a verified phone number and email address, followed by KYC
              before anyone could trade. Social sign-in would still leave both checks in place.
              We chose direct signup so the first step users saw was one they needed to complete.
            </p>
          </section>

          <section id="bank-account">
            <h2>Bank account</h2>
            <p>
              Adding a bank account enables users to deposit and withdraw money into their Coinome
              account. The flow asks users to keep their bank account number and IFSC code ready,
              then guides them through entry, confirmation, and verification.
            </p>
            <h3>Add bank — Web</h3>
            <ImageGrid items={bankWeb} columns="one" />

            <h3>Add bank — Mobile</h3>
            <ImageGrid items={bankMobile} columns="two" />
          </section>

          <section id="settings">
            <h2>Settings</h2>
            <p>
              Settings and supporting account surfaces covered secondary product tasks such as
              invoices and feedback.
            </p>
            <ImageGrid items={settingsScreens} columns="two" />
          </section>

          <section id="coin-details">
            <h2>Coin details</h2>
            <p>
              Coin detail screens included alert creation and alert management states. Users could
              set rise/drop alerts for coins and manage them from a unified list with expanded,
              selected, and delete states.
            </p>
            <ImageGrid items={coinDetailScreens} columns="two" />
          </section>

          <section id="conclusion">
            <h2>Conclusion</h2>
            <p>
              The project reached final design handoff before I moved on from the role, so I do
              not have post-launch metrics to claim. What I can speak to is the design outcome:
              a clearer onboarding system for a regulated crypto product, covering web, mobile,
              bank-account setup, KYC-adjacent flows, and alert management.
            </p>
            <p>
              If I were taking the product forward, I would measure signup completion, OTP drop-off,
              KYC start-to-submit rate, bank-account verification success, and support tickets
              around onboarding confusion. Those signals would show whether the flow was not only
              visually complete, but operationally working for users.
            </p>
          </section>

          <nav className="pager">
            <a href="#/work/los">
              <div className="label">Previous case</div>
              ← Loan Origination System
            </a>
            <a href="#work" className="next">Selected work →</a>
          </nav>
        </article>
      </div>

      <Footer />
    </div>
  );
}
