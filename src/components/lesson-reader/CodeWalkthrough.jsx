import { useState } from 'react'
import { CheckIcon, CodeIcon } from '../Icons.jsx'

// Reusable code block + expected output + clickable step-by-step walkthrough.
function CodeWalkthrough({ codeExample }) {
  const [copied, setCopied] = useState(false)
  const [activeStepIdx, setActiveStepIdx] = useState(0)

  if (!codeExample) return null

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeExample.code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  }

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10 text-secondary">
            <CodeIcon className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.08em] text-secondary uppercase">
              Working Code Example · {codeExample.language}
            </p>
            <h3 className="text-[16px] font-bold text-slate-50">
              {codeExample.title}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-subtle bg-elevated px-3 py-1.5 text-[12px] font-semibold text-slate-200 transition hover:border-border-strong hover:text-white"
        >
          {copied && <CheckIcon className="h-3.5 w-3.5 text-primary" />}
          <span>{copied ? 'Copied!' : 'Copy code'}</span>
        </button>
      </div>

      {/* Code block with line numbers */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-border-subtle bg-app">
        <pre className="p-4 font-mono text-[12.5px] leading-[1.65] text-slate-100">
          <code>
            {codeExample.code.split('\n').map((line, index) => (
              <div key={index} className="flex">
                <span className="mr-4 inline-block w-6 shrink-0 select-none text-right text-slate-500">
                  {index + 1}
                </span>
                <span
                  className={
                    line.trim().startsWith('#') ? 'text-slate-400 italic' : 'text-sky-200'
                  }
                >
                  {line || ' '}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Expected output */}
      {codeExample.expectedOutput && (
        <div className="mt-3.5 rounded-xl border border-primary/25 bg-inset p-3.5">
          <p className="text-[10.5px] font-bold tracking-[0.08em] text-primary uppercase">
            Expected Output
          </p>
          <pre className="mt-1.5 overflow-x-auto font-mono text-[12px] leading-relaxed text-emerald-300">
            <code>{codeExample.expectedOutput}</code>
          </pre>
        </div>
      )}

      {/* Step-by-step walkthrough */}
      {codeExample.steps?.length > 0 && (
        <div className="mt-5">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
            Step-by-Step Code Explanation
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {codeExample.steps.map((step, index) => {
              const isActive = activeStepIdx === index
              return (
                <button
                  key={`${step.lines}-${index}`}
                  type="button"
                  onClick={() => setActiveStepIdx(index)}
                  className={`cursor-pointer rounded-xl border p-3.5 text-left transition ${
                    isActive
                      ? 'border-secondary/60 bg-secondary/10'
                      : 'border-border-subtle bg-inset hover:border-border-strong'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-secondary">
                      {step.lines}
                    </span>
                    <span className="text-[10.5px] font-semibold text-slate-500">
                      Step {index + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] font-semibold text-slate-50">
                    {step.title}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-slate-300">
                    {step.explanation}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default CodeWalkthrough
