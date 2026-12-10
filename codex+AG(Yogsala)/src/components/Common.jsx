import React, { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from '../utils/lang'
import { useTier } from '../utils/tier'
import { waLink } from '../utils/whatsapp'
import { site } from '../content/site'
import { Lotus } from './Art'
import BrandLockup from './BrandLockup'
export function WAIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M20.8 11.5a8.9 8.9 0 0 1-13.4 7.8l-4.2 1.1 1.1-4.1a8.8 8.8 0 1 1 16.5-4.8Z" />
      <path
        d="M8.3 7q-1.1 1-.1 3.2c1.2 2.8 3.1 4.8 6.3 5.6 1.3.3 2.3-.4 2.6-1.8l-2.7-1.3-1 1c-1.3-.5-2.7-1.8-3.4-3.1l.8-1.1-1.4-2.6Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}
export function Wa({
  type = 'general',
  data = {},
  className = 'btn outline',
  children,
  label,
  ...rest
}) {
  const { lang, s } = useLang()
  const { isTouch } = useTier()
  const [opening, setOpening] = useState(false)
  const href = waLink(type, data, lang)
  const onTap = (e) => {
    setOpening(true)
    setTimeout(() => setOpening(false), 1000)
    if (isTouch) {
      e.preventDefault()
      try {
        window.location.assign(href)
      } catch {
        window.open(href, '_blank', 'noopener,noreferrer')
      }
    }
  }
  return (
    <a
      className={className}
      href={href}
      aria-label={label}
      target={isTouch ? undefined : '_blank'}
      rel={isTouch ? undefined : 'noopener noreferrer'}
      onClick={onTap}
      {...rest}
    >
      {opening ? (
        s('openingWA')
      ) : (
        children ?? (
          <>
            <WAIcon />
            {s('wa')}
          </>
        )
      )}
    </a>
  )
}
export function Trial({ onClick, long = false }) {
  const { s } = useLang()
  return (
    <button className="btn primary magnetic" onClick={onClick}>
      {s(long ? 'trialLong' : 'trial')}
      <ArrowUpRight size={17} />
    </button>
  )
}
export function Brand({ onClick }) {
  return <BrandLockup variant="nav" onClick={onClick} />
}
export function Language() {
  const { lang, set, s } = useLang()
  return (
    <div className="language" role="group" aria-label={s('language')}>
      {['en', 'hi'].map((l) => (
        <button
          key={l}
          lang={l}
          aria-label={l === 'en' ? 'EN · English' : 'हिं · हिन्दी'}
          aria-pressed={lang === l}
          onClick={() => set(l)}
        >
          {l === 'en' ? 'EN' : 'हिं'}
        </button>
      ))}
    </div>
  )
}
export function Label({ children }) {
  return (
    <p className="eyebrow">
      <span className="label-line" />
      {children}
    </p>
  )
}
