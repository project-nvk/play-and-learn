import { useState } from 'react'
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  CodeIcon,
  LockIcon,
  PlayIcon,
  PlusIcon,
  StarIcon,
  TrashIcon,
} from './Icons.jsx'
import { getCourseProgress, getLessonState } from '../services/db.ts'

// Duolingo-style stepping offsets for desktop path nodes
const PATH_OFFSETS = [
  'sm:translate-x-0',
  'sm:translate-x-8',
  'sm:translate-x-3',
  'sm:-translate-x-6',
  'sm:translate-x-0',
]

function MyCoursesView({
  allCourses,
  enrolledCourseIds,
  completedLessonIds,
  watchedLessonIds,
  searchQuery,
  selectedCourseId,
  onSelectCourse,
  onOpenLesson,
  onEnroll,
  onUnenroll,
  onDeleteCustomCourse,
  onEditCourse,
  onNavigateAddCourse,
  onOpenBasics,
}) {
  const [confirmUnenrollId, setConfirmUnenrollId] = useState(null)

  const query = searchQuery.trim().toLowerCase()
  const enrolledSet = new Set(enrolledCourseIds)

  const matchesSearch = (course) => {
    if (!query) return true
    if (
      course.title.toLowerCase().includes(query) ||
      course.language.toLowerCase().includes(query) ||
      course.difficulty.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query)
    ) {
      return true
    }
    return course.lessons.some(
      (lesson) =>
        lesson.title.toLowerCase().includes(query) ||
        lesson.summary.toLowerCase().includes(query) ||
        lesson.tags.some((t) => t.toLowerCase().includes(query)),
    )
  }

  const enrolledCourses = allCourses.filter(
    (c) => enrolledSet.has(c.id) && matchesSearch(c),
  )
  const unenrolledCourses = allCourses.filter(
    (c) => !enrolledSet.has(c.id) && matchesSearch(c),
  )

  const activeCourse =
    enrolledCourses.find((c) => c.id === selectedCourseId) ||
    enrolledCourses[0] ||
    null

  const activeProgress = activeCourse
    ? getCourseProgress(activeCourse, completedLessonIds)
    : null

  const filteredActiveLessons = activeCourse
    ? activeCourse.lessons
        .map((lesson, index) => ({ lesson, index }))
        .filter(({ lesson }) => {
          if (!query) return true
          // If the course title itself matched, show all lessons or highlight matching ones;
          // if the query specifically targets a lesson, filter to matching lessons unless whole course matched
          const courseMatchedDirectly =
            activeCourse.title.toLowerCase().includes(query) ||
            activeCourse.language.toLowerCase().includes(query)
          if (courseMatchedDirectly) return true
          return (
            lesson.title.toLowerCase().includes(query) ||
            lesson.summary.toLowerCase().includes(query) ||
            lesson.tags.some((t) => t.toLowerCase().includes(query))
          )
        })
    : []

  return (
    <div className="space-y-6">
      {/* Enrolled Language Track Switcher */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.09em] text-primary uppercase">
              Enrolled Tracks
            </p>
            <h2 className="mt-1 text-[22px] font-bold tracking-[-0.015em] text-slate-50">
              Your coding skill paths
            </h2>
            <p className="mt-1 text-[13px] text-slate-400">
              Complete units in order to earn XP, extend your streak, and unlock advanced lessons.
            </p>
          </div>

          <button
            type="button"
            onClick={onNavigateAddCourse}
            className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-elevated px-4 py-2 text-[12.5px] font-semibold text-slate-200 transition hover:border-secondary/60 hover:text-white"
          >
            <PlusIcon className="h-3.5 w-3.5 text-primary" />
            <span>Create Custom Course</span>
          </button>
        </div>

        {enrolledCourses.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-border-subtle bg-inset p-8 text-center">
            <p className="text-[15px] font-semibold text-slate-50">
              {query
                ? `No enrolled courses match "${searchQuery}"`
                : 'You are not enrolled in any tracks yet'}
            </p>
            <p className="mt-1.5 text-[13px] text-slate-400">
              {query
                ? 'Try clearing the search bar or check available courses below.'
                : 'Enroll in a language track below or create your own custom coding course.'}
            </p>
          </div>
        ) : (
          <>
            {/* Course cards selector strip */}
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {enrolledCourses.map((course) => {
                const progress = getCourseProgress(course, completedLessonIds)
                const isSelected = activeCourse?.id === course.id

                return (
                  <div
                    key={course.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectCourse(course.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        onSelectCourse(course.id)
                      }
                    }}
                    className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition ${
                      isSelected
                        ? 'border-primary bg-elevated shadow-[0_0_24px_rgba(34,197,94,0.14)]'
                        : 'border-border-subtle bg-inset hover:border-border-strong hover:bg-elevated/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="inline-flex h-9 min-w-[36px] items-center justify-center rounded-xl px-2.5 text-[12px] font-bold text-white"
                          style={{
                            backgroundColor: `${course.accentColor}22`,
                            border: `1px solid ${course.accentColor}55`,
                            color: course.accentColor,
                          }}
                        >
                          {course.badge}
                        </span>

                        <span className="rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 text-[10.5px] font-semibold text-slate-300">
                          {course.difficulty}
                        </span>
                      </div>

                      <h3 className="mt-3 truncate text-[15px] font-bold text-slate-50">
                        {course.language}
                      </h3>
                      <p className="mt-0.5 truncate text-[12px] text-slate-400">
                        {course.title}
                      </p>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between text-[11.5px]">
                        <span className="text-slate-400">
                          {progress.completedCount}/{progress.totalCount} units
                        </span>
                        <span className="font-semibold text-slate-100">
                          {progress.percentage}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface">
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-300"
                          style={{
                            width: `${progress.percentage}%`,
                          }}
                        />
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        {onOpenBasics && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              onOpenBasics(course.language)
                            }}
                            className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-secondary transition hover:text-sky-300"
                          >
                            <BookOpenIcon className="h-3.5 w-3.5" />
                            <span>Start with Basics</span>
                            <ArrowRightIcon className="h-3 w-3" />
                          </button>
                        )}

                        {course.isCustom && onEditCourse && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              onEditCourse(course)
                            }}
                            className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-primary transition hover:text-emerald-300"
                          >
                            <span>Edit Units</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </section>

      {/* Active Course Duolingo-Style Skill Path */}
      {activeCourse && activeProgress && (
        <section className="grid gap-6 xl:grid-cols-[1fr_1.5fr]">
          {/* Left Course Overview & Quick Resume Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div
                  className="flex h-12 min-w-[48px] items-center justify-center rounded-2xl px-3 text-[15px] font-extrabold"
                  style={{
                    backgroundColor: `${activeCourse.accentColor}20`,
                    border: `1px solid ${activeCourse.accentColor}50`,
                    color: activeCourse.accentColor,
                  }}
                >
                  {activeCourse.badge}
                </div>

                <div className="flex items-center gap-2">
                  {activeCourse.isCustom && (
                    <>
                      <span className="rounded-full border border-secondary/35 bg-secondary/10 px-2.5 py-1 text-[10.5px] font-semibold text-secondary">
                        Custom Track
                      </span>
                      {onEditCourse && (
                        <button
                          type="button"
                          onClick={() => onEditCourse(activeCourse)}
                          className="cursor-pointer rounded-full border border-primary/40 bg-primary/15 px-2.5 py-1 text-[10.5px] font-semibold text-primary transition hover:bg-primary/25"
                        >
                          Edit Units
                        </button>
                      )}
                    </>
                  )}
                  <span className="rounded-full border border-border-subtle bg-inset px-2.5 py-1 text-[11px] font-semibold text-slate-300">
                    {activeCourse.difficulty}
                  </span>
                </div>
              </div>

              <h3 className="mt-4 text-[24px] leading-tight font-bold tracking-[-0.02em] text-slate-50">
                {activeCourse.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">
                {activeCourse.description}
              </p>

              {/* Progress Box */}
              <div className="mt-6 rounded-2xl border border-border-subtle bg-inset p-4">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-semibold text-slate-200">
                    Track Progress
                  </span>
                  <span className="font-bold text-primary">
                    {activeProgress.percentage}% Complete
                  </span>
                </div>

                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-elevated">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{
                      width: `${activeProgress.percentage}%`,
                    }}
                  />
                </div>

                <div className="mt-3 flex items-center justify-between text-[12px] text-slate-400">
                  <span>
                    {activeProgress.completedCount} of {activeProgress.totalCount}{' '}
                    units completed
                  </span>
                  <span className="font-semibold text-amber">
                    {activeProgress.earnedXp} / {activeProgress.totalXp} XP
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {onOpenBasics && (
                <button
                  type="button"
                  onClick={() => onOpenBasics(activeCourse.language)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-elevated px-4 py-2.5 text-[12.5px] font-semibold text-slate-200 transition hover:border-secondary/60 hover:text-white"
                >
                  <BookOpenIcon className="h-3.5 w-3.5 text-secondary" />
                  <span>Start with Basics ({activeCourse.language} Syntax Guide)</span>
                </button>
              )}

              {activeProgress.nextLesson && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenLesson(activeCourse.id, activeProgress.nextLesson.id)
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-[13.5px] font-bold text-[#052E16] shadow-[0_4px_0_#15803D] transition hover:bg-primary-hover active:translate-y-0.5"
                >
                  <PlayIcon className="h-4 w-4" />
                  <span>
                    {activeProgress.isCourseComplete
                      ? `Review: ${activeProgress.nextLesson.title}`
                      : `Continue: ${activeProgress.nextLesson.title}`}
                  </span>
                </button>
              )}

              <div className="flex items-center gap-2">
                {confirmUnenrollId === activeCourse.id ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        onUnenroll(activeCourse.id)
                        setConfirmUnenrollId(null)
                      }}
                      className="flex-1 rounded-xl border border-rose-500/40 bg-rose-500/15 py-2.5 text-[12.5px] font-semibold text-rose-300 transition hover:bg-rose-500/25"
                    >
                      Confirm Unenroll
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmUnenrollId(null)}
                      className="rounded-xl border border-border-subtle bg-inset px-4 py-2.5 text-[12.5px] font-medium text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmUnenrollId(activeCourse.id)}
                    className="flex-1 rounded-xl border border-border-subtle bg-inset py-2.5 text-[12.5px] font-medium text-slate-400 transition hover:border-rose-500/40 hover:text-rose-300"
                  >
                    Unenroll from {activeCourse.language}
                  </button>
                )}

                {activeCourse.isCustom && (
                  <button
                    type="button"
                    onClick={() => onDeleteCustomCourse(activeCourse.id)}
                    title="Delete custom course"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-inset text-slate-400 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Duolingo-Style Winding Skill Path */}
          <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-border-subtle pb-4">
              <div className="flex items-center gap-2">
                <CodeIcon className="h-4 w-4 text-primary" />
                <h3 className="text-[17px] font-bold text-slate-50">
                  {activeCourse.language} Skill Path
                </h3>
              </div>
              <span className="text-[12px] text-slate-400">
                Click an unlocked unit to learn & quiz
              </span>
            </div>

            <div className="relative mt-7 flex flex-col items-center space-y-5">
              {filteredActiveLessons.map(({ lesson, index }) => {
                const state = getLessonState(
                  activeCourse,
                  index,
                  completedLessonIds,
                  true,
                )
                const isWatched = watchedLessonIds.includes(lesson.id)
                const offsetClass = PATH_OFFSETS[index % PATH_OFFSETS.length]
                const isLocked = state === 'locked'
                const isCompleted = state === 'completed'
                const isUnlocked = state === 'unlocked'

                return (
                  <div
                    key={lesson.id}
                    className={`relative flex w-full max-w-[520px] flex-col items-center transition-transform ${offsetClass}`}
                  >
                    {/* Vertical connector line above node */}
                    {index > 0 && (
                      <div
                        className={`-mt-5 mb-2 h-5 w-0.5 rounded-full ${
                          isCompleted || isUnlocked
                            ? 'bg-primary/60'
                            : 'bg-border-subtle'
                        }`}
                      />
                    )}

                    <button
                      type="button"
                      disabled={isLocked}
                      onClick={() => onOpenLesson(activeCourse.id, lesson.id)}
                      className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                        isCompleted
                          ? 'border-primary/40 bg-primary/10 hover:border-primary/70'
                          : isUnlocked
                            ? 'border-primary bg-elevated shadow-[0_0_24px_rgba(34,197,94,0.16)] hover:bg-elevated/90'
                            : 'cursor-not-allowed border-border-subtle bg-inset opacity-60'
                      }`}
                    >
                      {/* Circular Duolingo Unit Medallion */}
                      <div
                        className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border-2 shadow-md transition ${
                          isCompleted
                            ? 'border-primary bg-primary/20 text-primary'
                            : isUnlocked
                              ? 'border-emerald-300 bg-primary text-[#052E16] group-hover:scale-105'
                              : 'border-border-subtle bg-surface text-slate-500'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckIcon className="h-6 w-6" />
                        ) : isLocked ? (
                          <LockIcon className="h-5 w-5" />
                        ) : (
                          <PlayIcon className="ml-0.5 h-5 w-5" />
                        )}
                      </div>

                      {/* Unit Info */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-bold tracking-[0.07em] text-slate-400 uppercase">
                            Unit {index + 1}
                          </span>

                          {isCompleted && (
                            <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-bold text-primary uppercase">
                              Completed
                            </span>
                          )}

                          {isUnlocked && (
                            <span className="rounded-full bg-secondary/20 px-2 py-0.5 text-[10px] font-bold text-secondary uppercase">
                              {isWatched ? 'Quiz Ready' : 'Next Up'}
                            </span>
                          )}

                          {isLocked && (
                            <span className="rounded-full bg-surface px-2 py-0.5 text-[10px] font-semibold text-slate-500 uppercase">
                              Locked
                            </span>
                          )}
                        </div>

                        <h4
                          className={`mt-1 truncate text-[15px] font-bold ${
                            isLocked ? 'text-slate-400' : 'text-slate-50'
                          }`}
                        >
                          {lesson.title}
                        </h4>

                        <p className="mt-0.5 line-clamp-1 text-[12px] text-slate-400">
                          {lesson.summary}
                        </p>
                      </div>

                      {/* XP & Action */}
                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                            isCompleted
                              ? 'border border-primary/35 bg-primary/15 text-primary'
                              : isUnlocked
                                ? 'border border-amber/35 bg-amber/10 text-amber'
                                : 'border border-border-subtle bg-surface text-slate-500'
                          }`}
                        >
                          <StarIcon className="h-3 w-3" />
                          <span>+{lesson.xpReward} XP</span>
                        </span>

                        {!isLocked && (
                          <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-primary">
                            <span>{isCompleted ? 'Practice' : 'Start'}</span>
                            <ArrowRightIcon className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Available Unenrolled Courses Section */}
      {unenrolledCourses.length > 0 && (
        <section className="rounded-2xl border border-border-subtle bg-surface p-6">
          <div className="border-b border-border-subtle pb-4">
            <p className="text-[11px] font-semibold tracking-[0.09em] text-secondary uppercase">
              Available Tracks
            </p>
            <h3 className="mt-1 text-[19px] font-bold text-slate-50">
              Enroll in another coding language
            </h3>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {unenrolledCourses.map((course) => {
              const progress = getCourseProgress(course, completedLessonIds)
              return (
                <div
                  key={course.id}
                  className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-inset p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="inline-flex h-9 min-w-[36px] items-center justify-center rounded-xl px-2.5 text-[12px] font-bold"
                        style={{
                          backgroundColor: `${course.accentColor}20`,
                          border: `1px solid ${course.accentColor}50`,
                          color: course.accentColor,
                        }}
                      >
                        {course.badge}
                      </span>
                      <span className="text-[11.5px] text-slate-400">
                        {course.lessons.length} units · {progress.totalXp} XP
                      </span>
                    </div>
                    <h4 className="mt-3 text-[17px] font-bold text-slate-50">
                      {course.title}
                    </h4>
                    <p className="mt-1 text-[12.5px] text-slate-400">
                      {course.description}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        onEnroll(course.id)
                        onSelectCourse(course.id)
                      }}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-[13px] font-bold text-[#052E16] shadow-[0_3px_0_#15803D] transition hover:bg-primary-hover"
                    >
                      <PlusIcon className="h-3.5 w-3.5" />
                      <span>
                        {progress.completedCount > 0
                          ? `Re-enroll (${progress.percentage}% saved)`
                          : `Enroll in ${course.language}`}
                      </span>
                    </button>

                    {onOpenBasics && (
                      <button
                        type="button"
                        onClick={() => onOpenBasics(course.language)}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-surface py-2 text-[12px] font-semibold text-secondary transition hover:border-secondary/60 hover:text-white"
                      >
                        <BookOpenIcon className="h-3.5 w-3.5" />
                        <span>Start with Basics</span>
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}

export default MyCoursesView
