import { useState } from 'react'
import {
  CheckIcon,
  CodeIcon,
  PlusIcon,
  StarIcon,
  TrashIcon,
} from './Icons.jsx'

const ACCENT_PRESETS = [
  { label: 'Royal Purple', hex: '#8E51FF' },
  { label: 'Cyber Cyan', hex: '#35B6C9' },
  { label: 'Emerald Mint', hex: '#10B981' },
  { label: 'Amber Gold', hex: '#F59E0B' },
  { label: 'Electric Blue', hex: '#3B82F6' },
  { label: 'Coral Rose', hex: '#F43F5E' },
]

function createEmptyQuestion() {
  return {
    question: '',
    options: ['', '', '', ''],
    correctIndex: 0,
  }
}

function createEmptyLesson() {
  return {
    title: '',
    summary: '',
    videoUrl: '',
    xpReward: 35,
    duration: '4:00',
    questions: [createEmptyQuestion()],
  }
}

function AddCourseView({ onCreateCourse, onCancel }) {
  const [title, setTitle] = useState('')
  const [language, setLanguage] = useState('')
  const [difficulty, setDifficulty] = useState('Beginner')
  const [accentColor, setAccentColor] = useState('#8E51FF')
  const [description, setDescription] = useState('')
  const [lessons, setLessons] = useState([createEmptyLesson()])
  const [error, setError] = useState('')

  const updateLessonField = (lessonIdx, field, value) => {
    setLessons((prev) =>
      prev.map((l, idx) => (idx === lessonIdx ? { ...l, [field]: value } : l)),
    )
  }

  const addLesson = () => {
    setLessons((prev) => [...prev, createEmptyLesson()])
  }

  const removeLesson = (lessonIdx) => {
    if (lessons.length <= 1) return
    setLessons((prev) => prev.filter((_, idx) => idx !== lessonIdx))
  }

  const addQuestion = (lessonIdx) => {
    setLessons((prev) =>
      prev.map((l, idx) =>
        idx === lessonIdx
          ? { ...l, questions: [...l.questions, createEmptyQuestion()] }
          : l,
      ),
    )
  }

  const removeQuestion = (lessonIdx, qIdx) => {
    setLessons((prev) =>
      prev.map((l, idx) => {
        if (idx !== lessonIdx || l.questions.length <= 1) return l
        return {
          ...l,
          questions: l.questions.filter((_, i) => i !== qIdx),
        }
      }),
    )
  }

  const updateQuestionPrompt = (lessonIdx, qIdx, value) => {
    setLessons((prev) =>
      prev.map((l, idx) => {
        if (idx !== lessonIdx) return l
        return {
          ...l,
          questions: l.questions.map((q, i) =>
            i === qIdx ? { ...q, question: value } : q,
          ),
        }
      }),
    )
  }

  const updateQuestionOption = (lessonIdx, qIdx, optIdx, value) => {
    setLessons((prev) =>
      prev.map((l, idx) => {
        if (idx !== lessonIdx) return l
        return {
          ...l,
          questions: l.questions.map((q, i) => {
            if (i !== qIdx) return q
            const nextOpts = [...q.options]
            nextOpts[optIdx] = value
            return { ...q, options: nextOpts }
          }),
        }
      }),
    )
  }

  const updateCorrectAnswer = (lessonIdx, qIdx, correctIndex) => {
    setLessons((prev) =>
      prev.map((l, idx) => {
        if (idx !== lessonIdx) return l
        return {
          ...l,
          questions: l.questions.map((q, i) =>
            i === qIdx ? { ...q, correctIndex } : q,
          ),
        }
      }),
    )
  }

  const loadSampleTemplate = () => {
    setTitle('Rust Ownership & Safety')
    setLanguage('Rust')
    setDifficulty('Intermediate')
    setAccentColor('#F43F5E')
    setDescription(
      'Learn zero-cost memory safety with Rust ownership rules, borrowing, slices, and pattern matching.',
    )
    setLessons([
      {
        title: 'Ownership & Move Semantics',
        summary:
          'Understand how Rust manages heap values through a single owner without needing a garbage collector.',
        videoUrl: '',
        xpReward: 35,
        duration: '4:15',
        questions: [
          {
            question: 'How many owners can a value in Rust have at one time?',
            options: ['Zero', 'Exactly one', 'Up to two', 'Unlimited'],
            correctIndex: 1,
          },
        ],
      },
      {
        title: 'References & Borrowing',
        summary:
          'Pass data without transferring ownership using immutable (&T) and mutable (&mut T) references.',
        videoUrl: '',
        xpReward: 45,
        duration: '5:00',
        questions: [
          {
            question: 'Which borrowing rule does the Rust compiler enforce?',
            options: [
              'Unlimited mutable references simultaneously',
              'Either one mutable reference OR any number of immutable references',
              'References outlive their owner',
              'Mutable references require unsafe blocks',
            ],
            correctIndex: 1,
          },
        ],
      },
    ])
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!title.trim()) {
      setError('Please enter a course title.')
      return
    }
    if (!language.trim()) {
      setError('Please enter a coding language or tag (e.g., TypeScript, Rust, Go).')
      return
    }

    for (let i = 0; i < lessons.length; i += 1) {
      const lesson = lessons[i]
      if (!lesson.title.trim()) {
        setError(`Unit ${i + 1} needs a lesson title.`)
        return
      }
      if (!lesson.summary.trim() && !lesson.videoUrl.trim()) {
        setError(`Unit ${i + 1} needs a summary or video URL.`)
        return
      }
      for (let q = 0; q < lesson.questions.length; q += 1) {
        const question = lesson.questions[q]
        if (!question.question.trim()) {
          setError(`Unit ${i + 1}, Question ${q + 1} needs a prompt.`)
          return
        }
        const filledOptions = question.options.filter((o) => o.trim().length > 0)
        if (filledOptions.length < 2) {
          setError(
            `Unit ${i + 1}, Question ${q + 1} needs at least 2 multiple-choice options.`,
          )
          return
        }
        if (!question.options[question.correctIndex]?.trim()) {
          setError(
            `Unit ${i + 1}, Question ${q + 1}: the selected correct option cannot be blank.`,
          )
          return
        }
      }
    }

    // Normalize any empty trailing options while preserving correctIndex mapping
    const normalizedLessons = lessons.map((l) => ({
      ...l,
      summary:
        l.summary.trim() ||
        `Video walkthrough covering ${l.title.trim()} in ${language.trim()}.`,
      questions: l.questions.map((q) => {
        const pairs = q.options
          .map((text, idx) => ({ text: text.trim(), isCorrect: idx === q.correctIndex }))
          .filter((item) => item.text.length > 0)
        const newCorrectIdx = Math.max(
          0,
          pairs.findIndex((p) => p.isCorrect),
        )
        return {
          question: q.question.trim(),
          options: pairs.map((p) => p.text),
          correctIndex: newCorrectIdx,
        }
      }),
    }))

    onCreateCourse({
      title,
      language,
      difficulty,
      accentColor,
      description,
      lessons: normalizedLessons,
    })
  }

  const totalXp = lessons.reduce(
    (sum, l) => sum + (Number(l.xpReward) || 35),
    0,
  )
  const previewBadge = language.trim()
    ? language.trim().length <= 3
      ? language.trim().toUpperCase()
      : language.trim().slice(0, 2).toUpperCase()
    : 'CD'

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-6 xl:grid-cols-[1.45fr_0.85fr] xl:items-start"
    >
      {/* Left Form Builder */}
      <div className="space-y-6">
        {/* Course Metadata Card */}
        <section className="rounded-2xl border border-[#24252A] bg-[#111218] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D1E25] pb-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.09em] text-[#9F7EF6] uppercase">
                Custom Skill Path Builder
              </p>
              <h2 className="mt-1 text-[21px] font-bold text-white">
                Course details
              </h2>
            </div>

            <button
              type="button"
              onClick={loadSampleTemplate}
              className="rounded-xl border border-[#322B4A] bg-[#1B172B] px-3.5 py-2 text-[12px] font-semibold text-[#DDD6FE] transition hover:border-[#8E51FF]/60 hover:text-white"
            >
              Fill Sample (Rust)
            </button>
          </div>

          {error && (
            <div className="mt-4 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-[13px] font-medium text-rose-300">
              {error}
            </div>
          )}

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-[#B4B8C5]">
                Course Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., TypeScript Mastery"
                className="h-11 w-full rounded-xl border border-[#262832] bg-[#15171D] px-3.5 text-[13.5px] text-white placeholder-[#666A78] outline-none focus:border-[#8E51FF]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-[#B4B8C5]">
                Coding Language / Tag *
              </label>
              <input
                type="text"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                placeholder="e.g., TypeScript, Go, Rust, SQL"
                className="h-11 w-full rounded-xl border border-[#262832] bg-[#15171D] px-3.5 text-[13.5px] text-white placeholder-[#666A78] outline-none focus:border-[#8E51FF]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-[#B4B8C5]">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#262832] bg-[#15171D] px-3.5 text-[13.5px] text-white outline-none focus:border-[#8E51FF]"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-[#B4B8C5]">
                Color Accent
              </label>
              <div className="flex h-11 items-center gap-2.5 rounded-xl border border-[#262832] bg-[#15171D] px-3">
                {ACCENT_PRESETS.map((preset) => {
                  const selected = accentColor === preset.hex
                  return (
                    <button
                      key={preset.hex}
                      type="button"
                      title={preset.label}
                      onClick={() => setAccentColor(preset.hex)}
                      className={`flex h-6 w-6 items-center justify-center rounded-full transition ${
                        selected
                          ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#15171D]'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: preset.hex }}
                    >
                      {selected && (
                        <CheckIcon className="h-3.5 w-3.5 text-white" />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[12px] font-semibold text-[#B4B8C5]">
                Course Summary
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What will learners build and understand in this skill path?"
                className="w-full rounded-xl border border-[#262832] bg-[#15171D] p-3.5 text-[13.5px] text-white placeholder-[#666A78] outline-none focus:border-[#8E51FF]"
              />
            </div>
          </div>
        </section>

        {/* Lessons & Quizzes Builder */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[18px] font-bold text-white">
              Skill Path Units ({lessons.length})
            </h3>
            <button
              type="button"
              onClick={addLesson}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#8E51FF]/20 px-3.5 py-2 text-[12.5px] font-semibold text-[#DDD6FE] transition hover:bg-[#8E51FF] hover:text-white"
            >
              <PlusIcon className="h-3.5 w-3.5" />
              <span>Add Lesson Unit</span>
            </button>
          </div>

          {lessons.map((lesson, lIdx) => (
            <div
              key={lIdx}
              className="rounded-2xl border border-[#24252A] bg-[#111218] p-6"
            >
              <div className="flex items-center justify-between border-b border-[#1D1E25] pb-3.5">
                <span className="inline-flex items-center gap-2 text-[13px] font-bold text-[#C4B5FD] uppercase">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#8E51FF] text-[11px] text-white">
                    {lIdx + 1}
                  </span>
                  <span>Unit {lIdx + 1}</span>
                </span>

                {lessons.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeLesson(lIdx)}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-[#7E8290] transition hover:text-rose-400"
                  >
                    <TrashIcon className="h-3.5 w-3.5" />
                    <span>Remove Unit</span>
                  </button>
                )}
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_130px_110px]">
                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-[#B4B8C5]">
                    Lesson Title *
                  </label>
                  <input
                    type="text"
                    value={lesson.title}
                    onChange={(e) =>
                      updateLessonField(lIdx, 'title', e.target.value)
                    }
                    placeholder="e.g., Generics & Type Narrowing"
                    className="h-10 w-full rounded-xl border border-[#262832] bg-[#15171D] px-3 text-[13px] text-white placeholder-[#666A78] outline-none focus:border-[#8E51FF]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-[#B4B8C5]">
                    XP Reward
                  </label>
                  <select
                    value={lesson.xpReward}
                    onChange={(e) =>
                      updateLessonField(lIdx, 'xpReward', Number(e.target.value))
                    }
                    className="h-10 w-full rounded-xl border border-[#262832] bg-[#15171D] px-3 text-[13px] text-[#57D8A9] outline-none focus:border-[#8E51FF]"
                  >
                    <option value={20}>+20 XP</option>
                    <option value={30}>+30 XP</option>
                    <option value={35}>+35 XP</option>
                    <option value={45}>+45 XP</option>
                    <option value={50}>+50 XP</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-[#B4B8C5]">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={lesson.duration}
                    onChange={(e) =>
                      updateLessonField(lIdx, 'duration', e.target.value)
                    }
                    placeholder="4:00"
                    className="h-10 w-full rounded-xl border border-[#262832] bg-[#15171D] px-3 text-[13px] text-white placeholder-[#666A78] outline-none focus:border-[#8E51FF]"
                  />
                </div>
              </div>

              <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-[#B4B8C5]">
                    Lesson Summary *
                  </label>
                  <input
                    type="text"
                    value={lesson.summary}
                    onChange={(e) =>
                      updateLessonField(lIdx, 'summary', e.target.value)
                    }
                    placeholder="Key concepts explained in this unit..."
                    className="h-10 w-full rounded-xl border border-[#262832] bg-[#15171D] px-3 text-[13px] text-white placeholder-[#666A78] outline-none focus:border-[#8E51FF]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-[#B4B8C5]">
                    Video URL (optional YouTube or MP4)
                  </label>
                  <input
                    type="text"
                    value={lesson.videoUrl}
                    onChange={(e) =>
                      updateLessonField(lIdx, 'videoUrl', e.target.value)
                    }
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="h-10 w-full rounded-xl border border-[#262832] bg-[#15171D] px-3 text-[13px] text-white placeholder-[#666A78] outline-none focus:border-[#8E51FF]"
                  />
                </div>
              </div>

              {/* Quiz Questions for this Lesson */}
              <div className="mt-5 space-y-3 rounded-2xl border border-[#20222B] bg-[#0D0E14] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold tracking-[0.06em] text-[#35B6C9] uppercase">
                    Quiz Questions ({lesson.questions.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => addQuestion(lIdx)}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#A473FF] hover:text-[#C4B5FD]"
                  >
                    <PlusIcon className="h-3.5 w-3.5" />
                    <span>Add Question</span>
                  </button>
                </div>

                {lesson.questions.map((q, qIdx) => (
                  <div
                    key={qIdx}
                    className="rounded-xl border border-[#22242F] bg-[#14151D] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-[12px] font-semibold text-[#D4D6E2]">
                        Question {qIdx + 1} *
                      </label>
                      {lesson.questions.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeQuestion(lIdx, qIdx)}
                          className="text-[11.5px] text-[#7E8290] hover:text-rose-400"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <input
                      type="text"
                      value={q.question}
                      onChange={(e) =>
                        updateQuestionPrompt(lIdx, qIdx, e.target.value)
                      }
                      placeholder="e.g., Which keyword defines an immutable binding?"
                      className="mt-1.5 h-10 w-full rounded-lg border border-[#272936] bg-[#0E0F15] px-3 text-[13px] text-white placeholder-[#666A78] outline-none focus:border-[#8E51FF]"
                    />

                    <p className="mt-3 text-[11px] text-[#7E8290]">
                      Enter options and click the radio badge on the correct answer:
                    </p>

                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        const isCorrect = q.correctIndex === optIdx
                        return (
                          <div
                            key={optIdx}
                            className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 ${
                              isCorrect
                                ? 'border-[#57D8A9]/60 bg-[#0F2525]/60'
                                : 'border-[#262834] bg-[#0E0F15]'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                updateCorrectAnswer(lIdx, qIdx, optIdx)
                              }
                              title="Mark as correct answer"
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold transition ${
                                isCorrect
                                  ? 'border-[#57D8A9] bg-[#57D8A9] text-[#071A15]'
                                  : 'border-[#3C3F4E] text-[#7E8290] hover:border-white'
                              }`}
                            >
                              {isCorrect ? '✓' : String.fromCharCode(65 + optIdx)}
                            </button>
                            <input
                              type="text"
                              value={opt}
                              onChange={(e) =>
                                updateQuestionOption(
                                  lIdx,
                                  qIdx,
                                  optIdx,
                                  e.target.value,
                                )
                              }
                              placeholder={`Option ${String.fromCharCode(
                                65 + optIdx,
                              )}`}
                              className="h-7 w-full bg-transparent text-[12.5px] text-white placeholder-[#5D6170] outline-none"
                            />
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>

      {/* Right Sticky Preview & Save Card */}
      <aside className="space-y-4 xl:sticky xl:top-[95px]">
        <div className="rounded-2xl border border-[#24252A] bg-[#111218] p-6">
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] text-[#9F7EF6] uppercase">
            <CodeIcon className="h-3.5 w-3.5" />
            <span>Live Course Preview</span>
          </div>

          <div className="mt-4 rounded-2xl border border-[#262834] bg-[#15161D] p-5">
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex h-11 min-w-[44px] items-center justify-center rounded-xl px-2.5 text-[14px] font-extrabold"
                style={{
                  backgroundColor: `${accentColor}24`,
                  border: `1px solid ${accentColor}66`,
                  color: accentColor,
                }}
              >
                {previewBadge}
              </span>

              <span className="rounded-full border border-[#272933] bg-[#101117] px-2.5 py-1 text-[11px] font-semibold text-[#9A9EB0]">
                {difficulty}
              </span>
            </div>

            <h3 className="mt-3.5 text-[19px] font-bold text-white">
              {title.trim() || 'Untitled Coding Track'}
            </h3>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[#7E8290]">
              {description.trim() ||
                `Custom ${
                  language.trim() || 'Coding'
                } path with interactive lessons and knowledge checks.`}
            </p>

            <div className="mt-4 flex items-center justify-between border-t border-[#20222B] pt-3.5 text-[12px]">
              <span className="text-[#8E92A0]">
                {lessons.length} {lessons.length === 1 ? 'unit' : 'units'}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#FACC15]">
                <StarIcon className="h-3.5 w-3.5" />
                <span>+{totalXp} Total XP</span>
              </span>
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#A473FF] text-[13.5px] font-semibold text-white shadow-[0_0_24px_rgba(164,115,255,0.28)] transition hover:bg-[#9560FA]"
            >
              <PlusIcon className="h-4 w-4" />
              <span>Save &amp; Enroll Course</span>
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="h-10 w-full rounded-xl border border-[#262832] bg-[#161820] text-[13px] font-medium text-[#8E92A0] transition hover:text-white"
            >
              Cancel
            </button>
          </div>
        </div>
      </aside>
    </form>
  )
}

export default AddCourseView
