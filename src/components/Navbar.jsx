// Simple top navigation bar for the Play and Learn dashboard.
function Navbar({ activeStreak }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-indigo-600">
            Play and Learn
          </h1>
          <p className="text-xs text-slate-500">AI-Powered Learning Dashboard</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700 ring-1 ring-amber-200">
            {activeStreak}-day streak
          </span>
        </div>
      </div>
    </header>
  )
}

export default Navbar
