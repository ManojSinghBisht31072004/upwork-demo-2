import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Save } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { INSTRUMENT_CATEGORIES } from '@/src/data/mockData';
import type { InstrumentCategory } from '@/src/types';
import { playMetronomeClick } from '@/src/utils/audio';

export function PracticeTimer() {
  const { currentUser, practiceLogs, logPracticeSession, updateCurrentUserProfile } = useApp();

  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [instrument, setInstrument] = useState<InstrumentCategory>(currentUser.instrumentFocus);
  const [focus, setFocus] = useState('');

  // Built-in studio metronome
  const [bpm, setBpm] = useState(84);
  const [metronomeOn, setMetronomeOn] = useState(false);
  const [beat, setBeat] = useState(0);

  const dailyGoal = currentUser.dailyGoalMinutes || 30;
  const todayMinutes = practiceLogs
    .slice(0, 2)
    .reduce((sum, l) => sum + l.durationMinutes, 0);
  const goalPercent = Math.min(100, Math.round((todayMinutes / dailyGoal) * 100));

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!metronomeOn) return;
    let currentBeat = 0;
    const intervalMs = Math.round((60 / bpm) * 1000);
    const id = window.setInterval(() => {
      playMetronomeClick(currentBeat === 0);
      setBeat(currentBeat);
      currentBeat = (currentBeat + 1) % 4;
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [metronomeOn, bpm]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  const handleSaveSession = (e: React.FormEvent) => {
    e.preventDefault();
    const durationMinutes = Math.max(5, Math.round(seconds / 60) || 15);
    logPracticeSession({
      instrument,
      focus: focus.trim() || `${instrument} repertoire & technique drill`,
      durationMinutes,
    });
    setRunning(false);
    setSeconds(0);
    setFocus('');
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Practice Timer & Metronome */}
      <div className="lg:col-span-7 space-y-6">
        <div className="rounded-xl border border-[#E5E0D6] bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-medium text-[#102D26]">
              Focused Practice Timer
            </h2>
            <span className="text-xs text-[#555E58] tabular-nums">
              Daily goal: {dailyGoal} min
            </span>
          </div>

          <div className="my-6 rounded-xl bg-[#102D26] py-8 text-center text-[#F8F5EF]">
            <p className="font-mono text-5xl font-medium tracking-wider tabular-nums">
              {mins}:{secs}
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C47B50] px-5 py-2.5 text-sm font-medium text-[#F8F5EF] hover:bg-[#A86239]"
              >
                {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {running ? 'Pause' : 'Start Session'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSeconds(0);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7DD]/30 px-4 py-2.5 text-sm text-[#DCE7DD] hover:bg-[#1A4238]"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            </div>
          </div>

          <form onSubmit={handleSaveSession} className="grid grid-cols-1 gap-3 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <label htmlFor="practice-inst" className="block text-xs font-medium text-[#555E58] mb-1">
                Instrument
              </label>
              <select
                id="practice-inst"
                value={instrument}
                onChange={(e) => setInstrument(e.target.value as InstrumentCategory)}
                className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3 py-2 text-sm"
              >
                {INSTRUMENT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-5">
              <label htmlFor="practice-focus" className="block text-xs font-medium text-[#555E58] mb-1">
                Session Focus
              </label>
              <input
                id="practice-focus"
                type="text"
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                placeholder="e.g. Scales, Chopin Prelude mm. 1-12"
                className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-3 flex items-end">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#102D26] px-4 py-2 text-sm font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
              >
                <Save className="h-4 w-4" />
                Log Session
              </button>
            </div>
          </form>
        </div>

        {/* Built-in Studio Metronome */}
        <div className="rounded-xl border border-[#E5E0D6] bg-white p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-lg font-medium text-[#102D26]">
                Studio Metronome
              </h3>
              <p className="text-xs text-[#555E58]">4/4 time with accented downbeat</p>
            </div>
            <span className="font-mono text-2xl font-semibold text-[#102D26] tabular-nums">
              {bpm} BPM
            </span>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <label htmlFor="bpm-slider" className="sr-only">
              Tempo in BPM
            </label>
            <input
              id="bpm-slider"
              type="range"
              min={48}
              max={168}
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="flex-1 accent-[#102D26]"
            />
            <button
              type="button"
              onClick={() => setMetronomeOn((m) => !m)}
              className={`rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap ${
                metronomeOn
                  ? 'bg-[#C47B50] text-[#F8F5EF]'
                  : 'bg-[#102D26] text-[#F8F5EF]'
              }`}
            >
              {metronomeOn ? 'Stop Click' : 'Start Click'}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((b) => (
              <div
                key={b}
                className={`h-2 rounded-full transition-colors ${
                  metronomeOn && beat === b
                    ? b === 0
                      ? 'bg-[#C47B50]'
                      : 'bg-[#102D26]'
                    : 'bg-[#EFEAE0]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right: Daily Goal & Practice History */}
      <div className="lg:col-span-5 space-y-6">
        <div className="rounded-xl border border-[#E5E0D6] bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-medium text-[#102D26]">Daily Practice Goal</h3>
            <select
              aria-label="Daily practice goal minutes"
              value={dailyGoal}
              onChange={(e) => updateCurrentUserProfile({ dailyGoalMinutes: Number(e.target.value) })}
              className="rounded-md border border-[#E5E0D6] bg-[#F8F5EF] px-2.5 py-1 text-xs font-mono"
            >
              <option value={15}>15 min / day</option>
              <option value={30}>30 min / day</option>
              <option value={45}>45 min / day</option>
              <option value={60}>60 min / day</option>
            </select>
          </div>

          <div className="mt-4">
            <div className="flex justify-between text-xs text-[#555E58] mb-1.5 tabular-nums">
              <span>{todayMinutes} min logged recently</span>
              <span className="font-semibold text-[#102D26]">{goalPercent}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
              <div
                className="h-full rounded-full bg-[#102D26] transition-all"
                style={{ width: `${goalPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#E5E0D6] bg-white p-6">
          <h3 className="font-serif text-lg font-medium text-[#102D26] mb-4">
            Recent Practice History
          </h3>
          <ul className="divide-y divide-[#EFEAE0]">
            {practiceLogs.slice(0, 6).map((log) => (
              <li key={log.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#202722] truncate">{log.focus}</p>
                  <p className="text-xs text-[#555E58]">
                    {log.instrument} · {log.date}
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#102D26] tabular-nums shrink-0">
                  {log.durationMinutes} min
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
