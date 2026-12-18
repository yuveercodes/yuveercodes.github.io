import DecorativeAsterisk from './DecorativeAsterisk.jsx'
import copy from './content.json'
import ProjectArtwork from './ProjectArtwork.jsx'
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import './portfolio-sections.css'
import './project-layout.css'
import Education from './Education.jsx'
import Contact from './Contact.jsx'
import Skills from './Skills.jsx'
import WorkExperience from './WorkExperience.jsx'

// Contributions: supplied essays, pp. 2–4, 6, 8, 10. Awards also retain the existing LinkedIn details.
const projects = copy.projects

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
        <h2 id="projects-title">{copy.projectSection.projects}<span className="archive-title-star" aria-hidden="true"><DecorativeAsterisk /></span></h2>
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
  return <><Projects /><Education /><WorkExperience /><Skills /><Contact /></>
}
