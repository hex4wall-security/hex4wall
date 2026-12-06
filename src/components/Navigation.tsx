import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#F7F6F2]/98 border-[#D8D5CB] backdrop-blur-md'
          : 'bg-[#F7F6F2]/92 border-[#E2E0D8] backdrop-blur-sm'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Official emblem + clean single-line wordmark */}
        <Link
          to="/"
          aria-label="Hexawall Security Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0047FF]"
        >
          <BrandLogo variant="header" />
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {siteConfig.navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `group relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0047FF] ${
                  isActive ? 'text-[#0047FF]' : 'text-[#4A4F57] hover:text-[#0E1014]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'nav-active-underline'}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0047FF]"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0E1014] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu control */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#0E1014] text-[#F7F6F2] hover:bg-[#0047FF] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047FF]"
          >
            <span>Start a Project</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-editorial-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center gap-2.5 px-3 py-2 min-h-[44px] min-w-[44px] text-xs font-mono uppercase tracking-[0.1em] text-[#0E1014] border border-[#D8D5CB] bg-[#FDFCF9] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047FF]"
          >
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
            <span aria-hidden="true" className="flex flex-col gap-1 w-3.5">
              <span
                className={`h-[1.5px] w-full bg-[#0E1014] transition-transform duration-200 ${
                  mobileOpen ? 'translate-y-[2.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`h-[1.5px] w-full bg-[#0E1014] transition-transform duration-200 ${
                  mobileOpen ? '-translate-y-[3px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile full-screen editorial drawer */}
      {mobileOpen && (
        <div
          id="mobile-editorial-menu"
          className="md:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-[#F7F6F2] border-t border-[#E2E0D8] overflow-y-auto"
        >
          <div className="px-5 py-8 flex flex-col justify-between min-h-full">
            <nav
              aria-label="Mobile navigation"
              className="divide-y divide-[#E2E0D8] border-y border-[#E2E0D8]"
            >
              {[
                { num: '01', label: 'Services', to: '/services' },
                { num: '02', label: 'Work', to: '/work' },
                { num: '03', label: 'About', to: '/about' },
                { num: '04', label: 'Team', to: '/team' },
                { num: '05', label: 'Insights', to: '/insights' },
                { num: '06', label: 'FAQ', to: '/faq' },
              ].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-4 min-h-[52px] ${
                      isActive ? 'text-[#0047FF]' : 'text-[#0E1014]'
                    }`
                  }
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#6C727D] tabular-nums">{link.num}</span>
                    <span className="font-display text-2xl font-semibold tracking-tight">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight size={18} aria-hidden="true" className="text-[#6C727D]" />
                </NavLink>
              ))}
            </nav>

            <div className="pt-8 space-y-6">
              <Link
                to="/contact"
                className="flex items-center justify-between w-full px-5 py-4 bg-[#0E1014] text-[#F7F6F2] font-medium text-sm min-h-[48px]"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E2E0D8] text-xs text-[#6C727D]">
                <div>
                  <p className="font-mono uppercase tracking-[0.08em] mb-1">Status</p>
                  <p className="text-[#0E1014]">{siteConfig.availability}</p>
                </div>
                <div>
                  <p className="font-mono uppercase tracking-[0.08em] mb-1">Location</p>
                  <p className="text-[#0E1014]">{siteConfig.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
