import React from 'react'
import { ArrowUpRight, Clock3, Tickets } from 'lucide-react'
import { programs } from '../content/programs'
import { useLang } from '../utils/lang'
import { headingAccents } from '../content/strings'
import { DisplayHeading } from './AccentWord'
import { StoryArt } from './Art'
import { Label } from './Common'
export function Pass({ p, open }) {
  const { s, t } = useLang()
  return (
    <button
      className={'ticket ' + (p.id === 'trial' ? 'trial-ticket' : '')}
      style={{ '--accent': p.accentColor }}
      onClick={() => open(p)}
    >
      <div className="ticket-head">
        <span>
          <Tickets size={15} />
          {s(p.id === 'trial' ? 'firstTrial' : 'pass')}
        </span>
        <span>
          <Clock3 size={14} />
          {p.duration} {s('minute')}
        </span>
      </div>
      <StoryArt kind={p.illustration} />
      <h3>{t(p.name)}</h3>
      <p className="hand">{t(p.tagline)}</p>
      <div className="ticket-foot">
        <span>{s(p.level)}</span>
        <span>{s(p.mode)}</span>
        <ArrowUpRight size={19} />
      </div>
    </button>
  )
}
export function Catalogue({ controls, list, open }) {
  const { s, lang } = useLang()
  return (
    <section id="programs" className="section catalogue">
      <div className="wrap">
        <Label>{s('catalogue')}</Label>
        <DisplayHeading parts={headingAccents.programTitle[lang]} tone="light" />
        <p className="intro">{s('programLead')}</p>
        {controls}
        {list ?? (
          <div className="tickets">
            {programs
              .filter((p) => p.tabs.includes('goal'))
              .map((p) => (
                <Pass key={p.id} p={p} open={open} />
              ))}
          </div>
        )}
      </div>
    </section>
  )
}
