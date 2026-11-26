import copy from './content.json'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, BookOpen } from 'lucide-react'
import { bookChapters, chapterProgress, PAGE_ONE_STOP, PAGE_TWO_STOP } from './bookContent.js'
import './photobook.css'

export default function Photobook({ fallback }) {
  const journeyRef = useRef(null)
  const hostRef = useRef(null)
  const progressRef = useRef(0)
  const [chapter, setChapter] = useState(0)
  const [readingPage, setReadingPage] = useState(0)
  const [portrait, setPortrait] = useState(() => window.innerWidth < window.innerHeight)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const reduceMotion = useReducedMotion()
  const current = bookChapters[chapter]

  useEffect(() => {
    if (reduceMotion || failed) return
    setReady(false)
    const journey = journeyRef.current
    const readScroll = () => {
      setPortrait(window.innerWidth < window.innerHeight)
      const top = journey.getBoundingClientRect().top + window.scrollY
      const range = journey.offsetHeight - window.innerHeight
      progressRef.current = Math.min(1, Math.max(0, (window.scrollY - top) / Math.max(range, 1)))
    }
    readScroll()
    window.addEventListener('scroll', readScroll, { passive: true })
    window.addEventListener('resize', readScroll)
    document.documentElement.dataset.presentation = 'photobook'
    let cancelled = false
    let dispose = () => {}
    import('./bookScene.js').then(({ createBookScene }) => {
      if (cancelled) return
      dispose = createBookScene(hostRef.current, {
        getProgress: () => progressRef.current,
        onChapter: setChapter,
        onReadingPage: setReadingPage,
        onReady: () => setReady(true),
        onError: () => setFailed(true),
      })
    }).catch(() => { if (!cancelled) setFailed(true) })
    return () => {
      cancelled = true
      dispose()
      window.removeEventListener('scroll', readScroll)
      window.removeEventListener('resize', readScroll)
      delete document.documentElement.dataset.presentation
    }
  }, [reduceMotion, failed])

  const goToProgress = (progress) => {
    const journey = journeyRef.current
    if (!journey) return
    const top = journey.getBoundingClientRect().top + window.scrollY
    const range = journey.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + progress * range, behavior: 'smooth' })
  }
  const nextPage = portrait && readingPage === 1

  if (reduceMotion || failed) return fallback

  return <>
    <section ref={journeyRef} id="top" className="photobook-journey" aria-label="Yuveer’s editorial photobook. Scroll to open the book and turn its pages.">
      {bookChapters.slice(1).map((item, index) => <div key={item.id} id={item.id} className="book-anchor" style={{ top: `calc(${chapterProgress(index + 1) * 100}% - ${chapterProgress(index + 1) * 100}svh)` }} />)}
      <div className={`book-stage ${ready ? 'book-ready' : ''}`} data-chapter={chapter} data-ready={ready}>
        <div ref={hostRef} className="book-scene" />
        {!ready && <div className="book-loading" aria-hidden="true"><span>{copy.bookControls.hello_im}</span><img src="/assets/yuveer-name.png" alt="" /><strong>{copy.bookControls.mulchandani}</strong></div>}
        <div className={`book-scroll-note ${chapter === 0 ? 'is-cover' : ''}`} aria-hidden="true"><span>{chapter === 0 ? copy.bookControls.scroll_to_open : copy.bookControls.continue_to_projects}</span><ArrowDown size={16} strokeWidth={1.4} /></div>
        {chapter > 0 && <div className="book-mobile-preview"><p>{current.preview}</p></div>}
        <div className="book-caption">
          <div className="book-chapter" aria-live="polite"><span className="book-chapter-label">{current.label}{portrait && readingPage > 0 ? ` / PAGE ${readingPage} OF 2` : ''}</span></div>
          <div className="book-controls" aria-label="Photobook controls">
            <button onClick={() => goToProgress(portrait && readingPage === 2 ? PAGE_ONE_STOP : 0)} disabled={chapter === 0} aria-label={portrait && readingPage === 2 ? 'Read page 1' : 'Back to cover'}><ArrowLeft size={18} /></button>
            <a className="read-spread" href="/about/"><BookOpen size={16} strokeWidth={1.5} /><span>{copy.bookControls.read_introduction}</span></a>
            {chapter === bookChapters.length - 1 && !nextPage
              ? <a className="book-to-projects" href="#projects" aria-label="Continue to projects"><ArrowDown size={18} /></a>
              : <button onClick={() => goToProgress(nextPage ? PAGE_TWO_STOP : chapterProgress(chapter + 1))} aria-label={nextPage ? 'Read page 2' : 'Open book'}><ArrowRight size={18} /></button>}
          </div>
        </div>
        <div className="book-progress" aria-hidden="true"><span /></div>
      </div>
      <div className="sr-only"><h1>{copy.bookControls.yuveer_mulchandani_ai_student_designer_and_filmmaker}</h1>{bookChapters.map((item) => <article key={item.id}><h2>{item.title}</h2>{item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article>)}</div>
    </section>
  </>
}
