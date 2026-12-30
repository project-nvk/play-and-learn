import { useMemo, useState } from 'react'
import { CheckIcon, SparkleIcon } from '../Icons.jsx'

// 1. Classify real-world scenarios as Rule-Based, Machine Learning, or Deep Learning.
function ClassifyApproachActivity({ activity }) {
  const choices = ['Rule-Based', 'Machine Learning', 'Deep Learning']
  const [answers, setAnswers] = useState({})

  const answeredCount = Object.keys(answers).length
  const correctCount = activity.items.filter(
    (item) => answers[item.id] === item.correct,
  ).length

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[13px] text-slate-300">{activity.prompt}</p>
        <span className="rounded-full border border-border-subtle bg-inset px-3 py-1 text-[12px] font-semibold text-primary">
          Score: {correctCount} / {activity.items.length}
        </span>
      </div>

      <div className="space-y-3">
        {activity.items.map((item, idx) => {
          const picked = answers[item.id]
          const isCorrect = picked === item.correct

          return (
            <div
              key={item.id}
              className="rounded-xl border border-border-subtle bg-inset p-4"
            >
              <p className="text-[13.5px] font-medium text-slate-100">
                <span className="mr-2 font-bold text-secondary">{idx + 1}.</span>
                {item.scenario}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {choices.map((choice) => {
                  const isPicked = picked === choice
                  let btnClass =
                    'border-border-subtle bg-surface text-slate-300 hover:border-border-strong hover:text-white'
                  if (isPicked && isCorrect) {
                    btnClass = 'border-primary bg-primary/15 text-emerald-200'
                  } else if (isPicked && !isCorrect) {
                    btnClass = 'border-rose-500/70 bg-rose-500/10 text-rose-200'
                  }

                  return (
                    <button
                      key={choice}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [item.id]: choice }))
                      }
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 text-[12px] font-semibold transition ${btnClass}`}
                    >
                      {choice}
                    </button>
                  )
                })}
              </div>

              {picked && (
                <p
                  className={`mt-2.5 text-[12px] leading-relaxed ${
                    isCorrect ? 'text-emerald-300' : 'text-amber'
                  }`}
                >
                  {isCorrect
                    ? `Correct! ${item.explanation}`
                    : `Try again — hint: think about whether this uses fixed rules, tabular data, or raw media.`}
                </p>
              )}
            </div>
          )
        })}
      </div>

      {answeredCount === activity.items.length &&
        correctCount === activity.items.length && (
          <div className="flex items-center gap-2 rounded-xl border border-primary/35 bg-primary/10 px-4 py-3 text-[13px] font-semibold text-emerald-200">
            <CheckIcon className="h-4 w-4 text-primary" />
            <span>Perfect classification! You can spot when rules, ML, or Deep Learning fit best.</span>
          </div>
        )}
    </div>
  )
}

// 2. Interactive Feature Explorer: adjust house features and inspect live weighted contributions.
function FeatureEstimatorActivity({ activity }) {
  const [sqft, setSqft] = useState(1400)
  const [bedrooms, setBedrooms] = useState(3)
  const [locationScore, setLocationScore] = useState(7)
  const [includeLocation, setIncludeLocation] = useState(true)

  const base = 40
  const sizeTerm = sqft * 0.12
  const roomTerm = bedrooms * 18
  const areaTerm = includeLocation ? locationScore * 14 : 0
  const total = base + sizeTerm + roomTerm + areaTerm

  const bars = [
    { label: 'Base value', value: base, color: 'bg-slate-400' },
    { label: 'Size (sqft × 0.12)', value: sizeTerm, color: 'bg-secondary' },
    { label: 'Bedrooms (bd × 18)', value: roomTerm, color: 'bg-primary' },
    {
      label: includeLocation ? 'Location (score × 14)' : 'Location (ignored)',
      value: areaTerm,
      color: 'bg-amber',
    },
  ]

  return (
    <div className="space-y-4">
      <p className="text-[13px] text-slate-300">{activity.prompt}</p>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border border-border-subtle bg-inset p-4">
          <label className="block">
            <div className="flex justify-between text-[12.5px]">
              <span className="font-semibold text-slate-200">Square Footage</span>
              <span className="font-mono text-secondary">{sqft} sqft</span>
            </div>
            <input
              type="range"
              min="500"
              max="3000"
              step="50"
              value={sqft}
              onChange={(e) => setSqft(Number(e.target.value))}
              className="mt-2 w-full accent-[#38BDF8]"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-[12.5px]">
              <span className="font-semibold text-slate-200">Bedrooms</span>
              <span className="font-mono text-primary">{bedrooms}</span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              value={bedrooms}
              onChange={(e) => setBedrooms(Number(e.target.value))}
              className="mt-2 w-full accent-[#22C55E]"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-[12.5px]">
              <span className="font-semibold text-slate-200">Location Score</span>
              <span className="font-mono text-amber">{locationScore} / 10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              disabled={!includeLocation}
              value={locationScore}
              onChange={(e) => setLocationScore(Number(e.target.value))}
              className="mt-2 w-full accent-[#F59E0B] disabled:opacity-40"
            />
          </label>

          <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-[12.5px] font-medium text-slate-300">
            <input
              type="checkbox"
              checked={includeLocation}
              onChange={(e) => setIncludeLocation(e.target.checked)}
              className="h-4 w-4 accent-[#F59E0B]"
            />
            <span>Include Location Score feature in model</span>
          </label>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-inset p-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
              Predicted Label (Price Estimate)
            </p>
            <p className="mt-1 text-[34px] font-bold tracking-[-0.02em] text-slate-50">
              ${total.toFixed(1)}k
            </p>
            <p className="mt-1 text-[12px] text-slate-400">
              {includeLocation
                ? 'All three features contribute to the estimate.'
                : 'Notice how dropping a strong feature changes the prediction dramatically!'}
            </p>
          </div>

          <div className="mt-4 space-y-2.5">
            {bars.map((bar) => (
              <div key={bar.label}>
                <div className="flex justify-between text-[11.5px] text-slate-300">
                  <span>{bar.label}</span>
                  <span className="font-mono">+${bar.value.toFixed(1)}k</span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-surface">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${bar.color}`}
                    style={{ width: `${Math.min(100, (bar.value / 360) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// 3. Interactive Train/Test Split & Overfitting Simulator.
function TrainTestSimulatorActivity({ activity }) {
  const [splitPct, setSplitPct] = useState(75)
  const [complexity, setComplexity] = useState(5)

  const metrics = useMemo(() => {
    const trainBoost = (100 - splitPct) * 0.08
    const rawTrain = 62 + complexity * 4.2 + trainBoost
    const trainAcc = Math.min(99.5, Math.max(55, rawTrain))

    // Peak test generalization around complexity = 5 and balanced split ~70-80%
    const distFromIdeal = Math.abs(complexity - 5)
    const splitPenalty = Math.abs(splitPct - 75) * 0.22
    const rawTest = 91 - distFromIdeal * (complexity > 5 ? 5.8 : 6.4) - splitPenalty
    const testAcc = Math.min(95, Math.max(48, rawTest))

    const gap = Math.max(0, trainAcc - testAcc)
    let diagnosis = {
      label: 'Good Generalization',
      badge: 'border-primary/40 bg-primary/15 text-emerald-300',
      note: 'Train and unseen test scores are both strong with a small gap. This model transfers well to new examples!',
    }

    if (complexity <= 3) {
      diagnosis = {
        label: 'Underfitting (Too Simple)',
        badge: 'border-secondary/40 bg-secondary/15 text-sky-300',
        note: 'Both training and test accuracy are low. Increase model complexity or add richer features.',
      }
    } else if (complexity >= 8 || gap >= 15) {
      diagnosis = {
        label: 'Overfitting (Memorizing Noise)',
        badge: 'border-amber/40 bg-amber/15 text-amber',
        note: 'Training score is very high, yet unseen test accuracy drops sharply. Simplify the model or collect more diverse training data.',
      }
    }

    return {
      trainAcc: Number(trainAcc.toFixed(1)),
      testAcc: Number(testAcc.toFixed(1)),
      gap: Number(gap.toFixed(1)),
      diagnosis,
    }
  }, [splitPct, complexity])

  const totalRows = 100
  const trainRows = splitPct
  const testRows = totalRows - splitPct

  return (
    <div className="space-y-4">
      <p className="text-[13px] text-slate-300">{activity.prompt}</p>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-4 rounded-xl border border-border-subtle bg-inset p-4">
          <label className="block">
            <div className="flex justify-between text-[12.5px]">
              <span className="font-semibold text-slate-200">Training Split</span>
              <span className="font-mono text-secondary">
                {trainRows} train / {testRows} test
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="90"
              step="5"
              value={splitPct}
              onChange={(e) => setSplitPct(Number(e.target.value))}
              className="mt-2 w-full accent-[#38BDF8]"
            />
          </label>

          {/* Visual split bar */}
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-surface">
            <div
              className="bg-secondary transition-all duration-200"
              style={{ width: `${splitPct}%` }}
            />
            <div
              className="bg-primary transition-all duration-200"
              style={{ width: `${100 - splitPct}%` }}
            />
          </div>

          <label className="block pt-2">
            <div className="flex justify-between text-[12.5px]">
              <span className="font-semibold text-slate-200">Model Complexity</span>
              <span className="font-mono text-amber">Level {complexity} / 10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={complexity}
              onChange={(e) => setComplexity(Number(e.target.value))}
              className="mt-2 w-full accent-[#F59E0B]"
            />
            <div className="mt-1 flex justify-between text-[10.5px] text-slate-500">
              <span>Simple (Underfit)</span>
              <span>Balanced</span>
              <span>Memorizer (Overfit)</span>
            </div>
          </label>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-inset p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
              Evaluation Diagnosis
            </span>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${metrics.diagnosis.badge}`}
            >
              {metrics.diagnosis.label}
            </span>
          </div>

          <div className="mt-4 space-y-3">
            <div>
              <div className="flex justify-between text-[12.5px]">
                <span className="text-slate-300">Training Accuracy</span>
                <span className="font-mono font-bold text-secondary">
                  {metrics.trainAcc}%
                </span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-surface">
                <div
                  className="h-full rounded-full bg-secondary transition-all duration-200"
                  style={{ width: `${metrics.trainAcc}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[12.5px]">
                <span className="text-slate-300">Unseen Test Accuracy</span>
                <span className="font-mono font-bold text-primary">
                  {metrics.testAcc}%
                </span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-surface">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-200"
                  style={{ width: `${metrics.testAcc}%` }}
                />
              </div>
            </div>
          </div>

          <p className="mt-4 text-[12px] leading-relaxed text-slate-300">
            Gap: <span className="font-mono font-semibold text-white">{metrics.gap}%</span> —{' '}
            {metrics.diagnosis.note}
          </p>
        </div>
      </div>
    </div>
  )
}

// 4. Mini-Project Live Sandbox: exact same logic as the Python Smart Study Readiness Classifier.
function normalize(value, minVal, maxVal) {
  const clamped = Math.max(minVal, Math.min(maxVal, value))
  return ((clamped - minVal) / (maxVal - minVal)) * 100
}

function StudyClassifierSandboxActivity({ activity }) {
  const [studyHours, setStudyHours] = useState(6)
  const [sleepHours, setSleepHours] = useState(7.5)
  const [practiceScore, setPracticeScore] = useState(84)
  const [confidence, setConfidence] = useState(8)

  const result = useMemo(() => {
    const features = [
      { name: 'Study Hours', raw: `${studyHours}h`, norm: normalize(studyHours, 0, 8), weight: 0.25 },
      { name: 'Sleep Quality', raw: `${sleepHours}h`, norm: normalize(sleepHours, 4, 9), weight: 0.2 },
      { name: 'Practice Score', raw: `${practiceScore}%`, norm: normalize(practiceScore, 0, 100), weight: 0.4 },
      { name: 'Confidence', raw: `${confidence}/10`, norm: normalize(confidence, 1, 10), weight: 0.15 },
    ]

    const score = features.reduce((sum, f) => sum + f.norm * f.weight, 0)
    const weakest = features.reduce((min, f) => (f.norm < min.norm ? f : min), features[0])

    let label = 'Rest & Rebuild Fundamentals'
    let badgeClass = 'border-amber/40 bg-amber/15 text-amber'
    let recommendation =
      'Recharge with sleep and review core concepts gently before attempting timed drills.'

    if (score >= 75) {
      label = 'Ready to Ace!'
      badgeClass = 'border-primary/40 bg-primary/15 text-emerald-300'
      recommendation =
        'You are primed for a focused practice test or chapter challenge.'
    } else if (score >= 50) {
      label = 'Quick Review Recommended'
      badgeClass = 'border-secondary/40 bg-secondary/15 text-sky-300'
      recommendation =
        'Spend 20 minutes strengthening your weakest area, then retry.'
    }

    return {
      features,
      score: Number(score.toFixed(1)),
      weakest,
      label,
      badgeClass,
      recommendation,
    }
  }, [studyHours, sleepHours, practiceScore, confidence])

  return (
    <div className="space-y-4">
      <p className="text-[13px] text-slate-300">{activity.prompt}</p>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-3.5 rounded-xl border border-border-subtle bg-inset p-4">
          <label className="block">
            <div className="flex justify-between text-[12.5px]">
              <span className="font-semibold text-slate-200">Study Hours (0–8h)</span>
              <span className="font-mono text-secondary">{studyHours}h</span>
            </div>
            <input
              type="range"
              min="0"
              max="8"
              step="0.5"
              value={studyHours}
              onChange={(e) => setStudyHours(Number(e.target.value))}
              className="mt-1.5 w-full accent-[#38BDF8]"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-[12.5px]">
              <span className="font-semibold text-slate-200">Sleep Hours (4–9h)</span>
              <span className="font-mono text-primary">{sleepHours}h</span>
            </div>
            <input
              type="range"
              min="4"
              max="9"
              step="0.5"
              value={sleepHours}
              onChange={(e) => setSleepHours(Number(e.target.value))}
              className="mt-1.5 w-full accent-[#22C55E]"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-[12.5px]">
              <span className="font-semibold text-slate-200">Practice Score (0–100%)</span>
              <span className="font-mono text-amber">{practiceScore}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="2"
              value={practiceScore}
              onChange={(e) => setPracticeScore(Number(e.target.value))}
              className="mt-1.5 w-full accent-[#F59E0B]"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-[12.5px]">
              <span className="font-semibold text-slate-200">Confidence (1–10)</span>
              <span className="font-mono text-emerald-300">{confidence} / 10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={confidence}
              onChange={(e) => setConfidence(Number(e.target.value))}
              className="mt-1.5 w-full accent-[#4ADE80]"
            />
          </label>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-inset p-4">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
                Classifier Output
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${result.badgeClass}`}
              >
                {result.label}
              </span>
            </div>

            <p className="mt-2 text-[34px] font-bold tracking-[-0.02em] text-slate-50">
              {result.score}
              <span className="ml-1 text-[16px] font-medium text-slate-400">/100</span>
            </p>
            <p className="mt-1 text-[12px] text-slate-300">{result.recommendation}</p>
          </div>

          <div className="mt-4 space-y-2">
            {result.features.map((f) => (
              <div key={f.name}>
                <div className="flex justify-between text-[11.5px]">
                  <span className="text-slate-300">
                    {f.name} ({Math.round(f.weight * 100)}% weight)
                  </span>
                  <span className="font-mono text-slate-200">
                    {f.norm.toFixed(0)}/100
                  </span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-surface">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${
                      f.name === result.weakest.name ? 'bg-amber' : 'bg-primary'
                    }`}
                    style={{ width: `${f.norm}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-3 rounded-lg border border-amber/30 bg-amber/10 px-3 py-2 text-[12px] text-amber">
            Weakest factor: <strong className="text-white">{result.weakest.name}</strong> ({result.weakest.raw}). Boosting this lifts your readiness fastest!
          </p>
        </div>
      </div>
    </div>
  )
}

function PracticeActivity({ activity }) {
  if (!activity) return null

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
      <div className="flex items-center gap-3 border-b border-border-subtle pb-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/35 bg-primary/10 text-primary">
          <SparkleIcon className="h-4 w-4" />
        </div>
        <div>
          <p className="text-[11px] font-semibold tracking-[0.08em] text-primary uppercase">
            Interactive Practice Activity
          </p>
          <h3 className="text-[16px] font-bold text-slate-50">{activity.title}</h3>
        </div>
      </div>

      <div className="mt-4">
        {activity.type === 'classify-approach' && (
          <ClassifyApproachActivity activity={activity} />
        )}
        {activity.type === 'feature-estimator' && (
          <FeatureEstimatorActivity activity={activity} />
        )}
        {activity.type === 'train-test-simulator' && (
          <TrainTestSimulatorActivity activity={activity} />
        )}
        {activity.type === 'study-classifier-sandbox' && (
          <StudyClassifierSandboxActivity activity={activity} />
        )}
      </div>
    </div>
  )
}

export default PracticeActivity
