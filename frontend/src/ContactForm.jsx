import { useState } from 'react';

export default function ContactForm({ className = 'contact-form' }) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function submitContact(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const enquiry = {
      name: fields.get('name'),
      email: fields.get('email'),
      service: fields.get('service'),
      message: fields.get('message'),
    };

    setSubmitting(true);
    setError('');
    setSent(false);
    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enquiry),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(
          typeof result?.error === 'string'
            ? result.error
            : 'Unable to save your enquiry. Please try again.'
        );
        return;
      }

      setSent(true);
      form.reset();
    } catch (requestError) {
      const errorName = requestError instanceof Error ? requestError.name : 'UnknownError';
      console.error(`Quote submission failed (${errorName}).`);
      setError('Unable to send your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={className} onSubmit={submitContact}>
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
      <button type="submit" disabled={submitting}>
        {submitting ? 'Sending…' : 'Send enquiry'} <span aria-hidden="true">→</span>
      </button>
      {error && <p className="form-error" role="alert">{error}</p>}
      {sent && <p className="form-success" role="status">Thanks! Your enquiry has been received.</p>}
    </form>
  );
}
