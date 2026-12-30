import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRightIcon,
  CloseIcon,
  LockIcon,
  PlayIcon,
  RouteIcon,
  SparkleIcon,
} from '../Icons.jsx'
import PathConnector from './PathConnector.jsx'
import RecommendedVideos from './RecommendedVideos.jsx'
import {
  DIFFICULTY_LEVELS,
  getCourseChapterStats,
} from '../../data/chapterPaths.js'

const ROW_HEIGHT = 186
const TOP_PAD = 56
const BOTTOM_PAD = 124
const NODE_RADIUS = 36

function getChapterXPercent(indexInLevel, levelIndex) {
  const rightFirst = [50, 68, 32]
  const leftFirst = [50, 32, 68]
  const pattern = levelIndex % 2 === 0 ? rightFirst : leftFirst
  return pattern[indexInLevel % pattern.length]
}

function ChapterDetailPanel({
  courseId,
  courseTitle,
  chapter,
  levelMeta,
  onClose,
  compact = false,
}) {
  if (!chapter) {
    return (
      <div className="rounded-2xl border border-dashed border-border-subtle bg-surface p-6 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-primary/35 bg-primary/10 text-primary">
          <SparkleIcon className="h-5 w-5" />
        </div>
        <h3 className="mt-4 text-[16px] font-semibold text-slate-50">
          Select a chapter
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-slate-400">
          Click any chapter node on the path to view its status and upcoming
          lessons.
        </p>
      </div>
    )
  }

  const isUnlocked = chapter.isUnlocked
  const statusLabel = isUnlocked ? 'Unlocked' : 'Locked'
  const progressPercent = chapter.progressPercent || 0

  return (
    <div
      className={`animate-panel-reveal rounded-2xl border border-border-subtle bg-surface ${
        compact ? 'p-5' : 'p-6'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-[16px] font-bold ${
              isUnlocked
                ? 'border-primary/45 bg-primary/15 text-primary'
                : 'border-border-subtle bg-elevated text-slate-400'
            }`}
          >
            {chapter.number}
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.08em] text-secondary uppercase">
              Chapter {chapter.number}
            </p>
            <h3 className="mt-0.5 text-[19px] leading-snug font-bold tracking-[-0.015em] text-slate-50">
              {chapter.title}
            </h3>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chapter details"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border-subtle bg-elevated text-slate-400 transition hover:text-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Difficulty + Locked/Unlocked status */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center rounded-full border px-3 py-1 text-[11.5px] font-semibold ${
            levelMeta?.accent?.pillClass ||
            'border-border-subtle bg-inset text-slate-300'
          }`}
        >
          {chapter.level}
        </span>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-semibold ${
            isUnlocked
              ? 'border-primary/40 bg-primary/15 text-emerald-300'
              : 'border-border-subtle bg-elevated text-slate-400'
          }`}
        >
          {isUnlocked ? (
            <PlayIcon className="h-3 w-3" />
          ) : (
            <LockIcon className="h-3 w-3" />
          )}
          <span>{statusLabel}</span>
        </span>
      </div>

      {/* Required "Lessons coming soon." message */}
      <div className="mt-5 rounded-xl border border-secondary/30 bg-secondary/10 p-4">
        <p className="text-[14px] font-semibold text-sky-200">
          Lessons coming soon.
        </p>
        <p className="mt-1 text-[12.5px] leading-relaxed text-slate-300">
          This chapter slot is ready and mapped with a stable ID so lessons and
          quizzes can be added later without affecting progress.
        </p>
      </div>

      {/* Chapter Progress Indicator */}
      <div className="mt-5 rounded-xl border border-border-subtle bg-inset p-4">
        <div className="flex items-center justify-between text-[12px]">
          <span className="font-semibold text-slate-300">Chapter Progress</span>
          <span className="font-mono font-semibold text-slate-200">
            {chapter.completedLessons} / {chapter.totalLessons} lessons ({progressPercent}%)
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <p className="mt-4 font-mono text-[11px] text-slate-500">
        Chapter ID: {chapter.id}
      </p>

      <RecommendedVideos
        courseId={courseId}
        courseTitle={courseTitle}
        chapterId={chapter.id}
        chapterTitle={chapter.title}
      />
    </div>
  )
}

// Vertical Duolingo-inspired winding chapter roadmap organized into Beginner, Intermediate, and Advanced.
function ChapterPathView({ course, onBackToCourses, onOpenSamplePath }) {
  const defaultChapterId = course.chapters[0]?.id || null
  const [selectedChapterId, setSelectedChapterId] = useState(defaultChapterId)
  const [isMobilePanelOpen, setIsMobilePanelOpen] = useState(false)

  const stats = useMemo(() => getCourseChapterStats(course), [course])

  const selectedChapter = useMemo(
    () => course.chapters.find((ch) => ch.id === selectedChapterId) || null,
    [course, selectedChapterId],
  )

  const selectedLevelMeta = useMemo(
    () =>
      selectedChapter
        ? DIFFICULTY_LEVELS.find((lvl) => lvl.id === selectedChapter.level) || null
        : null,
    [selectedChapter],
  )

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMobilePanelOpen) {
        setIsMobilePanelOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMobilePanelOpen])

  const handleSelectChapter = (chapter) => {
    setSelectedChapterId(chapter.id)
    setIsMobilePanelOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Header summary card */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToCourses}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-subtle bg-elevated px-3 py-1.5 text-[12px] font-semibold text-slate-300 transition hover:border-border-strong hover:text-white"
          >
            <span aria-hidden="true">←</span>
            <span>All Courses</span>
          </button>

          {course.linkedSamplePathId && onOpenSamplePath && (
            <button
              type="button"
              onClick={() => onOpenSamplePath(course.linkedSamplePathId)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-primary/35 bg-primary/10 px-3 py-1.5 text-[12px] font-semibold text-primary transition hover:bg-primary/20"
            >
              <PlayIcon className="h-3.5 w-3.5" />
              <span>{course.linkedSamplePathLabel || 'Open Sample Lessons'}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.09em] text-primary uppercase">
              <RouteIcon className="h-3.5 w-3.5" />
              <span>Chapter Structure Roadmap</span>
            </div>
            <h1 className="mt-2 text-[26px] leading-[1.18] font-bold tracking-[-0.02em] text-slate-50 sm:text-[32px]">
              {course.title}
            </h1>
            <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">
              {course.subtitle}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <span className="rounded-full border border-secondary/35 bg-secondary/10 px-3 py-1 text-[11.5px] font-semibold text-secondary">
              Beginner · Intermediate · Advanced
            </span>
            <p className="text-[12.5px] text-slate-400">
              {stats.completedChapters} of {stats.totalChapters} chapters completed ({stats.progressPercent}%)
            </p>
          </div>
        </div>

        {/* Overall course progress indicator (0% while chapters are empty) */}
        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-inset">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${stats.progressPercent}%` }}
          />
        </div>

        {/* Quick level summary pills */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {DIFFICULTY_LEVELS.map((level) => (
            <span
              key={level.id}
              className={`rounded-full border px-3 py-1 text-[11.5px] font-semibold ${level.accent.pillClass}`}
            >
              {level.label}: {stats.levelCounts[level.id] || 0} chapters
            </span>
          ))}
        </div>
      </section>

      {/* Main vertical winding chapter path + sticky detail panel */}
      <div className="grid gap-6 xl:grid-cols-[1.45fr_0.9fr] xl:items-start">
        <section
          aria-label={`${course.title} chapter path`}
          className="relative overflow-hidden rounded-2xl border border-border-subtle bg-inset p-4 sm:p-7"
          style={{
            backgroundImage:
              'radial-gradient(rgba(56, 189, 248, 0.12) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
          />

          <div className="relative z-10 space-y-10">
            {DIFFICULTY_LEVELS.map((levelMeta, levelIndex) => {
              const levelChapters = course.chapters.filter(
                (chapter) => chapter.level === levelMeta.id,
              )
              if (levelChapters.length === 0) return null

              const points = levelChapters.map((chapter, idx) => {
                const y = TOP_PAD + idx * ROW_HEIGHT
                return {
                  id: chapter.id,
                  chapter,
                  status: 'locked', // Keep trail dashed until lessons are actually completed
                  x: getChapterXPercent(idx, levelIndex),
                  y,
                  topPx: y - NODE_RADIUS,
                }
              })

              const trackHeight =
                TOP_PAD +
                Math.max(0, levelChapters.length - 1) * ROW_HEIGHT +
                BOTTOM_PAD

              return (
                <div key={levelMeta.id} className="space-y-4">
                  {/* Difficulty section header */}
                  <div
                    className="relative overflow-hidden rounded-2xl border p-5 sm:p-6"
                    style={{
                      background: levelMeta.accent.gradient,
                      borderColor: levelMeta.accent.border,
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-16 -right-10 h-44 w-44 rounded-full border border-white/[0.06]"
                    />
                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-start gap-3.5">
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[13px] font-bold shadow-lg"
                          style={{
                            backgroundColor: levelMeta.accent.badgeBg,
                            color: levelMeta.accent.badgeText,
                          }}
                        >
                          L{levelIndex + 1}
                        </span>
                        <div>
                          <p
                            className="text-[11px] font-semibold tracking-[0.09em] uppercase"
                            style={{ color: levelMeta.accent.labelColor }}
                          >
                            Level {levelIndex + 1}
                          </p>
                          <h2 className="mt-0.5 text-[20px] font-bold tracking-[-0.015em] text-white">
                            {levelMeta.label}
                          </h2>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-slate-300">
                            {levelMeta.description}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[11.5px] font-semibold text-slate-100">
                        0 / {levelChapters.length} done
                      </span>
                    </div>
                  </div>

                  {/* Winding curved chapter track reusing PathConnector */}
                  <div
                    className="relative mx-auto w-full max-w-[560px]"
                    style={{ height: `${trackHeight}px` }}
                  >
                    <PathConnector
                      points={points}
                      trackHeight={trackHeight}
                      accentLineColor={levelMeta.accent.lineColor}
                    />

                    {points.map((point) => {
                      const ch = point.chapter
                      const isUnlocked = ch.isUnlocked
                      const isSelected = selectedChapterId === ch.id

                      return (
                        <div
                          key={ch.id}
                          className="pointer-events-none absolute flex flex-col items-center"
                          style={{
                            left: `${point.x}%`,
                            top: `${point.topPx}px`,
                            transform: 'translateX(-50%)',
                          }}
                        >
                          {isUnlocked && (
                            <span className="animate-float-tooltip pointer-events-none absolute -top-9 left-1/2 z-20 whitespace-nowrap rounded-full border border-primary/60 bg-surface px-3 py-1 text-[10px] font-bold tracking-[0.08em] text-primary uppercase shadow-[0_8px_20px_rgba(34,197,94,0.28)]">
                              Unlocked
                            </span>
                          )}

                          {/* Tactile circular chapter node */}
                          <div className="relative flex items-center justify-center">
                            {isUnlocked && (
                              <span
                                aria-hidden="true"
                                className="animate-node-pulse pointer-events-none absolute inset-[-10px] rounded-full border-2 border-primary"
                              />
                            )}

                            {isSelected && (
                              <span
                                aria-hidden="true"
                                className={`pointer-events-none absolute inset-[-7px] rounded-full ring-2 ring-offset-2 ring-offset-inset ${
                                  isUnlocked ? 'ring-primary' : 'ring-secondary'
                                }`}
                              />
                            )}

                            <button
                              type="button"
                              onClick={() => handleSelectChapter(ch)}
                              aria-pressed={isSelected}
                              aria-label={`Chapter ${ch.number}: ${ch.title} — ${ch.level}, ${
                                isUnlocked ? 'Unlocked' : 'Locked'
                              }`}
                              className="pointer-events-auto relative z-10 flex h-[72px] w-[72px] cursor-pointer items-center justify-center rounded-full border-2 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-inset"
                              style={{
                                background: isUnlocked
                                  ? 'linear-gradient(155deg, #4ADE80 0%, #22C55E 55%, #16A34A 100%)'
                                  : 'linear-gradient(155deg, #1E293B 0%, #131A2A 60%, #0E1422 100%)',
                                borderColor: isUnlocked ? '#BBF7D0' : '#334155',
                                boxShadow: isUnlocked
                                  ? '0 6px 0 #15803D, 0 12px 30px rgba(34, 197, 94, 0.36)'
                                  : '0 6px 0 #0B0F19, 0 8px 18px rgba(0, 0, 0, 0.35)',
                              }}
                            >
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-3 top-1.5 h-3 rounded-full bg-white/20 blur-[1px]"
                              />
                              <span
                                className={`relative text-[19px] font-extrabold ${
                                  isUnlocked ? 'text-[#052E16]' : 'text-slate-300'
                                }`}
                              >
                                {ch.number}
                              </span>

                              {!isUnlocked && (
                                <span
                                  aria-hidden="true"
                                  className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border border-border-strong bg-surface text-slate-400"
                                >
                                  <LockIcon className="h-3 w-3" />
                                </span>
                              )}
                            </button>
                          </div>

                          {/* Compact chapter info card below node */}
                          <button
                            type="button"
                            onClick={() => handleSelectChapter(ch)}
                            className={`pointer-events-auto mt-3.5 w-[184px] cursor-pointer rounded-xl border bg-surface/95 px-3 py-2 text-center backdrop-blur-sm transition hover:border-border-strong sm:w-[210px] ${
                              isSelected
                                ? 'border-primary shadow-[0_0_16px_rgba(34,197,94,0.2)]'
                                : 'border-border-subtle'
                            }`}
                          >
                            <p className="line-clamp-2 text-[12px] leading-snug font-semibold text-slate-100">
                              Ch {ch.number}: {ch.title}
                            </p>

                            <div className="mt-1.5 flex items-center justify-center gap-1.5 text-[10px] font-semibold">
                              <span className="text-slate-400">{ch.level}</span>
                              <span className="text-slate-600">•</span>
                              <span
                                className={
                                  isUnlocked ? 'text-primary' : 'text-slate-400'
                                }
                              >
                                {isUnlocked ? 'Unlocked' : 'Locked'}
                              </span>
                            </div>

                            {/* Progress indicator */}
                            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-inset">
                              <div
                                className="h-full rounded-full bg-primary transition-all duration-300"
                                style={{ width: `${ch.progressPercent}%` }}
                              />
                            </div>
                            <p className="mt-1 text-[10px] text-slate-500">
                              {ch.progressPercent}% · 0 lessons yet
                            </p>
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Desktop sticky details panel */}
        <aside className="hidden xl:sticky xl:top-[99px] xl:block xl:max-h-[calc(100vh-120px)] xl:overflow-y-auto xl:pr-1">
          <ChapterDetailPanel
            courseId={course.id}
            courseTitle={course.title}
            chapter={selectedChapter}
            levelMeta={selectedLevelMeta}
          />
        </aside>
      </div>

      {/* Mobile & tablet modal sheet */}
      {isMobilePanelOpen && selectedChapter && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Chapter ${selectedChapter.number}: ${selectedChapter.title}`}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-[2px] sm:items-center xl:hidden"
        >
          <button
            type="button"
            aria-label="Dismiss chapter details"
            onClick={() => setIsMobilePanelOpen(false)}
            className="absolute inset-0 cursor-default"
          />
          <div className="relative z-10 max-h-[88vh] w-full max-w-md overflow-y-auto rounded-2xl">
            <ChapterDetailPanel
              courseId={course.id}
              courseTitle={course.title}
              chapter={selectedChapter}
              levelMeta={selectedLevelMeta}
              onClose={() => setIsMobilePanelOpen(false)}
              compact
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default ChapterPathView
