import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { ServiceFaq } from '../types';

interface FaqAccordionProps {
  items: ServiceFaq[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#C5D8DF]/70 rounded-xl border border-[#C5D8DF]/80 bg-white">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full min-h-14 items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[#F7F8F6] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#142B3B]"
            >
              <span className="font-display text-base font-semibold text-[#142B3B]">
                {faq.question}
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#C5D8DF] text-[#142B3B]">
                {isOpen ? (
                  <Minus className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Plus className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-1 text-sm leading-relaxed text-[#64717A]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
