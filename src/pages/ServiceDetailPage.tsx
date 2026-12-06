import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getServiceBySlug, services } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Button } from '../components/Button';
import { FAQ } from '../components/FAQ';
import { Newsletter } from '../components/Newsletter';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  useDocumentMeta({
    title: service
      ? `${service.title} — Hexawall Security`
      : 'Service Not Found — Hexawall Security',
    description: service
      ? service.summary
      : 'The requested service page could not be found.',
  });

  if (!service) {
    return (
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1014]">
          Service not found.
        </h1>
        <p className="text-base text-[#4A4F57]">
          Explore our four core services below or return to the studio overview.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Button to="/services" variant="primary">
            View all services
          </Button>
          <Button to="/" variant="secondary">
            Return home
          </Button>
        </div>
      </section>
    );
  }

  const otherServices = services.filter((item) => item.slug !== service.slug);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-16 sm:pb-20">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: service.title },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="text-[#0047FF] font-medium">{service.number}</span>
                <span aria-hidden="true" className="text-[#6C727D]">
                  /
                </span>
                <span className="uppercase tracking-[0.12em] text-[#6C727D]">
                  {service.pillar}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E1014] [text-wrap:balance]">
                {service.title}
              </h1>

              <p className="text-lg sm:text-xl text-[#4A4F57] leading-relaxed max-w-2xl">
                {service.introduction}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Button
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  size="lg"
                  showArrow
                >
                  Request {service.shortTitle}
                </Button>
                <Button to="/work" variant="ghost">
                  Review methodology studies
                </Button>
              </div>
            </div>

            {/* Problem statement sidebar */}
            <aside className="lg:col-span-4 border border-[#E2E0D8] bg-[#FDFCF9] p-6 sm:p-7 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0047FF]">
                Why It Matters
              </p>
              <p className="text-sm sm:text-base text-[#0E1014] leading-relaxed">
                {service.problemStatement}
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* Capabilities & Use Cases */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
              01 · Capabilities
            </p>
            <ul className="border-t border-[#E2E0D8] divide-y divide-[#E2E0D8]">
              {service.capabilities.map((item, idx) => (
                <li key={item} className="py-4 flex items-baseline gap-4 text-sm sm:text-base text-[#0E1014]">
                  <span className="font-mono text-xs tabular-nums text-[#0047FF]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
              02 · Common Use Cases
            </p>
            <ul className="border-t border-[#E2E0D8] divide-y divide-[#E2E0D8]">
              {service.useCases.map((useCase) => (
                <li key={useCase} className="py-4 text-sm sm:text-base text-[#4A4F57] leading-relaxed">
                  {useCase}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="border-b border-[#E2E0D8] bg-[#FDFCF9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 space-y-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
              03 · Workflow
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#0E1014]">
              How we execute {service.shortTitle.toLowerCase()}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E0D8]">
            {service.workflow.map((stage) => (
              <div
                key={stage.step}
                className="p-6 sm:p-7 border-r border-b border-[#E2E0D8] bg-[#F7F6F2]/60 space-y-3"
              >
                <span className="font-mono text-xs tabular-nums text-[#0047FF] block">
                  Step {stage.step}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#0E1014]">{stage.title}</h3>
                <p className="text-sm text-[#4A4F57] leading-relaxed">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables & Tooling */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
              04 · Deliverables
            </p>
            <ul className="space-y-3 border-t border-[#E2E0D8] pt-5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[#0E1014]">
                  <span aria-hidden="true" className="text-[#0047FF] font-mono text-sm">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
              05 · Stack &amp; Tooling
            </p>
            <div className="border-t border-[#E2E0D8] pt-5 grid grid-cols-2 gap-3">
              {service.tooling.map((tool) => (
                <div
                  key={tool}
                  className="py-2.5 px-3 border border-[#E2E0D8] bg-[#FDFCF9] font-mono text-xs text-[#0E1014]"
                >
                  {tool}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
              06 · Service Questions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0E1014]">
              Questions specific to {service.title}
            </h2>
          </div>

          <FAQ
            items={service.faqs.map((faq, idx) => ({
              id: `${service.id}-faq-${idx}`,
              category: 'Services',
              question: faq.question,
              answer: faq.answer,
            }))}
          />
        </div>
      </section>

      {/* CTA & Other Services */}
      <section className="border-b border-[#E2E0D8] bg-[#0D0F12] text-[#F7F6F2]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
              Ready to proceed
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em]">
              Scope a {service.title.toLowerCase()} engagement.
            </h2>
            <p className="text-sm sm:text-base text-[#C4CAD4]">
              Share your timeline, environment context, and goals—no sensitive secrets needed.
            </p>
          </div>
          <Button
            to={`/contact?service=${encodeURIComponent(service.title)}`}
            variant="dark"
            size="lg"
            showArrow
          >
            Start a Project
          </Button>
        </div>
      </section>

      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0E1014] hover:text-[#0047FF]"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to all services</span>
          </Link>
          <div className="flex flex-wrap gap-5 text-xs font-mono">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                to={`/services/${other.slug}`}
                className="text-[#4A4F57] hover:text-[#0047FF]"
              >
                {other.number} {other.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
