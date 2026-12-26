// LocalStorage-backed progression helpers for the interactive Learning Path node map.

const STORAGE_PREFIX = 'play_and_learn_path_progress_v1:'

function getStorageKey(courseId) {
  return `${STORAGE_PREFIX}${courseId}`
}

export function getDefaultCompletedIds(course) {
  if (!course?.chapters) return []
  return course.chapters.flatMap((chapter) =>
    chapter.lessons
      .filter((lesson) => lesson.status === 'completed')
      .map((lesson) => lesson.id),
  )
}

export function loadPathCompletedIds(course) {
  const defaults = getDefaultCompletedIds(course)
  if (!course?.id || typeof window === 'undefined') return defaults

  try {
    const raw = window.localStorage.getItem(getStorageKey(course.id))
    if (!raw) return defaults
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return defaults
    // Keep only valid lesson IDs belonging to this course
    const validIds = new Set(
      course.chapters.flatMap((ch) => ch.lessons.map((l) => l.id)),
    )
    return parsed.filter((id) => typeof id === 'string' && validIds.has(id))
  } catch {
    return defaults
  }
}

export function savePathCompletedIds(courseId, completedIds) {
  if (!courseId || typeof window === 'undefined') return
  try {
    window.localStorage.setItem(
      getStorageKey(courseId),
      JSON.stringify(Array.from(new Set(completedIds))),
    )
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function clearPathProgress(course) {
  const defaults = getDefaultCompletedIds(course)
  if (course?.id && typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(getStorageKey(course.id))
    } catch {
      // Ignore storage errors gracefully
    }
  }
  return defaults
}

/**
 * Derives live node status, unlock state, and prerequisite title for every lesson
 * across a course's chapters based on completedIds.
 */
export function resolveCourseWithProgress(
  course,
  completedIds,
  unlockAll = false,
) {
  const completedSet = new Set(completedIds)
  let assignedCurrent = false
  let previousLesson = null

  const chapters = course.chapters.map((chapter) => {
    const lessons = chapter.lessons.map((lesson) => {
      const isCompleted = completedSet.has(lesson.id)
      const prerequisiteTitle = previousLesson ? previousLesson.title : null

      let status = 'locked'
      let isUnlocked = false

      if (isCompleted) {
        status = 'completed'
        isUnlocked = true
      } else if (!assignedCurrent) {
        status = 'current'
        isUnlocked = true
        assignedCurrent = true
      } else if (unlockAll) {
        status =
          lesson.type === 'quiz'
            ? 'quiz'
            : lesson.type === 'challenge'
              ? 'challenge'
              : 'unlocked'
        isUnlocked = true
      } else {
        status = 'locked'
        isUnlocked = false
      }

      previousLesson = lesson

      return {
        ...lesson,
        baseType: lesson.type || 'lesson',
        status,
        isUnlocked,
        isCompleted,
        isCurrent: status === 'current',
        prerequisiteTitle,
      }
    })

    return {
      ...chapter,
      lessons,
    }
  })

  return {
    ...course,
    chapters,
  }
}

export function getCoursePathStats(course, completedIds) {
  const allLessons = course.chapters.flatMap((ch) => ch.lessons)
  const totalSteps = allLessons.length
  const completedSet = new Set(completedIds)
  const completedSteps = allLessons.filter((l) => completedSet.has(l.id)).length
  const progressPercent =
    totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0
  return { totalSteps, completedSteps, progressPercent }
}
