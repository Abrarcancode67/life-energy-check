"use client"

import { useEffect, useState } from "react"
import { Check } from "lucide-react"
import type { EnergyType, QuizQuestion } from "@/lib/quiz-data"

const LETTERS = ["A", "B", "C", "D"]

export function QuestionScreen({
  question,
  index,
  total,
  onAnswer,
}: {
  question: QuizQuestion
  index: number
  total: number
  onAnswer: (type: EnergyType) => void
}) {
  const [selected, setSelected] = useState<number | null>(null)
  const [locked, setLocked] = useState(false)

  // Reset local state whenever a new question comes in.
  useEffect(() => {
    setSelected(null)
    setLocked(false)
  }, [question.id])

  function handleSelect(optionIndex: number, type: EnergyType) {
    if (locked) return
    setLocked(true)
    setSelected(optionIndex)
    // Let the tap animation play, then auto-advance.
    window.setTimeout(() => onAnswer(type), 520)
  }

  const progress = ((index + (locked ? 1 : 0)) / total) * 100

  return (
    <div className="mx-auto w-full max-w-2xl">
      {/* Progress */}
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between text-sm font-semibold">
          <span className="text-primary">
            {index + 1} <span className="text-muted-foreground">of {total}</span>
          </span>
          <span className="text-muted-foreground">{Math.round(((index + 1) / total) * 100)}%</span>
        </div>
        <div
          className="h-2.5 w-full overflow-hidden rounded-full bg-secondary"
          role="progressbar"
          aria-valuenow={index + 1}
          aria-valuemin={0}
          aria-valuemax={total}
        >
          <div
            className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${Math.max(progress, (index / total) * 100 + 4)}%` }}
          />
        </div>
      </div>

      <div key={question.id} className="animate-in fade-in slide-in-from-right-6 duration-400">
        <h2 className="text-balance font-display text-3xl font-bold leading-snug sm:text-4xl">
          {question.prompt}
        </h2>

        <div className="mt-7 flex flex-col gap-3">
          {question.options.map((opt, i) => {
            const isSelected = selected === i
            const dim = locked && !isSelected
            return (
              <button
                key={i}
                type="button"
                disabled={locked}
                onClick={() => handleSelect(i, opt.type)}
                className={[
                  "group flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all duration-300",
                  isSelected
                    ? "border-primary bg-primary/10 scale-[1.02] shadow-md"
                    : "border-border bg-card hover:border-primary/50 hover:bg-accent/40",
                  dim ? "opacity-40" : "opacity-100",
                  !locked ? "hover:scale-[1.01] active:scale-[0.99]" : "",
                ].join(" ")}
              >
                <span
                  className={[
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors",
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground group-hover:bg-primary/20",
                  ].join(" ")}
                >
                  {isSelected ? <Check className="h-5 w-5" /> : LETTERS[i]}
                </span>
                <span className="text-pretty text-base font-medium leading-snug sm:text-lg">
                  {opt.text}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
