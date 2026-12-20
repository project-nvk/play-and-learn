import {
  ArrowRightIcon,
  ChartIcon,
  CheckIcon,
  FlameIcon,
  StarIcon,
  TrophyIcon,
} from './Icons.jsx'
import {
  getCourseProgress,
  getLevelProgress,
  getLocalDateKey,
  getOffsetDateKey,
} from '../services/db.ts'

function formatShortDay(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number)
  const date = new Date(y, (m || 1) - 1, d || 1)
  return new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date)
}

function ProgressView({
  user,
  allCourses,
  searchQuery,
  onOpenCoursePath,
  onOpenLesson,
}) {
  const todayKey = getLocalDateKey()
  const levelInfo = getLevelProgress(user.xp)
  const enrolledSet = new Set(user.enrolledCourseIds)

  const xpHistory = user.xpHistory || []
  const xpToday = xpHistory
    .filter((entry) => entry.dateKey === todayKey)
    .reduce((sum, entry) => sum + entry.xpEarned, 0)

  // Last 7 calendar days XP chart data
  const last7Days = Array.from({ length: 7 }, (_, idx) => {
    const offset = idx - 6
    const key = getOffsetDateKey(offset)
    const dayXp = xpHistory
      .filter((entry) => entry.dateKey === key)
      .reduce((sum, entry) => sum + entry.xpEarned, 0)
    return {
      dateKey: key,
      label: offset === 0 ? 'Today' : formatShortDay(key),
      xp: dayXp,
      isToday: offset === 0,
    }
  })

  const maxDayXp = Math.max(50, ...last7Days.map((d) => d.xp))

  // Per-language progress across enrolled + any started courses
  const query = searchQuery.trim().toLowerCase()
  const trackedCourses = allCourses.filter((course) => {
    const progress = getCourseProgress(course, user.completedLessonIds)
    const relevant = enrolledSet.has(course.id) || progress.completedCount > 0
    if (!relevant) return false
    if (!query) return true
    return (
      course.language.toLowerCase().includes(query) ||
      course.title.toLowerCase().includes(query)
    )
  })

  const totalTrackedUnits = trackedCourses.reduce(
    (sum, c) => sum + c.lessons.length,
    0,
  )
  const completedTrackedUnits = trackedCourses.reduce(
    (sum, c) =>
      sum +
      c.lessons.filter((l) => user.completedLessonIds.includes(l.id)).length,
    0,
  )
  const overallCompletion =
    totalTrackedUnits === 0
      ? 0
      : Math.round((completedTrackedUnits / totalTrackedUnits) * 100)

  const filteredHistory = xpHistory.filter((entry) => {
    if (!query) return true
    return (
      entry.courseLanguage.toLowerCase().includes(query) ||
      entry.lessonTitle.toLowerCase().includes(query)
    )
  })

  return (
    <div className="space-y-6">
      {/* Top 4 Real Gamification Summary Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#24252A] bg-[#111218] p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-[0.08em] text-[#6F7382] uppercase">
              Total XP &amp; Level
            </span>
            <StarIcon className="h-4 w-4 text-[#FACC15]" />
          </div>
          <p className="mt-3 text-[26px] font-bold text-white">
            {user.xp.toLocaleString()} XP
          </p>
          <p className="mt-1 text-[12.5px] text-[#57D8A9]">
            Level {levelInfo.level} · {levelInfo.xpToNextLevel} XP to Level{' '}
            {levelInfo.level + 1}
          </p>
        </div>

        <div className="rounded-2xl border border-[#24252A] bg-[#111218] p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-[0.08em] text-[#6F7382] uppercase">
              Daily Streak
            </span>
            <FlameIcon className="h-4 w-4 text-[#F59E0B]" />
          </div>
          <p className="mt-3 text-[26px] font-bold text-white">
            {user.streakDays} {user.streakDays === 1 ? 'Day' : 'Days'}
          </p>
          <p className="mt-1 text-[12.5px] text-[#8E92A0]">
            {user.lastActiveDate === todayKey
              ? 'Active today — streak protected ✓'
              : 'Complete a quiz today to extend streak'}
          </p>
        </div>

        <div className="rounded-2xl border border-[#24252A] bg-[#111218] p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-[0.08em] text-[#6F7382] uppercase">
              Overall Mastery
            </span>
            <TrophyIcon className="h-4 w-4 text-[#A473FF]" />
          </div>
          <p className="mt-3 text-[26px] font-bold text-white">
            {overallCompletion}%
          </p>
          <p className="mt-1 text-[12.5px] text-[#8E92A0]">
            {completedTrackedUnits} of {totalTrackedUnits} units finished
          </p>
        </div>

        <div className="rounded-2xl border border-[#24252A] bg-[#111218] p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-[0.08em] text-[#6F7382] uppercase">
              Today&apos;s Gain
            </span>
            <ChartIcon className="h-4 w-4 text-[#35B6C9]" />
          </div>
          <p className="mt-3 text-[26px] font-bold text-white">
            +{xpToday} XP
          </p>
          <p className="mt-1 text-[12.5px] text-[#8E92A0]">
            Last active: {user.lastActiveDate || 'Not started yet'}
          </p>
        </div>
      </section>

      {/* 7-Day XP Bar Chart & Per-Language Completion Grid */}
      <div className="grid gap-6 xl:grid-cols-[1.15fr_1fr]">
        {/* 7-Day XP Activity Chart */}
        <section className="flex flex-col justify-between rounded-2xl border border-[#24252A] bg-[#111218] p-6">
          <div className="flex items-start justify-between gap-3 border-b border-[#1D1E25] pb-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.09em] text-[#9F7EF6] uppercase">
                7-Day XP History
              </p>
              <h2 className="mt-1 text-[20px] font-bold text-white">
                Daily learning velocity
              </h2>
              <p className="mt-0.5 text-[12.5px] text-[#7E8290]">
                Real XP earned per day from completed coding quizzes.
              </p>
            </div>
            <span className="rounded-full border border-[#322B4A] bg-[#1B172B] px-3 py-1 text-[12px] font-semibold text-[#DDD6FE]">
              {last7Days.reduce((s, d) => s + d.xp, 0)} XP / 7d
            </span>
          </div>

          <div className="mt-6 grid h-[210px] grid-cols-7 items-end gap-3 pt-6">
            {last7Days.map((day) => {
              const heightPct =
                day.xp === 0 ? 6 : Math.max(14, Math.round((day.xp / maxDayXp) * 100))

              return (
                <div
                  key={day.dateKey}
                  className="flex h-full flex-col items-center justify-end gap-2"
                >
                  <span
                    className={`text-[11px] font-semibold ${
                      day.xp > 0 ? 'text-[#DDD6FE]' : 'text-[#525665]'
                    }`}
                  >
                    {day.xp > 0 ? `+${day.xp}` : '0'}
                  </span>

                  <div className="flex h-[145px] w-full max-w-[42px] items-end rounded-xl bg-[#171922] p-1">
                    <div
                      className="w-full rounded-lg transition-all duration-300"
                      style={{
                        height: `${heightPct}%`,
                        background:
                          day.xp === 0
                            ? '#252836'
                            : day.isToday
                              ? 'linear-gradient(180deg, #57D8A9 0%, #10B981 100%)'
                              : 'linear-gradient(180deg, #A473FF 0%, #6D52FF 100%)',
                      }}
                    />
                  </div>

                  <span
                    className={`text-[11.5px] font-medium ${
                      day.isToday
                        ? 'font-bold text-[#57D8A9]'
                        : 'text-[#7E8290]'
                    }`}
                  >
                    {day.label}
                  </span>
                </div>
              )
            })}
          </div>
        </section>

        {/* Per-Language Completion Percentages */}
        <section className="rounded-2xl border border-[#24252A] bg-[#111218] p-6">
          <div className="border-b border-[#1D1E25] pb-4">
            <p className="text-[11px] font-semibold tracking-[0.09em] text-[#35B6C9] uppercase">
              Language Breakdown
            </p>
            <h2 className="mt-1 text-[20px] font-bold text-white">
              Per-language completion
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#7E8290]">
              Derived directly from your completed units across each track.
            </p>
          </div>

          <div className="mt-4 space-y-3.5">
            {trackedCourses.length === 0 ? (
              <p className="rounded-xl border border-dashed border-[#24252A] px-4 py-6 text-center text-[13px] text-[#6F7382]">
                No matching language tracks found.
              </p>
            ) : (
              trackedCourses.map((course) => {
                const prog = getCourseProgress(course, user.completedLessonIds)
                return (
                  <div
                    key={course.id}
                    className="rounded-xl border border-[#23242C] bg-[#15161C] p-4"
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
                          <p className="truncate text-[14px] font-bold text-white">
                            {course.language}
                          </p>
                          <p className="truncate text-[11.5px] text-[#7E8290]">
                            {prog.completedCount} / {prog.totalCount} units ·{' '}
                            {prog.earnedXp} / {prog.totalXp} XP
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span
                          className="text-[14px] font-bold"
                          style={{ color: course.accentColor }}
                        >
                          {prog.percentage}%
                        </span>
                        {enrolledSet.has(course.id) && prog.nextLesson && (
                          <button
                            type="button"
                            onClick={() =>
                              prog.isCourseComplete
                                ? onOpenCoursePath(course.id)
                                : onOpenLesson(course.id, prog.nextLesson.id)
                            }
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#2B2D3B] bg-[#1B1D26] px-2.5 text-[11.5px] font-semibold text-[#D4D6E2] transition hover:border-[#8E51FF] hover:text-white"
                          >
                            <span>
                              {prog.isCourseComplete ? 'Path' : 'Resume'}
                            </span>
                            <ArrowRightIcon className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#1F2026]">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${prog.percentage}%`,
                          backgroundColor: course.accentColor,
                        }}
                      />
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </section>
      </div>

      {/* Chronological XP Activity Log */}
      <section className="rounded-2xl border border-[#24252A] bg-[#111218] p-6">
        <div className="flex items-center justify-between border-b border-[#1D1E25] pb-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.09em] text-[#57D8A9] uppercase">
              Activity Log
            </p>
            <h2 className="mt-1 text-[19px] font-bold text-white">
              Recent quiz completions &amp; XP awards
            </h2>
          </div>
          <span className="text-[12px] text-[#7E8290]">
            {filteredHistory.length}{' '}
            {filteredHistory.length === 1 ? 'entry' : 'entries'}
          </span>
        </div>

        {filteredHistory.length === 0 ? (
          <p className="mt-4 rounded-xl border border-dashed border-[#24252A] px-4 py-7 text-center text-[13px] text-[#6F7382]">
            No quiz completions recorded yet — finish your first lesson quiz to see live XP history!
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-[#1C1E26]">
            {filteredHistory.slice(0, 15).map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#173B3A] bg-[#0F2525] text-[#57D8A9]">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[13.5px] font-semibold text-white">
                      {item.lessonTitle}
                    </p>
                    <p className="text-[11.5px] text-[#7E8290]">
                      {item.courseLanguage} · {item.dateKey}
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-[#173B3A] bg-[#0F2525] px-3 py-1 text-[12px] font-bold text-[#57D8A9]">
                  +{item.xpEarned} XP
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default ProgressView
