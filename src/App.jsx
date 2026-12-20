import { useEffect, useLayoutEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';
import WorkSection from './components/WorkSection';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CryptoExchangeCase from './pages/CryptoExchangeCase';
import PayoutModuleCase from './pages/PayoutModuleCase';
import LosCase from './pages/LosCase';
import CreditLineCase from './pages/CreditLineCase';
import DownloadCase from './pages/DownloadCase';
import MigrationCase from './pages/MigrationCase';
import { CaseLockScreen } from './components/CaseLock';
import { isCaseUnlocked } from './caseAccess';

function getRoute() {
  return window.location.hash || '#/';
}

function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main className="wrap" id="main">
        <Hero />
        <WorkSection />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer home />
    </>
  );
}

// Locked case studies are password-protected: direct visits to their URLs get
// the lock screen until the session is unlocked (see components/CaseLock.jsx).
function Gated({ children }) {
  const [unlocked, setUnlocked] = useState(isCaseUnlocked());
  if (!unlocked) {
    return <CaseLockScreen onUnlock={() => setUnlocked(true)} />;
  }
  return children;
}

const homeTitle = document.title;

export default function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onHash = () => setRoute(getRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Section targets may not exist until React mounts Home after leaving a case.
  useLayoutEffect(() => {
    const heading = document.querySelector('.coinome-page h1, .case-lock-page h3');
    document.title = heading ? `${heading.textContent} — Vaibhav Singh` : homeTitle;
    if (route.startsWith('#/')) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      document.getElementById(route.slice(1))?.scrollIntoView();
    }
  }, [route]);

  if (route === '#/work/data-migration') {
    return <Gated><MigrationCase /></Gated>;
  }
  if (route === '#/work/enterprise-downloads') {
    return <Gated><DownloadCase /></Gated>;
  }
  if (route === '#/work/crypto-exchange') {
    return <CryptoExchangeCase />;
  }
  if (route === '#/work/payout-module') {
    return <PayoutModuleCase />;
  }
  if (route === '#/work/los') {
    return <LosCase />;
  }
  if (route === '#/work/credit-line') {
    return <CreditLineCase />;
  }
  return <Home />;
}
