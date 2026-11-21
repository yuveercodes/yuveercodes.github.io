import copy from './content.json'
import { ArrowUpRight } from 'lucide-react'
import { instagramUrl } from './bookContent.js'
import './more-about.css'

// Adapted from Yuveer's essays, pp. 1–3, 5–7, and 9. The title artwork is not a film still.
export default function MoreAbout() {
  return <section id="beyond" className="chapter-skeleton more-about" aria-labelledby="beyond-title">
    <div className="skeleton-index archive-micro"><span>{copy.more['04_more_about_me']}</span><span>{copy.more.film_work_people_home}</span></div>
    <div className="skeleton-heading"><h2 id="beyond-title">{copy.more.but_theres}<em>{copy.more.more}</em></h2><span className="skeleton-asterisk" aria-hidden="true">✳</span></div>

    <article className="more-film" aria-labelledby="short-film-title">
      <div className="more-film-art">
        <div className="more-film-art-top archive-micro"><span>{copy.more.an_original_short_film}</span><span aria-hidden="true">✳</span></div>
        <h3 id="short-film-title">{copy.more.thoughts}<br /><em>{copy.more.through}<br />{copy.more.the_night}</em></h3>
        <span className="more-film-art-bottom archive-micro">{copy.more.written_directed_shot_edited}</span>
      </div>
      <div className="more-film-copy">
        <span className="archive-micro">{copy.more.filmmaking}</span>
        <h4>{copy.more.a_story_of_my_own}</h4>
        <p>{copy.more.after_making_schoolevent_aftermovies_i_wanted_to}<em>{copy.more.thoughts_through_the_night}</em>{copy.more.a_short_film_about_the_private_thoughts}</p>
        <p>{copy.more.a_hallway_light_a_reflection_in_glass}</p>
        <dl className="more-film-awards"><div><dt>{copy.more.best_project}</dt><dd>{copy.more.ignition}</dd></div><div><dt>{copy.more['50_finalists']}</dt><dd>{copy.more.selected_from_300_submissions}</dd></div></dl>
        <a className="more-visual-link" href={instagramUrl} target="_blank" rel="noreferrer">{copy.more.more_visual_work_on_instagram}<ArrowUpRight size={17} /></a>
      </div>
    </article>

    <figure className="more-event-films"><img src="/assets/aftermovie.png" alt="Students on stage at a school event, from Yuveer’s creative portfolio" loading="lazy" /><figcaption><span className="archive-micro">{copy.more.where_i_started_event_aftermovies}</span><p>{copy.more.i_started_with_schoolevent_aftermovies_editing_the}</p></figcaption></figure>

    <div className="more-subheading"><span className="archive-micro">{copy.more.on_the_job}</span><h3>{copy.more.work}<em>{copy.more.experience}</em></h3></div>
    <div className="more-experience-grid">
      <article className="more-experience"><span className="archive-micro">{copy.more.data_tensorflow}</span><h4>{copy.more.digi1_electronics}</h4><div className="more-data-stat"><span>{copy.more['32']}<i>→</i>{copy.more['8']}</span><p>{copy.more.columns_of_sales_data}<br />{copy.more.to_key_model_inputs}</p></div><p>{copy.more.i_cleaned_inconsistent_sales_records_identified_eight}</p><p className="more-work-result">{copy.more.approval_processing_went_from_hours_to_minutes}</p></article>
      <article className="more-experience"><span className="archive-micro">{copy.more.ai_discoverability_geo}</span><h4>{copy.more.reachfaster_ai}</h4><p className="more-program">{copy.more.harvard_undergraduate_venture_tech_summer_program}</p><p>{copy.more.during_my_internship_i_codeveloped_a_generative}</p><p>{copy.more.the_framework_combined_machine_learning_seo_analytics}</p><div className="more-work-tags"><span>{copy.more.machine_learning}</span><span>{copy.more.seo_analytics}</span><span>{copy.more.scoring_algorithms}</span></div></article>
    </div>

    <div className="more-subheading more-people-heading"><span className="archive-micro">{copy.more.a_little_more_personal}</span><h3>{copy.more.the_other}<em>{copy.more.parts}</em></h3></div>
    <div className="more-stories">
      <article className="more-story"><span className="archive-micro">{copy.more.mentoring_student_leadership}</span><h4>{copy.more.from_speaker}<br /><em>{copy.more.to_mentor}</em></h4><p>{copy.more.i_started_in_teded_as_a_nervous}</p><p>{copy.more.in_one_rehearsal_he_froze_i_resisted}</p></article>
      <article className="more-story"><span className="archive-micro">{copy.more.volunteering_sec_santacruz}</span><h4>{copy.more.a_classroom}<br /><em>{copy.more.in_santacruz}</em></h4><p>{copy.more.ive_volunteered_with_my_father_since_grade}</p><p>{copy.more.a_student_once_handed_me_a_thankyou}</p></article>
      <article className="more-story more-story-home"><span className="archive-micro">{copy.more.off_the_clock}</span><h4>{copy.more.saturday_nights}<br /><em>{copy.more.at_home}</em></h4><p>{copy.more.saturday_nights_at_home_meant_teen_patti}</p><p>{copy.more.my_grandfather_pooled_the_winnings_at_the}</p><blockquote>{copy.more.same_house}<br />{copy.more.same_winnings}</blockquote></article>
    </div>
  </section>
}
