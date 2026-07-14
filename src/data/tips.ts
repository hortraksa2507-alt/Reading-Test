import type { Tip } from '../types'

export const TIPS: Tip[] = [
  {
    id: 'skim-scan',
    title: 'Skim first, then scan',
    levels: 'all',
    summary:
      'Do not start by reading every word. Get the map of the text, then hunt for answers.',
    steps: [
      'Skim the title, first sentence of each paragraph, and any repeated names or dates.',
      'Read the question and underline key words (who, when, why, numbers, names).',
      'Scan the passage for those keywords or synonyms.',
      'Only then read the surrounding sentences carefully.',
    ],
  },
  {
    id: 'keywords',
    title: 'Watch for paraphrases',
    levels: ['A2', 'B1', 'B2', 'C1'],
    summary:
      'Correct answers rarely copy the passage word for word. Look for the same idea in new clothes.',
    steps: [
      'Circle important nouns and verbs in the question.',
      'Ask: what other words could mean the same thing?',
      'Eliminate options that use familiar words but change the meaning.',
      'Prefer the option that matches the idea, not just the vocabulary.',
    ],
  },
  {
    id: 'main-idea',
    title: 'Separate main idea from detail',
    levels: 'all',
    summary:
      'Main-idea questions ask what the whole text is doing. Detail questions ask about one fact.',
    steps: [
      'For main idea: ignore examples and check what most paragraphs support.',
      'For detail: go back to the exact line — do not answer from memory.',
      'If an option is true but too narrow, it is usually a detail, not the main idea.',
      'If an option is broader than the text, it is probably wrong.',
    ],
  },
  {
    id: 'context-vocab',
    title: 'Guess vocabulary from context',
    levels: ['A1', 'A2', 'B1'],
    summary:
      'You do not need every word. Use the sentence around an unknown word as a clue.',
    steps: [
      'Read the full sentence before and after the difficult word.',
      'Decide if the word feels positive, negative, a person, a place, or an action.',
      'Replace it mentally with a simple word and check if the sentence still makes sense.',
      'Do not stop reading — continue and let later lines confirm your guess.',
    ],
  },
  {
    id: 'true-false',
    title: 'True / False traps',
    levels: 'all',
    summary:
      'False statements often change one small detail: a name, a time, a cause, or a quantity.',
    steps: [
      'Find the exact sentence the statement refers to.',
      'Compare every content word: subject, verb, object, time, place.',
      'If the text does not say it, do not invent it — “not given” style thinking helps even on True/False items.',
      'One wrong word can flip the whole statement.',
    ],
  },
  {
    id: 'inference',
    title: 'Infer without overreaching',
    levels: ['B1', 'B2', 'C1'],
    summary:
      'Inference means what must be true from the clues — not what might be interesting.',
    steps: [
      'Ask: which option is strongly supported by the text?',
      'Reject options that need outside knowledge or extreme words (always, never, everyone).',
      'Tone words (concerned, sceptical, optimistic) matter at B2/C1 — match attitude, not only facts.',
      'If two options feel possible, choose the one closest to the writer’s evidence.',
    ],
  },
  {
    id: 'structure',
    title: 'Follow the writer’s structure',
    levels: ['B2', 'C1'],
    summary:
      'Advanced texts argue. Spot contrast words and you spot the real point.',
    steps: [
      'Mark signal words: however, yet, instead, although, in practice, the wiser question…',
      'The sentence after a contrast marker often carries the writer’s real view.',
      'Examples support; conclusions judge. Know which is which.',
      'Ask what problem the final paragraph is trying to solve.',
    ],
  },
  {
    id: 'time',
    title: 'Manage your time like a pro',
    levels: 'all',
    summary:
      'Accuracy beats speed — but stuck questions steal points from easier ones.',
    steps: [
      'Spend more time on the passage map (skim) than on the first question.',
      'If two options remain after 60–90 seconds, mark your best guess and move on.',
      'Return to hard items with fresh eyes after easier ones.',
      'Always leave 1–2 minutes to check flagged answers.',
    ],
  },
]
