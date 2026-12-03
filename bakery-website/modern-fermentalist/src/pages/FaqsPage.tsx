import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBakery } from '@/context/BakeryContext';
import type { FaqItem } from '@/types/bakery';

const FAQ_CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'Ordering',
  'Pickup',
  'Payment & Cancellations',
  'Bread & Care',
];

export function FaqsPage() {
  const { faqs } = useBakery();
  const [activeCategory, setActiveCategory] = useState<'All' | FaqItem['category']>('All');
  const [openId, setOpenId] = useState<string>(faqs[0]?.id ?? '');

  const visibleFaqs =
    activeCategory === 'All'
      ? faqs
      : faqs.filter((item) => item.category === activeCategory);

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-10">
      <div className="space-y-3 pb-8 border-b border-[#2A1E17]/10">
        <p className="text-xs text-[#7C685A]">Help & Bakery Guide</p>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2A1E17]">
          Frequently Asked Questions
        </h1>
        <p className="text-sm sm:text-base text-[#5C473B] leading-relaxed">
          Everything you need to know about our Bread Drop schedule, Staten Island porch pickup,
          payment methods, cancellations, and keeping your sourdough fresh.
        </p>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap">
        {FAQ_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeCategory === cat
                ? 'bg-[#2A1E17] text-[#FAF7F2]'
                : 'bg-[#F3ECE1] text-[#5C473B] hover:bg-[#E8DEC9] hover:text-[#2A1E17]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="divide-y divide-[#2A1E17]/10 border-y border-[#2A1E17]/10">
        {visibleFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className="py-5">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : faq.id)}
                aria-expanded={isOpen}
                className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left"
              >
                <div>
                  <span className="text-[11px] text-[#7C685A] block mb-1">{faq.category}</span>
                  <span className="font-serif text-lg sm:text-xl text-[#2A1E17]">
                    {faq.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#5C473B] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <p className="mt-3 text-sm text-[#5C473B] leading-relaxed pr-0 sm:pr-8">
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-[#F3ECE1] border border-[#2A1E17]/10 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-serif text-xl text-[#2A1E17]">Still have a question?</p>
          <p className="text-sm text-[#5C473B] mt-1">
            Send us a note and Nora will get back to you between bakes.
          </p>
        </div>
        <Link
          to="/contact"
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2A1E17] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2E24] transition-colors whitespace-nowrap shrink-0"
        >
          Contact Us
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
