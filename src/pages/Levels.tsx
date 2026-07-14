import { Link } from 'react-router-dom'
import { LEVELS, getPassagesByLevel } from '../data/passages'
import { bestScoreForPassage } from '../lib/progress'
import './Levels.css'

export function Levels() {
  return (
    <section className="levels">
      <header className="page-head">
        <h1>Choose your level</h1>
        <p>Each level includes short passages and comprehension questions matched to that stage.</p>
      </header>

      <div className="level-list">
        {LEVELS.map((meta, index) => {
          const passages = getPassagesByLevel(meta.level)
          return (
            <article
              key={meta.level}
              className="level-block"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <div className="level-heading">
                <span className={`level-badge level-${meta.level.toLowerCase()}`}>
                  {meta.level}
                </span>
                <div>
                  <h2>{meta.name}</h2>
                  <p>{meta.description}</p>
                </div>
              </div>
              <p className="level-focus">
                <span>Focus</span> {meta.focus}
              </p>
              <ul className="passage-list">
                {passages.map((passage) => {
                  const best = bestScoreForPassage(passage.id)
                  return (
                    <li key={passage.id}>
                      <Link to={`/practice/${passage.id}`} className="passage-link">
                        <div>
                          <strong>{passage.title}</strong>
                          <span>
                            {passage.topic} · {passage.wordCount} words · {passage.questions.length}{' '}
                            questions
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
            </article>
          )
        })}
      </div>
    </section>
  )
}
