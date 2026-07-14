import { TIPS } from '../data/tips'
import type { CefrLevel } from '../types'
import './Tips.css'

function levelLabel(levels: CefrLevel[] | 'all') {
  if (levels === 'all') return 'All levels'
  return levels.join(' · ')
}

export function Tips() {
  return (
    <section className="tips">
      <header className="page-head tips-head">
        <h1>Tips &amp; tricks</h1>
        <p>
          Practical reading strategies for CEFR practice — skim for the map, scan for evidence,
          and watch for paraphrases.
        </p>
      </header>

      <div className="tips-grid">
        {TIPS.map((tip, index) => (
          <article
            key={tip.id}
            className="tip-block"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <div className="tip-top">
              <h2>{tip.title}</h2>
              <span className="tip-levels">{levelLabel(tip.levels)}</span>
            </div>
            <p className="tip-summary">{tip.summary}</p>
            <ol>
              {tip.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  )
}
