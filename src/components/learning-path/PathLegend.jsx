// Compact legend explaining the 5 node states in the visual learning path.
const legendItems = [
  { id: 'completed', label: 'Completed', dotClass: 'bg-[#10B981] ring-[#34D399]/35' },
  { id: 'current', label: 'Current', dotClass: 'bg-[#8E51FF] ring-[#A473FF]/45' },
  { id: 'locked', label: 'Locked', dotClass: 'bg-[#3C4050] ring-[#555A6E]/35' },
  { id: 'quiz', label: 'Quiz', dotClass: 'bg-[#9333EA] ring-[#C084FC]/40' },
  { id: 'challenge', label: 'Challenge', dotClass: 'bg-[#F59E0B] ring-[#FCD34D]/40' },
]

function PathLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-[#20222B] bg-[#0D0E14] px-4 py-3">
      <span className="text-[11px] font-semibold tracking-[0.08em] text-[#6F7382] uppercase">
        Path Key
      </span>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {legendItems.map((item) => (
          <span
            key={item.id}
            className="inline-flex items-center gap-2 text-[12px] font-medium text-[#A9AEC0]"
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
