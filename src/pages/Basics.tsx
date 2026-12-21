import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  ChevronDownIcon,
  CloseIcon,
  CodeIcon,
  PlayIcon,
  SearchIcon,
  StarIcon,
} from '../components/Icons.jsx'
import {
  BasicsFilterTabId,
  CoreConceptCardData,
  DeepDiveSubCard,
  IntermediateConceptCardData,
  LANGUAGE_BASICS,
  LanguageBasicsGuide,
  MemoryVisualBox,
  RecallFlashcard,
  SupportedBasicsLanguageId,
} from '../data/languageBasics.ts'

interface BasicsProps {
  initialLanguageId?: SupportedBasicsLanguageId
  onOpenCoursePath?: (courseId: string) => void
}

function conceptMatchesQuery(card: CoreConceptCardData, q: string): boolean {
  if (!q) return true
  return (
    card.category.toLowerCase().includes(q) ||
    card.explanation.toLowerCase().includes(q) ||
    card.codeSnippet.toLowerCase().includes(q) ||
    card.commonMistake.toLowerCase().includes(q) ||
    card.keywords.some((kw) => kw.toLowerCase().includes(q))
  )
}

function subCardMatchesQuery(sub: DeepDiveSubCard, q: string): boolean {
  if (!q) return true
  return (
    sub.title.toLowerCase().includes(q) ||
    sub.badge.toLowerCase().includes(q) ||
    sub.explanation.toLowerCase().includes(q) ||
    sub.codeSnippet.toLowerCase().includes(q) ||
    sub.commonMistake.toLowerCase().includes(q) ||
    sub.keywords.some((kw) => kw.toLowerCase().includes(q))
  )
}

function intermediateMatchesQuery(
  card: IntermediateConceptCardData,
  q: string,
): boolean {
  if (!q) return true
  const directHit =
    card.title.toLowerCase().includes(q) ||
    card.badge.toLowerCase().includes(q) ||
    card.explanation.toLowerCase().includes(q) ||
    card.codeSnippet.toLowerCase().includes(q) ||
    card.commonMistake.toLowerCase().includes(q) ||
    card.keywords.some((kw) => kw.toLowerCase().includes(q))
  if (directHit) return true
  return (card.subCards || []).some((sub) => subCardMatchesQuery(sub, q))
}

function guideMatchesQuery(guide: LanguageBasicsGuide, q: string): boolean {
  if (!q) return true
  const lineHit = guide.anatomyLines.some(
    (line) =>
      line.code.toLowerCase().includes(q) ||
      line.summaryTitle.toLowerCase().includes(q) ||
      line.whatItDoes.toLowerCase().includes(q) ||
      (line.tokens || []).some((t) => t.token.toLowerCase().includes(q)),
  )
  if (lineHit) return true
  if (guide.concepts.some((c) => conceptMatchesQuery(c, q))) return true
  return guide.intermediateConcepts.some((ic) =>
    intermediateMatchesQuery(ic, q),
  )
}

function MemoryVisualDiagram({
  visual,
  accentColor,
}: {
  visual: MemoryVisualBox
  accentColor: string
}) {
  return (
    <div className="mt-4 rounded-xl border border-[#28243E] bg-[#100F1A] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-bold tracking-[0.07em] text-[#A896F8] uppercase">
          Visual Memory &amp; Layout · {visual.title}
        </span>
      </div>

      {visual.kind === 'contiguous-cells' && visual.cells && (
        <div className="mt-3 flex flex-wrap items-stretch gap-1.5">
          {visual.cells.map((cell, idx) => {
            let boxStyle = 'border-[#2E3244] bg-[#161824] text-white'
            if (cell.highlight === 'emerald') {
              boxStyle = 'border-[#57D8A9]/60 bg-[#0F2724] text-[#57D8A9]'
            } else if (cell.highlight === 'amber') {
              boxStyle = 'border-[#F5C542]/60 bg-[#231D10] text-[#F5C542]'
            } else if (cell.highlight === 'rose') {
              boxStyle =
                'border-rose-500/50 border-dashed bg-rose-500/10 text-rose-300'
            } else if (cell.highlight === 'accent') {
              boxStyle = 'border-[#8E51FF]/45 bg-[#19152D] text-[#EDE9FE]'
            }

            return (
              <div
                key={`${cell.label}-${idx}`}
                className={`flex min-w-[82px] flex-1 flex-col items-center justify-between rounded-xl border px-2.5 py-2 text-center ${boxStyle}`}
              >
                <span className="font-mono text-[10.5px] opacity-80">
                  {cell.label}
                </span>
                <span className="my-1 font-mono text-[13.5px] font-extrabold">
                  {cell.value}
                </span>
                {cell.address && (
                  <span className="font-mono text-[10px] text-[#7E8290]">
                    {cell.address}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      )}

      {visual.kind === 'pointer-chain' && visual.chain && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {visual.chain.map((node, idx) => {
            let nodeStyle = 'border-[#8E51FF]/55 bg-[#1A1530] text-[#EDE9FE]'
            if (node.tone === 'emerald') {
              nodeStyle = 'border-[#57D8A9]/60 bg-[#0F2623] text-[#57D8A9]'
            } else if (node.tone === 'amber') {
              nodeStyle = 'border-[#F5C542]/60 bg-[#241E11] text-[#F5C542]'
            } else if (node.tone === 'cyan') {
              nodeStyle = 'border-[#35B6C9]/55 bg-[#0F232B] text-[#67D5E5]'
            } else if (node.tone === 'rose') {
              nodeStyle = 'border-rose-500/55 bg-rose-500/10 text-rose-300'
            }

            return (
              <div key={`${node.name}-${idx}`} className="flex items-center gap-2">
                <div
                  className={`rounded-xl border px-3.5 py-2.5 ${nodeStyle}`}
                >
                  <div className="flex items-center justify-between gap-2 text-[10.5px] opacity-80">
                    <span className="font-mono font-bold">{node.name}</span>
                    {node.address && (
                      <span className="font-mono text-[#8E92A0]">
                        {node.address}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-[13px] font-extrabold">
                    {node.holds}
                  </p>
                </div>

                {idx < (visual.chain?.length || 0) - 1 && (
                  <div className="flex flex-col items-center px-1 text-[#A473FF]">
                    {node.arrowLabel && (
                      <span className="mb-0.5 font-mono text-[10px] text-[#9A9EB0]">
                        {node.arrowLabel}
                      </span>
                    )}
                    <ArrowRightIcon className="h-4 w-4" />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {visual.kind === 'split-blocks' &&
        visual.leftBlock &&
        visual.rightBlock && (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {[visual.leftBlock, visual.rightBlock].map((block) => {
              const borderTone =
                block.tone === 'emerald'
                  ? 'border-[#1F4A40] bg-[#0E1E1C]'
                  : block.tone === 'amber'
                    ? 'border-[#4D3B18] bg-[#1D180E]'
                    : block.tone === 'cyan'
                      ? 'border-[#1E4C58] bg-[#0E1E24]'
                      : 'border-[#382B5C] bg-[#171327]'

              const badgeTone =
                block.tone === 'emerald'
                  ? 'text-[#57D8A9]'
                  : block.tone === 'amber'
                    ? 'text-[#F5C542]'
                    : block.tone === 'cyan'
                      ? 'text-[#57D8E5]'
                      : 'text-[#C4B5FD]'

              return (
                <div
                  key={block.heading}
                  className={`rounded-xl border p-3.5 ${borderTone}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[12px] font-bold text-white">
                      {block.heading}
                    </span>
                    <span className={`text-[10.5px] font-bold ${badgeTone}`}>
                      {block.badge}
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {block.slots.map((slot) => (
                      <span
                        key={slot}
                        className="rounded-lg border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[11px] text-[#E2E4EC]"
                      >
                        {slot}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-[11.5px] text-[#9A9EB0]">
                    {block.footnote}
                  </p>
                </div>
              )
            })}
          </div>
        )}

      <p
        className="mt-2.5 text-[12px] leading-relaxed"
        style={{ color: '#9A9EB0' }}
      >
        <span className="font-semibold" style={{ color: accentColor }}>
          Memory Insight:{' '}
        </span>
        {visual.caption}
      </p>
    </div>
  )
}

function FlashcardQuizGrid({
  cards,
  selectedAnswers,
  revealedCards,
  onSelectAnswer,
  onRevealCard,
  columnsClass = 'lg:grid-cols-3',
}: {
  cards: RecallFlashcard[]
  selectedAnswers: Record<string, number>
  revealedCards: Record<string, boolean>
  onSelectAnswer: (cardId: string, optionIdx: number) => void
  onRevealCard: (cardId: string) => void
  columnsClass?: string
}) {
  return (
    <div className={`mt-5 grid gap-4 ${columnsClass}`}>
      {cards.map((card, qIdx) => {
        const pickedIdx = selectedAnswers[card.id]
        const hasAnswered = pickedIdx !== undefined
        const isCorrect = pickedIdx === card.correctIndex
        const isRevealed = Boolean(revealedCards[card.id]) || isCorrect

        return (
          <div
            key={card.id}
            className="flex flex-col justify-between rounded-2xl border border-[#23242C] bg-[#15161C] p-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-[0.07em] text-[#9F7EF6] uppercase">
                  Question {qIdx + 1} of {cards.length}
                </span>
                {isCorrect && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#57D8A9]/15 px-2 py-0.5 text-[10.5px] font-bold text-[#57D8A9]">
                    <CheckIcon className="h-3 w-3" />
                    <span>Got it!</span>
                  </span>
                )}
              </div>

              <h4 className="mt-2.5 text-[14.5px] leading-snug font-bold text-white">
                {card.question}
              </h4>

              {card.codeHint && (
                <pre className="mt-2.5 overflow-x-auto rounded-lg border border-[#252734] bg-[#0C0D12] px-3 py-2 font-mono text-[11.5px] text-[#C4B5FD]">
                  <code>{card.codeHint}</code>
                </pre>
              )}

              <div className="mt-3.5 space-y-2">
                {card.options.map((opt, optIdx) => {
                  const thisPicked = pickedIdx === optIdx
                  const thisIsRight = optIdx === card.correctIndex

                  let style =
                    'border-[#262834] bg-[#101117] text-[#D4D6E2] hover:border-[#8E51FF]/60'
                  if (thisPicked && thisIsRight) {
                    style = 'border-[#57D8A9] bg-[#0F2724] text-[#57D8A9]'
                  } else if (thisPicked && !thisIsRight) {
                    style =
                      'border-rose-500/60 bg-rose-500/10 text-rose-200'
                  } else if (isRevealed && thisIsRight) {
                    style =
                      'border-[#57D8A9]/50 bg-[#0F2724]/60 text-[#57D8A9]'
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => onSelectAnswer(card.id, optIdx)}
                      className={`w-full rounded-xl border px-3 py-2.5 text-left text-[12.5px] font-medium transition ${style}`}
                    >
                      {opt}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-4 pt-2">
              {isRevealed ? (
                <div className="rounded-xl border border-[#173B3A] bg-[#0F2525] p-3 text-[12px] leading-relaxed text-[#A7F3D0]">
                  {card.answerSummary}
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  {hasAnswered && !isCorrect ? (
                    <span className="text-[11.5px] text-rose-300">
                      Not quite — try another or tap reveal!
                    </span>
                  ) : (
                    <span className="text-[11.5px] text-[#6F7382]">
                      Tap an option above
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onRevealCard(card.id)}
                    className="shrink-0 text-[12px] font-semibold text-[#A473FF] transition hover:text-[#C4B5FD]"
                  >
                    Tap to Reveal →
                  </button>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function Basics({ initialLanguageId = 'c', onOpenCoursePath }: BasicsProps) {
  const [activeLangId, setActiveLangId] =
    useState<SupportedBasicsLanguageId>(initialLanguageId)
  const [activeFilterTab, setActiveFilterTab] =
    useState<BasicsFilterTabId>('all')
  const [localQuery, setLocalQuery] = useState('')
  const [activePointerSubFilter, setActivePointerSubFilter] =
    useState<string>('all')

  // Anatomy inspector state: supports hover preview + click-to-pin so users can move cursor to token pills
  const [activeLineIdx, setActiveLineIdx] = useState(0)
  const [pinnedLineIdx, setPinnedLineIdx] = useState<number | null>(null)
  const [selectedTokenIdx, setSelectedTokenIdx] = useState<number | null>(null)
  const [showProgramOutput, setShowProgramOutput] = useState(false)

  // Collapsible concept cards & inline runnable snippet output toggles
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({})
  const [ranSnippetIds, setRanSnippetIds] = useState<Record<string, boolean>>({})

  // Quiz / flashcard state (shared keyed by question id)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    {},
  )
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({})

  useEffect(() => {
    setActiveLangId(initialLanguageId)
  }, [initialLanguageId])

  const activeGuide = useMemo(
    () =>
      LANGUAGE_BASICS.find((lang) => lang.id === activeLangId) ||
      LANGUAGE_BASICS[0],
    [activeLangId],
  )

  // Reset inspector and sub-filters cleanly when switching languages
  useEffect(() => {
    setActiveLineIdx(0)
    setPinnedLineIdx(null)
    setSelectedTokenIdx(null)
    setShowProgramOutput(false)
    setActiveFilterTab('all')
    setActivePointerSubFilter('all')
  }, [activeLangId])

  const cleanQuery = localQuery.trim().toLowerCase()

  // When searching, search across all sections regardless of narrow pill filter
  const effectiveTab: BasicsFilterTabId = cleanQuery ? 'all' : activeFilterTab
  const showSyntaxSection = effectiveTab === 'all' || effectiveTab === 'syntax'
  const showIntermediateSection = effectiveTab !== 'syntax'

  const matchingConcepts = useMemo(
    () =>
      activeGuide.concepts.filter((card) =>
        conceptMatchesQuery(card, cleanQuery),
      ),
    [activeGuide, cleanQuery],
  )

  const matchingIntermediateConcepts = useMemo(
    () =>
      activeGuide.intermediateConcepts.filter((card) => {
        if (
          effectiveTab !== 'all' &&
          card.filterGroup !== effectiveTab
        ) {
          return false
        }
        return intermediateMatchesQuery(card, cleanQuery)
      }),
    [activeGuide, effectiveTab, cleanQuery],
  )

  const matchingLineNumbers = useMemo(() => {
    if (!cleanQuery) return new Set<number>()
    const hits = new Set<number>()
    activeGuide.anatomyLines.forEach((line, idx) => {
      const hit =
        line.code.toLowerCase().includes(cleanQuery) ||
        line.summaryTitle.toLowerCase().includes(cleanQuery) ||
        line.whatItDoes.toLowerCase().includes(cleanQuery) ||
        (line.tokens || []).some((t) =>
          t.token.toLowerCase().includes(cleanQuery),
        )
      if (hit) hits.add(idx)
    })
    return hits
  }, [activeGuide, cleanQuery])

  // Auto-focus first matching anatomy line when typing in Quick Search
  useEffect(() => {
    if (!cleanQuery) return
    const firstMatchIdx = activeGuide.anatomyLines.findIndex(
      (line) =>
        line.code.toLowerCase().includes(cleanQuery) ||
        (line.tokens || []).some((t) =>
          t.token.toLowerCase().includes(cleanQuery),
        ),
    )
    if (firstMatchIdx >= 0) {
      setActiveLineIdx(firstMatchIdx)
      setPinnedLineIdx(null)
      setSelectedTokenIdx(null)
    }
  }, [cleanQuery, activeGuide])

  // Cross-language hint if keyword exists in another language (e.g., searching "dangling" while viewing Python)
  const alternateLanguageMatches = useMemo(() => {
    if (!cleanQuery) return []
    return LANGUAGE_BASICS.filter(
      (g) => g.id !== activeGuide.id && guideMatchesQuery(g, cleanQuery),
    )
  }, [cleanQuery, activeGuide.id])

  const displayedLineIdx =
    pinnedLineIdx !== null ? pinnedLineIdx : activeLineIdx
  const activeLine =
    activeGuide.anatomyLines[displayedLineIdx] || activeGuide.anatomyLines[0]
  const activeToken =
    selectedTokenIdx !== null && activeLine?.tokens?.[selectedTokenIdx]
      ? activeLine.tokens[selectedTokenIdx]
      : null

  const toggleCollapse = (id: string) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const setAllSyntaxCollapsed = (collapsed: boolean) => {
    const next: Record<string, boolean> = {}
    activeGuide.concepts.forEach((c) => {
      next[c.id] = collapsed
    })
    setCollapsedIds((prev) => ({ ...prev, ...next }))
  }

  const toggleRunSnippet = (id: string) => {
    setRanSnippetIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const jumpToElement = (domId: string, cardId?: string) => {
    if (cardId) {
      setCollapsedIds((prev) => ({ ...prev, [cardId]: false }))
    }
    const el = document.getElementById(domId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const handleSelectAnswer = (cardId: string, optIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [cardId]: optIdx }))
  }

  const handleRevealCard = (cardId: string) => {
    setRevealedCards((prev) => ({ ...prev, [cardId]: true }))
  }

  const resetQuestions = (questions: RecallFlashcard[]) => {
    setSelectedAnswers((prev) => {
      const copy = { ...prev }
      questions.forEach((fc) => {
        delete copy[fc.id]
      })
      return copy
    })
    setRevealedCards((prev) => {
      const copy = { ...prev }
      questions.forEach((fc) => {
        delete copy[fc.id]
      })
      return copy
    })
  }

  const correctRecallCount = activeGuide.flashcards.filter(
    (fc) => selectedAnswers[fc.id] === fc.correctIndex,
  ).length

  const advancedCheck = activeGuide.advancedQuickCheck
  const correctAdvancedCount = advancedCheck
    ? advancedCheck.questions.filter(
        (q) => selectedAnswers[q.id] === q.correctIndex,
      ).length
    : 0

  const noMatchesInCurrentLanguage =
    cleanQuery.length > 0 &&
    matchingConcepts.length === 0 &&
    matchingIntermediateConcepts.length === 0 &&
    matchingLineNumbers.size === 0

  return (
    <div className="space-y-6">
      {/* Header Card: Language Switcher Tabs + Topic Filter Pills + Quick Search */}
      <section className="rounded-2xl border border-[#24252A] bg-[#111218] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1D1E25] pb-5">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.09em] text-[#9F7EF6] uppercase">
              <BookOpenIcon className="h-3.5 w-3.5" />
              <span>Interactive Syntax &amp; Memory Guide</span>
            </div>
            <h2 className="mt-1.5 text-[22px] font-bold tracking-[-0.015em] text-white sm:text-[24px]">
              Coding Basics &amp; Core Data Structures
            </h2>
            <p className="mt-1 text-[13px] text-[#7E8290]">
              {activeGuide.tagline}
            </p>
          </div>

          {onOpenCoursePath && (
            <button
              type="button"
              onClick={() => onOpenCoursePath(activeGuide.courseId)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#322B4A] bg-[#1B172B] px-4 py-2 text-[12.5px] font-semibold text-[#DDD6FE] transition hover:border-[#8E51FF]/60 hover:bg-[#241D3B] hover:text-white"
            >
              <span>Go to {activeGuide.name} Skill Path</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Language Tabs + Quick Keyword Filter */}
        <div className="mt-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          {/* Language Tabs: C, C++, Python, JavaScript */}
          <div className="flex flex-wrap items-center gap-2.5">
            {LANGUAGE_BASICS.map((lang) => {
              const isSelected = lang.id === activeGuide.id
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => setActiveLangId(lang.id)}
                  className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-[13px] font-semibold transition ${
                    isSelected
                      ? 'border-[#8E51FF] bg-[#1F1837] text-white shadow-[0_0_20px_rgba(142,81,255,0.25)]'
                      : 'border-[#252732] bg-[#161820] text-[#8E92A0] hover:border-[#393C4D] hover:text-white'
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
                </button>
              )
            })}
          </div>

          {/* Quick Search & Filter inside Basics */}
          <div className="w-full lg:max-w-[380px]">
            <label className="flex h-[40px] w-full items-center gap-2.5 rounded-xl border border-[#252732] bg-[#15171D] px-3.5 text-[#6F7382] focus-within:border-[#8E51FF]">
              <SearchIcon className="h-4 w-4 shrink-0" />
              <input
                type="text"
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                placeholder={`Filter ${activeGuide.name} topics (e.g., ${activeGuide.quickSearchSuggestions
                  .slice(0, 4)
                  .join(', ')})...`}
                aria-label="Filter syntax, pointers, structs, and memory cards"
                className="w-full bg-transparent text-[13px] text-white placeholder-[#6B7080] outline-none"
              />
              {localQuery && (
                <button
                  type="button"
                  onClick={() => setLocalQuery('')}
                  aria-label="Clear basics search"
                  className="text-[#7E8290] transition hover:text-white"
                >
                  <CloseIcon className="h-3.5 w-3.5" />
                </button>
              )}
            </label>
          </div>
        </div>

        {/* Category Filter Pills (All, Syntax, Arrays & Strings, Pointers, Structs & Unions) */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#1C1E26] pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-semibold tracking-[0.06em] text-[#666A78] uppercase">
              Section Filter:
            </span>
            {activeGuide.filterTabs.map((tab) => {
              const isTabActive = effectiveTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveFilterTab(tab.id)
                    if (localQuery) setLocalQuery('')
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition ${
                    isTabActive
                      ? 'bg-[#8E51FF] text-white shadow-[0_0_16px_rgba(142,81,255,0.28)]'
                      : 'border border-[#262832] bg-[#171920] text-[#8E92A0] hover:border-[#3A3D4C] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Quick keyword lookup chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-semibold tracking-[0.06em] text-[#666A78] uppercase">
              Try:
            </span>
            {activeGuide.quickSearchSuggestions.map((kw) => {
              const active = localQuery.trim().toLowerCase() === kw.toLowerCase()
              return (
                <button
                  key={kw}
                  type="button"
                  onClick={() => setLocalQuery(active ? '' : kw)}
                  className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                    active
                      ? 'border-[#8E51FF] bg-[#8E51FF]/20 text-[#EDE9FE]'
                      : 'border-[#252733] bg-[#15171F] text-[#9A9EB0] hover:border-[#3A3D4C] hover:text-white'
                  }`}
                >
                  {kw}
                </button>
              )
            })}
          </div>
        </div>

        {/* Instant Jump Chips when typing in Search */}
        {cleanQuery &&
          (matchingIntermediateConcepts.length > 0 ||
            matchingConcepts.length > 0) && (
            <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#1C1E26] pt-3.5">
              <span className="text-[11px] font-semibold text-[#57D8E5] uppercase">
                Jump to match:
              </span>
              {matchingIntermediateConcepts.map((ic) => (
                <button
                  key={`jump-ic-${ic.id}`}
                  type="button"
                  onClick={() => jumpToElement(`inter-${ic.id}`, ic.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#322B4A] bg-[#1B172B] px-2.5 py-1 text-[11.5px] font-semibold text-[#DDD6FE] transition hover:border-[#8E51FF] hover:text-white"
                >
                  <span>{ic.title}</span>
                  <ArrowRightIcon className="h-3 w-3" />
                </button>
              ))}
              {matchingConcepts.map((card) => (
                <button
                  key={`jump-c-${card.id}`}
                  type="button"
                  onClick={() => jumpToElement(`concept-${card.id}`, card.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#1E535D] bg-[#0F252E] px-2.5 py-1 text-[11.5px] font-semibold text-[#57D8E5] transition hover:bg-[#14333F]"
                >
                  <span>{card.category}</span>
                  <ArrowRightIcon className="h-3 w-3" />
                </button>
              ))}
            </div>
          )}

        {/* Cross-language discovery banner when searching e.g. "dangling" while on Python */}
        {noMatchesInCurrentLanguage && alternateLanguageMatches.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#322B4A] bg-[#181428] px-4 py-3 text-[12.5px]">
            <span className="text-[#C4B5FD]">
              No matches for{' '}
              <strong className="text-white">&ldquo;{localQuery}&rdquo;</strong>{' '}
              in {activeGuide.name}, but found matches in:
            </span>
            <div className="flex flex-wrap gap-2">
              {alternateLanguageMatches.map((alt) => (
                <button
                  key={alt.id}
                  type="button"
                  onClick={() => setActiveLangId(alt.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#8E51FF] px-3 py-1.5 text-[12px] font-semibold text-white transition hover:bg-[#7C4DFF]"
                >
                  <span>Switch to {alt.name}</span>
                  <ArrowRightIcon className="h-3 w-3" />
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 1. Interactive "Anatomy of a First Program" (Starter Code Breakdown) */}
      {showSyntaxSection && (!cleanQuery || matchingLineNumbers.size > 0) && (
        <section className="rounded-2xl border border-[#24252A] bg-[#111218] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D1E25] pb-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.09em] text-[#35B6C9] uppercase">
                1 · Starter Code Breakdown
              </p>
              <h3 className="mt-1 text-[20px] font-bold tracking-[-0.015em] text-white">
                Anatomy of a First {activeGuide.name} Program
              </h3>
              <p className="mt-0.5 text-[12.5px] text-[#7E8290]">
                Hover or click any line of this &ldquo;Hello World + User Input&rdquo; program to see what every symbol means.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowProgramOutput((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-[12px] font-semibold transition ${
                showProgramOutput
                  ? 'border-[#173B3A] bg-[#0F2525] text-[#57D8A9]'
                  : 'border-[#292B36] bg-[#171920] text-[#D4D6E2] hover:border-[#8E51FF]/50 hover:text-white'
              }`}
            >
              <PlayIcon className="h-3.5 w-3.5" />
              <span>
                {showProgramOutput ? 'Hide Sample Run' : 'Run Starter Program'}
              </span>
            </button>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[1.15fr_1fr] lg:items-stretch">
            {/* Left Interactive Starter Code Editor */}
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#232532] bg-[#0B0C11]">
              <div>
                <div className="flex items-center justify-between border-b border-[#1A1C26] bg-[#101219] px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                    <span className="ml-2 font-mono text-[12px] font-semibold text-[#9A9EB0]">
                      {activeGuide.fileName}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#666A78]">
                    {pinnedLineIdx !== null
                      ? 'Line pinned (click again to unpin)'
                      : 'Click a line to pin'}
                  </span>
                </div>

                <div className="divide-y divide-white/[0.03] p-2.5">
                  {activeGuide.anatomyLines.map((line, idx) => {
                    const isSelected = idx === displayedLineIdx
                    const isPinned = idx === pinnedLineIdx
                    const isQueryMatch = matchingLineNumbers.has(idx)

                    return (
                      <button
                        key={`${activeGuide.id}-line-${line.lineNumber}`}
                        type="button"
                        onMouseEnter={() => {
                          if (pinnedLineIdx === null) {
                            setActiveLineIdx(idx)
                            setSelectedTokenIdx(null)
                          }
                        }}
                        onClick={() => {
                          if (pinnedLineIdx === idx) {
                            setPinnedLineIdx(null)
                          } else {
                            setPinnedLineIdx(idx)
                            setActiveLineIdx(idx)
                            setSelectedTokenIdx(null)
                          }
                        }}
                        className={`flex w-full items-start gap-3.5 rounded-xl px-3 py-2.5 text-left font-mono text-[12.5px] transition sm:text-[13px] ${
                          isSelected
                            ? 'border border-[#8E51FF]/60 bg-[#1B1530] text-white shadow-[0_0_18px_rgba(142,81,255,0.16)]'
                            : isQueryMatch
                              ? 'border border-[#35B6C9]/45 bg-[#102028] text-[#E2F8FB]'
                              : 'border border-transparent text-[#C7CBD8] hover:bg-white/[0.04] hover:text-white'
                        }`}
                      >
                        <span className="w-5 shrink-0 select-none text-right text-[11.5px] text-[#5B5F70]">
                          {line.lineNumber}
                        </span>
                        <span className="min-w-0 flex-1 whitespace-pre-wrap break-words">
                          {line.code}
                        </span>
                        {isPinned && (
                          <span className="shrink-0 rounded-md bg-[#8E51FF]/30 px-1.5 py-0.5 font-sans text-[10px] font-bold text-[#DDD6FE]">
                            Pinned
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {showProgramOutput && (
                <div className="border-t border-[#1D202C] bg-[#0F1318] px-4 py-3">
                  <p className="text-[10.5px] font-bold tracking-[0.08em] text-[#57D8A9] uppercase">
                    Sample Terminal Run
                  </p>
                  <pre className="mt-1.5 whitespace-pre-wrap font-mono text-[12px] leading-relaxed text-[#D1FAE5]">
                    {activeGuide.starterProgramOutput}
                  </pre>
                </div>
              )}
            </div>

            {/* Right Plain-English Explanation Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#2B2544] bg-[#151321] p-5 sm:p-6">
              {activeLine && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8E51FF]/35 bg-[#8E51FF]/15 px-3 py-1 text-[11px] font-bold text-[#DDD6FE] uppercase">
                      <CodeIcon className="h-3.5 w-3.5" />
                      <span>Line {activeLine.lineNumber} Explained</span>
                    </span>

                    <span
                      className="rounded-lg px-2.5 py-1 text-[11px] font-bold"
                      style={{
                        backgroundColor: `${activeGuide.accentColor}20`,
                        color: activeGuide.accentColor,
                      }}
                    >
                      {activeGuide.name}
                    </span>
                  </div>

                  <h4 className="mt-3.5 text-[19px] font-bold text-white">
                    {activeToken ? activeToken.token : activeLine.summaryTitle}
                  </h4>

                  <pre className="mt-3 overflow-x-auto rounded-xl border border-[#252238] bg-[#0C0B13] px-3.5 py-2.5 font-mono text-[12.5px] text-[#C4B5FD]">
                    <code>
                      {activeToken ? activeToken.token : activeLine.code.trim()}
                    </code>
                  </pre>

                  <div className="mt-4 space-y-3">
                    <div className="rounded-xl border border-[#252338] bg-[#100F1A] p-3.5">
                      <p className="text-[11px] font-bold tracking-[0.07em] text-[#57D8A9] uppercase">
                        What it does
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#E2E4EC]">
                        {activeToken
                          ? activeToken.whatItDoes
                          : activeLine.whatItDoes}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#252338] bg-[#100F1A] p-3.5">
                      <p className="text-[11px] font-bold tracking-[0.07em] text-[#FACC15] uppercase">
                        Why it is needed
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#B9BDD0]">
                        {activeToken
                          ? activeToken.whyNeeded
                          : activeLine.whyNeeded}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeLine?.tokens && activeLine.tokens.length > 0 && (
                <div className="mt-5 border-t border-[#252238] pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-[0.07em] text-[#8E92A0] uppercase">
                      Inspect Tokens on Line {activeLine.lineNumber}:
                    </span>
                    {selectedTokenIdx !== null && (
                      <button
                        type="button"
                        onClick={() => setSelectedTokenIdx(null)}
                        className="text-[11.5px] font-semibold text-[#A473FF] hover:text-white"
                      >
                        Show full line
                      </button>
                    )}
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeLine.tokens.map((tok, tIdx) => {
                      const isTokSelected = selectedTokenIdx === tIdx
                      return (
                        <button
                          key={tok.token}
                          type="button"
                          onClick={() =>
                            setSelectedTokenIdx(isTokSelected ? null : tIdx)
                          }
                          className={`rounded-xl border px-3 py-1.5 font-mono text-[12px] font-semibold transition ${
                            isTokSelected
                              ? 'border-[#57D8A9] bg-[#0F2724] text-[#57D8A9]'
                              : 'border-[#2E2946] bg-[#1B172B] text-[#DDD6FE] hover:border-[#8E51FF] hover:text-white'
                          }`}
                        >
                          {tok.token}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 2. Core Concept Cards (7 Beginner Syntax Building Blocks) */}
      {showSyntaxSection && (!cleanQuery || matchingConcepts.length > 0) && (
        <section className="rounded-2xl border border-[#24252A] bg-[#111218] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D1E25] pb-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.09em] text-[#9F7EF6] uppercase">
                2 · Core Syntax Building Blocks
              </p>
              <h3 className="mt-1 text-[20px] font-bold tracking-[-0.015em] text-white">
                Essential {activeGuide.name} Concept Cards (
                {matchingConcepts.length})
              </h3>
              <p className="mt-0.5 text-[12.5px] text-[#7E8290]">
                Plain-English summaries, runnable micro-snippets, and common pitfalls to avoid.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAllSyntaxCollapsed(false)}
                className="rounded-xl border border-[#272935] bg-[#171920] px-3 py-1.5 text-[12px] font-semibold text-[#D4D6E2] transition hover:border-[#3A3D4C] hover:text-white"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={() => setAllSyntaxCollapsed(true)}
                className="rounded-xl border border-[#272935] bg-[#171920] px-3 py-1.5 text-[12px] font-semibold text-[#8E92A0] transition hover:border-[#3A3D4C] hover:text-white"
              >
                Collapse All
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {matchingConcepts.map((card, idx) => {
              const isCollapsed = cleanQuery
                ? false
                : Boolean(collapsedIds[card.id])
              const isOutputVisible = Boolean(ranSnippetIds[card.id])

              return (
                <div
                  key={card.id}
                  id={`concept-${card.id}`}
                  className="flex flex-col rounded-2xl border border-[#23242C] bg-[#15161C] transition hover:border-[#34304A]"
                >
                  <button
                    type="button"
                    onClick={() => toggleCollapse(card.id)}
                    aria-expanded={!isCollapsed}
                    className="flex w-full items-center justify-between gap-3 p-5 text-left"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[12px] font-extrabold"
                        style={{
                          backgroundColor: `${activeGuide.accentColor}20`,
                          border: `1px solid ${activeGuide.accentColor}50`,
                          color: activeGuide.accentColor,
                        }}
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <h4 className="truncate text-[15.5px] font-bold text-white">
                          {card.category}
                        </h4>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {card.keywords.slice(0, 4).map((kw) => (
                            <span
                              key={kw}
                              className="rounded-md border border-[#262833] bg-[#101116] px-2 py-0.5 font-mono text-[10.5px] text-[#9A9EB0]"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <ChevronDownIcon
                      className={`h-4 w-4 shrink-0 text-[#7E8290] transition-transform duration-200 ${
                        isCollapsed ? '-rotate-90' : 'rotate-0'
                      }`}
                    />
                  </button>

                  {!isCollapsed && (
                    <div className="flex flex-1 flex-col justify-between border-t border-[#1E2028] px-5 pb-5 pt-4">
                      <div>
                        <p className="text-[13px] leading-relaxed text-[#D4D6E2]">
                          {card.explanation}
                        </p>

                        <div className="mt-3.5 overflow-hidden rounded-xl border border-[#242633] bg-[#0B0C11]">
                          <div className="flex items-center justify-between border-b border-[#191B24] bg-[#101219] px-3 py-1.5">
                            <span className="font-mono text-[11px] text-[#7E8290]">
                              {activeGuide.name} snippet
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleRunSnippet(card.id)}
                              className="inline-flex items-center gap-1 rounded-md bg-[#8E51FF]/20 px-2 py-0.5 text-[11px] font-semibold text-[#DDD6FE] transition hover:bg-[#8E51FF] hover:text-white"
                            >
                              <PlayIcon className="h-2.5 w-2.5" />
                              <span>
                                {isOutputVisible ? 'Hide Output' : 'Run'}
                              </span>
                            </button>
                          </div>

                          <pre className="overflow-x-auto p-3.5 font-mono text-[12px] leading-relaxed text-[#C4B5FD]">
                            <code>{card.codeSnippet}</code>
                          </pre>

                          {isOutputVisible && (
                            <div className="border-t border-[#1B2A26] bg-[#0D1917] px-3.5 py-2 font-mono text-[11.5px] text-[#57D8A9]">
                              <span className="mr-2 font-sans text-[10px] font-bold tracking-[0.06em] uppercase opacity-75">
                                Output →
                              </span>
                              {card.sampleOutput}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="mt-3.5 flex items-start gap-2.5 rounded-xl border border-[#493A19] bg-[#19160F] p-3">
                        <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C542]" />
                        <p className="text-[12px] leading-relaxed text-[#E7D8B1]">
                          <strong className="font-semibold text-[#F5C542]">
                            Common Beginner Mistake:{' '}
                          </strong>
                          {card.commonMistake}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* 3. NEW Intermediate / Core Data & Memory Section */}
      {showIntermediateSection && (
        <section className="rounded-2xl border border-[#2D2646] bg-[#111218] p-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#1D1E25] pb-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.09em] text-[#57D8A9] uppercase">
                3 · Intermediate / Core Data &amp; Memory
              </p>
              <h3 className="mt-1 text-[21px] font-bold tracking-[-0.015em] text-white">
                {activeGuide.intermediateSectionTitle}
              </h3>
              <p className="mt-0.5 text-[12.5px] text-[#8B8F9E]">
                {activeGuide.intermediateSectionSubtitle}
              </p>
            </div>

            <span className="rounded-full border border-[#322B4A] bg-[#1B172B] px-3 py-1 text-[12px] font-semibold text-[#DDD6FE]">
              {matchingIntermediateConcepts.length}{' '}
              {matchingIntermediateConcepts.length === 1 ? 'topic' : 'topics'}
            </span>
          </div>

          {matchingIntermediateConcepts.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-dashed border-[#262834] p-8 text-center">
              <p className="text-[14.5px] font-semibold text-white">
                No memory or data-structure cards match &ldquo;{localQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setLocalQuery('')
                  setActiveFilterTab('all')
                }}
                className="mt-2 text-[12.5px] font-semibold text-[#A473FF] hover:text-[#C4B5FD]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-5 space-y-5">
              {matchingIntermediateConcepts.map((card) => {
                const isCollapsed = cleanQuery
                  ? false
                  : Boolean(collapsedIds[card.id])
                const isOutputVisible = Boolean(ranSnippetIds[card.id])

                // Filter sub-cards (such as the 7 Types of Pointers) by active sub-pill OR search query
                const allSubCards = card.subCards || []
                const queryFilteredSubs = cleanQuery
                  ? allSubCards.filter((sub) =>
                      subCardMatchesQuery(sub, cleanQuery),
                    )
                  : allSubCards
                const visibleSubCards =
                  cleanQuery && queryFilteredSubs.length > 0
                    ? queryFilteredSubs
                    : activePointerSubFilter === 'all'
                      ? allSubCards
                      : allSubCards.filter(
                          (sub) => sub.id === activePointerSubFilter,
                        )

                return (
                  <div
                    key={card.id}
                    id={`inter-${card.id}`}
                    className="rounded-2xl border border-[#252734] bg-[#15161D] transition hover:border-[#393556]"
                  >
                    {/* Collapsible Header */}
                    <button
                      type="button"
                      onClick={() => toggleCollapse(card.id)}
                      aria-expanded={!isCollapsed}
                      className="flex w-full items-center justify-between gap-3 p-5 text-left"
                    >
                      <div className="flex min-w-0 flex-wrap items-center gap-3">
                        <span
                          className="inline-flex h-8 items-center justify-center rounded-xl px-3 font-mono text-[11.5px] font-extrabold"
                          style={{
                            backgroundColor: `${activeGuide.accentColor}22`,
                            border: `1px solid ${activeGuide.accentColor}55`,
                            color: activeGuide.accentColor,
                          }}
                        >
                          {card.badge}
                        </span>

                        <div>
                          <h4 className="text-[17px] font-bold text-white">
                            {card.title}
                          </h4>
                          <div className="mt-1 flex flex-wrap gap-1.5">
                            {card.keywords.slice(0, 6).map((kw) => (
                              <span
                                key={kw}
                                className="rounded-md border border-[#272936] bg-[#101117] px-2 py-0.5 font-mono text-[10.5px] text-[#9A9EB0]"
                              >
                                {kw}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <ChevronDownIcon
                        className={`h-4 w-4 shrink-0 text-[#7E8290] transition-transform duration-200 ${
                          isCollapsed ? '-rotate-90' : 'rotate-0'
                        }`}
                      />
                    </button>

                    {!isCollapsed && (
                      <div className="border-t border-[#1F212C] px-5 pb-5 pt-4">
                        {/* Plain-English Explanation */}
                        <p className="text-[13.5px] leading-relaxed text-[#E0E3EE]">
                          {card.explanation}
                        </p>

                        {/* Visual Memory / Concept Diagram Box */}
                        <MemoryVisualDiagram
                          visual={card.memoryVisual}
                          accentColor={activeGuide.accentColor}
                        />

                        {/* Clean Runnable Code Snippet */}
                        <div className="mt-4 overflow-hidden rounded-xl border border-[#242633] bg-[#0B0C11]">
                          <div className="flex items-center justify-between border-b border-[#191B24] bg-[#101219] px-3.5 py-2">
                            <span className="font-mono text-[11px] text-[#7E8290]">
                              {activeGuide.name} example
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleRunSnippet(card.id)}
                              className="inline-flex items-center gap-1 rounded-md bg-[#8E51FF]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#DDD6FE] transition hover:bg-[#8E51FF] hover:text-white"
                            >
                              <PlayIcon className="h-2.5 w-2.5" />
                              <span>
                                {isOutputVisible ? 'Hide Output' : 'Run Example'}
                              </span>
                            </button>
                          </div>

                          <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-[#C4B5FD]">
                            <code>{card.codeSnippet}</code>
                          </pre>

                          {isOutputVisible && (
                            <div className="border-t border-[#1B2A26] bg-[#0D1917] px-4 py-2.5 font-mono text-[12px] whitespace-pre-wrap text-[#57D8A9]">
                              <span className="mr-2 font-sans text-[10px] font-bold tracking-[0.06em] uppercase opacity-75">
                                Output →
                              </span>
                              {card.sampleOutput}
                            </div>
                          )}
                        </div>

                        {/* Optional Side-by-Side Comparison Table (e.g. Struct vs Union) */}
                        {card.comparisonTable && (
                          <div className="mt-4 overflow-x-auto rounded-xl border border-[#272936] bg-[#0E0F15]">
                            <table className="w-full min-w-[520px] border-collapse text-left text-[12.5px]">
                              <thead>
                                <tr className="border-b border-[#1F222E] bg-[#13151F]">
                                  <th className="px-4 py-2.5 font-bold text-[#9A9EB0]">
                                    {card.comparisonTable.headers[0]}
                                  </th>
                                  <th className="px-4 py-2.5 font-bold text-[#57D8A9]">
                                    {card.comparisonTable.headers[1]}
                                  </th>
                                  <th className="px-4 py-2.5 font-bold text-[#F5C542]">
                                    {card.comparisonTable.headers[2]}
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#1A1C26]">
                                {card.comparisonTable.rows.map((row) => (
                                  <tr key={row[0]}>
                                    <td className="px-4 py-2.5 font-semibold text-white">
                                      {row[0]}
                                    </td>
                                    <td className="px-4 py-2.5 text-[#D1D5E0]">
                                      {row[1]}
                                    </td>
                                    <td className="px-4 py-2.5 text-[#D1D5E0]">
                                      {row[2]}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {/* Dedicated Sub-Cards / Filterable Tabs (e.g., 7 Types of Pointers in C) */}
                        {allSubCards.length > 0 && (
                          <div className="mt-5 rounded-2xl border border-[#2B2644] bg-[#100F19] p-4 sm:p-5">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#211E34] pb-3.5">
                              <span className="text-[12px] font-bold tracking-[0.06em] text-[#DDD6FE] uppercase">
                                Filter Pointer Types ({visibleSubCards.length} of{' '}
                                {allSubCards.length})
                              </span>

                              <div className="flex flex-wrap gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setActivePointerSubFilter('all')}
                                  className={`rounded-lg px-2.5 py-1 text-[11.5px] font-semibold transition ${
                                    activePointerSubFilter === 'all'
                                      ? 'bg-[#8E51FF] text-white'
                                      : 'border border-[#282A37] bg-[#161822] text-[#8E92A0] hover:text-white'
                                  }`}
                                >
                                  All ({allSubCards.length})
                                </button>
                                {allSubCards.map((sub) => (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() =>
                                      setActivePointerSubFilter(sub.id)
                                    }
                                    className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                                      activePointerSubFilter === sub.id
                                        ? 'bg-[#8E51FF] text-white'
                                        : 'border border-[#282A37] bg-[#161822] text-[#9A9EB0] hover:text-white'
                                    }`}
                                  >
                                    {sub.badge}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="mt-4 grid gap-3.5 lg:grid-cols-2">
                              {visibleSubCards.map((sub) => (
                                <div
                                  key={sub.id}
                                  className="flex flex-col justify-between rounded-xl border border-[#242634] bg-[#151621] p-4"
                                >
                                  <div>
                                    <div className="flex items-center justify-between gap-2">
                                      <h5 className="text-[14.5px] font-bold text-white">
                                        {sub.title}
                                      </h5>
                                      <span className="rounded-md border border-[#342E52] bg-[#1E1933] px-2 py-0.5 font-mono text-[11px] font-bold text-[#C4B5FD]">
                                        {sub.badge}
                                      </span>
                                    </div>

                                    <p className="mt-2 text-[12.5px] leading-relaxed text-[#CFD3E2]">
                                      {sub.explanation}
                                    </p>

                                    <div className="mt-2.5 rounded-lg border border-[#24323D] bg-[#0D161E] px-3 py-2 font-mono text-[11px] text-[#67D5E5]">
                                      {sub.visualNote}
                                    </div>

                                    <pre className="mt-2.5 overflow-x-auto rounded-lg border border-[#232533] bg-[#0B0C11] p-3 font-mono text-[11.5px] leading-relaxed text-[#C4B5FD]">
                                      <code>{sub.codeSnippet}</code>
                                    </pre>
                                  </div>

                                  <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#493A19] bg-[#19160F] p-2.5">
                                    <AlertTriangleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5C542]" />
                                    <p className="text-[11.5px] leading-relaxed text-[#E7D8B1]">
                                      <strong className="text-[#F5C542]">
                                        Watch out:{' '}
                                      </strong>
                                      {sub.commonMistake}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Card-Level Common Mistake Warning */}
                        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#493A19] bg-[#19160F] p-3.5">
                          <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C542]" />
                          <p className="text-[12.5px] leading-relaxed text-[#E7D8B1]">
                            <strong className="font-semibold text-[#F5C542]">
                              Common Mistake:{' '}
                            </strong>
                            {card.commonMistake}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </section>
      )}

      {/* 4. Starter 3-Question "Tap to Recall" Flashcard Check */}
      {showSyntaxSection && (
        <section className="rounded-2xl border border-[#24252A] bg-[#111218] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D1E25] pb-4">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.09em] text-[#57D8A9] uppercase">
                <StarIcon className="h-3.5 w-3.5 text-[#FACC15]" />
                <span>3-Question Tap to Recall Check</span>
              </div>
              <h3 className="mt-1 text-[20px] font-bold tracking-[-0.015em] text-white">
                Quick {activeGuide.name} Syntax Check
              </h3>
              <p className="mt-0.5 text-[12.5px] text-[#7E8290]">
                Tap an answer choice—or flip the card—to verify the starter basics.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-full border border-[#173B3A] bg-[#0F2525] px-3 py-1 text-[12px] font-semibold text-[#57D8A9]">
                {correctRecallCount} / {activeGuide.flashcards.length} recalled
              </span>
              <button
                type="button"
                onClick={() => resetQuestions(activeGuide.flashcards)}
                className="rounded-xl border border-[#272935] bg-[#171920] px-3 py-1.5 text-[12px] font-medium text-[#9A9EB0] transition hover:text-white"
              >
                Reset
              </button>
            </div>
          </div>

          <FlashcardQuizGrid
            cards={activeGuide.flashcards}
            selectedAnswers={selectedAnswers}
            revealedCards={revealedCards}
            onSelectAnswer={handleSelectAnswer}
            onRevealCard={handleRevealCard}
          />
        </section>
      )}

      {/* 5. C Dedicated 5-Question "Pointers, Structs & Unions Quick Check" */}
      {advancedCheck && showIntermediateSection && (
        <section className="rounded-2xl border border-[#332951] bg-[#111218] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F1D2E] pb-4">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.09em] text-[#A473FF] uppercase">
                <StarIcon className="h-3.5 w-3.5 text-[#FACC15]" />
                <span>Memory &amp; Pointers Mastery Check</span>
              </div>
              <h3 className="mt-1 text-[20px] font-bold tracking-[-0.015em] text-white">
                {advancedCheck.title}
              </h3>
              <p className="mt-0.5 text-[12.5px] text-[#8B8F9E]">
                {advancedCheck.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-full border border-[#322B4A] bg-[#1B172B] px-3 py-1 text-[12px] font-semibold text-[#DDD6FE]">
                {correctAdvancedCount} / {advancedCheck.questions.length}{' '}
                correct
              </span>
              <button
                type="button"
                onClick={() => resetQuestions(advancedCheck.questions)}
                className="rounded-xl border border-[#272935] bg-[#171920] px-3 py-1.5 text-[12px] font-medium text-[#9A9EB0] transition hover:text-white"
              >
                Reset Quiz
              </button>
            </div>
          </div>

          <FlashcardQuizGrid
            cards={advancedCheck.questions}
            selectedAnswers={selectedAnswers}
            revealedCards={revealedCards}
            onSelectAnswer={handleSelectAnswer}
            onRevealCard={handleRevealCard}
            columnsClass="lg:grid-cols-2 xl:grid-cols-3"
          />
        </section>
      )}
    </div>
  )
}

export default Basics
