import copy from './content.json'
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { instagramUrl, linkedInUrl } from './bookContent.js'
import './portfolio-sections.css'
import './project-layout.css'
import Education from './Education.jsx'
import MoreAbout from './MoreAbout.jsx'

// Contributions: supplied essays, pp. 2–4, 6, 8, 10. Awards also retain the existing LinkedIn details.
const projects = copy.projects

function ProjectArtwork({ type }) {
  if (type === 'nuclear-fusion') return <div className="project-art progress-art" aria-hidden="true">
    <span className="progress-coordinate">{copy.projectSection.work_in_progress}</span>
    <svg viewBox="0 0 800 380" fill="none"><path d="M400 42 429 145 523 95 467 190 570 219 467 247 523 342 429 292 400 395 371 292 277 342 333 247 230 219 333 190 277 95 371 145Z" transform="translate(0 -28)" stroke="currentColor" strokeWidth="1.5" /><circle cx="400" cy="190" r="125" stroke="currentColor" strokeDasharray="2 8" /><path d="M382 190h36m-18-18v36" stroke="currentColor" /></svg>
    <span className="progress-note">{copy.projectSection.still_working}<br /><i>{copy.projectSection.on_this_bit}</i></span>
  </div>

  if (type === 'neurodivergent-model') return <div className="project-art learning-art" aria-hidden="true">
    <svg viewBox="0 0 800 380" fill="none">
      <g className="learning-orbits" stroke="currentColor" opacity=".22">
        {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx="400" cy="190" rx={100 + i * 12} ry={40 + i * 9} transform={`rotate(${i * 13} 400 190)`} />)}
      </g>
      <g stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 6"><path d="M400 175 170 85M400 190 640 95M400 210 585 308M400 210 185 308" /></g>
      <circle cx="400" cy="190" r="59" fill="#1b09b7" />
      <g className="art-label" textAnchor="middle"><text x="400" y="187" fill="white">{copy.projectSection.the}</text><text x="400" y="203" fill="white">{copy.projectSection.learner}</text></g>
      {[{ x: 100, y: 60 }, { x: 562, y: 62 }, { x: 505, y: 275 }, { x: 105, y: 275 }].map((node, index) => <g key={index}>
        <rect x={node.x} y={node.y} width="150" height="60" fill="#fbfaff" stroke="currentColor" strokeWidth=".7" />
        <text x={node.x + 12} y={node.y + 19} className="art-label">{copy.projectSection.learningNodes[index].label}</text><text x={node.x + 12} y={node.y + 43} className="art-node-title">{copy.projectSection.learningNodes[index].title}</text>
      </g>)}
      <text x="30" y="357" className="art-label">{copy.projectSection.schematic_personalized_learning_aids}</text>
      <path d="M745 330v30m-15-15h30" stroke="currentColor" />
    </svg>
  </div>

  return <div className="project-art inferno-art" aria-hidden="true">
    <svg viewBox="0 0 800 380" fill="none">
      <g stroke="currentColor" strokeWidth=".7" opacity=".32">
        {Array.from({ length: 23 }, (_, i) => <path key={i} d={`M-50 ${90 + i * 14} C100 ${-10 + i * 10} 150 ${330 - i * 5} 340 ${220 + i * 11} S580 ${5 + i * 13} 850 ${85 + i * 14}`} />)}
      </g>
      <path d="M190 95C320 60 500 30 550 125S375 230 390 275 615 350 650 250" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 7" />
      <g transform="translate(190 95)" stroke="currentColor" strokeWidth="1.8" fill="#eeebff"><circle r="28" /><path d="m-11-15 23 30m-6-28-23 17m25-4-23 17M-19-22l13-8 7 11-13 8ZM4 17l13-8 7 11-13 8Z" /></g>
      <g transform="translate(550 125)" stroke="currentColor" strokeWidth="1.8" fill="#eeebff"><circle r="32" /><path d="M-16-16 16 16M16-16-16 16" /><rect x="-7" y="-8" width="14" height="16" rx="2" />{[-1, 1].flatMap(x => [-1, 1].map(y => <ellipse key={`${x}${y}`} cx={x * 18} cy={y * 18} rx="10" ry="4" />))}</g>
      <g transform="translate(390 275)" stroke="currentColor" strokeWidth="1.8" fill="#eeebff"><circle r="29" /><rect x="-15" y="-10" width="30" height="20" rx="3" /><path d="M-10-15h20m-20 30h20M0-10v-10l13-7" /><circle cx="-10" cy="11" r="4" /><circle cx="10" cy="11" r="4" /></g>
      <g className="art-label"><text x="50" y="45">{copy.projectSection.field_study_autonomous_response}</text><text x="140" y="147">{copy.projectSection['01_predict']}</text><text x="508" y="182">{copy.projectSection['02_survey']}</text><text x="344" y="326">{copy.projectSection['03_respond']}</text><text x="30" y="357">{copy.projectSection.satellite_air_ground}</text></g>
      <g stroke="currentColor" strokeWidth="1"><circle cx="650" cy="250" r="47" /><circle cx="650" cy="250" r="37" strokeDasharray="2 6" /><path d="M650 233c-20 22-10 35 0 35s21-12 4-25c2 13-10 12-4-10Z" fill="currentColor" /><path d="M650 193v-12m0 138v-12m57-57h12m-138 0h12" /></g>
    </svg>
  </div>
}

function ProjectCard({ project, index, position, active, reduceMotion }) {
  const x = useTransform(position, value => {
    const distance = index - value
    return `${distance >= 0 ? distance * 108 : distance * 9}%`
  })
  const y = useTransform(position, value => Math.abs(index - value) * 10)
  const z = useTransform(position, value => {
    const distance = index - value
    return distance >= 0 ? -120 * distance : 155 * distance
  })
  const rotateY = useTransform(position, value => {
    const distance = index - value
    return distance >= 0 ? -10 * distance : -12 * distance
  })
  const rotateZ = useTransform(position, value => (index - value) * 1.5)

  // Each card owns its perspective and paints as one layer. Later cards slide
  // over earlier cards without their tilted surfaces sharing a 3D context.
  return <motion.div className="archive-card-positioner" style={reduceMotion ? undefined : { x, y, zIndex: index + 1 }} inert={!reduceMotion && !active ? '' : undefined} aria-hidden={!reduceMotion && !active ? true : undefined}>
    <motion.article className={`archive-card archive-card-${project.id}`} style={reduceMotion ? undefined : { z, rotateY, rotateZ }} aria-labelledby={`project-title-${project.id}`}>
      <div className="archive-card-image"><ProjectArtwork type={project.id} /><span className="archive-card-number">{copy.projectSection.ym}{project.number}</span><span className="archive-card-year">{project.year}</span></div>
      <div className="archive-card-body">
        <p className="archive-micro project-discipline">{project.discipline}</p>
        <h3 id={`project-title-${project.id}`}>{project.title}</h3>
        <p className="project-outcome">{project.outcome}</p>
        <div className="archive-card-caption"><div><h4>{copy.projectSection.cardProject}</h4><p>{project.cardSummary || project.description}</p></div><div><h4>{copy.projectSection.cardContribution}</h4><p>{project.cardContribution || project.contribution}</p></div></div>
        <div className="archive-card-bottom"><a className="project-explore-link" href={`/projects/${project.id}/`} aria-label={`Explore ${project.title}`}><span>{project.exploreLabel || copy.projectSection.explore_project}</span><span className="project-cta-arrow" aria-hidden="true"><ArrowUpRight size={19} strokeWidth={1.7} /></span></a>{project.resources?.map(resource => <a key={resource.url} className="project-source-link" href={resource.url} target="_blank" rel="noreferrer">{resource.cardLabel || resource.label}<ArrowUpRight size={15} /></a>)}</div>
      </div>
    </motion.article>
  </motion.div>
}

const projectStops = [.1, .5, .9]

function Projects() {
  const sectionRef = useRef(null)
  const swipeRef = useRef(null)
  const [compactLandscape, setCompactLandscape] = useState(() => window.matchMedia('(orientation: landscape) and (max-height: 480px)').matches)
  const [active, setActive] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    const media = window.matchMedia('(orientation: landscape) and (max-height: 480px)')
    const update = () => setCompactLandscape(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 170, damping: 33, mass: .5 })
  const position = useTransform(smoothProgress, [0, .14, .5, .86, 1], [0, 0, 1, 2, 2])
  useMotionValueEvent(position, 'change', value => {
    if (compactLandscape) return
    setActive(previous => {
      const next = Math.min(projects.length - 1, Math.max(0, Math.round(value)))
      return previous === next ? previous : next
    })
  })

  const goToProject = index => {
    const section = sectionRef.current
    if (compactLandscape && !reduceMotion) {
      section.querySelectorAll('.archive-card-positioner')[index].scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
      return
    }
    const top = section.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (section.offsetHeight - window.innerHeight) * projectStops[index], behavior: reduceMotion ? 'instant' : 'smooth' })
  }

  const startSwipe = event => {
    if (reduceMotion || compactLandscape || event.pointerType === 'mouse' || event.target.closest('a, button')) return
    swipeRef.current = { x: event.clientX, y: event.clientY, id: event.pointerId }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const finishSwipe = event => {
    const start = swipeRef.current
    swipeRef.current = null
    if (!start || start.id !== event.pointerId) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      goToProject(Math.min(projects.length - 1, Math.max(0, active + (dx < 0 ? 1 : -1))))
    }
  }

  return <section ref={sectionRef} id="projects" className="project-archive" data-motion={reduceMotion ? 'reduced' : 'full'} data-layout={compactLandscape && !reduceMotion ? 'carousel' : 'stack'} aria-labelledby="projects-title">
    <div className="archive-stage">
    <svg className="archive-field" viewBox="0 0 1440 1900" fill="none" preserveAspectRatio="none" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${-220 + i * 26} -50C${900 + i * 5} 380 ${-700 + i * 24} 760 ${100 + i * 26} 1100S${900 + i * 26} 1450 ${-140 + i * 26} 1950`} />)}</svg>
    <div className="archive-topline"><span>{copy.projectSection['02_selected_projects']}</span><span>{copy.projectSection.robotics_ai_research}</span><ArrowDown size={18} strokeWidth={1.2} /></div>
    <div className="archive-layout">
      <div className="archive-intro">
        <h2 id="projects-title">{copy.projectSection.projects}<span className="archive-title-star" aria-hidden="true">✳</span></h2>
        <div className="archive-stack-navigation">
          <span className="archive-selection">{copy.projectSection.scroll_to_explore}<ArrowDown size={13} /></span>
          <div className="archive-project-select" role="group" aria-label="Choose a project">{projects.map((project, index) => <button key={project.id} onClick={() => goToProject(index)} aria-label={`Show ${project.title}`} aria-pressed={active === index}>{project.number}</button>)}</div>
          <p className="archive-current-project" aria-live="polite">{projects[active].title}</p>
        </div>
      </div>
      <div className="archive-cards" onScroll={event => {
        if (!compactLandscape || reduceMotion) return
        const container = event.currentTarget
        const cards = Array.from(container.children)
        const nearest = cards.reduce((best, card, index) => Math.abs(card.offsetLeft - container.scrollLeft) < Math.abs(cards[best].offsetLeft - container.scrollLeft) ? index : best, 0)
        setActive(nearest)
      }} onPointerDown={startSwipe} onPointerUp={finishSwipe} onPointerCancel={() => { swipeRef.current = null }} onKeyDown={event => {
        if (reduceMotion || !['ArrowLeft', 'ArrowRight'].includes(event.key) || event.target !== event.currentTarget) return
        event.preventDefault()
        goToProject(Math.min(projects.length - 1, Math.max(0, active + (event.key === 'ArrowRight' ? 1 : -1))))
      }} tabIndex={reduceMotion ? undefined : 0} role="region" aria-label="Projects. Swipe left or right, or use the arrow keys to explore.">
        {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} position={position} active={active === index} reduceMotion={reduceMotion || compactLandscape} />)}
      </div>
    </div>
    <div className="archive-bottomline"><span>{active === projects.length - 1 ? copy.projectSection.continue_to_education : copy.projectSection.swipe_or_scroll}</span><span>{copy.projectSection.code_design_film}</span></div>
    <motion.div className="archive-scroll-progress" style={reduceMotion ? undefined : { scaleX: smoothProgress }} aria-hidden="true" />
    </div>
  </section>
}

export default function PortfolioSections() {
  return <><Projects /><Education /><MoreAbout /><footer className="portfolio-end"><a href="#top" className="archive-micro">{copy.projectSection.yuveer_mulchandani}</a><div><a href={linkedInUrl} target="_blank" rel="noreferrer">{copy.projectSection.linkedin}<ArrowUpRight size={15} /></a><a href={instagramUrl} target="_blank" rel="noreferrer">{copy.projectSection.instagram}<ArrowUpRight size={15} /></a></div><span className="archive-micro">{copy.projectSection.text}{new Date().getFullYear()}</span></footer></>
}
