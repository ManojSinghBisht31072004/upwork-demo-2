import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQItem } from '@/types';

export function FaqAccordion({ items }: { items: FAQItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#E7E0D5] border-t border-b border-[#E7E0D5]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-5">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-start justify-between gap-6 text-left group cursor-pointer"
            >
              <div>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[#A58B68] mb-1">
                  {item.topic}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#242421] group-hover:text-[#A58B68] transition-colors">
                  {item.question}
                </h3>
              </div>
              <span className="mt-2 p-1 text-[#242421]/70 shrink-0">
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            {isOpen && (
              <div className="pt-3 pr-8 max-w-3xl text-sm sm:text-base text-[#242421]/80 leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
