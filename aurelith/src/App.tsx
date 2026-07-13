import { useEffect, useState, type CSSProperties } from 'react'

type Work = {
  number: string
  title: string
  place: string
  year: string
  material: string
  image: string
  alt: string
}

const imageUrl = (fileName: string) => `${import.meta.env.BASE_URL}images/${fileName}`

const works: Work[] = [
  {
    number: '01',
    title: 'The Silent Elevation',
    place: 'London / South Bank',
    year: '1963',
    material: 'Board-formed concrete',
    image: imageUrl('elevation.jpg'),
    alt: 'Monumental concrete facade divided by severe geometric shadows',
  },
  {
    number: '02',
    title: 'Weight of Light',
    place: 'Berlin / Hansaviertel',
    year: '1957',
    material: 'Cast concrete and glass',
    image: imageUrl('stair.jpg'),
    alt: 'Concrete stair and angular facade under a white sky',
  },
  {
    number: '03',
    title: 'A Room for the Sky',
    place: 'Santiago / Civic Centre',
    year: '1974',
    material: 'Steel, stone, concrete',
    image: imageUrl('geometry.jpg'),
    alt: 'Dark geometric architecture framed against a pale sky',
  },
  {
    number: '04',
    title: 'The Long Shadow',
    place: 'Marseille / North Quarter',
    year: '1952',
    material: 'Rough aggregate concrete',
    image: imageUrl('interior.jpg'),
    alt: 'Interior concrete structure with a long diagonal shaft of light',
  },
]

function Arrow() {
  return <span className="arrow" aria-hidden="true">↗</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeWork, setActiveWork] = useState(0)

  useEffect(() => {
    document.body.classList.toggle('menu-is-open', menuOpen)
    return () => document.body.classList.remove('menu-is-open')
  }, [menuOpen])

  const handleHeroPointer = (event: React.PointerEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2
    event.currentTarget.style.setProperty('--hero-x', `${(x * 10).toFixed(2)}px`)
    event.currentTarget.style.setProperty('--hero-y', `${(y * 6).toFixed(2)}px`)
  }

  const resetHeroPointer = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--hero-x', '0px')
    event.currentTarget.style.setProperty('--hero-y', '0px')
  }

  const jumpTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="site-shell">
      <div className="opening-mark" aria-hidden="true">
        <span>AURELITH / 2026</span>
        <i />
      </div>

      <header className="masthead">
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen((open) => !open)}>
          <span className="menu-glyph" aria-hidden="true"><i /><i /></span>
          <span>{menuOpen ? 'Close' : 'Index'}</span>
        </button>
        <a className="site-name" href="#top" onClick={() => setMenuOpen(false)}>AURELITH</a>
        <span className="masthead-meta">A photographic study / 2026</span>
      </header>

      <nav className={menuOpen ? 'site-menu is-open' : 'site-menu'} id="site-menu" aria-label="Site index">
        <p className="menu-kicker">Exhibition index</p>
        <button type="button" onClick={() => jumpTo('works')}><span>01</span> The works <Arrow /></button>
        <button type="button" onClick={() => jumpTo('interlude')}><span>02</span> Poster interlude <Arrow /></button>
        <button type="button" onClick={() => jumpTo('archive')}><span>03</span> Archive notes <Arrow /></button>
        <p className="menu-foot">Concrete / shadow / scale</p>
      </nav>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title" onPointerMove={handleHeroPointer} onPointerLeave={resetHeroPointer}>
          <div className="hero-image-wrap">
            <img className="hero-image" src={imageUrl('hero.jpg')} alt="Brutalist concrete structure seen from below against a faded gray sky" fetchPriority="high" />
          </div>
          <div className="hero-rule hero-rule-top" aria-hidden="true" />
          <div className="hero-rule hero-rule-bottom" aria-hidden="true" />
          <p className="hero-location">A study in mass / light / silence</p>
          <h1 id="hero-title" className="hero-title">
            <span>AURE</span><span className="hero-title-offset">LITH</span><span className="hero-title-outline">/ 26</span>
          </h1>
          <p className="hero-note">Architecture is at its most exact when nothing is added.</p>
          <span className="hero-index">00 — 24</span>
          <button className="hero-enter" type="button" onClick={() => jumpTo('works')}>Enter the study <Arrow /></button>
        </section>

        <section className="intro spread-light" aria-labelledby="intro-title">
          <div className="spread-number">I / IV</div>
          <div className="intro-block reveal">
            <p className="section-label">A photographic record</p>
            <h2 id="intro-title">
              <span>Forms</span>
              <span>that <em>refuse</em></span>
              <span>the soft edge.</span>
            </h2>
          </div>
          <figure className="intro-image reveal">
            <img src={imageUrl('geometry.jpg')} alt="Concrete geometry cut by a narrow field of pale sky" />
            <figcaption>Field note / geometry and void</figcaption>
          </figure>
          <p className="intro-copy reveal">Four structures. Four conditions of light. The camera stays close to the material and lets the building hold the frame.</p>
          <div className="intro-line" aria-hidden="true" />
          <p className="intro-index">London / Berlin / Santiago / Marseille</p>
        </section>

        <section className="works-section" id="works" aria-labelledby="works-title">
          <div className="works-heading reveal">
            <p className="section-label">The works</p>
            <h2 id="works-title"><span>Concrete</span><span>in four acts.</span></h2>
          </div>
          <div className="works-layout">
            <div className="works-preview reveal" key={works[activeWork].image}>
              <img src={works[activeWork].image} alt={works[activeWork].alt} />
              <span className="preview-index">Plate / {works[activeWork].number}</span>
              <span className="preview-caption">{works[activeWork].material}</span>
            </div>
            <div className="works-list" role="list">
              {works.map((work, index) => (
                <button
                  className={activeWork === index ? 'work-row is-active' : 'work-row'}
                  type="button"
                  role="listitem"
                  key={work.number}
                  onMouseEnter={() => setActiveWork(index)}
                  onFocus={() => setActiveWork(index)}
                  onClick={() => setActiveWork(index)}
                >
                  <span className="work-number">{work.number}</span>
                  <span className="work-title">{work.title}</span>
                  <span className="work-place">{work.place}</span>
                  <span className="work-year">{work.year}</span>
                  <Arrow />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="image-spread" aria-label="Study of concrete and light">
          <div className="image-spread-copy reveal">
            <p className="section-label">Plate 02 / Material study</p>
            <p className="image-spread-title"><span>A wall</span><span>is a measure</span><span>of time.</span></p>
            <p className="image-spread-meta">Surface / 04:37 PM<br />North light / no retouching</p>
          </div>
          <figure className="image-tall reveal">
            <img src={imageUrl('detail.jpg')} alt="Close architectural detail of weathered concrete and steel" />
            <figcaption>Detail / weathered concrete, exposed aggregate</figcaption>
          </figure>
          <div className="image-spread-letter" aria-hidden="true">A</div>
        </section>

        <section className="plate-sequence" aria-label="Continuous photographic plates">
          <div className="plate-sequence-head reveal">
            <p className="section-label">Plates 03—05 / Continuous record</p>
            <p className="plate-sequence-title">Three cuts<br /><em>through mass.</em></p>
          </div>
          <figure className="plate plate-wide reveal">
            <img src={imageUrl('stair.jpg')} alt="Black and white concrete structure with hard diagonal planes" />
            <figcaption>03 / Edge condition</figcaption>
          </figure>
          <figure className="plate plate-tall reveal">
            <img src={imageUrl('geometry.jpg')} alt="Weathered concrete facade with repeating geometric openings" />
            <figcaption>04 / Repetition and void</figcaption>
          </figure>
          <figure className="plate plate-small reveal">
            <img src={imageUrl('interior.jpg')} alt="Monumental concrete tower and deep architectural shadow" />
            <figcaption>05 / The vertical room</figcaption>
          </figure>
          <div className="plate-sequence-word" aria-hidden="true">RAW</div>
        </section>

        <section className="interlude" id="interlude" aria-labelledby="interlude-title">
          <div className="interlude-grid" aria-hidden="true" />
          <figure className="interlude-image" aria-hidden="true">
            <img src={imageUrl('interior.jpg')} alt="" />
          </figure>
          <p className="interlude-label">Poster interlude / 03</p>
          <h2 id="interlude-title" className="interlude-title">
            <span>NO</span><span className="interlude-shift">DECOR</span><span className="interlude-vertical">ATION</span>
          </h2>
          <p className="interlude-copy">The image is not an illustration of the building. It is the building, reduced to pressure, proportion and light.</p>
          <span className="interlude-mark">FORM / 01</span>
        </section>

        <section className="archive spread-light" id="archive" aria-labelledby="archive-title">
          <div className="archive-top reveal">
            <p className="section-label">Archive notes</p>
            <h2 id="archive-title"><span>Against</span><span><em>the weather.</em></span></h2>
          </div>
          <div className="archive-word" aria-hidden="true">WEATHER</div>
          <figure className="archive-image reveal">
            <img src={imageUrl('elevation.jpg')} alt="Weathered concrete elevation fading into a pale overcast sky" />
            <figcaption>Archive plate / South Bank, 1963</figcaption>
          </figure>
          <div className="archive-body">
            <p className="archive-lede reveal">AURELITH documents a narrow line of post-war architecture where structure becomes image and image becomes evidence.</p>
            <dl className="archive-data reveal">
              <div><dt>Edition</dt><dd>01 / 04</dd></div>
              <div><dt>Photographer</dt><dd>Studio North Field</dd></div>
              <div><dt>Format</dt><dd>35mm / high contrast</dd></div>
              <div><dt>Printed</dt><dd>Berlin, 2026</dd></div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>AURELITH</span>
        <span>Concrete / shadow / scale</span>
        <span>© 2026</span>
      </footer>
    </div>
  )
}

export type StyleVars = CSSProperties & { '--i'?: number }

export default App
