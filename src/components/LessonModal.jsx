import { CloseIcon } from './Icons.jsx'
import LessonWorkspace from './LessonWorkspace.jsx'

// Modal overlay so users can launch any unlocked lesson directly from My Courses, Library, or Search.
function LessonModal({
  isOpen,
  course,
  lesson,
  watchedLessonIds,
  completedLessonIds,
  onClose,
  onMarkWatched,
  onCompleteQuiz,
  onSelectLesson,
}) {
  if (!isOpen || !course || !lesson) return null

  const lessonIndex = course.lessons.findIndex((l) => l.id === lesson.id)
  const unitNumber = lessonIndex >= 0 ? lessonIndex + 1 : 1
  const nextLesson =
    lessonIndex >= 0 ? course.lessons[lessonIndex + 1] || null : null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative my-auto w-full max-w-[1040px] rounded-3xl border border-border-subtle bg-surface p-6 shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:p-7">
        <div className="flex items-center justify-between gap-4 border-b border-border-subtle pb-4">
          <div className="flex items-center gap-3">
            <span
              className="inline-flex h-9 min-w-[36px] items-center justify-center rounded-xl px-2.5 text-[12px] font-extrabold"
              style={{
                backgroundColor: `${course.accentColor}20`,
                border: `1px solid ${course.accentColor}50`,
                color: course.accentColor,
              }}
            >
              {course.badge}
            </span>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.08em] text-secondary uppercase">
                {course.language} · Unit {unitNumber} of {course.lessons.length}
              </p>
              <h3 className="text-[18px] font-bold text-slate-50">
                {lesson.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lesson workspace"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-elevated text-slate-400 transition hover:border-border-strong hover:text-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <LessonWorkspace
          course={course}
          lesson={lesson}
          unitNumber={unitNumber}
          isWatched={watchedLessonIds.includes(lesson.id)}
          isCompleted={completedLessonIds.includes(lesson.id)}
          nextLesson={nextLesson}
          onMarkWatched={onMarkWatched}
          onCompleteQuiz={onCompleteQuiz}
          onSelectLesson={onSelectLesson}
        />
      </div>
    </div>
  )
}

export default LessonModal
