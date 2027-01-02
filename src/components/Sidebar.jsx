import { useEffect, useRef, useState } from 'react'
import {
  BoltIcon,
  BookOpenIcon,
  ChartIcon,
  CheckIcon,
  ChevronDownIcon,
  CloseIcon,
  CodeIcon,
  FlameIcon,
  GridIcon,
  LibraryIcon,
  LogoutIcon,
  PlayIcon,
  PlusCircleIcon,
  RouteIcon,
  SparkleIcon,
  StarIcon,
  TrophyIcon,
} from './Icons.jsx'
import { getInitials } from '../services/db.ts'
import { NAVIGATION_ITEMS } from '../data/navigationMenu.js'

const ICON_MAP = {
  bolt: BoltIcon,
  book: BookOpenIcon,
  chart: ChartIcon,
  check: CheckIcon,
  code: CodeIcon,
  flame: FlameIcon,
  grid: GridIcon,
  library: LibraryIcon,
  play: PlayIcon,
  'plus-circle': PlusCircleIcon,
  route: RouteIcon,
  sparkle: SparkleIcon,
  star: StarIcon,
  trophy: TrophyIcon,
}

function isSubItemActive(subItem, activeNav, subContext) {
  const action = subItem.action
  if (!action || subItem.comingSoon) return false

  if (action.type === 'chapter-course') {
    return (
      activeNav === 'path' &&
      subContext?.selectedChapterCourseId === action.courseId
    )
  }
  if (action.type === 'basics-lang') {
    return (
      activeNav === 'basics' && subContext?.basicsLanguageId === action.languageId
    )
  }
  if (action.type === 'nav') {
    if (action.navId === 'path') {
      return (
        activeNav === 'path' &&
        !subContext?.selectedChapterCourseId &&
        !subContext?.selectedPathCourseId &&
        subItem.id === 'path-all'
      )
    }
    if (subItem.id === 'overview-home') return activeNav === 'overview'
    if (subItem.id === 'courses-enrolled') return activeNav === 'courses'
    if (subItem.id === 'courses-add') return activeNav === 'add-course'
    if (subItem.id === 'progress-xp') return activeNav === 'progress'
    if (subItem.id === 'progress-leaderboard') return activeNav === 'leaderboard'
    if (subItem.id === 'library-reference') return activeNav === 'library'
  }
  return false
}

// Responsive left sidebar with desktop hover/keyboard flyout dropdowns and
// mobile tap-to-expand accordion submenus.
function Sidebar({
  activeNav,
  onSelectNav,
  isOpen,
  onClose,
  user,
  enrolledCount,
  onUpdateName,
  onLogout,
  activeSubContext = {},
  onSelectSubItem,
}) {
  const [isEditingName, setIsEditingName] = useState(false)
  const [draftName, setDraftName] = useState('')
  const [hoveredMenuId, setHoveredMenuId] = useState(null)
  const [expandedMobileIds, setExpandedMobileIds] = useState({})

  const navRef = useRef(null)
  const hoverCloseTimerRef = useRef(null)
  const triggerRefs = useRef({})
  const menuContainerRefs = useRef({})

  useEffect(() => {
    return () => {
      window.clearTimeout(hoverCloseTimerRef.current)
    }
  }, [])

  // Close desktop flyout when clicking outside navigation
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setHoveredMenuId(null)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  // Automatically expand the active item's mobile accordion when opening the drawer
  useEffect(() => {
    if (isOpen && activeNav) {
      const hasSub = NAVIGATION_ITEMS.some(
        (item) => item.id === activeNav && item.subItems?.length > 0,
      )
      if (hasSub) {
        setExpandedMobileIds((prev) => ({ ...prev, [activeNav]: true }))
      }
    }
  }, [isOpen, activeNav])

  const handleSelect = (id) => {
    setHoveredMenuId(null)
    onSelectNav(id)
    onClose()
  }

  const handleSubItemClick = (subItem) => {
    if (subItem.comingSoon || !subItem.action) return
    setHoveredMenuId(null)
    if (onSelectSubItem) {
      onSelectSubItem(subItem.action)
    } else if (subItem.action.type === 'nav') {
      onSelectNav(subItem.action.navId)
    }
    onClose()
  }

  const clearHoverCloseTimer = () => {
    window.clearTimeout(hoverCloseTimerRef.current)
  }

  const handleDesktopEnter = (itemId, hasSub) => {
    if (!hasSub) return
    clearHoverCloseTimer()
    setHoveredMenuId(itemId)
  }

  const handleDesktopLeave = () => {
    clearHoverCloseTimer()
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setHoveredMenuId(null)
    }, 150)
  }

  const toggleMobileSection = (itemId) => {
    setExpandedMobileIds((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }))
  }

  const focusFirstMenuItem = (itemId) => {
    window.requestAnimationFrame(() => {
      const container = menuContainerRefs.current[itemId]
      if (!container) return
      const first = container.querySelector(
        '[role="menuitem"]:not([disabled])',
      )
      if (first) first.focus()
    })
  }

  const handleTriggerKeyDown = (event, item) => {
    if (!item.subItems?.length) return

    if (event.key === 'ArrowRight') {
      event.preventDefault()
      setHoveredMenuId(item.id)
      focusFirstMenuItem(item.id)
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      setHoveredMenuId(item.id)
      setExpandedMobileIds((prev) => ({ ...prev, [item.id]: true }))
      focusFirstMenuItem(item.id)
    } else if (event.key === 'Escape' && hoveredMenuId === item.id) {
      event.preventDefault()
      setHoveredMenuId(null)
    }
  }

  const handleSubmenuKeyDown = (event, itemId) => {
    const container = menuContainerRefs.current[itemId]
    if (!container) return
    const items = Array.from(
      container.querySelectorAll('[role="menuitem"]:not([disabled])'),
    )
    if (items.length === 0) return

    const currentIndex = items.indexOf(document.activeElement)

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      items[(currentIndex + 1) % items.length].focus()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      items[(currentIndex - 1 + items.length) % items.length].focus()
    } else if (event.key === 'Home') {
      event.preventDefault()
      items[0].focus()
    } else if (event.key === 'End') {
      event.preventDefault()
      items[items.length - 1].focus()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      setHoveredMenuId(null)
      const trigger = triggerRefs.current[itemId]
      if (trigger) trigger.focus()
    }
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
        <div className="flex h-[75px] shrink-0 items-center justify-between px-6">
          <button
            type="button"
            onClick={() => handleSelect('overview')}
            className="flex cursor-pointer items-center gap-3 text-left"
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
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-elevated hover:text-white lg:hidden"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Primary navigation with desktop flyout dropdowns & mobile accordions */}
        <nav ref={navRef} aria-label="Main navigation" className="mt-4 px-3">
          <ul className="space-y-1">
            {NAVIGATION_ITEMS.map((item) => {
              const Icon = ICON_MAP[item.iconKey] || GridIcon
              const isActive = activeNav === item.id
              const hasSub = item.subItems && item.subItems.length > 0
              const isFlyoutOpen = hasSub && hoveredMenuId === item.id
              const isMobileExpanded = Boolean(expandedMobileIds[item.id])

              return (
                <li
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => handleDesktopEnter(item.id, hasSub)}
                  onMouseLeave={handleDesktopLeave}
                >
                  <div
                    className={`flex w-full items-center justify-between rounded-xl border transition ${
                      isActive
                        ? 'border-primary/35 bg-primary/12 text-emerald-300'
                        : isFlyoutOpen
                          ? 'border-border-subtle bg-elevated/80 text-slate-100'
                          : 'border-transparent text-slate-400 hover:bg-elevated/70 hover:text-slate-100'
                    }`}
                  >
                    <button
                      ref={(el) => {
                        triggerRefs.current[item.id] = el
                      }}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      onKeyDown={(e) => handleTriggerKeyDown(e, item)}
                      aria-haspopup={hasSub ? 'menu' : undefined}
                      aria-expanded={
                        hasSub ? isFlyoutOpen || isMobileExpanded : undefined
                      }
                      aria-controls={hasSub ? `submenu-${item.id}` : undefined}
                      className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 px-4 py-3 text-left text-[13.5px] font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-inset rounded-xl"
                    >
                      <Icon
                        className={`h-[17px] w-[17px] shrink-0 ${
                          isActive ? 'text-primary' : 'text-slate-500'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </button>

                    <div className="flex shrink-0 items-center gap-1.5 pr-3">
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

                      {isActive && !hasSub && (
                        <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_#22C55E]" />
                      )}

                      {hasSub && (
                        <button
                          type="button"
                          aria-label={`Toggle ${item.label} submenu`}
                          aria-expanded={isFlyoutOpen || isMobileExpanded}
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleMobileSection(item.id)
                            setHoveredMenuId((prev) =>
                              prev === item.id ? null : item.id,
                            )
                          }}
                          className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 ${
                            isActive ? 'text-primary' : 'text-slate-500 hover:text-slate-200'
                          }`}
                        >
                          <ChevronDownIcon
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isMobileExpanded ? 'rotate-180 lg:rotate-[-90deg]' : 'lg:-rotate-90'
                            } ${isFlyoutOpen ? 'lg:text-primary' : ''}`}
                          />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Desktop hover / keyboard flyout submenu */}
                  {hasSub && isFlyoutOpen && (
                    <div
                      className="hidden lg:absolute lg:left-full lg:top-0 lg:z-50 lg:block lg:w-[272px] lg:pl-2.5"
                      onMouseEnter={clearHoverCloseTimer}
                      onMouseLeave={handleDesktopLeave}
                    >
                      <div
                        id={`submenu-${item.id}`}
                        ref={(el) => {
                          menuContainerRefs.current[item.id] = el
                        }}
                        role="menu"
                        aria-label={`${item.label} subtopics`}
                        onKeyDown={(e) => handleSubmenuKeyDown(e, item.id)}
                        className="animate-dropdown-in rounded-2xl border border-border-strong bg-surface p-2 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
                      >
                        <div className="mb-1.5 border-b border-border-subtle px-2.5 pb-2 pt-1">
                          <p className="text-[10.5px] font-bold tracking-[0.09em] text-secondary uppercase">
                            {item.label}
                          </p>
                        </div>

                        <div className="space-y-0.5">
                          {item.subItems.map((subItem) => {
                            const SubIcon = ICON_MAP[subItem.iconKey] || RouteIcon
                            const isSubActive = isSubItemActive(
                              subItem,
                              activeNav,
                              activeSubContext,
                            )

                            return (
                              <button
                                key={subItem.id}
                                type="button"
                                role="menuitem"
                                disabled={Boolean(subItem.comingSoon)}
                                aria-disabled={subItem.comingSoon || undefined}
                                onClick={() => handleSubItemClick(subItem)}
                                className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-[12.5px] font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 ${
                                  subItem.comingSoon
                                    ? 'cursor-not-allowed border-transparent text-slate-500 opacity-75'
                                    : isSubActive
                                      ? 'cursor-pointer border-primary/35 bg-primary/12 text-emerald-200'
                                      : 'cursor-pointer border-transparent text-slate-300 hover:border-border-subtle hover:bg-elevated hover:text-white'
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2.5">
                                  <SubIcon
                                    className={`h-3.5 w-3.5 shrink-0 ${
                                      subItem.comingSoon
                                        ? 'text-slate-600'
                                        : isSubActive
                                          ? 'text-primary'
                                          : 'text-slate-400'
                                    }`}
                                  />
                                  <span className="truncate">{subItem.label}</span>
                                </span>

                                {subItem.comingSoon ? (
                                  <span className="shrink-0 rounded-full border border-amber/30 bg-amber/10 px-2 py-0.5 text-[9.5px] font-semibold text-amber">
                                    Coming Soon
                                  </span>
                                ) : isSubActive ? (
                                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_6px_#22C55E]" />
                                ) : null}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Mobile & tablet expandable accordion submenu */}
                  {hasSub && (
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out lg:hidden ${
                        isMobileExpanded
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          role="menu"
                          aria-label={`${item.label} subtopics`}
                          className="ml-5 mt-1 space-y-0.5 border-l border-border-subtle pl-3 pb-1"
                        >
                          {item.subItems.map((subItem) => {
                            const SubIcon = ICON_MAP[subItem.iconKey] || RouteIcon
                            const isSubActive = isSubItemActive(
                              subItem,
                              activeNav,
                              activeSubContext,
                            )

                            return (
                              <button
                                key={subItem.id}
                                type="button"
                                role="menuitem"
                                disabled={Boolean(subItem.comingSoon)}
                                aria-disabled={subItem.comingSoon || undefined}
                                onClick={() => handleSubItemClick(subItem)}
                                className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left text-[12.5px] font-medium transition ${
                                  subItem.comingSoon
                                    ? 'cursor-not-allowed border-transparent text-slate-500 opacity-75'
                                    : isSubActive
                                      ? 'cursor-pointer border-primary/35 bg-primary/12 text-emerald-200'
                                      : 'cursor-pointer border-transparent text-slate-400 hover:bg-elevated/70 hover:text-white'
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2">
                                  <SubIcon
                                    className={`h-3.5 w-3.5 shrink-0 ${
                                      subItem.comingSoon
                                        ? 'text-slate-600'
                                        : isSubActive
                                          ? 'text-primary'
                                          : 'text-slate-500'
                                    }`}
                                  />
                                  <span className="truncate">{subItem.label}</span>
                                </span>

                                {subItem.comingSoon && (
                                  <span className="shrink-0 rounded-full border border-amber/30 bg-amber/10 px-1.5 py-0.5 text-[9px] font-semibold text-amber">
                                    Coming Soon
                                  </span>
                                )}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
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
              className="mt-3 cursor-pointer text-[12.5px] font-semibold text-secondary transition hover:text-sky-300"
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
                    className="block max-w-full cursor-pointer truncate text-left text-[13px] font-semibold text-slate-100 transition hover:text-primary"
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
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border-subtle bg-surface text-slate-400 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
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
