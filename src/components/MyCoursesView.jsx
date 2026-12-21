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
      <section className="rounded-2xl border border-[#24252A] bg-[#111218] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1D1E25] pb-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.09em] text-[#9F7EF6] uppercase">
              Enrolled Tracks
            </p>
            <h2 className="mt-1 text-[22px] font-bold tracking-[-0.015em] text-white">
              Your coding skill paths
            </h2>
            <p className="mt-1 text-[13px] text-[#7E8290]">
              Complete units in order to earn XP, extend your streak, and unlock advanced lessons.
            </p>
          </div>

          <button
            type="button"
            onClick={onNavigateAddCourse}
            className="inline-flex items-center gap-2 rounded-xl border border-[#322B4A] bg-[#1B172B] px-4 py-2 text-[12.5px] font-semibold text-[#DDD6FE] transition hover:border-[#8E51FF]/60 hover:bg-[#241D3B] hover:text-white"
          >
            <PlusIcon className="h-3.5 w-3.5" />
            <span>Create Custom Course</span>
          </button>
        </div>

        {enrolledCourses.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[#272935] bg-[#0E0F15] p-8 text-center">
            <p className="text-[15px] font-semibold text-white">
              {query
                ? `No enrolled courses match "${searchQuery}"`
                : 'You are not enrolled in any tracks yet'}
            </p>
            <p className="mt-1.5 text-[13px] text-[#7E8290]">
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
                        ? 'border-[#8E51FF] bg-[#19152B] shadow-[0_0_24px_rgba(142,81,255,0.18)]'
                        : 'border-[#23242C] bg-[#15161C] hover:border-[#373949]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="inline-flex h-9 min-w-[36px] items-center justify-center rounded-xl px-2.5 text-[12px] font-bold text-white"
                          style={{
                            backgroundColor: `${course.accentColor}26`,
                            border: `1px solid ${course.accentColor}66`,
                            color: course.accentColor,
                          }}
                        >
                          {course.badge}
                        </span>

                        <span className="rounded-full border border-[#272933] bg-[#101117] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#9A9EB0]">
                          {course.difficulty}
                        </span>
                      </div>

                      <h3 className="mt-3 truncate text-[15px] font-bold text-white">
                        {course.language}
                      </h3>
                      <p className="mt-0.5 truncate text-[12px] text-[#7E8290]">
                        {course.title}
                      </p>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between text-[11.5px]">
                        <span className="text-[#8E92A0]">
                          {progress.completedCount}/{progress.totalCount} units
                        </span>
                        <span className="font-semibold text-white">
                          {progress.percentage}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#20222B]">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${progress.percentage}%`,
                            backgroundColor: course.accentColor,
                          }}
                        />
                      </div>

                      {onOpenBasics && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            onOpenBasics(course.language)
                          }}
                          className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#A896F8] transition hover:text-white"
                        >
                          <BookOpenIcon className="h-3.5 w-3.5" />
                          <span>Start with Basics</span>
                          <ArrowRightIcon className="h-3 w-3" />
                        </button>
                      )}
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
          <div className="flex flex-col justify-between rounded-2xl border border-[#24252A] bg-[#111218] p-6">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div
                  className="flex h-12 min-w-[48px] items-center justify-center rounded-2xl px-3 text-[15px] font-extrabold"
                  style={{
                    backgroundColor: `${activeCourse.accentColor}22`,
                    border: `1px solid ${activeCourse.accentColor}55`,
                    color: activeCourse.accentColor,
                  }}
                >
                  {activeCourse.badge}
                </div>

                <div className="flex items-center gap-2">
                  {activeCourse.isCustom && (
                    <span className="rounded-full border border-[#8E51FF]/40 bg-[#8E51FF]/15 px-2.5 py-1 text-[10.5px] font-semibold text-[#C4B5FD]">
                      Custom Track
                    </span>
                  )}
                  <span className="rounded-full border border-[#272933] bg-[#161820] px-2.5 py-1 text-[11px] font-semibold text-[#9A9EB0]">
                    {activeCourse.difficulty}
                  </span>
                </div>
              </div>

              <h3 className="mt-4 text-[24px] leading-tight font-bold tracking-[-0.02em] text-white">
                {activeCourse.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#8B8F9E]">
                {activeCourse.description}
              </p>

              {/* Progress Box */}
              <div className="mt-6 rounded-2xl border border-[#22242E] bg-[#15161D] p-4">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-semibold text-[#D4D6E2]">
                    Track Progress
                  </span>
                  <span
                    className="font-bold"
                    style={{ color: activeCourse.accentColor }}
                  >
                    {activeProgress.percentage}% Complete
                  </span>
                </div>

                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#22242E]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${activeProgress.percentage}%`,
                      backgroundColor: activeCourse.accentColor,
                    }}
                  />
                </div>

                <div className="mt-3 flex items-center justify-between text-[12px] text-[#7E8290]">
                  <span>
                    {activeProgress.completedCount} of {activeProgress.totalCount}{' '}
                    units completed
                  </span>
                  <span className="font-semibold text-[#57D8A9]">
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
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#322B4A] bg-[#191529] px-4 py-2.5 text-[12.5px] font-semibold text-[#DDD6FE] transition hover:border-[#8E51FF]/60 hover:bg-[#221B38] hover:text-white"
                >
                  <BookOpenIcon className="h-3.5 w-3.5 text-[#A473FF]" />
                  <span>Start with Basics ({activeCourse.language} Syntax Guide)</span>
                </button>
              )}

              {activeProgress.nextLesson && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenLesson(activeCourse.id, activeProgress.nextLesson.id)
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#A473FF] px-5 py-3 text-[13.5px] font-semibold text-white shadow-[0_0_24px_rgba(164,115,255,0.28)] transition hover:bg-[#9560FA]"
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
                      className="rounded-xl border border-[#272933] bg-[#161820] px-4 py-2.5 text-[12.5px] font-medium text-[#9A9EB0] hover:text-white"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmUnenrollId(activeCourse.id)}
                    className="flex-1 rounded-xl border border-[#262832] bg-[#161820] py-2.5 text-[12.5px] font-medium text-[#8E92A0] transition hover:border-rose-500/40 hover:text-rose-300"
                  >
                    Unenroll from {activeCourse.language}
                  </button>
                )}

                {activeCourse.isCustom && (
                  <button
                    type="button"
                    onClick={() => onDeleteCustomCourse(activeCourse.id)}
                    title="Delete custom course"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#262832] bg-[#161820] text-[#8E92A0] transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Duolingo-Style Winding Skill Path */}
          <div className="rounded-2xl border border-[#24252A] bg-[#111218] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#1D1E25] pb-4">
              <div className="flex items-center gap-2">
                <CodeIcon className="h-4 w-4 text-[#A473FF]" />
                <h3 className="text-[17px] font-bold text-white">
                  {activeCourse.language} Skill Path
                </h3>
              </div>
              <span className="text-[12px] text-[#7E8290]">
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
                            ? 'bg-[#8E51FF]/60'
                            : 'bg-[#252732]'
                        }`}
                      />
                    )}

                    <button
                      type="button"
                      disabled={isLocked}
                      onClick={() => onOpenLesson(activeCourse.id, lesson.id)}
                      className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                        isCompleted
                          ? 'border-[#1F463D] bg-[#101C1B] hover:border-[#57D8A9]/60'
                          : isUnlocked
                            ? 'border-[#8E51FF] bg-[#1A152E] shadow-[0_0_28px_rgba(142,81,255,0.22)] hover:bg-[#211A3A]'
                            : 'cursor-not-allowed border-[#1E2028] bg-[#121319] opacity-65'
                      }`}
                    >
                      {/* Circular Duolingo Unit Medallion */}
                      <div
                        className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border-2 text-white shadow-md transition ${
                          isCompleted
                            ? 'border-[#57D8A9] bg-[#13332C] text-[#57D8A9]'
                            : isUnlocked
                              ? 'border-[#C4B5FD] bg-[#8E51FF] text-white group-hover:scale-105'
                              : 'border-[#2A2D39] bg-[#181A22] text-[#666A78]'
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
                          <span className="text-[11px] font-bold tracking-[0.07em] text-[#8E92A0] uppercase">
                            Unit {index + 1}
                          </span>

                          {isCompleted && (
                            <span className="rounded-full bg-[#57D8A9]/15 px-2 py-0.5 text-[10px] font-bold text-[#57D8A9] uppercase">
                              Completed
                            </span>
                          )}

                          {isUnlocked && (
                            <span className="rounded-full bg-[#8E51FF]/30 px-2 py-0.5 text-[10px] font-bold text-[#DDD6FE] uppercase">
                              {isWatched ? 'Quiz Ready' : 'Next Up'}
                            </span>
                          )}

                          {isLocked && (
                            <span className="rounded-full bg-[#1C1E26] px-2 py-0.5 text-[10px] font-semibold text-[#666A78] uppercase">
                              Locked
                            </span>
                          )}
                        </div>

                        <h4
                          className={`mt-1 truncate text-[15px] font-bold ${
                            isLocked ? 'text-[#7E8290]' : 'text-white'
                          }`}
                        >
                          {lesson.title}
                        </h4>

                        <p className="mt-0.5 line-clamp-1 text-[12px] text-[#7E8290]">
                          {lesson.summary}
                        </p>
                      </div>

                      {/* XP & Action */}
                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                            isCompleted
                              ? 'border border-[#173B3A] bg-[#0F2525] text-[#57D8A9]'
                              : isUnlocked
                                ? 'border border-[#493A19] bg-[#292316] text-[#FACC15]'
                                : 'border border-[#252732] bg-[#171920] text-[#666A78]'
                          }`}
                        >
                          <StarIcon className="h-3 w-3" />
                          <span>+{lesson.xpReward} XP</span>
                        </span>

                        {!isLocked && (
                          <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#C4B5FD]">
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
        <section className="rounded-2xl border border-[#24252A] bg-[#111218] p-6">
          <div className="border-b border-[#1D1E25] pb-4">
            <p className="text-[11px] font-semibold tracking-[0.09em] text-[#35B6C9] uppercase">
              Available Tracks
            </p>
            <h3 className="mt-1 text-[19px] font-bold text-white">
              Enroll in another coding language
            </h3>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {unenrolledCourses.map((course) => {
              const progress = getCourseProgress(course, completedLessonIds)
              return (
                <div
                  key={course.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#23242C] bg-[#15161C] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="inline-flex h-9 min-w-[36px] items-center justify-center rounded-xl px-2.5 text-[12px] font-bold"
                        style={{
                          backgroundColor: `${course.accentColor}22`,
                          border: `1px solid ${course.accentColor}55`,
                          color: course.accentColor,
                        }}
                      >
                        {course.badge}
                      </span>
                      <span className="text-[11.5px] text-[#7E8290]">
                        {course.lessons.length} units · {progress.totalXp} XP
                      </span>
                    </div>
                    <h4 className="mt-3 text-[17px] font-bold text-white">
                      {course.title}
                    </h4>
                    <p className="mt-1 text-[12.5px] text-[#7E8290]">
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
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8E51FF] py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#7C4DFF]"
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
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#262834] bg-[#111218] py-2 text-[12px] font-semibold text-[#A896F8] transition hover:border-[#8E51FF]/50 hover:text-white"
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
