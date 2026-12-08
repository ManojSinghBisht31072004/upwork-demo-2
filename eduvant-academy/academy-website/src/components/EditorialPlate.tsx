import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { ProgramCategory } from '@/src/types';

interface ImageFrameProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  caption?: string;
}

export function ImageFrame({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[16/10]',
  caption,
}: ImageFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`overflow-hidden ${className}`}>
      <div className={`relative w-full overflow-hidden rounded-lg bg-[#EAE6DD] ${aspectClass}`}>
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#0F2342] p-6 text-center text-[#FAF9F6]">
            <BookOpen className="mb-3 h-7 w-7 text-[#C59B43]" aria-hidden="true" />
            <span className="font-display text-lg font-medium">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-slate-600">{caption}</figcaption>
      )}
    </figure>
  );
}

interface ProgramPlateProps {
  category: ProgramCategory;
  plateCode: string;
  shortTitle: string;
}

export function ProgramPlate({ category, plateCode, shortTitle }: ProgramPlateProps) {
  const bgMap: Record<ProgramCategory, string> = {
    'Indian Competitive': 'from-[#0F2342] to-[#18335E]',
    'International Entrance': 'from-[#142A4F] to-[#1F3F73]',
    'English Proficiency': 'from-[#182942] to-[#273E63]',
    'Study Abroad': 'from-[#0B1B34] to-[#1A355E]',
  };

  return (
    <div
      className={`relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-t-lg bg-gradient-to-br ${bgMap[category]} p-6 text-[#FAF9F6]`}
      aria-hidden="true"
    >
      <svg
        className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 opacity-15"
        viewBox="0 0 160 160"
        fill="none"
      >
        <circle cx="80" cy="80" r="64" stroke="#C59B43" strokeWidth="1.5" />
        <circle cx="80" cy="80" r="44" stroke="#FAF9F6" strokeWidth="1" strokeDasharray="4 4" />
        <path d="M16 80H144M80 16V144" stroke="#C59B43" strokeWidth="0.75" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-xs tracking-widest text-[#E6CFA0]">
        <span className="font-mono uppercase">{plateCode}</span>
        <span>{category}</span>
      </div>

      <div className="relative z-10">
        <div className="mb-2 h-px w-10 bg-[#C59B43]" />
        <p className="font-display text-2xl font-medium tracking-tight text-white">
          {shortTitle}
        </p>
      </div>
    </div>
  );
}

interface MonogramPlateProps {
  initials: string;
  subtitle: string;
  accent?: 'navy' | 'ivory';
}

export function MonogramPlate({
  initials,
  subtitle,
  accent = 'navy',
}: MonogramPlateProps) {
  const isNavy = accent === 'navy';
  return (
    <div
      className={`relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-lg border ${
        isNavy
          ? 'border-[#1E3A66] bg-[#0F2342] text-[#FAF9F6]'
          : 'border-[#E4E0D8] bg-[#F3F1EC] text-[#0F2342]'
      } p-6 text-center`}
      aria-hidden="true"
    >
      <div
        className={`flex h-20 w-20 items-center justify-center rounded-full border ${
          isNavy ? 'border-[#C59B43]/60 bg-[#18335E]' : 'border-[#9A742B]/40 bg-white'
        }`}
      >
        <span className="font-display text-2xl font-semibold tracking-wide">
          {initials}
        </span>
      </div>
      <span
        className={`mt-4 text-xs tracking-widest uppercase ${
          isNavy ? 'text-[#E6CFA0]' : 'text-[#9A742B]'
        }`}
      >
        {subtitle}
      </span>
    </div>
  );
}

export function CampusMapSchematic() {
  return (
    <div className="overflow-hidden rounded-lg border border-[#E4E0D8] bg-white">
      <div className="flex items-center justify-between border-b border-[#E4E0D8] bg-[#F3F1EC] px-5 py-3 text-xs text-slate-600">
        <span className="font-medium text-[#0F2342]">Flagship Academic Campus · Richmond Road, Bengaluru</span>
        <span className="font-mono text-[11px] text-slate-500">Illustrative Campus Map</span>
      </div>
      <div className="relative bg-[#FAF9F6] p-6">
        <svg
          viewBox="0 0 680 280"
          className="h-auto w-full rounded border border-[#E4E0D8] bg-[#F6F4EE]"
          role="img"
          aria-label="Illustrative street schematic showing Eduvant Academy Flagship Campus on Richmond Road"
        >
          <path d="M0 90 H680 M0 195 H680" stroke="#DDD7CB" strokeWidth="14" />
          <path d="M180 0 V280 M470 0 V280" stroke="#DDD7CB" strokeWidth="12" />
          <path d="M0 90 H680" stroke="#FAF9F6" strokeWidth="2" strokeDasharray="8 6" />
          <path d="M180 0 V280" stroke="#FAF9F6" strokeWidth="2" strokeDasharray="8 6" />

          <rect x="215" y="112" width="220" height="62" rx="6" fill="#0F2342" />
          <rect x="221" y="118" width="208" height="50" rx="4" stroke="#C59B43" strokeOpacity="0.6" fill="none" />
          <text x="325" y="140" textAnchor="middle" fill="#FAF9F6" fontSize="13" fontWeight="600" fontFamily="Georgia, serif">
            EDUVANT ACADEMY
          </text>
          <text x="325" y="157" textAnchor="middle" fill="#E6CFA0" fontSize="10" fontFamily="sans-serif">
            42 Academic Enclave · Gate 2
          </text>

          <circle cx="96" cy="90" r="7" fill="#9A742B" />
          <text x="96" y="72" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="sans-serif">
            MG Road Metro (8 min)
          </text>

          <circle cx="555" cy="195" r="7" fill="#0F2342" />
          <text x="555" y="177" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="sans-serif">
            Residency Library Hub
          </text>

          <text x="325" y="84" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="sans-serif">
            Richmond Road Corridor
          </text>
          <text x="166" y="245" textAnchor="end" fill="#475569" fontSize="10" fontFamily="sans-serif">
            Brigade Link Ave
          </text>
        </svg>
      </div>
    </div>
  );
}
