import React, { useMemo, useState } from 'react';
import { projects } from '../data/projects';
import { ProjectCategory } from '../types/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProjectList } from '../components/ProjectList';
import { Newsletter } from '../components/Newsletter';

const CATEGORIES: Array<'ALL' | ProjectCategory> = [
  'ALL',
  'WEB',
  'API',
  'SECURITY',
  'DEVELOPMENT',
];

export function WorkPage() {
  useDocumentMeta({
    title: 'Selected Work — Hexawall Security',
    description:
      'Studio builds, API verification frameworks, QA protocols, and web application security methodology studies.',
  });

  const [selectedCategory, setSelectedCategory] = useState<'ALL' | ProjectCategory>('ALL');

  const filtered = useMemo(() => {
    if (selectedCategory === 'ALL') return projects;
    return projects.filter(
      (p) => p.category === selectedCategory || p.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  return (
    <div>
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-16 sm:pb-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Work' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
                Selected Work
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E1014] [text-wrap:balance]">
                Builds, verification models, and testing architectures.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-[#4A4F57] leading-relaxed">
                Client projects are kept confidential unless public disclosure is explicitly agreed.
                These entries document Hexawall&rsquo;s own systems and open testing frameworks.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter work by discipline"
              className="inline-flex flex-wrap items-center gap-1 border border-[#E2E0D8] bg-[#FDFCF9] p-1"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-mono uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                    selectedCategory === category
                      ? 'bg-[#0E1014] text-[#F7F6F2]'
                      : 'text-[#4A4F57] hover:text-[#0E1014]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs tabular-nums text-[#6C727D]">
              {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          <ProjectList
            projects={filtered}
            onResetFilter={() => setSelectedCategory('ALL')}
          />
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
