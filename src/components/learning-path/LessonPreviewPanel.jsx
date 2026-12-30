import {
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  LockIcon,
  PlayIcon,
  QuestionIcon,
  SparkleIcon,
  TrophyIcon,
} from '../Icons.jsx'
import { NODE_STATUS_META } from '../../data/pythonPath.js'
import RecommendedVideos from './RecommendedVideos.jsx'

const STATUS_ICON = {
  completed: CheckIcon,
  current: PlayIcon,
  unlocked: PlayIcon,
  locked: LockIcon,
  quiz: QuestionIcon,
  challenge: TrophyIcon,
}

const STATUS_ICON_STYLE = {
  completed: 'border-primary/40 bg-primary/15 text-primary',
  current: 'border-primary bg-primary/20 text-primary',
  unlocked: 'border-secondary/40 bg-secondary/15 text-secondary',
  locked: 'border-border-subtle bg-elevated text-slate-400',
  quiz: 'border-secondary/40 bg-secondary/15 text-secondary',
  challenge: 'border-amber/40 bg-amber/15 text-amber',
}

// Reusable lesson details panel shown when a user clicks any node.
function LessonPreviewPanel({
  courseId,
  courseTitle,
  lesson,
  chapter,
  onClose,
  onStartLesson,
  onCompleteLesson,
  compact = false,
}) {
  if (!lesson) {
    return (
      <div className="rounded-2xl border border-dashed border-border-subtle bg-surface p-6 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-primary/35 bg-primary/10 text-primary">
          <SparkleIcon className="h-5 w-5" />
        </div>
        <h3 className="mt-4 text-[16px] font-semibold text-slate-50">
          Select a lesson node
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-slate-400">
          Click any circle along the learning path to inspect its title,
          completion status, and summary.
        </p>
      </div>
    )
  }

  const isLocked = lesson.status === 'locked'
  const isCompleted = lesson.status === 'completed'
  const baseType = lesson.baseType || lesson.type || 'lesson'
  const meta = NODE_STATUS_META[lesson.status] || NODE_STATUS_META.locked
  const Icon = STATUS_ICON[lesson.status] || LockIcon
  const iconStyle = STATUS_ICON_STYLE[lesson.status] || STATUS_ICON_STYLE.locked

  const startLabel = isCompleted
    ? baseType === 'quiz'
      ? 'Review Quiz'
      : baseType === 'challenge'
        ? 'Review Challenge'
        : 'Review Lesson'
    : baseType === 'quiz'
      ? 'Start Quiz'
      : baseType === 'challenge'
        ? 'Start Challenge'
        : 'Start Lesson'

  return (
    <div
      className={`animate-panel-reveal rounded-2xl border border-border-subtle bg-surface ${
        compact ? 'p-5' : 'p-6'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${iconStyle}`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.08em] text-secondary uppercase">
              Chapter {chapter?.number}: {chapter?.title}
            </p>
            <h3 className="mt-0.5 text-[20px] font-bold tracking-[-0.015em] text-slate-50">
              {lesson.title}
            </h3>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lesson details"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-elevated text-slate-400 transition hover:text-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Status + quick metadata */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-semibold ${meta.badgeClass}`}
        >
          {meta.label}
        </span>

        <span className="rounded-full border border-border-subtle bg-inset px-3 py-1 text-[11.5px] font-medium text-slate-300">
          {lesson.duration}
        </span>

        <span className="rounded-full border border-amber/30 bg-amber/10 px-3 py-1 text-[11.5px] font-semibold text-amber">
          +{lesson.xp} XP
        </span>
      </div>

      <p className="mt-4 text-[13.5px] leading-relaxed text-slate-300">
        {lesson.summary}
      </p>

      <div className="mt-5 rounded-xl border border-border-subtle bg-inset p-3.5">
        <p className="text-[11px] font-semibold tracking-[0.06em] text-slate-400 uppercase">
          Completion State
        </p>
        <p className="mt-1 text-[12.5px] text-slate-300">
          {isLocked && lesson.prerequisiteTitle
            ? `Complete "${lesson.prerequisiteTitle}" to unlock this step.`
            : meta.description}
        </p>
      </div>

      {/* Interactive actions */}
      <div className="mt-5 space-y-2.5">
        {isLocked ? (
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-[13px] font-semibold text-slate-400"
          >
            <LockIcon className="h-4 w-4" />
            <span>
              {lesson.prerequisiteTitle
                ? `Complete "${lesson.prerequisiteTitle}" to unlock`
                : 'Locked'}
            </span>
          </button>
        ) : (
          <>
            {onStartLesson && (
              <button
                type="button"
                onClick={() => onStartLesson(lesson)}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-[13.5px] font-bold text-[#052E16] shadow-[0_4px_0_#15803D] transition hover:bg-primary-hover active:translate-y-0.5"
              >
                <PlayIcon className="h-4 w-4" />
                <span>{startLabel}</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
            )}

            {!isCompleted && onCompleteLesson && (
              <button
                type="button"
                onClick={() => onCompleteLesson(lesson)}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-primary/35 bg-primary/10 px-4 py-2.5 text-[12.5px] font-semibold text-primary transition hover:bg-primary/20"
              >
                <CheckIcon className="h-3.5 w-3.5" />
                <span>Mark Complete (+{lesson.xp} XP)</span>
              </button>
            )}
          </>
        )}
      </div>

      {chapter && courseId && (
        <RecommendedVideos
          courseId={courseId}
          courseTitle={courseTitle}
          chapterId={chapter.id}
          chapterTitle={chapter.title}
        />
      )}
    </div>
  )
}

export default LessonPreviewPanel
