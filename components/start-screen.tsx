"use client"

import { Sparkles, ArrowRight } from "lucide-react"
import { TYPES, type EnergyType } from "@/lib/quiz-data"
import { TYPE_ICON, TYPE_CLASSES } from "@/components/type-icon"
import { QUESTIONS_PER_QUIZ } from "@/lib/quiz-data"

export function StartScreen({ onStart }: { onStart: () => void }) {
  const order: EnergyType[] = ["planner", "firefighter", "freespirit", "rock"]

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
      <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
        <Sparkles className="h-4 w-4" />
        {QUESTIONS_PER_QUIZ} quick questions · no wrong answers
      </span>

      <h1 className="text-balance font-display text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl">
        Life Energy Check
      </h1>

      <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
        Plans, chaos, decisions, people — everyone handles life a little differently. Answer{" "}
        {QUESTIONS_PER_QUIZ} everyday scenarios and discover your natural style. Which one are you?
      </p>

      <div className="mt-8 grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
        {order.map((id) => {
          const t = TYPES[id]
          const Icon = TYPE_ICON[id]
          const c = TYPE_CLASSES[id]
          return (
            <div
              key={id}
              className={`flex flex-col items-center gap-2 rounded-2xl border border-border ${c.bgSoft} px-3 py-4`}
            >
              <span className={`flex h-11 w-11 items-center justify-center rounded-full ${c.bg}`}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold leading-tight">{t.name}</span>
              <span className="text-xs text-muted-foreground">{t.tagline}</span>
            </div>
          )
        })}
      </div>

      <button
        type="button"
        onClick={onStart}
        className="group mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-[1.03] hover:shadow-xl hover:shadow-primary/30 active:scale-95"
      >
        Start the Quiz
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </button>

      <p className="mt-4 text-xs text-muted-foreground">
        Questions are drawn from a pool and shuffled — every retake is a little different.
      </p>
    </div>
  )
}
