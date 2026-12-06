import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { siteConfig } from '../data/siteConfig';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { articles } from '../data/articles';
import { teamMembers } from '../data/team';
import { testimonials } from '../data/testimonials';
import { faqItems } from '../data/faq';
import { ProjectCategory } from '../types/content';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { SectionHeader } from '../components/SectionHeader';
import { HeroArchitecturalDiagram } from '../components/HeroArchitecturalDiagram';
import { ServiceRow } from '../components/ServiceRow';
import { ProcessSection } from '../components/ProcessSection';
import { ProjectList } from '../components/ProjectList';
import { ArticleList } from '../components/ArticleList';
import { FAQ } from '../components/FAQ';
import { Newsletter } from '../components/Newsletter';
import { Metadata } from '../components/Metadata';
import { formatCategoryLabel, formatEditorialDate } from '../utils/formatting';

const WORK_FILTERS: Array<'ALL' | ProjectCategory> = [
  'ALL',
  'WEB',
  'API',
  'SECURITY',
  'DEVELOPMENT',
];

const CLIENT_GROUPS = [
  {
    index: '01',
    name: 'Startups & Founders',
    detail: 'Launch-ready web products and pre-release security verification.',
  },
  {
    index: '02',
    name: 'SaaS & Product Teams',
    detail: 'API boundary testing, multi-role access audits, and structured QA.',
  },
  {
    index: '03',
    name: 'Small & Medium Businesses',
    detail: 'Fast, maintainable web engineering and independent site testing.',
  },
  {
    index: '04',
    name: 'Software Agencies',
    detail: 'Dedicated QA and security review partner before client handover.',
  },
];

export function HomePage() {
  useDocumentMeta({
    title: 'Hexawall Security — Build. Test. Secure.',
    description:
      'Hexawall Security builds, tests and secures digital experiences through website development, QA, API testing and web application security.',
  });

  const prefersReducedMotion = useReducedMotion();
  const [workFilter, setWorkFilter] = useState<'ALL' | ProjectCategory>('ALL');

  const filteredProjects = useMemo(() => {
    if (workFilter === 'ALL') return projects;
    return projects.filter(
      (project) => project.category === workFilter || project.categories.includes(workFilter)
    );
  }, [workFilter]);

  const featuredArticle = useMemo(
    () => articles.find((a) => a.featured) ?? articles[0],
    []
  );
  const latestArticles = useMemo(
    () => articles.filter((a) => a.id !== featuredArticle?.id).slice(0, 3),
    [featuredArticle]
  );

  const heroMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <div>
      {/* 01 / HERO */}
      <section className="relative border-b border-[#E2E0D8] overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-18 lg:pt-22 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left focal column */}
            <motion.div
              {...heroMotionProps}
              className="lg:col-span-7 flex flex-col justify-between space-y-10"
            >
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-[#6C727D]">
                  <span className="text-[#0047FF] font-medium">01</span>
                  <span>Hexawall Security</span>
                  <span aria-hidden="true">/</span>
                  <span>{siteConfig.availability}</span>
                </div>

                <div className="space-y-4">
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-bold tracking-[-0.035em] leading-[1.04] text-[#0E1014] [text-wrap:balance] max-w-3xl">
                    {siteConfig.tagline}
                  </h1>
                  <p className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] leading-[1.28] text-[#0E1014] max-w-2xl [text-wrap:balance]">
                    Digital experiences built with precision, tested with purpose, and strengthened
                    through security.
                  </p>
                </div>

                <p className="text-base text-[#4A4F57] leading-relaxed max-w-xl">
                  An independent technology and cybersecurity studio helping startups, product
                  teams, and agencies build reliable web software, test APIs thoroughly, and address
                  security weaknesses before launch.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 sm:gap-6 pt-2">
                <Button to="/contact" variant="primary" size="lg" showArrow>
                  Start a Project
                </Button>
                <Button to="/services" variant="secondary" size="lg">
                  Explore Services
                </Button>
                <Button to="/work" variant="ghost">
                  Explore Our Work
                </Button>
              </div>
            </motion.div>

            {/* Right interactive architectural blueprint */}
            <div className="lg:col-span-5">
              <HeroArchitecturalDiagram />
            </div>
          </div>

          {/* Bottom 4-cell studio metadata strip */}
          <div className="mt-12 sm:mt-16 pt-6 border-t border-[#E2E0D8] grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
            <div className="space-y-1">
              <p className="font-mono uppercase tracking-[0.1em] text-[#6C727D]">Status</p>
              <p className="font-medium text-[#0E1014]">{siteConfig.availability}</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono uppercase tracking-[0.1em] text-[#6C727D]">Location</p>
              <p className="font-medium text-[#0E1014]">{siteConfig.location}</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono uppercase tracking-[0.1em] text-[#6C727D]">Core Scope</p>
              <p className="font-medium text-[#0E1014]">{siteConfig.disciplines}</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono uppercase tracking-[0.1em] text-[#6C727D]">Markets</p>
              <p className="font-medium text-[#0E1014]">USA · UK · UAE · Europe</p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / INTRODUCTION + WHO WE WORK WITH */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-26">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-3 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
                Studio Position
              </p>
              <div className="hidden lg:block pt-2">
                <BrandLogo variant="mark-dark" className="h-9! opacity-85" />
              </div>
            </div>

            <div className="lg:col-span-9 space-y-10">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.1] text-[#0E1014] [text-wrap:balance] max-w-4xl">
                We don&rsquo;t just make websites. We make digital products that hold up under
                scrutiny.
              </h2>

              <div className="pt-8 border-t border-[#E2E0D8] grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
                <p className="text-base text-[#4A4F57] leading-relaxed">
                  Most agencies stop once a layout looks right in a presentation deck. Real
                  software lives in messy environments—slow networks, unexpected inputs, multi-role
                  accounts, and exposed endpoints.
                </p>
                <p className="text-base text-[#4A4F57] leading-relaxed">
                  Hexawall unites custom website engineering, structured QA, API testing, and
                  authorized security assessment so issues are found and fixed before users ever
                  encounter them.
                </p>
              </div>

              {/* Who can work with Hexawall */}
              <div className="pt-8 border-t border-[#E2E0D8] space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#0047FF]">
                  Who We Work With
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {CLIENT_GROUPS.map((group) => (
                    <div key={group.index} className="space-y-1.5">
                      <span className="font-mono text-[11px] tabular-nums text-[#6C727D]">
                        {group.index}
                      </span>
                      <h3 className="font-display text-base font-semibold text-[#0E1014]">
                        {group.name}
                      </h3>
                      <p className="text-xs text-[#4A4F57] leading-relaxed">{group.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 / SERVICES */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <SectionHeader
            number="02"
            label="Services"
            title="Four focused disciplines across build, test, and security."
            description="Expand any discipline below to inspect capabilities, or open its dedicated scope page."
            action={
              <Button to="/services" variant="ghost" showArrow>
                Explore Services
              </Button>
            }
          />

          <div className="mt-10">
            {services.map((service, index) => (
              <ServiceRow key={service.id} service={service} defaultExpanded={index === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* 04 / WHY HEXAWALL */}
      <section className="border-b border-[#E2E0D8] bg-[#FDFCF9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
                03 · Why Hexawall
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#0E1014] [text-wrap:balance]">
                Principles that govern how we work.
              </h2>
              <p className="text-sm sm:text-base text-[#4A4F57] leading-relaxed">
                Independent technical work requires discipline in communication as much as in code
                or testing.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#E2E0D8]">
              {siteConfig.principles.map((principle) => (
                <div
                  key={principle.number}
                  className="p-7 sm:p-9 border-r border-b border-[#E2E0D8] bg-[#F7F6F2]/50 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tabular-nums text-[#0047FF]">
                      {principle.number}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
                      Principle
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#0E1014]">
                    {principle.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A4F57] leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 / PROCESS */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <SectionHeader
            number="04"
            label="Process"
            title="Structured from initial discovery through verification."
            description="Select any stage to review how scope, testing boundaries, and deliverables are handled."
          />
          <ProcessSection />
        </div>
      </section>

      {/* 06 / SELECTED WORK */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24 space-y-10">
          <SectionHeader
            number="05"
            label="Selected Work"
            title="Studio builds and verification frameworks."
            description="Client engagements remain confidential unless explicit publication consent is granted. Below are documented internal studio builds and testing methodologies."
            action={
              <Button to="/work" variant="ghost" showArrow>
                Full work index
              </Button>
            }
          />

          {/* Interactive category filter bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 border border-[#E2E0D8] bg-[#FDFCF9] p-1"
            >
              {WORK_FILTERS.map((category) => {
                const isActive = workFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setWorkFilter(category)}
                    className={`px-3.5 py-2 text-xs font-mono uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                      isActive
                        ? 'bg-[#0E1014] text-[#F7F6F2]'
                        : 'text-[#4A4F57] hover:text-[#0E1014]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-xs tabular-nums text-[#6C727D]">
              Showing {filteredProjects.length} of {projects.length} entries
            </span>
          </div>

          <ProjectList
            projects={filteredProjects}
            onResetFilter={() => setWorkFilter('ALL')}
          />
        </div>
      </section>

      {/* 07 / DARK PRACTICAL SECURITY SECTION */}
      <section className="bg-[#0D0F12] text-[#F7F6F2] border-b border-[#242933] editorial-grid-bg-dark">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-28 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <BrandLogo variant="mark-light" className="h-7!" />
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#60A5FA]">
                  06 · Practical Application Security
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] [text-wrap:balance]">
                Security should be practical. Not performative.
              </h2>
              <p className="text-base sm:text-lg text-[#C4CAD4] leading-relaxed max-w-xl">
                Real security work is methodical and grounded in how your application handles
                authentication, state, and user permissions. All security assessments are performed
                strictly with explicit authorization and an agreed scope.
              </p>
              <div className="pt-2">
                <Button to="/services/web-application-security" variant="dark" showArrow>
                  Inspect Security Scope
                </Button>
              </div>
            </div>

            {/* 9 core security domains */}
            <div className="lg:col-span-6 border border-[#242933] bg-[#13161C]">
              <div className="px-6 py-4 border-b border-[#242933] flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#A0A8B5]">
                  Assessment Surfaces
                </span>
                <span className="font-mono text-xs tabular-nums text-[#60A5FA]">
                  9 Core Areas
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#242933]">
                {[0, 3, 6].map((startIdx) => (
                  <ul key={startIdx} className="divide-y divide-[#242933]">
                    {siteConfig.securityFocusAreas
                      .slice(startIdx, startIdx + 3)
                      .map((area, offset) => (
                        <li key={area} className="p-4 sm:p-5 space-y-1.5">
                          <span className="font-mono text-[11px] tabular-nums text-[#6C727D] block">
                            {String(startIdx + offset + 1).padStart(2, '0')}
                          </span>
                          <span className="text-sm text-[#F7F6F2] font-medium block leading-snug">
                            {area}
                          </span>
                        </li>
                      ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>

          {/* Technical Capabilities & Tooling editorial index */}
          <div className="pt-12 border-t border-[#242933] grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#9CA3B0]">
                Technical Capabilities
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-3 pt-2">
                {siteConfig.technicalCapabilities.map((cap) => (
                  <p key={cap} className="text-sm text-[#E2E5EB] py-1.5 border-b border-[#242933]">
                    {cap}
                  </p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#9CA3B0]">
                Verification Tooling
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-3 pt-2">
                {siteConfig.tooling.map((tool) => (
                  <p
                    key={tool}
                    className="font-mono text-xs text-[#C4CAD4] py-1.5 border-b border-[#242933]"
                  >
                    {tool}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08 / TEAM & CLIENT STORIES */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24 space-y-12">
          <SectionHeader
            number="07"
            label="Team"
            title="Practitioners directly accountable for the work."
            description="Every project is handled directly by our specialists—never passed off to opaque outsourcing layers."
            action={
              <Button to="/team" variant="secondary" size="sm" showArrow>
                Meet the Team
              </Button>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Equal Partners Editorial Split */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 border border-[#E2E0D8] divide-y md:divide-y-0 md:divide-x divide-[#E2E0D8] bg-[#FDFCF9]">
              {teamMembers.map((member) => (
                <article
                  key={member.id}
                  className="p-7 sm:p-8 flex flex-col justify-between gap-6 group transition-colors duration-200 hover:bg-[#F7F6F2]/60"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#0047FF]">
                        {member.department}
                      </span>
                      <span className="font-mono text-[11px] text-[#6C727D] truncate">
                        {member.location}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#0E1014]">
                        <Link
                          to={`/team/${member.slug}`}
                          className="hover:text-[#0047FF] transition-colors"
                        >
                          {member.name}
                        </Link>
                      </h3>
                      <p className="font-mono text-xs text-[#6C727D]">{member.role}</p>
                    </div>

                    <p className="text-sm text-[#4A4F57] leading-relaxed">
                      {member.biography}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E2E0D8] space-y-4">
                    <Metadata items={member.skills.slice(0, 3)} />
                    <div>
                      <Link
                        to={`/team/${member.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-mono text-[#0E1014] hover:text-[#0047FF] transition-colors"
                      >
                        <span>View profile</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Client Stories column (truthful rule) */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
                  Client Stories
                </p>
                {testimonials.length === 0 ? (
                  <div className="border border-[#E2E0D8] bg-[#FDFCF9] p-7 space-y-3">
                    <p className="font-display text-lg font-medium text-[#0E1014] leading-snug">
                      Client stories will appear here as projects are completed.
                    </p>
                    <p className="text-xs sm:text-sm text-[#4A4F57] leading-relaxed">
                      Hexawall does not publish fabricated quotes, borrowed logos, or unverified
                      metrics. References are added only with direct client consent.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {testimonials.map((t) => (
                      <blockquote
                        key={t.id}
                        className="border border-[#E2E0D8] bg-[#FDFCF9] p-6 space-y-4"
                      >
                        <p className="text-base text-[#0E1014] leading-relaxed">
                          &ldquo;{t.quote}&rdquo;
                        </p>
                        <footer className="text-xs text-[#6C727D]">
                          <strong className="text-[#0E1014] font-medium">{t.clientName}</strong> ·{' '}
                          {t.role}, {t.company}
                        </footer>
                      </blockquote>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#E2E0D8] flex items-center justify-between text-xs text-[#6C727D]">
                <span>International / Remote</span>
                <span>USA · UK · UAE · Europe</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 09 / FEATURED & LATEST INSIGHTS */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24 space-y-12">
          <SectionHeader
            number="08"
            label="Insights"
            title="Technical notes and engineering essays."
            action={
              <Button to="/insights" variant="ghost" showArrow>
                All insights
              </Button>
            }
          />

          {/* Featured Insight spread */}
          {featuredArticle && (
            <article className="border border-[#E2E0D8] bg-[#FDFCF9] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
                  Featured Insight
                </p>
                <Metadata
                  items={[
                    formatCategoryLabel(featuredArticle.category),
                    formatEditorialDate(featuredArticle.publishedAt),
                    featuredArticle.readingTime,
                  ]}
                  mono
                />
              </div>

              <div className="lg:col-span-8 space-y-5">
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] leading-[1.14] text-[#0E1014] [text-wrap:balance]">
                  <Link
                    to={`/insights/${featuredArticle.slug}`}
                    className="hover:text-[#0047FF] transition-colors"
                  >
                    {featuredArticle.title}
                  </Link>
                </h3>
                <p className="text-base text-[#4A4F57] leading-relaxed max-w-2xl">
                  {featuredArticle.excerpt}
                </p>
                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <Metadata items={featuredArticle.tags} />
                  <Link
                    to={`/insights/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E1014] hover:text-[#0047FF] transition-colors"
                  >
                    <span>Read featured essay</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Latest Insights index */}
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">
              Latest Insights
            </p>
            <ArticleList articles={latestArticles} />
          </div>
        </div>
      </section>

      {/* 10 / FAQ PREVIEW */}
      <section>
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24 space-y-10">
          <SectionHeader
            number="09"
            label="Questions"
            title="Common questions before starting."
            action={
              <Button to="/faq" variant="ghost" showArrow>
                All FAQs
              </Button>
            }
          />
          <FAQ items={faqItems.slice(0, 5)} />
        </div>
      </section>

      {/* 11 / NEWSLETTER */}
      <Newsletter />
    </div>
  );
}
