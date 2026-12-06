export interface ContactFormPayload {
  name: string;
  company: string;
  email: string;
  website: string;
  service: string;
  description: string;
  timeline: string;
  budget: string;
  message: string;
  // Honeypot anti-spam trap (must remain empty)
  companyFax?: string;
}

export interface SubmissionResult {
  ok: boolean;
  deliveredViaBackend?: boolean;
  referenceId?: string;
  mailtoHref?: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_PATTERN = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[^\s]*)?$/;

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return 'Email address is required.';
  if (trimmed.length > 254) return 'Email address is too long.';
  if (!EMAIL_PATTERN.test(trimmed)) {
    return 'Enter a valid email address (for example, name@company.com).';
  }
  return null;
}

export function validateContactPayload(payload: ContactFormPayload): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!payload.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (payload.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const emailError = validateEmail(payload.email);
  if (emailError) {
    errors.email = emailError;
  }

  if (payload.website.trim() && !URL_PATTERN.test(payload.website.trim())) {
    errors.website = 'Enter a valid domain or URL (for example, https://example.com).';
  }

  if (!payload.service.trim()) {
    errors.service = 'Select the primary service you need.';
  }

  if (!payload.description.trim()) {
    errors.description = 'Briefly describe what you are building, testing, or securing.';
  } else if (payload.description.trim().length < 20) {
    errors.description = 'Please provide at least 20 characters so we can understand your scope.';
  }

  return errors;
}

function buildMailtoDraft(payload: ContactFormPayload, refCode: string): string {
  const subject = encodeURIComponent(
    `[Hexawall Inquiry ${refCode}] ${payload.service || 'Project Inquiry'} — ${payload.name.trim()}`
  );
  const bodyLines = [
    `Reference: ${refCode}`,
    `Name: ${payload.name.trim()}`,
    payload.company.trim() ? `Company: ${payload.company.trim()}` : null,
    `Email: ${payload.email.trim()}`,
    payload.website.trim() ? `Website / App: ${payload.website.trim()}` : null,
    `Service: ${payload.service}`,
    payload.timeline ? `Timeline: ${payload.timeline}` : null,
    payload.budget ? `Budget: ${payload.budget}` : null,
    '',
    'Project Details:',
    payload.description.trim(),
    payload.message.trim() ? `\nAdditional Notes:\n${payload.message.trim()}` : null,
  ].filter(Boolean);

  return `mailto:hex4wall@gmail.com?subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

let lastSubmissionTimestamp = 0;

export async function submitContactInquiry(payload: ContactFormPayload): Promise<SubmissionResult> {
  // Spam honeypot check
  if (payload.companyFax && payload.companyFax.trim().length > 0) {
    return {
      ok: true,
      deliveredViaBackend: false,
      referenceId: 'HW-FILTERED',
      message: 'Your inquiry has been recorded.',
    };
  }

  // Client-side rate limit guard (prevents rapid automated double submits)
  const now = Date.now();
  if (now - lastSubmissionTimestamp < 4000) {
    return {
      ok: false,
      message: 'Please wait a few seconds before submitting another inquiry.',
    };
  }

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
  const refCode = `HW-${String(now).slice(-6)}`;

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        referenceId: refCode,
        name: payload.name.trim(),
        company: payload.company.trim(),
        email: payload.email.trim(),
        website: payload.website.trim(),
        service: payload.service,
        description: payload.description.trim(),
        timeline: payload.timeline,
        budget: payload.budget,
        message: payload.message.trim(),
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error('Unable to deliver inquiry through configured endpoint.');
    }

    lastSubmissionTimestamp = Date.now();
    return {
      ok: true,
      deliveredViaBackend: true,
      referenceId: refCode,
      message: 'Your project inquiry has been transmitted. We respond within one business day.',
    };
  }

  // When no backend webhook is configured, validate and prepare a pre-filled direct email draft
  await new Promise((resolve) => setTimeout(resolve, 450));
  lastSubmissionTimestamp = Date.now();

  return {
    ok: true,
    deliveredViaBackend: false,
    referenceId: refCode,
    mailtoHref: buildMailtoDraft(payload, refCode),
    message:
      'Your brief has been validated and prepared. Because no automated mail server is connected to this static build, send the formatted brief directly via your email client or copy hex4wall@gmail.com.',
  };
}

export async function submitNewsletterSubscription(
  email: string,
  honeypot = ''
): Promise<SubmissionResult> {
  if (honeypot.trim().length > 0) {
    return { ok: true, message: 'Subscription recorded.' };
  }

  const emailError = validateEmail(email);
  if (emailError) {
    return { ok: false, message: emailError };
  }

  const endpoint = import.meta.env.VITE_NEWSLETTER_ENDPOINT as string | undefined;

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.trim(),
        subscribedAt: new Date().toISOString(),
      }),
    });
    if (!response.ok) {
      throw new Error('Unable to register subscription right now.');
    }
    return {
      ok: true,
      deliveredViaBackend: true,
      message: 'Subscribed to Signal. Occasional technical notes only—no marketing noise.',
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 350));
  return {
    ok: true,
    deliveredViaBackend: false,
    message:
      'Email validated. To complete subscription before a newsletter endpoint is connected, email hex4wall@gmail.com with subject "Signal".',
  };
}
