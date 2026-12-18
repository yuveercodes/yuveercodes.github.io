import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react'
import copy from './content.json'
import './contact.css'

export default function Contact() {
  return <section id="contact" className="contact-section" aria-labelledby="contact-title">
    <div className="contact-index archive-micro"><span>{copy.contact.index}</span><span>{copy.home.lets_connect}</span></div>
    <div className="contact-layout">
      <div className="contact-intro">
        <h2 id="contact-title">{copy.contact.heading}<em>{copy.contact.headingAccent}</em></h2>
        <p>{copy.contact.description}</p>
      </div>
      <div className="contact-channels">
        <span className="contact-label archive-micro">{copy.contact.sayHello}<ArrowDown size={16} aria-hidden="true" /></span>
        <a className="contact-email" href={`mailto:${copy.links.email}`}><span>{copy.links.email}</span><ArrowUpRight aria-hidden="true" /></a>
        <div className="contact-socials">
          <a href={copy.links.linkedIn} target="_blank" rel="noreferrer">{copy.projectSection.linkedin}<ArrowUpRight size={19} aria-hidden="true" /></a>
          <a href={copy.links.instagram} target="_blank" rel="noreferrer">{copy.projectSection.instagram}<ArrowUpRight size={19} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
    <footer className="contact-footer">
      <a href="/#top">{copy.projectSection.yuveer_mulchandani}</a>
      <span>© {new Date().getFullYear()}</span>
      <a className="contact-back" href="/#top">{copy.contact.backToTop}<ArrowUp size={16} aria-hidden="true" /></a>
    </footer>
  </section>
}
