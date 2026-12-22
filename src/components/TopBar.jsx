import {
  CloseIcon,
  FlameIcon,
  LogoutIcon,
  MenuIcon,
  SearchIcon,
  StarIcon,
} from './Icons.jsx'

// Responsive 75px top bar with mobile menu toggle, breadcrumb, real-time search, gamification badges, and logout.
function TopBar({
  activeLabel,
  searchQuery,
  onSearchChange,
  onOpenMenu,
  user,
  onLogout,
}) {
  return (
    <header className="sticky top-0 z-20 flex h-[75px] shrink-0 items-center justify-between gap-3 border-b border-border-subtle bg-app/95 px-5 backdrop-blur-sm sm:px-8 lg:px-10">
      {/* Mobile menu button + Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Open navigation menu"
          onClick={onOpenMenu}
          className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-border-subtle bg-surface text-slate-300 transition hover:bg-elevated hover:text-white lg:hidden"
        >
          <MenuIcon className="h-[18px] w-[18px]" />
        </button>

        <div className="flex items-center gap-2 text-[13.5px]">
          <span className="hidden text-slate-500 sm:inline">Workspace</span>
          <span className="hidden text-slate-700 sm:inline">/</span>
          <span className="font-semibold text-slate-50">{activeLabel}</span>
        </div>
      </div>

      {/* Real-time Search + Streak/XP Badges + Logout */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <label className="flex h-[38px] w-[165px] items-center gap-2 rounded-[10px] border border-border-subtle bg-surface px-3 text-slate-400 transition focus-within:border-secondary/70 sm:w-[250px] sm:px-3.5">
          <SearchIcon className="h-4 w-4 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search anything..."
            aria-label="Search enrolled courses and lessons"
            className="w-full bg-transparent text-[13px] text-slate-100 placeholder-slate-500 outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="text-slate-400 transition hover:text-white"
            >
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
          )}
        </label>

        {/* Live streak badge */}
        <div
          title="Daily coding streak"
          className="hidden h-[38px] items-center gap-1.5 rounded-[10px] border border-amber/30 bg-amber/10 px-3 text-[12px] font-semibold text-amber md:flex"
        >
          <FlameIcon className="h-3.5 w-3.5" />
          <span>{user?.streakDays || 0}</span>
        </div>

        {/* Live XP badge */}
        <div
          title="Total XP"
          className="hidden h-[38px] items-center gap-1.5 rounded-[10px] border border-amber/30 bg-amber/10 px-3 text-[12px] font-semibold text-amber sm:flex"
        >
          <StarIcon className="h-3.5 w-3.5" />
          <span>{user?.xp?.toLocaleString() || 0} XP</span>
        </div>

        <button
          type="button"
          onClick={onLogout}
          title={`Sign out (${user?.name || 'User'})`}
          className="inline-flex h-[38px] shrink-0 items-center gap-2 rounded-[10px] border border-border-subtle bg-surface px-3 text-[12.5px] font-medium text-slate-300 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
        >
          <LogoutIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Log out</span>
        </button>
      </div>
    </header>
  )
}

export default TopBar
