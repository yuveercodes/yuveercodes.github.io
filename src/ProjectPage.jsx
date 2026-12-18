import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import copy from './content.json'
import ProjectArtwork from './ProjectArtwork.jsx'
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
  const sections = [
    { id: 'overview', label: labels.overview },
    ...(project.contributions?.length ? [{ id: 'contribution', label: labels.role }] : []),
    ...(project.note ? [{ id: 'reflection', label: labels.reflection }] : []),
    ...(project.resources?.length || project.image || project.supportingImages?.length || project.collection?.length ? [{ id: 'resources', label: labels.resources }] : []),
  ]
  return <article className={`detail-page case-page case-page-${project.id}`}>
    <PageTitle title={project.title} />
    <div className="case-topline"><a className="detail-back" href="/#projects"><ArrowLeft size={16} />{labels.back}</a><span>{labels.caseStudy} / {project.number}</span></div>
    <header className="case-header">
      <div><p className="case-discipline">{project.discipline}</p><h1>{project.title}</h1><p className="case-deck">{project.description}</p></div>
      <dl className="case-facts"><div><dt>{labels.year}</dt><dd>{project.year}</dd></div><div><dt>{labels.outcome}</dt><dd>{project.outcome}</dd></div><div><dt>{labels.role}</dt><dd>{project.cardContribution || project.contribution}</dd></div></dl>
    </header>
    <figure className="case-art"><ProjectArtwork type={project.id} /><figcaption><span>{project.title}</span><span>{labels.illustration}</span></figcaption></figure>
    <div className="case-body">
      <nav className="case-index" aria-label={labels.onThisPage}><p>{labels.onThisPage}</p>{sections.map((section, index) => <a key={section.id} href={`#${section.id}`}><span>{String(index + 1).padStart(2, '0')}</span>{section.label}</a>)}</nav>
      <div className="case-story">
        <section id="overview" className="case-section" aria-labelledby="overview-title"><p className="case-section-label">01 / {labels.overview}</p><h2 id="overview-title">{project.id === 'nuclear-fusion' ? labels.reviewApproach : labels.approach}</h2>
          <div className="case-overview">{(project.paragraphs || [project.contribution]).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
          {project.cardDetails?.length > 0 && <ol className="case-process">{project.cardDetails.map((step, index) => <li key={step.label}><span>{String(index + 1).padStart(2, '0')}</span><h3>{step.label}</h3><p>{step.text}</p></li>)}</ol>}
        </section>
        {project.contributions?.length > 0 && <section id="contribution" className="case-section case-contributions" aria-labelledby="role-title"><p className="case-section-label">02 / {labels.role}</p><h2 id="role-title">{labels.role}</h2><dl>{project.contributions.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.detail}</dd></div>)}</dl></section>}
        {project.note && <aside id="reflection" className="case-section case-reflection"><p className="case-section-label">{String(sections.findIndex(item => item.id === 'reflection') + 1).padStart(2, '0')} / {labels.reflection}</p><h2>{project.note.title}</h2><p>{project.note.text}</p></aside>}
        {sections.some(section => section.id === 'resources') && <section id="resources" className="case-section case-resources" aria-labelledby="resources-title"><p className="case-section-label">{String(sections.findIndex(item => item.id === 'resources') + 1).padStart(2, '0')} / {labels.resources}</p><h2 id="resources-title">{labels.resources}</h2>
          {project.resources?.map(resource => <a key={resource.url} className="case-resource" href={resource.url} target="_blank" rel="noreferrer"><span>{resource.label}</span><ArrowUpRight size={22} /></a>)}
          {project.collection?.map(item => <article key={item.title}><p className="case-section-label">{item.type}</p><h3>{item.title}</h3>{item.description && <p>{item.description}</p>}{item.url && <a className="detail-external" href={item.url} target="_blank" rel="noreferrer">{item.linkLabel || item.title}<ArrowUpRight size={18} /></a>}</article>)}
          {project.image && <figure><img src={project.image} alt={`${project.title} — ${labels.imageCaption}`} loading="lazy" /><figcaption>{labels.imageCaption}</figcaption></figure>}
          {project.supportingImages?.map(image => <figure className="case-banner" key={image.src}>
            <a href={image.src} target="_blank" rel="noreferrer" aria-label={`${labels.viewFullSize}: ${image.caption}`}><img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" /></a>
            <figcaption><span>{image.caption}</span><a href={image.src} target="_blank" rel="noreferrer">{labels.viewFullSize}<ArrowUpRight size={14} aria-hidden="true" /></a></figcaption>
          </figure>)}
        </section>}
      </div>
    </div>
    <nav className="case-next" aria-label="Project navigation"><div><span>{labels.next}</span><a href={`/projects/${next.id}/`}>{next.title}<ArrowRight size={32} /></a></div><a className="case-contact" href="/#contact">{labels.contact}<ArrowUpRight size={17} /></a></nav>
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
