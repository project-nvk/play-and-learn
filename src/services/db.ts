import {
  Course,
  DEFAULT_ENROLLED_COURSE_IDS,
  Lesson,
  QuizQuestion,
  SEED_COURSES,
} from '../data/seedCourses.ts'

export type { Course, Lesson, QuizQuestion }

export const XP_PER_LEVEL = 150

// Additional units safely appended to an existing 1-unit Rust custom track
// without duplicating the course or wiping Unit 1 / saved user progress.
export const RUST_UNITS_2_TO_5: Array<{
  slug: string
  title: string
  summary: string
  codeSample: string
  duration: string
  xpReward: number
  questions: Array<{
    question: string
    options: string[]
    correctIndex: number
    explanation: string
  }>
}> = [
  {
    slug: 'data-types-shadowing',
    title: 'Data Types & Shadowing',
    summary:
      'Explore scalar types (i32, f64, bool, char), compound tuples/arrays, and how shadowing differs from mut.',
    codeSample: `let x = 5;            // i32\nlet x = x + 1;        // shadowed (6)\nlet x = "six";        // shadowing can change type\nlet pi: f64 = 3.1415;\nlet active: bool = true;`,
    duration: '4:30',
    xpReward: 30,
    questions: [
      {
        question: 'How does shadowing (`let x = ...;`) differ from `let mut x`?',
        options: [
          'Shadowing creates a new binding and can even change the value type',
          'Shadowing only works inside loops',
          '`mut` can change a variable type at runtime',
          'They are identical in Rust',
        ],
        correctIndex: 0,
        explanation:
          'Re-declaring with `let` creates a fresh binding, so it can transform both value and type.',
      },
      {
        question: 'Which of these is a scalar floating-point type in Rust?',
        options: ['float', 'f64', 'double', 'num'],
        correctIndex: 1,
        explanation: 'Rust uses explicit bit-width float types: `f32` and `f64`.',
      },
    ],
  },
  {
    slug: 'functions-expressions',
    title: 'Functions & Expressions',
    summary:
      'Write typed `fn` signatures and return values cleanly using Rust’s expression-based syntax without trailing semicolons.',
    codeSample: `fn add(a: i32, b: i32) -> i32 {\n    a + b // expression: returned automatically\n}\n\nfn main() {\n    println!("{}", add(3, 4));\n}`,
    duration: '5:00',
    xpReward: 35,
    questions: [
      {
        question:
          'What happens if you add a semicolon to the final line `a + b;` inside `fn add(a: i32, b: i32) -> i32`?',
        options: [
          'It returns `a + b` normally',
          'Compile error: the body evaluates to unit `()` instead of `i32`',
          'It converts the result to a string',
          'It skips the function call',
        ],
        correctIndex: 1,
        explanation:
          'A trailing semicolon turns an expression into a statement evaluating to `()`.',
      },
      {
        question: 'Which syntax declares a function returning a 32-bit signed integer?',
        options: [
          'int calc(x: i32)',
          'fn calc(x: i32) -> i32',
          'def calc(x: i32): i32',
          'function calc(x: i32): i32',
        ],
        correctIndex: 1,
        explanation: 'Rust functions use `fn name(params) -> ReturnType`.',
      },
    ],
  },
  {
    slug: 'ownership-borrowing',
    title: 'Ownership & Borrowing',
    summary:
      'Learn single-owner move semantics and the borrow checker rule for immutable (`&T`) and mutable (`&mut T`) references.',
    codeSample: `let s = String::from("hello");\nlet r1 = &s;          // immutable borrow\nlet r2 = &s;          // multiple &T allowed\nprintln!("{} {}", r1, r2);\n// let s2 = s;        // moves ownership of s`,
    duration: '5:30',
    xpReward: 40,
    questions: [
      {
        question: 'Which borrowing rule does the Rust compiler enforce?',
        options: [
          'Unlimited mutable references at the same time',
          'Either any number of immutable `&T` borrows OR one mutable `&mut T` borrow',
          'References require manual `free()`',
          'Values can have up to two owners',
        ],
        correctIndex: 1,
        explanation:
          'Preventing simultaneous aliasing and mutation eliminates data races at compile time.',
      },
      {
        question: 'How many owners can a heap-allocated `String` have at once?',
        options: ['Zero', 'Exactly one', 'Unlimited', 'Two'],
        correctIndex: 1,
        explanation: 'Every value in Rust has a single owner and is dropped when that owner goes out of scope.',
      },
    ],
  },
  {
    slug: 'control-flow-match',
    title: 'Control Flow & match',
    summary:
      'Branch safely with `if / else` expressions, iterate with `for` / `while` / `loop`, and handle every case using exhaustive `match`.',
    codeSample: `let code = 200;\nlet label = match code {\n    200 => "OK",\n    404 => "Not Found",\n    _ => "Other",\n};\nprintln!("{}", label);`,
    duration: '5:15',
    xpReward: 40,
    questions: [
      {
        question: 'What does Rust require of every `match` expression?',
        options: [
          'At least one `break` keyword',
          'It must be exhaustive (cover all possible values, often using `_`)',
          'Every arm must print output',
          'It can only match integers',
        ],
        correctIndex: 1,
        explanation:
          'Exhaustive pattern matching guarantees at compile time that no case is silently ignored.',
      },
      {
        question: 'Which range in Rust includes both 1 AND 5?',
        options: ['1..5', '1..=5', '1..4', 'range(1, 5)'],
        correctIndex: 1,
        explanation: '`..=` creates an inclusive range; `1..5` excludes 5.',
      },
    ],
  },
]

const STORAGE_KEYS = {
  USERS: 'pal_db_users_v1',
  CREDENTIALS: 'pal_db_credentials_v1',
  SESSION_USER_ID: 'pal_db_session_v1',
} as const

export interface XpHistoryEntry {
  id: string
  dateKey: string // YYYY-MM-DD in local timezone
  timestamp: string // ISO string
  xpEarned: number
  lessonId: string
  lessonTitle: string
  courseId: string
  courseLanguage: string
}

export interface UserProfile {
  id: string
  name: string
  email: string
  enrolledCourseIds: string[]
  customCourses: Course[]
  watchedLessonIds: string[]
  completedLessonIds: string[]
  xp: number
  level: number
  streakDays: number
  lastActiveDate: string | null
  xpHistory: XpHistoryEntry[]
  isDemo?: boolean
  createdAt: string
}

interface StoredCredential {
  userId: string
  email: string
  passwordHash: string
}

export interface LessonCompletionResult {
  user: UserProfile
  xpAwarded: number
  leveledUp: boolean
  previousLevel: number
  newLevel: number
  streakIncremented: boolean
  newStreak: number
  alreadyCompleted: boolean
  nextUnlockedLessonId: string | null
}

/**
 * Storage adapter contract.
 * Swap LocalStorageAdapter for a SupabaseAdapter or FirebaseAdapter
 * implementing these primitives without touching UI components.
 */
export interface DatabaseAdapter {
  getUsers(): Record<string, UserProfile>
  saveUser(user: UserProfile): void
  getCredentials(): Record<string, StoredCredential>
  saveCredential(credential: StoredCredential): void
  getSessionUserId(): string | null
  setSessionUserId(userId: string | null): void
}

class LocalStorageAdapter implements DatabaseAdapter {
  private readJson<T>(key: string, fallback: T): T {
    if (typeof window === 'undefined') return fallback
    try {
      const raw = window.localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : fallback
    } catch {
      return fallback
    }
  }

  private writeJson<T>(key: string, value: T): void {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore quota errors in restricted storage environments
    }
  }

  getUsers(): Record<string, UserProfile> {
    return this.readJson<Record<string, UserProfile>>(STORAGE_KEYS.USERS, {})
  }

  saveUser(user: UserProfile): void {
    const users = this.getUsers()
    users[user.id] = user
    this.writeJson(STORAGE_KEYS.USERS, users)
  }

  getCredentials(): Record<string, StoredCredential> {
    return this.readJson<Record<string, StoredCredential>>(
      STORAGE_KEYS.CREDENTIALS,
      {},
    )
  }

  saveCredential(credential: StoredCredential): void {
    const creds = this.getCredentials()
    creds[credential.email.toLowerCase()] = credential
    this.writeJson(STORAGE_KEYS.CREDENTIALS, creds)
  }

  getSessionUserId(): string | null {
    if (typeof window === 'undefined') return null
    try {
      return window.localStorage.getItem(STORAGE_KEYS.SESSION_USER_ID)
    } catch {
      return null
    }
  }

  setSessionUserId(userId: string | null): void {
    if (typeof window === 'undefined') return
    try {
      if (userId) {
        window.localStorage.setItem(STORAGE_KEYS.SESSION_USER_ID, userId)
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.SESSION_USER_ID)
      }
    } catch {
      // Ignore storage access errors
    }
  }
}

// Local calendar date helpers (avoids UTC midnight drift for daily streaks)
export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getOffsetDateKey(daysOffset: number, base: Date = new Date()): string {
  const d = new Date(
    base.getFullYear(),
    base.getMonth(),
    base.getDate() + daysOffset,
  )
  return getLocalDateKey(d)
}

export function calculateLevel(xp: number): number {
  return Math.floor(Math.max(0, xp) / XP_PER_LEVEL) + 1
}

export function getLevelProgress(xp: number) {
  const safeXp = Math.max(0, xp)
  const level = calculateLevel(safeXp)
  const levelStartXp = (level - 1) * XP_PER_LEVEL
  const nextLevelXp = level * XP_PER_LEVEL
  const xpIntoLevel = safeXp - levelStartXp
  const progressPercent = Math.min(
    100,
    Math.round((xpIntoLevel / XP_PER_LEVEL) * 100),
  )

  return {
    level,
    currentXp: safeXp,
    levelStartXp,
    nextLevelXp,
    xpIntoLevel,
    xpToNextLevel: nextLevelXp - safeXp,
    progressPercent,
  }
}

export function getLessonState(
  course: Course,
  lessonIndex: number,
  completedLessonIds: string[],
  isEnrolled: boolean,
): 'completed' | 'unlocked' | 'locked' {
  const lesson = course.lessons[lessonIndex]
  if (!lesson) return 'locked'
  if (completedLessonIds.includes(lesson.id)) return 'completed'
  if (!isEnrolled) return 'locked'
  if (lessonIndex === 0) return 'unlocked'
  const prevLesson = course.lessons[lessonIndex - 1]
  return prevLesson && completedLessonIds.includes(prevLesson.id)
    ? 'unlocked'
    : 'locked'
}

export function getCourseProgress(
  course: Course,
  completedLessonIds: string[],
) {
  const totalCount = course.lessons.length
  const completedLessons = course.lessons.filter((l) =>
    completedLessonIds.includes(l.id),
  )
  const completedCount = completedLessons.length
  const percentage =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)
  const earnedXp = completedLessons.reduce((sum, l) => sum + l.xpReward, 0)
  const totalXp = course.lessons.reduce((sum, l) => sum + l.xpReward, 0)

  // Next unlocked lesson is the first uncompleted lesson in order
  const nextLesson =
    course.lessons.find((l) => !completedLessonIds.includes(l.id)) ||
    course.lessons[0] ||
    null

  return {
    completedCount,
    totalCount,
    percentage,
    earnedXp,
    totalXp,
    nextLesson,
    isCourseComplete: totalCount > 0 && completedCount === totalCount,
  }
}

function encodePassword(password: string): string {
  // Deterministic lightweight hash for local storage auth;
  // replaced by Supabase Auth / Firebase Auth when swapping adapters.
  let hash = 5381
  for (let i = 0; i < password.length; i += 1) {
    hash = (hash * 33) ^ password.charCodeAt(i)
  }
  return `h_${(hash >>> 0).toString(16)}`
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'PL'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

class DatabaseService {
  private adapter: DatabaseAdapter

  constructor(adapter: DatabaseAdapter) {
    this.adapter = adapter
  }

  private normalizeUser(user: UserProfile): UserProfile {
    const todayKey = getLocalDateKey()
    const yesterdayKey = getOffsetDateKey(-1)

    let streakDays = user.streakDays || 0
    if (
      user.lastActiveDate &&
      user.lastActiveDate !== todayKey &&
      user.lastActiveDate !== yesterdayKey
    ) {
      // Streak expired if inactive for more than 1 calendar day
      streakDays = 0
    }

    let customCourses = Array.isArray(user.customCourses) ? user.customCourses : []
    let didAppendRustUnits = false

    // Safe, idempotent merge: if an existing Rust custom track only has Unit 1
    // (or is missing any of Units 2-5), append missing units without wiping Unit 1 or progress.
    customCourses = customCourses.map((course) => {
      if (course.language.trim().toLowerCase() !== 'rust') return course
      const existingTitles = new Set(
        course.lessons.map((l) => l.title.trim().toLowerCase()),
      )
      const missingUnits = RUST_UNITS_2_TO_5.filter(
        (u) => !existingTitles.has(u.title.trim().toLowerCase()),
      )
      if (missingUnits.length === 0) return course

      didAppendRustUnits = true
      const appendedLessons: Lesson[] = missingUnits.map((u, offset) => {
        const unitNum = course.lessons.length + offset + 1
        const lessonId = `${course.id}_${u.slug}`
        return {
          id: lessonId,
          title: u.title,
          summary: u.summary,
          codeSample: u.codeSample,
          duration: u.duration,
          xpReward: u.xpReward,
          tags: [course.language, `Unit ${unitNum}`, course.difficulty],
          questions: u.questions.map((q, qIdx) => ({
            id: `${lessonId}_q${qIdx + 1}`,
            question: q.question,
            options: [...q.options],
            correctIndex: q.correctIndex,
            explanation: q.explanation,
          })),
        }
      })

      return {
        ...course,
        lessons: [...course.lessons, ...appendedLessons],
      }
    })

    const normalized: UserProfile = {
      ...user,
      enrolledCourseIds: Array.isArray(user.enrolledCourseIds)
        ? user.enrolledCourseIds
        : [...DEFAULT_ENROLLED_COURSE_IDS],
      customCourses,
      watchedLessonIds: Array.isArray(user.watchedLessonIds)
        ? user.watchedLessonIds
        : [],
      completedLessonIds: Array.isArray(user.completedLessonIds)
        ? user.completedLessonIds
        : [],
      xpHistory: Array.isArray(user.xpHistory) ? user.xpHistory : [],
      xp: typeof user.xp === 'number' ? user.xp : 0,
      level: calculateLevel(typeof user.xp === 'number' ? user.xp : 0),
      streakDays,
    }

    if (
      didAppendRustUnits ||
      normalized.streakDays !== user.streakDays ||
      normalized.level !== user.level
    ) {
      this.adapter.saveUser(normalized)
    }
    return normalized
  }

  getCurrentUser(): UserProfile | null {
    const userId = this.adapter.getSessionUserId()
    if (!userId) return null
    const users = this.adapter.getUsers()
    const user = users[userId]
    return user ? this.normalizeUser(user) : null
  }

  signUp({
    name,
    email,
    password,
  }: {
    name: string
    email: string
    password: string
  }): { user?: UserProfile; error?: string } {
    const cleanName = name.trim()
    const cleanEmail = email.trim().toLowerCase()

    if (!cleanName) {
      return { error: 'Please enter your name.' }
    }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { error: 'Please enter a valid email address.' }
    }
    if (!password || password.length < 6) {
      return { error: 'Password must be at least 6 characters.' }
    }

    const credentials = this.adapter.getCredentials()
    if (credentials[cleanEmail]) {
      return { error: 'An account with this email already exists. Please sign in.' }
    }

    const userId = `user_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
    const newUser: UserProfile = {
      id: userId,
      name: cleanName,
      email: cleanEmail,
      enrolledCourseIds: [...DEFAULT_ENROLLED_COURSE_IDS],
      customCourses: [],
      watchedLessonIds: [],
      completedLessonIds: [],
      xp: 0,
      level: 1,
      streakDays: 0,
      lastActiveDate: null,
      xpHistory: [],
      isDemo: false,
      createdAt: new Date().toISOString(),
    }

    this.adapter.saveUser(newUser)
    this.adapter.saveCredential({
      userId,
      email: cleanEmail,
      passwordHash: encodePassword(password),
    })
    this.adapter.setSessionUserId(userId)

    return { user: newUser }
  }

  signIn({
    email,
    password,
  }: {
    email: string
    password: string
  }): { user?: UserProfile; error?: string } {
    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail || !password) {
      return { error: 'Please enter both email and password.' }
    }

    const credentials = this.adapter.getCredentials()
    const record = credentials[cleanEmail]
    if (!record || record.passwordHash !== encodePassword(password)) {
      return { error: 'Invalid email or password.' }
    }

    const users = this.adapter.getUsers()
    const user = users[record.userId]
    if (!user) {
      return { error: 'User profile could not be found.' }
    }

    this.adapter.setSessionUserId(user.id)
    return { user: this.normalizeUser(user) }
  }

  signInAsDemo(): UserProfile {
    const demoId = 'user_demo_coder'
    const users = this.adapter.getUsers()
    const existing = users[demoId]

    if (existing) {
      this.adapter.setSessionUserId(demoId)
      return this.normalizeUser(existing)
    }

    const yesterdayKey = getOffsetDateKey(-1)
    const twoDaysAgoKey = getOffsetDateKey(-2)
    const threeDaysAgoKey = getOffsetDateKey(-3)
    const fourDaysAgoKey = getOffsetDateKey(-4)
    const fiveDaysAgoKey = getOffsetDateKey(-5)

    const demoXp = 1320 // Level 9 (1,320 / 1,350 XP — 30 XP away from Level 10!)
    const demoUser: UserProfile = {
      id: demoId,
      name: 'Demo Coder',
      email: 'demo@playandlearn.dev',
      enrolledCourseIds: [...DEFAULT_ENROLLED_COURSE_IDS],
      customCourses: [],
      watchedLessonIds: ['c-1', 'c-2', 'cpp-1', 'py-1', 'py-2', 'js-1'],
      completedLessonIds: ['c-1', 'c-2', 'cpp-1', 'py-1', 'py-2', 'js-1'],
      xp: demoXp,
      level: calculateLevel(demoXp),
      streakDays: 12,
      lastActiveDate: yesterdayKey,
      xpHistory: [
        {
          id: 'hist-6',
          dateKey: yesterdayKey,
          timestamp: new Date(Date.now() - 86400000).toISOString(),
          xpEarned: 35,
          lessonId: 'py-2',
          lessonTitle: 'Lists, Dicts & Comprehensions',
          courseId: 'python-lang',
          courseLanguage: 'Python',
        },
        {
          id: 'hist-5',
          dateKey: yesterdayKey,
          timestamp: new Date(Date.now() - 90000000).toISOString(),
          xpEarned: 35,
          lessonId: 'c-2',
          lessonTitle: 'Control Flow & Loops',
          courseId: 'c-lang',
          courseLanguage: 'C',
        },
        {
          id: 'hist-4',
          dateKey: twoDaysAgoKey,
          timestamp: new Date(Date.now() - 2 * 86400000).toISOString(),
          xpEarned: 30,
          lessonId: 'cpp-1',
          lessonTitle: 'References, Streams & auto',
          courseId: 'cpp-lang',
          courseLanguage: 'C++',
        },
        {
          id: 'hist-3',
          dateKey: threeDaysAgoKey,
          timestamp: new Date(Date.now() - 3 * 86400000).toISOString(),
          xpEarned: 25,
          lessonId: 'js-1',
          lessonTitle: 'let, const & Arrow Functions',
          courseId: 'js-lang',
          courseLanguage: 'JavaScript',
        },
        {
          id: 'hist-2',
          dateKey: fourDaysAgoKey,
          timestamp: new Date(Date.now() - 4 * 86400000).toISOString(),
          xpEarned: 25,
          lessonId: 'py-1',
          lessonTitle: 'Variables, f-Strings & Slicing',
          courseId: 'python-lang',
          courseLanguage: 'Python',
        },
        {
          id: 'hist-1',
          dateKey: fiveDaysAgoKey,
          timestamp: new Date(Date.now() - 5 * 86400000).toISOString(),
          xpEarned: 30,
          lessonId: 'c-1',
          lessonTitle: 'Variables, Types & printf',
          courseId: 'c-lang',
          courseLanguage: 'C',
        },
      ],
      isDemo: true,
      createdAt: new Date().toISOString(),
    }

    this.adapter.saveUser(demoUser)
    this.adapter.setSessionUserId(demoId)
    return demoUser
  }

  signOut(): void {
    this.adapter.setSessionUserId(null)
  }

  updateProfileName(userId: string, newName: string): UserProfile | null {
    const users = this.adapter.getUsers()
    const user = users[userId]
    const trimmed = newName.trim()
    if (!user || !trimmed) return null

    const updated: UserProfile = {
      ...user,
      name: trimmed,
    }
    this.adapter.saveUser(updated)
    return updated
  }

  getAllCourses(user: UserProfile): Course[] {
    return [...SEED_COURSES, ...(user.customCourses || [])]
  }

  getEnrolledCourses(user: UserProfile): Course[] {
    const all = this.getAllCourses(user)
    const enrolledSet = new Set(user.enrolledCourseIds)
    return all.filter((course) => enrolledSet.has(course.id))
  }

  enrollCourse(userId: string, courseId: string): UserProfile | null {
    const users = this.adapter.getUsers()
    const user = users[userId]
    if (!user) return null
    if (user.enrolledCourseIds.includes(courseId)) return user

    const updated: UserProfile = {
      ...user,
      enrolledCourseIds: [...user.enrolledCourseIds, courseId],
    }
    this.adapter.saveUser(updated)
    return updated
  }

  unenrollCourse(userId: string, courseId: string): UserProfile | null {
    const users = this.adapter.getUsers()
    const user = users[userId]
    if (!user) return null

    const updated: UserProfile = {
      ...user,
      enrolledCourseIds: user.enrolledCourseIds.filter((id) => id !== courseId),
    }
    this.adapter.saveUser(updated)
    return updated
  }

  addCustomCourse(
    userId: string,
    input: {
      title: string
      language: string
      difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
      accentColor: string
      description: string
      lessons: Array<{
        title: string
        summary: string
        videoUrl?: string
        codeSample?: string
        duration?: string
        xpReward?: number
        questions: Array<{
          question: string
          options: string[]
          correctIndex: number
        }>
      }>
    },
  ): { user: UserProfile; course: Course } | null {
    const users = this.adapter.getUsers()
    const user = users[userId]
    if (!user) return null

    const timestamp = Date.now()
    const courseId = `custom_${timestamp}`
    const cleanLanguage = input.language.trim() || 'Code'
    const badge =
      cleanLanguage.length <= 3
        ? cleanLanguage.toUpperCase()
        : cleanLanguage.slice(0, 2).toUpperCase()

    const lessons: Lesson[] = input.lessons.map((lesson, idx) => ({
      id: `${courseId}_lesson_${idx + 1}`,
      title: lesson.title.trim(),
      summary: lesson.summary.trim(),
      videoUrl: lesson.videoUrl?.trim() || undefined,
      codeSample: lesson.codeSample?.trim() || undefined,
      duration: lesson.duration?.trim() || '4:00',
      xpReward: Number(lesson.xpReward) || 35,
      tags: [cleanLanguage, `Unit ${idx + 1}`, input.difficulty],
      questions: lesson.questions.map((q, qIdx) => ({
        id: `${courseId}_l${idx + 1}_q${qIdx + 1}`,
        question: q.question.trim(),
        options: q.options.map((o) => o.trim()),
        correctIndex: q.correctIndex,
      })),
    }))

    const newCourse: Course = {
      id: courseId,
      title: input.title.trim(),
      language: cleanLanguage,
      badge,
      difficulty: input.difficulty,
      accentColor: input.accentColor || '#8E51FF',
      description:
        input.description.trim() ||
        `Custom ${cleanLanguage} skill path with ${lessons.length} interactive unit${
          lessons.length === 1 ? '' : 's'
        }.`,
      isCustom: true,
      createdBy: user.name,
      lessons,
    }

    const updated: UserProfile = {
      ...user,
      customCourses: [newCourse, ...(user.customCourses || [])],
      enrolledCourseIds: [courseId, ...user.enrolledCourseIds],
    }

    this.adapter.saveUser(updated)
    return { user: updated, course: newCourse }
  }

  updateCustomCourse(
    userId: string,
    courseId: string,
    input: {
      title: string
      language: string
      difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
      accentColor: string
      description: string
      lessons: Array<{
        id?: string
        title: string
        summary: string
        videoUrl?: string
        codeSample?: string
        duration?: string
        xpReward?: number
        questions: Array<{
          id?: string
          question: string
          options: string[]
          correctIndex: number
          explanation?: string
        }>
      }>
    },
  ): { user: UserProfile; course: Course } | null {
    const users = this.adapter.getUsers()
    const user = users[userId]
    if (!user) return null

    const existing = (user.customCourses || []).find((c) => c.id === courseId)
    if (!existing) return null

    const cleanLanguage = input.language.trim() || existing.language
    const badge =
      cleanLanguage.length <= 3
        ? cleanLanguage.toUpperCase()
        : cleanLanguage.slice(0, 2).toUpperCase()

    const stamp = Date.now()
    const lessons: Lesson[] = input.lessons.map((lesson, idx) => {
      // Preserve existing lesson IDs so completed/watched progress is never wiped
      const lessonId = lesson.id || `${courseId}_lesson_${stamp}_${idx + 1}`
      return {
        id: lessonId,
        title: lesson.title.trim(),
        summary: lesson.summary.trim(),
        videoUrl: lesson.videoUrl?.trim() || undefined,
        codeSample: lesson.codeSample?.trim() || undefined,
        duration: lesson.duration?.trim() || '4:00',
        xpReward: Number(lesson.xpReward) || 35,
        tags: [cleanLanguage, `Unit ${idx + 1}`, input.difficulty],
        questions: lesson.questions.map((q, qIdx) => ({
          id: q.id || `${lessonId}_q${qIdx + 1}`,
          question: q.question.trim(),
          options: q.options.map((o) => o.trim()),
          correctIndex: q.correctIndex,
          explanation: q.explanation,
        })),
      }
    })

    const updatedCourse: Course = {
      ...existing,
      title: input.title.trim(),
      language: cleanLanguage,
      badge,
      difficulty: input.difficulty,
      accentColor: input.accentColor || existing.accentColor,
      description:
        input.description.trim() ||
        `Custom ${cleanLanguage} skill path with ${lessons.length} interactive unit${
          lessons.length === 1 ? '' : 's'
        }.`,
      lessons,
    }

    const updatedUser: UserProfile = {
      ...user,
      customCourses: (user.customCourses || []).map((c) =>
        c.id === courseId ? updatedCourse : c,
      ),
    }

    this.adapter.saveUser(updatedUser)
    return { user: updatedUser, course: updatedCourse }
  }

  deleteCustomCourse(userId: string, courseId: string): UserProfile | null {
    const users = this.adapter.getUsers()
    const user = users[userId]
    if (!user) return null

    const updated: UserProfile = {
      ...user,
      customCourses: (user.customCourses || []).filter((c) => c.id !== courseId),
      enrolledCourseIds: user.enrolledCourseIds.filter((id) => id !== courseId),
    }
    this.adapter.saveUser(updated)
    return updated
  }

  markLessonWatched(userId: string, lessonId: string): UserProfile | null {
    const users = this.adapter.getUsers()
    const user = users[userId]
    if (!user) return null
    if (user.watchedLessonIds.includes(lessonId)) return user

    const updated: UserProfile = {
      ...user,
      watchedLessonIds: [...user.watchedLessonIds, lessonId],
    }
    this.adapter.saveUser(updated)
    return updated
  }

  completeLessonQuiz(
    userId: string,
    courseId: string,
    lessonId: string,
  ): LessonCompletionResult | null {
    const users = this.adapter.getUsers()
    const rawUser = users[userId]
    if (!rawUser) return null

    const user = this.normalizeUser(rawUser)
    const allCourses = this.getAllCourses(user)
    const course = allCourses.find((c) => c.id === courseId)
    if (!course) return null

    const lessonIndex = course.lessons.findIndex((l) => l.id === lessonId)
    if (lessonIndex === -1) return null
    const lesson = course.lessons[lessonIndex]

    const alreadyCompleted = user.completedLessonIds.includes(lessonId)
    // Prevent duplicate XP rewards when repeating an already completed lesson
    const xpAwarded = alreadyCompleted ? 0 : lesson.xpReward

    const previousLevel = user.level
    const newTotalXp = user.xp + xpAwarded
    const newLevel = calculateLevel(newTotalXp)
    const leveledUp = newLevel > previousLevel

    // Daily streak logic
    const todayKey = getLocalDateKey()
    const yesterdayKey = getOffsetDateKey(-1)
    let newStreak = user.streakDays
    let streakIncremented = false

    if (user.lastActiveDate === todayKey) {
      newStreak = Math.max(1, user.streakDays)
    } else if (user.lastActiveDate === yesterdayKey) {
      newStreak = user.streakDays + 1
      streakIncremented = true
    } else {
      newStreak = 1
      streakIncremented = true
    }

    const updatedCompleted = alreadyCompleted
      ? user.completedLessonIds
      : [...user.completedLessonIds, lessonId]

    const updatedWatched = user.watchedLessonIds.includes(lessonId)
      ? user.watchedLessonIds
      : [...user.watchedLessonIds, lessonId]

    const historyEntry: XpHistoryEntry = {
      id: `xp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      dateKey: todayKey,
      timestamp: new Date().toISOString(),
      xpEarned: xpAwarded,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      courseId: course.id,
      courseLanguage: course.language,
    }

    const nextLesson = course.lessons[lessonIndex + 1] || null

    const updatedHistory =
      xpAwarded > 0
        ? [historyEntry, ...(user.xpHistory || [])].slice(0, 100)
        : user.xpHistory || []

    const updatedUser: UserProfile = {
      ...user,
      watchedLessonIds: updatedWatched,
      completedLessonIds: updatedCompleted,
      xp: newTotalXp,
      level: newLevel,
      streakDays: newStreak,
      lastActiveDate: todayKey,
      xpHistory: updatedHistory,
    }

    this.adapter.saveUser(updatedUser)

    return {
      user: updatedUser,
      xpAwarded,
      leveledUp,
      previousLevel,
      newLevel,
      streakIncremented,
      newStreak,
      alreadyCompleted,
      nextUnlockedLessonId: nextLesson ? nextLesson.id : null,
    }
  }
}

export const db = new DatabaseService(new LocalStorageAdapter())
