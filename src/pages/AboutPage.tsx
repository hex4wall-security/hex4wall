import React from 'react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { siteConfig } from '../data/siteConfig';
import { teamMembers } from '../data/team';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { Newsletter } from '../components/Newsletter';

export function AboutPage() {
  useDocumentMeta({
    title: 'About — Hexawall Security',
    description:
      'Learn how Hexawall Security approaches web development, functional QA, API testing, and practical application security for remote international teams.',
  });

  return (
    <div>
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-16 sm:pb-24">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
                About the Studio
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E1014] [text-wrap:balance]">
                Built around a simple observation: building and breaking belong in the same
                practice.
              </h1>
              <p className="text-lg text-[#4A4F57] leading-relaxed max-w-2xl">
                Hexawall Security is an independent technology and cybersecurity studio helping
                businesses build reliable digital products, test existing systems, and improve
                application security.
              </p>
            </div>

            <aside className="lg:col-span-4 border border-[#E2E0D8] bg-[#FDFCF9] p-6 space-y-5 text-sm">
              <div className="pb-4 border-b border-[#E2E0D8] flex items-center justify-between">
                <BrandLogo variant="mark-dark" className="h-8!" />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
                  Studio Facts
                </span>
              </div>
              <dl className="space-y-3">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6C727D]">Practice</dt>
                  <dd className="font-medium text-[#0E1014]">Independent Studio</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6C727D]">Model</dt>
                  <dd className="font-medium text-[#0E1014]">{siteConfig.location}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6C727D]">Team</dt>
                  <dd className="font-mono text-[#0E1014]">{teamMembers.length} Practitioners</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6C727D]">Established</dt>
                  <dd className="font-mono text-[#0E1014]">2026</dd>
                </div>
                <div className="pt-2 border-t border-[#E2E0D8]">
                  <dt className="text-[#6C727D] mb-1">Regions Served</dt>
                  <dd className="text-[#0E1014]">USA · UK · UAE · Europe · Worldwide</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E2E0D8] bg-[#FDFCF9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
              Why Independent
            </p>
          </div>

          <div className="lg:col-span-8 space-y-6 max-w-2xl text-base sm:text-lg text-[#4A4F57] leading-relaxed">
            <p className="text-[#0E1014] font-medium">
              Web development, QA testing, API verification, and security assessment are usually
              sold by separate vendors who rarely talk to each other.
            </p>
            <p>
              Developers optimize for shipping features quickly. Automated QA scripts check happy
              paths. Security vendors run scanners and send ninety-page PDFs filled with generic
              advisories.
            </p>
            <p>
              Hexawall takes a calmer, more direct approach. Whether we are writing frontend
              architecture, verifying an API contract, or conducting an authorized security review,
              we inspect how systems actually behave under scrutiny and communicate findings in
              clear engineering terms.
            </p>
          </div>
        </div>
      </section>

      {/* Who we work with */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
              Who We Work With
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1014]">
              Direct collaboration without account-manager layers.
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#E2E0D8]">
            {[
              {
                title: 'Startups & Founders',
                body: 'Launching first web products cleanly or validating application security before customer onboarding.',
              },
              {
                title: 'SaaS & Product Teams',
                body: 'Independent API testing, multi-role access verification, and release QA alongside active sprint cycles.',
              },
              {
                title: 'Small & Medium Businesses',
                body: 'Reliable websites and independent technical verification of existing digital assets.',
              },
              {
                title: 'Software Agencies',
                body: 'A dedicated technical QA and security testing partner prior to client production handover.',
              },
            ].map((group) => (
              <div
                key={group.title}
                className="p-7 border-r border-b border-[#E2E0D8] bg-[#FDFCF9] space-y-2.5"
              >
                <h3 className="font-display text-lg font-semibold text-[#0E1014]">{group.title}</h3>
                <p className="text-sm text-[#4A4F57] leading-relaxed">{group.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team link */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">
              Studio Team
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1014]">
              Meet the practitioners behind Hexawall Security.
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button to="/team" variant="secondary" showArrow>
              Meet the Team
            </Button>
            <Button to="/contact" showArrow>
              Start a Project
            </Button>
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
