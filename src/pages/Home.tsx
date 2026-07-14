import { Link } from 'react-router-dom'
import { overallStats } from '../lib/progress'
import './Home.css'

export function Home() {
  const stats = overallStats()

  return (
    <section className="home">
      <div className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow">Reading comprehension</p>
          <h1 className="home-brand">Lumina</h1>
          <p className="home-lead">
            Clear practice for every CEFR level — over 20 passages each, from first facts at A1 to nuance at C1.
          </p>
          <div className="home-actions">
            <Link to="/levels" className="btn btn-primary">
              Start practicing
            </Link>
            <Link to="/tips" className="btn btn-ghost">
              Tips &amp; tricks
            </Link>
          </div>
        </div>
        <div className="home-visual" aria-hidden="true">
          <div className="page-stack">
            <div className="page page-back" />
            <div className="page page-mid" />
            <div className="page page-front">
              <span className="page-line short" />
              <span className="page-line" />
              <span className="page-line" />
              <span className="page-line mid" />
              <span className="page-line" />
              <span className="page-line short" />
            </div>
          </div>
        </div>
      </div>

      {stats.sessions > 0 && (
        <div className="home-strip" aria-label="Your recent progress">
          <div>
            <strong>{stats.sessions}</strong>
            <span>sessions</span>
          </div>
          <div>
            <strong>{stats.avgPercent}%</strong>
            <span>average</span>
          </div>
          <div>
            <strong>{stats.passagesTried}</strong>
            <span>passages</span>
          </div>
        </div>
      )}
    </section>
  )
}
