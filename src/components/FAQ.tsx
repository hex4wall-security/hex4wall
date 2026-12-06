import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FaqItem } from '../types/content';

interface FAQProps {
  items: FaqItem[];
}

export function FAQ({ items }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="border-t border-[#E2E0D8]">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-btn-${item.id}`;

        return (
          <div key={item.id} className="border-b border-[#E2E0D8]">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full py-5 sm:py-6 px-1 text-left grid grid-cols-12 gap-4 items-center cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047FF]"
              >
                <span className="col-span-2 sm:col-span-1 font-mono text-xs tabular-nums text-[#6C727D]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="col-span-8 sm:col-span-10 font-display text-base sm:text-lg font-medium text-[#0E1014] group-hover:text-[#0047FF] transition-colors">
                  {item.question}
                </span>
                <span className="col-span-2 sm:col-span-1 flex justify-end text-[#6C727D] group-hover:text-[#0E1014]">
                  {isOpen ? (
                    <Minus size={16} aria-hidden="true" />
                  ) : (
                    <Plus size={16} aria-hidden="true" />
                  )}
                </span>
              </button>
            </h3>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="pb-6 px-1 grid grid-cols-12 gap-4"
              >
                <div className="col-span-12 sm:col-start-2 sm:col-span-10 max-w-2xl">
                  <p className="text-sm sm:text-base text-[#4A4F57] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
