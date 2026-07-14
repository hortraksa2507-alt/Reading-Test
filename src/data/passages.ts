import type { LevelMeta, Passage, CefrLevel } from '../types'
import a1 from './passages/a1.json'
import a2 from './passages/a2.json'
import b1 from './passages/b1.json'
import b2 from './passages/b2.json'
import c1 from './passages/c1.json'

export const LEVELS: LevelMeta[] = [
  {
    level: 'A1',
    name: 'Beginner',
    description: 'Short, everyday texts. Simple sentences and familiar words.',
    focus: 'Find basic facts: who, what, where.',
  },
  {
    level: 'A2',
    name: 'Elementary',
    description: 'Simple connected texts about routine life and clear needs.',
    focus: 'Understand the main idea and a few details.',
  },
  {
    level: 'B1',
    name: 'Intermediate',
    description: 'Clear standard texts on familiar topics and personal interest.',
    focus: 'Follow an argument and pick out specific information.',
  },
  {
    level: 'B2',
    name: 'Upper Intermediate',
    description: 'Articles and reports with viewpoints and some complex language.',
    focus: 'Infer meaning and compare opinions.',
  },
  {
    level: 'C1',
    name: 'Advanced',
    description: 'Longer, denser texts with nuance, tone, and implied meaning.',
    focus: 'Read between the lines and evaluate attitude.',
  },
]

export const PASSAGES: Passage[] = [
  ...(a1 as Passage[]),
  ...(a2 as Passage[]),
  ...(b1 as Passage[]),
  ...(b2 as Passage[]),
  ...(c1 as Passage[]),
]

export function getPassagesByLevel(level: string): Passage[] {
  return PASSAGES.filter((p) => p.level === level)
}

export function getPassageById(id: string): Passage | undefined {
  return PASSAGES.find((p) => p.id === id)
}

export function passageCount(level?: CefrLevel): number {
  if (!level) return PASSAGES.length
  return getPassagesByLevel(level).length
}
