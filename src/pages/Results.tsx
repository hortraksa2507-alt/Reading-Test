import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { getPassageById } from '../data/passages'
import './Results.css'

interface ResultsState {
  score: number
  total: number
  answers: Record<string, number | null>
}

export function Results() {
  const { passageId } = useParams()
  const location = useLocation()
  const passage = passageId ? getPassageById(passageId) : undefined
  const state = location.state as ResultsState | null

  if (!passage || !state) {
    return <Navigate to={passage ? `/practice/${passage.id}` : '/levels'} replace />
  }

  const percent = Math.round((state.score / state.total) * 100)
  const tone =
    percent >= 80 ? 'strong' : percent >= 60 ? 'good' : percent >= 40 ? 'ok' : 'keep'

  const message =
    tone === 'strong'
      ? 'Excellent reading — your answers track the text closely.'
      : tone === 'good'
        ? 'Solid work. Re-read the missed items and their explanations.'
        : tone === 'ok'
          ? 'You are building the skill. Use Tips before the next attempt.'
          : 'Keep going. Skim, scan, then answer — try this passage once more.'

  return (
    <section className="results">
      <header className={`results-hero tone-${tone}`}>
        <p className="eyebrow">{passage.level} · {passage.title}</p>
        <h1>
          {state.score}/{state.total}
        </h1>
        <p className="results-percent">{percent}%</p>
        <p className="results-message">{message}</p>
        <div className="home-actions">
          <Link to={`/practice/${passage.id}`} className="btn btn-primary">
            Try again
          </Link>
          <Link to="/levels" className="btn btn-ghost">
            Other passages
          </Link>
          <Link to="/tips" className="btn btn-ghost">
            Review tips
          </Link>
        </div>
      </header>

      <div className="review-list">
        <h2>Answer review</h2>
        {passage.questions.map((q, i) => {
          const chosen = state.answers[q.id]
          const correct = chosen === q.answer
          return (
            <article key={q.id} className={correct ? 'review ok' : 'review bad'}>
              <h3>
                <span>{i + 1}.</span> {q.prompt}
              </h3>
              <p>
                Your answer:{' '}
                <strong>{chosen === null || chosen === undefined ? '—' : q.options[chosen]}</strong>
              </p>
              {!correct && (
                <p>
                  Correct: <strong>{q.options[q.answer]}</strong>
                </p>
              )}
              <p className="why">{q.explanation}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
