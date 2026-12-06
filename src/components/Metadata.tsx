import React from 'react';

interface MetadataProps {
  items: string[];
  dark?: boolean;
  mono?: boolean;
  className?: string;
}

export function Metadata({ items, dark = false, mono = false, className = '' }: MetadataProps) {
  const cleanItems = items.filter(Boolean);
  if (cleanItems.length === 0) return null;

  return (
    <div
      className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs ${
        mono ? 'font-mono tabular-nums' : ''
      } ${dark ? 'text-[#9CA3B0]' : 'text-[#6C727D]'} ${className}`}
    >
      {cleanItems.map((item, index) => (
        <React.Fragment key={`${item}-${index}`}>
          {index > 0 && (
            <span aria-hidden="true" className="opacity-45">
              /
            </span>
          )}
          <span>{item}</span>
        </React.Fragment>
      ))}
    </div>
  );
}
