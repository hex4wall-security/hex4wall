import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { TeamMember as TeamMemberType } from '../types/content';
import { Metadata } from './Metadata';

interface TeamMemberProps {
  member: TeamMemberType;
  index?: number;
  layout?: 'editorial' | 'compact';
}

export function TeamMember({ member, layout = 'editorial' }: TeamMemberProps) {
  const initials = member.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (layout === 'editorial') {
    return (
      <article className="group border-b border-[#E2E0D8] py-12 sm:py-16 transition-colors duration-200 hover:bg-[#FDFCF9]/60">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Typographic / Portrait Plate */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to={`/team/${member.slug}`}
              aria-label={`Open full profile for ${member.name}`}
              className="block aspect-[4/3] border border-[#E2E0D8] bg-[#FDFCF9] p-6 flex flex-col justify-between editorial-grid-bg transition-colors duration-200 group-hover:border-[#0E1014]"
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-[#6C727D]">
                <span>{member.department}</span>
                <span className="truncate max-w-[160px] text-right">{member.location}</span>
              </div>

              {member.photo ? (
                <img
                  src={member.photo}
                  alt={member.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-end justify-between pt-8">
                  <span className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-[#0E1014] transition-transform duration-200 group-hover:translate-x-1">
                    {initials}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0047FF] inline-flex items-center gap-1">
                    <span>Profile</span>
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              )}
            </Link>

            {/* Verified links */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono pt-1">
              {member.links.linkedin && (
                <a
                  href={member.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#0E1014] hover:text-[#0047FF] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
              {member.links.github && (
                <a
                  href={member.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#0E1014] hover:text-[#0047FF] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
              {member.links.website && (
                <a
                  href={member.links.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#0E1014] hover:text-[#0047FF] transition-colors"
                >
                  <span>Website</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
              {member.links.email && (
                <a
                  href={member.links.email}
                  className="inline-flex items-center gap-1 text-[#0E1014] hover:text-[#0047FF] transition-colors"
                >
                  <span>Email</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Editorial Bio & Verified Qualifications */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="uppercase tracking-[0.12em] text-[#0047FF]">{member.role}</span>
                <span aria-hidden="true" className="text-[#B5B1A6]">
                  /
                </span>
                <span className="text-[#6C727D]">{member.department}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0E1014]">
                <Link
                  to={`/team/${member.slug}`}
                  className="hover:text-[#0047FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0047FF]"
                >
                  {member.name}
                </Link>
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#0E1014] leading-relaxed max-w-2xl">
              {member.biography}
            </p>

            {member.extendedBio && (
              <p className="text-sm sm:text-base text-[#4A4F57] leading-relaxed max-w-2xl">
                {member.extendedBio}
              </p>
            )}

            {/* Verified Credentials & Focus grid */}
            <div className="pt-4 border-t border-[#E2E0D8] grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
                  Core Competencies
                </p>
                <Metadata items={member.skills.slice(0, 5)} />
              </div>

              {(member.certifications?.length || member.education?.length || member.tools?.length) && (
                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
                    {member.education?.length
                      ? 'Education & Credential'
                      : 'Primary Tools'}
                  </p>
                  {member.education?.[0] ? (
                    <div className="text-xs text-[#4A4F57] space-y-1">
                      <p className="font-medium text-[#0E1014]">{member.education[0].degree}</p>
                      <p>{member.education[0].institution}</p>
                      {member.certifications?.[0] && (
                        <p className="text-[#0047FF] pt-0.5">
                          {member.certifications[0].title} — {member.certifications[0].issuer}
                        </p>
                      )}
                    </div>
                  ) : (
                    member.tools && <Metadata items={member.tools} mono />
                  )}
                </div>
              )}
            </div>

            <div className="pt-2">
              <Link
                to={`/team/${member.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0E1014] border-b border-[#0E1014] pb-0.5 hover:text-[#0047FF] hover:border-[#0047FF] transition-colors"
              >
                <span>View full profile</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="py-7 border-b border-[#E2E0D8] grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
      <div className="md:col-span-4 flex items-center gap-4">
        <Link
          to={`/team/${member.slug}`}
          className="w-12 h-12 shrink-0 border border-[#D8D5CB] bg-[#FDFCF9] flex items-center justify-center font-display text-sm font-bold text-[#0E1014] overflow-hidden hover:border-[#0047FF] transition-colors"
        >
          {member.photo ? (
            <img
              src={member.photo}
              alt={member.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            initials
          )}
        </Link>
        <div>
          <h3 className="font-display text-lg font-semibold text-[#0E1014]">
            <Link to={`/team/${member.slug}`} className="hover:text-[#0047FF] transition-colors">
              {member.name}
            </Link>
          </h3>
          <p className="text-xs font-mono text-[#0047FF]">{member.role}</p>
        </div>
      </div>

      <div className="md:col-span-5 space-y-2.5">
        <p className="text-sm text-[#4A4F57] leading-relaxed">{member.biography}</p>
        <Metadata items={member.skills} />
      </div>

      <div className="md:col-span-3 flex md:justify-end flex-wrap gap-4 text-xs font-mono">
        <Link to={`/team/${member.slug}`} className="text-[#0047FF] hover:underline">
          Profile
        </Link>
        {member.links.linkedin && (
          <a
            href={member.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0E1014] hover:text-[#0047FF]"
          >
            LinkedIn
          </a>
        )}
        {member.links.github && (
          <a
            href={member.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0E1014] hover:text-[#0047FF]"
          >
            GitHub
          </a>
        )}
      </div>
    </article>
  );
}
