"use client"

import { useState } from "react"
import { Check, Copy, RotateCcw, Sparkles } from "lucide-react"
import { TYPES, type EnergyType } from "@/lib/quiz-data"
import type { QuizResult } from "@/lib/quiz-logic"
import { TYPE_ICON, TYPE_CLASSES } from "@/components/type-icon"
import { BadgeCard } from "@/components/badge-card"

export function ResultsScreen({
  result,
  total,
  onRetake,
}: {
  result: QuizResult
  total: number
  onRetake: () => void
}) {
  const [copied, setCopied] = useState(false)
  const dominant = TYPES[result.dominant]
  const secondary = TYPES[result.secondary]
  const DomIcon = TYPE_ICON[result.dominant]
  const SecIcon = TYPE_ICON[result.secondary]
  const domClass = TYPE_CLASSES[result.dominant]
  const secClass = TYPE_CLASSES[result.secondary]

  async function copyShare() {
    try {
      await navigator.clipboard.writeText(dominant.shareLine)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const order: EnergyType[] = ["planner", "firefighter", "freespirit", "rock"]

  return (
    <div className="mx-auto w-full max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-600">
      {/* Hero */}
      <div className="flex flex-col items-center text-center">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
          <Sparkles className="h-4 w-4" />
          Your result is in
        </span>
        <span className={`flex h-20 w-20 items-center justify-center rounded-full ${domClass.bg} shadow-lg`}>
          <DomIcon className="h-9 w-9" />
        </span>
        <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          You are
        </p>
        <h1 className={`text-balance font-display text-5xl font-extrabold ${domClass.text} sm:text-6xl`}>
          {dominant.name}
        </h1>
        <p className="mt-1 text-lg font-semibold text-muted-foreground">{dominant.tagline}</p>
      </div>

      {/* Description + badge */}
      <div className="mt-8 grid gap-6 md:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
          <p className="text-pretty text-lg leading-relaxed">{dominant.description}</p>

          <h3 className="mt-6 mb-3 text-sm font-bold uppercase tracking-wide text-muted-foreground">
            Where you shine
          </h3>
          <ul className="flex flex-col gap-2">
            {dominant.strengths.map((s) => (
              <li key={s} className="flex items-start gap-2.5 text-base font-medium">
                <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${domClass.bg}`}>
                  <Check className="h-3.5 w-3.5" />
                </span>
                {s}
              </li>
            ))}
          </ul>

          <div className={`mt-5 rounded-2xl ${domClass.bgSoft} p-4`}>
            <p className="text-sm leading-relaxed">
              <span className="font-bold">Watch out: </span>
              {dominant.watchOut}
            </p>
          </div>

          {/* Secondary type */}
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-border p-4">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${secClass.bg}`}>
              <SecIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                With a strong streak of
              </p>
              <p className={`text-lg font-bold ${secClass.text}`}>{secondary.name}</p>
            </div>
          </div>
        </div>

        <div>
          <BadgeCard type={dominant} />
        </div>
      </div>

      {/* Score breakdown */}
      <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-sm">
        <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-muted-foreground">
          How your energy split
        </h3>
        <div className="flex flex-col gap-3">
          {order
            .map((id) => ({ id, score: result.scores[id] }))
            .sort((a, b) => b.score - a.score)
            .map(({ id, score }) => {
              const t = TYPES[id]
              const c = TYPE_CLASSES[id]
              const pct = Math.round((score / total) * 100)
              return (
                <div key={id} className="flex items-center gap-3">
                  <span className={`w-28 shrink-0 text-sm font-bold ${c.text}`}>{t.name}</span>
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-secondary">
                    <div
                      className={`h-full rounded-full ${c.bg}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-10 shrink-0 text-right text-sm font-semibold text-muted-foreground">
                    {pct}%
                  </span>
                </div>
              )
            })}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={copyShare}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-[1.03] active:scale-95 sm:w-auto"
        >
          {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
          {copied ? "Copied to clipboard!" : "Share Result"}
        </button>
        <button
          type="button"
          onClick={onRetake}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-border bg-card px-6 py-3.5 text-base font-bold text-foreground transition-all hover:scale-[1.03] hover:border-primary active:scale-95 sm:w-auto"
        >
          <RotateCcw className="h-5 w-5" />
          Retake Quiz
        </button>
      </div>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        {'"'}
        {dominant.shareLine}
        {'"'}
      </p>
    </div>
  )
}
