import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BEFORE_AFTER_DEMOS } from '../data/beforeAfter';

export function BeforeAfterSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(52);

  const activeItem = BEFORE_AFTER_DEMOS[activeIndex];

  return (
    <div className="space-y-6">
      {/* Interactive scenario tabs */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-[#C5D8DF] bg-[#F7F8F6] p-1">
          {BEFORE_AFTER_DEMOS.map((demo, index) => (
            <button
              key={demo.id}
              type="button"
              onClick={() => {
                setActiveIndex(index);
                setPosition(52);
              }}
              className={`min-h-10 rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                activeIndex === index
                  ? 'bg-[#142B3B] text-white'
                  : 'text-[#64717A] hover:text-[#142B3B]'
              }`}
            >
              {demo.title}
            </button>
          ))}
        </div>

        <p className="text-xs font-medium text-[#64717A]">
          Demonstration Showcase · Drag slider to compare
        </p>
      </div>

      {/* Comparison viewport */}
      <div className="overflow-hidden rounded-xl border border-[#C5D8DF] bg-white">
        <div className="relative aspect-[16/9] max-h-[500px] w-full select-none overflow-hidden bg-[#EBF1F4]">
          {/* After layer (full width underneath) */}
          <img
            src={activeItem.afterImage}
            alt={activeItem.afterLabel}
            className="h-full w-full object-cover"
          />

          {/* Before layer (clipped by slider position) */}
          <div
            className="absolute inset-y-0 left-0 overflow-hidden"
            style={{ width: `${position}%` }}
          >
            <img
              src={activeItem.beforeImage}
              alt={activeItem.beforeLabel}
              className="h-full w-full max-w-none object-cover brightness-90 contrast-75 saturate-50 blur-[1.5px]"
              style={{ width: `${10000 / Math.max(position, 1)}%` }}
            />
            <div className="pointer-events-none absolute inset-0 bg-[#8FA1AB]/22" />
          </div>

          {/* Divider line & handle */}
          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#142B3B]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#142B3B] text-white shadow-md">
              <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>

          {/* Accessible range input */}
          <input
            type="range"
            min={5}
            max={95}
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label={`Before and after comparison slider for ${activeItem.title}`}
            className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
          />

          {/* Corner captions */}
          <div className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-[#142B3B]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs">
            {activeItem.beforeLabel}
          </div>
          <div className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#142B3B] shadow-xs">
            {activeItem.afterLabel}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-[#E6ECEF] bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-medium text-[#6F9FB5]">{activeItem.serviceCategory}</div>
            <p className="mt-0.5 text-sm text-[#64717A]">{activeItem.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
