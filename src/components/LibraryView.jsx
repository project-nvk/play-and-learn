import { useState } from 'react'
import {
  ArrowRightIcon,
  CheckIcon,
  PlusIcon,
  StarIcon,
  TrashIcon,
} from './Icons.jsx'
import { getCourseProgress } from '../services/db.ts'

function LibraryView({
  allCourses,
  enrolledCourseIds,
  completedLessonIds,
  searchQuery,
  onEnroll,
  onUnenroll,
  onOpenCoursePath,
  onOpenLesson,
  onDeleteCustomCourse,
  onNavigateAddCourse,
}) {
  const [difficultyFilter, setDifficultyFilter] = useState('All')

  const enrolledSet = new Set(enrolledCourseIds)
  const query = searchQuery.trim().toLowerCase()

  const filteredCourses = allCourses.filter((course) => {
    if (
      difficultyFilter !== 'All' &&
      course.difficulty !== difficultyFilter
    ) {
      return false
    }
    if (!query) return true
    return (
      course.title.toLowerCase().includes(query) ||
      course.language.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query) ||
      course.lessons.some(
        (l) =>
          l.title.toLowerCase().includes(query) ||
          l.summary.toLowerCase().includes(query),
      )
    )
  })

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#24252A] bg-[#111218] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1D1E25] pb-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.09em] text-[#35B6C9] uppercase">
              Course Catalog & Syllabus
            </p>
            <h2 className="mt-1 text-[22px] font-bold tracking-[-0.015em] text-white">
              Coding Language Library
            </h2>
            <p className="mt-1 text-[13px] text-[#7E8290]">
              Browse built-in and custom language tracks, inspect unit syllabi, and enroll or jump in directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setDifficultyFilter(level)}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition ${
                  difficultyFilter === level
                    ? 'bg-[#8E51FF] text-white shadow-[0_0_16px_rgba(142,81,255,0.3)]'
                    : 'border border-[#262832] bg-[#18191F] text-[#8E92A0] hover:border-[#3A3D4C] hover:text-white'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[#262832] p-8 text-center">
            <p className="text-[15px] font-semibold text-white">
              No courses match your current filters.
            </p>
            <button
              type="button"
              onClick={onNavigateAddCourse}
              className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#A473FF] hover:text-[#C4B5FD]"
            >
              <PlusIcon className="h-3.5 w-3.5" />
              <span>Create a custom coding course instead</span>
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            {filteredCourses.map((course) => {
              const isEnrolled = enrolledSet.has(course.id)
              const progress = getCourseProgress(course, completedLessonIds)

              return (
                <div
                  key={course.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#23242C] bg-[#15161C] p-6 transition hover:border-[#34304A]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className="inline-flex h-11 min-w-[44px] items-center justify-center rounded-xl px-2.5 text-[14px] font-extrabold"
                          style={{
                            backgroundColor: `${course.accentColor}22`,
                            border: `1px solid ${course.accentColor}55`,
                            color: course.accentColor,
                          }}
                        >
                          {course.badge}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-[18px] font-bold text-white">
                              {course.title}
                            </h3>
                            {course.isCustom && (
                              <span className="rounded-full border border-[#8E51FF]/40 bg-[#8E51FF]/15 px-2 py-0.5 text-[10px] font-semibold text-[#C4B5FD]">
                                Custom
                              </span>
                            )}
                          </div>
                          <p className="text-[12px] text-[#7E8290]">
                            {course.language} · {course.difficulty} ·{' '}
                            {course.lessons.length} units
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-full border border-[#493A19] bg-[#292316] px-2.5 py-1 text-[11px] font-semibold text-[#FACC15]">
                        <StarIcon className="h-3 w-3" />
                        <span>{progress.totalXp} XP</span>
                      </span>
                    </div>

                    <p className="mt-3.5 text-[13px] leading-relaxed text-[#8B8F9E]">
                      {course.description}
                    </p>

                    {/* Unit Syllabus Preview */}
                    <div className="mt-4 space-y-1.5 rounded-xl border border-[#20222B] bg-[#101116] p-3">
                      {course.lessons.map((lesson, idx) => {
                        const done = completedLessonIds.includes(lesson.id)
                        return (
                          <div
                            key={lesson.id}
                            className="flex items-center justify-between gap-2 text-[12px]"
                          >
                            <span className="flex min-w-0 items-center gap-2 truncate">
                              <span
                                className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                                  done
                                    ? 'bg-[#57D8A9]/20 text-[#57D8A9]'
                                    : 'bg-[#1D1F28] text-[#7E8290]'
                                }`}
                              >
                                {done ? (
                                  <CheckIcon className="h-2.5 w-2.5" />
                                ) : (
                                  idx + 1
                                )}
                              </span>
                              <span
                                className={`truncate ${
                                  done ? 'text-[#9A9EB0]' : 'text-[#D4D6E2]'
                                }`}
                              >
                                {lesson.title}
                              </span>
                            </span>
                            <span className="shrink-0 text-[11px] text-[#6F7382]">
                              +{lesson.xpReward} XP
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Enrollment & Open Actions */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-2">
                    {isEnrolled ? (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            if (progress.nextLesson) {
                              onOpenLesson(course.id, progress.nextLesson.id)
                            } else {
                              onOpenCoursePath(course.id)
                            }
                          }}
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#A473FF] px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#9560FA]"
                        >
                          <span>
                            {progress.isCourseComplete
                              ? 'Review Skill Path'
                              : 'Continue Next Unit'}
                          </span>
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenCoursePath(course.id)}
                          className="rounded-xl border border-[#2A2C38] bg-[#1B1D24] px-3.5 py-2.5 text-[12.5px] font-semibold text-[#D4D6E2] transition hover:border-[#3D4052] hover:text-white"
                        >
                          Path ({progress.percentage}%)
                        </button>

                        <button
                          type="button"
                          onClick={() => onUnenroll(course.id)}
                          className="rounded-xl border border-[#262832] bg-[#121318] px-3 py-2.5 text-[12px] font-medium text-[#7E8290] transition hover:border-rose-500/40 hover:text-rose-300"
                        >
                          Unenroll
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onEnroll(course.id)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#8E51FF]/50 bg-[#22193B] px-4 py-2.5 text-[13px] font-semibold text-[#EDE9FE] transition hover:bg-[#8E51FF] hover:text-white"
                      >
                        <PlusIcon className="h-3.5 w-3.5" />
                        <span>Enroll in {course.language}</span>
                      </button>
                    )}

                    {course.isCustom && (
                      <button
                        type="button"
                        onClick={() => onDeleteCustomCourse(course.id)}
                        title="Delete custom course"
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#262832] bg-[#121318] text-[#7E8290] transition hover:border-rose-500/40 hover:text-rose-300"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}

export default LibraryView
