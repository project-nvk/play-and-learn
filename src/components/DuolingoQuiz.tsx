import { useMemo, useState } from 'react'
import {
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  FlameIcon,
  StarIcon,
  TrophyIcon,
} from './Icons.jsx'
import { DuolingoDrillQuestion } from '../data/quizDrills.ts'

export interface DuolingoQuizCompletionPayload {
  earnedXp: number
  accuracy: number
  correctCount: number
  totalCount: number
}

export interface CourseCompletionMeta {
  xpAwarded?: number
  leveledUp?: boolean
  newLevel?: number
  streakIncremented?: boolean
  newStreak?: number
}

interface DuolingoQuizProps {
  title: string
  subtitle?: string
  accentColor?: string
  questions: DuolingoDrillQuestion[]
  maxHearts?: number
  currentStreak?: number
  backLabel?: string
  onClose: () => void
  onSessionComplete?: (
    payload: DuolingoQuizCompletionPayload,
  ) => CourseCompletionMeta | null | void
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 transition-all duration-200 ${
        filled ? 'scale-100 text-rose-500' : 'scale-90 text-[#2A2D39]'
      }`}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  )
}

function DuolingoQuiz({
  title,
  subtitle,
  accentColor = '#8E51FF',
  questions,
  maxHearts = 5,
  currentStreak = 0,
  backLabel = 'Back to Course',
  onClose,
  onSessionComplete,
}: DuolingoQuizProps) {
  const [index, setIndex] = useState(0)
  const [hearts, setHearts] = useState(maxHearts)
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle')

  // Per-type selection states
  const [selectedBlank, setSelectedBlank] = useState<string | null>(null)
  const [placedTokenIndices, setPlacedTokenIndices] = useState<number[]>([])
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null)

  // Session stats
  const [correctCount, setCorrectCount] = useState(0)
  const [drillXp, setDrillXp] = useState(0)
  const [outOfHearts, setOutOfHearts] = useState(false)
  const [sessionDone, setSessionDone] = useState(false)
  const [completionMeta, setCompletionMeta] =
    useState<CourseCompletionMeta | null>(null)

  const total = questions.length
  const currentQ = questions[index] || null

  const hasSelection = useMemo(() => {
    if (!currentQ) return false
    if (currentQ.type === 'fill-blank') return selectedBlank !== null
    if (currentQ.type === 'arrange') return placedTokenIndices.length > 0
    return selectedMcq !== null
  }, [currentQ, selectedBlank, placedTokenIndices.length, selectedMcq])

  const progressPercent = sessionDone
    ? 100
    : total === 0
      ? 0
      : Math.round(((index + (feedback !== 'idle' ? 1 : 0)) / total) * 100)

  const resetQuestionInputs = () => {
    setFeedback('idle')
    setSelectedBlank(null)
    setPlacedTokenIndices([])
    setSelectedMcq(null)
  }

  const handleRestart = () => {
    setIndex(0)
    setHearts(maxHearts)
    setCorrectCount(0)
    setDrillXp(0)
    setOutOfHearts(false)
    setSessionDone(false)
    setCompletionMeta(null)
    resetQuestionInputs()
  }

  const getExpectedAnswerText = (): string => {
    if (!currentQ) return ''
    if (currentQ.type === 'fill-blank') return currentQ.correctChoice
    if (currentQ.type === 'arrange') return currentQ.correctOrder.join(' ')
    return currentQ.options[currentQ.correctIndex] || ''
  }

  const handleCheck = () => {
    if (!currentQ || !hasSelection || feedback !== 'idle') return

    let isCorrect = false
    if (currentQ.type === 'fill-blank') {
      isCorrect = selectedBlank === currentQ.correctChoice
    } else if (currentQ.type === 'arrange') {
      const built = placedTokenIndices.map((tIdx) => currentQ.tokens[tIdx])
      isCorrect =
        built.length === currentQ.correctOrder.length &&
        built.every((tok, i) => tok === currentQ.correctOrder[i])
    } else {
      isCorrect = selectedMcq === currentQ.correctIndex
    }

    if (isCorrect) {
      setFeedback('correct')
      setCorrectCount((c) => c + 1)
      setDrillXp((x) => x + currentQ.xp)
    } else {
      setFeedback('wrong')
      setHearts((h) => Math.max(0, h - 1))
    }
  }

  const handleContinue = () => {
    if (hearts === 0) {
      setOutOfHearts(true)
      return
    }

    if (index + 1 < total) {
      setIndex((i) => i + 1)
      resetQuestionInputs()
      return
    }

    // Finished all questions in session
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 100
    const meta = onSessionComplete?.({
      earnedXp: drillXp,
      accuracy,
      correctCount,
      totalCount: total,
    })
    if (meta) {
      setCompletionMeta(meta)
    }
    setSessionDone(true)
  }

  const handleTapBankToken = (tokenIdx: number) => {
    if (feedback !== 'idle') return
    if (placedTokenIndices.includes(tokenIdx)) return
    setPlacedTokenIndices((prev) => [...prev, tokenIdx])
  }

  const handleRemovePlacedToken = (positionIdx: number) => {
    if (feedback !== 'idle') return
    setPlacedTokenIndices((prev) => prev.filter((_, i) => i !== positionIdx))
  }

  const accuracyPercent =
    total > 0 ? Math.round((correctCount / total) * 100) : 100
  const displayedXp =
    completionMeta?.xpAwarded !== undefined ? completionMeta.xpAwarded : drillXp
  const displayedStreak =
    completionMeta?.newStreak !== undefined
      ? completionMeta.newStreak
      : currentStreak

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#0A0B0F] text-white">
      {/* Slim Duolingo-Style Top Bar: Close + Progress Bar + Hearts */}
      <header className="mx-auto flex w-full max-w-[820px] items-center gap-4 px-5 pb-3 pt-5 sm:px-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quiz"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#232531] bg-[#13141B] text-[#8E92A0] transition hover:border-[#3A3D4C] hover:text-white"
        >
          <CloseIcon className="h-4.5 w-4.5" />
        </button>

        {/* Slim Horizontal Progress Bar */}
        <div className="flex-1">
          <div className="h-3 w-full overflow-hidden rounded-full bg-[#1C1E28]">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progressPercent}%`,
                background: 'linear-gradient(90deg, #8E51FF 0%, #57D8A9 100%)',
              }}
            />
          </div>
        </div>

        {/* Hearts / Lives */}
        <div
          className="flex shrink-0 items-center gap-1 rounded-xl border border-[#252230] bg-[#13131B] px-3 py-2"
          aria-label={`${hearts} of ${maxHearts} hearts remaining`}
        >
          {Array.from({ length: maxHearts }).map((_, hIdx) => (
            <HeartIcon key={hIdx} filled={hIdx < hearts} />
          ))}
        </div>
      </header>

      {/* Main Centered Distraction-Free Area */}
      <main className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-5 py-6 sm:px-8">
        {outOfHearts ? (
          /* Out of Hearts Retry Card */
          <div className="w-full max-w-[520px] rounded-3xl border border-rose-500/30 bg-[#111218] p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/35 bg-rose-500/10">
              <HeartIcon filled={false} />
            </div>
            <h2 className="mt-4 text-[24px] font-bold text-white">
              Out of Hearts!
            </h2>
            <p className="mt-2 text-[14px] text-[#8B8F9E]">
              No worries—mistakes are how syntax sticks. Refill your hearts and
              try this drill again.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleRestart}
                className="flex-1 rounded-xl bg-[#A473FF] py-3 text-[14px] font-semibold text-white transition hover:bg-[#9560FA]"
              >
                Refill Hearts &amp; Retry
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[#272935] bg-[#161820] px-5 py-3 text-[14px] font-semibold text-[#9A9EB0] transition hover:text-white"
              >
                Exit
              </button>
            </div>
          </div>
        ) : sessionDone ? (
          /* Session Complete Screen */
          <div className="w-full max-w-[560px] rounded-3xl border border-[#2F284A] bg-[#111218] p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#57D8A9]/40 bg-[#0F2525] text-[#57D8A9]">
              <TrophyIcon className="h-8 w-8" />
            </div>

            <p className="mt-4 text-[11.5px] font-bold tracking-[0.09em] text-[#57D8A9] uppercase">
              Drill Complete
            </p>
            <h2 className="mt-1.5 text-[28px] font-bold tracking-[-0.02em] text-white">
              {accuracyPercent >= 80
                ? 'Awesome Coding Streak!'
                : 'Practice Session Complete!'}
            </h2>
            <p className="mt-1 text-[13.5px] text-[#8B8F9E]">{title}</p>

            {/* 3 Stat Tiles: XP Earned, Accuracy %, Streak */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-[#493A19] bg-[#1C1810] p-4">
                <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-[#FACC15] uppercase">
                  <StarIcon className="h-3.5 w-3.5" />
                  <span>XP Earned</span>
                </div>
                <p className="mt-2 text-[22px] font-extrabold text-white">
                  +{displayedXp}
                </p>
              </div>

              <div className="rounded-2xl border border-[#1B4239] bg-[#0F221E] p-4">
                <p className="text-[11px] font-bold text-[#57D8A9] uppercase">
                  Accuracy
                </p>
                <p className="mt-2 text-[22px] font-extrabold text-white">
                  {accuracyPercent}%
                </p>
              </div>

              <div className="rounded-2xl border border-[#342854] bg-[#18132B] p-4">
                <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-[#C4B5FD] uppercase">
                  <FlameIcon className="h-3.5 w-3.5 text-[#F59E0B]" />
                  <span>Streak</span>
                </div>
                <p className="mt-2 text-[22px] font-extrabold text-white">
                  {displayedStreak}d
                </p>
              </div>
            </div>

            {/* Level-Up / Streak Updated Pills */}
            {(completionMeta?.leveledUp ||
              completionMeta?.streakIncremented) && (
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {completionMeta.leveledUp && (
                  <span className="rounded-full border border-[#54401B] bg-[#292112] px-3.5 py-1 text-[12px] font-bold text-[#FACC15]">
                    Level Up! Level {completionMeta.newLevel}
                  </span>
                )}
                {completionMeta.streakIncremented && (
                  <span className="rounded-full border border-[#4A2D18] bg-[#261810] px-3.5 py-1 text-[12px] font-bold text-[#F59E0B]">
                    Daily Streak Updated!
                  </span>
                )}
              </div>
            )}

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={onClose}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#A473FF] py-3 text-[14px] font-semibold text-white shadow-[0_0_24px_rgba(164,115,255,0.28)] transition hover:bg-[#9560FA]"
              >
                <span>{backLabel}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="rounded-xl border border-[#272935] bg-[#161820] px-5 py-3 text-[13.5px] font-semibold text-[#D4D6E2] transition hover:text-white"
              >
                Practice Again
              </button>
            </div>
          </div>
        ) : currentQ ? (
          /* Single-Question Center Card */
          <div className="w-full max-w-[660px] rounded-3xl border border-[#24252F] bg-[#111218] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.07em] uppercase"
                style={{
                  backgroundColor: `${accentColor}22`,
                  border: `1px solid ${accentColor}55`,
                  color: accentColor,
                }}
              >
                {currentQ.type === 'fill-blank'
                  ? 'Fill in the Blank'
                  : currentQ.type === 'arrange'
                    ? 'Arrange the Code'
                    : 'Quick Concept Check'}
              </span>

              <span className="text-[12px] font-medium text-[#7E8290]">
                {title} · {index + 1} / {total}
              </span>
            </div>

            {subtitle && (
              <p className="mt-1.5 text-[12px] text-[#666A78]">{subtitle}</p>
            )}

            <h2 className="mt-4 text-[20px] leading-snug font-bold text-white sm:text-[23px]">
              {currentQ.prompt}
            </h2>

            {/* TYPE 1: FILL IN THE BLANK */}
            {currentQ.type === 'fill-blank' && (
              <div className="mt-6 space-y-6">
                <div className="overflow-x-auto rounded-2xl border border-[#262836] bg-[#0B0C11] p-5 font-mono text-[14px] leading-loose text-[#D4D6E2]">
                  <span className="whitespace-pre-wrap">
                    {currentQ.codeBefore}
                  </span>
                  <button
                    type="button"
                    disabled={feedback !== 'idle' || !selectedBlank}
                    onClick={() => setSelectedBlank(null)}
                    className={`mx-1 inline-flex min-w-[74px] items-center justify-center rounded-lg border-2 px-3 py-0.5 font-mono text-[14px] font-extrabold transition ${
                      selectedBlank
                        ? feedback === 'correct'
                          ? 'border-[#57D8A9] bg-[#0F2724] text-[#57D8A9]'
                          : feedback === 'wrong'
                            ? 'border-rose-500 bg-rose-500/15 text-rose-300'
                            : 'border-[#A473FF] bg-[#241A42] text-white hover:bg-[#2F2156]'
                        : 'border-dashed border-[#8E51FF]/70 bg-[#181428] text-[#8E51FF]'
                    }`}
                  >
                    {selectedBlank || '____'}
                  </button>
                  <span className="whitespace-pre-wrap">
                    {currentQ.codeAfter}
                  </span>
                </div>

                {/* 4 Clickable Code-Token Chips */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {currentQ.choices.map((chip) => {
                    const isPicked = selectedBlank === chip
                    return (
                      <button
                        key={chip}
                        type="button"
                        disabled={feedback !== 'idle'}
                        onClick={() =>
                          setSelectedBlank(isPicked ? null : chip)
                        }
                        className={`rounded-2xl border-2 px-4 py-3.5 font-mono text-[14px] font-bold transition ${
                          isPicked
                            ? 'border-[#A473FF] bg-[#21193B] text-white shadow-[0_0_20px_rgba(164,115,255,0.25)]'
                            : 'border-[#262835] bg-[#161820] text-[#D4D6E2] hover:border-[#8E51FF]/60 hover:text-white disabled:opacity-60'
                        }`}
                      >
                        {chip}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* TYPE 2: ARRANGE THE CODE (TAP WORD BANK) */}
            {currentQ.type === 'arrange' && (
              <div className="mt-6 space-y-6">
                {/* Answer Build Tray */}
                <div className="rounded-2xl border-2 border-dashed border-[#2F2B47] bg-[#0D0E14] p-4">
                  <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-[#7E8290] uppercase">
                    <span>Your Code Line (tap a placed pill to remove)</span>
                    {placedTokenIndices.length > 0 && feedback === 'idle' && (
                      <button
                        type="button"
                        onClick={() => setPlacedTokenIndices([])}
                        className="text-[#A473FF] hover:text-white"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  <div className="flex min-h-[48px] flex-wrap items-center gap-2">
                    {placedTokenIndices.length === 0 ? (
                      <span className="text-[13px] text-[#5B5F70]">
                        Tap the code pills below in the correct order...
                      </span>
                    ) : (
                      placedTokenIndices.map((tokIdx, pos) => (
                        <button
                          key={`placed-${pos}-${tokIdx}`}
                          type="button"
                          disabled={feedback !== 'idle'}
                          onClick={() => handleRemovePlacedToken(pos)}
                          className={`rounded-xl border-2 px-3.5 py-2 font-mono text-[13.5px] font-bold transition ${
                            feedback === 'correct'
                              ? 'border-[#57D8A9] bg-[#0F2724] text-[#57D8A9]'
                              : feedback === 'wrong'
                                ? 'border-rose-500/70 bg-rose-500/10 text-rose-200'
                                : 'border-[#8E51FF] bg-[#21193B] text-white hover:bg-[#2C2050]'
                          }`}
                        >
                          {currentQ.tokens[tokIdx]}
                        </button>
                      ))
                    )}
                  </div>
                </div>

                {/* Scrambled Word Bank */}
                <div className="flex flex-wrap justify-center gap-2.5">
                  {currentQ.tokens.map((tok, tokIdx) => {
                    const used = placedTokenIndices.includes(tokIdx)
                    return (
                      <button
                        key={`bank-${tokIdx}-${tok}`}
                        type="button"
                        disabled={used || feedback !== 'idle'}
                        onClick={() => handleTapBankToken(tokIdx)}
                        className={`rounded-xl border-2 px-4 py-2.5 font-mono text-[13.5px] font-bold transition ${
                          used
                            ? 'cursor-default border-[#1E202A] bg-[#121319] text-transparent'
                            : 'border-[#282B39] bg-[#161822] text-[#E2E4EC] hover:border-[#8E51FF] hover:text-white'
                        }`}
                      >
                        {tok}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* TYPE 3: QUICK OUTPUT / CONCEPT MCQ */}
            {currentQ.type === 'mcq' && (
              <div className="mt-5 space-y-4">
                {currentQ.codeSnippet && (
                  <pre className="overflow-x-auto rounded-2xl border border-[#242634] bg-[#0B0C11] p-4 font-mono text-[13px] leading-relaxed text-[#C4B5FD]">
                    <code>{currentQ.codeSnippet}</code>
                  </pre>
                )}

                <div className="space-y-2.5">
                  {currentQ.options.map((opt, optIdx) => {
                    const isPicked = selectedMcq === optIdx
                    const isRight = optIdx === currentQ.correctIndex

                    let style =
                      'border-[#262835] bg-[#15171F] text-[#D4D6E2] hover:border-[#8E51FF]/60 hover:text-white'
                    if (feedback === 'correct' && isRight) {
                      style = 'border-[#57D8A9] bg-[#0F2724] text-[#57D8A9]'
                    } else if (feedback === 'wrong' && isPicked) {
                      style = 'border-rose-500 bg-rose-500/10 text-rose-200'
                    } else if (feedback === 'wrong' && isRight) {
                      style =
                        'border-[#57D8A9]/60 bg-[#0F2724]/50 text-[#57D8A9]'
                    } else if (isPicked) {
                      style =
                        'border-[#A473FF] bg-[#21193B] text-white shadow-[0_0_18px_rgba(164,115,255,0.2)]'
                    }

                    return (
                      <button
                        key={`${optIdx}-${opt}`}
                        type="button"
                        disabled={feedback !== 'idle'}
                        onClick={() => setSelectedMcq(optIdx)}
                        className={`flex w-full items-center gap-3.5 rounded-2xl border-2 px-4 py-3.5 text-left text-[14px] font-medium transition ${style}`}
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] font-mono text-[12px] font-bold">
                          {optIdx + 1}
                        </span>
                        <span className="min-w-0 flex-1">{opt}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </main>

      {/* Bottom Action Bar with Instant Green / Red Feedback */}
      {!sessionDone && !outOfHearts && currentQ && (
        <footer
          className={`border-t transition-colors duration-200 ${
            feedback === 'correct'
              ? 'border-[#1B4A3E] bg-[#0D211C]'
              : feedback === 'wrong'
                ? 'border-rose-500/40 bg-[#211117]'
                : 'border-[#1C1E26] bg-[#0F1016]'
          }`}
        >
          <div className="mx-auto flex w-full max-w-[820px] flex-col items-stretch justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center sm:px-8">
            <div className="min-w-0 flex-1">
              {feedback === 'correct' ? (
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#57D8A9] text-[#071A15]">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[15px] font-extrabold text-[#57D8A9]">
                      Correct! +{currentQ.xp} XP
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#A7F3D0]">
                      {currentQ.explanation}
                    </p>
                  </div>
                </div>
              ) : feedback === 'wrong' ? (
                <div>
                  <p className="text-[15px] font-extrabold text-rose-300">
                    Not quite — Answer:{' '}
                    <code className="rounded bg-black/35 px-1.5 py-0.5 font-mono text-[13.5px] text-white">
                      {getExpectedAnswerText()}
                    </code>
                  </p>
                  <p className="mt-0.5 text-[13px] text-rose-200/85">
                    {currentQ.explanation}
                  </p>
                </div>
              ) : (
                <p className="text-[13px] text-[#6F7382]">
                  Select your answer, then tap Check.
                </p>
              )}
            </div>

            {feedback === 'idle' ? (
              <button
                type="button"
                disabled={!hasSelection}
                onClick={handleCheck}
                className="h-12 shrink-0 rounded-xl bg-[#A473FF] px-8 text-[14px] font-bold text-white shadow-[0_0_20px_rgba(164,115,255,0.28)] transition hover:bg-[#9560FA] disabled:cursor-not-allowed disabled:bg-[#242632] disabled:text-[#666A78] disabled:shadow-none"
              >
                Check
              </button>
            ) : (
              <button
                type="button"
                onClick={handleContinue}
                className={`h-12 shrink-0 rounded-xl px-8 text-[14px] font-bold transition ${
                  feedback === 'correct'
                    ? 'bg-[#57D8A9] text-[#071A15] hover:bg-[#6EE7B7]'
                    : 'bg-rose-500 text-white hover:bg-rose-400'
                }`}
              >
                Continue
              </button>
            )}
          </div>
        </footer>
      )}
    </div>
  )
}

export default DuolingoQuiz
