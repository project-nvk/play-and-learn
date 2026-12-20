import {
  BoltIcon,
  ChartIcon,
  CheckIcon,
  CloseIcon,
  GridIcon,
  LibraryIcon,
  SettingsIcon,
  StarIcon,
} from './Icons.jsx'

const navItems = [
  { id: 'overview', label: 'Overview', icon: GridIcon },
  { id: 'tasks', label: 'My Tasks', icon: CheckIcon },
  { id: 'progress', label: 'Progress', icon: ChartIcon },
  { id: 'library', label: 'Library', icon: LibraryIcon },
]

// Responsive left sidebar: fixed 260px on desktop, slide-over drawer on mobile/tablet.
function Sidebar({ activeNav, onSelectNav, isOpen, onClose }) {
  const handleSelect = (id) => {
    onSelectNav(id)
    onClose()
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
          <div className="flex items-center gap-3">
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
          </div>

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

                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A684FF] shadow-[0_0_8px_#A684FF]" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Bottom section: Pro card, Settings, User profile */}
        <div className="mt-auto px-3 pb-4 pt-6">
          <div className="mb-4 rounded-2xl border border-[#242038] bg-[#141122] p-4">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.07em] text-[#A88BFA] uppercase">
              <StarIcon className="h-3.5 w-3.5" />
              <span>Pro Member</span>
            </div>
            <p className="mt-2.5 text-[12.5px] leading-[1.55] text-[#8B8F9E]">
              Unlock advanced insights and unlimited goals.
            </p>
            <button
              type="button"
              className="mt-3 text-[12.5px] font-semibold text-white transition hover:text-[#C4B5FD]"
            >
              Explore Pro →
            </button>
          </div>

          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-[13.5px] font-medium text-[#7E8290] transition hover:bg-white/[0.03] hover:text-[#D1D5DB]"
          >
            <SettingsIcon className="h-[17px] w-[17px] text-[#666A78]" />
            <span>Settings</span>
          </button>

          <div className="mt-2 flex items-center gap-3 border-t border-[#1A1B22] px-3 pt-4">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12.5px] font-bold text-white"
              style={{
                background: 'linear-gradient(135deg, #8A6BFF 0%, #6654F1 100%)',
              }}
            >
              AM
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-white">
                Alex Morgan
              </p>
              <p className="truncate text-[11.5px] text-[#666A78]">
                alex@example.com
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
