import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import copy from './content.json'
import './project-page.css'

function PageTitle({ title }) {
  useEffect(() => {
    const previous = document.title
    document.title = `${title} — Yuveer Mulchandani`
    return () => { document.title = previous }
  }, [title])
  return null
}

export default function ProjectPage({ slug }) {
  const project = copy.projects.find(item => item.id === slug)
  const labels = copy.projectPage
  if (!project) return <article className="detail-page"><PageTitle title={labels.missing} /><h1>{labels.missing}</h1><a className="detail-back" href="/#projects"><ArrowLeft size={18} />{labels.home}</a></article>
  const next = copy.projects[(copy.projects.indexOf(project) + 1) % copy.projects.length]
  return <article className="detail-page">
    <PageTitle title={project.title} />
    <a className="detail-back" href="/#projects"><ArrowLeft size={18} />{labels.back}</a>
    <header className="detail-header">
      <p className="archive-micro">{project.discipline} / {project.year}</p>
      <h1>{project.title}</h1>
      <p className="detail-outcome">{project.outcome}</p>
      <p className="detail-deck">{project.description}</p>
    </header>
    <div className="detail-content">
      <div className="detail-introduction">{(project.paragraphs || [project.contribution]).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
      {project.resources?.length > 0 && <div className="detail-resources">{project.resources.map(resource => <a key={resource.url} className="detail-external" href={resource.url} target="_blank" rel="noreferrer">{resource.label}<ArrowUpRight size={18} /></a>)}</div>}
      {project.collection?.length > 0 && <section className="detail-collection"><h2>{labels.collection}</h2>{project.collection.map(item => <article key={item.title}><p className="archive-micro">{item.type}</p><h3>{item.title}</h3>{item.description && <p>{item.description}</p>}{item.url && <a className="detail-external" href={item.url} target="_blank" rel="noreferrer">{item.linkLabel || item.title}<ArrowUpRight size={18} /></a>}</article>)}</section>}
      {project.contributions?.length > 0 && <section className="detail-role" aria-labelledby="role-title"><h2 id="role-title">{labels.role}</h2><dl>{project.contributions.map((item, index) => <div key={index}><dt>{item.label}</dt><dd>{item.detail}</dd></div>)}</dl></section>}
      {project.note && <aside className="detail-note"><h2>{project.note.title}</h2><p>{project.note.text}</p></aside>}
      {project.image && <figure><img src={project.image} alt={`${project.title} — ${labels.imageCaption}`} /><figcaption>{labels.imageCaption}</figcaption></figure>}
      <a className="detail-external" href={project.id === 'in-progress' ? '/#beyond' : copy.links.linkedIn} {...(project.id === 'in-progress' ? {} : { target: '_blank', rel: 'noreferrer' })}>{project.id === 'in-progress' ? labels.more : labels.linkedIn}<ArrowUpRight size={18} /></a>
    </div>
    <nav className="detail-next" aria-label="Project navigation"><a href="/#projects"><ArrowLeft size={18} />{labels.back}</a><a href={`/projects/${next.id}/`}><span><small>{labels.next}</small>{next.title}</span><ArrowRight size={22} /></a></nav>
  </article>
}

export function AboutPage() {
  return <article className="detail-page detail-about">
    <PageTitle title={copy.book.chapters[0].label} />
    <a className="detail-back" href="/#top"><ArrowLeft size={18} />{copy.projectPage.home}</a>
    {copy.book.chapters.map((chapter, index) => <section key={chapter.id}>
      <p className="archive-micro">{chapter.label}</p>
      {index === 0 ? <h1>{chapter.title}</h1> : <h2>{chapter.title}</h2>}
      {chapter.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
    </section>)}
    <a className="detail-external" href="/#projects">{copy.projectPage.back}<ArrowRight size={18} /></a>
  </article>
}
