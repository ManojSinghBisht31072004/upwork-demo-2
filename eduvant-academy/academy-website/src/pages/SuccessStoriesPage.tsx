import { useState } from 'react';
import { Info, Play, X } from 'lucide-react';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import { SUCCESS_STORIES } from '@/src/data/stories';
import { SuccessStory } from '@/src/types';
import { MonogramPlate } from '@/src/components/EditorialPlate';

const TRACK_FILTERS: ('All' | SuccessStory['track'])[] = [
  'All',
  'Indian Competitive',
  'International Entrance',
  'English Proficiency',
  'Study Abroad',
];

export function SuccessStoriesPage() {
  const [selectedTrack, setSelectedTrack] =
    useState<'All' | SuccessStory['track']>('All');
  const [activeVideoStory, setActiveVideoStory] = useState<SuccessStory | null>(null);

  usePageMeta({
    title: 'Student Success Stories (Demo Samples) – Eduvant Academy',
    description:
      'Read illustrative student journeys, before-and-after preparation stories, and video reflection previews across Eduvant Academy tracks.',
  });

  const visibleStories =
    selectedTrack === 'All'
      ? SUCCESS_STORIES
      : SUCCESS_STORIES.filter((s) => s.track === selectedTrack);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E4E0D8] bg-[#0F2342] py-14 text-[#FAF9F6] lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-[#E6CFA0] uppercase">
            Illustrative Student Profiles
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold [text-wrap:balance] sm:text-5xl">
            Student Success Stories
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Sample stories illustrating how diagnostic baseline testing, small-cohort seminars, and personal mentorship guide students from early uncertainty to confident exam performance.
          </p>
        </div>
      </section>

      {/* Demo Notice */}
      <section className="border-b border-[#E4E0D8] bg-[#F4ECD8] py-4">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 text-sm text-[#0F2342] sm:px-6 lg:px-8">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9A742B]" aria-hidden="true" />
          <p>
            <strong>Demo Content Notice:</strong> Student stories, quotes, scores, and video reflection placeholders below are illustrative sample profiles created for this website prototype.
          </p>
        </div>
      </section>

      {/* Filter + Stories Grid */}
      <section className="bg-[#FAF9F6] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter stories by academic track"
            className="mb-10 inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EAE6DD] p-1"
          >
            {TRACK_FILTERS.map((track) => {
              const active = selectedTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTrack(track)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0F2342] text-white'
                      : 'text-slate-700 hover:bg-white hover:text-[#0F2342]'
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleStories.map((story) => (
              <article
                key={story.id}
                className="flex flex-col justify-between rounded-lg border border-[#E4E0D8] bg-white p-6"
              >
                <div>
                  <MonogramPlate
                    initials={story.initials}
                    subtitle={`${story.track} · Demo Profile`}
                    accent="ivory"
                  />

                  <div className="mt-5">
                    <p className="text-xs font-semibold text-[#9A742B]">
                      {story.outcomeHeadline}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F2342]">
                      {story.studentName}
                    </h2>
                    <p className="text-xs text-slate-500">{story.programTaken}</p>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-[#F0EDE6] pt-4 text-xs leading-relaxed text-slate-600">
                    <p>
                      <strong className="text-slate-800">Starting Point:</strong>{' '}
                      {story.beforeSummary}
                    </p>
                    <p>
                      <strong className="text-slate-800">Preparation Path:</strong>{' '}
                      {story.journeySummary}
                    </p>
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                    “{story.quote}”
                  </blockquote>
                </div>

                {/* Video Testimonial Placeholder Button */}
                <div className="mt-6 border-t border-[#E4E0D8] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveVideoStory(story)}
                    className="flex w-full items-center justify-between rounded-md border border-[#E4E0D8] bg-[#FAF9F6] px-4 py-3 text-left transition-colors hover:border-[#0F2342]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0F2342] text-white">
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[#0F2342]">
                          Watch Video Reflection (Demo)
                        </p>
                        <p className="font-mono text-[11px] text-slate-500 tabular-nums">
                          Duration {story.videoDuration}
                        </p>
                      </div>
                    </div>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Video Reflection Modal Preview */}
      {activeVideoStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09162B]/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-preview-title"
          onClick={() => setActiveVideoStory(null)}
        >
          <div
            className="w-full max-w-2xl rounded-lg border border-[#E4E0D8] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] pb-4">
              <div>
                <p className="text-xs font-semibold text-[#9A742B] uppercase">
                  Sample Video Testimonial Placeholder
                </p>
                <h2
                  id="video-preview-title"
                  className="mt-1 font-display text-xl font-semibold text-[#0F2342]"
                >
                  {activeVideoStory.videoTitle}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close video preview"
                onClick={() => setActiveVideoStory(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4E0D8] text-slate-600 hover:text-[#0F2342]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex aspect-video flex-col items-center justify-center rounded-lg bg-[#0F2342] p-6 text-center text-white">
              <Play className="mb-3 h-10 w-10 text-[#C59B43]" aria-hidden="true" />
              <p className="font-display text-lg font-medium">
                {activeVideoStory.studentName} · {activeVideoStory.videoDuration}
              </p>
              <p className="mt-2 max-w-md text-xs text-slate-300">
                Prototype video showcase placeholder. In production, a hosted student interview stream renders here.
              </p>
            </div>

            <div className="mt-5 rounded-md bg-[#FAF9F6] p-4">
              <p className="text-xs font-semibold text-[#0F2342] uppercase">
                Transcript Summary (Demo)
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {activeVideoStory.transcriptExcerpt}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
