import { useEffect, useMemo, useState } from 'react'
import { FlameIcon, StarIcon, TrophyIcon } from './Icons.jsx'
import {
  buildRankedEntries,
  formatCountdown,
  getIstWeekWindow,
  loadAndSyncLeaderboard,
  restoreDemoSeedData,
  triggerDemoWeeklyReset,
} from '../data/weeklyLeaderboard.js'

const MEDAL_STYLES = {
  1: {
    label: 'Gold',
    card: 'border-[#F59E0B]/60 bg-gradient-to-br from-[#3A280D] via-[#1C1A19] to-[#131A2A]',
    ring: 'ring-2 ring-[#FACC15]',
    badge: 'bg-[#F59E0B] text-[#291704]',
    row: 'border-[#F59E0B]/45 bg-[#F59E0B]/[0.08]',
    rankText: 'text-[#FDE047]',
  },
  2: {
    label: 'Silver',
    card: 'border-[#CBD5E1]/50 bg-gradient-to-br from-[#273140] via-[#161D2B] to-[#131A2A]',
    ring: 'ring-2 ring-[#CBD5E1]',
    badge: 'bg-[#CBD5E1] text-[#0F172A]',
    row: 'border-[#CBD5E1]/35 bg-[#CBD5E1]/[0.07]',
    rankText: 'text-[#E2E8F0]',
  },
  3: {
    label: 'Bronze',
    card: 'border-[#C2783B]/55 bg-gradient-to-br from-[#332016] via-[#1B191E] to-[#131A2A]',
    ring: 'ring-2 ring-[#D98245]',
    badge: 'bg-[#C2783B] text-[#1C0F06]',
    row: 'border-[#C2783B]/40 bg-[#C2783B]/[0.08]',
    rankText: 'text-[#FDBA74]',
  },
}

function StudentAvatar({ entry, sizeClass = 'h-10 w-10', ringClass = '' }) {
  if (entry.avatar) {
    return (
      <img
        src={entry.avatar}
        alt={entry.username}
        className={`${sizeClass} shrink-0 rounded-full object-cover object-top ${ringClass}`}
      />
    )
  }

  return (
    <div
      aria-label={entry.username}
      className={`${sizeClass} flex shrink-0 items-center justify-center rounded-full border border-primary/45 bg-primary/20 text-[13px] font-bold text-primary ${ringClass}`}
    >
      {entry.initials}
    </div>
  )
}

// Weekly Leaderboard page with Asia/Kolkata Monday 00:00 reset, countdown timer,
// top 3 gold/silver/bronze podium, highlighted user rank, and previous week's winners.
function WeeklyLeaderboardView({ user }) {
  const [nowMs, setNowMs] = useState(() => Date.now())
  const [boardBundle, setBoardBundle] = useState(() =>
    loadAndSyncLeaderboard(user, new Date()),
  )
  const [notice, setNotice] = useState('')

  // Live 1-second countdown tick + automatic rollover at Monday 00:00 IST
  useEffect(() => {
    const timer = window.setInterval(() => {
      const currentNow = new Date()
      setNowMs(currentNow.getTime())

      const liveWindow = getIstWeekWindow(currentNow)
      if (liveWindow.weekKey !== boardBundle.state.activeWeekKey) {
        const synced = loadAndSyncLeaderboard(user, currentNow)
        setBoardBundle(synced)
        setNotice(
          'New week started (Monday 00:00 IST)! Previous winners archived and weekly rankings reset. Lifetime XP is unchanged.',
        )
      }
    }, 1000)

    return () => window.clearInterval(timer)
  }, [user, boardBundle.state.activeWeekKey])

  // Sync if signed-in user switches or earns XP
  const weekWindow = useMemo(() => getIstWeekWindow(new Date(nowMs)), [nowMs])
  const countdown = useMemo(
    () => formatCountdown(weekWindow.remainingMs),
    [weekWindow.remainingMs],
  )

  const rankings = useMemo(
    () =>
      buildRankedEntries({
        user,
        demoParticipants: boardBundle.state.demoParticipants,
        weekWindow,
      }),
    [user, boardBundle.state.demoParticipants, weekWindow],
  )

  const topThree = rankings.slice(0, 3)
  const currentUserEntry = rankings.find((entry) => entry.isCurrentUser) || null
  const nextAbove =
    currentUserEntry && currentUserEntry.rank > 1
      ? rankings[currentUserEntry.rank - 2]
      : null
  const xpGapToNext = nextAbove
    ? Math.max(0, nextAbove.weeklyXp - currentUserEntry.weeklyXp + 1)
    : 0

  const handleSimulateReset = () => {
    const updated = triggerDemoWeeklyReset(boardBundle.state, user, weekWindow)
    setBoardBundle({ state: updated, weekWindow, didAutoReset: false })
    setNotice(
      'Demo weekly reset applied: top 3 archived into Previous Week\'s Winners and demo weekly XP reset to 0. All lifetime XP remains unchanged.',
    )
  }

  const handleRestoreDemo = () => {
    const fresh = restoreDemoSeedData(new Date())
    setBoardBundle({ state: fresh, weekWindow, didAutoReset: false })
    setNotice('Demo leaderboard sample data restored.')
  }

  return (
    <div className="space-y-6">
      {/* Transparent demo-data banner */}
      <section className="rounded-2xl border border-amber/35 bg-amber/10 px-5 py-3.5 text-[12.5px] leading-relaxed text-amber-100">
        <span className="mr-2 inline-flex rounded-full border border-amber/40 bg-amber/20 px-2.5 py-0.5 text-[10.5px] font-bold tracking-[0.06em] text-amber uppercase">
          Demo Data · localStorage
        </span>
        Competitors marked <strong>(Demo)</strong> are sample profiles stored
        locally in your browser — not real users. Your Weekly XP and Total XP
        come live from your Play and Learn account.
      </section>

      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-primary/40 bg-surface px-4 py-2.5 text-[13px] text-emerald-100"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice('')}
            className="shrink-0 cursor-pointer text-[12px] text-slate-400 hover:text-white"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Header + IST countdown */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.09em] text-amber uppercase">
              <TrophyIcon className="h-3.5 w-3.5" />
              <span>Weekly Leaderboard · {weekWindow.rangeLabel}</span>
            </div>
            <h1 className="mt-2 text-[26px] leading-[1.18] font-bold tracking-[-0.02em] text-slate-50 sm:text-[32px]">
              Climb the weekly rankings
            </h1>
            <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">
              Rankings sort by XP earned this week and reset every{' '}
              <strong className="text-slate-200">
                Monday at 00:00 (Asia/Kolkata)
              </strong>
              . Lifetime XP is always preserved.
            </p>
          </div>

          {/* Live countdown box */}
          <div className="w-full rounded-2xl border border-secondary/35 bg-inset p-4 sm:w-auto sm:min-w-[265px]">
            <p className="text-[10.5px] font-bold tracking-[0.08em] text-secondary uppercase">
              Week Ends In (IST)
            </p>
            <p className="mt-1.5 font-mono text-[24px] font-extrabold tracking-tight text-slate-50">
              {countdown.formatted}
            </p>
            <p className="mt-1 text-[11.5px] text-slate-400">
              Next reset: {weekWindow.nextResetLabel}
            </p>
          </div>
        </div>

        {/* Highlighted current user rank summary + test reset controls */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/35 bg-primary/10 p-4">
          {currentUserEntry ? (
            <div className="flex flex-wrap items-center gap-4">
              <StudentAvatar
                entry={currentUserEntry}
                sizeClass="h-12 w-12"
                ringClass="ring-2 ring-primary/60"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold tracking-[0.07em] text-primary uppercase">
                    Your Current Rank
                  </span>
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[10.5px] font-extrabold text-[#052E16]">
                    #{currentUserEntry.rank}
                  </span>
                </div>
                <p className="mt-0.5 text-[15px] font-bold text-white">
                  {currentUserEntry.username}
                </p>
                <p className="text-[12px] text-slate-300">
                  <strong className="text-emerald-300">
                    {currentUserEntry.weeklyXp.toLocaleString()} Weekly XP
                  </strong>{' '}
                  · {currentUserEntry.totalXp.toLocaleString()} Total XP
                  {nextAbove
                    ? ` · ${xpGapToNext} XP to pass #${nextAbove.rank}`
                    : ' · Leading the week!'}
                </p>
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSimulateReset}
              className="cursor-pointer rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-[11.5px] font-semibold text-slate-200 transition hover:border-secondary hover:text-white"
            >
              Simulate Reset (Demo)
            </button>
            <button
              type="button"
              onClick={handleRestoreDemo}
              className="cursor-pointer rounded-lg border border-border-subtle bg-inset px-3 py-1.5 text-[11.5px] font-semibold text-slate-400 transition hover:border-border-strong hover:text-slate-200"
            >
              Restore Demo Data
            </button>
          </div>
        </div>
      </section>

      {/* Top 3 Podium: Gold, Silver, Bronze */}
      <section aria-label="Top 3 weekly students" className="grid gap-4 md:grid-cols-3">
        {topThree.map((entry) => {
          const medal = MEDAL_STYLES[entry.rank] || MEDAL_STYLES[3]
          return (
            <article
              key={entry.id}
              className={`relative flex flex-col items-center rounded-2xl border p-6 text-center transition ${medal.card} ${
                entry.isCurrentUser ? 'shadow-[0_0_24px_rgba(34,197,94,0.22)]' : ''
              }`}
            >
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase ${medal.badge}`}
              >
                <TrophyIcon className="h-3.5 w-3.5" />
                <span>
                  #{entry.rank} · {medal.label}
                </span>
              </span>

              <div className="mt-4">
                <StudentAvatar
                  entry={entry}
                  sizeClass="h-16 w-16"
                  ringClass={medal.ring}
                />
              </div>

              <h2 className="mt-3 text-[17px] font-bold text-white">
                {entry.username}
              </h2>

              <span className="mt-1 rounded-full border border-white/10 bg-black/25 px-2 py-0.5 text-[10px] font-semibold text-slate-300 uppercase">
                {entry.isCurrentUser ? 'You' : 'Demo Profile'}
              </span>

              <div className="mt-4 flex w-full items-center justify-center gap-3 border-t border-white/10 pt-4 text-[12.5px]">
                <div>
                  <p className="text-[10.5px] text-slate-400 uppercase">Weekly</p>
                  <p className={`font-mono font-bold ${medal.rankText}`}>
                    {entry.weeklyXp.toLocaleString()} XP
                  </p>
                </div>
                <div className="h-7 w-px bg-white/10" />
                <div>
                  <p className="text-[10.5px] text-slate-400 uppercase">Lifetime</p>
                  <p className="font-mono font-semibold text-slate-200">
                    {entry.totalXp.toLocaleString()} XP
                  </p>
                </div>
              </div>
            </article>
          )
        })}
      </section>

      {/* Main layout: Full Rankings List + Previous Week's Winners */}
      <div className="grid gap-6 xl:grid-cols-[1.55fr_0.95fr] xl:items-start">
        {/* Full Weekly Rankings */}
        <section className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.09em] text-secondary uppercase">
                Standings
              </p>
              <h2 className="mt-0.5 text-[20px] font-bold text-slate-50">
                All Weekly Rankings
              </h2>
            </div>
            <span className="rounded-full border border-border-subtle bg-inset px-3 py-1 text-[11.5px] font-semibold text-slate-300">
              {rankings.length} participants
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {rankings.map((entry) => {
              const medal = MEDAL_STYLES[entry.rank]
              const rowClass = entry.isCurrentUser
                ? 'border-primary/55 bg-primary/12 shadow-[0_0_18px_rgba(34,197,94,0.14)]'
                : medal
                  ? medal.row
                  : 'border-border-subtle bg-inset hover:border-border-strong'

              return (
                <div
                  key={entry.id}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 transition ${rowClass}`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      className={`w-8 shrink-0 font-mono text-[15px] font-extrabold ${
                        medal
                          ? medal.rankText
                          : entry.isCurrentUser
                            ? 'text-primary'
                            : 'text-slate-400'
                      }`}
                    >
                      #{entry.rank}
                    </span>

                    <StudentAvatar
                      entry={entry}
                      sizeClass="h-10 w-10"
                      ringClass={
                        medal
                          ? medal.ring
                          : entry.isCurrentUser
                            ? 'ring-2 ring-primary/60'
                            : ''
                      }
                    />

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-[14px] font-bold text-slate-50">
                          {entry.username}
                        </p>
                        {entry.isCurrentUser ? (
                          <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-extrabold text-[#052E16] uppercase">
                            You
                          </span>
                        ) : (
                          <span className="rounded-full border border-border-subtle bg-surface px-2 py-0.5 text-[9.5px] font-semibold text-slate-400 uppercase">
                            Demo
                          </span>
                        )}
                      </div>
                      <p className="text-[11.5px] text-slate-400">
                        Lifetime: {entry.totalXp.toLocaleString()} XP
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-right">
                    <div>
                      <p className="inline-flex items-center gap-1 font-mono text-[14.5px] font-extrabold text-amber">
                        <StarIcon className="h-3.5 w-3.5" />
                        {entry.weeklyXp.toLocaleString()} XP
                      </p>
                      <p className="text-[10.5px] text-slate-500 uppercase">
                        This Week
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Previous Week's Winners */}
        <aside className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.09em] text-amber uppercase">
                Hall of Fame
              </p>
              <h2 className="mt-0.5 text-[19px] font-bold text-slate-50">
                Previous Week&apos;s Winners
              </h2>
              <p className="mt-0.5 text-[12px] text-slate-400">
                {boardBundle.state.previousRangeLabel ||
                  weekWindow.previousRangeLabel}
              </p>
            </div>
            <FlameIcon className="h-5 w-5 text-amber" />
          </div>

          <div className="mt-4 space-y-3">
            {(boardBundle.state.previousWeekWinners || []).map((winner) => {
              const medal = MEDAL_STYLES[winner.rank] || MEDAL_STYLES[3]
              return (
                <div
                  key={`${winner.rank}-${winner.username}`}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 ${medal.row}`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${medal.badge}`}
                    >
                      {winner.rank}
                    </span>
                    <StudentAvatar
                      entry={winner}
                      sizeClass="h-9 w-9"
                      ringClass={medal.ring}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-bold text-slate-50">
                        {winner.username}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {medal.label} Winner
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[12.5px] font-bold ${medal.rankText}`}
                  >
                    {winner.weeklyXp.toLocaleString()} XP
                  </span>
                </div>
              )
            })}
          </div>

          <p className="mt-4 rounded-xl border border-border-subtle bg-inset p-3 text-[11.5px] leading-relaxed text-slate-400">
            Every Monday at 00:00 IST, the top 3 weekly leaders are archived
            here and weekly XP counters restart from zero. Your lifetime XP
            never resets.
          </p>
        </aside>
      </div>
    </div>
  )
}

export default WeeklyLeaderboardView
