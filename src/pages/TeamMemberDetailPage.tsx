import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getTeamMemberBySlug, teamMembers } from '../data/team';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Button } from '../components/Button';
import { Metadata } from '../components/Metadata';
import { Newsletter } from '../components/Newsletter';

export function TeamMemberDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const member = slug ? getTeamMemberBySlug(slug) : undefined;

  useDocumentMeta({
    title: member
      ? `${member.name} — ${member.role} | Hexawall Security`
      : 'Team Member Not Found — Hexawall Security',
    description: member
      ? member.biography
      : 'The requested team profile could not be found.',
  });

  if (!member) {
    return (
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1014]">
          Team profile not found.
        </h1>
        <Button to="/team">Return to Team</Button>
      </section>
    );
  }

  const initials = member.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const otherMembers = teamMembers.filter((m) => m.slug !== member.slug);

  return (
    <div>
      {/* Header Monograph */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-16 sm:pb-20">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Team', to: '/team' },
              { label: member.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <div className="aspect-[4/3] border border-[#E2E0D8] bg-[#FDFCF9] p-6 flex flex-col justify-between editorial-grid-bg">
                <div className="flex items-center justify-between font-mono text-[11px] text-[#6C727D]">
                  <span>{member.department}</span>
                  <span>{member.location}</span>
                </div>
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-end justify-between">
                    <span className="font-display text-6xl font-bold tracking-[-0.04em] text-[#0E1014]">
                      {initials}
                    </span>
                    <span className="font-mono text-xs text-[#0047FF]">HEXAWALL</span>
                  </div>
                )}
              </div>

              <div className="border border-[#E2E0D8] bg-[#FDFCF9] p-5 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
                  Verified Channels
                </p>
                <div className="flex flex-col gap-2.5 text-sm">
                  {member.links.linkedin && (
                    <a
                      href={member.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between text-[#0E1014] hover:text-[#0047FF] py-1 border-b border-[#E2E0D8]"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                  {member.links.github && (
                    <a
                      href={member.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between text-[#0E1014] hover:text-[#0047FF] py-1 border-b border-[#E2E0D8]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                  {member.links.website && (
                    <a
                      href={member.links.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between text-[#0E1014] hover:text-[#0047FF] py-1 border-b border-[#E2E0D8]"
                    >
                      <span>Personal Website</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                  {member.links.email && (
                    <a
                      href={member.links.email}
                      className="inline-flex items-center justify-between text-[#0E1014] hover:text-[#0047FF] py-1"
                    >
                      <span>Direct Email</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
                  {member.role}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E1014]">
                  {member.name}
                </h1>
              </div>

              <p className="text-lg sm:text-xl text-[#0E1014] leading-relaxed max-w-2xl">
                {member.biography}
              </p>

              {member.extendedBio && (
                <p className="text-base text-[#4A4F57] leading-relaxed max-w-2xl">
                  {member.extendedBio}
                </p>
              )}

              {member.strengths && member.strengths.length > 0 && (
                <div className="pt-6 border-t border-[#E2E0D8] space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
                    Professional Strengths
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {member.strengths.map((item) => (
                      <li
                        key={item}
                        className="p-4 border border-[#E2E0D8] bg-[#FDFCF9] text-sm text-[#0E1014] leading-snug"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Tools */}
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
              Technical Capabilities
            </p>
            <ul className="border-t border-[#E2E0D8] divide-y divide-[#E2E0D8]">
              {member.skills.map((skill, idx) => (
                <li
                  key={skill}
                  className="py-3.5 flex items-baseline gap-4 text-sm sm:text-base text-[#0E1014]"
                >
                  <span className="font-mono text-xs tabular-nums text-[#0047FF]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-8">
            {member.tools && member.tools.length > 0 && (
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
                  Software &amp; Technical Environment
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-[#E2E0D8] pt-5">
                  {member.tools.map((tool) => (
                    <div
                      key={tool}
                      className="px-3.5 py-2.5 border border-[#E2E0D8] bg-[#FDFCF9] font-mono text-xs text-[#0E1014]"
                    >
                      {tool}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {member.languages && member.languages.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-[#E2E0D8]">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
                  Working Languages
                </p>
                <Metadata items={member.languages} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Experience Timeline (when verified data exists) */}
      {member.experience && member.experience.length > 0 && (
        <section className="border-b border-[#E2E0D8] bg-[#FDFCF9]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 space-y-10">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
              Professional Experience
            </p>
            <div className="border-t border-[#E2E0D8] divide-y divide-[#E2E0D8]">
              {member.experience.map((exp) => (
                <div
                  key={`${exp.organization}-${exp.period}`}
                  className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6"
                >
                  <div className="lg:col-span-4 space-y-1">
                    <p className="font-mono text-xs tabular-nums text-[#0047FF]">{exp.period}</p>
                    <h2 className="font-display text-xl font-semibold text-[#0E1014]">
                      {exp.role}
                    </h2>
                    <p className="text-sm text-[#4A4F57]">
                      {exp.organization} · {exp.location}
                    </p>
                  </div>
                  <div className="lg:col-span-8">
                    <ul className="space-y-2.5 text-sm sm:text-base text-[#4A4F57] leading-relaxed max-w-2xl">
                      {exp.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span aria-hidden="true" className="text-[#0047FF] font-mono text-xs pt-1">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Selected Engineering Projects & Education / Certifications */}
      {(member.selectedProjects?.length ||
        member.education?.length ||
        member.certifications?.length) && (
        <section className="border-b border-[#E2E0D8]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
            {member.selectedProjects && member.selectedProjects.length > 0 && (
              <div className="lg:col-span-6 space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
                  Selected Engineering Work
                </p>
                <div className="space-y-6 border-t border-[#E2E0D8] pt-5">
                  {member.selectedProjects.map((proj) => (
                    <div key={proj.title} className="space-y-3">
                      <h3 className="font-display text-xl font-semibold text-[#0E1014]">
                        {proj.title}
                      </h3>
                      <p className="font-mono text-xs text-[#6C727D]">{proj.context}</p>
                      <ul className="space-y-2 text-sm text-[#4A4F57] leading-relaxed">
                        {proj.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5">
                            <span aria-hidden="true" className="text-[#0047FF] font-mono">
                              —
                            </span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(member.education?.length || member.certifications?.length) && (
              <div className="lg:col-span-6 space-y-8">
                {member.education && member.education.length > 0 && (
                  <div className="space-y-4">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
                      Education
                    </p>
                    <div className="border-t border-[#E2E0D8] pt-5 space-y-4">
                      {member.education.map((edu) => (
                        <div key={edu.degree} className="space-y-1">
                          <h3 className="font-display text-lg font-semibold text-[#0E1014]">
                            {edu.degree}
                          </h3>
                          <p className="text-sm text-[#4A4F57]">{edu.institution}</p>
                          {edu.detail && (
                            <p className="font-mono text-xs tabular-nums text-[#0047FF]">
                              {edu.detail}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {member.certifications && member.certifications.length > 0 && (
                  <div className="space-y-4">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6C727D]">
                      Selected Certifications &amp; Training
                    </p>
                    <div className="border-t border-[#E2E0D8] pt-5 space-y-4">
                      {member.certifications.map((cert) => (
                        <div key={cert.title} className="space-y-1">
                          <h3 className="font-display text-base font-semibold text-[#0E1014]">
                            {cert.title}
                          </h3>
                          <p className="text-sm text-[#4A4F57]">
                            {cert.issuer}
                            {cert.date ? ` · ${cert.date}` : ''}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Navigation back to Team */}
      <section className="border-b border-[#E2E0D8] bg-[#FDFCF9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link
            to="/team"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0E1014] hover:text-[#0047FF]"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to all team members</span>
          </Link>

          <div className="flex flex-wrap items-center gap-5 text-xs font-mono">
            {otherMembers.map((other) => (
              <Link
                key={other.slug}
                to={`/team/${other.slug}`}
                className="text-[#4A4F57] hover:text-[#0047FF]"
              >
                {other.name} · {other.role} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
