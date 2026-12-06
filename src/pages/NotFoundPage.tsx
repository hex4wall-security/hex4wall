import React from 'react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Button } from '../components/Button';

export function NotFoundPage() {
  useDocumentMeta({
    title: '404 — Page Not Found | Hexawall Security',
    description: 'The requested page does not exist on Hexawall Security.',
  });

  return (
    <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-36">
      <div className="max-w-2xl space-y-8">
        <p className="font-mono text-sm tabular-nums text-[#0047FF]">404</p>
        <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[1.06] text-[#0E1014] [text-wrap:balance]">
          The requested page doesn&rsquo;t exist.
        </h1>
        <p className="text-base sm:text-lg text-[#4A4F57] leading-relaxed">
          The route may have moved or the URL may contain a typo.
        </p>
        <div className="pt-2 flex flex-wrap gap-4">
          <Button to="/" variant="primary" size="lg">
            Return to home
          </Button>
          <Button to="/services" variant="secondary" size="lg">
            View services
          </Button>
        </div>
      </div>
    </section>
  );
}
