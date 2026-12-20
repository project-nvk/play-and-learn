import { useState } from 'react'
import { ArrowRightIcon, LibraryIcon, PlayIcon, StarIcon } from './Icons.jsx'

const tracks = [
  {
    id: 'web-dev',
    label: 'Web Development',
    duration: '2:08',
    quizTitle: 'React fundamentals',
    quizSummary: '8 questions covering Components, JSX, State.',
    tags: ['Components', 'JSX', 'State'],
  },
  {
    id: 'ui-design',
    label: 'UI Design',
    duration: '3:42',
    quizTitle: 'Visual hierarchy basics',
    quizSummary: '6 questions covering Contrast, Spacing, Typography.',
    tags: ['Contrast', 'Spacing', 'Type'],
  },
  {
    id: 'data-science',
    label: 'Data Science',
    duration: '4:15',
    quizTitle: 'Python data essentials',
    quizSummary: '10 questions covering Pandas, Lists, Charts.',
    tags: ['Pandas', 'Lists', 'Charts'],
  },
]

// Bottom personalized learning path card matching the Figma prototype.
function LearningPath() {
  const [activeTrackId, setActiveTrackId] = useState('web-dev')
  const activeTrack =
    tracks.find((track) => track.id === activeTrackId) || tracks[0]

  return (
    <section className="rounded-2xl border border-[#24252A] bg-[#111218] p-7">
      {/* Header row with category switcher pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1D1E25] pb-6">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.09em] text-[#9F7EF6] uppercase">
            <PlayIcon className="h-3.5 w-3.5" />
            <span>Recommended For You</span>
          </div>
          <h2 className="mt-2 text-[22px] font-bold tracking-[-0.015em] text-white">
            Your personalized learning path
          </h2>
          <p className="mt-1 text-[13px] text-[#7E8290]">
            Learn from the best video, then check your understanding with a quick quiz.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tracks.map((track) => {
            const isSelected = track.id === activeTrack.id

            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveTrackId(track.id)}
                className={`rounded-full px-4 py-1.5 text-[12px] font-semibold transition ${
                  isSelected
                    ? 'bg-[#8E51FF] text-white shadow-[0_0_20px_rgba(142,81,255,0.3)]'
                    : 'border border-[#262832] bg-[#18191F] text-[#8E92A0] hover:border-[#3A3D4C] hover:text-white'
                }`}
              >
                {track.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* 2-step layout: Video -> Arrow divider -> Quiz */}
      <div className="grid gap-6 pt-6 lg:grid-cols-[1.28fr_auto_1fr] lg:items-stretch lg:gap-0">
        {/* Step 1: Watch the video */}
        <div className="flex flex-col lg:pr-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#8E51FF] text-[12px] font-bold text-white">
                1
              </span>
              <div>
                <p className="text-[12px] font-bold tracking-[0.06em] text-white uppercase">
                  Watch the Video
                </p>
                <p className="text-[12px] text-[#6F7382]">
                  Start with the expert lesson
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#54401B] bg-[#1B1810] px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.04em] text-[#F5C542]">
              <StarIcon className="h-3 w-3" />
              <span>BEST CHOICE</span>
            </span>
          </div>

          {/* Video preview card */}
          <div
            className="group relative mt-4 flex aspect-[16/9] w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl"
            style={{
              background:
                'linear-gradient(135deg, #905FFF 0%, #6D52FF 55%, #4B38D8 100%)',
            }}
          >
            {/* Subtle dot pattern overlay matching Figma thumbnail */}
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255, 255, 255, 0.55) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />

            {/* Centered play button */}
            <button
              type="button"
              aria-label={`Play ${activeTrack.label} lesson video`}
              className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm transition group-hover:scale-105 group-hover:bg-white/25"
            >
              <PlayIcon className="ml-0.5 h-5 w-5" />
            </button>

            {/* Duration badge */}
            <span className="absolute bottom-3 right-3 rounded-md bg-[#0E1018]/85 px-2 py-0.5 text-[11.5px] font-semibold text-white">
              {activeTrack.duration}
            </span>
          </div>
        </div>

        {/* Center vertical divider with arrow button */}
        <div className="relative hidden w-px items-center justify-center bg-[#262238] lg:flex">
          <span className="absolute flex h-8 w-8 items-center justify-center rounded-full border border-[#322B4A] bg-[#14141D] text-[#A78BFA]">
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </span>
        </div>

        {/* Step 2: Take the quiz */}
        <div className="flex flex-col lg:pl-7">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#44376A] bg-[#241D3B] text-[12px] font-bold text-[#C4B5FD]">
              2
            </span>
            <div>
              <p className="text-[12px] font-bold tracking-[0.06em] text-white uppercase">
                Take the Quiz
              </p>
              <p className="text-[12px] text-[#6F7382]">
                Unlocks after watching the video
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-1 flex-col justify-between rounded-2xl border border-[#23242C] bg-[#15161C] p-6">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E535D] bg-[#0F252E] text-[#4DC4D6]">
                <LibraryIcon className="h-[18px] w-[18px]" />
              </div>

              <p className="mt-5 text-[10.5px] font-semibold tracking-[0.08em] text-[#35B6C9] uppercase">
                Knowledge Check
              </p>
              <h3 className="mt-1.5 text-[20px] font-bold tracking-[-0.01em] text-white">
                {activeTrack.quizTitle}
              </h3>
              <p className="mt-1.5 text-[12.5px] text-[#7E8290]">
                {activeTrack.quizSummary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {activeTrack.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#272933] bg-[#1B1D24] px-2.5 py-1 text-[11.5px] text-[#9A9EB0]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-[#292B36] bg-[#1B1D25] py-2.5 text-[13px] font-semibold text-[#D4D6E2] transition hover:border-[#3A3D4C] hover:bg-[#222530] hover:text-white"
            >
              <span>Preview quiz</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LearningPath
