import React, { useState } from 'react';
import { submitNewsletterSubscription } from '../utils/formSubmission';
import { Button } from './Button';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setFeedback('');

    try {
      const result = await submitNewsletterSubscription(email, honeypot);
      if (result.ok) {
        setStatus('success');
        setFeedback(result.message);
        setEmail('');
      } else {
        setStatus('error');
        setFeedback(result.message);
      }
    } catch {
      setStatus('error');
      setFeedback('Unable to subscribe right now. Please try again shortly.');
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="border-t border-[#E2E0D8] bg-[#FDFCF9]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
            Signal — Hexawall Insights
          </p>
          <h2
            id="newsletter-heading"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#0E1014]"
          >
            Practical notes on web engineering, QA, and application security.
          </h2>
          <p className="text-sm text-[#4A4F57]">
            Published occasionally when we have something worth reading. No weekly clutter.
          </p>
        </div>

        <div className="lg:col-span-6">
          <form onSubmit={handleSubmit} noValidate className="space-y-3">
            {/* Honeypot anti-spam trap */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="newsletter-company-fax">Leave blank</label>
              <input
                id="newsletter-company-fax"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                placeholder="you@company.com"
                aria-invalid={status === 'error'}
                aria-describedby={feedback ? 'newsletter-feedback' : undefined}
                className="flex-1 min-h-[44px] px-4 py-2.5 text-sm bg-[#F7F6F2] text-[#0E1014] placeholder:text-[#888E99] border border-[#D8D5CB] focus:outline-none focus:border-[#0047FF] transition-colors"
              />
              <Button
                type="submit"
                variant="primary"
                disabled={status === 'loading'}
                className="min-h-[44px]"
              >
                {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </div>

            {feedback && (
              <p
                id="newsletter-feedback"
                role={status === 'error' ? 'alert' : 'status'}
                className={`text-xs ${
                  status === 'error' ? 'text-[#B91C1C]' : 'text-[#0047FF] font-medium'
                }`}
              >
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
