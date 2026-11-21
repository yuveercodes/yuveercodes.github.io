import copy from './content.json'
import './education.css'

const schools = [
  {
    name: copy.education.jamnabai_narsee_school, period: copy.education['20242026'], curriculum: copy.education.isc_grades_1112, score: copy.education['9975'], distinction: copy.education.all_india_rank_2,
    subjects: copy.education.english_mathematics_physics_chemistry_computer_science,
    milestones: [
      <>{copy.education.bronze_medal_singapore_and_south_asian_schools}</>,
      <>{copy.education.highest_marks_in_computer_science_grade_11}</>,
      <>{copy.education.overall_academic_excellence_grade_11_awarded_to}</>,
    ],
  },
  {
    name: copy.education.arya_vidya_mandir, period: copy.education.through_grade_10, curriculum: copy.education.icse_curriculum, score: copy.education['976'],
    subjects: copy.education.english_mathematics_physics_chemistry_biology_history_geography,
    milestones: [
      <>{copy.education.top_01_nationwide_in_computer_science_grade}</>,
      <>{copy.education.highest_scorer_in_computer_science_and_english}</>,
      <>{copy.education.overall_academic_excellence_in_both_grades_9}</>,
    ],
  },
]

export default function Education() {
  return <section id="education" className="chapter-skeleton formal-education" aria-labelledby="education-title">
    <div className="skeleton-index archive-micro"><span>{copy.education['03_education']}</span><span>{copy.education.currently_at_nus}</span></div>
    <div className="skeleton-heading"><h2 id="education-title">{copy.education.formal}<em>{copy.education.education}</em></h2><span className="skeleton-asterisk" aria-hidden="true">✳</span></div>
    <article className="education-current" aria-labelledby="nus-title">
      <div className="education-current-index"><span className="education-current-tag">{copy.education.current}</span><span className="education-nus-mark" aria-hidden="true">{copy.education.nus}</span><span className="education-current-dates">{copy.education['20262030']}</span></div>
      <div className="education-current-content"><span className="archive-micro">{copy.education.undergraduate}</span><h3 id="nus-title">{copy.education.national_university}<br className="education-desktop-break" />{copy.education.of_singapore}</h3><p>{copy.education.bachelor_of_computing_in}<br /><em>{copy.education.artificial_intelligence}</em></p></div>
      <span className="education-current-star" aria-hidden="true">✳</span>
    </article>
    <div className="education-school-list">{schools.map(school => <article className="education-school" key={school.name}>
      <div className="education-school-meta"><span className="archive-micro">{school.period}</span><p className="education-score">{school.score}</p>{school.distinction && <span className="education-rank">{school.distinction}</span>}<span className="education-curriculum">{school.curriculum}</span></div>
      <div className="education-school-content"><h3>{school.name}</h3><div className="education-subjects"><span className="archive-micro">{copy.education.subjects}</span><p>{school.subjects}</p></div><h4 className="archive-micro">{copy.education.academic_milestones}</h4><ul className="education-milestones">{school.milestones.map((milestone, index) => <li key={index}>{milestone}</li>)}</ul></div>
    </article>)}</div>
  </section>
}
