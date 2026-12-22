import {
  CheckIcon,
  LockIcon,
  PlayIcon,
  PlusIcon,
} from './Icons.jsx'
import LessonWorkspace from './LessonWorkspace.jsx'
import { getCourseProgress, getLessonState } from '../services/db.ts'

// Home personalized coding learning path preserving the Figma 2-step card layout
// while upgrading pills to coding language tracks (C, C++, Python, JavaScript, + custom) and Duolingo unit progression.
function LearningPath({
  enrolledCourses,
  activeCourseId,
  activeLessonId,
  watchedLessonIds,
  completedLessonIds,
  searchQuery,
  onSelectCourse,
  onSelectLesson,
  onMarkWatched,
  onCompleteQuiz,
  onNavigateCourses,
  onNavigateAddCourse,
}) {
  const query = searchQuery.trim().toLowerCase()

  const visibleCourses = enrolledCourses.filter((course) => {
    if (!query) return true
    return (
      course.language.toLowerCase().includes(query) ||
      course.title.toLowerCase().includes(query) ||
      course.lessons.some(
        (l) =>
          l.title.toLowerCase().includes(query) ||
          l.summary.toLowerCase().includes(query) ||
          l.tags.some((t) => t.toLowerCase().includes(query)),
      )
    )
  })

  if (enrolledCourses.length === 0) {
    return (
      <section className="rounded-2xl border border-border-subtle bg-surface p-7 text-center">
        <p className="text-[11px] font-semibold tracking-[0.09em] text-secondary uppercase">
          Coding Skill Paths
        </p>
        <h2 className="mt-2 text-[22px] font-bold text-slate-50">
          Enroll in a coding language to start learning
        </h2>
        <p className="mx-auto mt-1.5 max-w-[460px] text-[13.5px] text-slate-400">
          Choose from C, C++, Python, or JavaScript in the Library—or build your
          own custom track.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onNavigateCourses}
            className="rounded-xl bg-primary px-5 py-2.5 text-[13px] font-bold text-[#052E16] shadow-[0_3px_0_#15803D] transition hover:bg-primary-hover"
          >
            Browse Coding Tracks
          </button>
          <button
            type="button"
            onClick={onNavigateAddCourse}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-elevated px-4 py-2.5 text-[13px] font-semibold text-slate-200 hover:border-border-strong hover:text-white"
          >
            <PlusIcon className="h-3.5 w-3.5" />
            <span>Add Course</span>
          </button>
        </div>
      </section>
    )
  }

  if (query && visibleCourses.length === 0) {
    return (
      <section
        id="home-learning-path"
        className="rounded-2xl border border-border-subtle bg-surface p-7 text-center"
      >
        <p className="text-[11px] font-semibold tracking-[0.09em] text-secondary uppercase">
          Real-Time Course Search
        </p>
        <h2 className="mt-2 text-[20px] font-bold text-slate-50">
          No enrolled courses or lessons match &ldquo;{searchQuery}&rdquo;
        </h2>
        <p className="mt-1.5 text-[13px] text-slate-400">
          Try another keyword (like C++, Pointers, Python, Promises) or browse the Library.
        </p>
      </section>
    )
  }

  const activeCourse =
    visibleCourses.find((c) => c.id === activeCourseId) ||
    visibleCourses[0] ||
    enrolledCourses[0]

  const courseProgress = getCourseProgress(activeCourse, completedLessonIds)

  // If search query matches an unlocked/completed lesson in activeCourse, surface it directly
  const searchMatchedLesson = query
    ? activeCourse.lessons.find((l, idx) => {
        const unlocked =
          getLessonState(activeCourse, idx, completedLessonIds, true) !==
          'locked'
        if (!unlocked) return false
        return (
          l.title.toLowerCase().includes(query) ||
          l.summary.toLowerCase().includes(query) ||
          l.tags.some((t) => t.toLowerCase().includes(query))
        )
      })
    : null

  // Default directly to the user's next unlocked lesson unless they explicitly clicked another unlocked/completed unit
  const explicitLessonIndex = activeCourse.lessons.findIndex(
    (l) => l.id === activeLessonId,
  )
  const canUseExplicitLesson =
    explicitLessonIndex >= 0 &&
    getLessonState(
      activeCourse,
      explicitLessonIndex,
      completedLessonIds,
      true,
    ) !== 'locked'

  const activeLesson =
    searchMatchedLesson ||
    (canUseExplicitLesson
      ? activeCourse.lessons[explicitLessonIndex]
      : courseProgress.nextLesson || activeCourse.lessons[0])

  const activeLessonIndex = activeCourse.lessons.findIndex(
    (l) => l.id === activeLesson?.id,
  )
  const nextLesson =
    activeLessonIndex >= 0
      ? activeCourse.lessons[activeLessonIndex + 1] || null
      : null

  return (
    <section
      id="home-learning-path"
      className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-7"
    >
      {/* Header row with coding language track pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-5">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.09em] text-primary uppercase">
            <PlayIcon className="h-3.5 w-3.5" />
            <span>Interactive Skill Path</span>
          </div>
          <h2 className="mt-2 text-[22px] font-bold tracking-[-0.015em] text-slate-50">
            Your personalized coding path
          </h2>
          <p className="mt-1 text-[13px] text-slate-400">
            Pick up at your next unlocked unit: watch the walkthrough, pass the quiz, and level up.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(visibleCourses.length > 0 ? visibleCourses : enrolledCourses).map(
            (course) => {
              const isSelected = course.id === activeCourse.id
              const prog = getCourseProgress(course, completedLessonIds)

              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => {
                    onSelectCourse(course.id)
                    if (prog.nextLesson) {
                      onSelectLesson(course.id, prog.nextLesson.id)
                    }
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-bold transition ${
                    isSelected
                      ? 'bg-primary text-[#052E16] shadow-[0_2px_12px_rgba(34,197,94,0.3)]'
                      : 'border border-border-subtle bg-inset text-slate-400 hover:border-border-strong hover:bg-elevated hover:text-white'
                  }`}
                >
                  <span>{course.language}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10.5px] ${
                      isSelected
                        ? 'bg-black/15 text-[#052E16]'
                        : 'bg-elevated text-slate-400'
                    }`}
                  >
                    {prog.percentage}%
                  </span>
                </button>
              )
            },
          )}
        </div>
      </div>

      {/* Duolingo-style horizontal unit progression strip */}
      <div className="border-b border-border-subtle py-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <span className="font-semibold text-slate-200">
            {activeCourse.title} · {courseProgress.completedCount}/
            {courseProgress.totalCount} units complete
          </span>
          <button
            type="button"
            onClick={onNavigateCourses}
            className="font-semibold text-secondary transition hover:text-sky-300"
          >
            Open full {activeCourse.language} path →
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {activeCourse.lessons.map((lesson, idx) => {
            const state = getLessonState(
              activeCourse,
              idx,
              completedLessonIds,
              true,
            )
            const isCurrent = lesson.id === activeLesson?.id
            const isLocked = state === 'locked'
            const isDone = state === 'completed'

            return (
              <button
                key={lesson.id}
                type="button"
                disabled={isLocked}
                onClick={() => onSelectLesson(activeCourse.id, lesson.id)}
                className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-[12px] font-semibold transition ${
                  isCurrent
                    ? 'border-primary bg-primary/15 text-emerald-300 shadow-[0_0_16px_rgba(34,197,94,0.18)]'
                    : isDone
                      ? 'border-primary/35 bg-primary/10 text-primary hover:border-primary/60'
                      : isLocked
                        ? 'cursor-not-allowed border-border-subtle bg-inset text-slate-500 opacity-60'
                        : 'border-border-subtle bg-elevated text-slate-200 hover:border-secondary/60'
                }`}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/[0.07] text-[10.5px]">
                  {isDone ? (
                    <CheckIcon className="h-3 w-3" />
                  ) : isLocked ? (
                    <LockIcon className="h-3 w-3" />
                  ) : (
                    idx + 1
                  )}
                </span>
                <span className="max-w-[140px] truncate">{lesson.title}</span>
                <span className="text-[10.5px] opacity-75">
                  +{lesson.xpReward}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 2-step Interactive Video -> Quiz Workspace */}
      {activeLesson && (
        <LessonWorkspace
          course={activeCourse}
          lesson={activeLesson}
          unitNumber={activeLessonIndex + 1}
          isWatched={watchedLessonIds.includes(activeLesson.id)}
          isCompleted={completedLessonIds.includes(activeLesson.id)}
          nextLesson={nextLesson}
          onMarkWatched={onMarkWatched}
          onCompleteQuiz={onCompleteQuiz}
          onSelectLesson={onSelectLesson}
        />
      )}
    </section>
  )
}

export default LearningPath
