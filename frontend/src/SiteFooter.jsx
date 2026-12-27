import rainbowSymbol from './assets/rainbow-symbol.png';
import { COMPANY } from './company.js';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <a className="brand footer-brand" href="/" aria-label={`${COMPANY.name} home`}>
            <img className="footer-symbol" src={rainbowSymbol} alt="" />
            <span>{COMPANY.name}</span>
          </a>
          <p>Better technology, made easier.</p>
        </div>
        <div className="contact-block">
          <span className="footer-label">Contact</span>
          <address>
            {COMPANY.address && (
              <p><span className="footer-contact-icon" aria-hidden="true">⌖</span><span>{COMPANY.address}</span></p>
            )}
            {COMPANY.phone && !COMPANY.phone.startsWith('[') && (
              <a href={`tel:${COMPANY.phone}`}><span className="footer-contact-icon" aria-hidden="true">☎</span><span>{COMPANY.phone}</span></a>
            )}
            <a href={`mailto:${COMPANY.email}`}><span className="footer-contact-icon" aria-hidden="true">@</span><span>{COMPANY.email}</span></a>
            {COMPANY.hours && (
              <p><span className="footer-contact-icon" aria-hidden="true">◷</span><span>{COMPANY.hours}</span></p>
            )}
          </address>
        </div>
        <span className="footer-copyright">© {new Date().getFullYear()} {COMPANY.name}</span>
        <a className="footer-back-to-top" href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
