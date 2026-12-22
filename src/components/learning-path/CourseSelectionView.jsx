import {
  ArrowRightIcon,
  BoltIcon,
  CodeIcon,
  RouteIcon,
  SparkleIcon,
} from '../Icons.jsx'

const COURSE_ICONS = {
  code: CodeIcon,
  sparkle: SparkleIcon,
  bolt: BoltIcon,
}

// Course selection page presenting available interactive learning paths.
function CourseSelectionView({ courses, onSelectCourse }) {
  return (
    <div className="space-y-6">
      {/* Header banner matching the Play and Learn slate-green theme */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-7">
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.09em] text-primary uppercase">
          <RouteIcon className="h-3.5 w-3.5" />
          <span>Learning Paths</span>
        </div>
        <h1 className="mt-2 text-[26px] leading-[1.18] font-bold tracking-[-0.02em] text-slate-50 sm:text-[32px]">
          Choose a course to explore
        </h1>
        <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-slate-400">
          Select any track below to launch its winding chapter-by-chapter
          learning path. Each course includes sample lessons, checkpoints, and
          a chapter challenge.
        </p>
      </section>

      {/* 3-column responsive course cards */}
      <section
        aria-label="Available learning paths"
        className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
      >
        {courses.map((course) => {
          const Icon = COURSE_ICONS[course.iconType] || RouteIcon
          const totalSteps = course.chapters.reduce(
            (sum, chapter) => sum + chapter.lessons.length,
            0,
          )
          const completedSteps = course.chapters.reduce(
            (sum, chapter) =>
              sum +
              chapter.lessons.filter((lesson) => lesson.status === 'completed')
                .length,
            0,
          )
          const progressPercent =
            totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0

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
    </div>
  )
}

export default CourseSelectionView
