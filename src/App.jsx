import { useMemo, useState } from 'react'
import AuthScreen from './components/AuthScreen.jsx'
import Sidebar from './components/Sidebar.jsx'
import TopBar from './components/TopBar.jsx'
import StatsRow from './components/StatsRow.jsx'
import LearningPath from './components/LearningPath.jsx'
import DailyTasks from './components/DailyTasks.jsx'
import StudyProgress from './components/StudyProgress.jsx'
import MyCoursesView from './components/MyCoursesView.jsx'
import AddCourseView from './components/AddCourseView.jsx'
import ProgressView from './components/ProgressView.jsx'
import LibraryView from './components/LibraryView.jsx'
import LessonModal from './components/LessonModal.jsx'
import Basics from './pages/Basics.tsx'
import CoursePathView from './components/learning-path/CoursePathView.jsx'
import CourseSelectionView from './components/learning-path/CourseSelectionView.jsx'
import { learningPathCourses } from './data/pathCourses.js'
import { resolveBasicsLanguageId } from './data/languageBasics.ts'
import { PlusIcon, RouteIcon } from './components/Icons.jsx'
import {
  db,
  getCourseProgress,
  getLocalDateKey,
} from './services/db.ts'

const navLabels = {
  overview: 'Overview',
  path: 'Learning Path',
  courses: 'My Courses',
  basics: 'Basics',
  'add-course': 'Add Course',
  progress: 'Progress',
  library: 'Library',
}

function getTimeGreeting(date = new Date()) {
  const hour = date.getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function formatLiveDate(date = new Date()) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

function App() {
  const [user, setUser] = useState(() => db.getCurrentUser())
  const [activeNav, setActiveNav] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  // Selected course & lesson state for Home Learning Path and My Courses
  const [selectedCourseId, setSelectedCourseId] = useState('c-lang')
  const [selectedHomeLessonId, setSelectedHomeLessonId] = useState(null)
  const [basicsLanguageId, setBasicsLanguageId] = useState('c')
  const [selectedPathCourseId, setSelectedPathCourseId] = useState(null)

  // Modal lesson player when launching a unit from My Courses / Library / Analytics
  const [modalTarget, setModalTarget] = useState(null) // { courseId, lessonId } | null
  const [toastMessage, setToastMessage] = useState('')

  const showToast = (msg) => {
    setToastMessage(msg)
    window.clearTimeout(window.__palToastTimer)
    window.__palToastTimer = window.setTimeout(() => {
      setToastMessage('')
    }, 3500)
  }

  // Auth handlers
  const handleSignIn = (credentials) => {
    const res = db.signIn(credentials)
    if (res.user) {
      setUser(res.user)
      setActiveNav('overview')
    }
    return res
  }

  const handleSignUp = (payload) => {
    const res = db.signUp(payload)
    if (res.user) {
      setUser(res.user)
      setActiveNav('overview')
    }
    return res
  }

  const handleDemoLogin = () => {
    const demoUser = db.signInAsDemo()
    setUser(demoUser)
    setActiveNav('overview')
  }

  const handleLogout = () => {
    db.signOut()
    setUser(null)
    setModalTarget(null)
    setSearchQuery('')
  }

  const handleUpdateName = (newName) => {
    if (!user) return
    const updated = db.updateProfileName(user.id, newName)
    if (updated) {
      setUser(updated)
      showToast('Profile name updated.')
    }
  }

  // Derived courses & gamification data
  const allCourses = useMemo(
    () => (user ? db.getAllCourses(user) : []),
    [user],
  )
  const enrolledCourses = useMemo(
    () => (user ? db.getEnrolledCourses(user) : []),
    [user],
  )

  const todayKey = getLocalDateKey()
  const xpToday = useMemo(() => {
    if (!user?.xpHistory) return 0
    return user.xpHistory
      .filter((entry) => entry.dateKey === todayKey)
      .reduce((sum, entry) => sum + entry.xpEarned, 0)
  }, [user, todayKey])

  // Find the first uncompleted unlocked lesson across enrolled courses for the Overview hero pick
  const nextUpItem = useMemo(() => {
    for (const course of enrolledCourses) {
      const prog = getCourseProgress(course, user?.completedLessonIds || [])
      if (!prog.isCourseComplete && prog.nextLesson) {
        return { course, lesson: prog.nextLesson }
      }
    }
    return null
  }, [enrolledCourses, user?.completedLessonIds])

  // Course & Lesson interaction handlers
  const handleEnroll = (courseId) => {
    if (!user) return
    const updated = db.enrollCourse(user.id, courseId)
    if (updated) {
      setUser(updated)
      setSelectedCourseId(courseId)
      const course = allCourses.find((c) => c.id === courseId)
      showToast(`Enrolled in ${course?.language || 'course'}!`)
    }
  }

  const handleUnenroll = (courseId) => {
    if (!user) return
    const course = allCourses.find((c) => c.id === courseId)
    const updated = db.unenrollCourse(user.id, courseId)
    if (updated) {
      setUser(updated)
      if (selectedCourseId === courseId) {
        setSelectedCourseId(updated.enrolledCourseIds[0] || '')
      }
      showToast(`Unenrolled from ${course?.language || 'course'}.`)
    }
  }

  const handleCreateCourse = (courseInput) => {
    if (!user) return
    const result = db.addCustomCourse(user.id, courseInput)
    if (result) {
      setUser(result.user)
      setSelectedCourseId(result.course.id)
      setSelectedHomeLessonId(result.course.lessons[0]?.id || null)
      setActiveNav('courses')
      showToast(`Created & enrolled in "${result.course.title}"!`)
    }
  }

  const handleDeleteCustomCourse = (courseId) => {
    if (!user) return
    const updated = db.deleteCustomCourse(user.id, courseId)
    if (updated) {
      setUser(updated)
      if (selectedCourseId === courseId) {
        setSelectedCourseId(updated.enrolledCourseIds[0] || 'c-lang')
      }
      showToast('Custom course removed.')
    }
  }

  const handleMarkWatched = (lessonId) => {
    if (!user) return
    const updated = db.markLessonWatched(user.id, lessonId)
    if (updated) {
      setUser(updated)
    }
  }

  const handleCompleteQuiz = (courseId, lessonId) => {
    if (!user) return null
    const result = db.completeLessonQuiz(user.id, courseId, lessonId)
    if (result) {
      setUser(result.user)
      if (result.leveledUp) {
        showToast(
          `Level Up! You reached Level ${result.newLevel} (+${result.xpAwarded} XP)`,
        )
      }
    }
    return result
  }

  // Selecting a lesson from Overview scrolls smoothly to the Home Learning Path;
  // selecting from My Courses / Library / Progress opens the interactive LessonModal.
  const handleStartLessonOnHome = (courseId, lessonId) => {
    setSelectedCourseId(courseId)
    setSelectedHomeLessonId(lessonId)
    setActiveNav('overview')
    window.requestAnimationFrame(() => {
      const el = document.getElementById('home-learning-path')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    })
  }

  const handleOpenLessonModal = (courseId, lessonId) => {
    setSelectedCourseId(courseId)
    setModalTarget({ courseId, lessonId })
  }

  const handleOpenCoursePath = (courseId) => {
    setSelectedCourseId(courseId)
    setActiveNav('courses')
  }

  const handleOpenBasics = (courseOrLang) => {
    setBasicsLanguageId(resolveBasicsLanguageId(courseOrLang))
    setActiveNav('basics')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!user) {
    return (
      <AuthScreen
        onSignIn={handleSignIn}
        onSignUp={handleSignUp}
        onDemoLogin={handleDemoLogin}
      />
    )
  }

  const now = new Date()
  const greetingText = `${getTimeGreeting(now)}, ${user.name}.`
  const liveDateText = formatLiveDate(now)

  const modalCourse = modalTarget
    ? allCourses.find((c) => c.id === modalTarget.courseId) || null
    : null
  const activePathCourse = selectedPathCourseId
    ? learningPathCourses.find((c) => c.id === selectedPathCourseId) || null
    : null
  const modalLesson =
    modalCourse && modalTarget
      ? modalCourse.lessons.find((l) => l.id === modalTarget.lessonId) || null
      : null

  return (
    <div className="flex min-h-screen bg-[#0A0B0F] text-white">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        user={user}
        enrolledCount={enrolledCourses.length}
        onUpdateName={handleUpdateName}
        onLogout={handleLogout}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          activeLabel={navLabels[activeNav] || 'Overview'}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMenu={() => setIsSidebarOpen(true)}
          user={user}
          onLogout={handleLogout}
        />

        <main className="mx-auto w-full max-w-[1240px] flex-1 space-y-6 px-5 pb-12 pt-7 sm:px-8 lg:px-10 lg:pt-8">
          {/* Subtle toast banner */}
          {toastMessage && (
            <div className="flex items-center justify-between rounded-xl border border-[#8E51FF]/40 bg-[#1B1530] px-4 py-2.5 text-[13px] font-medium text-[#EDE9FE] shadow-[0_8px_30px_rgba(142,81,255,0.2)]">
              <span>{toastMessage}</span>
              <button
                type="button"
                onClick={() => setToastMessage('')}
                className="ml-4 text-[12px] text-[#A89CC8] hover:text-white"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Greeting row with live date, logged-in user name, and + Add Course CTA */}
          {activeNav !== 'path' && (
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.09em] text-[#9F7EF6] uppercase">
                  {liveDateText}
                </p>
                <h1 className="mt-1.5 text-[30px] leading-[1.15] font-bold tracking-[-0.025em] text-white sm:text-[36px]">
                  {greetingText}
                </h1>
                <p className="mt-2 text-[14px] text-[#6F7382]">
                  Small coding sprints, repeated daily, build extraordinary engineering skill.
                </p>
              </div>

              {activeNav !== 'add-course' && (
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveNav('path')}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#2D2A42] bg-[#161522] px-4 py-2.5 text-[13.5px] font-semibold text-[#DDD6FE] transition hover:border-[#8E51FF]/60 hover:bg-[#1E1A30] hover:text-white"
                  >
                    <RouteIcon className="h-4 w-4 text-[#A473FF]" />
                    <span>Learning Path</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveNav('add-course')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#A473FF] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_0_24px_rgba(164,115,255,0.28)] transition hover:bg-[#9560FA]"
                  >
                    <PlusIcon className="h-4 w-4" />
                    <span>Add Course</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* View Switcher */}
          {activeNav === 'path' && (
            activePathCourse ? (
              <CoursePathView
                key={activePathCourse.id}
                course={activePathCourse}
                onBackToCourses={() => setSelectedPathCourseId(null)}
              />
            ) : (
              <CourseSelectionView
                courses={learningPathCourses}
                onSelectCourse={setSelectedPathCourseId}
              />
            )
          )}

          {activeNav === 'overview' && (
            <>
              <StatsRow
                streakDays={user.streakDays}
                xp={user.xp}
                xpToday={xpToday}
                nextUpItem={nextUpItem}
                onNavigate={setActiveNav}
                onStartLesson={handleStartLessonOnHome}
              />

              <LearningPath
                enrolledCourses={enrolledCourses}
                activeCourseId={selectedCourseId}
                activeLessonId={selectedHomeLessonId}
                watchedLessonIds={user.watchedLessonIds}
                completedLessonIds={user.completedLessonIds}
                searchQuery={searchQuery}
                onSelectCourse={setSelectedCourseId}
                onSelectLesson={(courseId, lessonId) => {
                  setSelectedCourseId(courseId)
                  setSelectedHomeLessonId(lessonId)
                }}
                onMarkWatched={handleMarkWatched}
                onCompleteQuiz={handleCompleteQuiz}
                onNavigateCourses={() => setActiveNav('courses')}
                onNavigateAddCourse={() => setActiveNav('add-course')}
              />

              <div className="grid gap-6 xl:grid-cols-[1.15fr_1fr]">
                <DailyTasks
                  enrolledCourses={enrolledCourses}
                  completedLessonIds={user.completedLessonIds}
                  searchQuery={searchQuery}
                  onStartLesson={handleStartLessonOnHome}
                  onNavigateCourses={() => setActiveNav('courses')}
                />
                <StudyProgress
                  enrolledCourses={enrolledCourses}
                  completedLessonIds={user.completedLessonIds}
                  searchQuery={searchQuery}
                  onSelectCourse={handleOpenCoursePath}
                />
              </div>
            </>
          )}

          {activeNav === 'courses' && (
            <MyCoursesView
              allCourses={allCourses}
              enrolledCourseIds={user.enrolledCourseIds}
              completedLessonIds={user.completedLessonIds}
              watchedLessonIds={user.watchedLessonIds}
              searchQuery={searchQuery}
              selectedCourseId={selectedCourseId}
              onSelectCourse={setSelectedCourseId}
              onOpenLesson={handleOpenLessonModal}
              onEnroll={handleEnroll}
              onUnenroll={handleUnenroll}
              onDeleteCustomCourse={handleDeleteCustomCourse}
              onNavigateAddCourse={() => setActiveNav('add-course')}
              onOpenBasics={handleOpenBasics}
            />
          )}

          {activeNav === 'basics' && (
            <>
              {searchQuery.trim() && (
                <DailyTasks
                  enrolledCourses={enrolledCourses}
                  completedLessonIds={user.completedLessonIds}
                  searchQuery={searchQuery}
                  onStartLesson={handleOpenLessonModal}
                  onNavigateCourses={() => setActiveNav('courses')}
                />
              )}
              <Basics
                initialLanguageId={basicsLanguageId}
                onOpenCoursePath={handleOpenCoursePath}
              />
            </>
          )}

          {activeNav === 'add-course' && (
            <>
              {searchQuery.trim() && (
                <DailyTasks
                  enrolledCourses={enrolledCourses}
                  completedLessonIds={user.completedLessonIds}
                  searchQuery={searchQuery}
                  onStartLesson={handleOpenLessonModal}
                  onNavigateCourses={() => setActiveNav('courses')}
                />
              )}
              <AddCourseView
                onCreateCourse={handleCreateCourse}
                onCancel={() => setActiveNav('courses')}
              />
            </>
          )}

          {activeNav === 'progress' && (
            <ProgressView
              user={user}
              allCourses={allCourses}
              searchQuery={searchQuery}
              onOpenCoursePath={handleOpenCoursePath}
              onOpenLesson={handleOpenLessonModal}
            />
          )}

          {activeNav === 'library' && (
            <LibraryView
              allCourses={allCourses}
              enrolledCourseIds={user.enrolledCourseIds}
              completedLessonIds={user.completedLessonIds}
              searchQuery={searchQuery}
              onEnroll={handleEnroll}
              onUnenroll={handleUnenroll}
              onOpenCoursePath={handleOpenCoursePath}
              onOpenLesson={handleOpenLessonModal}
              onDeleteCustomCourse={handleDeleteCustomCourse}
              onNavigateAddCourse={() => setActiveNav('add-course')}
            />
          )}
        </main>
      </div>

      {/* Modal interactive lesson & quiz player for My Courses / Library / Progress */}
      <LessonModal
        isOpen={Boolean(modalCourse && modalLesson)}
        course={modalCourse}
        lesson={modalLesson}
        watchedLessonIds={user.watchedLessonIds}
        completedLessonIds={user.completedLessonIds}
        onClose={() => setModalTarget(null)}
        onMarkWatched={handleMarkWatched}
        onCompleteQuiz={handleCompleteQuiz}
        onSelectLesson={(courseId, lessonId) =>
          setModalTarget({ courseId, lessonId })
        }
      />
    </div>
  )
}

export default App
