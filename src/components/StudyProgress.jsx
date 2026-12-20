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
      className="flex flex-col rounded-2xl border border-[#24252A] bg-[#111218] p-6"
    >
      <div className="flex items-start justify-between gap-3 border-b border-[#1D1E25] pb-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.09em] text-[#35B6C9] uppercase">
            Study Progress
          </p>
          <h2 className="mt-1 text-[20px] font-bold tracking-[-0.015em] text-white">
            Language mastery
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#7E8290]">
            Live completion across {enrolledCourses.length} enrolled coding{' '}
            {enrolledCourses.length === 1 ? 'track' : 'tracks'}.
          </p>
        </div>

        <span className="shrink-0 rounded-full border border-[#1E535D] bg-[#0F252E] px-3 py-1 text-[12px] font-semibold text-[#57D8E5]">
          {averageProgress}% avg
        </span>
      </div>

      <div className="mt-4 space-y-3.5">
        {filteredCourses.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[#24252A] px-4 py-6 text-center text-[13px] text-[#6F7382]">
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
                className="w-full rounded-xl border border-[#23242C] bg-[#15161C] p-3.5 text-left transition hover:border-[#34304A]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-10 min-w-[40px] shrink-0 items-center justify-center rounded-xl px-2 text-[12.5px] font-extrabold"
                      style={{
                        backgroundColor: `${course.accentColor}22`,
                        border: `1px solid ${course.accentColor}55`,
                        color: course.accentColor,
                      }}
                    >
                      {course.badge}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-semibold text-white">
                        {course.language} — {course.title}
                      </p>
                      <p className="truncate text-[11.5px] text-[#7E8290]">
                        {progress.completedCount}/{progress.totalCount} units ·{' '}
                        {progress.earnedXp} XP earned
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 text-[12.5px] font-semibold text-[#D4D6E2]">
                    {progress.percentage}%
                  </span>
                </div>

                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#1F2026]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${progress.percentage}%`,
                      backgroundColor: course.accentColor,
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
