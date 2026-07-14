import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { LEVELS, getPassagesByLevel, passageCount } from '../data/passages'
import { bestScoreForPassage } from '../lib/progress'
import type { CefrLevel } from '../types'
import './Levels.css'

export function Levels() {
  const [query, setQuery] = useState('')
  const [openLevel, setOpenLevel] = useState<CefrLevel | 'all'>('all')
  const total = passageCount()

  const filteredByLevel = useMemo(() => {
    const q = query.trim().toLowerCase()
    return LEVELS.map((meta) => {
      const passages = getPassagesByLevel(meta.level).filter((p) => {
        if (!q) return true
        return (
          p.title.toLowerCase().includes(q) ||
          p.topic.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q)
        )
      })
      return { meta, passages }
    }).filter((block) => openLevel === 'all' || block.meta.level === openLevel)
  }, [query, openLevel])

  return (
    <section className="levels">
      <header className="page-head">
        <h1>Choose your level</h1>
        <p>
          {total} practice passages across A1–C1 — more than 20 at every level, each with
          comprehension questions.
        </p>
      </header>

      <div className="levels-toolbar">
        <label className="search-field">
          <span className="visually-hidden">Search passages</span>
          <input
            type="search"
            placeholder="Search title or topic…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="level-filters" role="tablist" aria-label="Filter by level">
          <button
            type="button"
            className={openLevel === 'all' ? 'chip active' : 'chip'}
            onClick={() => setOpenLevel('all')}
          >
            All
          </button>
          {LEVELS.map((meta) => (
            <button
              key={meta.level}
              type="button"
              className={openLevel === meta.level ? 'chip active' : 'chip'}
              onClick={() => setOpenLevel(meta.level)}
            >
              {meta.level}
              <em>{passageCount(meta.level)}</em>
            </button>
          ))}
        </div>
      </div>

      <div className="level-list">
        {filteredByLevel.map(({ meta, passages }, index) => (
          <article
            key={meta.level}
            className="level-block"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="level-heading">
              <span className={`level-badge level-${meta.level.toLowerCase()}`}>
                {meta.level}
              </span>
              <div>
                <h2>
                  {meta.name}{' '}
                  <span className="count-pill">{passages.length} passages</span>
                </h2>
                <p>{meta.description}</p>
              </div>
            </div>
            <p className="level-focus">
              <span>Focus</span> {meta.focus}
            </p>
            {passages.length === 0 ? (
              <p className="no-matches">No passages match your search.</p>
            ) : (
              <ul className="passage-list">
                {passages.map((passage) => {
                  const best = bestScoreForPassage(passage.id)
                  return (
                    <li key={passage.id}>
                      <Link to={`/practice/${passage.id}`} className="passage-link">
                        <div>
                          <strong>{passage.title}</strong>
                          <span>
                            {passage.topic} · {passage.wordCount} words ·{' '}
                            {passage.questions.length} questions
                          </span>
                        </div>
                        {best !== null ? (
                          <em className="best">{Math.round(best * 100)}%</em>
                        ) : (
                          <em className="start">Start</em>
                        )}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
