import { useEffect, useState, type CSSProperties } from 'react'

type Mode = 'Collect' | 'Orient' | 'Return'

const modes: Record<Mode, { index: string; statement: string; detail: string }> = {
  Collect: {
    index: 'A',
    statement: 'Catch the detour before it hardens into a task.',
    detail: 'Drop a reference into a live coordinate. The source stays with the adjacent work that gave it meaning.',
  },
  Orient: {
    index: 'B',
    statement: 'See the work around the thing you found.',
    detail: 'The field keeps a readable near and far. What was beside the page matters as much as the page itself.',
  },
  Return: {
    index: 'C',
    statement: 'Resume a thought in the frame it had.',
    detail: 'Come back to a fragment with its route, its loose ends, and the questions that were still open.',
  },
}

const archive = [
  ['A17', 'Diagram without a home', 'A reference held beside its original question.'],
  ['B04', 'No tab required', 'A return path that begins outside search.'],
  ['C12', 'The margin stayed open', 'A small fragment with its surrounding work.'],
  ['D09', 'Before the next decision', 'An unfinished line kept in view.'],
]

function Mark() {
  return <span className="mark" aria-hidden="true"><i /><b /></span>
}

function KineticWord({ className, text }: { className: string; text: string }) {
  return (
    <p className={className} aria-label={text}>
      {Array.from(text).map((character, index) => (
        <span aria-hidden="true" key={`${character}-${index}`} style={{ '--glyph-index': index } as CSSProperties}>
          {character === ' ' ? '\u00a0' : character}
        </span>
      ))}
    </p>
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [mode, setMode] = useState<Mode>('Collect')
  const [activeTrace, setActiveTrace] = useState<number | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1300)
    return () => window.clearTimeout(timer)
  }, [])

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2
    event.currentTarget.style.setProperty('--pointer-x', `${(x * 16).toFixed(2)}deg`)
    event.currentTarget.style.setProperty('--pointer-y', `${(y * 8).toFixed(2)}deg`)
  }

  const resetPointer = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--pointer-x', '0deg')
    event.currentTarget.style.setProperty('--pointer-y', '0deg')
  }

  return (
    <div className={loaded ? 'site is-loaded' : 'site'}>
      <div className="loader" aria-hidden={loaded}>
        <div className="loader-line loader-line-a" />
        <div className="loader-line loader-line-b" />
        <div className="loader-core"><Mark /></div>
        <span>NULLFIELD</span>
      </div>

      <header className="nav" aria-label="Primary navigation">
        <a className="wordmark" href="#signal" aria-label="NULLFIELD home"><Mark />NULLFIELD</a>
        <nav>
          <a href="#index">Modes</a>
          <a href="#trace">Archive</a>
          <button className="nav-request" onClick={() => setDialogOpen(true)}>Request access</button>
        </nav>
      </header>

      <main>
        <section
          className="signal section-field"
          id="signal"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          aria-labelledby="signal-title"
        >
          <div className="field-grid" aria-hidden="true" />
          <div className="hero-copy">
            <p className="field-caption">A spatial layer for the browser</p>
            <h1 id="signal-title"><span>The address</span><span>is not</span><span className="outline-word">the memory.</span></h1>
            <p className="hero-intro">NULLFIELD keeps the proximity, detours, and unfinished edges around the work you leave open.</p>
            <a className="text-link" href="#index">Enter the field <span aria-hidden="true">-&gt;</span></a>
          </div>
          <div className="hero-object" aria-hidden="true">
            <div className="sphere-shell">
              <i className="sphere-lat sphere-lat-a" /><i className="sphere-lat sphere-lat-b" /><i className="sphere-lat sphere-lat-c" /><i className="sphere-lat sphere-lat-d" /><i className="sphere-lat sphere-lat-e" />
              <i className="sphere-long sphere-long-a" /><i className="sphere-long sphere-long-b" /><i className="sphere-long sphere-long-c" /><i className="sphere-long sphere-long-d" />
              <div className="sphere-eclipse" /><div className="sphere-glint" /><div className="sphere-core" />
            </div>
          </div>
          <p className="coordinate">OPEN FIELD / 00.000 / NOW</p>
        </section>

        <section className="fold" aria-label="Fold">
          <div className="fold-line" />
          <div className="fold-vector" aria-hidden="true"><i /><b /><em /></div>
          <div className="fold-words">
            <KineticWord className="fold-word fold-word-one" text="A PAGE" />
            <KineticWord className="fold-word fold-word-two" text="IS A" />
            <KineticWord className="fold-word fold-word-three" text="POINT" />
          </div>
          <div className="fold-copy">It is never the whole place.</div>
        </section>

        <section className="index-section" id="index" aria-labelledby="index-title">
          <div className="section-heading">
            <p className="field-caption">Index</p>
            <h2 id="index-title">Three ways<br />to keep a thread.</h2>
          </div>
          <div className="mode-list" role="tablist" aria-label="NULLFIELD modes">
            {(Object.keys(modes) as Mode[]).map((item) => (
              <button
                className={mode === item ? 'mode-button is-active' : 'mode-button'}
                key={item}
                role="tab"
                aria-selected={mode === item}
                onClick={() => setMode(item)}
              >
                <span className="mode-index">{modes[item].index}</span>
                <span className="mode-name">{item}</span>
                <span className="mode-sign">+</span>
              </button>
            ))}
          </div>
          <div className="mode-expanded" role="tabpanel">
            <div className={`mode-diagram mode-${mode.toLowerCase()}`} aria-hidden="true"><i /><b /><em /></div>
            <div className="mode-copy" key={mode}>
              <p className="mode-statement">{modes[mode].statement}</p>
              <p className="mode-detail">{modes[mode].detail}</p>
            </div>
          </div>
        </section>

        <section className="drift" aria-labelledby="drift-title">
          <div className="drift-sticky">
            <div className="drift-copy">
              <p className="field-caption">Drift</p>
              <h2 id="drift-title">Nothing is<br />flat here.</h2>
              <p>Things gain weight when they stay close. A field gives that distance somewhere to live.</p>
            </div>
            <div className="depth-field" aria-hidden="true">
              <div className="raster-orbit raster-orbit-a" /><div className="raster-orbit raster-orbit-b" />
              <div className="raster-frame"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
              <div className="scan-window"><b /><span>near</span><span>held</span><span>later</span></div>
            </div>
          </div>
        </section>

        <section className="trace-section" id="trace" aria-labelledby="trace-title">
          <div className="section-heading trace-heading">
            <p className="field-caption">Trace</p>
            <h2 id="trace-title">A return<br />has a shape.</h2>
          </div>
          <div className="trace-stage">
            <div className={activeTrace === null ? 'trace-map' : `trace-map trace-map-${activeTrace}`} aria-hidden="true">
              <i className="trace-point trace-point-a" /><i className="trace-point trace-point-b" /><i className="trace-point trace-point-c" />
              <b className="trace-path trace-path-a" /><b className="trace-path trace-path-b" /><b className="trace-path trace-path-c" />
            </div>
            <div className="archive-list">
              {archive.map(([code, title, detail], index) => (
                <button
                  className={activeTrace === index ? 'archive-row is-active' : 'archive-row'}
                  key={code}
                  onMouseEnter={() => setActiveTrace(index)}
                  onFocus={() => setActiveTrace(index)}
                  onMouseLeave={() => setActiveTrace(null)}
                  onBlur={() => setActiveTrace(null)}
                >
                  <span>{code}</span><strong>{title}</strong><small>{detail}</small><i aria-hidden="true">-&gt;</i>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="threshold" aria-labelledby="threshold-title">
          <div className="threshold-grid" aria-hidden="true" />
          <div className="threshold-side-note" aria-hidden="true">NOT A LIST<br />NOT A TAB<br />NOT A PAGE</div>
          <p className="field-caption">Threshold</p>
          <h2 id="threshold-title">Bring it<br />back whole.</h2>
          <p>For work that is more useful in context than it is in a list.</p>
          <button className="threshold-button" onClick={() => setDialogOpen(true)}>Request access <span aria-hidden="true">-&gt;</span></button>
          <div className="threshold-matrix" aria-hidden="true">
            {Array.from({ length: 16 }).map((_, index) => <i key={index} />)}
            <b>what stays with it</b>
            <span>source</span><span>edge</span><span>detour</span>
          </div>
          <div className="threshold-rule threshold-rule-one" aria-hidden="true" />
          <div className="threshold-rule threshold-rule-two" aria-hidden="true" />
        </section>
      </main>

      <footer><a className="wordmark" href="#signal"><Mark />NULLFIELD</a><p>Make room for the way work actually returns.</p><a href="mailto:hello@nullfield.system">hello@nullfield.system</a></footer>

      {dialogOpen && (
        <div className="dialog-backdrop" role="presentation" onMouseDown={() => setDialogOpen(false)}>
          <section className="access-dialog" role="dialog" aria-modal="true" aria-labelledby="access-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="dialog-close" aria-label="Close access request" onClick={() => setDialogOpen(false)}>x</button>
            <p className="field-caption">Field access</p>
            <h2 id="access-title">Leave a marker.</h2>
            <p>Tell us what you are trying not to lose. We will send you the next opening.</p>
            <a className="dialog-mail" href="mailto:hello@nullfield.system?subject=Field%20access">Write to NULLFIELD <span aria-hidden="true">-&gt;</span></a>
          </section>
        </div>
      )}
    </div>
  )
}
