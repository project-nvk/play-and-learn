// Colorful chapter header card used to organize milestones along the path.
function ChapterDivider({ chapter }) {
  const completedCount = chapter.lessons.filter(
    (lesson) => lesson.status === 'completed',
  ).length

  return (
    <div
      className="relative overflow-hidden rounded-2xl border p-5 sm:p-6"
      style={{
        background: chapter.accent.gradient,
        borderColor: chapter.accent.border,
      }}
    >
      {/* Decorative subtle ring echo matching StatsRow hero card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-10 h-44 w-44 rounded-full border border-white/[0.06]"
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3.5">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[14px] font-bold shadow-lg"
            style={{
              backgroundColor: chapter.accent.badgeBg,
              color: chapter.accent.badgeText,
            }}
          >
            {chapter.number}
          </span>

          <div>
            <p
              className="text-[11px] font-semibold tracking-[0.09em] uppercase"
              style={{ color: chapter.accent.labelColor }}
            >
              Chapter {chapter.number}
            </p>
            <h3 className="mt-0.5 text-[19px] font-bold tracking-[-0.015em] text-white sm:text-[21px]">
              {chapter.title}
            </h3>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[#B2B6C7]">
              {chapter.description}
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[11.5px] font-semibold text-[#E5E7EB]">
          {completedCount} / {chapter.lessons.length} done
        </span>
      </div>
    </div>
  )
}

export default ChapterDivider
