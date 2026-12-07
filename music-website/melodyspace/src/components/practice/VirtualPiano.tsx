import { useCallback, useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { playChord, playPianoNote } from '@/src/utils/audio';

interface PianoKey {
  note: string;
  freq: number;
  isBlack: boolean;
  shortcut?: string;
}

const PIANO_KEYS: PianoKey[] = [
  { note: 'C4', freq: 261.63, isBlack: false, shortcut: 'A' },
  { note: 'C#4', freq: 277.18, isBlack: true, shortcut: 'W' },
  { note: 'D4', freq: 293.66, isBlack: false, shortcut: 'S' },
  { note: 'D#4', freq: 311.13, isBlack: true, shortcut: 'E' },
  { note: 'E4', freq: 329.63, isBlack: false, shortcut: 'D' },
  { note: 'F4', freq: 349.23, isBlack: false, shortcut: 'F' },
  { note: 'F#4', freq: 369.99, isBlack: true, shortcut: 'T' },
  { note: 'G4', freq: 392.0, isBlack: false, shortcut: 'G' },
  { note: 'G#4', freq: 415.3, isBlack: true, shortcut: 'Y' },
  { note: 'A4', freq: 440.0, isBlack: false, shortcut: 'H' },
  { note: 'A#4', freq: 466.16, isBlack: true, shortcut: 'U' },
  { note: 'B4', freq: 493.88, isBlack: false, shortcut: 'J' },
  { note: 'C5', freq: 523.25, isBlack: false, shortcut: 'K' },
  { note: 'C#5', freq: 554.37, isBlack: true, shortcut: 'O' },
  { note: 'D5', freq: 587.33, isBlack: false, shortcut: 'L' },
  { note: 'D#5', freq: 622.25, isBlack: true, shortcut: 'P' },
  { note: 'E5', freq: 659.25, isBlack: false },
  { note: 'F5', freq: 698.46, isBlack: false },
  { note: 'F#5', freq: 739.99, isBlack: true },
  { note: 'G5', freq: 783.99, isBlack: false },
  { note: 'G#5', freq: 830.61, isBlack: true },
  { note: 'A5', freq: 880.0, isBlack: false },
  { note: 'A#5', freq: 932.33, isBlack: true },
  { note: 'B5', freq: 987.77, isBlack: false },
  { note: 'C6', freq: 1046.5, isBlack: false },
];

const QUICK_VOICINGS = [
  { name: 'C Major', notes: ['C4', 'E4', 'G4'] },
  { name: 'A Minor', notes: ['A4', 'C5', 'E5'] },
  { name: 'F Major 7', notes: ['F4', 'A4', 'C5', 'E5'] },
  { name: 'G Dominant 7', notes: ['G4', 'B4', 'D5', 'F5'] },
];

export function VirtualPiano() {
  const [activeNotes, setActiveNotes] = useState<string[]>([]);
  const [lastPlayed, setLastPlayed] = useState<string[]>([]);
  const [showLabels, setShowLabels] = useState(true);
  const [sustainLong, setSustainLong] = useState(true);

  const triggerNote = useCallback(
    (key: PianoKey) => {
      playPianoNote(key.freq, sustainLong ? 1.4 : 0.65);
      setActiveNotes((prev) => (prev.includes(key.note) ? prev : [...prev, key.note]));
      setLastPlayed((prev) => [key.note, ...prev].slice(0, 8));
      window.setTimeout(() => {
        setActiveNotes((prev) => prev.filter((n) => n !== key.note));
      }, 260);
    },
    [sustainLong]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.repeat ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      const match = PIANO_KEYS.find(
        (k) => k.shortcut && k.shortcut.toLowerCase() === e.key.toLowerCase()
      );
      if (match) {
        triggerNote(match);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggerNote]);

  const handlePlayVoicing = (notes: string[]) => {
    const matchedKeys = PIANO_KEYS.filter((k) => notes.includes(k.note));
    playChord(matchedKeys.map((k) => k.freq), true);
    setActiveNotes(notes);
    setLastPlayed((prev) => [...notes.slice().reverse(), ...prev].slice(0, 8));
    window.setTimeout(() => {
      setActiveNotes([]);
    }, 650);
  };

  const whiteKeys = PIANO_KEYS.filter((k) => !k.isBlack);

  // Map each black key to the white-key index immediately preceding it
  const blackKeyPositions: Array<{ key: PianoKey; whiteIndex: number }> = [];
  let whiteIdx = -1;
  PIANO_KEYS.forEach((k) => {
    if (!k.isBlack) {
      whiteIdx += 1;
    } else {
      blackKeyPositions.push({ key: k, whiteIndex: whiteIdx });
    }
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E5E0D6] bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-serif text-xl font-medium text-[#102D26]">
            Studio Virtual Piano (C4 – C6)
          </h2>
          <p className="mt-1 text-xs text-[#555E58]">
            Click any key or play with your computer keyboard (keys A through L for white notes; W, E, T, Y, U for sharps).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setSustainLong((v) => !v)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              sustainLong
                ? 'border-[#102D26] bg-[#102D26] text-[#F8F5EF]'
                : 'border-[#E5E0D6] bg-[#F8F5EF] text-[#202722]'
            }`}
          >
            Sustain Pedal: {sustainLong ? 'On' : 'Off'}
          </button>
          <button
            type="button"
            onClick={() => setShowLabels((v) => !v)}
            className="rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3 py-1.5 text-xs font-medium text-[#202722] hover:border-[#102D26]"
          >
            {showLabels ? 'Hide Note Labels' : 'Show Note Labels'}
          </button>
        </div>
      </div>

      {/* Playable 2-Octave Keyboard */}
      <div className="overflow-x-auto rounded-2xl border border-[#1A4238] bg-[#102D26] p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#DCE7DD]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[#DCE7DD]/70">Audition voicing:</span>
            {QUICK_VOICINGS.map((v) => (
              <button
                key={v.name}
                type="button"
                onClick={() => handlePlayVoicing(v.notes)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE7DD]/25 bg-[#1A4238] px-2.5 py-1 text-xs text-[#F8F5EF] hover:border-[#C47B50]"
              >
                <Volume2 className="h-3 w-3 text-[#C47B50]" />
                {v.name}
              </button>
            ))}
          </div>
          <div className="font-mono text-xs text-[#DCE7DD]/80 tabular-nums">
            Recent notes: {lastPlayed.length > 0 ? lastPlayed.join(' · ') : 'Play a key'}
          </div>
        </div>

        <div className="relative mx-auto h-52 min-w-[680px] select-none rounded-xl bg-[#0A1E19] p-2">
          {/* White keys */}
          <div className="grid h-full grid-cols-15 gap-0.5" style={{ gridTemplateColumns: `repeat(${whiteKeys.length}, minmax(0, 1fr))` }}>
            {whiteKeys.map((k) => {
              const pressed = activeNotes.includes(k.note);
              return (
                <button
                  key={k.note}
                  type="button"
                  onMouseDown={() => triggerNote(k)}
                  aria-label={`Play ${k.note}`}
                  className={`relative flex h-full flex-col items-center justify-end rounded-b-lg border border-[#D8D1C5] pb-3 transition-colors ${
                    pressed
                      ? 'bg-[#DCE7DD] text-[#102D26]'
                      : 'bg-[#F8F5EF] text-[#555E58] hover:bg-white'
                  }`}
                >
                  {showLabels && (
                    <span className="font-mono text-[11px] font-medium">
                      {k.note}
                    </span>
                  )}
                  {k.shortcut && (
                    <span className="mt-0.5 text-[10px] text-[#555E58]/70">
                      {k.shortcut}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Black keys positioned accurately between white keys */}
          {blackKeyPositions.map(({ key: k, whiteIndex }) => {
            const leftPercent = ((whiteIndex + 0.68) / whiteKeys.length) * 100;
            const widthPercent = (0.64 / whiteKeys.length) * 100;
            const pressed = activeNotes.includes(k.note);
            return (
              <button
                key={k.note}
                type="button"
                onMouseDown={(e) => {
                  e.stopPropagation();
                  triggerNote(k);
                }}
                aria-label={`Play ${k.note}`}
                style={{ left: `${leftPercent}%`, width: `${widthPercent}%` }}
                className={`absolute top-2 z-10 flex h-[58%] flex-col items-center justify-end rounded-b-md border border-[#0A1E19] pb-2 text-[10px] font-mono transition-colors ${
                  pressed
                    ? 'bg-[#C47B50] text-[#F8F5EF]'
                    : 'bg-[#202722] text-[#DCE7DD]/80 hover:bg-[#313B34]'
                }`}
              >
                {showLabels && <span>{k.note.replace('4', '').replace('5', '')}</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
