// Weekly Leaderboard data & Asia/Kolkata (IST) Monday 00:00 reset helpers.
// All competitors other than the signed-in user are clearly labeled demo profiles
// stored locally in localStorage — no backend or fabricated real users.

import aangImg from '../../img/characters/aang.jpg'
import dianaImg from '../../img/characters/diana.jpg'
import hermioneImg from '../../img/characters/hermione.jpg'
import sherlockImg from '../../img/characters/sherlock.jpg'
import tonyImg from '../../img/characters/tony.jpg'
import yodaImg from '../../img/characters/yoda.jpg'

export const IST_TIMEZONE = 'Asia/Kolkata'
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000 // UTC+05:30 (no DST)
const DAY_MS = 24 * 60 * 60 * 1000
const WEEK_MS = 7 * DAY_MS
const STORAGE_KEY = 'play_and_learn_weekly_leaderboard_v1'

// Clearly labeled demo student profiles using existing local character portraits.
const DEMO_SEED_PARTICIPANTS = [
  {
    id: 'demo-hermione',
    username: 'Hermione (Demo)',
    avatar: hermioneImg,
    initials: 'HG',
    weeklyXp: 340,
    totalXp: 2480,
    isDemo: true,
  },
  {
    id: 'demo-tony',
    username: 'Tony (Demo)',
    avatar: tonyImg,
    initials: 'TS',
    weeklyXp: 285,
    totalXp: 2110,
    isDemo: true,
  },
  {
    id: 'demo-sherlock',
    username: 'Sherlock (Demo)',
    avatar: sherlockImg,
    initials: 'SH',
    weeklyXp: 220,
    totalXp: 1790,
    isDemo: true,
  },
  {
    id: 'demo-diana',
    username: 'Diana (Demo)',
    avatar: dianaImg,
    initials: 'DP',
    weeklyXp: 155,
    totalXp: 1520,
    isDemo: true,
  },
  {
    id: 'demo-aang',
    username: 'Aang (Demo)',
    avatar: aangImg,
    initials: 'AA',
    weeklyXp: 95,
    totalXp: 980,
    isDemo: true,
  },
  {
    id: 'demo-yoda',
    username: 'Yoda (Demo)',
    avatar: yodaImg,
    initials: 'YD',
    weeklyXp: 45,
    totalXp: 1240,
    isDemo: true,
  },
]

const SEED_PREVIOUS_WINNERS = [
  {
    rank: 1,
    username: 'Tony (Demo)',
    avatar: tonyImg,
    initials: 'TS',
    weeklyXp: 410,
    isDemo: true,
    isCurrentUser: false,
  },
  {
    rank: 2,
    username: 'Hermione (Demo)',
    avatar: hermioneImg,
    initials: 'HG',
    weeklyXp: 375,
    isDemo: true,
    isCurrentUser: false,
  },
  {
    rank: 3,
    username: 'Diana (Demo)',
    avatar: dianaImg,
    initials: 'DP',
    weeklyXp: 290,
    isDemo: true,
    isCurrentUser: false,
  },
]

function formatIstDateKey(utcMs) {
  const shifted = new Date(utcMs + IST_OFFSET_MS)
  const y = shifted.getUTCFullYear()
  const m = String(shifted.getUTCMonth() + 1).padStart(2, '0')
  const d = String(shifted.getUTCDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function formatIstShortDate(utcMs) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIMEZONE,
    month: 'short',
    day: 'numeric',
  }).format(new Date(utcMs))
}

/**
 * Returns the exact Monday 00:00:00 IST -> next Monday 00:00:00 IST window
 * containing `now`. Uses fixed UTC+05:30 math since India observes no DST.
 */
export function getIstWeekWindow(now = new Date()) {
  const nowMs = now instanceof Date ? now.getTime() : Number(now)
  const shifted = new Date(nowMs + IST_OFFSET_MS)

  const year = shifted.getUTCFullYear()
  const month = shifted.getUTCMonth()
  const date = shifted.getUTCDate()
  // JS getUTCDay(): 0 = Sun, 1 = Mon, ... 6 = Sat -> convert to days since Monday
  const daysSinceMonday = (shifted.getUTCDay() + 6) % 7

  const mondayShiftedMs = Date.UTC(year, month, date - daysSinceMonday, 0, 0, 0, 0)
  const startMs = mondayShiftedMs - IST_OFFSET_MS
  const endMs = startMs + WEEK_MS
  const weekKey = formatIstDateKey(startMs)
  const prevStartMs = startMs - WEEK_MS
  const prevEndMs = startMs - 1

  const nextResetLabel = new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIMEZONE,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(endMs))

  return {
    weekKey,
    startMs,
    endMs,
    startIso: new Date(startMs).toISOString(),
    endIso: new Date(endMs).toISOString(),
    remainingMs: Math.max(0, endMs - nowMs),
    rangeLabel: `${formatIstShortDate(startMs)} – ${formatIstShortDate(endMs - 1)}`,
    previousRangeLabel: `${formatIstShortDate(prevStartMs)} – ${formatIstShortDate(prevEndMs)}`,
    nextResetLabel: `${nextResetLabel} IST`,
  }
}

export function formatCountdown(remainingMs) {
  const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000))
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return {
    days,
    hours,
    minutes,
    seconds,
    formatted: `${days}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`,
  }
}

/**
 * Computes the current user's real weekly XP from `user.xpHistory` entries
 * whose timestamps fall inside the active IST Monday–Sunday window.
 * Lifetime `user.xp` is never altered here.
 */
export function getUserWeeklyXp(user, weekWindow) {
  if (!user?.xpHistory || !Array.isArray(user.xpHistory)) return 0
  return user.xpHistory.reduce((sum, entry) => {
    const xp = Number(entry?.xpEarned)
    if (!Number.isFinite(xp) || xp <= 0) return sum

    const tsMs = entry?.timestamp ? Date.parse(entry.timestamp) : NaN
    if (!Number.isFinite(tsMs)) return sum

    if (tsMs >= weekWindow.startMs && tsMs < weekWindow.endMs) {
      return sum + xp
    }
    return sum
  }, 0)
}

function getInitials(name = 'You') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'U'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function buildRankedEntries({ user, demoParticipants, weekWindow }) {
  const currentUserEntry = user
    ? {
        id: user.id || 'current-user',
        username: user.name || 'You',
        avatar: null,
        initials: getInitials(user.name),
        weeklyXp: getUserWeeklyXp(user, weekWindow),
        totalXp: Number(user.xp) || 0,
        isDemo: false,
        isCurrentUser: true,
      }
    : null

  const combined = [
    ...demoParticipants.map((p) => ({
      ...p,
      isCurrentUser: false,
    })),
    ...(currentUserEntry ? [currentUserEntry] : []),
  ]

  combined.sort((a, b) => {
    if (b.weeklyXp !== a.weeklyXp) return b.weeklyXp - a.weeklyXp
    if (b.totalXp !== a.totalXp) return b.totalXp - a.totalXp
    return a.username.localeCompare(b.username)
  })

  return combined.map((entry, idx) => ({
    ...entry,
    rank: idx + 1,
  }))
}

function createInitialState(weekWindow) {
  return {
    activeWeekKey: weekWindow.weekKey,
    demoParticipants: DEMO_SEED_PARTICIPANTS.map((p) => ({ ...p })),
    previousWeekKey: null,
    previousRangeLabel: weekWindow.previousRangeLabel,
    previousWeekWinners: SEED_PREVIOUS_WINNERS.map((w) => ({ ...w })),
    lastResetAtIso: null,
  }
}

function saveState(state) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota or private mode failures
  }
}

function archiveAndResetWeek(state, currentUser, previousWindow, nextWeekKey) {
  const prevRankings = buildRankedEntries({
    user: currentUser,
    demoParticipants: state.demoParticipants,
    weekWindow: previousWindow,
  })

  const winners = prevRankings.slice(0, 3).map((entry) => ({
    rank: entry.rank,
    username: entry.username,
    avatar: entry.avatar,
    initials: entry.initials,
    weeklyXp: entry.weeklyXp,
    isDemo: entry.isDemo,
    isCurrentUser: entry.isCurrentUser,
  }))

  // Reset weekly XP to 0 for demo participants while leaving lifetime totalXp untouched!
  const resetParticipants = state.demoParticipants.map((p) => ({
    ...p,
    weeklyXp: 0,
  }))

  return {
    activeWeekKey: nextWeekKey,
    demoParticipants: resetParticipants,
    previousWeekKey: state.activeWeekKey,
    previousRangeLabel: previousWindow.rangeLabel,
    previousWeekWinners: winners,
    lastResetAtIso: new Date().toISOString(),
  }
}

/**
 * Loads leaderboard state from localStorage and performs an automatic weekly rollover
 * whenever the Asia/Kolkata Monday 00:00 week key advances.
 */
export function loadAndSyncLeaderboard(currentUser, now = new Date()) {
  const weekWindow = getIstWeekWindow(now)
  if (typeof window === 'undefined') {
    return {
      state: createInitialState(weekWindow),
      weekWindow,
      didAutoReset: false,
    }
  }

  let parsed = null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) parsed = JSON.parse(raw)
  } catch {
    parsed = null
  }

  if (
    !parsed ||
    !Array.isArray(parsed.demoParticipants) ||
    !parsed.activeWeekKey
  ) {
    const fresh = createInitialState(weekWindow)
    saveState(fresh)
    return { state: fresh, weekWindow, didAutoReset: false }
  }

  // Re-attach local image assets by id so avatar URLs survive builds cleanly
  const avatarById = Object.fromEntries(
    DEMO_SEED_PARTICIPANTS.map((p) => [p.id, p.avatar]),
  )
  const hydratedState = {
    ...parsed,
    demoParticipants: parsed.demoParticipants.map((p) => ({
      ...p,
      avatar: avatarById[p.id] || p.avatar || null,
    })),
  }

  if (hydratedState.activeWeekKey !== weekWindow.weekKey) {
    // Reconstruct previous week window starting from stored activeWeekKey
    const prevWeekStartMs = Date.parse(`${hydratedState.activeWeekKey}T00:00:00+05:30`)
    const prevWindow = Number.isFinite(prevWeekStartMs)
      ? getIstWeekWindow(new Date(prevWeekStartMs + 1000))
      : {
          ...weekWindow,
          rangeLabel: hydratedState.previousRangeLabel || weekWindow.previousRangeLabel,
        }

    const rolled = archiveAndResetWeek(
      hydratedState,
      currentUser,
      prevWindow,
      weekWindow.weekKey,
    )
    saveState(rolled)
    return { state: rolled, weekWindow, didAutoReset: true }
  }

  return { state: hydratedState, weekWindow, didAutoReset: false }
}

/**
 * Demo helper so users can test the Monday 00:00 IST rollover behavior immediately.
 * Archives current top 3 into Previous Week's Winners and resets demo weekly XP to 0
 * WITHOUT changing any participant's (or the current user's) lifetime total XP.
 */
export function triggerDemoWeeklyReset(state, currentUser, weekWindow) {
  const rolled = archiveAndResetWeek(
    state,
    currentUser,
    weekWindow,
    weekWindow.weekKey,
  )
  saveState(rolled)
  return rolled
}

export function restoreDemoSeedData(now = new Date()) {
  const weekWindow = getIstWeekWindow(now)
  const fresh = createInitialState(weekWindow)
  saveState(fresh)
  return fresh
}
