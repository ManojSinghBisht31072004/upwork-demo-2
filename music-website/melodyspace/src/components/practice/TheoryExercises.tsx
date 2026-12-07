import { useState } from 'react';
import { Check, RotateCcw, Volume2, X } from 'lucide-react';
import { THEORY_EXERCISES } from '@/src/data/mockData';
import { playChord, playIntervalSequence } from '@/src/utils/audio';

export function TheoryExercises() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const current = THEORY_EXERCISES[index];

  const handlePlayAudio = () => {
    if (!current.audioNotes) return;
    if (current.topic === 'Chords') {
      playChord(current.audioNotes, true);
    } else {
      playIntervalSequence(current.audioNotes);
    }
  };

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= THEORY_EXERCISES.length) {
      setCompleted(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="rounded-xl border border-[#E5E0D6] bg-white p-8 text-center max-w-2xl">
        <p className="text-xs font-medium text-[#C47B50]">Exercise Complete</p>
        <h2 className="mt-2 font-serif text-3xl font-medium text-[#102D26] tabular-nums">
          {score} / {THEORY_EXERCISES.length} Correct
        </h2>
        <p className="mt-2 text-sm text-[#555E58]">
          Consistent five-minute ear training builds instant harmonic intuition at your instrument.
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#102D26] px-5 py-2.5 text-sm font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
        >
          <RotateCcw className="h-4 w-4" />
          Practice Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl rounded-xl border border-[#E5E0D6] bg-white p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between border-b border-[#EFEAE0] pb-4 text-xs text-[#555E58]">
        <span>
          <strong className="text-[#C47B50] font-medium">{current.topic}</strong> · Question{' '}
          <span className="font-mono tabular-nums">
            {index + 1} / {THEORY_EXERCISES.length}
          </span>
        </span>
        <span className="font-mono tabular-nums">
          Score: <strong className="text-[#102D26]">{score}</strong>
        </span>
      </div>

      <div>
        <h2 className="font-serif text-xl font-medium text-[#102D26] leading-snug">
          {current.prompt}
        </h2>

        {current.audioNotes && (
          <button
            type="button"
            onClick={handlePlayAudio}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#102D26] px-4 py-2.5 text-xs font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
          >
            <Volume2 className="h-4 w-4 text-[#C47B50]" />
            Play Audio Prompt
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {current.options.map((opt, idx) => {
          const isPicked = selected === idx;
          const isCorrect = idx === current.correctIndex;
          let classes =
            'border-[#E5E0D6] bg-[#F8F5EF] text-[#202722] hover:border-[#102D26]';
          if (selected !== null) {
            if (isCorrect) {
              classes = 'border-[#102D26] bg-[#DCE7DD] text-[#102D26]';
            } else if (isPicked) {
              classes = 'border-[#9B3B2E] bg-[#FCECE9] text-[#9B3B2E]';
            } else {
              classes = 'border-[#EFEAE0] bg-white text-[#555E58]';
            }
          }

          return (
            <button
              key={opt}
              type="button"
              disabled={selected !== null}
              onClick={() => handleSelect(idx)}
              className={`flex items-center justify-between rounded-lg border px-4 py-3.5 text-left text-sm font-medium transition-colors ${classes}`}
            >
              <span>{opt}</span>
              {selected !== null && isCorrect && <Check className="h-4 w-4 shrink-0" />}
              {selected !== null && isPicked && !isCorrect && <X className="h-4 w-4 shrink-0" />}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-[#202722]">
            <p className="font-semibold text-[#102D26]">
              {selected === current.correctIndex ? 'Correct' : 'Not quite'}
            </p>
            <p className="mt-1 text-xs text-[#555E58] leading-relaxed">{current.explanation}</p>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="rounded-lg bg-[#C47B50] px-4 py-2 text-xs font-medium text-[#F8F5EF] hover:bg-[#A86239] whitespace-nowrap shrink-0"
          >
            {index + 1 >= THEORY_EXERCISES.length ? 'Finish Exercise' : 'Next Question'}
          </button>
        </div>
      )}
    </div>
  );
}
