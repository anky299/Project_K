import { WHATSAPP_NUMBER } from '../content/site.js'
import { messages } from '../content/messages.js'
export function buildMessage(type, data = {}, lang = 'en') {
  const m = (k) => messages[k][lang]
  const val = (k) => String(data[k]?.[lang] ?? data[k] ?? '').trim()
  if (
    [
      'general',
      'home',
      'why',
      'khusi',
      'programs',
      'gallery',
      'contact',
    ].includes(type)
  )
    return m(type === 'home' ? 'general' : type)
  const parts = [m('hi')],
    name = val('name'),
    p = val('program')
  if (name) parts.push(m('name').replace('{name}', () => name))
  if (type === 'intention') {
    parts.push(m('intention'))
    if (val('intention'))
      parts.push(m('intentGoal').replace('{goal}', () => val('intention')))
  }
  if (type === 'trial') parts.push(m('trial'))
  if (type === 'booking' || (type === 'trial' && p)) {
    parts.push(
      m('booking').replace('{program}', () =>
        p ? '*' + p + '*' : m('defaultProgram'),
      ),
    )
    const mode = [val('mode'), val('format')].filter(Boolean).join(', ')
    if (mode) parts.push(mode + '.')
    const when = [val('day'), val('time')].filter(Boolean).join(', ')
    if (when) parts.push(m('when') + when + '.')
    if (val('note'))
      parts.push(
        m('note') +
          val('note').replace(/[.।!?]+$/, '') +
          (lang === 'hi' ? '।' : '.'),
      )
    parts.push(m('confirm'))
  }
  if (type === 'chat_program')
    parts.push(
      m('chat').replace('{program}', () =>
        p ? '*' + p + '*' : m('defaultProgram'),
      ),
    )
  if (type === 'faq')
    parts.push(val('question') ? m('faq') + ': ' + val('question') : m('ask'))
  if (type === 'message') parts.push(val('message'))
  return parts.filter(Boolean).join(' ')
}
export const waLink = (type, data, lang) =>
  'https://wa.me/' +
  WHATSAPP_NUMBER +
  '?text=' +
  encodeURIComponent(buildMessage(type, data, lang))
