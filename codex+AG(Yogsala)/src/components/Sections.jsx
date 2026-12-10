import React from 'react'
import HeroGarden from './HeroGarden'
import { MapPin, ArrowDown, UsersRound, Monitor, Leaf } from 'lucide-react'
import { site } from '../content/site'
import { useLang } from '../utils/lang'
import { Dhoop, Seal, Lotus } from './Art'
import { Label, Trial, Wa } from './Common'
import BrandLockup from './BrandLockup'
export function Hero({ trial, children }) {
  const { t, s } = useLang()
  return (
    <section id="home" className="hero">
      <HeroGarden />
      <div className="ritual-border" aria-hidden="true">
        <div className="incense">
          <Dhoop />
        </div>
      </div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <Label>{t(site.eyebrow)}</Label>
          <BrandLockup variant="hero" />
          <div className="flower-rule">
            <span />
            <Lotus />
            <span />
          </div>
          <p className="hero-tag">
            {t(site.title)}
            <br />
            {t(site.tagline)}
          </p>
          <div className="actions">
            <Trial long onClick={trial} />
            <Wa />
            <a className="btn outline find-program-link" href="#programs">
              {s('findProgramBtn')}
            </a>
          </div>
          <div className="trust">
            {site.trust.map((v, i) => {
              const Icon = [UsersRound, Monitor, Leaf][i]
              return (
                <span key={i}>
                  <Icon size={15} />
                  {t(v)}
                </span>
              )
            })}
          </div>
        </div>
        <div className="hero-art">
          <div className="photo-frame">
            <div className="photo-crop">
              <picture>
                {site.heroSmall && (
                  <source media="(max-width:767px)" srcSet={site.heroSmall} />
                )}
                <img
                  src={site.heroImage}
                  srcSet={
                    site.heroSmall
                      ? site.heroSmall + ' 480w, ' + site.heroImage + ' 900w'
                      : undefined
                  }
                  sizes="(max-width:767px) 75vw, (max-width:1023px) 36vw, (max-width:1650px) 29vw, 486px"
                  alt={t(site.photoAlt)}
                  fetchPriority="high"
                  width="900"
                  height="1125"
                />
              </picture>
            </div>
          </div>
          <Seal top={s('seal')} bottom={s('seal2')} />
          <div className="photo-note">
            <span>{s('practiceNote')}</span>
            <svg viewBox="0 0 59 30" aria-hidden="true">
              <path
                d="M2 22Q29 28 50 4m-2 11 3-12-13 2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
          </div>
        </div>
      </div>
      {children}
      <div className="hero-bottom wrap">
        <a href="#why">
          <ArrowDown size={15} />
          {s('scroll')}
        </a>
        <span>
          <MapPin size={14} />
          {t(site.city)}
        </span>
      </div>
      <div className="wave" />
    </section>
  )
}
