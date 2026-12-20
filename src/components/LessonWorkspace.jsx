import { useEffect, useState } from 'react'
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
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-bold text-white ${
                  quizUnlocked ? 'bg-[#10B981]' : 'bg-[#8E51FF]'
                }`}
              >
                {quizUnlocked ? <CheckIcon className="h-3.5 w-3.5" /> : '1'}
              </span>
              <div>
                <p className="text-[12px] font-bold tracking-[0.06em] text-white uppercase">
                  Watch the Video
                </p>
                <p className="text-[12px] text-[#6F7382]">
                  Unit {unitNumber}: {lesson.title}
                </p>
              </div>
            </div>

            {quizUnlocked ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#173B3A] bg-[#0F2525] px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.04em] text-[#57D8A9]">
                <CheckIcon className="h-3 w-3" />
                <span>LESSON WATCHED</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#54401B] bg-[#1B1810] px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.04em] text-[#F5C542]">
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
              className="group relative mt-4 flex aspect-[16/9] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-5"
              style={{
                background:
                  'linear-gradient(135deg, #905FFF 0%, #6D52FF 55%, #3B2CB8 100%)',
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
            <div className="mt-4 flex min-h-[240px] flex-col justify-between rounded-2xl border border-[#332A52] bg-[#141220] p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.07em] text-[#A88BFA] uppercase">
                    <CodeIcon className="h-3.5 w-3.5" />
                    <span>Interactive Walkthrough · {course.language}</span>
                  </span>
                  <span className="text-[11.5px] text-[#57D8A9]">
                    Quiz Unlocked ✓
                  </span>
                </div>

                <p className="mt-2.5 text-[13px] leading-relaxed text-[#D4D6E2]">
                  {lesson.summary}
                </p>

                {lesson.codeSample && (
                  <pre className="mt-3.5 overflow-x-auto rounded-xl border border-[#242634] bg-[#0B0C11] p-3.5 font-mono text-[12px] leading-relaxed text-[#C4B5FD]">
                    <code>{lesson.codeSample}</code>
                  </pre>
                )}

                {lesson.videoUrl && !embedInfo && (
                  <a
                    href={lesson.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#35B6C9] underline hover:text-[#67D5E5]"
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
                className="rounded-md border border-[#262832] bg-[#171920] px-2.5 py-1 text-[11px] text-[#9A9EB0]"
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={handleMarkCompleteClick}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[12px] font-semibold transition ${
              quizUnlocked
                ? 'border border-[#173B3A] bg-[#0F2525] text-[#57D8A9] hover:bg-[#143333]'
                : 'bg-[#8E51FF] text-white shadow-[0_0_16px_rgba(142,81,255,0.3)] hover:bg-[#7C4DFF]'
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
      <div className="relative hidden w-px items-center justify-center bg-[#262238] lg:flex">
        <span
          className={`absolute flex h-8 w-8 items-center justify-center rounded-full border transition ${
            quizUnlocked
              ? 'border-[#57D8A9]/50 bg-[#0F2525] text-[#57D8A9]'
              : 'border-[#322B4A] bg-[#14141D] text-[#A78BFA]'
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
              className={`flex h-7 w-7 items-center justify-center rounded-full border text-[12px] font-bold ${
                isCompleted
                  ? 'border-[#57D8A9] bg-[#0F2525] text-[#57D8A9]'
                  : quizUnlocked
                    ? 'border-[#8E51FF] bg-[#8E51FF] text-white'
                    : 'border-[#44376A] bg-[#241D3B] text-[#C4B5FD]'
              }`}
            >
              {isCompleted ? <CheckIcon className="h-3.5 w-3.5" /> : '2'}
            </span>
            <div>
              <p className="text-[12px] font-bold tracking-[0.06em] text-white uppercase">
                Take the Quiz
              </p>
              <p className="text-[12px] text-[#6F7382]">
                {isCompleted
                  ? 'Completed — retake anytime for +10 practice XP'
                  : quizUnlocked
                    ? `Unlocked — pass ${questions.length} ${
                        questions.length === 1 ? 'question' : 'questions'
                      } for +${lesson.xpReward} XP`
                    : 'Unlocks immediately after watching the video'}
              </p>
            </div>
          </div>
        </div>

        {/* Quiz Content Area */}
        <div className="mt-4 flex flex-1 flex-col justify-between rounded-2xl border border-[#23242C] bg-[#15161C] p-6">
          {completionSummary ? (
            /* Subtle Gamified Completion State */
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#57D8A9]/40 bg-[#0F2525] text-[#57D8A9]">
                    <TrophyIcon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-[#173B3A] bg-[#0F2525] px-3 py-1 text-[12px] font-bold text-[#57D8A9]">
                    +{completionSummary.xpAwarded} XP Earned
                  </span>
                </div>

                <h3 className="mt-4 text-[20px] font-bold text-white">
                  Unit {unitNumber} Complete!
                </h3>
                <p className="mt-1 text-[13px] text-[#8B8F9E]">
                  Great job mastering <span className="text-white">{lesson.title}</span>.
                  Your progress has been saved.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {completionSummary.leveledUp && (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#54401B] bg-[#292112] px-3 py-1.5 text-[12px] font-bold text-[#FACC15]">
                      <StarIcon className="h-3.5 w-3.5" />
                      <span>Level Up! Reached Level {completionSummary.newLevel}</span>
                    </span>
                  )}

                  {completionSummary.streakIncremented && (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#4A2D18] bg-[#261810] px-3 py-1.5 text-[12px] font-bold text-[#F59E0B]">
                      <FlameIcon className="h-3.5 w-3.5" />
                      <span>{completionSummary.newStreak} Day Streak!</span>
                    </span>
                  )}

                  {nextLesson && (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#332951] bg-[#1D1732] px-3 py-1.5 text-[12px] font-semibold text-[#C4B5FD]">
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
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#A473FF] py-2.5 text-[13px] font-semibold text-white shadow-[0_0_20px_rgba(164,115,255,0.28)] transition hover:bg-[#9560FA]"
                  >
                    <span>Next Unit: {nextLesson.title}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleStartQuiz}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#292B36] bg-[#1B1D25] py-2.5 text-[13px] font-semibold text-white transition hover:border-[#3A3D4C]"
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
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#8E92A0]">
                  <span className="text-[#35B6C9] uppercase">
                    Question {questionIndex + 1} of {questions.length}
                  </span>
                  <span>+{isCompleted ? 10 : lesson.xpReward} XP</span>
                </div>

                {/* Progress dots */}
                <div className="mt-2 flex gap-1.5">
                  {questions.map((q, idx) => (
                    <div
                      key={q.id || idx}
                      className={`h-1.5 flex-1 rounded-full transition ${
                        idx < questionIndex
                          ? 'bg-[#57D8A9]'
                          : idx === questionIndex
                            ? 'bg-[#8E51FF]'
                            : 'bg-[#252732]'
                      }`}
                    />
                  ))}
                </div>

                <h4 className="mt-4 text-[15.5px] leading-snug font-bold text-white">
                  {activeQuestion.question}
                </h4>

                <div className="mt-3.5 space-y-2">
                  {activeQuestion.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx
                    const isRightAnswer = idx === activeQuestion.correctIndex

                    let optionStyle =
                      'border-[#272935] bg-[#101117] text-[#D4D6E2] hover:border-[#3E4152]'
                    if (answerState === 'correct' && isRightAnswer) {
                      optionStyle =
                        'border-[#57D8A9] bg-[#0F2724] text-[#57D8A9]'
                    } else if (answerState === 'wrong' && isSelected) {
                      optionStyle =
                        'border-rose-500/70 bg-rose-500/10 text-rose-200'
                    } else if (isSelected) {
                      optionStyle =
                        'border-[#8E51FF] bg-[#1E1734] text-white'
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
                  <p className="mt-3 rounded-xl border border-[#173B3A] bg-[#0F2525] px-3 py-2 text-[12px] text-[#57D8A9]">
                    {activeQuestion.explanation || 'Spot on! Correct answer.'}
                  </p>
                )}
              </div>

              <div className="mt-5">
                {answerState === 'correct' ? (
                  <button
                    type="button"
                    onClick={handleAdvanceQuestion}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] py-2.5 text-[13px] font-semibold text-[#061812] transition hover:bg-[#34D399]"
                  >
                    <span>
                      {questionIndex + 1 < questions.length
                        ? 'Next Question'
                        : `Complete Unit & Claim +${
                            isCompleted ? 10 : lesson.xpReward
                          } XP`}
                    </span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={selectedOption === null}
                    onClick={handleCheckAnswer}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#A473FF] py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#9560FA] disabled:cursor-not-allowed disabled:opacity-45"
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
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E535D] bg-[#0F252E] text-[#4DC4D6]">
                    <LibraryIcon className="h-[18px] w-[18px]" />
                  </div>

                  {!quizUnlocked && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#2A2C38] bg-[#191B23] px-2.5 py-1 text-[11px] font-medium text-[#7E8290]">
                      <LockIcon className="h-3 w-3" />
                      <span>Locked</span>
                    </span>
                  )}
                </div>

                <p className="mt-5 text-[10.5px] font-semibold tracking-[0.08em] text-[#35B6C9] uppercase">
                  Knowledge Check
                </p>
                <h3 className="mt-1.5 text-[20px] font-bold tracking-[-0.01em] text-white">
                  {lesson.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] text-[#7E8290]">
                  {questions.length}{' '}
                  {questions.length === 1 ? 'question' : 'questions'} covering{' '}
                  {lesson.tags.join(', ')}. Earn +{lesson.xpReward} XP upon
                  completion.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {lesson.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#272933] bg-[#1B1D24] px-2.5 py-1 text-[11.5px] text-[#9A9EB0]"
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
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#A473FF] py-2.5 text-[13px] font-semibold text-white shadow-[0_0_20px_rgba(164,115,255,0.25)] transition hover:bg-[#9560FA]"
                >
                  <span>
                    {isCompleted
                      ? 'Practice Quiz (+10 XP)'
                      : `Start Quiz (+${lesson.xpReward} XP)`}
                  </span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[#252732] bg-[#181A22] py-2.5 text-[12.5px] font-semibold text-[#6F7382]"
                >
                  <LockIcon className="h-3.5 w-3.5" />
                  <span>Watch Step 1 video to unlock quiz</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LessonWorkspace
