import React from 'react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { siteConfig } from '../data/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Button } from '../components/Button';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  useDocumentMeta({
    title: isPrivacy
      ? 'Privacy Policy — Hexawall Security'
      : 'Terms of Engagement — Hexawall Security',
    description: isPrivacy
      ? 'How Hexawall Security handles inquiry information, minimal technical data, and confidentiality.'
      : 'Terms governing website use, scope agreements, and authorized security testing.',
  });

  return (
    <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-24">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: isPrivacy ? 'Privacy Policy' : 'Terms of Engagement' },
        ]}
      />

      <div className="max-w-3xl space-y-10">
        <div className="space-y-3 pb-8 border-b border-[#E2E0D8]">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
            Legal · Effective 2026
          </p>
          <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#0E1014]">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Engagement'}
          </h1>
        </div>

        {isPrivacy ? (
          <div className="space-y-6 text-base text-[#4A4F57] leading-relaxed">
            <p>
              Hexawall Security collects only the information you intentionally submit through our
              contact inquiry form or newsletter signup—such as your name, email address, company,
              and project description.
            </p>
            <h2 className="font-display text-xl font-semibold text-[#0E1014] pt-2">
              Use of Submitted Information
            </h2>
            <p>
              Inquiry information is used solely to evaluate your request, prepare project scopes,
              and communicate regarding potential or active engagements. We do not sell, rent, or
              share contact details with third-party data brokers.
            </p>
            <h2 className="font-display text-xl font-semibold text-[#0E1014] pt-2">
              Sensitive Information Hygiene
            </h2>
            <p>
              Do not transmit passwords, API tokens, private keys, or sensitive customer records
              through public contact forms. Secure credential exchange mechanisms are arranged only
              after an engagement and authorization agreement are executed.
            </p>
            <h2 className="font-display text-xl font-semibold text-[#0E1014] pt-2">
              Data Requests
            </h2>
            <p>
              To request deletion or correction of submitted contact information, email{' '}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="text-[#0E1014] underline underline-offset-4 hover:text-[#0047FF]"
              >
                {siteConfig.contactEmail}
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="space-y-6 text-base text-[#4A4F57] leading-relaxed">
            <p>
              Information published on this website—including insights, methodology studies, and
              service descriptions—is provided for general informational purposes and does not
              constitute a binding service contract until a written Statement of Work is agreed.
            </p>
            <h2 className="font-display text-xl font-semibold text-[#0E1014] pt-2">
              Authorized Security Testing Policy
            </h2>
            <p>
              All Web Application Security and API security testing performed by Hexawall Security
              requires explicit, signed authorization from the verified owner or authorized
              representative of the target system, specifying exact domains, environments, and
              permissible testing windows.
            </p>
            <h2 className="font-display text-xl font-semibold text-[#0E1014] pt-2">
              Intellectual Property
            </h2>
            <p>
              Unless otherwise stated in a signed agreement, custom code and deliverables built for
              client engagements are transferred according to the executed Statement of Work.
            </p>
          </div>
        )}

        <div className="pt-6 border-t border-[#E2E0D8]">
          <Button to="/contact" variant="secondary">
            Contact Hexawall Security
          </Button>
        </div>
      </div>
    </section>
  );
}
