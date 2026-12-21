import { useState } from 'react'
import {
  BoltIcon,
  BookOpenIcon,
  ChartIcon,
  CloseIcon,
  CodeIcon,
  FlameIcon,
  GridIcon,
  LibraryIcon,
  LogoutIcon,
  PlusCircleIcon,
  RouteIcon,
  StarIcon,
} from './Icons.jsx'
import { getInitials } from '../services/db.ts'

const navItems = [
  { id: 'overview', label: 'Overview', icon: GridIcon },
  { id: 'path', label: 'Learning Path', icon: RouteIcon },
  { id: 'courses', label: 'My Courses', icon: CodeIcon },
  { id: 'basics', label: 'Basics', icon: BookOpenIcon },
  { id: 'add-course', label: 'Add Course', icon: PlusCircleIcon },
  { id: 'progress', label: 'Progress', icon: ChartIcon },
  { id: 'library', label: 'Library', icon: LibraryIcon },
]

// Responsive left sidebar: fixed 260px on desktop, slide-over drawer on mobile/tablet.
function Sidebar({
  activeNav,
  onSelectNav,
  isOpen,
  onClose,
  user,
  enrolledCount,
  onUpdateName,
  onLogout,
}) {
  const [isEditingName, setIsEditingName] = useState(false)
  const [draftName, setDraftName] = useState('')

  const handleSelect = (id) => {
    onSelectNav(id)
    onClose()
  }

  const startEditName = () => {
    setDraftName(user?.name || '')
    setIsEditingName(true)
  }

  const saveEditName = (e) => {
    e.preventDefault()
    if (draftName.trim()) {
      onUpdateName(draftName.trim())
    }
    setIsEditingName(false)
  }

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[260px] shrink-0 flex-col border-r border-[#1D1E23] bg-[#0C0D12] transition-transform duration-200 lg:static lg:min-h-screen lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="flex h-[75px] items-center justify-between px-6">
          <button
            type="button"
            onClick={() => handleSelect('overview')}
            className="flex items-center gap-3 text-left"
          >
            <div
              className="flex h-9 w-9 items-center justify-center rounded-[10px] text-white shadow-[0_6px_20px_rgba(142,81,255,0.45)]"
              style={{
                background: 'linear-gradient(135deg, #A473FF 0%, #7C4DFF 100%)',
              }}
            >
              <BoltIcon className="h-4.5 w-4.5" />
            </div>
            <span className="text-[17px] font-bold tracking-[-0.02em] text-white">
              Play and Learn
            </span>
          </button>

          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#7E8290] transition hover:bg-white/5 hover:text-white lg:hidden"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Primary navigation */}
        <nav className="mt-4 space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeNav === item.id

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-[13.5px] font-medium transition ${
                  isActive
                    ? 'border border-[#8E51FF]/25 text-[#EDE9FE]'
                    : 'border border-transparent text-[#7E8290] hover:bg-white/[0.03] hover:text-[#D1D5DB]'
                }`}
                style={
                  isActive
                    ? {
                        background:
                          'linear-gradient(90deg, #1F1736 0%, #2C1E4E 55%, #1F1736 100%)',
                      }
                    : undefined
                }
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-[17px] w-[17px] ${
                      isActive ? 'text-[#C0AFFA]' : 'text-[#666A78]'
                    }`}
                  />
                  {item.label}
                </span>

                <span className="flex items-center gap-2">
                  {item.id === 'courses' && enrolledCount > 0 && (
                    <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[11px] font-semibold text-[#C0AFFA]">
                      {enrolledCount}
                    </span>
                  )}
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A684FF] shadow-[0_0_8px_#A684FF]" />
                  )}
                </span>
              </button>
            )
          })}
        </nav>

        {/* Bottom section: Live Streak/XP summary card + User profile & Logout */}
        <div className="mt-auto px-3 pb-4 pt-6">
          <div className="mb-4 rounded-2xl border border-[#242038] bg-[#141122] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.07em] text-[#A88BFA] uppercase">
                <StarIcon className="h-3.5 w-3.5 text-[#FACC15]" />
                <span>Level {user?.level || 1}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#57D8A9]">
                <FlameIcon className="h-3.5 w-3.5" />
                {user?.streakDays || 0}d
              </span>
            </div>
            <p className="mt-2.5 text-[12.5px] leading-[1.55] text-[#8B8F9E]">
              {user?.xp?.toLocaleString() || 0} total XP earned across{' '}
              {user?.completedLessonIds?.length || 0} completed coding units.
            </p>
            <button
              type="button"
              onClick={() => handleSelect('progress')}
              className="mt-3 text-[12.5px] font-semibold text-white transition hover:text-[#C4B5FD]"
            >
              View XP Analytics →
            </button>
          </div>

          <div className="border-t border-[#1A1B22] px-2 pt-4">
            {isEditingName ? (
              <form onSubmit={saveEditName} className="mb-2 flex gap-1.5">
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  autoFocus
                  maxLength={32}
                  className="h-8 min-w-0 flex-1 rounded-lg border border-[#8E51FF] bg-[#15161C] px-2.5 text-[12.5px] text-white outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#8E51FF] px-2.5 text-[11.5px] font-semibold text-white"
                >
                  Save
                </button>
              </form>
            ) : null}

            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-white"
                  style={{
                    background:
                      'linear-gradient(135deg, #8A6BFF 0%, #6654F1 100%)',
                  }}
                >
                  {getInitials(user?.name || 'User')}
                </div>
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={startEditName}
                    title="Click to edit profile name"
                    className="block max-w-full truncate text-left text-[13px] font-semibold text-white transition hover:text-[#C4B5FD]"
                  >
                    {user?.name || 'Coder'}
                  </button>
                  <p className="truncate text-[11.5px] text-[#666A78]">
                    {user?.email || 'learner@playandlearn.dev'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onLogout}
                title="Sign out"
                aria-label="Sign out"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#23252F] bg-[#14161D] text-[#8E92A0] transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
              >
                <LogoutIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
