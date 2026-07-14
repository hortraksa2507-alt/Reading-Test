import type { AttemptResult, CefrLevel } from '../types'

const KEY = 'lumina-progress-v1'

export interface ProgressState {
  attempts: AttemptResult[]
}

function empty(): ProgressState {
  return { attempts: [] }
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty()
    const parsed = JSON.parse(raw) as ProgressState
    if (!Array.isArray(parsed.attempts)) return empty()
    return parsed
  } catch {
    return empty()
  }
}

export function saveAttempt(result: AttemptResult): ProgressState {
  const state = loadProgress()
  state.attempts.unshift(result)
  state.attempts = state.attempts.slice(0, 40)
  localStorage.setItem(KEY, JSON.stringify(state))
  return state
}

export function bestScoreForPassage(passageId: string): number | null {
  const scores = loadProgress()
    .attempts.filter((a) => a.passageId === passageId)
    .map((a) => a.score / a.total)
  if (!scores.length) return null
  return Math.max(...scores)
}

export function attemptsByLevel(level: CefrLevel): AttemptResult[] {
  return loadProgress().attempts.filter((a) => a.level === level)
}

export function overallStats() {
  const attempts = loadProgress().attempts
  if (!attempts.length) {
    return { sessions: 0, avgPercent: 0, passagesTried: 0 }
  }
  const avg =
    attempts.reduce((sum, a) => sum + a.score / a.total, 0) / attempts.length
  const passagesTried = new Set(attempts.map((a) => a.passageId)).size
  return {
    sessions: attempts.length,
    avgPercent: Math.round(avg * 100),
    passagesTried,
  }
}
