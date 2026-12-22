import {
  ArrowRightIcon,
  BoltIcon,
  FlameIcon,
  PlayIcon,
  StarIcon,
} from './Icons.jsx'
import { getLevelProgress } from '../services/db.ts'

// Top 3-card summary row preserving the Figma dark purple visual theme with live XP, Level, Streak, and Next Unlocked Lesson.
function StatsRow({
  streakDays,
  xp,
  xpToday,
  nextUpItem,
  onNavigate,
  onStartLesson,
}) {
  const levelInfo = getLevelProgress(xp)

  return (
    <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-[1.55fr_1fr_1fr]">
      {/* Card 1: Streak hero card */}
      <div
        className="relative flex min-h-[256px] flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle p-6 sm:p-7 md:col-span-2 xl:col-span-1"
        style={{
          background:
            'radial-gradient(circle at 82% 60%, rgba(34, 197, 94, 0.14) 0%, rgba(34, 197, 94, 0) 54%), linear-gradient(135deg, #131A2A 0%, #162033 55%, #1B253B 100%)',
        }}
      >
        {/* Decorative concentric rings */}
        <div className="pointer-events-none absolute bottom-[-88px] right-[-18px] h-[290px] w-[290px] rounded-full border border-white/[0.04]" />
        <div className="pointer-events-none absolute bottom-[-38px] right-[32px] h-[190px] w-[190px] rounded-full border border-white/[0.05]" />

        {/* Tilted glowing streak/lightning badge */}
        <div className="pointer-events-none absolute bottom-[28px] right-[32px] hidden h-[82px] w-[82px] rotate-[8deg] items-center justify-center rounded-[22px] border border-amber/30 bg-amber/15 text-amber shadow-[0_14px_40px_rgba(245,158,11,0.2)] sm:flex xl:bottom-[34px] xl:right-[68px] xl:h-[86px] xl:w-[86px]">
          <BoltIcon className="h-9 w-9" />
        </div>

        {/* Top pill */}
        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/30 bg-amber/10 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-amber uppercase">
            <FlameIcon className="h-3.5 w-3.5" />
            <span>
              {streakDays} {streakDays === 1 ? 'DAY' : 'DAY'} STREAK
            </span>
          </span>
        </div>

        {/* Middle heading */}
        <div className="relative z-10 mt-6">
          <h2 className="text-[26px] leading-[1.2] font-bold tracking-[-0.02em] text-slate-50 sm:text-[28px]">
            {streakDays > 0
              ? 'Keep your coding streak alive.'
              : 'Start your coding streak today.'}
          </h2>
          <p className="mt-2.5 max-w-[315px] text-[13.5px] leading-relaxed text-slate-400">
            {xpToday > 0
              ? `Awesome work! You earned +${xpToday} XP today and locked in today's activity.`
              : 'Complete one lesson quiz today to earn XP and extend your daily streak.'}
          </p>
        </div>

        {/* Bottom link */}
        <div className="relative z-10 mt-7">
          <button
            type="button"
            onClick={() => onNavigate('progress')}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-primary transition hover:text-emerald-300"
          >
            <span>View XP & streak analytics</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Card 2: Current Level / XP */}
      <div className="flex min-h-[256px] flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6">
        <div className="flex items-start justify-between gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber/30 bg-amber/10 text-amber">
            <StarIcon className="h-[18px] w-[18px]" />
          </div>

          <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[11.5px] font-semibold text-primary">
            +{xpToday} XP today
          </span>
        </div>

        <div className="mt-6">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
            Current Level
          </p>

          <div className="mt-2 flex items-baseline justify-between gap-2">
            <p className="text-[28px] leading-none font-bold tracking-[-0.02em] text-slate-50">
              Level {levelInfo.level}
            </p>
            <p className="text-[12px] font-medium text-slate-400">
              {levelInfo.currentXp.toLocaleString()} /{' '}
              {levelInfo.nextLevelXp.toLocaleString()} XP
            </p>
          </div>

          {/* Warm amber XP bar */}
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-inset">
            <div
              className="h-full rounded-full bg-amber transition-all duration-300"
              style={{
                width: `${levelInfo.progressPercent}%`,
              }}
            />
          </div>
        </div>

        <p className="mt-4 text-[12.5px] leading-relaxed text-slate-400">
          Earn{' '}
          <span className="font-semibold text-slate-200">
            {levelInfo.xpToNextLevel} more XP
          </span>{' '}
          to unlock Level {levelInfo.level + 1}.
        </p>
      </div>

      {/* Card 3: Next Unlocked Lesson Pick */}
      <div className="flex min-h-[256px] flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6">
        <div className="flex items-start justify-between gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10 text-secondary">
            <PlayIcon className="h-[18px] w-[18px]" />
          </div>

          <span className="rounded-full border border-border-subtle bg-inset px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.06em] text-amber uppercase">
            {nextUpItem
              ? `+${nextUpItem.lesson.xpReward} XP`
              : 'Skill Paths'}
          </span>
        </div>

        <div className="mt-6">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-secondary uppercase">
            {nextUpItem
              ? `${nextUpItem.course.language} · Next Unlocked Unit`
              : 'All Enrolled Units Complete'}
          </p>
          <h3 className="mt-2 line-clamp-2 text-[20px] leading-tight font-bold tracking-[-0.015em] text-slate-50">
            {nextUpItem
              ? nextUpItem.lesson.title
              : 'Explore Library or create a course'}
          </h3>
          <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-slate-400">
            {nextUpItem
              ? nextUpItem.lesson.summary
              : 'You finished every lesson in your active tracks—enroll in a new language or add a custom course!'}
          </p>
        </div>

        <div className="mt-4">
          {nextUpItem ? (
            <button
              type="button"
              onClick={() =>
                onStartLesson(nextUpItem.course.id, nextUpItem.lesson.id)
              }
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-secondary transition hover:text-sky-300"
            >
              <span>Resume unit</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('add-course')}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-secondary transition hover:text-sky-300"
            >
              <span>Create custom course</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

export default StatsRow
