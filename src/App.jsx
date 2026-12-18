import DecorativeAsterisk from './DecorativeAsterisk.jsx'
import copy from './content.json'
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Asterisk, Menu, X } from 'lucide-react'
import MosaicIntro from './MosaicIntro.jsx'
import Photobook from './Photobook.jsx'
import PortfolioSections from './PortfolioSections.jsx'
import ProjectPage, { AboutPage } from './ProjectPage.jsx'

const linkedIn = copy.links.linkedIn

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionIndex({ number, children, light = false }) {
  return <div className={`section-index ${light ? 'section-index-light' : ''}`}><span>{number}</span><span className="index-rule" /><span>{children}</span></div>
}

function Star({ className = '' }) {
  return <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true"><path d="M40 4 49.5 29.5 76 40 49.5 50.5 40 76 30.5 50.5 4 40 30.5 29.5 40 4Z" stroke="currentColor" strokeWidth="2"/><path d="M40 16 46 34 64 40 46 46 40 64 34 46 16 40 34 34 40 16Z" stroke="currentColor" strokeWidth="1"/></svg>
}

function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { damping: 26, stiffness: 350 })
  const sy = useSpring(y, { damping: 26, stiffness: 350 })
  const [hovered, setHovered] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    const update = () => setEnabled(media.matches)
    update()
    media.addEventListener('change', update)
    const move = (event) => { x.set(event.clientX); y.set(event.clientY) }
    const over = (event) => setHovered(Boolean(event.target.closest('a, button, [data-cursor]')))
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerover', over)
    return () => {
      media.removeEventListener('change', update)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
    }
  }, [x, y])

  if (!enabled) return null
  return <motion.div className="cursor" style={{ x: sx, y: sy }} animate={{ scale: hovered ? 2.5 : 1, opacity: hovered ? 0.55 : 0.8 }} transition={{ duration: 0.2 }} aria-hidden="true" />
}

function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return <>
    <header className="nav-wrap">
      <nav className="nav container" aria-label="Main navigation">
        <a className="nav-monogram" href="/#top" onClick={close} aria-label="Yuveer, back to top"><img src="/assets/ym-mark.png" alt="YM" /></a>
        <div className="nav-links">
          <a href="/#about">{copy.home.about}<span>{copy.home['01']}</span></a>
          <a href="/#projects">{copy.home.projects}<span>{copy.home['02']}</span></a>
          <a href="/#education">{copy.home.education}<span>{copy.home['03']}</span></a>
          <a href="/#experience">{copy.more.work}{copy.more.experience.replace(/\.$/, '')}<span>04</span></a>
          <a href="/#skills">{copy.skills.title}<span>05</span></a>
        </div>
        <a className="nav-contact" href="/#contact">{copy.home.lets_connect}<ArrowUpRight size={16} strokeWidth={1.7} /></a>
        <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={25} /> : <Menu size={25} />}</button>
      </nav>
    </header>
    <AnimatePresence>
      {open && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
        <a onClick={close} href="/#about">{copy.home.about}<span>{copy.home['01']}</span></a>
        <a onClick={close} href="/#projects">{copy.home.projects}<span>{copy.home['02']}</span></a>
        <a onClick={close} href="/#education">{copy.home.education}<span>{copy.home['03']}</span></a>
        <a onClick={close} href="/#experience">{copy.more.work}{copy.more.experience.replace(/\.$/, '')}<span>04</span></a>
        <a onClick={close} href="/#skills">{copy.skills.title}<span>05</span></a>
        <a onClick={close} href="/#contact">{copy.contact.title}<span>06</span></a>
        <a onClick={close} href={linkedIn} target="_blank" rel="noreferrer">{copy.home.linkedin}<ArrowUpRight size={20} /></a>
        <a onClick={close} href={`mailto:${copy.links.email}`} className="mobile-email">{copy.links.email}<ArrowUpRight size={20} /></a>
      </motion.div>}
    </AnimatePresence>
  </>
}

function Hero({ introComplete }) {
  return <section id="top" className="hero">
    <div className="hero-grain" aria-hidden="true" />
    <div className="container hero-inner">
      <motion.div className="hero-brand" initial={false} animate={{ scale: introComplete ? 1 : 1.025 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>
        <span className="hero-hello">{copy.home.hello_im}</span>
        <div className="hero-name"><img src="/assets/yuveer-name.png" alt="Yuveer — textured blue collage lettering" fetchpriority="high" /></div>
        <span className="brand-surname">{copy.home.mulchandani}<i><DecorativeAsterisk /></i></span>
      </motion.div>
      <div className="hero-bottom">
        <Reveal className="hero-editorial"><span className="micro-label">{copy.home.a_little_about_me}</span><h1>{copy.home.ai_student}<br /><em>{copy.home.designer_filmmaker}</em></h1></Reveal>
        <div className="hero-practice">
          <div className="practice-bridge"><span>{copy.home.code}</span><motion.span className="practice-asterisk" aria-hidden="true" animate={{ rotate: introComplete ? 90 : 0 }} transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}><Asterisk strokeWidth={1} /></motion.span><em>{copy.home.craft}</em></div>
          <div className="practice-disciplines"><span>{copy.home.ai_robotics_research}</span><span>{copy.home.design_film_story}</span></div>
        </div>
        <a className="hero-scroll" href="/#about" aria-label="Scroll to Logic meets imagination"><ArrowDown size={21} strokeWidth={1.5} /></a>
      </div>
    </div>
  </section>
}

function About() {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const fieldY = useTransform(scrollYProgress, [0, 1], [65, -65])
  const starRotate = useTransform(scrollYProgress, [0, 1], [-25, 65])

  return <section ref={sectionRef} id="about" className="about-section">
    <motion.div className="logic-lattice" aria-hidden="true" style={reduceMotion ? undefined : { y: fieldY }}>
      {Array.from({ length: 48 }, (_, index) => <span key={index} className={index % 7 === 0 || index % 11 === 0 ? 'lattice-active' : ''} style={{ '--tile-delay': `${index % 12 * 0.16}s` }} />)}
    </motion.div>
    <div className="container about-layout">
      <div className="about-left">
        <SectionIndex number="01" light>{copy.home.about_me}</SectionIndex>
        <motion.h2 className="about-heading" initial={reduceMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.45 }}>
          <span className="about-heading-line"><motion.span variants={{ hidden: { y: '105%' }, visible: { y: 0 } }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>{copy.home.logic_meets}</motion.span></span>
          <span className="about-heading-line"><motion.em variants={{ hidden: { y: '110%' }, visible: { y: 0 } }} transition={{ duration: 1.1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>{copy.home.imagination}</motion.em></span>
        </motion.h2>
        <div className="about-doodle"><motion.div style={reduceMotion ? undefined : { rotate: starRotate }}><Star /></motion.div><span>{copy.home.building_it}<br />{copy.home.explaining_it}</span></div>
      </div>
      <div className="about-right"><Reveal delay={0.15}>
        <p className="about-lead">{copy.home.i_wrote_the_code_and_designed_the}</p>
        <p>{copy.home.infernoguard_took_me_from_satellite_and_weather}</p>
        <p>{copy.home.at_sec_santacruz_the_starting_point_was}</p>
        <div className="about-tags"><span>{copy.home.ai_robotics}</span><span>{copy.home.visual_design}</span><span>{copy.home.film_editing}</span><span>{copy.home.research}</span><span>{copy.home.leadership}</span></div>
      </Reveal></div>
    </div>
  </section>
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const isHome = path === '/'
  const [introActive, setIntroActive] = useState(() => isHome && !window.location.hash && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const finishIntro = useCallback(() => setIntroActive(false), [])

  useEffect(() => {
    if (!introActive) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previousOverflow }
  }, [introActive])

  return <MotionConfig reducedMotion="user">
    {introActive && <MosaicIntro onComplete={finishIntro} />}
    <div className="portfolio-content" inert={introActive ? '' : undefined} aria-busy={introActive}>
      <Cursor /><Nav /><main>{isHome
        ? <><Photobook fallback={<><Hero introComplete={!introActive} /><About /></>} /><PortfolioSections /></>
        : path === '/about' ? <AboutPage /> : <ProjectPage slug={path.startsWith('/projects/') ? path.slice('/projects/'.length) : null} />}</main>
    </div>
  </MotionConfig>
}
