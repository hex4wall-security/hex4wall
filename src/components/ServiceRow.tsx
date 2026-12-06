import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { ServiceItem } from '../types/content';

interface ServiceRowProps {
  service: ServiceItem;
  defaultExpanded?: boolean;
}

export function ServiceRow({ service, defaultExpanded = false }: ServiceRowProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <article className="border-t border-[#E2E0D8] last:border-b transition-colors duration-200 hover:bg-[#FDFCF9]">
      <div className="py-7 sm:py-9 px-1 sm:px-2 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
        {/* Index + Pillar */}
        <div className="lg:col-span-2 flex items-baseline gap-4">
          <span className="font-mono text-sm tabular-nums text-[#0047FF] font-medium">
            {service.number}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#6C727D]">
            {service.pillar}
          </span>
        </div>

        {/* Service title */}
        <div className="lg:col-span-4">
          <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#0E1014]">
            <Link
              to={`/services/${service.slug}`}
              className="hover:text-[#0047FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0047FF]"
            >
              {service.title}
            </Link>
          </h3>
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <p className="text-sm sm:text-base text-[#4A4F57] leading-relaxed">{service.summary}</p>
        </div>

        {/* Controls */}
        <div className="lg:col-span-2 flex lg:justify-end items-center gap-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls={`service-panel-${service.id}`}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-[#0E1014] border border-[#D8D5CB] bg-[#F7F6F2] hover:border-[#0E1014] transition-colors cursor-pointer whitespace-nowrap min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047FF]"
          >
            {expanded ? (
              <>
                <Minus size={13} aria-hidden="true" />
                <span>Less</span>
              </>
            ) : (
              <>
                <Plus size={13} aria-hidden="true" />
                <span>Details</span>
              </>
            )}
          </button>

          <Link
            to={`/services/${service.slug}`}
            aria-label={`View full details for ${service.title}`}
            className="inline-flex items-center justify-center w-9 h-9 border border-[#D8D5CB] text-[#0E1014] hover:border-[#0047FF] hover:text-[#0047FF] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047FF]"
          >
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Expandable architectural detail panel */}
      {expanded && (
        <div
          id={`service-panel-${service.id}`}
          className="pb-9 pt-2 px-1 sm:px-2 grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-dashed border-[#E2E0D8]"
        >
          <div className="lg:col-start-3 lg:col-span-4 space-y-3 pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
              Core Capabilities
            </p>
            <ul className="space-y-2 text-sm text-[#4A4F57]">
              {service.capabilities.slice(0, 4).map((cap) => (
                <li key={cap} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="text-[#0047FF] font-mono text-xs pt-0.5">
                    —
                  </span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3 pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
              Typical Use Cases
            </p>
            <ul className="space-y-2 text-sm text-[#4A4F57]">
              {service.useCases.slice(0, 3).map((useCase) => (
                <li key={useCase} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="text-[#6C727D] font-mono text-xs pt-0.5">
                    —
                  </span>
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 flex flex-col justify-end lg:items-end pt-4 gap-3">
            <Link
              to={`/services/${service.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0047FF] hover:underline underline-offset-4 whitespace-nowrap"
            >
              <span>Inspect scope</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <Link
              to={`/contact?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#0E1014] hover:text-[#0047FF] whitespace-nowrap"
            >
              <span>Discuss this service →</span>
            </Link>
          </div>
        </div>
      )}
    </article>
  );
}
