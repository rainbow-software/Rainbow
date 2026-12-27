import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import rainbowLogo from './assets/rainbow-logo.png';
import SiteFooter from './SiteFooter.jsx';
import './index.css';
import './App.css';
import './service-page.css';

const SOFTWARE_SERVICES = [
  ['Website design and development', 'Mobile-friendly websites that help customers find and contact you.'],
  ['Mobile apps', 'Android and iOS apps for your customers or staff.'],
  ['Billing and inventory software', 'Track sales, stock and payments in one place.'],
  ['Custom business software', 'Tools designed for your own process.'],
  ['Cloud and maintenance', 'Hosting, backups, updates and fixes.'],
];

const WORKFLOW = [
  'Understand your need',
  'Plan and quote',
  'Design and build',
  'Test',
  'Deliver and support',
];

export default function BusinessSoftwarePage() {
  return (
    <div className="site service-detail-page" id="top">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="Rainbow home">
          <img className="brand-logo" src={rainbowLogo} alt="Rainbow Software" />
        </a>
        <div className="nav-links">
          <a href="/#services">Services</a>
          <a href="/#about">About us</a>
          <a className="nav-button" href="/quote.html">Get a quote</a>
        </div>
      </nav>

      <main id="main-content">
        <section className="service-page-hero">
          <div className="service-page-hero-copy">
            <span className="section-kicker">Software solutions</span>
            <h1>Business software</h1>
            <p>We build software that saves time and reduces manual work.</p>
            <a className="button button-primary" href="/quote.html">
              Request a proposal <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="service-page-hero-summary" aria-label="Software service summary">
            <strong>Built for your workflow</strong>
            <span>Web · Mobile · Business systems</span>
          </div>
        </section>

        <section className="section service-page-services" aria-labelledby="software-services-title">
          <div className="service-page-section-heading">
            <span className="section-kicker">What we build</span>
            <h2 id="software-services-title">Software for the way you work</h2>
          </div>
          <ul className="service-page-service-grid">
            {SOFTWARE_SERVICES.map(([title, description]) => (
              <li className="service-page-service-card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="service-page-work" aria-labelledby="business-software-work-title">
          <div className="section service-page-work-inner">
            <span className="section-kicker">Our process</span>
            <h2 id="business-software-work-title">How we work</h2>
            <ol className="service-page-workflow">
              {WORKFLOW.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </div>
        </section>

        <section className="service-page-cta">
          <div>
            <span className="section-kicker">Have a project in mind?</span>
            <h2>Turn your process into practical software.</h2>
          </div>
          <a className="button button-primary" href="/quote.html">
            Start a conversation <span aria-hidden="true">→</span>
          </a>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BusinessSoftwarePage />
  </StrictMode>,
);
