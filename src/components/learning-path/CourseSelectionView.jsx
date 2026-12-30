import { useState } from 'react'
import {
  ArrowRightIcon,
  BoltIcon,
  CodeIcon,
  RouteIcon,
  SparkleIcon,
  StarIcon,
} from '../Icons.jsx'
import {
  getCoursePathStats,
  loadPathCompletedIds,
} from '../../data/pathProgress.js'
import { getCourseChapterStats } from '../../data/chapterPaths.js'

const COURSE_ICONS = {
  code: CodeIcon,
  sparkle: SparkleIcon,
  bolt: BoltIcon,
  route: RouteIcon,
  star: StarIcon,
}

// Course selection page presenting the 5 structured chapter roadmaps and preserved existing sample lesson paths.
function CourseSelectionView({
  chapterCourses = [],
  courses,
  onSelectChapterCourse,
  onSelectCourse,
}) {
  const [viewMode, setViewMode] = useState(
    chapterCourses.length > 0 ? 'chapters' : 'lessons',
  )

  return (
    <div className="space-y-6">
      {/* Header banner matching the Play and Learn slate-green theme */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.09em] text-primary uppercase">
              <RouteIcon className="h-3.5 w-3.5" />
              <span>Learning Paths</span>
            </div>
            <h1 className="mt-2 text-[26px] leading-[1.18] font-bold tracking-[-0.02em] text-slate-50 sm:text-[32px]">
              Choose a course to explore
            </h1>
            <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">
              {viewMode === 'chapters'
                ? 'Explore all five structured chapter roadmaps organized into Beginner, Intermediate, and Advanced levels.'
                : 'Continue your existing interactive sample lesson paths with all saved progress preserved.'}
            </p>
          </div>

          {chapterCourses.length > 0 && (
            <div
              role="tablist"
              aria-label="Learning path view mode"
              className="inline-flex rounded-xl border border-border-subtle bg-inset p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'chapters'}
                onClick={() => setViewMode('chapters')}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-[12px] font-semibold transition ${
                  viewMode === 'chapters'
                    ? 'bg-primary text-[#052E16]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Chapter Paths ({chapterCourses.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'lessons'}
                onClick={() => setViewMode('lessons')}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-[12px] font-semibold transition ${
                  viewMode === 'lessons'
                    ? 'bg-secondary text-[#082F49]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Saved Lesson Paths ({courses.length})
              </button>
            </div>
          )}
        </div>
      </section>

      {viewMode === 'chapters' && chapterCourses.length > 0 ? (
        <section
          aria-label="Course chapter roadmaps"
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {chapterCourses.map((course) => {
            const Icon = COURSE_ICONS[course.iconType] || RouteIcon
            const { totalChapters, completedChapters, levelCounts, progressPercent } =
              getCourseChapterStats(course)

            return (
              <article
                key={course.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 transition duration-200 hover:-translate-y-0.5"
                style={{
                  background: course.theme.gradient,
                  borderColor: course.theme.border,
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -right-12 h-44 w-44 rounded-full border border-white/[0.05]"
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl border shadow-lg"
                      style={{
                        backgroundColor: course.theme.iconBg,
                        borderColor: course.theme.iconBorder,
                        color: course.theme.iconColor,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="rounded-full border border-white/10 bg-black/25 px-2.5 py-1 text-[11px] font-semibold text-[#D4D6E2]">
                      3 Levels
                    </span>
                  </div>

                  <p
                    className="mt-5 text-[11px] font-semibold tracking-[0.08em] uppercase"
                    style={{ color: course.theme.tagColor }}
                  >
                    {course.shortTag} · {totalChapters} Chapters
                  </p>

                  <h2 className="mt-1.5 text-[22px] leading-snug font-bold tracking-[-0.015em] text-white">
                    {course.title}
                  </h2>

                  <p className="mt-2 text-[13px] leading-relaxed text-[#A7ACB9]">
                    {course.subtitle}
                  </p>

                  {/* Beginner / Intermediate / Advanced breakdown */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-md border border-white/10 bg-black/25 px-2.5 py-1 text-[11px] font-medium text-emerald-200">
                      Beginner: {levelCounts.Beginner}
                    </span>
                    <span className="rounded-md border border-white/10 bg-black/25 px-2.5 py-1 text-[11px] font-medium text-sky-200">
                      Intermediate: {levelCounts.Intermediate}
                    </span>
                    <span className="rounded-md border border-white/10 bg-black/25 px-2.5 py-1 text-[11px] font-medium text-amber">
                      Advanced: {levelCounts.Advanced}
                    </span>
                  </div>
                </div>

                <div className="relative z-10 mt-6 border-t border-white/[0.08] pt-5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[#9A9EB0]">
                      {completedChapters} of {totalChapters} chapters completed
                    </span>
                    <span className="font-semibold text-white">
                      {progressPercent}%
                    </span>
                  </div>

                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/35">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${progressPercent}%`,
                        background: course.theme.progressGradient,
                      }}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectChapterCourse(course.id)}
                    className={`mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-semibold transition ${course.theme.ctaClass}`}
                  >
                    <span>Explore Chapters</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            )
          })}
        </section>
      ) : (
        /* Existing 3 sample lesson path cards with saved localStorage progress */
        <section
          aria-label="Available learning paths"
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
        {courses.map((course) => {
          const Icon = COURSE_ICONS[course.iconType] || RouteIcon
          const completedIds = loadPathCompletedIds(course)
          const { totalSteps, completedSteps, progressPercent } =
            getCoursePathStats(course, completedIds)

          return (
            <article
              key={course.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 transition duration-200 hover:-translate-y-0.5"
              style={{
                background: course.theme.gradient,
                borderColor: course.theme.border,
              }}
            >
              {/* Decorative subtle corner ring matching existing hero cards */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-12 h-44 w-44 rounded-full border border-white/[0.05]"
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl border shadow-lg"
                    style={{
                      backgroundColor: course.theme.iconBg,
                      borderColor: course.theme.iconBorder,
                      color: course.theme.iconColor,
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="rounded-full border border-white/10 bg-black/25 px-2.5 py-1 text-[11px] font-semibold text-[#D4D6E2]">
                    {course.difficulty}
                  </span>
                </div>

                <p
                  className="mt-5 text-[11px] font-semibold tracking-[0.08em] uppercase"
                  style={{ color: course.theme.tagColor }}
                >
                  {course.shortTag} · {course.chapters.length} Chapters
                </p>

                <h2 className="mt-1.5 text-[22px] leading-snug font-bold tracking-[-0.015em] text-white">
                  {course.title}
                </h2>

                <p className="mt-2 text-[13px] leading-relaxed text-[#A7ACB9]">
                  {course.subtitle}
                </p>

                {/* Topic tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {course.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md border border-white/10 bg-black/25 px-2.5 py-1 text-[11.5px] font-medium text-[#C8CCD8]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-6 pt-5 border-t border-white/[0.08]">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-[#9A9EB0]">
                    {completedSteps} of {totalSteps} steps done
                  </span>
                  <span className="font-semibold text-white">
                    {progressPercent}%
                  </span>
                </div>

                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/35">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${progressPercent}%`,
                      background: course.theme.progressGradient,
                    }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCourse(course.id)}
                  className={`mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-semibold transition ${course.theme.ctaClass}`}
                >
                  <span>View Learning Path</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          )
        })}
        </section>
      )}
    </div>
  )
}

export default CourseSelectionView
