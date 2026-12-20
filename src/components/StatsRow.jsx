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
        className="relative flex min-h-[256px] flex-col justify-between overflow-hidden rounded-2xl border border-[#332951] p-6 sm:p-7 md:col-span-2 xl:col-span-1"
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
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#DDD6FE] uppercase">
            <FlameIcon className="h-3.5 w-3.5 text-[#F59E0B]" />
            <span>
              {streakDays} {streakDays === 1 ? 'DAY' : 'DAY'} STREAK
            </span>
          </span>
        </div>

        {/* Middle heading */}
        <div className="relative z-10 mt-6">
          <h2 className="text-[26px] leading-[1.2] font-bold tracking-[-0.02em] text-white sm:text-[28px]">
            {streakDays > 0
              ? 'Keep your coding streak alive.'
              : 'Start your coding streak today.'}
          </h2>
          <p className="mt-2.5 max-w-[315px] text-[13.5px] leading-relaxed text-[#A39BBE]">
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
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-white transition hover:text-[#D7D0F9]"
          >
            <span>View XP & streak analytics</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Card 2: Current Level / XP */}
      <div className="flex min-h-[256px] flex-col justify-between rounded-2xl border border-[#24252A] bg-[#111218] p-6">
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
              Level {levelInfo.level}
            </p>
            <p className="text-[12px] font-medium text-[#6F7382]">
              {levelInfo.currentXp.toLocaleString()} /{' '}
              {levelInfo.nextLevelXp.toLocaleString()} XP
            </p>
          </div>

          {/* Amber-to-orange XP bar */}
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#1F2026]">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${levelInfo.progressPercent}%`,
                background: 'linear-gradient(90deg, #FFCC2D 0%, #FF9F15 100%)',
              }}
            />
          </div>
        </div>

        <p className="mt-4 text-[12.5px] leading-relaxed text-[#6F7382]">
          Earn{' '}
          <span className="font-semibold text-[#D4D6E2]">
            {levelInfo.xpToNextLevel} more XP
          </span>{' '}
          to unlock Level {levelInfo.level + 1}.
        </p>
      </div>

      {/* Card 3: Next Unlocked Lesson Pick */}
      <div className="flex min-h-[256px] flex-col justify-between rounded-2xl border border-[#24252A] bg-[#111218] p-6">
        <div className="flex items-start justify-between gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E535D] bg-[#0F252E] text-[#4DC4D6]">
            <PlayIcon className="h-[18px] w-[18px]" />
          </div>

          <span className="rounded-full border border-[#262832] bg-[#171820] px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.06em] text-[#A8B0C2] uppercase">
            {nextUpItem
              ? `+${nextUpItem.lesson.xpReward} XP`
              : 'Skill Paths'}
          </span>
        </div>

        <div className="mt-6">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-[#35B6C9] uppercase">
            {nextUpItem
              ? `${nextUpItem.course.language} · Next Unlocked Unit`
              : 'All Enrolled Units Complete'}
          </p>
          <h3 className="mt-2 line-clamp-2 text-[20px] leading-tight font-bold tracking-[-0.015em] text-white">
            {nextUpItem
              ? nextUpItem.lesson.title
              : 'Explore Library or create a course'}
          </h3>
          <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-[#7E8290]">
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
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#35B6C9] transition hover:text-[#67D5E5]"
            >
              <span>Resume unit</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('add-course')}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#35B6C9] transition hover:text-[#67D5E5]"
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
