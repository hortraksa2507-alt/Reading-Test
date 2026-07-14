import { Link } from 'react-router-dom'
import { getPassageById, LEVELS } from '../data/passages'
import { loadProgress } from '../lib/progress'
import './Progress.css'

export function Progress() {
  const { attempts } = loadProgress()

  return (
    <section className="progress-page">
      <header className="page-head">
        <h1>Your progress</h1>
        <p>Recent attempts are saved on this device so you can track improvement by level.</p>
      </header>

      {!attempts.length ? (
        <div className="empty">
          <p>No attempts yet. Pick a level and complete a passage.</p>
          <Link to="/levels" className="btn btn-primary">
            Start practicing
          </Link>
        </div>
      ) : (
        <>
          <div className="level-summary">
            {LEVELS.map((meta) => {
              const levelAttempts = attempts.filter((a) => a.level === meta.level)
              if (!levelAttempts.length) {
                return (
                  <div key={meta.level} className="sum-chip muted">
                    <strong>{meta.level}</strong>
                    <span>Not started</span>
                  </div>
                )
              }
              const avg =
                levelAttempts.reduce((s, a) => s + a.score / a.total, 0) /
                levelAttempts.length
              return (
                <div key={meta.level} className="sum-chip">
                  <strong>{meta.level}</strong>
                  <span>{Math.round(avg * 100)}% avg · {levelAttempts.length} tries</span>
                </div>
              )
            })}
          </div>

          <ul className="attempt-list">
            {attempts.map((a) => {
              const passage = getPassageById(a.passageId)
              const when = new Date(a.at).toLocaleString(undefined, {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })
              return (
                <li key={`${a.passageId}-${a.at}`}>
                  <div>
                    <strong>
                      {a.level} · {passage?.title ?? a.passageId}
                    </strong>
                    <span>{when}</span>
                  </div>
                  <em>
                    {a.score}/{a.total}
                  </em>
                </li>
              )
            })}
          </ul>
        </>
      )}
    </section>
  )
}
