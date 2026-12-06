import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.contactEmail}`;
    }
  };

  return (
    <footer className="bg-[#F7F6F2] border-t border-[#E2E0D8] text-[#0E1014]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#E2E0D8]">
          {/* Brand column with official emblem + lockup */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-3">
              <Link
                to="/"
                aria-label="Hexawall Security Home"
                className="inline-flex items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0047FF]"
              >
                <BrandLogo variant="mark-dark" className="h-10!" />
                <div>
                  <span className="font-display text-lg font-bold tracking-[-0.02em] text-[#0E1014] block leading-tight">
                    {siteConfig.brandName}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#0047FF] block mt-0.5">
                    {siteConfig.tagline}
                  </span>
                </div>
              </Link>
            </div>
            <p className="text-sm text-[#4A4F57] leading-relaxed max-w-sm">
              Independent technology and cybersecurity studio building reliable digital products,
              testing web applications and APIs, and improving practical security.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="text-sm font-medium text-[#0E1014] underline underline-offset-4 hover:text-[#0047FF] transition-colors"
              >
                {siteConfig.contactEmail}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy contact email address"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-[#4A4F57] border border-[#D8D5CB] bg-[#FDFCF9] hover:border-[#0E1014] hover:text-[#0E1014] transition-colors cursor-pointer min-h-[32px]"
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

          {/* Studio navigation */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
              Studio
            </p>
            <ul className="space-y-2.5">
              {siteConfig.footerLinks.studio.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#4A4F57] hover:text-[#0E1014] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Channels & Legal */}
          <div className="lg:col-span-2 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
              Connect
            </p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#4A4F57] hover:text-[#0E1014] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#4A4F57] hover:text-[#0E1014] transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="text-sm text-[#4A4F57] hover:text-[#0E1014] transition-colors"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>

          {/* Scope & Markets */}
          <div className="lg:col-span-2 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
              Practice
            </p>
            <div className="space-y-2 text-xs text-[#4A4F57] font-mono">
              <p>{siteConfig.location}</p>
              <p>{siteConfig.disciplines}</p>
              <p className="pt-2 text-[#6C727D]">USA · UK · UAE · Europe</p>
            </div>
          </div>
        </div>

        {/* Bottom quiet bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#6C727D]">
          <p>{siteConfig.copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            {siteConfig.footerLinks.legal.map((item) => (
              <Link key={item.to} to={item.to} className="hover:text-[#0E1014] transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
