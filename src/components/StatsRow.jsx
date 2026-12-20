import {
  ArrowRightIcon,
  BoltIcon,
  FlameIcon,
  PlayIcon,
  StarIcon,
} from './Icons.jsx'

// Top 3-card summary row matching the Figma prototype with live XP, Level & Streak props.
function StatsRow({
  streakDays,
  level,
  currentXp,
  nextLevelXp,
  xpToday,
  remainingTasks,
}) {
  const xpPercent = Math.min(100, Math.round((currentXp / nextLevelXp) * 100))

  return (
    <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-[1.55fr_1fr_1fr]">
      {/* Card 1: Streak hero card */}
      <div
        className="relative flex min-h-[268px] flex-col justify-between overflow-hidden rounded-2xl border border-[#332951] p-6 sm:p-7 md:col-span-2 xl:col-span-1"
        style={{
          background:
            'radial-gradient(circle at 80% 62%, rgba(124, 91, 255, 0.36) 0%, rgba(124, 91, 255, 0) 52%), linear-gradient(135deg, #171324 0%, #1C162F 48%, #302054 100%)',
        }}
      >
        {/* Decorative concentric rings */}
        <div className="pointer-events-none absolute bottom-[-88px] right-[-18px] h-[290px] w-[290px] rounded-full border border-white/[0.05]" />
        <div className="pointer-events-none absolute bottom-[-38px] right-[32px] h-[190px] w-[190px] rounded-full border border-white/[0.06]" />

        {/* Tilted glowing lightning badge */}
        <div
          className="pointer-events-none absolute bottom-[28px] right-[32px] hidden h-[82px] w-[82px] rotate-[8deg] items-center justify-center rounded-[22px] text-white shadow-[0_14px_45px_rgba(118,98,253,0.48)] sm:flex xl:bottom-[34px] xl:right-[68px] xl:h-[86px] xl:w-[86px]"
          style={{
            background: 'linear-gradient(135deg, #8B6BFF 0%, #6358FC 100%)',
          }}
        >
          <BoltIcon className="h-9 w-9" />
        </div>

        {/* Top pill */}
        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#DDD6FE]">
            <FlameIcon className="h-3.5 w-3.5 text-[#D7D0F9]" />
            <span>{streakDays} DAY STREAK</span>
          </span>
        </div>

        {/* Middle heading */}
        <div className="relative z-10 mt-6">
          <h2 className="text-[26px] leading-[1.2] font-bold tracking-[-0.02em] text-white sm:text-[28px]">
            Keep your momentum going.
          </h2>
          <p className="mt-2.5 max-w-[300px] text-[13.5px] leading-relaxed text-[#A39BBE]">
            You&apos;re on track to beat your most productive week yet.
          </p>
        </div>

        {/* Bottom link */}
        <div className="relative z-10 mt-7">
          <a
            href="#study-progress"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-white transition hover:text-[#D7D0F9]"
          >
            <span>View weekly insights</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Card 2: Current Level / XP */}
      <div className="flex min-h-[268px] flex-col justify-between rounded-2xl border border-[#24252A] bg-[#111218] p-6">
        <div className="flex items-start justify-between gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#493A19] bg-[#292316] text-[#FACC15]">
            <StarIcon className="h-[18px] w-[18px]" />
          </div>

          <span className="rounded-full border border-[#173B3A] bg-[#0F2525] px-2.5 py-1 text-[11.5px] font-semibold text-[#57D8A9]">
            +{xpToday} XP today
          </span>
        </div>

        <div className="mt-6">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-[#6F7382] uppercase">
            Current Level
          </p>

          <div className="mt-2 flex items-baseline justify-between gap-2">
            <p className="text-[28px] leading-none font-bold tracking-[-0.02em] text-white">
              Level {level}
            </p>
            <p className="text-[12px] font-medium text-[#6F7382]">
              {currentXp.toLocaleString()} / {nextLevelXp.toLocaleString()} XP
            </p>
          </div>

          {/* Amber-to-orange XP bar */}
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#1F2026]">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${xpPercent}%`,
                background: 'linear-gradient(90deg, #FFCC2D 0%, #FF9F15 100%)',
              }}
            />
          </div>
        </div>

        <p className="mt-4 text-[12.5px] leading-relaxed text-[#6F7382]">
          {remainingTasks === 0
            ? 'All daily tasks complete — awesome streak!'
            : `Complete ${remainingTasks} more ${
                remainingTasks === 1 ? 'task' : 'tasks'
              } to reach your next milestone.`}
        </p>
      </div>

      {/* Card 3: Guided Focus */}
      <div className="flex min-h-[268px] flex-col justify-between rounded-2xl border border-[#24252A] bg-[#111218] p-6">
        <div className="flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E535D] bg-[#0F252E] text-[#4DC4D6]">
            <PlayIcon className="h-[18px] w-[18px]" />
          </div>

          <span className="text-[10.5px] font-semibold tracking-[0.08em] text-[#666A78] uppercase">
            Daily Pick
          </span>
        </div>

        <div className="mt-6">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-[#35B6C9] uppercase">
            Guided Focus
          </p>
          <h3 className="mt-2 text-[22px] leading-tight font-bold tracking-[-0.015em] text-white">
            Deep work sprint
          </h3>
          <p className="mt-2.5 text-[13px] leading-relaxed text-[#7E8290]">
            A guided 25-minute session to clear your mind and get into flow.
          </p>
        </div>

        <div className="mt-4">
          <a
            href="#daily-tasks"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#35B6C9] transition hover:text-[#67D5E5]"
          >
            <span>Start session</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default StatsRow
