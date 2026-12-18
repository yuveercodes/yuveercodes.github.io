import DecorativeAsterisk from './DecorativeAsterisk.jsx'
import { useRef, useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import copy from './content.json'
import './skills.css'

function SkillFrame({ skill, index, active, onActivate, onToggle, onClose }) {
  const toggleRef = useRef(null)
  const pointerFocus = useRef(false)
  const number = String(index + 1).padStart(2, '0')
  return <article className={`skill-frame skill-frame-${skill.id}`} data-revealed={active} style={{ '--skill-row': index + 1 }} aria-labelledby={`skill-${skill.id}`}
    onKeyDown={event => {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      toggleRef.current?.focus()
      onClose()
    }}>
    <h3 id={`skill-${skill.id}`} className="skill-name">
      <button ref={toggleRef} type="button" className="skill-toggle" aria-expanded={active} aria-controls={`skill-details-${skill.id}`}
        onPointerEnter={event => { if (event.pointerType === 'mouse') onActivate() }}
        onPointerDown={() => { pointerFocus.current = true }}
        onFocus={event => { if (!pointerFocus.current && event.target.matches(':focus-visible')) onActivate() }}
        onBlur={() => { pointerFocus.current = false }}
        onClick={() => { pointerFocus.current = false; onToggle() }}>
        <span className="skill-number" aria-hidden="true">{number}</span><span className="skill-label">{skill.title}</span><Plus size={18} className="skill-indicator" aria-hidden="true" />
      </button>
    </h3>
    <div className="skill-details" id={`skill-details-${skill.id}`} role="region" aria-labelledby={`skill-detail-title-${skill.id}`} hidden={!active}>
      <div className="skill-detail-index archive-micro"><span>{copy.skills.detailLabel}</span><span>{number} / 07</span></div>
      <h4 id={`skill-detail-title-${skill.id}`}>{skill.title}</h4>
      {skill.tools && <ul className="skill-tools" aria-label="Languages, frameworks, and tools">{skill.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>}
      <ul className="skill-experiences">{skill.experiences.map(experience => <li key={experience}>{experience}</li>)}</ul>
      {skill.note && <p className="skill-note">{skill.note}</p>}
      {skill.links && <div className="skill-links">{skill.links.map(link => <a key={link.url} href={link.url} {...(link.url.startsWith('https:') ? { target: '_blank', rel: 'noreferrer' } : {})}>{link.label}<ArrowUpRight size={15} aria-hidden="true" /></a>)}</div>}
    </div>
  </article>
}

export default function Skills() {
  const [activeId, setActiveId] = useState(null)
  return <section id="skills" className="chapter-skeleton skills-section" aria-labelledby="skills-title">
    <div className="skeleton-index archive-micro"><span>{copy.skills.index}</span><span>{copy.skills.eyebrow}</span></div>
    <div className="skills-heading"><h2 id="skills-title">{copy.skills.heading}<em>{copy.skills.headingAccent}</em></h2><p>{copy.skills.description}</p></div>
    <div className="skills-workspace"
      onPointerLeave={event => { if (event.pointerType === 'mouse' && !event.currentTarget.contains(document.activeElement)) setActiveId(null) }}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveId(null) }}>
      {copy.skills.items.map((skill, index) => <SkillFrame key={skill.id} skill={skill} index={index} active={activeId === skill.id}
        onActivate={() => setActiveId(skill.id)} onToggle={() => setActiveId(current => current === skill.id ? null : skill.id)} onClose={() => setActiveId(null)} />)}
      <div className="skills-invitation" hidden={activeId !== null}>
        <div className="skill-detail-index archive-micro"><span>{copy.skills.previewLabel}</span><span>01 — 07</span></div>
        <svg className="skills-rosette" viewBox="0 0 260 260" fill="none" aria-hidden="true">
          {Array.from({ length: 12 }, (_, index) => <ellipse key={index} cx="130" cy="130" rx="43" ry="105" transform={`rotate(${index * 15} 130 130)`} />)}
          <circle cx="130" cy="130" r="8" />
        </svg>
        <div className="skills-invitation-copy"><p>{copy.skills.previewTitle}</p><span>{copy.skills.previewHint}</span></div>
      </div>
    </div>
    <p className="skills-caption archive-micro"><span>{copy.skills.caption}</span><span aria-hidden="true"><DecorativeAsterisk /></span></p>
  </section>
}
