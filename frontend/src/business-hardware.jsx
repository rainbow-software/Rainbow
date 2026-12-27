import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import rainbowLogo from './assets/rainbow-logo.png';
import SiteFooter from './SiteFooter.jsx';
import './index.css';
import './App.css';
import './service-page.css';

const HARDWARE_SERVICES = [
  ['Computers and laptops', 'New systems chosen for your work and budget.'],
  ['Servers and networking', 'Setup of servers, routers, Wi-Fi and cabling.'],
  ['CCTV and security', 'Camera supply, installation and maintenance.'],
  ['Printers and accessories', 'Printers, UPS units, storage and peripherals.'],
  ['Repair and service', 'Fault checking, repairs and upgrades.'],
  ['Annual Maintenance Contract (AMC)', 'Scheduled servicing and priority support.'],
];

export default function BusinessHardwarePage() {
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
            <span className="section-kicker">Hardware</span>
            <h1>Hardware Products and Services</h1>
            <p>We supply, install and service the equipment your business runs on.</p>
            <a className="button button-primary" href="/quote.html">
              Request a quote <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="service-page-hero-summary" aria-label="Hardware service summary">
            <strong>Complete IT setup</strong>
            <span>Supply · Install · Maintain</span>
          </div>
        </section>

        <section className="section service-page-services" aria-labelledby="hardware-services-title">
          <div className="service-page-section-heading">
            <span className="section-kicker">What we provide</span>
            <h2 id="hardware-services-title">Hardware for your business</h2>
          </div>
          <ul className="service-page-service-grid">
            {HARDWARE_SERVICES.map(([title, description]) => (
              <li className="service-page-service-card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="service-page-cta">
          <div>
            <span className="section-kicker">Planning an upgrade?</span>
            <h2>Get dependable hardware for the way you work.</h2>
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
    <BusinessHardwarePage />
  </StrictMode>,
);
