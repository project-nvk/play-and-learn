import { ArrowRightIcon, CheckIcon, PlayIcon } from './Icons.jsx'
import { getCourseProgress } from '../services/db.ts'

// Active coding units queue on the Overview dashboard:
// surfaces the next unlocked lesson for each enrolled track (plus real-time search filtering across all enrolled lessons).
function DailyTasks({
  enrolledCourses,
  completedLessonIds,
  searchQuery,
  onStartLesson,
  onNavigateCourses,
}) {
  const query = searchQuery.trim().toLowerCase()

  // When searching, search across ALL lessons in enrolled courses;
  // when not searching, show the next unlocked unit (or latest unit) per enrolled course.
  const displayedItems = []

  if (query) {
    for (const course of enrolledCourses) {
      course.lessons.forEach((lesson, index) => {
        const prevDone =
          index === 0 ||
          completedLessonIds.includes(course.lessons[index - 1].id)
        const isDone = completedLessonIds.includes(lesson.id)
        const isUnlocked = isDone || prevDone

        const matched =
          course.language.toLowerCase().includes(query) ||
          course.title.toLowerCase().includes(query) ||
          lesson.title.toLowerCase().includes(query) ||
          lesson.summary.toLowerCase().includes(query) ||
          lesson.tags.some((t) => t.toLowerCase().includes(query))

        if (matched) {
          displayedItems.push({
            course,
            lesson,
            unitNumber: index + 1,
            isDone,
            isUnlocked,
          })
        }
      })
    }
  } else {
    for (const course of enrolledCourses) {
      const progress = getCourseProgress(course, completedLessonIds)
      if (progress.nextLesson) {
        const idx = course.lessons.findIndex(
          (l) => l.id === progress.nextLesson.id,
        )
        displayedItems.push({
          course,
          lesson: progress.nextLesson,
          unitNumber: idx + 1,
          isDone: progress.isCourseComplete,
          isUnlocked: true,
        })
      }
    }
  }

  const totalUnits = enrolledCourses.reduce(
    (sum, c) => sum + c.lessons.length,
    0,
  )
  const completedUnits = enrolledCourses.reduce(
    (sum, c) =>
      sum + c.lessons.filter((l) => completedLessonIds.includes(l.id)).length,
    0,
  )

  return (
    <section
      id="daily-tasks"
      className="flex flex-col rounded-2xl border border-border-subtle bg-surface p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.09em] text-primary uppercase">
            {query ? 'Real-Time Lesson Search' : 'Next Unlocked Units'}
          </p>
          <h2 className="mt-1 text-[20px] font-bold tracking-[-0.015em] text-slate-50">
            {query ? `Matching units (${displayedItems.length})` : 'Continue where you left off'}
          </h2>
          <p className="mt-0.5 text-[12.5px] text-slate-400">
            {completedUnits} of {totalUnits} enrolled coding units completed.
          </p>
        </div>

        <button
          type="button"
          onClick={onNavigateCourses}
          className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-elevated px-3.5 py-2 text-[12.5px] font-semibold text-slate-200 transition hover:border-secondary/60 hover:text-white"
        >
          <span>Full skill paths</span>
          <ArrowRightIcon className="h-3.5 w-3.5 text-secondary" />
        </button>
      </div>

      <ul className="mt-4 space-y-2.5">
        {displayedItems.length === 0 ? (
          <li className="rounded-xl border border-dashed border-border-subtle px-4 py-6 text-center text-[13px] text-slate-400">
            {query
              ? `No enrolled lessons match "${searchQuery}".`
              : 'Enroll in a coding track to view your next units.'}
          </li>
        ) : (
          displayedItems.slice(0, 8).map(({ course, lesson, unitNumber, isDone, isUnlocked }) => (
            <li
              key={`${course.id}-${lesson.id}`}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition ${
                isDone
                  ? 'border-border-subtle bg-inset'
                  : isUnlocked
                    ? 'border-border-subtle bg-inset hover:border-border-strong hover:bg-elevated/60'
                    : 'border-border-subtle bg-inset opacity-60'
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="flex h-9 min-w-[36px] shrink-0 items-center justify-center rounded-xl px-2 text-[11.5px] font-extrabold"
                  style={{
                    backgroundColor: `${course.accentColor}20`,
                    border: `1px solid ${course.accentColor}50`,
                    color: course.accentColor,
                  }}
                >
                  {course.badge}
                </span>

                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold text-slate-50">
                    {lesson.title}
                  </p>
                  <p className="truncate text-[11.5px] text-slate-400">
                    {course.language} · Unit {unitNumber} · {lesson.duration}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    isDone
                      ? 'border border-primary/30 bg-primary/10 text-primary'
                      : 'border border-amber/30 bg-amber/10 text-amber'
                  }`}
                >
                  +{lesson.xpReward} XP
                </span>

                {isUnlocked ? (
                  <button
                    type="button"
                    onClick={() => onStartLesson(course.id, lesson.id)}
                    className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-[12px] font-bold transition ${
                      isDone
                        ? 'border border-border-subtle bg-elevated text-slate-200 hover:border-border-strong hover:text-white'
                        : 'bg-primary text-[#052E16] hover:bg-primary-hover'
                    }`}
                  >
                    {isDone ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-primary" />
                        <span>Review</span>
                      </>
                    ) : (
                      <>
                        <PlayIcon className="h-3 w-3" />
                        <span>Start</span>
                      </>
                    )}
                  </button>
                ) : (
                  <span className="text-[11px] font-medium text-slate-500">
                    Locked
                  </span>
                )}
              </div>
            </li>
          ))
        )}
      </ul>
    </section>
  )
}

export default DailyTasks
