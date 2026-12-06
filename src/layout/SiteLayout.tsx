import React from 'react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { useScrollToTop } from '../hooks/useScrollToTop';

export function SiteLayout({ children }: { children: React.ReactNode }) {
  useScrollToTop();

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#0E1014]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0E1014] focus:text-[#F7F6F2] focus:text-xs font-mono"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
