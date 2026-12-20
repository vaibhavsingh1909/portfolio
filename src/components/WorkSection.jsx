import { useState } from 'react';
import { ArrowRight, Folders, List, Lock } from 'lucide-react';
import { CaseLockDialog } from './CaseLock';
import { isCaseUnlocked } from '../caseAccess';

const projects = [
  {
    title: 'Data & Asset Migration',
    company: 'Perforce Software',
    year: '2026',
    platforms: ['Web'],
    stage: 'Prototype · NDA',
    domain: 'Enterprise SaaS',
    desc: 'I led the design of a migration tool for teams moving years of compliance jobs to a new platform. I used Claude to audit the old flows and build a prototype people could try in a browser.',
    cardColor: '#ddd5e3',
    inkColor: '#251b35',
    media: '/Migration%20app/image%20(34)%201.svg',
    mediaFit: 'framed',
    caseStudy: '#/work/data-migration',
    locked: true,
  },
  {
    title: 'Enterprise Downloads',
    company: 'Enterprise SaaS',
    year: '2026',
    platforms: ['Web'],
    stage: 'Design handoff · NDA',
    domain: 'Developer tools',
    desc: 'In two days I designed one template for 20+ product download pages. Developers can get the latest version in one click and still find older releases.',
    cardColor: '#cfe0d8',
    inkColor: '#14332c',
    media: '/optimized/downloads.webp',
    caseStudy: '#/work/enterprise-downloads',
    locked: true,
  },
  {
    title: 'Continuous Compliance',
    company: 'Perforce Software',
    year: '2024–present',
    platforms: ['Web'],
    stage: 'Ongoing · NDA',
    domain: 'Data privacy',
    desc: 'I lead design for enterprise teams managing sensitive data.',
    cardColor: '#e6c7c2',
    inkColor: '#7a1620',
    current: [
      'Designing a visual interface for a product originally built around an API.',
      'Helping teams create, review, edit and delete compliance jobs in one place.',
      'Extending our design system with reusable, accessible patterns.',
    ],
    caseStudy: 'mailto:vaibhavsingh1909@gmail.com?subject=Continuous%20Compliance%20walkthrough',
  },
  {
    title: 'Credit Line for Businesses',
    company: 'CredFlow',
    year: '2024',
    platforms: ['Mobile'],
    stage: 'Shipped',
    domain: 'Lending',
    desc: 'How much can I borrow, and what do I owe? I designed the mobile experience for small business owners, from activating a credit line to catching an overdue payment.',
    cardColor: '#cddfe5',
    inkColor: '#102b34',
    screens: ['If not calculated', 'Loan Dashboard', 'Loan dashboard- Overdue EMI'],
    caseStudy: '#/work/credit-line',
  },
  {
    title: 'Loan Origination System',
    company: 'CredFlow',
    year: '2024',
    platforms: ['Web'],
    stage: 'Wireframes',
    domain: 'Internal tools',
    desc: 'Applications moved between chat, email and spreadsheets. I worked with Sales, Ops and Underwriting to design one shared view of who has the file and what’s holding it up.',
    cardColor: '#e8ddca',
    inkColor: '#11100e',
    media: '/optimized/loans.webp',
    tinted: true,
    caseStudy: '#/work/los',
  },
  {
    title: 'Coinome Crypto Exchange',
    company: 'Hatio Tech',
    year: '2021–23',
    platforms: ['Mobile', 'Web'],
    stage: 'Design handoff',
    domain: 'Consumer fintech',
    desc: 'Social login still left users with two verification steps. I designed signup and bank verification across mobile and web, working alongside five other designers.',
    cardColor: '#d9dfcf',
    inkColor: '#14201a',
    media: '/Crypto%20exchange/hero-banner.png',
    caseStudy: '#/work/crypto-exchange',
  },
  {
    title: 'Wallets & Bulk Payouts',
    company: 'Hatio Tech',
    year: '2021–23',
    platforms: ['Web'],
    stage: 'Shipped',
    domain: 'Payments',
    desc: 'I redesigned the wallet dashboard and gave finance teams a way to preview a batch before sending money. Hatio onboarded three new clients in the two weeks after the redesign.',
    cardColor: '#d6bea4',
    inkColor: '#17120d',
    media: '/bulk%20payout/image%203.svg',
    mediaFit: 'contain',
    caseStudy: '#/work/payout-module',
  },
];

const filters = ['All', 'Mobile', 'Web'];

function initialFilter() {
  const platform = new URLSearchParams(window.location.search).get('platform');
  return filters.find((name) => name.toLowerCase() === platform) || 'All';
}

function ProjectAction({ project, onLockedClick, children }) {
  const { locked, current, title, caseStudy } = project;
  const needsPassword = locked && !isCaseUnlocked();
  const label = current ? 'Request walkthrough' : needsPassword ? 'Unlock case' : 'Read case study';
  return (
    <a
      href={caseStudy}
      className={children ? 'work-thumbnail' : 'work-cta-link'}
      aria-label={`${label} — ${title}`}
      aria-haspopup={needsPassword ? 'dialog' : undefined}
      tabIndex={children ? -1 : undefined}
      onClick={(event) => {
        if (needsPassword && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
          event.preventDefault();
          onLockedClick(caseStudy);
        }
      }}
    >
      {children || (
        <>
          {needsPassword && <Lock size={14} aria-hidden="true" />}
          <span>{label}</span>
          <ArrowRight className="work-cta-icon" size={16} strokeWidth={1.75} aria-hidden="true" />
        </>
      )}
    </a>
  );
}

function ProjectVisual({ project, onLockedClick }) {
  const { current, desc, media, mediaFit, tinted, screens } = project;
  if (current) {
    return (
      <div className="work-visual work-visual-placeholder">
        <div className="work-now">
          <span className="work-now-dot" aria-hidden="true" />
          <span className="work-now-label">Currently working here</span>
        </div>
        <p className="work-now-brief">{desc}</p>
        <ul className="work-now-list">
          {current.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    );
  }

  const classes = ['work-visual', mediaFit && `work-visual--${mediaFit}`, tinted && 'work-visual--tinted'];
  return (
    <ProjectAction project={project} onLockedClick={onLockedClick}>
      <div className={classes.filter(Boolean).join(' ')}>
        {screens ? (
          <div className="work-phones">
            {screens.map((name) => (
              <img
                key={name}
                src={`/Credit%20line%20for%20businesses/approval%20loan%20status%20-%20mobile/${encodeURIComponent(name)}.svg`}
                alt=""
                loading="lazy"
              />
            ))}
          </div>
        ) : <img src={media} alt="" loading="lazy" />}
      </div>
    </ProjectAction>
  );
}

export default function WorkSection() {
  const [lockTarget, setLockTarget] = useState(null);
  const [filter, setFilter] = useState(initialFilter);
  const [compact, setCompact] = useState(() => new URLSearchParams(window.location.search).get('view') === 'list');
  const visible = projects.filter((p) => filter === 'All' || p.platforms.includes(filter));

  function updateView(name, list) {
    setFilter(name);
    setCompact(list);
    const url = new URL(window.location.href);
    if (name === 'All') url.searchParams.delete('platform');
    else url.searchParams.set('platform', name.toLowerCase());
    if (list) url.searchParams.set('view', 'list');
    else url.searchParams.delete('view');
    url.hash = 'work';
    window.history.replaceState(window.history.state, '', url);
  }

  return (
    <section id="work" className="work-section" aria-labelledby="work-title">
      <div className="work-header">
        <h2 className="section-label" id="work-title">Selected work</h2>
        <div className="work-toolbar">
          <div className="work-filters" role="group" aria-label="Filter work by platform">
            {filters.map((name) => (
              <button key={name} aria-pressed={filter === name} onClick={() => updateView(name, compact)}>
                {name}
              </button>
            ))}
          </div>
          <span className="work-count" role="status">{visible.length} projects</span>
          <button className="work-view" onClick={() => updateView(filter, !compact)}>
            {compact ? <Folders size={18} aria-hidden="true" /> : <List size={18} aria-hidden="true" />}
            {compact ? 'Folders' : 'List view'}
          </button>
        </div>
      </div>
      <div className={compact ? 'work-index' : 'work-list'} style={{ '--card-count': visible.length }}>
        {visible.map((p, i) => (
          <article
            className={compact ? 'work-row' : 'work-item'}
            key={p.title}
            style={{ '--card-color': p.cardColor, '--card-ink': p.inkColor, '--card-index': i }}
          >
            <div className="folder-tab">
              {p.company === 'Perforce Software'
                ? <>Perforce<span className="tab-suffix"> Software</span></>
                : p.company}
            </div>
            <div className="work-card-top">
              <p className="work-meta">{p.platforms.join(' + ')} · {p.domain}</p>
              <p className="work-category">{p.stage} · {p.year}</p>
            </div>
            <div className="work-card-title-row">
              <h3 className="work-title">{p.title}</h3>
              <ProjectAction project={p} onLockedClick={setLockTarget} />
            </div>
            {!compact && (
              <>
                {!p.current && <p className="work-desc">{p.desc}</p>}
                <ProjectVisual project={p} onLockedClick={setLockTarget} />
              </>
            )}
          </article>
        ))}
      </div>

      <CaseLockDialog
        open={lockTarget !== null}
        onClose={() => setLockTarget(null)}
        onUnlock={() => {
          window.location.hash = lockTarget;
          setLockTarget(null);
        }}
      />
    </section>
  );
}
