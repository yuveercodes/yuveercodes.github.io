import copy from './content.json'
import DecorativeAsterisk from './DecorativeAsterisk.jsx'
import './education.css'

export default function Education() {
  return <section id="education" className="chapter-skeleton formal-education" aria-labelledby="education-title">
    <div className="skeleton-index archive-micro"><span>{copy.education['03_education']}</span><span>{copy.education.currently_at_nus}</span></div>
    <div className="skeleton-heading"><h2 id="education-title">{copy.education.formal}<em>{copy.education.education}</em></h2><DecorativeAsterisk className="skeleton-asterisk" /></div>
    <article className="education-current" aria-labelledby="nus-title">
      <div className="education-current-index"><span className="education-current-tag">{copy.education.current}</span><span className="education-nus-mark" aria-hidden="true">{copy.education.nus}</span><span className="education-current-dates">{copy.education['20262030']}</span></div>
      <div className="education-current-content"><span className="archive-micro">{copy.education.undergraduate}</span><h3 id="nus-title">{copy.education.national_university}<br className="education-desktop-break" />{copy.education.of_singapore}</h3><p>{copy.education.bachelor_of_computing_in}<br /><em>{copy.education.artificial_intelligence}</em></p></div>
      <DecorativeAsterisk className="education-current-star" />
    </article>
    <article className="education-prior" aria-labelledby="prior-education-title">
      <div className="education-prior-heading"><span className="archive-micro">{copy.education.priorEducation}</span><h3 id="prior-education-title">{copy.education.priorSchool}</h3><p className="education-prior-score">{copy.education.priorScore}<span>{copy.education.priorRank}</span></p></div>
      <ul className="education-milestones">{copy.education.priorMilestones.map(milestone => <li key={milestone}>{milestone}</li>)}</ul>
    </article>
    <article className="education-prior education-program" aria-labelledby="summer-program-title">
      <div className="education-prior-heading"><span className="archive-micro">{copy.education.summerProgram.year}</span><h3 id="summer-program-title">{copy.education.summerProgram.title}</h3></div>
      <p className="education-program-summary">{copy.education.summerProgram.summary}</p>
    </article>
  </section>
}
