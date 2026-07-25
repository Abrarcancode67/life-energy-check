"use client"

import { useMemo, useState } from "react"
import type { EnergyType, QuizQuestion } from "@/lib/quiz-data"
import { buildQuiz, scoreQuiz, type QuizResult } from "@/lib/quiz-logic"
import { ThemeToggle } from "@/components/theme-toggle"
import { StartScreen } from "@/components/start-screen"
import { QuestionScreen } from "@/components/question-screen"
import { ResultsScreen } from "@/components/results-screen"

type Stage = "start" | "quiz" | "results"

export function LifeEnergyQuiz() {
  const [stage, setStage] = useState<Stage>("start")
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<EnergyType[]>([])

  const result: QuizResult | null = useMemo(() => {
    if (stage !== "results" || answers.length === 0) return null
    return scoreQuiz(answers)
  }, [stage, answers])

  function start() {
    setQuestions(buildQuiz())
    setCurrent(0)
    setAnswers([])
    setStage("quiz")
  }

  function handleAnswer(type: EnergyType) {
    const nextAnswers = [...answers, type]
    setAnswers(nextAnswers)
    if (current + 1 >= questions.length) {
      setStage("results")
    } else {
      setCurrent((c) => c + 1)
    }
  }

  return (
    <main className="relative flex min-h-svh flex-col items-center px-4 py-6 sm:px-6 sm:py-10">
      {/* Top bar */}
      <div className="mb-8 flex w-full max-w-3xl items-center justify-between">
        <button
          type="button"
          onClick={() => setStage("start")}
          className="font-display text-lg font-extrabold tracking-tight"
        >
          Life Energy<span className="text-primary"> Check</span>
        </button>
        <ThemeToggle />
      </div>

      <div className="flex w-full flex-1 items-center justify-center">
        {stage === "start" && <StartScreen onStart={start} />}
        {stage === "quiz" && questions.length > 0 && (
          <QuestionScreen
            question={questions[current]}
            index={current}
            total={questions.length}
            onAnswer={handleAnswer}
          />
        )}
        {stage === "results" && result && (
          <ResultsScreen result={result} total={answers.length} onRetake={start} />
        )}
      </div>
    </main>
  )
}
