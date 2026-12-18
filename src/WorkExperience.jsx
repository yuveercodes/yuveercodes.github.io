import DecorativeAsterisk from './DecorativeAsterisk.jsx'
import copy from './content.json'
import './more-about.css'
import './work-experience.css'

function ExperienceCard({ id, label, company, contributions, context, tags }) {
  return <article className="more-experience" aria-labelledby={`${id}-title`}>
    <header className="experience-card-header">
      <span className="archive-micro">{label}</span>
      <h3 id={`${id}-title`}>{company}</h3>
    </header>
    <ul className="experience-contributions">{contributions.map(contribution => <li key={contribution}>{contribution}</li>)}</ul>
    <footer className="experience-card-footer">
      <p>{context}</p>
      <div className="more-work-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    </footer>
  </article>
}

export default function WorkExperience() {
  return <section id="experience" className="chapter-skeleton work-experience" aria-labelledby="experience-title">
    <div className="skeleton-index archive-micro"><span>{copy.workExperience.index}</span><span>{copy.more.on_the_job}</span></div>
    <div className="skeleton-heading"><h2 id="experience-title">{copy.more.work}<em>{copy.more.experience}</em></h2><span className="skeleton-asterisk" aria-hidden="true"><DecorativeAsterisk /></span></div>
    <div className="more-experience-grid">
      <ExperienceCard id="digi1" label={copy.workExperience.digi1Role} company={copy.more.digi1_electronics}
        contributions={copy.workExperience.digi1Contributions}
        context={copy.workExperience.digi1Context} tags={copy.workExperience.digi1Tags} />
      <ExperienceCard id="reachfaster" label={copy.more.ai_discoverability_geo} company={copy.more.reachfaster_ai}
        contributions={copy.workExperience.reachfasterContributions}
        context={copy.more.harvard_undergraduate_venture_tech_summer_program}
        tags={[copy.more.machine_learning, copy.more.seo_analytics, copy.more.scoring_algorithms]} />
    </div>
  </section>
}
