import React from 'react'
import { Lotus } from './Art'
import { AccentWord } from './AccentWord'

function MiniMark() {
  return (
    <svg
      className="lockup-mark"
      viewBox="0 0 16 12"
      aria-hidden="true"
    >
      <path
        d="M8 1C6.2 4.5 6.2 8 8 10.5C9.8 8 9.8 4.5 8 1ZM8 10.5C4.8 9 3 6.5 2.5 3.5C5 4.2 6.8 6.5 8 10.5ZM8 10.5C11.2 9 13 6.5 13.5 3.5C11 4.2 9.2 6.5 8 10.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function BrandLockup({ variant = 'hero', onClick }) {
  if (variant === 'nav') {
    return (
      <a
        className="brand brand-lockup-nav"
        onClick={onClick}
        href="#home"
        aria-label="Yogsala by Khusi"
      >
        <Lotus />
        <span className="lockup-nav-text" aria-hidden="true">
          <span className="lockup-nav-main">Yogsala</span>{' '}
          <span className="lockup-nav-sub">
            <span className="lockup-by">by</span>{' '}
            <span className="lockup-khusi">Khusi</span>
          </span>
        </span>
      </a>
    )
  }

  const isFooter = variant === 'footer'
  const Tag = isFooter ? 'div' : 'h1'

  return (
    <div
      className={`brand-lockup brand-lockup-${variant}`}
      aria-label={isFooter ? 'Yogsala by Khusi' : undefined}
    >
      <div className="lockup-lotus" aria-hidden="true">
        <Lotus />
      </div>
      <Tag className="lockup-heading" aria-label="Yogsala by Khusi">
        <span className="lockup-line1" aria-hidden="true">
          <span className="lockup-word">
            {[...'Yogsala'].map((c, i) => (
              <span key={i} className="lockup-char" style={{ '--i': i }}>
                {c}
              </span>
            ))}
          </span>
          {!isFooter && <span className="lockup-sheen" />}
        </span>
        <span className="lockup-line2" aria-hidden="true">
          <span className="lockup-flank lockup-flank-left">
            <MiniMark />
            <span className="lockup-rule" />
          </span>
          <span className="lockup-sub">
            <span className="lockup-by">by</span>{' '}
            <AccentWord
              style="underline"
              tone={isFooter ? 'dark' : 'light'}
              drawn
              delay={950}
            >
              <span className="lockup-khusi">Khusi</span>
            </AccentWord>
          </span>
          <span className="lockup-flank lockup-flank-right">
            <span className="lockup-rule" />
            <MiniMark />
          </span>
        </span>
      </Tag>
    </div>
  )
}

