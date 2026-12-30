import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  CodeIcon,
  LockIcon,
  RouteIcon,
  StarIcon,
} from '../Icons.jsx'
import ChapterDivider from './ChapterDivider.jsx'
import LessonPreviewPanel from './LessonPreviewPanel.jsx'
import PathConnector from './PathConnector.jsx'
import PathLegend from './PathLegend.jsx'
import PathNode from './PathNode.jsx'
import {
  clearPathProgress,
  loadPathCompletedIds,
  resolveCourseWithProgress,
  savePathCompletedIds,
} from '../../data/pathProgress.js'

const ROW_HEIGHT = 152
const TOP_PAD = 64
const BOTTOM_PAD = 88

// Optional code examples so Python Basics lessons feel immediately hands-on.
const LESSON_CODE_EXAMPLES = {
  'py-intro': `# Your very first Python program\nprint("Hello, Play and Learn!")`,
  'py-variables': `name = "Ada"\nage = 28\nprint(f"{name} is {age} years old")`,
  'py-data-types': `count = 42          # int\nprice = 19.99       # float\nlabel = "Python"    # str\nis_active = True    # bool\nprint(type(count), type(price), type(label), type(is_active))`,
  'py-input-output': `user = input("What is your name? ")\nprint(f"Welcome, {user}!")`,
  'py-basics-quiz': `# Quick Check:\n# What type does input() always return?\nanswer = input("Enter a number: ")\nprint(type(answer))  # <class 'str'>`,
  'py-conditions': `score = 85\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("Keep practicing!")`,
  'py-loops': `for i in range(1, 4):\n    print(f"Step {i}")`,
  'py-nested-loops': `for row in range(2):\n    for col in range(3):\n        print(f"({row},{col})", end=" ")`,
  'py-control-challenge': `for n in range(1, 6):\n    if n % 2 == 0:\n        print(n, "is even")\n    else:\n        print(n, "is odd")`,
  'py-functions': `def greet():\n    print("Hello from a function!")\n\ngreet()`,
  'py-parameters': `def greet(name):\n    print(f"Hello, {name}!")\n\ngreet("Coder")`,
  'py-return-values': `def add(a, b):\n    return a + b\n\nprint(add(3, 4))  # 7`,
  'py-functions-quiz': `def square(x):\n    return x * x\n\nprint(square(5))  # 25`,
}

// Gentle alternating curve offsets mapped to SVG width 0..100 (%).
// Starts centered beneath each chapter header and winds smoothly left/right.
function getNodeXPercent(lessonIndex, chapterIndex) {
  const rightFirst = [50, 72, 50, 28]
  const leftFirst = [50, 28, 50, 72]
  const pattern = chapterIndex % 2 === 0 ? rightFirst : leftFirst
  return pattern[lessonIndex % pattern.length]
}

// Reusable vertical, winding learning path view with localStorage persistence.
function CoursePathView({ course, onBackToCourses }) {
  const [completedIds, setCompletedIds] = useState(() =>
    loadPathCompletedIds(course),
  )
  const [unlockAll, setUnlockAll] = useState(false)
  const [activeModalLessonId, setActiveModalLessonId] = useState(null)
  const [lockedFeedbackId, setLockedFeedbackId] = useState(null)
  const [toast, setToast] = useState('')
  const lockedTimerRef = useRef(null)
  const toastTimerRef = useRef(null)

  const resolvedCourse = useMemo(
    () => resolveCourseWithProgress(course, completedIds, unlockAll),
    [course, completedIds, unlockAll],
  )

  const allEntries = useMemo(
    () =>
      resolvedCourse.chapters.flatMap((chapter) =>
        chapter.lessons.map((lesson) => ({ lesson, chapter })),
      ),
    [resolvedCourse],
  )

  const defaultSelected = useMemo(() => {
    const currentEntry = allEntries.find(
      (entry) => entry.lesson.status === 'current',
    )
    return currentEntry?.lesson.id || allEntries[0]?.lesson.id || null
  }, [allEntries])

  const [selectedLessonId, setSelectedLessonId] = useState(defaultSelected)
  const [isMobilePanelOpen, setIsMobilePanelOpen] = useState(false)

  const selectedEntry = useMemo(
    () =>
      allEntries.find((entry) => entry.lesson.id === selectedLessonId) ||
      allEntries[0] ||
      null,
    [allEntries, selectedLessonId],
  )

  const activeModalEntry = useMemo(
    () =>
      activeModalLessonId
        ? allEntries.find((entry) => entry.lesson.id === activeModalLessonId) ||
          null
        : null,
    [allEntries, activeModalLessonId],
  )

  const totalSteps = allEntries.length
  const completedSteps = allEntries.filter(
    (entry) => entry.lesson.status === 'completed',
  ).length
  const progressPercent =
    totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0

  const showToast = (message) => {
    setToast(message)
    window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(''), 3500)
  }

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      window.clearTimeout(lockedTimerRef.current)
      window.clearTimeout(toastTimerRef.current)
    }
  }, [])

  // Allow Escape key to close lesson modal or mobile preview sheet
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (activeModalLessonId) {
          setActiveModalLessonId(null)
        } else if (isMobilePanelOpen) {
          setIsMobilePanelOpen(false)
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeModalLessonId, isMobilePanelOpen])

  const handleSelectLesson = (lesson) => {
    setSelectedLessonId(lesson.id)

    if (lesson.status === 'locked') {
      setLockedFeedbackId(lesson.id)
      window.clearTimeout(lockedTimerRef.current)
      lockedTimerRef.current = window.setTimeout(
        () => setLockedFeedbackId(null),
        2600,
      )
      setIsMobilePanelOpen(true)
      return
    }

    setLockedFeedbackId(null)
    setIsMobilePanelOpen(true)
  }

  const handleStartLesson = (lesson) => {
    if (!lesson || lesson.status === 'locked') {
      if (lesson) {
        setLockedFeedbackId(lesson.id)
        showToast(
          lesson.prerequisiteTitle
            ? `Complete "${lesson.prerequisiteTitle}" first to unlock "${lesson.title}".`
            : `"${lesson.title}" is currently locked.`,
        )
      }
      return
    }
    setSelectedLessonId(lesson.id)
    setIsMobilePanelOpen(false)
    setActiveModalLessonId(lesson.id)
  }

  const handleCompleteLesson = (lesson) => {
    if (!lesson || lesson.status === 'locked') return

    const alreadyDone = completedIds.includes(lesson.id)
    const nextCompletedIds = alreadyDone
      ? completedIds
      : [...completedIds, lesson.id]

    if (!alreadyDone) {
      setCompletedIds(nextCompletedIds)
      savePathCompletedIds(course.id, nextCompletedIds)
    }

    // Determine next lesson in sequence using updated completed set
    const nextResolved = resolveCourseWithProgress(
      course,
      nextCompletedIds,
      unlockAll,
    )
    const nextEntries = nextResolved.chapters.flatMap((ch) => ch.lessons)
    const nextCurrent = nextEntries.find((l) => l.status === 'current')

    if (nextCurrent) {
      setSelectedLessonId(nextCurrent.id)
      if (!alreadyDone) {
        showToast(
          `+${lesson.xp} XP! "${lesson.title}" completed — "${nextCurrent.title}" is now unlocked.`,
        )
      }
    } else if (!alreadyDone) {
      showToast(
        `+${lesson.xp} XP! Congratulations — you completed ${course.title}!`,
      )
    }

    setActiveModalLessonId(null)
  }

  const handleResetProgress = () => {
    const defaults = clearPathProgress(course)
    setCompletedIds(defaults)
    setUnlockAll(false)
    setActiveModalLessonId(null)
    const resetResolved = resolveCourseWithProgress(course, defaults, false)
    const firstCurrent = resetResolved.chapters
      .flatMap((ch) => ch.lessons)
      .find((l) => l.status === 'current')
    if (firstCurrent) {
      setSelectedLessonId(firstCurrent.id)
    }
    showToast('Learning path progress reset to default.')
  }

  return (
    <div className="space-y-6">
      {/* Inline toast feedback */}
      {toast && (
        <div
          role="status"
          className="flex items-center justify-between rounded-xl border border-primary/40 bg-surface px-4 py-2.5 text-[13px] font-medium text-emerald-100 shadow-[0_8px_28px_rgba(34,197,94,0.18)]"
        >
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast('')}
            className="ml-4 cursor-pointer text-[12px] text-slate-400 hover:text-white"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Header summary card */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {onBackToCourses ? (
            <button
              type="button"
              onClick={onBackToCourses}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-subtle bg-elevated px-3 py-1.5 text-[12px] font-semibold text-slate-300 transition hover:border-border-strong hover:text-white"
            >
              <span aria-hidden="true">←</span>
              <span>All Courses</span>
            </button>
          ) : (
            <span />
          )}

          {/* Subtle dev/debug controls to test unlocking & reset saved progress */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setUnlockAll((prev) => !prev)}
              aria-pressed={unlockAll}
              className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                unlockAll
                  ? 'border-secondary bg-secondary/15 text-secondary'
                  : 'border-border-subtle bg-inset text-slate-400 hover:border-border-strong hover:text-slate-200'
              }`}
              title="Toggle unlocking all nodes for testing"
            >
              {unlockAll ? 'Unlock All: ON' : 'Unlock All (Test)'}
            </button>

            <button
              type="button"
              onClick={handleResetProgress}
              className="cursor-pointer rounded-lg border border-border-subtle bg-inset px-2.5 py-1 text-[11px] font-semibold text-slate-400 transition hover:border-rose-500/40 hover:text-rose-300"
              title="Reset saved localStorage progress for this path"
            >
              Reset Progress
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.09em] text-primary uppercase">
              <RouteIcon className="h-3.5 w-3.5" />
              <span>Interactive Learning Path</span>
            </div>
            <h1 className="mt-2 text-[26px] leading-[1.18] font-bold tracking-[-0.02em] text-slate-50 sm:text-[32px]">
              {resolvedCourse.title}
            </h1>
            <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">
              {resolvedCourse.subtitle}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <span className="rounded-full border border-secondary/35 bg-secondary/10 px-3 py-1 text-[11.5px] font-semibold text-secondary">
              {resolvedCourse.difficulty}
            </span>
            <p className="text-[12.5px] text-slate-400">
              {completedSteps} of {totalSteps} steps completed ({progressPercent}%)
            </p>
          </div>
        </div>

        {/* Completion progress bar */}
        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-inset">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{
              width: `${progressPercent}%`,
            }}
          />
        </div>

        <div className="mt-5">
          <PathLegend />
        </div>
      </section>

      {/* Main layout: winding path canvas + sticky desktop lesson preview */}
      <div className="grid gap-6 xl:grid-cols-[1.45fr_0.9fr] xl:items-start">
        <section
          aria-label={`${resolvedCourse.title} winding lesson path`}
          className="relative overflow-hidden rounded-2xl border border-border-subtle bg-inset p-4 sm:p-7"
          style={{
            backgroundImage:
              'radial-gradient(rgba(56, 189, 248, 0.12) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        >
          {/* Ambient radial green glow at top of the journey */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
          />

          <div className="relative z-10 space-y-10">
            {resolvedCourse.chapters.map((chapter, chapterIndex) => {
              const points = chapter.lessons.map((lesson, lessonIndex) => {
                const isChallengeType =
                  (lesson.baseType || lesson.type) === 'challenge'
                const radius = isChallengeType ? 39 : 35
                const y = TOP_PAD + lessonIndex * ROW_HEIGHT
                return {
                  id: lesson.id,
                  lesson,
                  status: lesson.status,
                  x: getNodeXPercent(lessonIndex, chapterIndex),
                  y,
                  topPx: y - radius,
                }
              })

              const trackHeight =
                TOP_PAD +
                Math.max(0, chapter.lessons.length - 1) * ROW_HEIGHT +
                BOTTOM_PAD

              return (
                <div key={chapter.id} className="space-y-4">
                  <ChapterDivider chapter={chapter} />

                  {/* Winding track for this chapter */}
                  <div
                    className="relative mx-auto w-full max-w-[540px]"
                    style={{ height: `${trackHeight}px` }}
                  >
                    <PathConnector
                      points={points}
                      trackHeight={trackHeight}
                      accentLineColor={chapter.accent.lineColor}
                    />

                    {points.map((point) => (
                      <PathNode
                        key={point.id}
                        lesson={point.lesson}
                        xPercent={point.x}
                        topPx={point.topPx}
                        isSelected={selectedLessonId === point.id}
                        isLockedFeedback={lockedFeedbackId === point.id}
                        onSelect={handleSelectLesson}
                        onLaunch={handleStartLesson}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Desktop sticky details panel */}
        <aside className="hidden xl:sticky xl:top-[99px] xl:block xl:max-h-[calc(100vh-120px)] xl:overflow-y-auto xl:pr-1">
          <LessonPreviewPanel
            courseId={resolvedCourse.id}
            courseTitle={resolvedCourse.title}
            lesson={selectedEntry?.lesson}
            chapter={selectedEntry?.chapter}
            onStartLesson={handleStartLesson}
            onCompleteLesson={handleCompleteLesson}
          />
        </aside>
      </div>

      {/* Mobile & tablet modal sheet when a node is tapped */}
      {isMobilePanelOpen && selectedEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedEntry.lesson.title} details`}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-[2px] sm:items-center xl:hidden"
        >
          <button
            type="button"
            aria-label="Dismiss lesson preview"
            onClick={() => setIsMobilePanelOpen(false)}
            className="absolute inset-0 cursor-default"
          />
          <div className="relative z-10 max-h-[88vh] w-full max-w-md overflow-y-auto rounded-2xl">
            <LessonPreviewPanel
              courseId={resolvedCourse.id}
              courseTitle={resolvedCourse.title}
              lesson={selectedEntry.lesson}
              chapter={selectedEntry.chapter}
              onClose={() => setIsMobilePanelOpen(false)}
              onStartLesson={handleStartLesson}
              onCompleteLesson={handleCompleteLesson}
              compact
            />
          </div>
        </div>
      )}

      {/* Interactive lesson modal launched when clicking Start Lesson / double-clicking node */}
      {activeModalEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeModalEntry.lesson.title} lesson`}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            aria-label="Close lesson modal"
            onClick={() => setActiveModalLessonId(null)}
            className="absolute inset-0 cursor-default"
          />
          <div className="animate-panel-reveal relative z-10 my-auto w-full max-w-[680px] rounded-3xl border border-border-subtle bg-surface p-6 shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.08em] text-secondary uppercase">
                  Chapter {activeModalEntry.chapter.number}:{' '}
                  {activeModalEntry.chapter.title}
                </p>
                <h2 className="mt-1 text-[22px] font-bold text-slate-50">
                  {activeModalEntry.lesson.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalLessonId(null)}
                aria-label="Close lesson"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border-subtle bg-elevated text-slate-400 transition hover:border-border-strong hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-amber/30 bg-amber/10 px-3 py-1 text-[11.5px] font-semibold text-amber">
                <StarIcon className="h-3.5 w-3.5" />
                <span>+{activeModalEntry.lesson.xp} XP</span>
              </span>
              <span className="rounded-full border border-border-subtle bg-inset px-3 py-1 text-[11.5px] font-medium text-slate-300">
                {activeModalEntry.lesson.duration}
              </span>
              {activeModalEntry.lesson.isCompleted && (
                <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-[11.5px] font-semibold text-primary">
                  <CheckIcon className="h-3.5 w-3.5" />
                  <span>Completed</span>
                </span>
              )}
            </div>

            <p className="mt-4 text-[14px] leading-relaxed text-slate-300">
              {activeModalEntry.lesson.summary}
            </p>

            {LESSON_CODE_EXAMPLES[activeModalEntry.lesson.id] && (
              <div className="mt-5 rounded-2xl border border-border-subtle bg-inset p-4">
                <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-[0.07em] text-secondary uppercase">
                  <CodeIcon className="h-3.5 w-3.5" />
                  <span>Example Snippet</span>
                </div>
                <pre className="overflow-x-auto font-mono text-[12.5px] leading-relaxed text-sky-300">
                  <code>{LESSON_CODE_EXAMPLES[activeModalEntry.lesson.id]}</code>
                </pre>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-5">
              <button
                type="button"
                onClick={() => setActiveModalLessonId(null)}
                className="cursor-pointer rounded-xl border border-border-subtle bg-elevated px-4 py-2.5 text-[13px] font-semibold text-slate-300 transition hover:text-white"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => handleCompleteLesson(activeModalEntry.lesson)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-[13.5px] font-bold text-[#052E16] shadow-[0_4px_0_#15803D] transition hover:bg-primary-hover active:translate-y-0.5"
              >
                <CheckIcon className="h-4 w-4" />
                <span>
                  {activeModalEntry.lesson.isCompleted
                    ? 'Done Reviewing'
                    : `Complete Step & Continue (+${activeModalEntry.lesson.xp} XP)`}
                </span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CoursePathView
