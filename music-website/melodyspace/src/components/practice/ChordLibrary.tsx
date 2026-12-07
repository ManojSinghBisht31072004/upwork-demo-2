import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { CHORD_LIBRARY } from '@/src/data/mockData';
import type { ChordDefinition } from '@/src/types';
import { playChord } from '@/src/utils/audio';

function GuitarDiagram({ chord }: { chord: ChordDefinition }) {
  const stringLabels = ['E', 'A', 'D', 'G', 'B', 'e'];
  return (
    <svg
      viewBox="0 0 180 156"
      className="h-36 w-40 shrink-0"
      role="img"
      aria-label={`Guitar chord diagram for ${chord.name}`}
    >
      {/* Nut */}
      <rect x="24" y="24" width="132" height="5" rx="1.5" fill="#102D26" />
      {/* 4 Frets */}
      {[1, 2, 3, 4].map((fret) => (
        <line
          key={fret}
          x1="24"
          y1={28 + fret * 26}
          x2="156"
          y2={28 + fret * 26}
          stroke="#D8D1C5"
          strokeWidth="1.5"
        />
      ))}
      {/* 6 Strings */}
      {stringLabels.map((lbl, i) => {
        const x = 24 + i * 26.4;
        const fret = chord.guitarFrets[i];
        return (
          <g key={lbl + i}>
            <line x1={x} y1="28" x2={x} y2="132" stroke="#555E58" strokeWidth={i < 3 ? 1.8 : 1.2} />
            {/* Open / Muted indicator above nut */}
            {fret === -1 && (
              <text x={x} y="17" textAnchor="middle" fontSize="11" fill="#9B3B2E" fontFamily="monospace">
                ×
              </text>
            )}
            {fret === 0 && (
              <circle cx={x} cy="13" r="4.5" fill="none" stroke="#102D26" strokeWidth="1.5" />
            )}
            {fret > 0 && (
              <g>
                <circle cx={x} cy={28 + (fret - 0.5) * 26} r="8.5" fill="#C47B50" />
                <text
                  x={x}
                  y={28 + (fret - 0.5) * 26 + 3.5}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#F8F5EF"
                  fontFamily="monospace"
                >
                  {chord.guitarFingers[i]}
                </text>
              </g>
            )}
            <text x={x} y="149" textAnchor="middle" fontSize="10" fill="#555E58" fontFamily="monospace">
              {lbl}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ChordLibrary() {
  const [qualityFilter, setQualityFilter] = useState<'All' | ChordDefinition['quality']>('All');

  const filtered =
    qualityFilter === 'All'
      ? CHORD_LIBRARY
      : CHORD_LIBRARY.filter((c) => c.quality === qualityFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E5E0D6] bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-serif text-xl font-medium text-[#102D26]">
            Piano & Guitar Chord Reference
          </h2>
          <p className="mt-1 text-xs text-[#555E58]">
            Explore chord notes, open guitar fingerings, and audition every voicing aloud.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['All', 'Major', 'Minor', 'Seventh', 'Suspended'] as const).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setQualityFilter(q)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                qualityFilter === q
                  ? 'bg-[#102D26] text-[#F8F5EF]'
                  : 'border border-[#E5E0D6] bg-[#F8F5EF] text-[#202722] hover:border-[#102D26]'
              }`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((chord) => (
          <div
            key={chord.id}
            className="flex flex-col justify-between gap-4 rounded-xl border border-[#E5E0D6] bg-white p-5 sm:flex-row sm:items-center"
          >
            <div className="space-y-2.5 flex-1">
              <div className="flex items-baseline gap-2.5">
                <span className="font-serif text-2xl font-semibold text-[#102D26]">
                  {chord.symbol}
                </span>
                <span className="text-xs text-[#555E58]">
                  {chord.name} · {chord.quality}
                </span>
              </div>

              <p className="text-xs leading-relaxed text-[#555E58]">
                {chord.description}
              </p>

              <p className="font-mono text-xs text-[#102D26]">
                Piano notes: <span className="text-[#C47B50]">{chord.notes.join(' – ')}</span>
              </p>

              <div className="pt-1 flex gap-2">
                <button
                  type="button"
                  onClick={() => playChord(chord.frequencies, true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#102D26] px-3 py-1.5 text-xs font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Arpeggiate
                </button>
                <button
                  type="button"
                  onClick={() => playChord(chord.frequencies, false)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E0D6] px-3 py-1.5 text-xs font-medium text-[#202722] hover:border-[#102D26]"
                >
                  Block Chord
                </button>
              </div>
            </div>

            <div className="flex justify-center sm:border-l sm:border-[#EFEAE0] sm:pl-4">
              <GuitarDiagram chord={chord} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
