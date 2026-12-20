import { mentors } from '../data/characters.js'

const barStyles = [
  'linear-gradient(90deg, #8E51FF 0%, #B388FF 100%)',
  'linear-gradient(90deg, #279CB0 0%, #57D8E5 100%)',
  'linear-gradient(90deg, #FF9F15 0%, #FFCC2D 100%)',
  'linear-gradient(90deg, #7C5BFF 0%, #35B6C9 100%)',
  'linear-gradient(90deg, #10B981 0%, #57D8A9 100%)',
  'linear-gradient(90deg, #A473FF 0%, #6358FC 100%)',
]

// Study progress section displaying all 6 existing AI mentor portraits from img/characters/.
function StudyProgress({ searchQuery }) {
  const filteredMentors = mentors.filter((mentor) => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return true
    return (
      mentor.name.toLowerCase().includes(query) ||
      mentor.subject.toLowerCase().includes(query)
    )
  })

  const averageProgress = Math.round(
    mentors.reduce((sum, mentor) => sum + mentor.progress, 0) / mentors.length,
  )

  return (
    <section
      id="study-progress"
      className="flex flex-col rounded-2xl border border-[#24252A] bg-[#111218] p-6"
    >
      <div className="flex items-start justify-between gap-3 border-b border-[#1D1E25] pb-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.09em] text-[#35B6C9] uppercase">
            Study Progress
          </p>
          <h2 className="mt-1 text-[20px] font-bold tracking-[-0.015em] text-white">
            AI mentor tracks
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#7E8290]">
            Overall mastery across {mentors.length} learning guides.
          </p>
        </div>

        <span className="shrink-0 rounded-full border border-[#1E535D] bg-[#0F252E] px-3 py-1 text-[12px] font-semibold text-[#57D8E5]">
          {averageProgress}% avg
        </span>
      </div>

      <div className="mt-4 space-y-3.5">
        {filteredMentors.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[#24252A] px-4 py-6 text-center text-[13px] text-[#6F7382]">
            No matching mentor tracks found.
          </p>
        ) : (
          filteredMentors.map((mentor, index) => (
            <div
              key={mentor.id}
              className="rounded-xl border border-[#23242C] bg-[#15161C] p-3.5 transition hover:border-[#34304A]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    className="h-10 w-10 shrink-0 rounded-xl object-cover object-top ring-1 ring-white/10"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-white">
                      {mentor.name}
                    </p>
                    <p className="truncate text-[11.5px] text-[#7E8290]">
                      {mentor.subject}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 text-[12.5px] font-semibold text-[#D4D6E2]">
                  {mentor.progress}%
                </span>
              </div>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#1F2026]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${mentor.progress}%`,
                    background: barStyles[index % barStyles.length],
                  }}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default StudyProgress
