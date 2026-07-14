import { useMemo, useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { getPassageById } from '../data/passages'
import { saveAttempt } from '../lib/progress'
import './Practice.css'

export function Practice() {
  const { passageId } = useParams()
  const navigate = useNavigate()
  const passage = useMemo(
    () => (passageId ? getPassageById(passageId) : undefined),
    [passageId],
  )

  const [answers, setAnswers] = useState<Record<string, number | null>>({})
  const [submitted, setSubmitted] = useState(false)
  const [showPassageTip, setShowPassageTip] = useState(true)

  if (!passage) {
    return <Navigate to="/levels" replace />
  }

  const allAnswered = passage.questions.every((q) => answers[q.id] !== undefined && answers[q.id] !== null)

  function selectAnswer(questionId: string, index: number) {
    if (submitted) return
    setAnswers((prev) => ({ ...prev, [questionId]: index }))
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!passage || !allAnswered) return

    let score = 0
    for (const q of passage.questions) {
      if (answers[q.id] === q.answer) score += 1
    }

    saveAttempt({
      passageId: passage.id,
      level: passage.level,
      score,
      total: passage.questions.length,
      at: new Date().toISOString(),
    })

    setSubmitted(true)
    navigate(`/results/${passage.id}`, {
      state: { score, total: passage.questions.length, answers },
      replace: false,
    })
  }

  return (
    <section className="practice">
      <header className="practice-head">
        <Link to="/levels" className="back-link">
          ← Levels
        </Link>
        <div className="practice-meta">
          <span className={`level-badge level-${passage.level.toLowerCase()}`}>
            {passage.level}
          </span>
          <h1>{passage.title}</h1>
          <p>
            {passage.topic} · {passage.wordCount} words · {passage.questions.length} questions
          </p>
        </div>
      </header>

      {showPassageTip && (
        <aside className="practice-tip" role="note">
          <div>
            <strong>Quick trick</strong>
            <p>Skim the passage once, read each question, then scan for keywords before you choose.</p>
          </div>
          <button type="button" onClick={() => setShowPassageTip(false)} aria-label="Dismiss tip">
            Dismiss
          </button>
        </aside>
      )}

      <article className="passage-panel">
        <h2 className="visually-hidden">Passage</h2>
        {passage.text.split('\n\n').map((para) => (
          <p key={para.slice(0, 24)}>{para}</p>
        ))}
      </article>

      <form className="questions" onSubmit={onSubmit}>
        <h2>Questions</h2>
        {passage.questions.map((q, qi) => (
          <fieldset key={q.id} className="question">
            <legend>
              <span className="q-num">{qi + 1}</span>
              {q.prompt}
            </legend>
            <div className="options">
              {q.options.map((opt, oi) => {
                const selected = answers[q.id] === oi
                return (
                  <label key={opt} className={selected ? 'option selected' : 'option'}>
                    <input
                      type="radio"
                      name={q.id}
                      value={oi}
                      checked={selected}
                      onChange={() => selectAnswer(q.id, oi)}
                    />
                    <span>{opt}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>
        ))}

        <div className="submit-row">
          <p>{allAnswered ? 'Ready to check.' : 'Answer every question to continue.'}</p>
          <button type="submit" className="btn btn-primary" disabled={!allAnswered}>
            Check answers
          </button>
        </div>
      </form>
    </section>
  )
}
