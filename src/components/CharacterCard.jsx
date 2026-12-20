// Displays a single AI mentor card using its portrait from img/characters/.
function CharacterCard({ mentor, isSelected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(mentor)}
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white text-left transition hover:shadow-md ${
        isSelected
          ? 'border-indigo-500 ring-2 ring-indigo-200 shadow-sm'
          : 'border-slate-200'
      }`}
    >
      <div className="h-44 w-full overflow-hidden bg-slate-100">
        <img
          src={mentor.image}
          alt={mentor.name}
          className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-slate-900">
            {mentor.name}
          </h3>
          <span className="text-xs font-medium text-indigo-600">
            {mentor.progress}%
          </span>
        </div>

        <p className="mt-0.5 text-xs font-medium text-slate-500">
          {mentor.subject}
        </p>

        <p className="mt-2 text-sm text-slate-600">{mentor.description}</p>

        {/* Simple progress bar */}
        <div className="mt-auto pt-4">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all"
              style={{ width: `${mentor.progress}%` }}
            />
          </div>
        </div>
      </div>
    </button>
  )
}

export default CharacterCard
