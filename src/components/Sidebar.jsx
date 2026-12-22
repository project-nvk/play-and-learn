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
        className={`fixed inset-y-0 left-0 z-40 flex w-[260px] shrink-0 flex-col border-r border-border-subtle bg-inset transition-transform duration-200 lg:static lg:min-h-screen lg:translate-x-0 ${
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
            <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary text-[#052E16] shadow-[0_4px_14px_rgba(34,197,94,0.35)]">
              <BoltIcon className="h-4.5 w-4.5" />
            </div>
            <span className="text-[17px] font-bold tracking-[-0.02em] text-slate-50">
              Play and Learn
            </span>
          </button>

          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-elevated hover:text-white lg:hidden"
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
                    ? 'border border-primary/35 bg-primary/12 text-emerald-300'
                    : 'border border-transparent text-slate-400 hover:bg-elevated/70 hover:text-slate-100'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-[17px] w-[17px] ${
                      isActive ? 'text-primary' : 'text-slate-500'
                    }`}
                  />
                  {item.label}
                </span>

                <span className="flex items-center gap-2">
                  {item.id === 'courses' && enrolledCount > 0 && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        isActive
                          ? 'bg-primary/20 text-emerald-300'
                          : 'bg-elevated text-slate-300'
                      }`}
                    >
                      {enrolledCount}
                    </span>
                  )}
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_#22C55E]" />
                  )}
                </span>
              </button>
            )
          })}
        </nav>

        {/* Bottom section: Live Streak/XP summary card + User profile & Logout */}
        <div className="mt-auto px-3 pb-4 pt-6">
          <div className="mb-4 rounded-2xl border border-border-subtle bg-surface p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.07em] text-amber uppercase">
                <StarIcon className="h-3.5 w-3.5 text-amber" />
                <span>Level {user?.level || 1}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber">
                <FlameIcon className="h-3.5 w-3.5" />
                {user?.streakDays || 0}d
              </span>
            </div>
            <p className="mt-2.5 text-[12.5px] leading-[1.55] text-slate-400">
              {user?.xp?.toLocaleString() || 0} total XP earned across{' '}
              {user?.completedLessonIds?.length || 0} completed coding units.
            </p>
            <button
              type="button"
              onClick={() => handleSelect('progress')}
              className="mt-3 text-[12.5px] font-semibold text-secondary transition hover:text-sky-300"
            >
              View XP Analytics →
            </button>
          </div>

          <div className="border-t border-border-subtle px-2 pt-4">
            {isEditingName ? (
              <form onSubmit={saveEditName} className="mb-2 flex gap-1.5">
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  autoFocus
                  maxLength={32}
                  className="h-8 min-w-0 flex-1 rounded-lg border border-primary bg-surface px-2.5 text-[12.5px] text-white outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-primary px-2.5 text-[11.5px] font-bold text-[#052E16]"
                >
                  Save
                </button>
              </form>
            ) : null}

            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/15 text-[12px] font-bold text-primary">
                  {getInitials(user?.name || 'User')}
                </div>
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={startEditName}
                    title="Click to edit profile name"
                    className="block max-w-full truncate text-left text-[13px] font-semibold text-slate-100 transition hover:text-primary"
                  >
                    {user?.name || 'Coder'}
                  </button>
                  <p className="truncate text-[11.5px] text-slate-500">
                    {user?.email || 'learner@playandlearn.dev'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onLogout}
                title="Sign out"
                aria-label="Sign out"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface text-slate-400 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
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
