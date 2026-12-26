import { useState } from 'react'
import {
  CheckIcon,
  CodeIcon,
  PlusIcon,
  StarIcon,
  TrashIcon,
} from './Icons.jsx'

const ACCENT_PRESETS = [
  { label: 'Coding Green', hex: '#22C55E' },
  { label: 'Electric Cyan', hex: '#38BDF8' },
  { label: 'Warm Amber', hex: '#F59E0B' },
  { label: 'Teal Mint', hex: '#14B8A6' },
  { label: 'Sky Blue', hex: '#3B82F6' },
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

function normalizeLessonForEditor(lesson) {
  return {
    id: lesson.id,
    title: lesson.title || '',
    summary: lesson.summary || '',
    videoUrl: lesson.videoUrl || '',
    codeSample: lesson.codeSample || '',
    xpReward: Number(lesson.xpReward) || 35,
    duration: lesson.duration || '4:00',
    questions:
      Array.isArray(lesson.questions) && lesson.questions.length > 0
        ? lesson.questions.map((q) => {
            const padded = [...(q.options || [])]
            while (padded.length < 4) padded.push('')
            return {
              id: q.id,
              question: q.question || '',
              options: padded,
              correctIndex:
                typeof q.correctIndex === 'number' ? q.correctIndex : 0,
              explanation: q.explanation,
            }
          })
        : [createEmptyQuestion()],
  }
}

function AddCourseView({
  editingCourse = null,
  onCreateCourse,
  onUpdateCourse,
  onCancel,
}) {
  const isEditing = Boolean(editingCourse)
  const [title, setTitle] = useState(() => editingCourse?.title || '')
  const [language, setLanguage] = useState(() => editingCourse?.language || '')
  const [difficulty, setDifficulty] = useState(
    () => editingCourse?.difficulty || 'Beginner',
  )
  const [accentColor, setAccentColor] = useState(
    () => editingCourse?.accentColor || '#22C55E',
  )
  const [description, setDescription] = useState(
    () => editingCourse?.description || '',
  )
  const [lessons, setLessons] = useState(() =>
    editingCourse?.lessons?.length
      ? editingCourse.lessons.map(normalizeLessonForEditor)
      : [createEmptyLesson()],
  )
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
          ...(q.id ? { id: q.id } : {}),
          ...(q.explanation ? { explanation: q.explanation } : {}),
          question: q.question.trim(),
          options: pairs.map((p) => p.text),
          correctIndex: newCorrectIdx,
        }
      }),
    }))

    const payload = {
      title,
      language,
      difficulty,
      accentColor,
      description,
      lessons: normalizedLessons,
    }

    if (isEditing && onUpdateCourse) {
      onUpdateCourse(editingCourse.id, payload)
    } else {
      onCreateCourse(payload)
    }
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
        <section className="rounded-2xl border border-border-subtle bg-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.09em] text-primary uppercase">
                {isEditing ? 'Edit Custom Track' : 'Custom Skill Path Builder'}
              </p>
              <h2 className="mt-1 text-[21px] font-bold text-slate-50">
                {isEditing ? `Editing ${editingCourse.title}` : 'Course details'}
              </h2>
            </div>

            {!isEditing && (
              <button
                type="button"
                onClick={loadSampleTemplate}
                className="rounded-xl border border-border-subtle bg-elevated px-3.5 py-2 text-[12px] font-semibold text-secondary transition hover:border-secondary/60 hover:text-white"
              >
                Fill Sample (Rust)
              </button>
            )}
          </div>

          {error && (
            <div className="mt-4 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-[13px] font-medium text-rose-300">
              {error}
            </div>
          )}

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-slate-300">
                Course Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., TypeScript Mastery"
                className="h-11 w-full rounded-xl border border-border-subtle bg-inset px-3.5 text-[13.5px] text-white placeholder-slate-500 outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-slate-300">
                Coding Language / Tag *
              </label>
              <input
                type="text"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                placeholder="e.g., TypeScript, Go, Rust, SQL"
                className="h-11 w-full rounded-xl border border-border-subtle bg-inset px-3.5 text-[13.5px] text-white placeholder-slate-500 outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-slate-300">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="h-11 w-full rounded-xl border border-border-subtle bg-inset px-3.5 text-[13.5px] text-white outline-none focus:border-primary"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-slate-300">
                Color Accent
              </label>
              <div className="flex h-11 items-center gap-2.5 rounded-xl border border-border-subtle bg-inset px-3">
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
                          ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-inset'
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
              <label className="mb-1.5 block text-[12px] font-semibold text-slate-300">
                Course Summary
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What will learners build and understand in this skill path?"
                className="w-full rounded-xl border border-border-subtle bg-inset p-3.5 text-[13.5px] text-white placeholder-slate-500 outline-none focus:border-primary"
              />
            </div>
          </div>
        </section>

        {/* Lessons & Quizzes Builder */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[18px] font-bold text-slate-50">
              Skill Path Units ({lessons.length})
            </h3>
            <button
              type="button"
              onClick={addLesson}
              className="inline-flex items-center gap-1.5 rounded-xl border border-primary/35 bg-primary/15 px-3.5 py-2 text-[12.5px] font-semibold text-primary transition hover:bg-primary hover:text-[#052E16]"
            >
              <PlusIcon className="h-3.5 w-3.5" />
              <span>Add Lesson Unit</span>
            </button>
          </div>

          {lessons.map((lesson, lIdx) => (
            <div
              key={lIdx}
              className="rounded-2xl border border-border-subtle bg-surface p-6"
            >
              <div className="flex items-center justify-between border-b border-border-subtle pb-3.5">
                <span className="inline-flex items-center gap-2 text-[13px] font-bold text-primary uppercase">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-[#052E16]">
                    {lIdx + 1}
                  </span>
                  <span>Unit {lIdx + 1}</span>
                </span>

                {lessons.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeLesson(lIdx)}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-slate-400 transition hover:text-rose-400"
                  >
                    <TrashIcon className="h-3.5 w-3.5" />
                    <span>Remove Unit</span>
                  </button>
                )}
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_130px_110px]">
                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-slate-300">
                    Lesson Title *
                  </label>
                  <input
                    type="text"
                    value={lesson.title}
                    onChange={(e) =>
                      updateLessonField(lIdx, 'title', e.target.value)
                    }
                    placeholder="e.g., Generics & Type Narrowing"
                    className="h-10 w-full rounded-xl border border-border-subtle bg-inset px-3 text-[13px] text-white placeholder-slate-500 outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-slate-300">
                    XP Reward
                  </label>
                  <select
                    value={lesson.xpReward}
                    onChange={(e) =>
                      updateLessonField(lIdx, 'xpReward', Number(e.target.value))
                    }
                    className="h-10 w-full rounded-xl border border-border-subtle bg-inset px-3 text-[13px] text-amber outline-none focus:border-primary"
                  >
                    <option value={20}>+20 XP</option>
                    <option value={30}>+30 XP</option>
                    <option value={35}>+35 XP</option>
                    <option value={45}>+45 XP</option>
                    <option value={50}>+50 XP</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-slate-300">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={lesson.duration}
                    onChange={(e) =>
                      updateLessonField(lIdx, 'duration', e.target.value)
                    }
                    placeholder="4:00"
                    className="h-10 w-full rounded-xl border border-border-subtle bg-inset px-3 text-[13px] text-white placeholder-slate-500 outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-slate-300">
                    Lesson Summary *
                  </label>
                  <input
                    type="text"
                    value={lesson.summary}
                    onChange={(e) =>
                      updateLessonField(lIdx, 'summary', e.target.value)
                    }
                    placeholder="Key concepts explained in this unit..."
                    className="h-10 w-full rounded-xl border border-border-subtle bg-inset px-3 text-[13px] text-white placeholder-slate-500 outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-slate-300">
                    Video URL (optional YouTube or MP4)
                  </label>
                  <input
                    type="text"
                    value={lesson.videoUrl}
                    onChange={(e) =>
                      updateLessonField(lIdx, 'videoUrl', e.target.value)
                    }
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="h-10 w-full rounded-xl border border-border-subtle bg-inset px-3 text-[13px] text-white placeholder-slate-500 outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Quiz Questions for this Lesson */}
              <div className="mt-5 space-y-3 rounded-2xl border border-border-subtle bg-inset p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold tracking-[0.06em] text-secondary uppercase">
                    Quiz Questions ({lesson.questions.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => addQuestion(lIdx)}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-primary hover:text-emerald-300"
                  >
                    <PlusIcon className="h-3.5 w-3.5" />
                    <span>Add Question</span>
                  </button>
                </div>

                {lesson.questions.map((q, qIdx) => (
                  <div
                    key={qIdx}
                    className="rounded-xl border border-border-subtle bg-surface p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-[12px] font-semibold text-slate-200">
                        Question {qIdx + 1} *
                      </label>
                      {lesson.questions.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeQuestion(lIdx, qIdx)}
                          className="text-[11.5px] text-slate-400 hover:text-rose-400"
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
                      className="mt-1.5 h-10 w-full rounded-lg border border-border-subtle bg-inset px-3 text-[13px] text-white placeholder-slate-500 outline-none focus:border-primary"
                    />

                    <p className="mt-3 text-[11px] text-slate-400">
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
                                ? 'border-primary/60 bg-primary/15'
                                : 'border-border-subtle bg-inset'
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
                                  ? 'border-primary bg-primary text-[#052E16]'
                                  : 'border-border-strong text-slate-400 hover:border-white'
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
                              className="h-7 w-full bg-transparent text-[12.5px] text-white placeholder-slate-500 outline-none"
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
        <div className="rounded-2xl border border-border-subtle bg-surface p-6">
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] text-secondary uppercase">
            <CodeIcon className="h-3.5 w-3.5" />
            <span>Live Course Preview</span>
          </div>

          <div className="mt-4 rounded-2xl border border-border-subtle bg-inset p-5">
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex h-11 min-w-[44px] items-center justify-center rounded-xl px-2.5 text-[14px] font-extrabold"
                style={{
                  backgroundColor: `${accentColor}20`,
                  border: `1px solid ${accentColor}50`,
                  color: accentColor,
                }}
              >
                {previewBadge}
              </span>

              <span className="rounded-full border border-border-subtle bg-surface px-2.5 py-1 text-[11px] font-semibold text-slate-300">
                {difficulty}
              </span>
            </div>

            <h3 className="mt-3.5 text-[19px] font-bold text-slate-50">
              {title.trim() || 'Untitled Coding Track'}
            </h3>
            <p className="mt-1 text-[12.5px] leading-relaxed text-slate-400">
              {description.trim() ||
                `Custom ${
                  language.trim() || 'Coding'
                } path with interactive lessons and knowledge checks.`}
            </p>

            <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-3.5 text-[12px]">
              <span className="text-slate-400">
                {lessons.length} {lessons.length === 1 ? 'unit' : 'units'}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-amber">
                <StarIcon className="h-3.5 w-3.5" />
                <span>+{totalXp} Total XP</span>
              </span>
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[13.5px] font-bold text-[#052E16] shadow-[0_4px_0_#15803D] transition hover:bg-primary-hover active:translate-y-0.5"
            >
              <PlusIcon className="h-4 w-4" />
              <span>
                {isEditing ? 'Save Changes' : 'Save & Enroll Course'}
              </span>
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="h-10 w-full rounded-xl border border-border-subtle bg-elevated text-[13px] font-medium text-slate-300 transition hover:text-white"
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
