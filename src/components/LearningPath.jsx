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
      <section className="rounded-2xl border border-[#24252A] bg-[#111218] p-7 text-center">
        <p className="text-[11px] font-semibold tracking-[0.09em] text-[#9F7EF6] uppercase">
          Coding Skill Paths
        </p>
        <h2 className="mt-2 text-[22px] font-bold text-white">
          Enroll in a coding language to start learning
        </h2>
        <p className="mx-auto mt-1.5 max-w-[460px] text-[13.5px] text-[#7E8290]">
          Choose from C, C++, Python, or JavaScript in the Library—or build your
          own custom track.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onNavigateCourses}
            className="rounded-xl bg-[#A473FF] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#9560FA]"
          >
            Browse Coding Tracks
          </button>
          <button
            type="button"
            onClick={onNavigateAddCourse}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2B2D3A] bg-[#171920] px-4 py-2.5 text-[13px] font-semibold text-[#D4D6E2] hover:text-white"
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
        className="rounded-2xl border border-[#24252A] bg-[#111218] p-7 text-center"
      >
        <p className="text-[11px] font-semibold tracking-[0.09em] text-[#9F7EF6] uppercase">
          Real-Time Course Search
        </p>
        <h2 className="mt-2 text-[20px] font-bold text-white">
          No enrolled courses or lessons match &ldquo;{searchQuery}&rdquo;
        </h2>
        <p className="mt-1.5 text-[13px] text-[#7E8290]">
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
      className="rounded-2xl border border-[#24252A] bg-[#111218] p-6 sm:p-7"
    >
      {/* Header row with coding language track pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1D1E25] pb-5">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.09em] text-[#9F7EF6] uppercase">
            <PlayIcon className="h-3.5 w-3.5" />
            <span>Interactive Skill Path</span>
          </div>
          <h2 className="mt-2 text-[22px] font-bold tracking-[-0.015em] text-white">
            Your personalized coding path
          </h2>
          <p className="mt-1 text-[13px] text-[#7E8290]">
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
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-semibold transition ${
                    isSelected
                      ? 'bg-[#8E51FF] text-white shadow-[0_0_20px_rgba(142,81,255,0.3)]'
                      : 'border border-[#262832] bg-[#18191F] text-[#8E92A0] hover:border-[#3A3D4C] hover:text-white'
                  }`}
                >
                  <span>{course.language}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10.5px] ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-white/[0.05] text-[#6F7382]'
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
      <div className="border-b border-[#1D1E25] py-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <span className="font-semibold text-[#D4D6E2]">
            {activeCourse.title} · {courseProgress.completedCount}/
            {courseProgress.totalCount} units complete
          </span>
          <button
            type="button"
            onClick={onNavigateCourses}
            className="font-semibold text-[#A473FF] transition hover:text-[#C4B5FD]"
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
                    ? 'border-[#8E51FF] bg-[#21193A] text-white shadow-[0_0_16px_rgba(142,81,255,0.22)]'
                    : isDone
                      ? 'border-[#1B3F37] bg-[#101F1D] text-[#57D8A9] hover:border-[#57D8A9]/50'
                      : isLocked
                        ? 'cursor-not-allowed border-[#1D1F28] bg-[#13141B] text-[#666A78] opacity-65'
                        : 'border-[#2A2C38] bg-[#171920] text-[#D4D6E2] hover:border-[#8E51FF]/50'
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
