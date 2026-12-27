import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import rainbowLogo from './assets/rainbow-logo.png';
import { COMPANY } from './company.js';
import SiteFooter from './SiteFooter.jsx';
import './index.css';
import './App.css';
import './quote.css';

export default function QuotePage() {
  return (
    <div className="site quote-page" id="top">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="/" aria-label={`${COMPANY.name} home`}>
          <img className="brand-logo" src={rainbowLogo} alt="Rainbow Software" />
        </a>
        <div className="nav-links">
          <a className="nav-button" href="/">Back to home</a>
        </div>
      </nav>
      <main className="quote-page-main" id="main-content">
        <div className="quote-page-layout">
          <div className="quote-page-copy">
            <span className="section-kicker">Get in touch</span>
            <h1>Contact Rainbow</h1>
            <p>Have a question or planning a technology project? Reach our team directly and we’ll help you find a practical next step.</p>
            <ul>
              <li><span>✓</span> Software and hardware expertise</li>
              <li><span>✓</span> Clear, practical guidance</li>
              <li><span>✓</span> One point of contact</li>
            </ul>
            <a className="quote-email-link" href={`mailto:${COMPANY.email}`}>
              Email {COMPANY.email} <span aria-hidden="true">→</span>
            </a>
            {COMPANY.phone && !COMPANY.phone.startsWith('[') && (
              <a className="quote-phone-link" href={`tel:${COMPANY.phone}`}>Call {COMPANY.phone}</a>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QuotePage />
  </StrictMode>,
);
