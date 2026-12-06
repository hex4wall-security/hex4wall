import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BrandLogo } from '../components/BrandLogo';
import { ContactForm } from '../components/ContactForm';

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact — Hexawall Security',
    description:
      'Start a project with Hexawall Security. Share what you are building, testing, or looking to secure from anywhere in the world.',
  });

  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.contactEmail}`;
    }
  };

  return (
    <div>
      <section className="border-b border-[#E2E0D8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-16 sm:pb-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

          <div className="max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0047FF]">
              Start a Project
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#0E1014] [text-wrap:balance]">
              Have something worth building?
            </h1>
            <p className="text-lg text-[#4A4F57] leading-relaxed">
              Tell us what you&rsquo;re building, testing, or trying to improve. We collaborate
              remotely with teams anywhere in the world.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-8">
            <ContactForm />
          </div>

          {/* Direct channels & official brand mark */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="border border-[#E2E0D8] bg-[#FDFCF9] p-6 sm:p-7 space-y-6">
              <div className="pb-5 border-b border-[#E2E0D8] flex items-center justify-between gap-4">
                <BrandLogo variant="full-dark" className="h-14!" />
              </div>

              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
                  Direct Email
                </p>
                <div className="flex items-center justify-between gap-3 pt-1">
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="text-sm font-medium text-[#0E1014] hover:text-[#0047FF] break-all"
                  >
                    {siteConfig.contactEmail}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono border border-[#D8D5CB] bg-[#F7F6F2] hover:border-[#0E1014] cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check size={12} aria-hidden="true" className="text-[#0047FF]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2E0D8] space-y-2 text-sm">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
                  International Availability
                </p>
                <p className="text-[#0E1014] font-medium">{siteConfig.availability}</p>
                <p className="text-xs text-[#4A4F57] leading-relaxed">
                  Remote engagement across USA, UK, UAE, Europe, and global timezones.
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2E0D8] space-y-2 text-sm">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
                  What Happens Next
                </p>
                <ol className="space-y-2 text-xs text-[#4A4F57] leading-relaxed list-decimal list-inside">
                  <li>We review your project context within one business day.</li>
                  <li>We schedule a concise scope call or clarify details asynchronously.</li>
                  <li>You receive a clear written scope, timeline, and engagement terms.</li>
                </ol>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
