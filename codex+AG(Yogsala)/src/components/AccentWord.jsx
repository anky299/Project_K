import React, { useRef } from 'react'
import { useReducedMotion } from '../utils/motion'
import { REVEAL_CONFIG, useReveal } from '../utils/reveal'

export function AccentWord({
  children,
  style = 'underline',
  tone = 'light',
  drawn = true,
  delay = 0,
  className = '',
}) {
  const reduced = useReducedMotion()
  const active = reduced || drawn
  return (
    <span
      className={`accent-word accent-${style} tone-${tone} ${className}`.trim()}
      data-drawn={active}
      style={{ '--accent-delay': reduced ? '0ms' : `${delay}ms` }}
    >
      <span className="accent-text">{children}</span>
      {style === 'underline' && (
        <svg
          className="accent-svg accent-svg-underline"
          viewBox="0 0 140 16"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M3 10.5 Q 42 5.5, 76 9.5 T 137 7.5"
            pathLength="1"
          />
        </svg>
      )}
      {style === 'circle' && (
        <svg
          className="accent-svg accent-svg-circle"
          viewBox="0 0 160 58"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M14 29 C 12 10, 52 4, 86 5 C 128 6, 152 16, 150 31 C 148 47, 108 54, 72 53 C 32 52, 6 43, 10 26"
            pathLength="1"
          />
        </svg>
      )}
      {style === 'highlight' && (
        <span className="accent-sweep" aria-hidden="true" />
      )}
    </span>
  )
}

export function DisplayHeading({
  as: Tag = 'h2',
  parts,
  tone = 'light',
  className = '',
  id,
  headingRef,
  tabIndex,
  active: forcedActive,
}) {
  const reduced = useReducedMotion()
  const localRef = useRef(null)
  const fullText = `${parts.before || ''}${parts.accent || ''}${parts.after || ''}`.trim()
  const revealed = useReveal(localRef, {
    margin: REVEAL_CONFIG.heading.margin,
    forcedActive,
    label: fullText.slice(0, 24),
  })
  const beforeWords = (parts.before || '').trim() ? parts.before.trim().split(/\s+/) : []
  const accentWords = (parts.accent || '').trim() ? parts.accent.trim().split(/\s+/) : []
  const afterWords = (parts.after || '').trim() ? parts.after.trim().split(/\s+/) : []
  const totalWords = beforeWords.length + accentWords.length + afterWords.length
  const accentDelay = Math.max(0, totalWords * 60 + 120)

  let idx = 0
  const renderWords = (words, trailingSpace = true) =>
    words.map((w, i) => {
      const myIdx = idx++
      const space = i < words.length - 1 || trailingSpace ? ' ' : ''
      return (
        <React.Fragment key={`${w}-${myIdx}`}>
          <span
            className="reveal-word"
            style={{ '--w-i': myIdx }}
          >
            {w}
          </span>
          {space}
        </React.Fragment>
      )
    })

  const setRefs = (el) => {
    localRef.current = el
    if (headingRef) {
      if (typeof headingRef === 'function') headingRef(el)
      else headingRef.current = el
    }
  }

  return (
    <Tag
      ref={setRefs}
      id={id}
      tabIndex={tabIndex}
      aria-label={fullText}
      data-revealed={revealed}
      className={`display-heading reveal-heading ${className}`.trim()}
    >
      {beforeWords.length > 0 && renderWords(beforeWords, true)}
      {parts.accent && (
        <AccentWord
          style={parts.style || 'underline'}
          tone={tone}
          drawn={revealed}
          delay={accentDelay}
        >
          {renderWords(accentWords, false)}
        </AccentWord>
      )}
      {afterWords.length > 0 && (
        <>
          {/^[,.;:!?।]/.test(parts.after) ? '' : ' '}
          {renderWords(afterWords, false)}
        </>
      )}
    </Tag>
  )
}

