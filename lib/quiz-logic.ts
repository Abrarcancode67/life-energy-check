import {
  QUESTION_POOL,
  QUESTIONS_PER_QUIZ,
  type EnergyType,
  type QuizQuestion,
} from "./quiz-data"

export function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** Draw a fresh set of questions with shuffled option order. */
export function buildQuiz(): QuizQuestion[] {
  const picked = shuffle(QUESTION_POOL).slice(0, QUESTIONS_PER_QUIZ)
  return picked.map((q) => ({
    ...q,
    options: shuffle(q.options),
  }))
}

export interface QuizResult {
  scores: Record<EnergyType, number>
  dominant: EnergyType
  secondary: EnergyType
}

const EMPTY_SCORES = (): Record<EnergyType, number> => ({
  planner: 0,
  firefighter: 0,
  freespirit: 0,
  rock: 0,
})

/**
 * Tally the selected answer types and determine dominant + secondary.
 * Ties are broken by a small random jitter so results feel natural.
 */
export function scoreQuiz(answers: EnergyType[]): QuizResult {
  const scores = EMPTY_SCORES()
  for (const a of answers) scores[a] += 1

  const ranked = (Object.keys(scores) as EnergyType[])
    .map((type) => ({ type, score: scores[type], jitter: Math.random() }))
    .sort((a, b) => b.score - a.score || b.jitter - a.jitter)

  return {
    scores,
    dominant: ranked[0].type,
    secondary: ranked[1].type,
  }
}
