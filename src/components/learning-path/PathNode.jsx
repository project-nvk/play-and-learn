import {
  CheckIcon,
  LockIcon,
  PlayIcon,
  QuestionIcon,
  TrophyIcon,
} from '../Icons.jsx'

const NODE_STYLES = {
  completed: {
    buttonBg: 'linear-gradient(155deg, #34D399 0%, #10B981 55%, #059669 100%)',
    border: '#6EE7B7',
    lip: '#065F46',
    glow: '0 10px 28px rgba(16, 185, 129, 0.36)',
    iconClass: 'text-[#052E20]',
    ringClass: 'ring-[#34D399]/70',
    labelBorder: 'border-[#1A5944]',
    labelText: 'text-[#D1FAE5]',
    dotColor: 'bg-[#34D399]',
    Icon: CheckIcon,
  },
  current: {
    buttonBg: 'linear-gradient(155deg, #B28CFF 0%, #8E51FF 52%, #6D3DF5 100%)',
    border: '#DDD6FE',
    lip: '#4A24A8',
    glow: '0 12px 34px rgba(142, 81, 255, 0.55)',
    iconClass: 'text-white ml-0.5',
    ringClass: 'ring-[#C4B5FD]',
    labelBorder: 'border-[#6D47E5]',
    labelText: 'text-white',
    dotColor: 'bg-[#A473FF]',
    Icon: PlayIcon,
  },
  locked: {
    buttonBg: 'linear-gradient(155deg, #2D303B 0%, #20222B 60%, #181A22 100%)',
    border: '#3C4050',
    lip: '#111218',
    glow: '0 8px 18px rgba(0, 0, 0, 0.35)',
    iconClass: 'text-[#777C90]',
    ringClass: 'ring-[#6F7382]',
    labelBorder: 'border-[#252731]',
    labelText: 'text-[#8C91A3]',
    dotColor: 'bg-[#555A6E]',
    Icon: LockIcon,
  },
  quiz: {
    buttonBg: 'linear-gradient(155deg, #C084FC 0%, #9333EA 58%, #6B21A8 100%)',
    border: '#E9D5FF',
    lip: '#4A1573',
    glow: '0 10px 28px rgba(147, 51, 234, 0.44)',
    iconClass: 'text-white',
    ringClass: 'ring-[#D8B4FE]',
    labelBorder: 'border-[#7E22CE]/60',
    labelText: 'text-[#F3E8FF]',
    dotColor: 'bg-[#C084FC]',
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
    dotColor: 'bg-[#FACC15]',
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
          className="animate-float-tooltip pointer-events-none absolute -top-9 left-1/2 z-20 whitespace-nowrap rounded-full border border-[#8E51FF]/60 bg-[#1B1334] px-3 py-1 text-[10px] font-bold tracking-[0.08em] text-[#DDD6FE] uppercase shadow-[0_8px_20px_rgba(142,81,255,0.35)]"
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
            className="animate-node-pulse pointer-events-none absolute inset-[-10px] rounded-full border-2 border-[#A473FF]"
          />
        )}

        {/* Selected highlight halo */}
        {isSelected && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-[-7px] rounded-full ring-2 ring-offset-2 ring-offset-[#0E1016] ${style.ringClass}`}
          />
        )}

        <button
          type="button"
          onClick={() => onSelect(lesson)}
          aria-pressed={isSelected}
          aria-label={`${lesson.title} — ${lesson.status}`}
          className={`pointer-events-auto relative z-10 flex ${nodeSizeClass} cursor-pointer items-center justify-center rounded-full border-2 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A473FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E1016]`}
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
        className={`pointer-events-auto mt-3.5 max-w-[148px] truncate rounded-full border bg-[#111218]/95 px-3 py-1 text-[12px] font-semibold backdrop-blur-sm transition hover:border-[#4A4D61] hover:text-white ${
          isSelected
            ? 'border-[#A473FF] text-white shadow-[0_0_16px_rgba(164,115,255,0.22)]'
            : `${style.labelBorder} ${style.labelText}`
        }`}
      >
        {lesson.title}
      </button>
    </div>
  )
}

export default PathNode
