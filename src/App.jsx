import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import TopBar from './components/TopBar.jsx'
import StatsRow from './components/StatsRow.jsx'
import LearningPath from './components/LearningPath.jsx'
import DailyTasks from './components/DailyTasks.jsx'
import StudyProgress from './components/StudyProgress.jsx'
import { PlusIcon } from './components/Icons.jsx'

const navLabels = {
  overview: 'Overview',
  tasks: 'My Tasks',
  progress: 'Progress',
  library: 'Library',
}

const initialTasks = [
  {
    id: 1,
    title: 'Watch React fundamentals lesson',
    mentorId: 'tony',
    xp: 30,
    completed: true,
  },
  {
    id: 2,
    title: 'Solve 5 logic pattern puzzles',
    mentorId: 'sherlock',
    xp: 25,
    completed: true,
  },
  {
    id: 3,
    title: 'Summarize today’s science notes',
    mentorId: 'hermione',
    xp: 25,
    completed: false,
  },
  {
    id: 4,
    title: 'Explore forces & motion experiment',
    mentorId: 'aang',
    xp: 20,
    completed: false,
  },
  {
    id: 5,
    title: 'Read world history timeline checkpoint',
    mentorId: 'diana',
    xp: 20,
    completed: false,
  },
  {
    id: 6,
    title: 'Complete 10-minute focus reflection',
    mentorId: 'yoda',
    xp: 20,
    completed: false,
  },
]

const BASE_XP = 1265
const BASE_XP_TODAY = 25
const LEVEL_CAP = 1800

// Single-page Play and Learn dashboard closely matching the connected Figma design.
function App() {
  const [activeNav, setActiveNav] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [tasks, setTasks] = useState(initialTasks)
  const [showComposer, setShowComposer] = useState(false)

  const completedTaskXp = tasks
    .filter((task) => task.completed)
    .reduce((sum, task) => sum + task.xp, 0)

  const currentXp = BASE_XP + completedTaskXp
  const xpToday = BASE_XP_TODAY + completedTaskXp
  const remainingTasks = tasks.filter((task) => !task.completed).length

  const handleToggleTask = (taskId) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const handleAddTask = ({ title, mentorId, xp }) => {
    setTasks((prev) => [
      {
        id: Date.now(),
        title,
        mentorId,
        xp,
        completed: false,
      },
      ...prev,
    ])
  }

  const handleOpenAddTask = () => {
    setShowComposer(true)
    const section = document.getElementById('daily-tasks')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="flex min-h-screen bg-[#0A0B0F] text-white">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          activeLabel={navLabels[activeNav] || 'Overview'}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMenu={() => setIsSidebarOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1240px] flex-1 space-y-6 px-5 pb-12 pt-7 sm:px-8 lg:px-10 lg:pt-8">
          {/* Greeting row */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.09em] text-[#9F7EF6] uppercase">
                Thursday, June 12
              </p>
              <h1 className="mt-1.5 text-[30px] leading-[1.15] font-bold tracking-[-0.025em] text-white sm:text-[36px]">
                Good morning, Alex.
              </h1>
              <p className="mt-2 text-[14px] text-[#6F7382]">
                Small steps, repeated daily, create extraordinary results.
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenAddTask}
              className="inline-flex items-center gap-2 rounded-xl bg-[#A473FF] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_0_24px_rgba(164,115,255,0.28)] transition hover:bg-[#9560FA]"
            >
              <PlusIcon className="h-4 w-4" />
              <span>Add new task</span>
            </button>
          </div>

          {/* 3-card metrics & focus row: Streak, XP/Level, Guided Focus */}
          <StatsRow
            streakDays={12}
            level={14}
            currentXp={currentXp}
            nextLevelXp={LEVEL_CAP}
            xpToday={xpToday}
            remainingTasks={remainingTasks}
          />

          {/* Personalized learning path matching Figma */}
          <LearningPath />

          {/* Daily learning tasks & Study progress using img/characters/ */}
          <div className="grid gap-6 xl:grid-cols-[1.15fr_1fr]">
            <DailyTasks
              tasks={tasks}
              onToggleTask={handleToggleTask}
              onAddTask={handleAddTask}
              showComposer={showComposer}
              onToggleComposer={setShowComposer}
              searchQuery={searchQuery}
            />
            <StudyProgress searchQuery={searchQuery} />
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
