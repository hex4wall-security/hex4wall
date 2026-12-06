import React from 'react';
import { teamMembers } from '../data/team';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { TeamMember } from '../components/TeamMember';
import { Button } from '../components/Button';
import { Newsletter } from '../components/Newsletter';

export function TeamPage() {
  useDocumentMeta({
    title: 'Team — Hexawall Security',
    description:
      'Meet the practitioners behind Hexawall Security: cybersecurity, software engineering, and technical compliance specialists.',
  });

  // Automatically adapts between editorial monograph spreads (<= 4 members) and structured index (5+ / 20+ members)
  const useCompactIndex = teamMembers.length >= 6;

  return (
    <div>
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-16 sm:pb-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Team' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
                Team
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0E1014] [text-wrap:balance]">
                Practitioners united by precision, verification, and accountability.
              </h1>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <p className="text-sm sm:text-base text-[#4A4F57] leading-relaxed">
                Clients work directly with the specialists conducting the engineering, technical
                calculations, quality assurance, or security analysis.
              </p>
              <p className="font-mono text-xs tabular-nums text-[#6C727D]">
                {teamMembers.length} {teamMembers.length === 1 ? 'Member' : 'Members'} · Remote /
                International
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
          <div className="border-t border-[#E2E0D8]">
            {teamMembers.map((member, index) => (
              <TeamMember
                key={member.id}
                member={member}
                index={index}
                layout={useCompactIndex ? 'compact' : 'editorial'}
              />
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-[#E2E0D8]">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">
                Working Together
              </p>
            </div>
            <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <p className="text-sm sm:text-base text-[#4A4F57] max-w-xl leading-relaxed">
                Need an independent team for web development, QA, API testing, or authorized
                application security? Start a direct conversation.
              </p>
              <Button to="/contact" showArrow>
                Start a Conversation
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
