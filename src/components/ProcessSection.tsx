import React, { useState } from 'react';
import { siteConfig } from '../data/siteConfig';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const steps = siteConfig.processSteps;
  const activeStep = steps[activeIndex];

  return (
    <div className="pt-10 space-y-10">
      {/* Continuous stepped rail */}
      <div
        role="tablist"
        aria-label="Studio process stages"
        className="grid grid-cols-1 md:grid-cols-5 border border-[#E2E0D8] bg-[#FDFCF9]"
      >
        {steps.map((step, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={step.number}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={`process-panel-${step.number}`}
              onClick={() => setActiveIndex(idx)}
              className={`relative text-left p-5 sm:p-6 border-b md:border-b-0 md:border-r last:border-b-0 last:border-r-0 border-[#E2E0D8] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0047FF] ${
                isActive ? 'bg-[#0E1014] text-[#F7F6F2]' : 'hover:bg-[#F7F6F2] text-[#0E1014]'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-[#60A5FA]' : 'text-[#0047FF]'
                  }`}
                >
                  {step.number}
                </span>
                {idx < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`hidden md:inline font-mono text-xs ${
                      isActive ? 'text-[#8B93A1]' : 'text-[#B5B1A6]'
                    }`}
                  >
                    →
                  </span>
                )}
              </div>
              <p className="font-display text-lg font-semibold tracking-tight">{step.title}</p>
              <p
                className={`mt-1.5 text-xs leading-relaxed ${
                  isActive ? 'text-[#C8CDD6]' : 'text-[#6C727D]'
                }`}
              >
                {step.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Synchronized active step detail */}
      <div
        id={`process-panel-${activeStep.number}`}
        role="tabpanel"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 border-b border-[#E2E0D8]"
      >
        <div className="lg:col-span-4 flex items-baseline gap-4">
          <span className="font-mono text-3xl font-medium tabular-nums text-[#0047FF]">
            {activeStep.number}
          </span>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6C727D]">
              Active Stage
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#0E1014]">
              {activeStep.title}
            </h3>
          </div>
        </div>
        <div className="lg:col-span-8 max-w-2xl">
          <p className="text-base sm:text-lg text-[#4A4F57] leading-relaxed">
            {activeStep.description}
          </p>
        </div>
      </div>
    </div>
  );
}
