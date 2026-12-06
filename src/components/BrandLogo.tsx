import React from 'react';

interface BrandLogoProps {
  variant?: 'header' | 'full-dark' | 'full-light' | 'mark-dark' | 'mark-light';
  className?: string;
}

export function BrandLogo({ variant = 'header', className = '' }: BrandLogoProps) {
  if (variant === 'full-dark') {
    return (
      <img
        src="/assets/brand/hexawall-logo-dark.png"
        alt="Hexawall Security"
        className={`h-16 w-auto object-contain select-none ${className}`}
      />
    );
  }

  if (variant === 'full-light') {
    return (
      <img
        src="/assets/brand/hexawall-logo-light.png"
        alt="Hexawall Security"
        className={`h-20 w-auto object-contain select-none ${className}`}
      />
    );
  }

  if (variant === 'mark-dark') {
    return (
      <img
        src="/assets/brand/hexawall-mark-dark.png"
        alt="Hexawall Security emblem"
        className={`h-7 w-auto object-contain select-none ${className}`}
      />
    );
  }

  if (variant === 'mark-light') {
    return (
      <img
        src="/assets/brand/hexawall-mark-light.png"
        alt="Hexawall Security emblem"
        className={`h-7 w-auto object-contain select-none ${className}`}
      />
    );
  }

  // Default header lockup: official shield mark + crisp single-line wordmark
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <img
        src="/assets/brand/hexawall-mark-dark.png"
        alt=""
        aria-hidden="true"
        className="h-6 sm:h-7 w-auto object-contain select-none"
      />
      <span className="font-display text-sm sm:text-base font-bold tracking-[-0.025em] text-[#0E1014]">
        HEXAWALL
      </span>
    </span>
  );
}
