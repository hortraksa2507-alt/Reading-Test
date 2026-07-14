export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1'

export type QuestionType = 'multiple' | 'truefalse'

export interface Question {
  id: string
  type: QuestionType
  prompt: string
  options: string[]
  answer: number
  explanation: string
}

export interface Passage {
  id: string
  level: CefrLevel
  title: string
  topic: string
  wordCount: number
  text: string
  questions: Question[]
}

export interface LevelMeta {
  level: CefrLevel
  name: string
  description: string
  focus: string
}

export interface Tip {
  id: string
  title: string
  levels: CefrLevel[] | 'all'
  summary: string
  steps: string[]
}

export interface AttemptResult {
  passageId: string
  level: CefrLevel
  score: number
  total: number
  at: string
}
