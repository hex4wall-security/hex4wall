import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ContactFormPayload,
  submitContactInquiry,
  validateContactPayload,
} from '../utils/formSubmission';
import { Button } from './Button';
import { ErrorState } from './StateViews';

const SERVICE_OPTIONS = [
  'Website Development',
  'Website Testing & QA',
  'API Testing',
  'Web Application Security',
  'Other',
];

const TIMELINE_OPTIONS = [
  'Immediate (within 2 weeks)',
  'This month',
  'Within 1–3 months',
  'Flexible / Exploratory',
];

const BUDGET_OPTIONS = [
  'Under $2,500',
  '$2,500 – $5,000',
  '$5,000 – $15,000',
  '$15,000+',
  'To be scoped',
];

const initialPayload: ContactFormPayload = {
  name: '',
  company: '',
  email: '',
  website: '',
  service: '',
  description: '',
  timeline: '',
  budget: '',
  message: '',
  companyFax: '',
};

export function ContactForm() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState<ContactFormPayload>(initialPayload);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');
  const [referenceId, setReferenceId] = useState<string | undefined>(undefined);
  const [mailtoHref, setMailtoHref] = useState<string | undefined>(undefined);
  const [deliveredViaBackend, setDeliveredViaBackend] = useState(false);

  useEffect(() => {
    const preselectedService = searchParams.get('service');
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [searchParams]);

  const updateField = (field: keyof ContactFormPayload, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactPayload(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const element = document.getElementById(`contact-${firstErrorField}`);
      element?.focus();
      return;
    }

    setStatus('submitting');
    setSubmitMessage('');

    try {
      const result = await submitContactInquiry(form);
      if (result.ok) {
        setStatus('success');
        setReferenceId(result.referenceId);
        setMailtoHref(result.mailtoHref);
        setDeliveredViaBackend(Boolean(result.deliveredViaBackend));
        setSubmitMessage(result.message);
        setForm(initialPayload);
        setErrors({});
      } else {
        setStatus('error');
        setSubmitMessage(result.message);
      }
    } catch {
      setStatus('error');
      setSubmitMessage(
        'A network error interrupted your submission. You can try again or email us directly.'
      );
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#0047FF]/40 bg-[#FDFCF9] p-8 sm:p-10 space-y-6"
      >
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#0047FF]">
            {deliveredViaBackend ? 'Inquiry Transmitted' : 'Project Brief Ready'}{' '}
            {referenceId ? `· ${referenceId}` : ''}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1014]">
            {deliveredViaBackend
              ? 'Thank you. Your project inquiry has been sent.'
              : 'Your project brief is validated and ready to send.'}
          </h3>
          <p className="text-base text-[#4A4F57] leading-relaxed max-w-xl">{submitMessage}</p>
        </div>

        <div className="pt-4 border-t border-[#E2E0D8] flex flex-wrap gap-4">
          {mailtoHref && (
            <Button href={mailtoHref} variant="primary" showArrow>
              Open formatted email draft
            </Button>
          )}
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setStatus('idle');
              setReferenceId(undefined);
              setMailtoHref(undefined);
            }}
          >
            Prepare another brief
          </Button>
          <Button to="/services" variant="ghost" showArrow>
            Review service scopes
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      {status === 'error' && (
        <ErrorState
          title="Submission could not be completed"
          message={submitMessage}
          onRetry={() => setStatus('idle')}
        />
      )}

      {/* Anti-spam honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-companyFax">Leave this field empty</label>
        <input
          id="contact-companyFax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.companyFax}
          onChange={(e) => updateField('companyFax', e.target.value)}
        />
      </div>

      {/* Row 1: Name & Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block text-xs font-mono uppercase tracking-[0.08em] text-[#0E1014]"
          >
            Name <span className="text-[#0047FF]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'error-name' : undefined}
            placeholder="Your full name"
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FDFCF9] text-[#0E1014] placeholder:text-[#888E99] border border-[#D8D5CB] focus:outline-none focus:border-[#0047FF] transition-colors"
          />
          {errors.name && (
            <p id="error-name" className="text-xs text-[#B91C1C]">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-company"
            className="block text-xs font-mono uppercase tracking-[0.08em] text-[#0E1014]"
          >
            Company / Organization
          </label>
          <input
            id="contact-company"
            type="text"
            value={form.company}
            onChange={(e) => updateField('company', e.target.value)}
            placeholder="Company or studio name"
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FDFCF9] text-[#0E1014] placeholder:text-[#888E99] border border-[#D8D5CB] focus:outline-none focus:border-[#0047FF] transition-colors"
          />
        </div>
      </div>

      {/* Row 2: Email & Website */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block text-xs font-mono uppercase tracking-[0.08em] text-[#0E1014]"
          >
            Email <span className="text-[#0047FF]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            placeholder="you@company.com"
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FDFCF9] text-[#0E1014] placeholder:text-[#888E99] border border-[#D8D5CB] focus:outline-none focus:border-[#0047FF] transition-colors"
          />
          {errors.email && (
            <p id="error-email" className="text-xs text-[#B91C1C]">
              {errors.email}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-website"
            className="block text-xs font-mono uppercase tracking-[0.08em] text-[#0E1014]"
          >
            Website / Application URL
          </label>
          <input
            id="contact-website"
            type="url"
            value={form.website}
            onChange={(e) => updateField('website', e.target.value)}
            aria-invalid={Boolean(errors.website)}
            aria-describedby={errors.website ? 'error-website' : undefined}
            placeholder="https://yourproduct.com"
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FDFCF9] text-[#0E1014] placeholder:text-[#888E99] border border-[#D8D5CB] focus:outline-none focus:border-[#0047FF] transition-colors"
          />
          {errors.website && (
            <p id="error-website" className="text-xs text-[#B91C1C]">
              {errors.website}
            </p>
          )}
        </div>
      </div>

      {/* Row 3: Service selection */}
      <div className="space-y-2">
        <label
          htmlFor="contact-service"
          className="block text-xs font-mono uppercase tracking-[0.08em] text-[#0E1014]"
        >
          Primary Service <span className="text-[#0047FF]">*</span>
        </label>
        <select
          id="contact-service"
          required
          value={form.service}
          onChange={(e) => updateField('service', e.target.value)}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? 'error-service' : undefined}
          className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FDFCF9] text-[#0E1014] border border-[#D8D5CB] focus:outline-none focus:border-[#0047FF] transition-colors"
        >
          <option value="">Select a service...</option>
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id="error-service" className="text-xs text-[#B91C1C]">
            {errors.service}
          </p>
        )}
      </div>

      {/* Row 4: Project Description */}
      <div className="space-y-2">
        <label
          htmlFor="contact-description"
          className="block text-xs font-mono uppercase tracking-[0.08em] text-[#0E1014]"
        >
          Project Details <span className="text-[#0047FF]">*</span>
        </label>
        <textarea
          id="contact-description"
          rows={4}
          required
          value={form.description}
          onChange={(e) => updateField('description', e.target.value)}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'error-description' : undefined}
          placeholder="Describe what you are building, what needs testing, or the security scope you want to review."
          className="w-full px-3.5 py-3 text-sm bg-[#FDFCF9] text-[#0E1014] placeholder:text-[#888E99] border border-[#D8D5CB] focus:outline-none focus:border-[#0047FF] transition-colors"
        />
        {errors.description && (
          <p id="error-description" className="text-xs text-[#B91C1C]">
            {errors.description}
          </p>
        )}
      </div>

      {/* Row 5: Timeline & Budget */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="contact-timeline"
            className="block text-xs font-mono uppercase tracking-[0.08em] text-[#0E1014]"
          >
            Target Timeline
          </label>
          <select
            id="contact-timeline"
            value={form.timeline}
            onChange={(e) => updateField('timeline', e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FDFCF9] text-[#0E1014] border border-[#D8D5CB] focus:outline-none focus:border-[#0047FF]"
          >
            <option value="">Select timeline...</option>
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-budget"
            className="block text-xs font-mono uppercase tracking-[0.08em] text-[#0E1014]"
          >
            Budget Range
          </label>
          <select
            id="contact-budget"
            value={form.budget}
            onChange={(e) => updateField('budget', e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FDFCF9] text-[#0E1014] border border-[#D8D5CB] focus:outline-none focus:border-[#0047FF]"
          >
            <option value="">Select budget range...</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 6: Additional Message */}
      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block text-xs font-mono uppercase tracking-[0.08em] text-[#0E1014]"
        >
          Additional Context
        </label>
        <textarea
          id="contact-message"
          rows={3}
          value={form.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder="Optional notes, timezone preference, or technical constraints."
          className="w-full px-3.5 py-3 text-sm bg-[#FDFCF9] text-[#0E1014] placeholder:text-[#888E99] border border-[#D8D5CB] focus:outline-none focus:border-[#0047FF]"
        />
      </div>

      {/* Security Hygiene & Authorization notice */}
      <div className="border border-[#E2E0D8] bg-[#FDFCF9] p-4 space-y-1.5 text-xs text-[#4A4F57]">
        <p className="font-medium text-[#0E1014]">
          Security testing is performed only with explicit authorization and within an agreed scope.
        </p>
        <p>
          Never submit passwords, API keys, private credentials, or sensitive secrets through this
          form.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <Button type="submit" size="lg" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Preparing inquiry...' : 'Prepare & send inquiry'}
        </Button>
        <span className="font-mono text-xs text-[#6C727D]">
          Remote / Worldwide · USA · UK · UAE · Europe
        </span>
      </div>
    </form>
  );
}
