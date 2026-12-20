import { useState } from 'react'
import {
  ArrowRightIcon,
  BoltIcon,
  CodeIcon,
  FlameIcon,
  StarIcon,
} from './Icons.jsx'

function AuthScreen({ onSignIn, onSignUp, onDemoLogin }) {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (mode === 'signup') {
      const res = onSignUp({ name, email, password })
      if (res?.error) setError(res.error)
    } else {
      const res = onSignIn({ email, password })
      if (res?.error) setError(res.error)
    }
  }

  const switchMode = (nextMode) => {
    setMode(nextMode)
    setError('')
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0A0B0F] px-5 py-12 text-white">
      {/* Ambient purple glow matching dashboard aesthetic */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(142,81,255,0.55) 0%, rgba(53,182,201,0.15) 60%, transparent 100%)',
        }}
      />

      <div className="relative z-10 grid w-full max-w-[980px] gap-8 lg:grid-cols-[1.08fr_1fr] lg:items-center">
        {/* Left showcase panel */}
        <div
          className="hidden flex-col justify-between rounded-3xl border border-[#332951] p-8 lg:flex lg:min-h-[520px]"
          style={{
            background:
              'radial-gradient(circle at 82% 70%, rgba(124, 91, 255, 0.34) 0%, rgba(124, 91, 255, 0) 56%), linear-gradient(135deg, #151122 0%, #1C162F 50%, #2C1E4E 100%)',
          }}
        >
          <div>
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-[0_6px_22px_rgba(142,81,255,0.45)]"
                style={{
                  background: 'linear-gradient(135deg, #A473FF 0%, #7C4DFF 100%)',
                }}
              >
                <BoltIcon className="h-5 w-5" />
              </div>
              <span className="text-[19px] font-bold tracking-[-0.02em] text-white">
                Play and Learn
              </span>
            </div>

            <span className="mt-8 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.07em] text-[#DDD6FE] uppercase">
              <CodeIcon className="h-3.5 w-3.5" />
              <span>Gamified Coding Platform</span>
            </span>

            <h1 className="mt-4 text-[34px] leading-[1.15] font-bold tracking-[-0.025em] text-white">
              Master coding one bite-sized unit at a time.
            </h1>

            <p className="mt-3.5 text-[14.5px] leading-relaxed text-[#A8A0C4]">
              Follow structured Duolingo-style skill paths across C, C++, Python,
              and JavaScript—or build your own custom coding tracks.
            </p>
          </div>

          <div className="space-y-3 pt-6">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-[#120F1D]/75 p-4">
                <div className="flex items-center gap-2 text-[12px] font-semibold text-[#FACC15]">
                  <StarIcon className="h-4 w-4" />
                  <span>XP & Auto-Leveling</span>
                </div>
                <p className="mt-1.5 text-[12px] text-[#9A93B4]">
                  Watch lessons, pass quizzes, and level up your developer profile.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#120F1D]/75 p-4">
                <div className="flex items-center gap-2 text-[12px] font-semibold text-[#57D8A9]">
                  <FlameIcon className="h-4 w-4" />
                  <span>Daily Coding Streaks</span>
                </div>
                <p className="mt-1.5 text-[12px] text-[#9A93B4]">
                  Build consistent habits with persisted streaks and XP analytics.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {['C', 'C++', 'Python', 'JavaScript', '+ Custom Tracks'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[11.5px] font-medium text-[#DDD6FE]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right authentication card */}
        <div className="rounded-3xl border border-[#24252A] bg-[#111218] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:p-8">
          {/* Mobile brand header */}
          <div className="mb-6 flex items-center gap-3 lg:hidden">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-[10px] text-white shadow-[0_6px_20px_rgba(142,81,255,0.45)]"
              style={{
                background: 'linear-gradient(135deg, #A473FF 0%, #7C4DFF 100%)',
              }}
            >
              <BoltIcon className="h-4.5 w-4.5" />
            </div>
            <span className="text-[17px] font-bold tracking-[-0.02em] text-white">
              Play and Learn
            </span>
          </div>

          {/* Mode tabs */}
          <div className="grid grid-cols-2 rounded-xl border border-[#22242E] bg-[#0C0D12] p-1">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`rounded-lg py-2 text-[13px] font-semibold transition ${
                mode === 'login'
                  ? 'bg-[#8E51FF] text-white shadow-[0_0_16px_rgba(142,81,255,0.35)]'
                  : 'text-[#7E8290] hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`rounded-lg py-2 text-[13px] font-semibold transition ${
                mode === 'signup'
                  ? 'bg-[#8E51FF] text-white shadow-[0_0_16px_rgba(142,81,255,0.35)]'
                  : 'text-[#7E8290] hover:text-white'
              }`}
            >
              Sign Up
            </button>
          </div>

          <div className="mt-6">
            <h2 className="text-[23px] font-bold tracking-[-0.02em] text-white">
              {mode === 'login' ? 'Welcome back, coder' : 'Create your account'}
            </h2>
            <p className="mt-1 text-[13px] text-[#7E8290]">
              {mode === 'login'
                ? 'Sign in to resume your coding skill paths and daily streak.'
                : 'Start learning C, C++, Python, and JavaScript with gamified quizzes.'}
            </p>
          </div>

          {error && (
            <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-[12.5px] font-medium text-rose-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="mb-1.5 block text-[12px] font-semibold text-[#B4B8C5]">
                  Profile Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Ada Lovelace"
                  required
                  className="h-11 w-full rounded-xl border border-[#262832] bg-[#15171D] px-3.5 text-[13.5px] text-white placeholder-[#666A78] outline-none transition focus:border-[#8E51FF]"
                />
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-[#B4B8C5]">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="h-11 w-full rounded-xl border border-[#262832] bg-[#15171D] px-3.5 text-[13.5px] text-white placeholder-[#666A78] outline-none transition focus:border-[#8E51FF]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12px] font-semibold text-[#B4B8C5]">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === 'signup' ? 'At least 6 characters' : '••••••••'}
                required
                className="h-11 w-full rounded-xl border border-[#262832] bg-[#15171D] px-3.5 text-[13.5px] text-white placeholder-[#666A78] outline-none transition focus:border-[#8E51FF]"
              />
            </div>

            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#A473FF] text-[13.5px] font-semibold text-white shadow-[0_0_24px_rgba(164,115,255,0.28)] transition hover:bg-[#9560FA]"
            >
              <span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#1E2028]" />
            <span className="text-[11px] font-semibold tracking-[0.08em] text-[#666A78] uppercase">
              Or instant access
            </span>
            <div className="h-px flex-1 bg-[#1E2028]" />
          </div>

          <button
            type="button"
            onClick={onDemoLogin}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#322B4A] bg-[#181427] text-[13.5px] font-semibold text-[#DDD6FE] transition hover:border-[#8E51FF]/60 hover:bg-[#221B38] hover:text-white"
          >
            <BoltIcon className="h-4 w-4 text-[#A473FF]" />
            <span>Continue as Demo User</span>
          </button>

          <p className="mt-4 text-center text-[11.5px] text-[#666A78]">
            All progress, streaks, and custom courses save locally in your browser.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthScreen
