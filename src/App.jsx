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
import WeeklyLeaderboardView from './components/WeeklyLeaderboardView.jsx'
import LessonModal from './components/LessonModal.jsx'
import DuolingoQuiz from './components/DuolingoQuiz.tsx'
import Basics from './pages/Basics.tsx'
import Library from './pages/Library.tsx'
import CoursePathView from './components/learning-path/CoursePathView.jsx'
import ChapterPathView from './components/learning-path/ChapterPathView.jsx'
import CourseSelectionView from './components/learning-path/CourseSelectionView.jsx'
import { learningPathCourses } from './data/pathCourses.js'
import { chapterRoadmapCourses } from './data/chapterPaths.js'
import { resolveBasicsLanguageId } from './data/languageBasics.ts'
import { QUIZ_DRILL_TRACKS } from './data/quizDrills.ts'
import { BoltIcon, CloseIcon, PlusIcon, RouteIcon } from './components/Icons.jsx'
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
  leaderboard: 'Weekly Leaderboard',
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
  const [selectedChapterCourseId, setSelectedChapterCourseId] = useState(null)

  // Modal lesson player when launching a unit from My Courses / Library / Analytics
  const [modalTarget, setModalTarget] = useState(null) // { courseId, lessonId } | null
  const [showQuickPracticePicker, setShowQuickPracticePicker] = useState(false)
  const [activeDrillTrack, setActiveDrillTrack] = useState(null)
  const [editingCourse, setEditingCourse] = useState(null)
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
      setEditingCourse(null)
      setSelectedCourseId(result.course.id)
      setSelectedHomeLessonId(result.course.lessons[0]?.id || null)
      setActiveNav('courses')
      showToast(`Created & enrolled in "${result.course.title}"!`)
    }
  }

  const handleEditCourse = (course) => {
    setEditingCourse(course)
    setActiveNav('add-course')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleUpdateCourse = (courseId, courseInput) => {
    if (!user) return
    const result = db.updateCustomCourse(user.id, courseId, courseInput)
    if (result) {
      setUser(result.user)
      setEditingCourse(null)
      setSelectedCourseId(result.course.id)
      setActiveNav('courses')
      showToast(
        `Updated "${result.course.title}" (${result.course.lessons.length} units)!`,
      )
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
    const exactMatch = allCourses.find((c) => c.id === courseId)
    if (exactMatch) {
      setSelectedCourseId(exactMatch.id)
    } else if (courseId === 'rust-lang') {
      const rustCourse = allCourses.find(
        (c) => c.language.trim().toLowerCase() === 'rust',
      )
      setSelectedCourseId(rustCourse ? rustCourse.id : courseId)
    } else {
      setSelectedCourseId(courseId)
    }
    setActiveNav('courses')
  }

  const handleOpenBasics = (courseOrLang) => {
    setBasicsLanguageId(resolveBasicsLanguageId(courseOrLang))
    setActiveNav('basics')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectNav = (navId) => {
    if (navId === 'path') {
      setSelectedChapterCourseId(null)
      setSelectedPathCourseId(null)
    }
    setActiveNav(navId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectSubItem = (action) => {
    if (!action) return
    if (action.type === 'nav') {
      handleSelectNav(action.navId)
    } else if (action.type === 'chapter-course') {
      setSelectedPathCourseId(null)
      setSelectedChapterCourseId(action.courseId)
      setActiveNav('path')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (action.type === 'basics-lang') {
      setBasicsLanguageId(action.languageId)
      setActiveNav('basics')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (action.type === 'quick-practice') {
      setShowQuickPracticePicker(true)
    } else if (action.type === 'scroll-daily-tasks') {
      setActiveNav('overview')
      window.requestAnimationFrame(() => {
        const el = document.getElementById('daily-tasks')
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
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
  const activeChapterCourse = selectedChapterCourseId
    ? chapterRoadmapCourses.find((c) => c.id === selectedChapterCourseId) || null
    : null
  const modalLesson =
    modalCourse && modalTarget
      ? modalCourse.lessons.find((l) => l.id === modalTarget.lessonId) || null
      : null

  return (
    <div className="flex min-h-screen bg-app text-slate-50">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        user={user}
        enrolledCount={enrolledCourses.length}
        onUpdateName={handleUpdateName}
        onLogout={handleLogout}
        activeSubContext={{
          selectedChapterCourseId,
          selectedPathCourseId,
          basicsLanguageId,
        }}
        onSelectSubItem={handleSelectSubItem}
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
            <div className="flex items-center justify-between rounded-xl border border-primary/40 bg-surface px-4 py-2.5 text-[13px] font-medium text-emerald-100 shadow-[0_8px_30px_rgba(34,197,94,0.16)]">
              <span>{toastMessage}</span>
              <button
                type="button"
                onClick={() => setToastMessage('')}
                className="ml-4 text-[12px] text-slate-400 hover:text-white"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Greeting row with live date, logged-in user name, and + Add Course CTA */}
          {activeNav !== 'path' && (
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.09em] text-secondary uppercase">
                  {liveDateText}
                </p>
                <h1 className="mt-1.5 text-[30px] leading-[1.15] font-bold tracking-[-0.025em] text-slate-50 sm:text-[36px]">
                  {greetingText}
                </h1>
                <p className="mt-2 text-[14px] text-slate-400">
                  Small coding sprints, repeated daily, build extraordinary engineering skill.
                </p>
              </div>

              {activeNav !== 'add-course' && (
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowQuickPracticePicker(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#1E4A3E] bg-[#0F241F] px-4 py-2.5 text-[13.5px] font-semibold text-[#57D8A9] transition hover:border-[#57D8A9]/70 hover:bg-[#143029] hover:text-white"
                  >
                    <BoltIcon className="h-4 w-4" />
                    <span>Quick Practice</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveNav('path')}
                    className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-[13.5px] font-semibold text-slate-200 transition hover:border-border-strong hover:bg-elevated hover:text-white"
                  >
                    <RouteIcon className="h-4 w-4 text-secondary" />
                    <span>Learning Path</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingCourse(null)
                      setActiveNav('add-course')
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-[13.5px] font-bold text-[#052E16] shadow-[0_4px_0_#15803D,0_8px_24px_rgba(34,197,94,0.22)] transition hover:bg-primary-hover active:translate-y-0.5"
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
            ) : activeChapterCourse ? (
              <ChapterPathView
                key={activeChapterCourse.id}
                course={activeChapterCourse}
                onBackToCourses={() => setSelectedChapterCourseId(null)}
                onOpenSamplePath={(samplePathId) => {
                  setSelectedChapterCourseId(null)
                  setSelectedPathCourseId(samplePathId)
                }}
              />
            ) : (
              <CourseSelectionView
                chapterCourses={chapterRoadmapCourses}
                courses={learningPathCourses}
                onSelectChapterCourse={setSelectedChapterCourseId}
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
              onEditCourse={handleEditCourse}
              onNavigateAddCourse={() => {
                setEditingCourse(null)
                setActiveNav('add-course')
              }}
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
                key={basicsLanguageId}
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
                key={editingCourse?.id || 'new-course'}
                editingCourse={editingCourse}
                onCreateCourse={handleCreateCourse}
                onUpdateCourse={handleUpdateCourse}
                onCancel={() => {
                  setEditingCourse(null)
                  setActiveNav('courses')
                }}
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

          {activeNav === 'leaderboard' && (
            <WeeklyLeaderboardView user={user} />
          )}

          {activeNav === 'library' && (
            <Library globalSearchQuery={searchQuery} />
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

      {/* Lightweight Quick Practice Track Picker Modal */}
      {showQuickPracticePicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-[580px] rounded-3xl border border-[#2D2844] bg-[#111218] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-[#1D1E25] pb-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.09em] text-[#57D8A9] uppercase">
                  Duolingo-Style Bite-Sized Drills
                </p>
                <h3 className="mt-1 text-[21px] font-bold text-white">
                  Quick Practice
                </h3>
                <p className="mt-0.5 text-[13px] text-[#7E8290]">
                  Pick a coding drill with fill-in-the-blank tokens, code arranging, and quick checks.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowQuickPracticePicker(false)}
                aria-label="Close quick practice picker"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#252732] bg-[#171920] text-[#8E92A0] transition hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-2.5">
              {QUIZ_DRILL_TRACKS.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    setShowQuickPracticePicker(false)
                    setActiveDrillTrack(track)
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#232532] bg-[#15161D] p-4 text-left transition hover:border-[#8E51FF]/60 hover:bg-[#1A172B]"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      className="flex h-10 min-w-[42px] shrink-0 items-center justify-center rounded-xl px-2 font-mono text-[12px] font-extrabold"
                      style={{
                        backgroundColor: `${track.accentColor}22`,
                        border: `1px solid ${track.accentColor}55`,
                        color: track.accentColor,
                      }}
                    >
                      {track.badge}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-bold text-white">
                        {track.title}
                      </p>
                      <p className="truncate text-[12px] text-[#7E8290]">
                        {track.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full border border-[#2A2C39] bg-[#101118] px-2.5 py-1 text-[11px] font-semibold text-[#C4B5FD]">
                    {track.questions.length} Qs
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Active Quick Practice Duolingo Quiz */}
      {activeDrillTrack && (
        <DuolingoQuiz
          title={activeDrillTrack.title}
          subtitle={activeDrillTrack.subtitle}
          accentColor={activeDrillTrack.accentColor}
          questions={activeDrillTrack.questions}
          currentStreak={user.streakDays}
          backLabel="Done Practicing"
          onClose={() => setActiveDrillTrack(null)}
        />
      )}
    </div>
  )
}

export default App
