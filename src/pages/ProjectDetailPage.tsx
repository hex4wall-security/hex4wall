import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getProjectBySlug, projects } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Metadata } from '../components/Metadata';
import { Button } from '../components/Button';
import { Newsletter } from '../components/Newsletter';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useDocumentMeta({
    title: project
      ? `${project.name} — Hexawall Security`
      : 'Project Not Found — Hexawall Security',
    description: project
      ? project.shortDescription
      : 'The requested project study could not be found.',
  });

  if (!project) {
    return (
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1014]">
          Project entry not found.
        </h1>
        <Button to="/work">Return to Selected Work</Button>
      </section>
    );
  }

  const related = projects.filter((p) => project.relatedSlugs.includes(p.slug));

  return (
    <div>
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-16 sm:pb-20">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Work', to: '/work' },
              { label: project.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
                {project.classification}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E1014] [text-wrap:balance]">
                {project.name}
              </h1>
              <p className="text-lg text-[#4A4F57] leading-relaxed max-w-2xl">
                {project.overview}
              </p>
            </div>

            <aside className="lg:col-span-4 border border-[#E2E0D8] bg-[#FDFCF9] p-6 space-y-4">
              <div className="pb-3 border-b border-[#E2E0D8]">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
                  Metadata
                </p>
              </div>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6C727D]">Year</dt>
                  <dd className="font-mono tabular-nums text-[#0E1014]">{project.year}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6C727D]">Category</dt>
                  <dd className="font-mono text-[#0E1014]">{project.category}</dd>
                </div>
                <div className="pt-2 border-t border-[#E2E0D8]">
                  <dt className="text-[#6C727D] mb-1.5">Services</dt>
                  <dd>
                    <Metadata items={project.services} />
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Narrative breakdown */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#E2E0D8]">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">
                01 · Challenge
              </p>
            </div>
            <div className="lg:col-span-8 max-w-2xl">
              <p className="text-base sm:text-lg text-[#0E1014] leading-relaxed">
                {project.challenge}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#E2E0D8]">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">
                02 · Approach
              </p>
            </div>
            <div className="lg:col-span-8 max-w-2xl">
              <p className="text-base sm:text-lg text-[#4A4F57] leading-relaxed">
                {project.approach}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#E2E0D8]">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">
                03 · Scope &amp; Technologies
              </p>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <p className="font-mono text-xs text-[#0E1014]">Scope</p>
                <ul className="space-y-2 text-sm text-[#4A4F57]">
                  {project.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#0047FF] font-mono">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <p className="font-mono text-xs text-[#0E1014]">Technologies</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 border border-[#E2E0D8] bg-[#FDFCF9] font-mono text-xs text-[#0E1014]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {project.testingMethodology && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#E2E0D8]">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">
                  04 · Testing Methodology
                </p>
              </div>
              <div className="lg:col-span-8 max-w-2xl">
                <ul className="space-y-3 text-base text-[#4A4F57]">
                  {project.testingMethodology.map((step) => (
                    <li key={step} className="flex items-start gap-3">
                      <span aria-hidden="true" className="text-[#0047FF] font-mono text-sm">
                        —
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">
                05 · Outcome &amp; Lessons
              </p>
            </div>
            <div className="lg:col-span-8 max-w-2xl space-y-6">
              <p className="text-base sm:text-lg text-[#0E1014] leading-relaxed">
                {project.outcome}
              </p>
              <div className="pt-4 border-t border-[#E2E0D8] space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#6C727D]">
                  Key Takeaways
                </p>
                <ul className="space-y-2 text-sm text-[#4A4F57]">
                  {project.lessons.map((lesson) => (
                    <li key={lesson} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#0047FF] font-mono">
                        —
                      </span>
                      <span>{lesson}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related work */}
      {related.length > 0 && (
        <section className="border-b border-[#E2E0D8] bg-[#FDFCF9]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
              Related Work
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E2E0D8]">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/work/${rel.slug}`}
                  className="group p-6 sm:p-8 border-r border-b border-[#E2E0D8] bg-[#F7F6F2]/50 hover:bg-[#FDFCF9] transition-colors space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#0047FF]">{rel.classification}</span>
                    <ArrowUpRight size={15} aria-hidden="true" className="text-[#6C727D] group-hover:text-[#0047FF]" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0E1014] group-hover:text-[#0047FF]">
                    {rel.name}
                  </h3>
                  <p className="text-sm text-[#4A4F57]">{rel.shortDescription}</p>
                </Link>
              ))}
            </div>

            <div className="pt-4">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#0E1014] hover:text-[#0047FF]"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>All selected work</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      <Newsletter />
    </div>
  );
}
