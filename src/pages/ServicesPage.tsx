import React from 'react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { services } from '../data/services';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ServiceRow } from '../components/ServiceRow';
import { ProcessSection } from '../components/ProcessSection';
import { Button } from '../components/Button';
import { Newsletter } from '../components/Newsletter';

export function ServicesPage() {
  useDocumentMeta({
    title: 'Services — Hexawall Security',
    description:
      'Website development, website testing & QA, API testing, and authorized web application security assessments.',
  });

  return (
    <div>
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-16 sm:pb-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
                Capabilities
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E1014] [text-wrap:balance]">
                Engineering, quality testing, and practical security.
              </h1>
            </div>
            <div className="lg:col-span-4 space-y-4">
              <p className="text-base text-[#4A4F57] leading-relaxed">
                Engage Hexawall for a single discipline or across the full lifecycle—from initial
                website engineering to pre-release API verification and security review.
              </p>
              <Button to="/contact" showArrow>
                Discuss Scope
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
          {services.map((service) => (
            <ServiceRow key={service.id} service={service} defaultExpanded />
          ))}
        </div>
      </section>

      <section className="border-b border-[#E2E0D8] bg-[#FDFCF9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
          <div className="space-y-3 mb-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
              Engagement Flow
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#0E1014]">
              How every engagement progresses
            </h2>
          </div>
          <ProcessSection />
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
