import {
  CheckIcon,
  LockIcon,
  PlayIcon,
  QuestionIcon,
  TrophyIcon,
} from '../Icons.jsx'

const NODE_STYLES = {
  completed: {
    buttonBg: 'linear-gradient(155deg, #4ADE80 0%, #22C55E 55%, #16A34A 100%)',
    border: '#86EFAC',
    lip: '#15803D',
    glow: '0 10px 28px rgba(34, 197, 94, 0.35)',
    iconClass: 'text-[#052E16]',
    ringClass: 'ring-[#22C55E]/70',
    labelBorder: 'border-[#166534]',
    labelText: 'text-[#DCFCE7]',
    dotColor: 'bg-[#22C55E]',
    Icon: CheckIcon,
  },
  current: {
    buttonBg: 'linear-gradient(155deg, #4ADE80 0%, #22C55E 52%, #16A34A 100%)',
    border: '#BBF7D0',
    lip: '#15803D',
    glow: '0 12px 34px rgba(34, 197, 94, 0.45)',
    iconClass: 'text-[#052E16] ml-0.5',
    ringClass: 'ring-[#4ADE80]',
    labelBorder: 'border-[#22C55E]',
    labelText: 'text-white',
    dotColor: 'bg-[#22C55E]',
    Icon: PlayIcon,
  },
  unlocked: {
    buttonBg: 'linear-gradient(155deg, #7DD3FC 0%, #38BDF8 58%, #0284C7 100%)',
    border: '#BAE6FD',
    lip: '#0369A1',
    glow: '0 10px 26px rgba(56, 189, 248, 0.35)',
    iconClass: 'text-[#082F49] ml-0.5',
    ringClass: 'ring-[#38BDF8]',
    labelBorder: 'border-[#0284C7]/70',
    labelText: 'text-[#E0F2FE]',
    dotColor: 'bg-[#38BDF8]',
    Icon: PlayIcon,
  },
  locked: {
    buttonBg: 'linear-gradient(155deg, #1E293B 0%, #131A2A 60%, #0E1422 100%)',
    border: '#334155',
    lip: '#0B0F19',
    glow: '0 8px 18px rgba(0, 0, 0, 0.35)',
    iconClass: 'text-slate-500',
    ringClass: 'ring-slate-500',
    labelBorder: 'border-border-subtle',
    labelText: 'text-slate-400',
    dotColor: 'bg-slate-600',
    Icon: LockIcon,
  },
  quiz: {
    buttonBg: 'linear-gradient(155deg, #7DD3FC 0%, #38BDF8 58%, #0284C7 100%)',
    border: '#BAE6FD',
    lip: '#0369A1',
    glow: '0 10px 28px rgba(56, 189, 248, 0.38)',
    iconClass: 'text-[#082F49]',
    ringClass: 'ring-[#38BDF8]',
    labelBorder: 'border-[#0284C7]/60',
    labelText: 'text-[#E0F2FE]',
    dotColor: 'bg-[#38BDF8]',
    Icon: QuestionIcon,
  },
  challenge: {
    buttonBg: 'linear-gradient(155deg, #FDE047 0%, #F59E0B 56%, #D97706 100%)',
    border: '#FEF08A',
    lip: '#92400E',
    glow: '0 12px 30px rgba(245, 158, 11, 0.42)',
    iconClass: 'text-[#3B2104]',
    ringClass: 'ring-[#FCD34D]',
    labelBorder: 'border-[#9B6B16]',
    labelText: 'text-[#FEF3C7]',
    dotColor: 'bg-[#F59E0B]',
    Icon: TrophyIcon,
  },
}

// Tactile circular lesson node along the winding path.
function PathNode({
  lesson,
  xPercent,
  topPx,
  isSelected,
  isLockedFeedback,
  onSelect,
  onLaunch,
}) {
  const isLocked = lesson.status === 'locked'
  const isCurrent = lesson.status === 'current'
  const isChallengeType = (lesson.baseType || lesson.type) === 'challenge'
  const isQuizType = (lesson.baseType || lesson.type) === 'quiz'

  // Preserve quiz/challenge icons when the node is the active "current" step
  const styleKey =
    isCurrent && isChallengeType
      ? 'challenge'
      : isCurrent && isQuizType
        ? 'quiz'
        : lesson.status
  const style = NODE_STYLES[styleKey] || NODE_STYLES.locked
  const Icon =
    lesson.status === 'completed'
      ? CheckIcon
      : isLocked
        ? LockIcon
        : style.Icon

  // Keep challenge circle size tied to baseType so SVG connector stays centered after completion
  const nodeSizeClass = isChallengeType
    ? 'h-[78px] w-[78px]'
    : 'h-[70px] w-[70px]'

  const tooltipText = isLocked
    ? lesson.prerequisiteTitle
      ? `Locked — complete "${lesson.prerequisiteTitle}" first`
      : 'Locked — complete earlier lessons to unlock'
    : isCurrent
      ? `Start ${lesson.title} (${lesson.duration})`
      : lesson.status === 'completed'
        ? `Review ${lesson.title} (completed)`
        : `Open ${lesson.title}`

  const handleClick = () => {
    onSelect(lesson)
  }

  const handleDoubleClick = () => {
    if (!isLocked && onLaunch) {
      onLaunch(lesson)
    } else if (isLocked) {
      onSelect(lesson)
    }
  }

  return (
    <div
      className="group pointer-events-none absolute flex flex-col items-center"
      style={{
        left: `${xPercent}%`,
        top: `${topPx}px`,
        transform: 'translateX(-50%)',
      }}
    >
      {/* Floating callout badge above the current lesson */}
      {isCurrent && (
        <span className="animate-float-tooltip pointer-events-none absolute -top-9 left-1/2 z-20 whitespace-nowrap rounded-full border border-primary/60 bg-surface px-3 py-1 text-[10px] font-bold tracking-[0.08em] text-primary uppercase shadow-[0_8px_20px_rgba(34,197,94,0.3)]">
          Start Here
        </span>
      )}

      {/* Locked feedback tooltip on hover or when tapped */}
      {isLocked && (
        <span
          role={isLockedFeedback ? 'status' : undefined}
          className={`pointer-events-none absolute -top-10 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border-strong bg-surface px-2.5 py-1 text-[11px] font-medium text-slate-200 shadow-lg transition ${
            isLockedFeedback
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100'
          }`}
        >
          {lesson.prerequisiteTitle
            ? `Complete "${lesson.prerequisiteTitle}" first`
            : 'Locked step'}
        </span>
      )}

      {/* Circle button wrapper */}
      <div className="relative flex items-center justify-center">
        {/* Expanding pulse ring for the active/current node */}
        {isCurrent && (
          <span
            aria-hidden="true"
            className="animate-node-pulse pointer-events-none absolute inset-[-10px] rounded-full border-2 border-primary"
          />
        )}

        {/* Selected highlight halo */}
        {isSelected && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-[-7px] rounded-full ring-2 ring-offset-2 ring-offset-inset ${style.ringClass}`}
          />
        )}

        <button
          type="button"
          title={tooltipText}
          onClick={handleClick}
          onDoubleClick={handleDoubleClick}
          aria-pressed={isSelected}
          aria-disabled={isLocked || undefined}
          aria-label={`${lesson.title} — ${lesson.status}${
            isLocked && lesson.prerequisiteTitle
              ? `. Complete ${lesson.prerequisiteTitle} first to unlock.`
              : ''
          }`}
          className={`pointer-events-auto relative z-10 flex ${nodeSizeClass} items-center justify-center rounded-full border-2 transition-transform duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-inset ${
            isLocked
              ? 'cursor-not-allowed opacity-90 hover:opacity-100'
              : 'cursor-pointer hover:-translate-y-0.5 active:translate-y-1'
          }`}
          style={{
            background: style.buttonBg,
            borderColor: style.border,
            boxShadow: `0 6px 0 ${style.lip}, ${style.glow}`,
          }}
        >
          {/* Subtle top specular arc for tactile glass feel */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 top-1.5 h-3 rounded-full bg-white/25 blur-[1px]"
          />
          <Icon className={`relative h-7 w-7 ${style.iconClass}`} />
        </button>
      </div>

      {/* Title label directly below the circle */}
      <button
        type="button"
        title={tooltipText}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        className={`pointer-events-auto mt-3.5 max-w-[148px] truncate rounded-full border bg-surface/95 px-3 py-1 text-[12px] font-semibold backdrop-blur-sm transition hover:border-border-strong hover:text-white ${
          isLocked ? 'cursor-not-allowed' : 'cursor-pointer'
        } ${
          isSelected
            ? 'border-primary text-white shadow-[0_0_16px_rgba(34,197,94,0.22)]'
            : `${style.labelBorder} ${style.labelText}`
        }`}
      >
        {lesson.title}
      </button>
    </div>
  )
}

export default PathNode
