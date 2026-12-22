import { getCourseProgress } from '../services/db.ts'

// Real per-language completion percentages derived from saved database progress.
function StudyProgress({
  enrolledCourses,
  completedLessonIds,
  searchQuery,
  onSelectCourse,
}) {
  const query = searchQuery.trim().toLowerCase()

  const filteredCourses = enrolledCourses.filter((course) => {
    if (!query) return true
    return (
      course.language.toLowerCase().includes(query) ||
      course.title.toLowerCase().includes(query) ||
      course.lessons.some((l) => l.title.toLowerCase().includes(query))
    )
  })

  const courseStats = enrolledCourses.map((c) =>
    getCourseProgress(c, completedLessonIds),
  )
  const averageProgress =
    courseStats.length === 0
      ? 0
      : Math.round(
          courseStats.reduce((sum, s) => sum + s.percentage, 0) /
            courseStats.length,
        )

  return (
    <section
      id="study-progress"
      className="flex flex-col rounded-2xl border border-border-subtle bg-surface p-6"
    >
      <div className="flex items-start justify-between gap-3 border-b border-border-subtle pb-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.09em] text-secondary uppercase">
            Study Progress
          </p>
          <h2 className="mt-1 text-[20px] font-bold tracking-[-0.015em] text-slate-50">
            Language mastery
          </h2>
          <p className="mt-0.5 text-[12.5px] text-slate-400">
            Live completion across {enrolledCourses.length} enrolled coding{' '}
            {enrolledCourses.length === 1 ? 'track' : 'tracks'}.
          </p>
        </div>

        <span className="shrink-0 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-[12px] font-semibold text-secondary">
          {averageProgress}% avg
        </span>
      </div>

      <div className="mt-4 space-y-3.5">
        {filteredCourses.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border-subtle px-4 py-6 text-center text-[13px] text-slate-400">
            {query
              ? `No enrolled language tracks match "${searchQuery}".`
              : 'No enrolled language tracks yet.'}
          </p>
        ) : (
          filteredCourses.map((course) => {
            const progress = getCourseProgress(course, completedLessonIds)

            return (
              <button
                key={course.id}
                type="button"
                onClick={() => onSelectCourse(course.id)}
                className="w-full rounded-xl border border-border-subtle bg-inset p-3.5 text-left transition hover:border-border-strong hover:bg-elevated/60"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-10 min-w-[40px] shrink-0 items-center justify-center rounded-xl px-2 text-[12.5px] font-extrabold"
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
                        {course.language} — {course.title}
                      </p>
                      <p className="truncate text-[11.5px] text-slate-400">
                        {progress.completedCount}/{progress.totalCount} units ·{' '}
                        {progress.earnedXp} XP earned
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 text-[12.5px] font-semibold text-slate-200">
                    {progress.percentage}%
                  </span>
                </div>

                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-elevated">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{
                      width: `${progress.percentage}%`,
                    }}
                  />
                </div>
              </button>
            )
          })
        )}
      </div>
    </section>
  )
}

export default StudyProgress
