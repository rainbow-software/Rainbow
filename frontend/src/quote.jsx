import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import rainbowLogo from './assets/rainbow-logo.png';
import ContactForm from './ContactForm.jsx';
import { COMPANY } from './company.js';
import './index.css';
import './App.css';
import './quote.css';

export default function QuotePage() {
  return (
    <div className="site quote-page">
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="/" aria-label={`${COMPANY.name} home`}>
          <img className="brand-logo" src={rainbowLogo} alt="Rainbow Software" />
        </a>
        <div className="nav-links">
          <a className="nav-button" href="/">Back to home</a>
        </div>
      </nav>
      <main className="quote-page-main">
        <div className="quote-page-heading">
          <span className="section-kicker">Start a project</span>
          <h1>Get a quote</h1>
          <p>Tell us what you need, and we will suggest the right solution.</p>
        </div>
        <ContactForm className="contact-form quote-form" />
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QuotePage />
  </StrictMode>,
);
