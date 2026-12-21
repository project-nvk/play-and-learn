import { useMemo, useState } from 'react'
import { RouteIcon } from '../Icons.jsx'
import ChapterDivider from './ChapterDivider.jsx'
import LessonPreviewPanel from './LessonPreviewPanel.jsx'
import PathConnector from './PathConnector.jsx'
import PathLegend from './PathLegend.jsx'
import PathNode from './PathNode.jsx'

const ROW_HEIGHT = 152
const TOP_PAD = 64
const BOTTOM_PAD = 88

// Gentle alternating curve offsets mapped to SVG width 0..100 (%).
// Starts centered beneath each chapter header and winds smoothly left/right.
function getNodeXPercent(lessonIndex, chapterIndex) {
  const rightFirst = [50, 72, 50, 28]
  const leftFirst = [50, 28, 50, 72]
  const pattern = chapterIndex % 2 === 0 ? rightFirst : leftFirst
  return pattern[lessonIndex % pattern.length]
}

// Reusable vertical, winding learning path view driven by pure course data.
function CoursePathView({ course, onBackToCourses }) {
  const allEntries = useMemo(
    () =>
      course.chapters.flatMap((chapter) =>
        chapter.lessons.map((lesson) => ({ lesson, chapter })),
      ),
    [course],
  )

  const defaultSelected = useMemo(() => {
    const currentEntry = allEntries.find(
      (entry) => entry.lesson.status === 'current',
    )
    return currentEntry?.lesson.id || allEntries[0]?.lesson.id || null
  }, [allEntries])

  const [selectedLessonId, setSelectedLessonId] = useState(defaultSelected)
  const [isMobilePanelOpen, setIsMobilePanelOpen] = useState(false)

  const selectedEntry = useMemo(
    () => allEntries.find((entry) => entry.lesson.id === selectedLessonId) || null,
    [allEntries, selectedLessonId],
  )

  const totalSteps = allEntries.length
  const completedSteps = allEntries.filter(
    (entry) => entry.lesson.status === 'completed',
  ).length
  const progressPercent =
    totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0

  const handleSelectLesson = (lesson) => {
    setSelectedLessonId(lesson.id)
    setIsMobilePanelOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Header summary card matching existing dashboard cards */}
      <section className="rounded-2xl border border-[#24252A] bg-[#111218] p-6 sm:p-7">
        {onBackToCourses && (
          <button
            type="button"
            onClick={onBackToCourses}
            className="mb-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#262832] bg-[#171820] px-3 py-1.5 text-[12px] font-semibold text-[#C4C7D4] transition hover:border-[#3E4152] hover:bg-[#1E202B] hover:text-white"
          >
            <span aria-hidden="true">←</span>
            <span>All Courses</span>
          </button>
        )}

        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.09em] text-[#9F7EF6] uppercase">
              <RouteIcon className="h-3.5 w-3.5" />
              <span>Interactive Learning Path</span>
            </div>
            <h1 className="mt-2 text-[26px] leading-[1.18] font-bold tracking-[-0.02em] text-white sm:text-[32px]">
              {course.title}
            </h1>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#7E8290]">
              {course.subtitle}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <span className="rounded-full border border-[#322B4A] bg-[#1B172B] px-3 py-1 text-[11.5px] font-semibold text-[#C4B5FD]">
              {course.difficulty}
            </span>
            <p className="text-[12.5px] text-[#9A9EB0]">
              {completedSteps} of {totalSteps} steps completed ({progressPercent}%)
            </p>
          </div>
        </div>

        {/* Simple completion bar */}
        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-[#1F2026]">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progressPercent}%`,
              background: 'linear-gradient(90deg, #10B981 0%, #57E3B1 100%)',
            }}
          />
        </div>

        <div className="mt-5">
          <PathLegend />
        </div>
      </section>

      {/* Main layout: winding path canvas + sticky desktop lesson preview */}
      <div className="grid gap-6 xl:grid-cols-[1.45fr_0.9fr] xl:items-start">
        <section
          aria-label={`${course.title} winding lesson path`}
          className="relative overflow-hidden rounded-2xl border border-[#24252A] bg-[#0E1016] p-4 sm:p-7"
          style={{
            backgroundImage:
              'radial-gradient(rgba(164, 115, 255, 0.14) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        >
          {/* Ambient radial violet glow at top of the journey */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#8E51FF]/12 blur-3xl"
          />

          <div className="relative z-10 space-y-10">
            {course.chapters.map((chapter, chapterIndex) => {
              const points = chapter.lessons.map((lesson, lessonIndex) => {
                const isChallenge = lesson.status === 'challenge'
                const radius = isChallenge ? 39 : 35
                const y = TOP_PAD + lessonIndex * ROW_HEIGHT
                return {
                  id: lesson.id,
                  lesson,
                  status: lesson.status,
                  x: getNodeXPercent(lessonIndex, chapterIndex),
                  y,
                  topPx: y - radius,
                }
              })

              const trackHeight =
                TOP_PAD +
                Math.max(0, chapter.lessons.length - 1) * ROW_HEIGHT +
                BOTTOM_PAD

              return (
                <div key={chapter.id} className="space-y-4">
                  <ChapterDivider chapter={chapter} />

                  {/* Winding track for this chapter */}
                  <div
                    className="relative mx-auto w-full max-w-[540px]"
                    style={{ height: `${trackHeight}px` }}
                  >
                    <PathConnector
                      points={points}
                      trackHeight={trackHeight}
                      accentLineColor={chapter.accent.lineColor}
                    />

                    {points.map((point) => (
                      <PathNode
                        key={point.id}
                        lesson={point.lesson}
                        xPercent={point.x}
                        topPx={point.topPx}
                        isSelected={selectedLessonId === point.id}
                        onSelect={handleSelectLesson}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Desktop sticky details panel */}
        <aside className="hidden xl:sticky xl:top-[99px] xl:block">
          <LessonPreviewPanel
            lesson={selectedEntry?.lesson}
            chapter={selectedEntry?.chapter}
          />
        </aside>
      </div>

      {/* Mobile & tablet modal sheet when a node is tapped */}
      {isMobilePanelOpen && selectedEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedEntry.lesson.title} details`}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-[2px] sm:items-center xl:hidden"
        >
          <button
            type="button"
            aria-label="Dismiss lesson preview"
            onClick={() => setIsMobilePanelOpen(false)}
            className="absolute inset-0 cursor-default"
          />
          <div className="relative z-10 w-full max-w-md">
            <LessonPreviewPanel
              lesson={selectedEntry.lesson}
              chapter={selectedEntry.chapter}
              onClose={() => setIsMobilePanelOpen(false)}
              compact
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default CoursePathView
