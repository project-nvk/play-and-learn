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
function PathNode({ lesson, xPercent, topPx, isSelected, onSelect }) {
  const style = NODE_STYLES[lesson.status] || NODE_STYLES.locked
  const Icon = style.Icon
  const isCurrent = lesson.status === 'current'
  const isChallenge = lesson.status === 'challenge'
  const nodeSizeClass = isChallenge ? 'h-[78px] w-[78px]' : 'h-[70px] w-[70px]'

  return (
    <div
      className="pointer-events-none absolute flex flex-col items-center"
      style={{
        left: `${xPercent}%`,
        top: `${topPx}px`,
        transform: 'translateX(-50%)',
      }}
    >
      {/* Floating callout badge above the current lesson */}
      {isCurrent && (
        <span
          className="animate-float-tooltip pointer-events-none absolute -top-9 left-1/2 z-20 whitespace-nowrap rounded-full border border-primary/60 bg-surface px-3 py-1 text-[10px] font-bold tracking-[0.08em] text-primary uppercase shadow-[0_8px_20px_rgba(34,197,94,0.3)]"
        >
          Start Here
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
          onClick={() => onSelect(lesson)}
          aria-pressed={isSelected}
          aria-label={`${lesson.title} — ${lesson.status}`}
          className={`pointer-events-auto relative z-10 flex ${nodeSizeClass} cursor-pointer items-center justify-center rounded-full border-2 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-inset`}
          style={{
            background: style.buttonBg,
            borderColor: style.border,
            boxShadow: `0 6px 0 ${style.lip}, ${style.glow}`,
          }}
        >
          {/* Subtle top specular arc for original tactile glass feel */}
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
        onClick={() => onSelect(lesson)}
        className={`pointer-events-auto mt-3.5 max-w-[148px] truncate rounded-full border bg-surface/95 px-3 py-1 text-[12px] font-semibold backdrop-blur-sm transition hover:border-border-strong hover:text-white ${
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
