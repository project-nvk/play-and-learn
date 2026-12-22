// Compact legend explaining the 5 node states in the visual learning path.
const legendItems = [
  { id: 'completed', label: 'Completed', dotClass: 'bg-primary ring-primary/35' },
  { id: 'current', label: 'Current', dotClass: 'bg-primary ring-emerald-300/45' },
  { id: 'locked', label: 'Locked', dotClass: 'bg-slate-600 ring-slate-500/35' },
  { id: 'quiz', label: 'Quiz', dotClass: 'bg-secondary ring-secondary/40' },
  { id: 'challenge', label: 'Challenge', dotClass: 'bg-amber ring-amber/40' },
]

function PathLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-border-subtle bg-inset px-4 py-3">
      <span className="text-[11px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
        Path Key
      </span>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {legendItems.map((item) => (
          <span
            key={item.id}
            className="inline-flex items-center gap-2 text-[12px] font-medium text-slate-300"
          >
            <span className={`h-2.5 w-2.5 rounded-full ring-2 ${item.dotClass}`} />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  )
}

export default PathLegend
