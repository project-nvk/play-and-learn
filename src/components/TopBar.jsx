import { BellIcon, MenuIcon, SearchIcon } from './Icons.jsx'

// Responsive 75px top bar with mobile menu toggle, breadcrumb, search input, and notifications.
function TopBar({ activeLabel, searchQuery, onSearchChange, onOpenMenu }) {
  return (
    <header className="sticky top-0 z-20 flex h-[75px] shrink-0 items-center justify-between gap-4 border-b border-[#18191D] bg-[#090B0F]/95 px-5 backdrop-blur-sm sm:px-8 lg:px-10">
      {/* Mobile menu button + Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Open navigation menu"
          onClick={onOpenMenu}
          className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-[#20222A] bg-[#121418] text-[#B4B8C5] transition hover:text-white lg:hidden"
        >
          <MenuIcon className="h-[18px] w-[18px]" />
        </button>

        <div className="flex items-center gap-2 text-[13.5px]">
          <span className="hidden text-[#666A78] sm:inline">Workspace</span>
          <span className="hidden text-[#3C3F4D] sm:inline">/</span>
          <span className="font-medium text-white">{activeLabel}</span>
        </div>
      </div>

      {/* Search + Bell */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <label className="flex h-[38px] w-[170px] items-center gap-2.5 rounded-[10px] border border-[#20222A] bg-[#15171B] px-3 text-[#666A78] focus-within:border-[#8E51FF]/60 sm:w-[228px] sm:px-3.5">
          <SearchIcon className="h-4 w-4 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search anything..."
            className="w-full bg-transparent text-[13px] text-white placeholder-[#6B7080] outline-none"
          />
        </label>

        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] border border-[#20222A] bg-[#121418] text-[#B4B8C5] transition hover:border-[#2E313D] hover:text-white"
        >
          <BellIcon className="h-[17px] w-[17px]" />
          <span className="absolute right-[9px] top-[9px] h-1.5 w-1.5 rounded-full bg-[#A473FF]" />
        </button>
      </div>
    </header>
  )
}

export default TopBar
