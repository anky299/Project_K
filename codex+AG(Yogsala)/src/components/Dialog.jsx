import React, { useRef, useEffect } from 'react'
import { X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../utils/motion'
import { useLang } from '../utils/lang'
import { useScrollEngine } from '../utils/scroll'
export default function Dialog({
  title,
  close,
  children,
  wide = false,
  className = '',
}) {
  const r = useRef(),
    { s } = useLang(),
    reduce = useReducedMotion(),
    { lock } = useScrollEngine()
  useEffect(() => {
    const el = r.current,
      trigger = document.activeElement
    el.showModal()
    const unlock = lock()
    const old = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      el.close()
      unlock()
      document.documentElement.style.overflow = old
      if (trigger instanceof HTMLElement && trigger.isConnected)
        trigger.focus({ preventScroll: true })
    }
  }, [lock])
  return (
    <dialog
      className={className + ' dialog ' + (wide ? ' wide' : '')}
      ref={r}
      aria-label={title}
      data-lenis-prevent
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          e.stopPropagation()
          close()
          return
        }
        if (e.key !== 'Tab') return
        const focusable = [
          ...e.currentTarget.querySelectorAll(
            'button:not(:disabled), a[href], input:not(:disabled), textarea:not(:disabled), [tabindex="0"]',
          ),
        ].filter((el) => el.getClientRects().length)
        const first = focusable[0],
          last = focusable.at(-1)
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === r.current) {
          const b = r.current.getBoundingClientRect()
          if (
            e.clientX < b.left ||
            e.clientX > b.right ||
            e.clientY < b.top ||
            e.clientY > b.bottom
          )
            close()
        }
      }}
    >
      <motion.div
        initial={{ opacity: 0.4, y: reduce ? 0 : 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="dialog-inner"
      >
        <button
          className="icon-btn dialog-close"
          aria-label={s('close')}
          onClick={close}
        >
          <X />
        </button>
        {children}
      </motion.div>
    </dialog>
  )
}
