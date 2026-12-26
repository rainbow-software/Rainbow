import heroImage from './assets/hero.png';
import rainbowLogo from './assets/rainbow-logo.png';
import rainbowSymbol from './assets/rainbow-symbol.png';
import './App.css';
import { useEffect, useState } from 'react';

const COMPANY = {
  name: 'Rainbow',
  year: '[2027]',
  city: '[chennai]',
  customers: '[software and hardware customers]',
  address: '[full address]',
  phone: '[phone number]',
  email: '[asterexplorer@gmail.com]',
  hours: '[days and times]',
};

const SERVICES = [
  {
    title: 'Software solutions',
    description: 'Digital tools shaped around the way your business works.',
    icon: 'code',
    items: ['Custom business applications', 'Websites and mobile apps', 'Billing and inventory software'],
  },
  {
    title: 'Hardware solutions',
    description: 'Reliable equipment, networks and infrastructure in one place.',
    icon: 'hardware',
    items: ['Desktops, laptops and servers', 'Networking and CCTV', 'Office IT setup'],
  },
  {
    title: 'Support & maintenance',
    description: 'Friendly, responsive support that keeps everything running.',
    icon: 'support',
    items: ['Repairs and upgrades', 'Troubleshooting', 'Annual maintenance contracts'],
  },
];

const REASONS = [
  ['One trusted partner', 'Software and hardware managed by a single, accountable team.', 'partner'],
  ['Built around you', 'Practical solutions designed for your needs and your budget.', 'target'],
  ['Support that stays', 'Help after installation, with long-term maintenance included.', 'shield'],
];

const STATS = [
  ['2027', 'Founded'],
  ['100%', 'Customer focused'],
  ['One', 'Team for all technology'],
];

const PROJECTS = [
  ['Business software', 'Custom application', 'Software'],
  ['Office technology', 'Network & device setup', 'Hardware'],
  ['Managed IT support', 'Maintenance & support', 'Support'],
];

const TESTIMONIALS = [
  ['A reliable technology partner', 'Rainbow made our upgrade simple, clear and completely hassle-free.', 'Business customer'],
  ['Professional from start to finish', 'The team understood our needs and delivered a practical solution for our office.', 'School & office client'],
];

const FAQS = [
  ['Do you provide both software and hardware?', 'Yes. We can plan, supply, install and support software and hardware as one complete solution.'],
  ['Can you support an existing system?', 'Yes. We assess your current setup and recommend repairs, upgrades or maintenance where appropriate.'],
  ['How do I request a quote?', 'Use the contact form below or email us. We will confirm your requirements and prepare a suitable proposal.'],
];

const PROCESS = [
  ['01', 'Tell us what you need', 'Share your goals, existing setup or current problem.'],
  ['02', 'Review the right solution', 'We explain practical options, scope and pricing clearly.'],
  ['03', 'Plan, install and support', 'Your solution is delivered and supported after handover.'],
];

const DETAIL_DATA = {
  software: {
    eyebrow: 'Software solutions',
    title: 'Digital tools built around your business',
    description: 'We plan, design and deliver practical applications that reduce manual work and keep your team connected.',
    points: ['Requirements and workflow discovery', 'Custom web and mobile applications', 'Billing, inventory and reporting tools', 'Training and ongoing improvements'],
  },
  hardware: {
    eyebrow: 'Hardware solutions',
    title: 'Reliable technology for everyday work',
    description: 'From individual devices to complete office networks, we recommend and install technology that fits your needs.',
    points: ['Device and server selection', 'Network and CCTV installation', 'Office IT setup and configuration', 'Repairs, upgrades and replacements'],
  },
  support: {
    eyebrow: 'Support & maintenance',
    title: 'Support that keeps you running',
    description: 'Get responsive help after installation, with clear maintenance plans for your software and hardware.',
    points: ['Troubleshooting and remote assistance', 'Preventive maintenance checks', 'Annual maintenance agreements', 'Priority support for managed clients'],
  },
  'Business software': {
    eyebrow: 'Project example',
    title: 'Custom business software',
    description: 'A focused software solution can replace disconnected spreadsheets and make key business information easier to manage.',
    points: ['Workflow analysis', 'User-friendly dashboard', 'Secure data management', 'Staff training and handover'],
  },
  'Office technology': {
    eyebrow: 'Project example',
    title: 'Connected office infrastructure',
    description: 'We bring devices, network access and security together in a dependable office setup.',
    points: ['Network planning', 'Device configuration', 'CCTV and access setup', 'Documentation and support'],
  },
  'Managed IT support': {
    eyebrow: 'Project example',
    title: 'Long-term IT maintenance',
    description: 'Ongoing monitoring and maintenance help reduce disruption and keep systems ready for daily work.',
    points: ['Regular system checks', 'Fast issue support', 'Software and hardware updates', 'Maintenance reporting'],
  },
  Essential: {
    eyebrow: 'Essential plan',
    title: 'Project support',
    description: 'A clear, practical option for a one-time installation, repair or technology upgrade.',
    points: ['Requirements review', 'Written solution proposal', 'Professional installation', 'Final handover and support guidance'],
  },
  Managed: {
    eyebrow: 'Managed plan',
    title: 'Ongoing support',
    description: 'Regular support and maintenance for businesses that need dependable technology every day.',
    points: ['Priority issue assistance', 'Scheduled maintenance', 'Software and security updates', 'Periodic system health reports'],
  },
  Custom: {
    eyebrow: 'Custom plan',
    title: 'Complete technology solution',
    description: 'A tailored package combining software, hardware and maintenance around your exact operation.',
    points: ['Dedicated consultation', 'Custom software and integrations', 'Hardware and network planning', 'Long-term support agreement'],
  },
};

function Icon({ name, size = 24 }) {
  const paths = {
    code: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="m9 9-3 3 3 3M15 9l3 3-3 3M13 7l-2 10" />
      </>
    ),
    hardware: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4M7 8h10" />
      </>
    ),
    support: (
      <>
        <path d="M4 13v-2a8 8 0 0 1 16 0v2" />
        <path d="H6a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2v-6H4M18 13h-2v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2ZM16 19c0 1.1-.9 2-2 2h-3" />
      </>
    ),
    partner: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export default function App() {
  const c = COMPANY;
  const [activeFaq, setActiveFaq] = useState(0);
  const [sent, setSent] = useState(false);
  const [detail, setDetail] = useState(null);
  const [logoClick, setLogoClick] = useState(0);
  const [projectsOpen, setProjectsOpen] = useState(false);

  useEffect(() => {
    if (!detail && !projectsOpen) return undefined;

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setDetail(null);
        setProjectsOpen(false);
      }
    }

    document.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = '';
    };
  }, [detail, projectsOpen]);

  function submitContact(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Website enquiry: ${form.get('service') || 'Technology support'}`);
    const body = encodeURIComponent(
      `Name: ${form.get('name')}\nEmail: ${form.get('email')}\nService: ${form.get('service') || 'Not selected'}\n\n${form.get('message')}`
    );
    setSent(true);
    window.location.href = `mailto:${c.email}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="site" id="top">
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label={`${c.name} home`} onClick={() => setLogoClick((count) => count + 1)}>
          <img key={logoClick} className="brand-logo logo-click" src={rainbowLogo} alt="Rainbow Software" />
        </a>
        <div className="nav-links">
          <a href="#services">Services</a>
          <button className="nav-projects" type="button" onClick={() => setProjectsOpen(true)}>Projects</button>
          <a href="#about">About us</a>
          <a className="nav-button" href="#contact">Get in touch</a>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Technology made simple</div>
            <h1>Software and hardware that <em>work together.</em></h1>
            <p>
              We plan, supply, install and support technology for businesses,
              schools and individuals—all in one place.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Get a free quote
                <span aria-hidden="true">→</span>
              </a>
              <a className="button button-text" href="#services">Explore services</a>
            </div>
            <div className="hero-reassurance" aria-label="Response information">
              <span><b>✓</b> Clear advice</span>
              <span><b>✓</b> Tailored solution</span>
              <span><b>✓</b> Ongoing support</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Technology infrastructure illustration">
            <div className="visual-glow" />
            <img src={heroImage} alt="Modern technology systems" />
            <div className="status-card">
              <span className="status-dot" />
              <div>
                <strong>Systems ready</strong>
                <small>24/7 peace of mind</small>
              </div>
            </div>
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Featured projects</span>
              <h2>Solutions built for <em>real needs.</em></h2>
            </div>
            <p>A practical approach for software, hardware and technology support.</p>
          </div>
          <div className="project-grid">
            {PROJECTS.map(([title, detail, category], index) => (
              <article className="project-card" key={title}>
                <div className={`project-art project-art-${index + 1}`}>
                  <span>{category}</span>
                  <div className="project-shape"><Icon name={index === 0 ? 'code' : index === 1 ? 'hardware' : 'support'} size={48} /></div>
                </div>
                <div className="project-copy">
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  <button type="button" className="project-detail-button" onClick={() => setDetail(DETAIL_DATA[title])}>
                    View solution <span>→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading">
            <div>
              <span className="section-kicker">What we do</span>
              <h2>Everything you need, <em>one team.</em></h2>
            </div>
            <p>From the first idea to ongoing support, we make technology feel straightforward.</p>
          </div>

          <div className="service-grid">
            {SERVICES.map((service, index) => (
              <article className="service-card" key={service.title}>
                <div className="service-top">
                  <span className="service-icon"><Icon name={service.icon} size={26} /></span>
                  <span className="service-number">0{index + 1}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>
                      <span aria-hidden="true">✓</span>{item}
                    </li>
                  ))}
                </ul>
                <button
                  className="card-detail-button"
                  type="button"
                  onClick={() => setDetail(DETAIL_DATA[index === 0 ? 'software' : index === 1 ? 'hardware' : 'support'])}
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn more <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="why section">
          <div className="why-heading">
            <span className="section-kicker">Why {c.name}</span>
            <h2>Simple service.<br /><em>Serious support.</em></h2>
          </div>
          <div className="reason-grid">
            {REASONS.map(([title, text, icon]) => (
              <article className="reason" key={title}>
                <span className="reason-icon"><Icon name={icon} size={22} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about section" id="about">
          <div className="about-card">
            <span className="section-kicker">About us</span>
            <h2>Technology with a <em>human touch.</em></h2>
            <p>
              Founded in {c.year} in {c.city}, {c.name} provides technology solutions to
              {' '}{c.customers}. Our goal is to make technology simple, reliable and affordable.
            </p>
            <a className="text-link" href="#contact">Meet your technology partner <span>→</span></a>
          </div>
        </section>

        <section className="stats section" aria-label="Company highlights">
          {STATS.map(([value, label]) => (
            <div className="stat" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </section>

        <section className="process section" aria-labelledby="process-title">
          <div className="process-heading">
            <span className="section-kicker">How it works</span>
            <h2 id="process-title">From first call to <em>full support.</em></h2>
          </div>
          <div className="process-grid">
            {PROCESS.map(([number, title, text]) => (
              <article className="process-step" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="testimonials section">
          <div className="testimonial-heading">
            <span className="section-kicker">Client feedback</span>
            <h2>Trusted for dependable <em>service.</em></h2>
          </div>
          <div className="testimonial-grid">
            {TESTIMONIALS.map(([title, quote, customer]) => (
              <article className="testimonial-card" key={title}>
                <div className="quote-mark" aria-hidden="true">“</div>
                <h3>{title}</h3>
                <p>{quote}</p>
                <strong>{customer}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="pricing section" id="pricing">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Service plans</span>
              <h2>Support that fits <em>your setup.</em></h2>
            </div>
            <p>Choose a starting point, then let us tailor it to your team and equipment.</p>
          </div>
          <div className="pricing-grid">
            <article className="price-card">
              <span>Essential</span>
              <h3>Project support</h3>
              <p>Planning and implementation for one-time technology needs.</p>
              <ul>
                <li>Requirements review</li>
                <li>Solution proposal</li>
                <li>Installation & handover</li>
              </ul>
              <button type="button" onClick={() => setDetail(DETAIL_DATA.Essential)}>View plan details</button>
            </article>
            <article className="price-card featured">
              <div className="popular">Most popular</div>
              <span>Managed</span>
              <h3>Ongoing support</h3>
              <p>Responsive maintenance for a reliable, well-supported setup.</p>
              <ul>
                <li>Priority assistance</li>
                <li>System maintenance</li>
                <li>Regular health checks</li>
              </ul>
              <button type="button" onClick={() => setDetail(DETAIL_DATA.Managed)}>View plan details</button>
            </article>
            <article className="price-card">
              <span>Custom</span>
              <h3>Complete solution</h3>
              <p>A tailored software and hardware plan designed around your business.</p>
              <ul>
                <li>Custom consultation</li>
                <li>Software & hardware</li>
                <li>Long-term maintenance</li>
              </ul>
              <button type="button" onClick={() => setDetail(DETAIL_DATA.Custom)}>View plan details</button>
            </article>
          </div>
        </section>

        <section className="faq section" id="faq">
          <div className="faq-heading">
            <span className="section-kicker">FAQ</span>
            <h2>Questions, <em>answered.</em></h2>
          </div>
          <div className="faq-list">
            {FAQS.map(([question, answer], index) => (
              <article className={`faq-item ${activeFaq === index ? 'open' : ''}`} key={question}>
                <button type="button" onClick={() => setActiveFaq(activeFaq === index ? -1 : index)} aria-expanded={activeFaq === index}>
                  <span>{question}</span>
                  <span aria-hidden="true">{activeFaq === index ? '−' : '+'}</span>
                </button>
                {activeFaq === index && <p>{answer}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section section" id="contact" aria-label="Contact form">
          <div className="contact-copy">
            <span className="section-kicker">Start a project</span>
            <h2>Let’s talk <em>technology.</em></h2>
            <p>Tell us what you need. We’ll help you find the right solution.</p>
            <small className="contact-response">Quick response · Clear guidance · No-obligation quote</small>
            <div className="contact-quick-links">
              <a href={`mailto:${c.email}`}>
                <span className="quick-icon" aria-hidden="true">@</span>
                <div><small>Email us</small><strong>{c.email}</strong></div>
              </a>
              {c.phone && !c.phone.startsWith('[') && (
                <a href={`tel:${c.phone}`}>
                  <span className="quick-icon" aria-hidden="true">☎</span>
                  <div><small>Call us</small><strong>{c.phone}</strong></div>
                </a>
              )}
            </div>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <div className="form-heading">
              <span>Send an enquiry</span>
              <small>We’ll help you find the right solution</small>
            </div>
            <div className="form-row">
              <label>
                Name
                <input type="text" name="name" placeholder="Your name" required />
              </label>
              <label>
                Email
                <input type="email" name="email" placeholder="you@example.com" required />
              </label>
            </div>
            <label>
              What can we help with?
              <select name="service" defaultValue="">
                <option value="" disabled>Select a service</option>
                <option>Software solutions</option>
                <option>Hardware solutions</option>
                <option>Support and maintenance</option>
              </select>
            </label>
            <label>
              Message
              <textarea name="message" rows="3" placeholder="Your requirements" required />
            </label>
            <button type="submit">Send enquiry <span>→</span></button>
            {sent && <p className="form-success" role="status">Opening your email app with the enquiry prepared.</p>}
          </form>
        </section>
        {projectsOpen && (
          <div className="projects-backdrop" role="presentation" onMouseDown={(event) => {
            if (event.target === event.currentTarget) setProjectsOpen(false);
          }}>
            <section className="projects-dialog" role="dialog" aria-modal="true" aria-labelledby="projects-title">
              <div className="projects-dialog-header">
                <div>
                  <span className="section-kicker">Project directory</span>
                  <h2 id="projects-title">Explore our <em>projects.</em></h2>
                </div>
                <button type="button" className="projects-close" onClick={() => setProjectsOpen(false)} aria-label="Close projects">×</button>

              </div>
              <div className="projects-toolbar">
                <span>Selected work</span>
                <strong>{PROJECTS.length} projects</strong>
              </div>
              <div className="projects-list">
                {PROJECTS.map(([title, detailText, category], index) => (
                  <article className="projects-list-item" key={title}>
                    <span className="projects-list-number">0{index + 1}</span>
                    <div className={`projects-list-icon project-art-${index + 1}`}>
                      <Icon name={index === 0 ? 'code' : index === 1 ? 'hardware' : 'support'} size={22} />
                    </div>
                    <div className="projects-list-copy">
                      <small>{category}</small>
                      <h3>{title}</h3>
                      <p>{detailText}</p>
                    </div>
                    <button type="button" onClick={() => {
                      setProjectsOpen(false);
                      setDetail(DETAIL_DATA[title]);
                    }} aria-label={`View details for ${title}`}>View <span>→</span></button>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}
        {detail && (
          <div className="detail-backdrop" role="presentation" onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDetail(null);
          }}>
            <div className="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="detail-title">
              <button className="detail-close" type="button" onClick={() => setDetail(null)} aria-label="Close details">×</button>
              <span className="section-kicker">{detail.eyebrow}</span>
              <h2 id="detail-title">{detail.title}</h2>
              <p className="detail-description">{detail.description}</p>
              <ul>
                {detail.points.map((point) => (
                  <li key={point}><span aria-hidden="true">✓</span>{point}</li>
                ))}
              </ul>
              <a className="detail-cta" href="#contact" onClick={() => setDetail(null)}>
                Enquire about this <span>→</span>
              </a>
            </div>
          </div>
        )}
      </main>

      <div className="quick-contact" aria-label="Quick contact actions">
        <a href={`mailto:${c.email}`} aria-label={`Email ${c.name}`}>
          <span aria-hidden="true">@</span>
          <strong>Email</strong>
        </a>
        <a href="#contact" aria-label="Open the enquiry form">
          <span aria-hidden="true">↗</span>
          <strong>Enquire</strong>
        </a>
      </div>

      <footer className="footer">
        <div className="footer-main">
          <div>
            <a className="brand footer-brand" href="#top" onClick={() => setLogoClick((count) => count + 1)}>
              <img key={`footer-${logoClick}`} className="footer-symbol logo-click" src={rainbowSymbol} alt="" />
              <span>{c.name}</span>
            </a>
            <p>Better technology, made easier.</p>
          </div>
          <div className="contact-block">
            <span className="footer-label">Contact</span>
            <address>
              <p><span className="footer-contact-icon" aria-hidden="true">⌖</span><span>{c.address}</span></p>
              {c.phone && !c.phone.startsWith('[') && (
                <a href={`tel:${c.phone}`}><span className="footer-contact-icon" aria-hidden="true">☎</span><span>{c.phone}</span></a>
              )}
              <a href={`mailto:${c.email}`}><span className="footer-contact-icon" aria-hidden="true">@</span><span>{c.email}</span></a>
              <p><span className="footer-contact-icon" aria-hidden="true">◷</span><span>{c.hours}</span></p>
            </address>
          </div>
          <a className="footer-cta" href={`mailto:${c.email}`}>
            Start a conversation <span>↗</span>
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {c.name}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
