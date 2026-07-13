import { FormEvent, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowRight, Check, Menu, RefreshCw, X } from 'lucide-react'

const image = (name: string) => import.meta.env.BASE_URL + 'images/' + name

const garments = [
  {
    id: 'axis-coat',
    name: 'Axis Coat',
    image: image('collection.jpg'),
    description: 'A continuous bias-cut plane shifts weight from shoulder to hem, holding its line while the body turns.',
    material: 'Bonded technical satin, internal steel tape',
    availability: 'Private appointment',
  },
  {
    id: 'vector-shell',
    name: 'Vector Shell',
    image: image('hero.jpg'),
    description: 'A compact double layer closes without visible hardware. The raised collar isolates the face from the silhouette.',
    material: 'Dense wool, recycled nylon membrane',
    availability: 'Edition of 18',
  },
  {
    id: 'line-trouser',
    name: 'Line Trouser',
    image: image('atelier.jpg'),
    description: 'A low break and calibrated flare extend the leg into a single graphic stroke, finished with a chartreuse inner seam.',
    material: 'Dry wool twill, polished metal weight',
    availability: 'Made to order',
  },
]

const archiveEditions = [
  { year: '2025', title: 'Static Current', form: 'Coated wool / tension line' },
  { year: '2024', title: 'False Horizon', form: 'Silk membrane / steel weight' },
  { year: '2023', title: 'Afterimage', form: 'Technical satin / bonded edge' },
]

type ArchiveMode = 'loading' | 'content' | 'empty' | 'error'
type FormState = 'idle' | 'loading' | 'success' | 'error'
type TitleTone = 'ink' | 'outline' | 'accent'

function ChapterTitle({ id, lines }: { id: string, lines: Array<{ text: string, tone?: TitleTone }> }) {
  const reduceMotion = useReducedMotion()

  return (
    <h2 id={id}>
      {lines.map((line, index) => (
        <motion.span
          className="title-line"
          initial={reduceMotion ? false : 'hidden'}
          key={line.text}
          viewport={{ once: true, amount: 0.55 }}
          whileInView="visible"
        >
          <motion.span
            className={`title-line-text title-${line.tone ?? 'ink'}`}
            variants={{
              hidden: { y: '108%', rotate: index % 2 === 0 ? 0.6 : -0.6 },
              visible: { y: '0%', rotate: 0 },
            }}
            transition={{ duration: 0.85, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            {line.text}
          </motion.span>
        </motion.span>
      ))}
    </h2>
  )
}

function Header({ onArchive }: { onArchive: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const mobileNavRef = useRef<HTMLElement>(null)

  useEffect(() => {
    document.body.classList.toggle('menu-lock', menuOpen)
    return () => document.body.classList.remove('menu-lock')
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return

    const focusables = () => [
      menuButtonRef.current,
      ...Array.from(mobileNavRef.current?.querySelectorAll<HTMLElement>('a, button') ?? []),
    ].filter((element): element is HTMLElement => Boolean(element))

    const focusTimer = window.setTimeout(() => focusables()[1]?.focus(), reduceMotion ? 0 : 180)
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenuOpen(false)
        menuButtonRef.current?.focus()
        return
      }

      if (event.key !== 'Tab') return
      const elements = focusables()
      const first = elements[0]
      const last = elements[elements.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen, reduceMotion])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="AERENNE home">AERENNE</a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <a href="#collection">Collection</a>
        <a href="#materials">Materials</a>
        <a href="#atelier">Atelier</a>
        <button className="text-button" type="button" onClick={onArchive}>Archive</button>
      </nav>
      <button
        ref={menuButtonRef}
        className="icon-button menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            ref={mobileNavRef}
            id="mobile-menu"
            className="mobile-nav"
            aria-label="Mobile navigation"
            aria-modal="true"
            role="dialog"
            initial={reduceMotion ? false : { clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <a href="#collection" onClick={closeMenu}>Collection</a>
            <a href="#materials" onClick={closeMenu}>Materials</a>
            <a href="#atelier" onClick={closeMenu}>Atelier</a>
            <button type="button" onClick={() => { closeMenu(); onArchive() }}>Archive</button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function Hero() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <motion.div
        className="hero-media"
        initial={reduceMotion ? false : { clipPath: 'inset(0 0 100% 0)', scale: 1.08 }}
        animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
        transition={{ duration: 1.35, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      >
        <img src={image('hero.jpg')} alt="Model in a structured black coat standing in a cold urban landscape" fetchPriority="high" />
      </motion.div>
      <div className="hero-shade" aria-hidden="true" />
      <p className="hero-outline" aria-hidden="true">FORM</p>
      <div className="hero-fragment" aria-hidden="true">
        <img src={image('hero.jpg')} alt="" loading="lazy" />
      </div>
      <motion.div
        className="hero-copy"
        initial={reduceMotion ? false : { opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="hero-overline">Independent fashion house</p>
        <h1 id="hero-title">AERENNE</h1>
        <p>Form moves before fashion speaks.</p>
        <a className="button button-primary" href="#collection">
          Explore the collection <ArrowDownRight aria-hidden="true" />
        </a>
      </motion.div>
      <div className="hero-index" aria-hidden="true">
        <span>SS / 26</span><span>Cold structure</span>
      </div>
      <div className="next-chapter" aria-hidden="true">A study in controlled displacement</div>
    </section>
  )
}

function CollectionExplorer() {
  const [selected, setSelected] = useState(garments[0])
  const reduceMotion = useReducedMotion()
  return (
    <section className="collection section" id="collection" aria-labelledby="collection-title">
      <div className="section-heading collection-heading">
        <p className="kicker">Current collection</p>
        <ChapterTitle
          id="collection-title"
          lines={[
            { text: 'A garment is a surface' },
            { text: 'under pressure.', tone: 'outline' },
          ]}
        />
      </div>
      <div className="collection-stage">
        <AnimatePresence mode="wait">
          <motion.p
            className="collection-echo"
            key={'echo-' + selected.id}
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -32 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {selected.name}
          </motion.p>
        </AnimatePresence>
        <div className="collection-ghost" aria-hidden="true">
          <img src={image('motion.jpg')} alt="" loading="lazy" />
        </div>
        <AnimatePresence mode="wait">
          <motion.figure
            className="collection-image"
            key={selected.id}
            initial={reduceMotion ? false : { opacity: 0, clipPath: 'inset(0 0 22% 0)', filter: 'blur(10px)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)', filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(8px)' }}
            transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src={selected.image} alt={'Campaign view of the ' + selected.name} loading="lazy" />
          </motion.figure>
        </AnimatePresence>
        <div className="collection-panel">
          <div className="garment-tabs" role="group" aria-label="Choose a garment">
            {garments.map((garment) => (
              <button
                key={garment.id}
                type="button"
                aria-pressed={selected.id === garment.id}
                onClick={() => setSelected(garment)}
              >
                <span>{garment.name}</span>
                <ArrowRight aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="garment-detail" aria-live="polite">
            <h3>{selected.name}</h3>
            <p>{selected.description}</p>
            <dl>
              <div><dt>Construction</dt><dd>{selected.material}</dd></div>
              <div><dt>Availability</dt><dd>{selected.availability}</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

function Materials() {
  return (
    <section className="materials section" id="materials" aria-labelledby="materials-title">
      <div className="material-media reveal-media">
        <img src={image('material.jpg')} alt="Black and acid-lime layered material study" loading="lazy" />
      </div>
      <div className="material-copy">
        <p className="kicker">Material logic</p>
        <ChapterTitle
          id="materials-title"
          lines={[
            { text: 'Built to hold a line,' },
            { text: 'then release it.', tone: 'accent' },
          ]}
        />
        <p>Dense wool is bonded to a dry technical membrane. Silver tape carries tension through the shoulder. A chartreuse seam marks the point where rigidity gives way.</p>
        <ul className="material-specs" aria-label="Material construction">
          <li><span>01</span> Bonded outer plane</li>
          <li><span>02</span> Floating internal support</li>
          <li><span>03</span> Calibrated release seam</li>
        </ul>
      </div>
      <p className="material-word" aria-hidden="true">TENSION</p>
    </section>
  )
}

function MotionNarrative() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-66.666%'])
  return (
    <section className="motion-story" ref={sectionRef} aria-labelledby="motion-title">
      <div className="motion-sticky">
        <motion.div className="motion-track" style={reduceMotion ? undefined : { x }}>
          <article className="motion-frame motion-intro">
            <p className="kicker">Motion study</p>
            <ChapterTitle
              id="motion-title"
              lines={[
                { text: 'The silhouette changes' },
                { text: 'only when the body insists.', tone: 'outline' },
              ]}
            />
            <p>Three phases. One continuous piece.</p>
          </article>
          <figure className="motion-frame motion-image-frame">
            <img src={image('motion.jpg')} alt="Layered material lines suggesting directional movement" loading="lazy" />
            <figcaption>Compression stores energy along the cut.</figcaption>
          </figure>
          <article className="motion-frame motion-outro">
            <p className="motion-verb">FOLD</p>
            <p className="motion-verb">SHIFT</p>
            <p className="motion-verb accent">RELEASE</p>
            <p>The final line is visible for less than a second. That is enough.</p>
          </article>
        </motion.div>
      </div>
    </section>
  )
}

function Atelier() {
  return (
    <section className="atelier section" id="atelier" aria-labelledby="atelier-title">
      <div className="atelier-title-wrap">
        <p className="kicker">The atelier</p>
        <ChapterTitle
          id="atelier-title"
          lines={[
            { text: 'Precision is felt' },
            { text: 'before it is seen.', tone: 'outline' },
          ]}
        />
      </div>
      <p className="atelier-echo" aria-hidden="true">PRECISION</p>
      <figure className="atelier-media reveal-media">
        <img src={image('atelier.jpg')} alt="Model in metallic boots beside a polished chrome chair" loading="lazy" />
      </figure>
      <div className="atelier-note">
        <p>Every pattern begins on metal, not paper. Weight, friction, and reflected light expose errors before the first seam closes.</p>
        <dl>
          <div><dt>Cut</dt><dd>Single direction</dd></div>
          <div><dt>Finish</dt><dd>Bonded and weighted</dd></div>
          <div><dt>Assembly</dt><dd>Paris / Rotterdam</dd></div>
        </dl>
      </div>
    </section>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [state, setState] = useState<FormState>('idle')
  const submitTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    let stored: string | null = null
    try {
      stored = localStorage.getItem('aerenne-release-email')
    } catch {
      stored = null
    }
    if (stored) {
      setEmail(stored)
      setState('success')
    }
    return () => window.clearTimeout(submitTimer.current)
  }, [])

  const validate = () => {
    if (!email.trim()) return 'Enter your email address.'
    if (!/^\S+@\S+\.\S+$/.test(email)) return 'Use a complete email address, such as name@example.com.'
    return ''
  }

  const handleBlur = () => setError(validate())

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationError = validate()
    setError(validationError)
    if (validationError) return
    setState('loading')
    window.clearTimeout(submitTimer.current)
    submitTimer.current = window.setTimeout(() => {
      if (email.toLowerCase().endsWith('@error.test')) {
        setState('error')
        return
      }
      try {
        localStorage.setItem('aerenne-release-email', email)
      } catch {
        // The opt-in still succeeds when browser storage is unavailable.
      }
      setState('success')
    }, 850)
  }

  return (
    <div className="newsletter">
      <h2>Private release list</h2>
      <p>Collection notes, appointment windows, and new archive entries. Sent only when the house has something exact to say.</p>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="release-email">Email address</label>
        <div className="input-row" data-invalid={Boolean(error)}>
          <input
            id="release-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => { setEmail(event.target.value); setError(''); if (state === 'error') setState('idle') }}
            onBlur={handleBlur}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'email-error' : 'release-note'}
            disabled={state === 'loading' || state === 'success'}
          />
          <button
            type="submit"
            aria-label={state === 'loading' ? 'Joining the private release list' : state === 'success' ? 'Joined the private release list' : 'Join the private release list'}
            disabled={!email || state === 'loading' || state === 'success'}
          >
            {state === 'loading' ? <span className="spinner" aria-hidden="true" /> : state === 'success' ? <Check aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
          </button>
        </div>
        <p id="release-note" className="form-note">No weekly digest. No third-party sharing.</p>
        {error && <p id="email-error" className="form-error">{error}</p>}
        <div className="form-status" aria-live="polite">
          {state === 'loading' && <p>Submitting your address.</p>}
          {state === 'success' && <p className="success">You are on the list. We will write when the next form is ready.</p>}
          {state === 'error' && <p className="form-error">The request could not be completed. Check the address or try again.</p>}
        </div>
      </form>
    </div>
  )
}

function Closing({ onArchive }: { onArchive: () => void }) {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-media">
        <img src={image('closing.jpg')} alt="A smoking light object suspended in deep black space" loading="lazy" />
      </div>
      <div className="closing-content">
        <motion.h2
          className="closing-mark"
          id="closing-title"
          initial={{ clipPath: 'inset(0 100% 0 0)' }}
          whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span>AER</span><span className="closing-mark-outline">ENNE</span>
        </motion.h2>
        <Newsletter />
        <button className="button button-secondary" type="button" onClick={onArchive}>
          Open the archive <ArrowRight aria-hidden="true" />
        </button>
      </div>
      <footer>
        <span>Independent fashion house</span>
        <span>Paris / Rotterdam</span>
        <span>© 2026 AERENNE</span>
      </footer>
    </section>
  )
}

function ArchiveDialog({ dialogRef, returnFocusRef, openVersion }: { dialogRef: React.RefObject<HTMLDialogElement | null>, returnFocusRef: React.RefObject<HTMLElement | null>, openVersion: number }) {
  const [mode, setMode] = useState<ArchiveMode>('loading')
  const timer = useRef<number | undefined>(undefined)

  const loadContent = useCallback(() => {
    window.clearTimeout(timer.current)
    setMode('loading')
    timer.current = window.setTimeout(() => setMode('content'), 700)
  }, [])

  useEffect(() => {
    if (openVersion > 0) loadContent()
    return () => window.clearTimeout(timer.current)
  }, [loadContent, openVersion])

  const close = () => dialogRef.current?.close()

  return (
    <dialog
      className="archive-dialog"
      ref={dialogRef}
      aria-labelledby="archive-title"
      onClose={() => returnFocusRef.current?.focus()}
    >
      <div className="archive-shell">
        <header>
          <div>
            <p className="kicker">House archive</p>
            <h2 id="archive-title">Past forms remain active.</h2>
          </div>
          <button className="icon-button" type="button" onClick={close} aria-label="Close archive"><X aria-hidden="true" /></button>
        </header>
        <div className="archive-modes" role="group" aria-label="Archive view">
          <button type="button" aria-pressed={mode === 'content' || mode === 'loading'} onClick={loadContent}>Editions</button>
          <button type="button" aria-pressed={mode === 'empty'} onClick={() => setMode('empty')}>Unreleased</button>
          <button type="button" aria-pressed={mode === 'error'} onClick={() => setMode('error')}>Offline</button>
        </div>
        <div className="archive-content" aria-live="polite" aria-busy={mode === 'loading'}>
          {mode === 'loading' && (
            <div className="archive-loading">
              <span /><span /><span />
              <p>Retrieving editions</p>
            </div>
          )}
          {mode === 'content' && (
            <ol className="archive-list">
              {archiveEditions.map((edition) => (
                <li key={edition.year}>
                  <span>{edition.year}</span>
                  <strong>{edition.title}</strong>
                  <span>{edition.form}</span>
                </li>
              ))}
            </ol>
          )}
          {mode === 'empty' && (
            <div className="archive-message">
              <h3>No unreleased entries.</h3>
              <p>New work appears here only after its first private fitting.</p>
              <button type="button" className="button button-secondary" onClick={loadContent}>Return to editions</button>
            </div>
          )}
          {mode === 'error' && (
            <div className="archive-message error-state">
              <h3>The archive is temporarily unreachable.</h3>
              <p>Your place has not moved. Reconnect to retrieve the edition index.</p>
              <button type="button" className="button button-primary" onClick={loadContent}><RefreshCw aria-hidden="true" /> Retry</button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}

export default function App() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const archiveTrigger = useRef<HTMLElement>(null)
  const [archiveOpenVersion, setArchiveOpenVersion] = useState(0)
  const { scrollYProgress } = useScroll()

  const openArchive = () => {
    archiveTrigger.current = document.activeElement as HTMLElement
    if (!dialogRef.current?.open) dialogRef.current?.showModal()
    setArchiveOpenVersion((version) => version + 1)
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <Header onArchive={openArchive} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <CollectionExplorer />
        <Materials />
        <MotionNarrative />
        <Atelier />
        <Closing onArchive={openArchive} />
      </main>
      <ArchiveDialog dialogRef={dialogRef} returnFocusRef={archiveTrigger} openVersion={archiveOpenVersion} />
    </>
  )
}
