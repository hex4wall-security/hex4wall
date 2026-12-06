import React, { useMemo, useState } from 'react';
import { faqItems } from '../data/faq';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FAQ } from '../components/FAQ';
import { Button } from '../components/Button';
import { Newsletter } from '../components/Newsletter';

const FAQ_CATEGORIES = ['All', 'Services', 'Testing & Security', 'Engagement'] as const;

export function FaqPage() {
  useDocumentMeta({
    title: 'FAQ — Hexawall Security',
    description:
      'Answers to common questions about website development, QA, API testing, security authorization, timelines, and deliverables.',
  });

  const [category, setCategory] = useState<(typeof FAQ_CATEGORIES)[number]>('All');

  const filteredFaqs = useMemo(() => {
    if (category === 'All') return faqItems;
    return faqItems.filter((item) => item.category === category);
  }, [category]);

  return (
    <div>
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-16 sm:pb-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
                Frequently Asked Questions
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E1014] [text-wrap:balance]">
                Clear answers on scope, testing, and authorization.
              </h1>
            </div>
            <div className="lg:col-span-4 space-y-4">
              <p className="text-sm sm:text-base text-[#4A4F57] leading-relaxed">
                Have a question not covered below? Send a brief note directly through our contact
                page.
              </p>
              <Button to="/contact" variant="secondary" showArrow>
                Ask a Question
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16 space-y-8">
          <div
            role="group"
            aria-label="Filter FAQ by topic"
            className="inline-flex flex-wrap items-center gap-1 border border-[#E2E0D8] bg-[#FDFCF9] p-1"
          >
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-xs font-mono transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                  category === cat
                    ? 'bg-[#0E1014] text-[#F7F6F2]'
                    : 'text-[#4A4F57] hover:text-[#0E1014]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <FAQ items={filteredFaqs} />
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
