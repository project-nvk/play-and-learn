import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRightIcon,
  CheckIcon,
  CodeIcon,
  FlameIcon,
  LibraryIcon,
  LockIcon,
  PlayIcon,
  StarIcon,
  TrophyIcon,
} from './Icons.jsx'
import DuolingoQuiz from './DuolingoQuiz.tsx'
import { buildLessonDrillQuestions } from '../data/quizDrills.ts'

function parseEmbedVideo(url) {
  if (!url) return null
  const clean = url.trim()
  if (!clean) return null

  // Direct video files
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(clean)) {
    return { type: 'video', src: clean }
  }

  // YouTube URL variants
  try {
    const parsed = new URL(clean)
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '')
      if (id) {
        return {
          type: 'iframe',
          src: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
        }
      }
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) {
        return { type: 'iframe', src: clean }
      }
      const id = parsed.searchParams.get('v')
      if (id) {
        return {
          type: 'iframe',
          src: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
        }
      }
    }
  } catch {
    // Fallback if non-URL text was pasted into summary/videoUrl
  }

  return null
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

function LessonWorkspace({
  course,
  lesson,
  unitNumber,
  isWatched,
  isCompleted,
  nextLesson,
  onMarkWatched,
  onCompleteQuiz,
  onSelectLesson,
}) {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false)
  const [quizActive, setQuizActive] = useState(false)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [answerState, setAnswerState] = useState('idle') // 'idle' | 'correct' | 'wrong'
  const [completionSummary, setCompletionSummary] = useState(null)

  // Reset local player state whenever active lesson changes
  useEffect(() => {
    setIsPlayingVideo(false)
    setQuizActive(false)
    setQuestionIndex(0)
    setSelectedOption(null)
    setAnswerState('idle')
    setCompletionSummary(null)
  }, [lesson?.id])

  const drillQuestions = useMemo(
    () => (course && lesson ? buildLessonDrillQuestions(course, lesson) : []),
    [course, lesson],
  )

  if (!course || !lesson) return null

  const embedInfo = parseEmbedVideo(lesson.videoUrl)
  const quizUnlocked = isWatched || isCompleted
  const questions = lesson.questions || []
  const activeQuestion = questions[questionIndex] || null

  const handlePlayAndUnlock = () => {
    setIsPlayingVideo(true)
    if (!isWatched) {
      onMarkWatched(lesson.id)
    }
  }

  const handleMarkCompleteClick = () => {
    if (!isWatched) {
      onMarkWatched(lesson.id)
    }
    setQuizActive(true)
    setCompletionSummary(null)
  }

  const handleStartQuiz = () => {
    setQuizActive(true)
    setQuestionIndex(0)
    setSelectedOption(null)
    setAnswerState('idle')
    setCompletionSummary(null)
  }

  const handleSelectOption = (idx) => {
    if (answerState === 'correct') return
    setSelectedOption(idx)
    if (answerState === 'wrong') {
      setAnswerState('idle')
    }
  }

  const handleCheckAnswer = () => {
    if (selectedOption === null || !activeQuestion) return
    if (selectedOption === activeQuestion.correctIndex) {
      setAnswerState('correct')
    } else {
      setAnswerState('wrong')
    }
  }

  const handleAdvanceQuestion = () => {
    if (questionIndex + 1 < questions.length) {
      setQuestionIndex((prev) => prev + 1)
      setSelectedOption(null)
      setAnswerState('idle')
    } else {
      // Quiz finished! Trigger XP, auto-level, streak, and unlock next unit
      const result = onCompleteQuiz(course.id, lesson.id)
      setQuizActive(false)
      setCompletionSummary(result)
    }
  }

  return (
    <div className="grid gap-6 pt-6 lg:grid-cols-[1.26fr_auto_1fr] lg:items-stretch lg:gap-0">
      {/* Step 1: Watch the video / Interactive Coding Walkthrough */}
      <div className="flex flex-col justify-between lg:pr-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-bold ${quizUnlocked
                    ? 'bg-primary text-[#052E16]'
                    : 'bg-secondary text-[#082F49]'
                  }`}
              >
                {quizUnlocked ? <CheckIcon className="h-3.5 w-3.5" /> : '1'}
              </span>
              <div>
                <p className="text-[12px] font-bold tracking-[0.06em] text-slate-50 uppercase">
                  Watch the Video
                </p>
                <p className="text-[12px] text-slate-400">
                  Unit {unitNumber}: {lesson.title}
                </p>
              </div>
            </div>

            {quizUnlocked ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.04em] text-primary">
                <CheckIcon className="h-3 w-3" />
                <span>LESSON WATCHED</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/30 bg-amber/10 px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.04em] text-amber">
                <StarIcon className="h-3 w-3" />
                <span>+{lesson.xpReward} XP UNIT</span>
              </span>
            )}
          </div>

          {/* Video player or interactive code lesson card */}
          {!isPlayingVideo ? (
            <div
              onClick={handlePlayAndUnlock}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  handlePlayAndUnlock()
                }
              }}
              className="group relative mt-4 flex aspect-[16/9] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-primary/30 p-5"
              style={{
                background:
                  'linear-gradient(135deg, #16A34A 0%, #0D9488 52%, #0284C7 100%)',
              }}
            >
              {/* Subtle dot pattern overlay matching Figma thumbnail */}
              <div
                className="pointer-events-none absolute inset-0 opacity-35"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(255, 255, 255, 0.55) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-lg bg-black/30 px-2.5 py-1 text-[11px] font-bold tracking-[0.05em] text-white backdrop-blur-sm uppercase">
                  {course.language} · Unit {unitNumber}
                </span>
                {lesson.videoUrl && !embedInfo && (
                  <span className="rounded-lg bg-black/30 px-2.5 py-1 text-[11px] text-white/90">
                    External Link
                  </span>
                )}
              </div>

              {/* Centered play button */}
              <div className="relative z-10 my-auto flex flex-col items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm transition group-hover:scale-105 group-hover:bg-white/25">
                  <PlayIcon className="ml-0.5 h-5 w-5" />
                </div>
                <p className="mt-2.5 text-center text-[13px] font-semibold text-white/95">
                  Click to play lesson &amp; unlock quiz
                </p>
              </div>

              {/* Bottom title & duration badge */}
              <div className="relative z-10 flex items-end justify-between gap-2">
                <p className="line-clamp-1 text-[13px] font-medium text-white/90">
                  {lesson.summary}
                </p>
                <span className="shrink-0 rounded-md bg-[#0E1018]/85 px-2 py-0.5 text-[11.5px] font-semibold text-white">
                  {lesson.duration}
                </span>
              </div>
            </div>
          ) : embedInfo?.type === 'iframe' ? (
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#2D2946] bg-black">
              <div className="aspect-[16/9] w-full">
                <iframe
                  src={embedInfo.src}
                  title={lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          ) : embedInfo?.type === 'video' ? (
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#2D2946] bg-black">
              <video
                src={embedInfo.src}
                controls
                autoPlay
                className="aspect-[16/9] w-full"
              />
            </div>
          ) : (
            /* Interactive Code Lesson Walkthrough screen */
            <div className="mt-4 flex min-h-[240px] flex-col justify-between rounded-2xl border border-border-subtle bg-inset p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.07em] text-secondary uppercase">
                    <CodeIcon className="h-3.5 w-3.5" />
                    <span>Interactive Walkthrough · {course.language}</span>
                  </span>
                  <span className="text-[11.5px] font-semibold text-primary">
                    Quiz Unlocked ✓
                  </span>
                </div>

                <p className="mt-2.5 text-[13px] leading-relaxed text-slate-300">
                  {lesson.summary}
                </p>

                {lesson.codeSample && (
                  <pre className="mt-3.5 overflow-x-auto rounded-xl border border-border-subtle bg-app p-3.5 font-mono text-[12px] leading-relaxed text-sky-300">
                    <code>{lesson.codeSample}</code>
                  </pre>
                )}

                {lesson.videoUrl && !embedInfo && (
                  <a
                    href={lesson.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-secondary underline hover:text-sky-300"
                  >
                    <span>Open external video resource</span>
                    <ArrowRightIcon className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Action bar below video */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {lesson.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border-subtle bg-inset px-2.5 py-1 text-[11px] text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={handleMarkCompleteClick}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[12px] font-bold transition ${quizUnlocked
                ? 'border border-primary/35 bg-primary/12 text-primary hover:bg-primary/20'
                : 'bg-primary text-[#052E16] shadow-[0_3px_0_#15803D] hover:bg-primary-hover'
              }`}
          >
            <CheckIcon className="h-3.5 w-3.5" />
            <span>
              {quizUnlocked
                ? quizActive
                  ? 'Quiz Open →'
                  : 'Watched · Jump to Quiz'
                : 'Mark Watched & Unlock Quiz'}
            </span>
          </button>
        </div>
      </div>

      {/* Center vertical divider with arrow button */}
      <div className="relative hidden w-px items-center justify-center bg-border-subtle lg:flex">
        <span
          className={`absolute flex h-8 w-8 items-center justify-center rounded-full border transition ${quizUnlocked
              ? 'border-primary/45 bg-surface text-primary'
              : 'border-border-subtle bg-surface text-slate-400'
            }`}
        >
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* Step 2: Take the Quiz */}
      <div className="flex flex-col lg:pl-7">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full border text-[12px] font-bold ${isCompleted
                  ? 'border-primary bg-primary/15 text-primary'
                  : quizUnlocked
                    ? 'border-primary bg-primary text-[#052E16]'
                    : 'border-border-subtle bg-elevated text-slate-400'
                }`}
            >
              {isCompleted ? <CheckIcon className="h-3.5 w-3.5" /> : '2'}
            </span>
            <div>
              <p className="text-[12px] font-bold tracking-[0.06em] text-slate-50 uppercase">
                Take the Quiz
              </p>
              <p className="text-[12px] text-slate-400">
                {isCompleted
                  ? 'Completed — practice anytime (no duplicate XP)'
                  : quizUnlocked
                    ? `Unlocked — pass ${questions.length} ${questions.length === 1 ? 'question' : 'questions'
                    } for +${lesson.xpReward} XP`
                    : 'Unlocks immediately after watching the video'}
              </p>
            </div>
          </div>
        </div>

        {/* Quiz Content Area */}
        <div className="mt-4 flex flex-1 flex-col justify-between rounded-2xl border border-border-subtle bg-inset p-6">
          {completionSummary ? (
            /* Subtle Gamified Completion State */
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/40 bg-primary/15 text-primary">
                    <TrophyIcon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-primary/35 bg-primary/15 px-3 py-1 text-[12px] font-bold text-primary">
                    +{completionSummary.xpAwarded} XP Earned
                  </span>
                </div>

                <h3 className="mt-4 text-[20px] font-bold text-slate-50">
                  Unit {unitNumber} Complete!
                </h3>
                <p className="mt-1 text-[13px] text-slate-400">
                  Great job mastering <span className="text-slate-100">{lesson.title}</span>.
                  Your progress has been saved.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {completionSummary.leveledUp && (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber/40 bg-amber/15 px-3 py-1.5 text-[12px] font-bold text-amber">
                      <StarIcon className="h-3.5 w-3.5" />
                      <span>Level Up! Reached Level {completionSummary.newLevel}</span>
                    </span>
                  )}

                  {completionSummary.streakIncremented && (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber/40 bg-amber/15 px-3 py-1.5 text-[12px] font-bold text-amber">
                      <FlameIcon className="h-3.5 w-3.5" />
                      <span>{completionSummary.newStreak} Day Streak!</span>
                    </span>
                  )}

                  {nextLesson && (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-secondary/35 bg-secondary/10 px-3 py-1.5 text-[12px] font-semibold text-secondary">
                      <CheckIcon className="h-3.5 w-3.5" />
                      <span>Next unit unlocked</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 space-y-2">
                {nextLesson ? (
                  <button
                    type="button"
                    onClick={() => onSelectLesson(course.id, nextLesson.id)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-[13px] font-bold text-[#052E16] shadow-[0_3px_0_#15803D] transition hover:bg-primary-hover"
                  >
                    <span>Next Unit: {nextLesson.title}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleStartQuiz}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-elevated py-2.5 text-[13px] font-semibold text-white transition hover:border-border-strong"
                  >
                    <span>Course Complete! Practice Quiz Again</span>
                  </button>
                )}
              </div>
            </div>
          ) : quizActive && activeQuestion ? (
            /* Interactive Multiple-Choice Question View */
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-slate-400">
                  <span className="text-secondary uppercase">
                    Question {questionIndex + 1} of {questions.length}
                  </span>
                  <span className="text-amber">
                    {isCompleted ? 'Practice (0 XP)' : `+${lesson.xpReward} XP`}
                  </span>
                </div>

                {/* Progress dots */}
                <div className="mt-2 flex gap-1.5">
                  {questions.map((q, idx) => (
                    <div
                      key={q.id || idx}
                      className={`h-1.5 flex-1 rounded-full transition ${idx < questionIndex
                          ? 'bg-primary'
                          : idx === questionIndex
                            ? 'bg-secondary'
                            : 'bg-elevated'
                        }`}
                    />
                  ))}
                </div>

                <h4 className="mt-4 text-[15.5px] leading-snug font-bold text-slate-50">
                  {activeQuestion.question}
                </h4>

                <div className="mt-3.5 space-y-2">
                  {activeQuestion.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx
                    const isRightAnswer = idx === activeQuestion.correctIndex

                    let optionStyle =
                      'border-border-subtle bg-surface text-slate-200 hover:border-border-strong hover:bg-elevated'
                    if (answerState === 'correct' && isRightAnswer) {
                      optionStyle =
                        'border-primary bg-primary/15 text-emerald-300'
                    } else if (answerState === 'wrong' && isSelected) {
                      optionStyle =
                        'border-rose-500/70 bg-rose-500/10 text-rose-200'
                    } else if (isSelected) {
                      optionStyle =
                        'border-secondary bg-secondary/15 text-white'
                    }

                    return (
                      <button
                        key={`${idx}-${opt}`}
                        type="button"
                        onClick={() => handleSelectOption(idx)}
                        className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-[13px] font-medium transition ${optionStyle}`}
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[11px] font-bold">
                          {OPTION_LETTERS[idx] || idx + 1}
                        </span>
                        <span className="min-w-0 flex-1">{opt}</span>
                      </button>
                    )
                  })}
                </div>

                {answerState === 'wrong' && (
                  <p className="mt-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-[12px] text-rose-300">
                    Not quite right — select another option and check again!
                  </p>
                )}

                {answerState === 'correct' && (
                  <p className="mt-3 rounded-xl border border-primary/35 bg-primary/12 px-3 py-2 text-[12px] text-emerald-300">
                    {activeQuestion.explanation || 'Spot on! Correct answer.'}
                  </p>
                )}
              </div>

              <div className="mt-5">
                {answerState === 'correct' ? (
                  <button
                    type="button"
                    onClick={handleAdvanceQuestion}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-[13px] font-bold text-[#052E16] shadow-[0_3px_0_#15803D] transition hover:bg-primary-hover"
                  >
                    <span>
                      {questionIndex + 1 < questions.length
                        ? 'Next Question'
                        : isCompleted
                          ? 'Finish Practice Review (0 XP)'
                          : `Complete Unit & Claim +${lesson.xpReward} XP`}
                    </span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={selectedOption === null}
                    onClick={handleCheckAnswer}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-[13px] font-bold text-[#052E16] shadow-[0_3px_0_#15803D] transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
                  >
                    <span>Check Answer</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Quiz Overview / Ready Card */
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10 text-secondary">
                    <LibraryIcon className="h-[18px] w-[18px]" />
                  </div>

                  {!quizUnlocked && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-elevated px-2.5 py-1 text-[11px] font-medium text-slate-400">
                      <LockIcon className="h-3 w-3" />
                      <span>Locked</span>
                    </span>
                  )}
                </div>

                <p className="mt-5 text-[10.5px] font-semibold tracking-[0.08em] text-secondary uppercase">
                  Knowledge Check
                </p>
                <h3 className="mt-1.5 text-[20px] font-bold tracking-[-0.01em] text-slate-50">
                  {lesson.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] text-slate-400">
                  {questions.length}{' '}
                  {questions.length === 1 ? 'question' : 'questions'} covering{' '}
                  {lesson.tags.join(', ')}. Earn +{lesson.xpReward} XP upon
                  completion.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {lesson.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 text-[11.5px] text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {quizUnlocked ? (
                <button
                  type="button"
                  onClick={handleStartQuiz}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-[13px] font-bold text-[#052E16] shadow-[0_3px_0_#15803D] transition hover:bg-primary-hover"
                >
                  <span>
                    {isCompleted
                      ? 'Practice Quiz (No Extra XP)'
                      : `Start Quiz (+${lesson.xpReward} XP)`}
                  </span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-border-subtle bg-elevated py-2.5 text-[12.5px] font-semibold text-slate-500"
                >
                  <LockIcon className="h-3.5 w-3.5" />
                  <span>Watch Step 1 video to unlock quiz</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      {/* Full-screen Duolingo-Style Interactive Quiz Overlay */}
      {quizActive && drillQuestions.length > 0 && (
        <DuolingoQuiz
          title={`${course.language} · ${lesson.title}`}
          subtitle={`Unit ${unitNumber} Interactive Quiz`}
          accentColor={course.accentColor}
          questions={drillQuestions}
          backLabel="Back to Course"
          onClose={() => setQuizActive(false)}
          onSessionComplete={() => {
            const result = onCompleteQuiz(course.id, lesson.id)
            if (result) {
              setCompletionSummary(result)
            }
            return result
          }}
        />
      )}
    </div>
  )
}

export default LessonWorkspace
