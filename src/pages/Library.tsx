import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  ChevronDownIcon,
  CloseIcon,
  CodeIcon,
  LibraryIcon,
  MenuIcon,
  SearchIcon,
} from '../components/Icons.jsx'
import {
  REFERENCE_LIBRARY,
  ReferenceEntry,
  ReferenceLanguageCollection,
  ReferenceLanguageId,
} from '../data/referenceLibrary.ts'

interface LibraryProps {
  globalSearchQuery?: string
}

function entryMatchesQuery(entry: ReferenceEntry, q: string): boolean {
  if (!q) return true
  return (
    entry.title.toLowerCase().includes(q) ||
    entry.category.toLowerCase().includes(q) ||
    entry.badge.toLowerCase().includes(q) ||
    entry.summary.toLowerCase().includes(q) ||
    entry.syntax.toLowerCase().includes(q) ||
    entry.keywords.some((kw) => kw.toLowerCase().includes(q))
  )
}

function collectionMatchesQuery(
  col: ReferenceLanguageCollection,
  q: string,
): boolean {
  if (!q) return true
  return col.entries.some((e) => entryMatchesQuery(e, q))
}

function Library({ globalSearchQuery = '' }: LibraryProps) {
  const [activeLangId, setActiveLangId] = useState<ReferenceLanguageId>('c')
  const [localQuery, setLocalQuery] = useState('')
  const [activeEntryId, setActiveEntryId] = useState<string>('c-printf')
  const [collapsedCategories, setCollapsedCategories] = useState<
    Record<string, boolean>
  >({})
  const [mobileTocOpen, setMobileTocOpen] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const activeCollection = useMemo(
    () =>
      REFERENCE_LIBRARY.find((col) => col.id === activeLangId) ||
      REFERENCE_LIBRARY[0],
    [activeLangId],
  )

  const combinedQuery = (localQuery.trim() || globalSearchQuery.trim()).toLowerCase()

  const filteredEntries = useMemo(
    () =>
      activeCollection.entries.filter((entry) =>
        entryMatchesQuery(entry, combinedQuery),
      ),
    [activeCollection, combinedQuery],
  )

  // Group filtered entries by category preserving order
  const groupedCategories = useMemo(() => {
    const map = new Map<string, ReferenceEntry[]>()
    filteredEntries.forEach((entry) => {
      const existing = map.get(entry.category)
      if (existing) {
        existing.push(entry)
      } else {
        map.set(entry.category, [entry])
      }
    })
    return Array.from(map.entries())
  }, [filteredEntries])

  // Ensure activeEntryId always points to a valid visible entry when switching language or searching
  useEffect(() => {
    if (filteredEntries.length === 0) return
    const stillVisible = filteredEntries.some((e) => e.id === activeEntryId)
    if (!stillVisible) {
      setActiveEntryId(filteredEntries[0].id)
    }
  }, [filteredEntries, activeEntryId])

  const activeIndex = filteredEntries.findIndex((e) => e.id === activeEntryId)
  const activeEntry =
    activeIndex >= 0 ? filteredEntries[activeIndex] : filteredEntries[0] || null

  const prevEntry = activeIndex > 0 ? filteredEntries[activeIndex - 1] : null
  const nextEntry =
    activeIndex >= 0 && activeIndex < filteredEntries.length - 1
      ? filteredEntries[activeIndex + 1]
      : null

  // Cross-language match hint if searching a term belonging to another language
  const alternateLangMatches = useMemo(() => {
    if (!combinedQuery) return []
    return REFERENCE_LIBRARY.filter(
      (col) =>
        col.id !== activeCollection.id &&
        collectionMatchesQuery(col, combinedQuery),
    )
  }, [combinedQuery, activeCollection.id])

  const handleSelectLanguage = (langId: ReferenceLanguageId) => {
    setActiveLangId(langId)
    const nextCol = REFERENCE_LIBRARY.find((c) => c.id === langId)
    if (nextCol && nextCol.entries[0]) {
      setActiveEntryId(nextCol.entries[0].id)
    }
    setMobileTocOpen(false)
  }

  const handleSelectEntry = (entryId: string) => {
    setActiveEntryId(entryId)
    setMobileTocOpen(false)
    const pane = document.getElementById('library-reading-pane')
    if (pane) {
      pane.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }

  const toggleCategory = (catName: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [`${activeLangId}:${catName}`]: !prev[`${activeLangId}:${catName}`],
    }))
  }

  const handleCopyCode = async (entry: ReferenceEntry) => {
    try {
      await navigator.clipboard.writeText(entry.sampleCode)
      setCopiedId(entry.id)
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === entry.id ? null : cur))
      }, 1800)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  return (
    <div className="space-y-6">
      {/* Top W3Schools-Style Header: Language Selector Tabs + Quick Search */}
      <section className="rounded-2xl border border-[#1E293B] bg-[#131A2A] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E293B] pb-5">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.09em] text-[#38BDF8] uppercase">
              <LibraryIcon className="h-3.5 w-3.5" />
              <span>Interactive Coding Reference Library</span>
            </div>
            <h2 className="mt-1.5 text-[22px] font-bold tracking-[-0.015em] text-white sm:text-[24px]">
              {activeCollection.name} Language Reference
            </h2>
            <p className="mt-1 text-[13px] text-[#94A3B8]">
              {activeCollection.tagline}
            </p>
          </div>

          <span className="rounded-full border border-[#1E293B] bg-[#1B253B] px-3 py-1 text-[12px] font-semibold text-[#E2E8F0]">
            {activeCollection.entries.length} reference entries
          </span>
        </div>

        {/* Top Language Tabs + Quick Search Bar */}
        <div className="mt-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2.5">
            {REFERENCE_LIBRARY.map((lang) => {
              const isSelected = lang.id === activeCollection.id
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => handleSelectLanguage(lang.id)}
                  className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-[13px] font-semibold transition ${
                    isSelected
                      ? 'border-[#22C55E] bg-[#1B253B] text-white shadow-[0_0_20px_rgba(34,197,94,0.25)]'
                      : 'border-[#1E293B] bg-[#131A2A] text-[#94A3B8] hover:border-[#334155] hover:text-white'
                  }`}
                >
                  <span
                    className="inline-flex h-6 min-w-[26px] items-center justify-center rounded-md px-1.5 text-[10.5px] font-extrabold"
                    style={{
                      backgroundColor: `${lang.accentColor}24`,
                      border: `1px solid ${lang.accentColor}66`,
                      color: lang.accentColor,
                    }}
                  >
                    {lang.badge}
                  </span>
                  <span>{lang.name}</span>
                  <span className="rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[10.5px] text-[#94A3B8]">
                    {lang.entries.length}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Quick Search Bar */}
          <div className="w-full lg:max-w-[380px]">
            <label className="flex h-[40px] w-full items-center gap-2.5 rounded-xl border border-[#1E293B] bg-[#131A2A] px-3.5 text-[#94A3B8] focus-within:border-[#22C55E]">
              <SearchIcon className="h-4 w-4 shrink-0" />
              <input
                type="text"
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder={`Search ${activeCollection.name} docs (e.g., ${activeCollection.quickSuggestions
                  .slice(0, 4)
                  .join(', ')})...`}
                aria-label="Search coding reference entries"
                className="w-full bg-transparent text-[13px] text-white placeholder-[#64748B] outline-none"
              />
              {localQuery && (
                <button
                  type="button"
                  onClick={() => setLocalQuery('')}
                  aria-label="Clear reference search"
                  className="text-[#94A3B8] transition hover:text-white"
                >
                  <CloseIcon className="h-3.5 w-3.5" />
                </button>
              )}
            </label>
          </div>
        </div>

        {/* Quick lookup chips */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold tracking-[0.06em] text-[#64748B] uppercase">
            Quick Jump:
          </span>
          {activeCollection.quickSuggestions.map((kw) => {
            const isChipActive = localQuery.trim().toLowerCase() === kw.toLowerCase()
            return (
              <button
                key={kw}
                type="button"
                onClick={() => setLocalQuery(isChipActive ? '' : kw)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-[11.5px] transition ${
                  isChipActive
                    ? 'border-[#22C55E] bg-[#22C55E]/20 text-[#F8FAFC]'
                    : 'border-[#1E293B] bg-[#131A2A] text-[#94A3B8] hover:border-[#334155] hover:text-white'
                }`}
              >
                {kw}
              </button>
            )
          })}
        </div>

        {/* Cross-language discovery banner if zero matches in current tab */}
        {combinedQuery &&
          filteredEntries.length === 0 &&
          alternateLangMatches.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1E293B] bg-[#1B253B] px-4 py-3 text-[12.5px]">
              <span className="text-[#38BDF8]">
                No matches for{' '}
                <strong className="text-white">
                  &ldquo;{localQuery || globalSearchQuery}&rdquo;
                </strong>{' '}
                in {activeCollection.name}, but found entries in:
              </span>
              <div className="flex flex-wrap gap-2">
                {alternateLangMatches.map((alt) => (
                  <button
                    key={alt.id}
                    type="button"
                    onClick={() => handleSelectLanguage(alt.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#22C55E] px-3 py-1.5 text-[12px] font-bold text-[#052E16] transition hover:bg-[#16A34A]"
                  >
                    <span>Switch to {alt.name}</span>
                    <ArrowRightIcon className="h-3 w-3" />
                  </button>
                ))}
              </div>
            </div>
          )}
      </section>

      {/* Responsive Mobile Topic Drawer Toggle */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTocOpen((prev) => !prev)}
          className="flex w-full items-center justify-between rounded-2xl border border-[#1E293B] bg-[#131A2A] px-4 py-3.5 text-left"
        >
          <span className="flex items-center gap-2.5 text-[13.5px] font-semibold text-white">
            <MenuIcon className="h-4 w-4 text-[#22C55E]" />
            <span>
              Topics Menu:{' '}
              <span className="text-[#38BDF8]">
                {activeEntry ? activeEntry.title : 'Browse Reference'}
              </span>
            </span>
          </span>
          <ChevronDownIcon
            className={`h-4 w-4 text-[#94A3B8] transition-transform ${
              mobileTocOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Two-Column W3Schools-Style Reference Layout */}
      <div className="grid gap-6 lg:grid-cols-[276px_minmax(0,1fr)] lg:items-start">
        {/* Left Sub-Sidebar: Collapsible Table of Contents grouped by Category */}
        <aside
          className={`${
            mobileTocOpen ? 'block' : 'hidden'
          } rounded-2xl border border-[#1E293B] bg-[#131A2A] p-4 lg:sticky lg:top-[95px] lg:block lg:max-h-[calc(100vh-120px)] lg:overflow-y-auto`}
        >
          <div className="mb-3 flex items-center justify-between border-b border-[#1E293B] pb-3">
            <span className="text-[11px] font-bold tracking-[0.08em] text-[#38BDF8] uppercase">
              {activeCollection.name} Topics
            </span>
            <span className="text-[11px] text-[#94A3B8]">
              {filteredEntries.length} shown
            </span>
          </div>

          {groupedCategories.length === 0 ? (
            <p className="rounded-xl border border-dashed border-[#1E293B] px-3 py-5 text-center text-[12.5px] text-[#94A3B8]">
              No matching topics.
            </p>
          ) : (
            <div className="space-y-2.5">
              {groupedCategories.map(([category, items]) => {
                const catKey = `${activeLangId}:${category}`
                const isCollapsed = combinedQuery
                  ? false
                  : Boolean(collapsedCategories[catKey])

                return (
                  <div
                    key={category}
                    className="rounded-xl border border-[#1B253B] bg-[#0E1422]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleCategory(category)}
                      aria-expanded={!isCollapsed}
                      className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-[12px] font-bold text-[#E2E8F0] transition hover:text-white"
                    >
                      <span className="truncate">{category}</span>
                      <ChevronDownIcon
                        className={`h-3.5 w-3.5 shrink-0 text-[#94A3B8] transition-transform ${
                          isCollapsed ? '-rotate-90' : ''
                        }`}
                      />
                    </button>

                    {!isCollapsed && (
                      <ul className="space-y-1 border-t border-[#1B253B] p-1.5">
                        {items.map((entry) => {
                          const isCurrent = activeEntry?.id === entry.id
                          return (
                            <li key={entry.id}>
                              <button
                                type="button"
                                onClick={() => handleSelectEntry(entry.id)}
                                className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[12.5px] font-medium transition ${
                                  isCurrent
                                    ? 'border border-[#22C55E]/40 bg-[#1B253B] text-white shadow-[0_0_12px_rgba(34,197,94,0.18)]'
                                    : 'border border-transparent text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F1F5F9]'
                                }`}
                              >
                                <span className="truncate">{entry.title}</span>
                                {isCurrent && (
                                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]" />
                                )}
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </aside>

        {/* Main Reading Pane */}
        <article
          id="library-reading-pane"
          className="min-w-0 rounded-2xl border border-[#1E293B] bg-[#131A2A] p-6 sm:p-8"
        >
          {!activeEntry ? (
            <div className="rounded-2xl border border-dashed border-[#1E293B] p-10 text-center">
              <p className="text-[16px] font-semibold text-white">
                No reference entries match &ldquo;
                {localQuery || globalSearchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setLocalQuery('')}
                className="mt-3 text-[13px] font-semibold text-[#22C55E] hover:text-[#38BDF8]"
              >
                Clear search filter
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* 1. Title & Category Badge */}
              <div className="border-b border-[#1E293B] pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-lg px-2.5 py-1 font-mono text-[11.5px] font-bold"
                      style={{
                        backgroundColor: `${activeCollection.accentColor}22`,
                        border: `1px solid ${activeCollection.accentColor}55`,
                        color: activeCollection.accentColor,
                      }}
                    >
                      {activeEntry.badge}
                    </span>
                    <span className="rounded-lg border border-[#1E293B] bg-[#131A2A] px-2.5 py-1 text-[11.5px] font-semibold text-[#94A3B8]">
                      {activeEntry.category}
                    </span>
                  </div>

                  <span className="text-[12px] text-[#94A3B8]">
                    Entry {activeIndex + 1} of {filteredEntries.length}
                  </span>
                </div>

                <h3 className="mt-3.5 text-[26px] font-bold tracking-[-0.02em] text-white sm:text-[30px]">
                  {activeEntry.title}
                </h3>

                {/* 2. One-Line Summary */}
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#CBD5E1]">
                  {activeEntry.summary}
                </p>
              </div>

              {/* 2b. Syntax Box */}
              <div>
                <div className="mb-2 flex items-center gap-2 text-[11.5px] font-bold tracking-[0.08em] text-[#38BDF8] uppercase">
                  <CodeIcon className="h-3.5 w-3.5" />
                  <span>Syntax</span>
                </div>
                <pre className="overflow-x-auto rounded-xl border border-[#1E293B] bg-[#161324] px-4 py-3.5 font-mono text-[13px] leading-relaxed text-[#F8FAFC]">
                  <code>{activeEntry.syntax}</code>
                </pre>
              </div>

              {/* 3. Parameter / Property Breakdown Table */}
              <div>
                <div className="mb-2.5 flex items-center gap-2 text-[11.5px] font-bold tracking-[0.08em] text-[#38BDF8] uppercase">
                  <BookOpenIcon className="h-3.5 w-3.5" />
                  <span>Parameter / Property Breakdown</span>
                </div>

                <div className="overflow-x-auto rounded-xl border border-[#1E293B] bg-[#0E1422]">
                  <table className="w-full min-w-[480px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-[#1B253B] bg-[#0E1422]">
                        <th className="px-4 py-2.5 font-bold text-[#94A3B8]">
                          Parameter / Part
                        </th>
                        <th className="px-4 py-2.5 font-bold text-[#94A3B8]">
                          Type / Role
                        </th>
                        <th className="px-4 py-2.5 font-bold text-[#94A3B8]">
                          Description
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1B253B]">
                      {activeEntry.parameters.map((param) => (
                        <tr key={param.name}>
                          <td className="px-4 py-2.5 font-mono text-[12.5px] font-semibold text-[#38BDF8]">
                            {param.name}
                          </td>
                          <td className="px-4 py-2.5 text-[12px] font-semibold text-[#22C55E]">
                            {param.role}
                          </td>
                          <td className="px-4 py-2.5 text-[#E2E8F0]">
                            {param.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Optional Side-by-Side Comparison Table (e.g., struct vs union, const pointers) */}
              {activeEntry.comparisonTable && (
                <div>
                  <p className="mb-2.5 text-[11.5px] font-bold tracking-[0.08em] text-[#F59E0B] uppercase">
                    Side-by-Side Comparison
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-[#1E293B] bg-[#0E1422]">
                    <table className="w-full min-w-[500px] border-collapse text-left text-[12.5px]">
                      <thead>
                        <tr className="border-b border-[#1B253B] bg-[#0E1422]">
                          <th className="px-4 py-2.5 font-bold text-[#94A3B8]">
                            {activeEntry.comparisonTable.headers[0]}
                          </th>
                          <th className="px-4 py-2.5 font-bold text-[#22C55E]">
                            {activeEntry.comparisonTable.headers[1]}
                          </th>
                          <th className="px-4 py-2.5 font-bold text-[#F59E0B]">
                            {activeEntry.comparisonTable.headers[2]}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1B253B]">
                        {activeEntry.comparisonTable.rows.map((row) => (
                          <tr key={row[0]}>
                            <td className="px-4 py-2.5 font-semibold text-white">
                              {row[0]}
                            </td>
                            <td className="px-4 py-2.5 text-[#E2E8F0]">
                              {row[1]}
                            </td>
                            <td className="px-4 py-2.5 text-[#E2E8F0]">
                              {row[2]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 4. Runnable Sample Code + Copy Button + Separate Output Box */}
              <div className="space-y-3">
                <div className="overflow-hidden rounded-xl border border-[#1E293B] bg-[#0E1422]">
                  <div className="flex items-center justify-between border-b border-[#1B253B] bg-[#0E1422] px-4 py-2.5">
                    <span className="font-mono text-[11.5px] font-semibold text-[#94A3B8]">
                      Runnable {activeCollection.name} Example
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(activeEntry)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-[11.5px] font-semibold transition ${
                        copiedId === activeEntry.id
                          ? 'border-[#22C55E]/50 bg-[#0D261C] text-[#22C55E]'
                          : 'border-[#1E293B] bg-[#131A2A] text-[#E2E8F0] hover:border-[#22C55E] hover:text-white'
                      }`}
                    >
                      {copiedId === activeEntry.id ? (
                        <>
                          <CheckIcon className="h-3.5 w-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <span>Copy Code</span>
                      )}
                    </button>
                  </div>

                  <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-[#38BDF8]">
                    <code>{activeEntry.sampleCode}</code>
                  </pre>
                </div>

                {/* Separate Expected Output Box */}
                <div className="rounded-xl border border-[#166534] bg-[#0D261C] px-4 py-3.5">
                  <p className="text-[10.5px] font-bold tracking-[0.08em] text-[#22C55E] uppercase">
                    Expected Output
                  </p>
                  <pre className="mt-1.5 overflow-x-auto whitespace-pre-wrap font-mono text-[12.5px] leading-relaxed text-[#DCFCE7]">
                    {activeEntry.expectedOutput}
                  </pre>
                </div>
              </div>

              {/* 5. Quick Note / Common Mistake Tip */}
              <div className="flex items-start gap-3 rounded-xl border border-[#78350F] bg-[#231A0B] p-4">
                <AlertTriangleIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#F59E0B]" />
                <p className="text-[13px] leading-relaxed text-[#FDE68A]">
                  <strong className="font-semibold text-[#F59E0B]">
                    Quick Note / Common Mistake:{' '}
                  </strong>
                  {activeEntry.tip}
                </p>
              </div>

              {/* 6. Prev / Next Sequential Navigation Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E293B] pt-5">
                {prevEntry ? (
                  <button
                    type="button"
                    onClick={() => handleSelectEntry(prevEntry.id)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#1E293B] bg-[#131A2A] px-4 py-2.5 text-[13px] font-semibold text-[#E2E8F0] transition hover:border-[#22C55E]/60 hover:text-white"
                  >
                    <span aria-hidden="true">←</span>
                    <span>Previous: {prevEntry.title}</span>
                  </button>
                ) : (
                  <span className="text-[12px] text-[#64748B]">
                    Start of {activeCollection.name} reference
                  </span>
                )}

                {nextEntry ? (
                  <button
                    type="button"
                    onClick={() => handleSelectEntry(nextEntry.id)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#22C55E] px-4 py-2.5 text-[13px] font-bold text-[#052E16] shadow-[0_0_20px_rgba(34,197,94,0.25)] transition hover:bg-[#16A34A]"
                  >
                    <span>Next: {nextEntry.title}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <span className="text-[12px] font-semibold text-[#22C55E]">
                    End of {activeCollection.name} reference ✓
                  </span>
                )}
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  )
}

export default Library
