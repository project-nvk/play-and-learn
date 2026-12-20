import { useState } from 'react'
import { CheckIcon, PlusIcon } from './Icons.jsx'
import { mentors } from '../data/characters.js'

const mentorById = Object.fromEntries(mentors.map((m) => [m.id, m]))

// Daily learning tasks card styled to match the Figma dark theme.
function DailyTasks({
  tasks,
  onToggleTask,
  onAddTask,
  showComposer,
  onToggleComposer,
  searchQuery,
}) {
  const [title, setTitle] = useState('')
  const [mentorId, setMentorId] = useState('tony')
  const [xp, setXp] = useState(25)

  const filteredTasks = tasks.filter((task) => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return true
    const mentor = mentorById[task.mentorId]
    return (
      task.title.toLowerCase().includes(query) ||
      (mentor && mentor.name.toLowerCase().includes(query)) ||
      (mentor && mentor.subject.toLowerCase().includes(query))
    )
  })

  const completedCount = tasks.filter((t) => t.completed).length

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleanTitle = title.trim()
    if (!cleanTitle) return

    onAddTask({
      title: cleanTitle,
      mentorId,
      xp: Number(xp) || 20,
    })
    setTitle('')
    setXp(25)
    onToggleComposer(false)
  }

  return (
    <section
      id="daily-tasks"
      className="flex flex-col rounded-2xl border border-[#24252A] bg-[#111218] p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D1E25] pb-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.09em] text-[#9F7EF6] uppercase">
            Daily Learning Tasks
          </p>
          <h2 className="mt-1 text-[20px] font-bold tracking-[-0.015em] text-white">
            Today&apos;s plan
          </h2>
          <p className="mt-0.5 text-[12.5px] text-[#7E8290]">
            {completedCount} of {tasks.length} completed — check off tasks to earn XP.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleComposer(!showComposer)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#322B4A] bg-[#1B172B] px-3.5 py-2 text-[12.5px] font-semibold text-[#DDD6FE] transition hover:border-[#8E51FF]/60 hover:bg-[#241D3B] hover:text-white"
        >
          <PlusIcon className="h-3.5 w-3.5" />
          <span>{showComposer ? 'Close' : 'Add task'}</span>
        </button>
      </div>

      {/* Inline composer for adding a new daily learning task */}
      {showComposer && (
        <form
          onSubmit={handleSubmit}
          className="mt-4 grid gap-3 rounded-xl border border-[#2B2640] bg-[#15141F] p-4 sm:grid-cols-[1fr_auto_auto_auto]"
        >
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Practice Python loops"
            autoFocus
            className="h-10 rounded-lg border border-[#2A2C38] bg-[#0F1016] px-3 text-[13px] text-white placeholder-[#6B7080] outline-none focus:border-[#8E51FF]"
          />

          <select
            value={mentorId}
            onChange={(e) => setMentorId(e.target.value)}
            aria-label="Select mentor"
            className="h-10 rounded-lg border border-[#2A2C38] bg-[#0F1016] px-3 text-[13px] text-[#D4D6E2] outline-none focus:border-[#8E51FF]"
          >
            {mentors.map((mentor) => (
              <option key={mentor.id} value={mentor.id}>
                {mentor.name}
              </option>
            ))}
          </select>

          <select
            value={xp}
            onChange={(e) => setXp(Number(e.target.value))}
            aria-label="Select XP reward"
            className="h-10 rounded-lg border border-[#2A2C38] bg-[#0F1016] px-3 text-[13px] text-[#57D8A9] outline-none focus:border-[#8E51FF]"
          >
            <option value={20}>+20 XP</option>
            <option value={25}>+25 XP</option>
            <option value={30}>+30 XP</option>
            <option value={40}>+40 XP</option>
          </select>

          <button
            type="submit"
            className="h-10 rounded-lg bg-[#A473FF] px-4 text-[13px] font-semibold text-white transition hover:bg-[#9560FA]"
          >
            Save
          </button>
        </form>
      )}

      {/* Task list */}
      <ul className="mt-4 space-y-2.5">
        {filteredTasks.length === 0 ? (
          <li className="rounded-xl border border-dashed border-[#24252A] px-4 py-6 text-center text-[13px] text-[#6F7382]">
            No matching tasks found.
          </li>
        ) : (
          filteredTasks.map((task) => {
            const mentor = mentorById[task.mentorId]

            return (
              <li
                key={task.id}
                className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition ${
                  task.completed
                    ? 'border-[#1E2028] bg-[#0F1015]'
                    : 'border-[#23242C] bg-[#15161C] hover:border-[#34304A]'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <button
                    type="button"
                    aria-label={`Mark "${task.title}" as ${
                      task.completed ? 'incomplete' : 'complete'
                    }`}
                    onClick={() => onToggleTask(task.id)}
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                      task.completed
                        ? 'border-[#8E51FF] bg-[#8E51FF] text-white'
                        : 'border-[#3A3D4C] bg-transparent hover:border-[#8E51FF]'
                    }`}
                  >
                    {task.completed && <CheckIcon className="h-3.5 w-3.5" />}
                  </button>

                  {mentor && (
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      className="h-8 w-8 shrink-0 rounded-full object-cover object-top ring-1 ring-[#2B2D3A]"
                    />
                  )}

                  <div className="min-w-0">
                    <p
                      className={`truncate text-[13.5px] font-medium ${
                        task.completed
                          ? 'text-[#666A78] line-through'
                          : 'text-white'
                      }`}
                    >
                      {task.title}
                    </p>
                    {mentor && (
                      <p className="truncate text-[11.5px] text-[#6F7382]">
                        {mentor.name} · {mentor.subject}
                      </p>
                    )}
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    task.completed
                      ? 'border border-[#173B3A] bg-[#0F2525] text-[#57D8A9]'
                      : 'border border-[#2A2C38] bg-[#1B1D24] text-[#9A9EB0]'
                  }`}
                >
                  +{task.xp} XP
                </span>
              </li>
            )
          })
        )}
      </ul>
    </section>
  )
}

export default DailyTasks
