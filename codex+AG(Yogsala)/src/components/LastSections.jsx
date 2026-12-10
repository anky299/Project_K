import React from 'react'
import { site } from '../content/site'
import { faqs } from '../content/faqs'
import { gallery } from '../content/gallery'
import { testimonials } from '../content/testimonials'
import { instructor } from '../content/instructor'
import { useLang } from '../utils/lang'
import { headingAccents } from '../content/strings'
import { DisplayHeading } from './AccentWord'
import { Label, Brand, Wa, Trial, Language } from './Common'
import { Diya, Lotus } from './Art'
export function Faq({ chat }) {
  const { s, t } = useLang()
  return (
    <section id="faq" className="section faq">
      <div className="wrap faq-grid">
        <div>
          <Label>{s('faqLabel')}</Label>
          <h2 className="display-heading">{s('faq')}</h2>
          <p className="intro">{s('faqLead')}</p>
        </div>
        <div className="chat">
          {chat ?? faqs.map((v, i) => <p key={i}>{t(v.q)}</p>)}
        </div>
      </div>
    </section>
  )
}
export function Gallery({ open = () => {}, notes }) {
  const { t, s, lang } = useLang()
  return (
    <section id="gallery" className="section gallery">
      <div className="wrap">
        <Label>{s('galleryLabel')}</Label>
        <DisplayHeading parts={headingAccents.gallery[lang]} tone="light" />
        <small className="demo">{s('demoGallery')}</small>
        <div className="string">
          {gallery.map((v, i) => (
            <button key={i} className="polaroid" onClick={() => open(i)}>
              <img
                src={v.src}
                loading="lazy"
                decoding="async"
                alt={t(v.alt)}
                width="340"
                height="245"
              />
              <span>{t(v.caption)}</span>
            </button>
          ))}
        </div>
        <h3 className="subheading">{s('notes')}</h3>
        <small className="demo">{s('demoNotes')}</small>
        {notes ?? (
          <div className="notes">
            {testimonials.map((v, i) => (
              <blockquote key={i}>{t(v.quote)}</blockquote>
            ))}
          </div>
        )}
        <p className="eyebrow cert-title">
          {s('credentials')} · {s('demo')}
        </p>
        <div className="certs">
          {instructor.credentials.map((v, i) => (
            <span key={i}>
              <Lotus />
              {t(v)}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
export function Contact({ trial, form }) {
  const { t, s, lang } = useLang()
  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <Diya className="contact-diya" />
            <Label>{s('contact')}</Label>
            <h2 className="display-heading">
              {s('closeTitle')}
              <br />
              <span>{s('come')}</span>
            </h2>
            <div className="actions">
              <Trial onClick={trial} />
              <Wa type="contact" />
            </div>
          </div>
          {form}
        </div>
        <div className="contacts">
          <span>{s('sampleContact')}</span>
          {[
            ['phone', 'tel:' + site.phone],
            ['instagram', site.instagram],
            ['youtube', site.youtube],
            ['email', 'mailto:' + site.email],
            ['location', site.maps],
          ].map(([k, l]) => (
            <a
              href={l}
              key={k}
              target={l.startsWith('https') ? '_blank' : undefined}
              rel="noopener noreferrer"
            >
              {s(k)}
            </a>
          ))}
        </div>
        <footer>
          <Brand />
          <Language />
          <small>© {t(site.brand)}</small>
          <p>{t(site.disclaimer)}</p>
        </footer>
      </div>
    </section>
  )
}
