import React from 'react';

interface SectionHeaderProps {
  number?: string;
  label: string;
  title: string;
  description?: string;
  dark?: boolean;
  className?: string;
  action?: React.ReactNode;
}

export function SectionHeader({
  number,
  label,
  title,
  description,
  dark = false,
  className = '',
  action,
}: SectionHeaderProps) {
  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pb-8 border-b ${
        dark ? 'border-[#242933]' : 'border-[#E2E0D8]'
      } ${className}`}
    >
      <div className="lg:col-span-4 flex items-start gap-3">
        {number && (
          <span
            className={`font-mono text-xs tabular-nums pt-0.5 ${
              dark ? 'text-[#8B93A1]' : 'text-[#6C727D]'
            }`}
          >
            {number}
          </span>
        )}
        <span
          className={`text-xs font-medium tracking-[0.12em] uppercase ${
            dark ? 'text-[#A0A8B5]' : 'text-[#4A4F57]'
          }`}
        >
          {label}
        </span>
      </div>

      <div className="lg:col-span-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <h2
            className={`font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] [text-wrap:balance] ${
              dark ? 'text-[#F7F6F2]' : 'text-[#0E1014]'
            }`}
          >
            {title}
          </h2>
          {description && (
            <p
              className={`text-base leading-relaxed ${
                dark ? 'text-[#B2B9C5]' : 'text-[#4A4F57]'
              }`}
            >
              {description}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}
