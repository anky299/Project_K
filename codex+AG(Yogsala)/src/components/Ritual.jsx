import React, { lazy, Suspense, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReducedMotion } from '../utils/motion'
import { useTier } from '../utils/tier'
import { Diya } from './Art'
import { useLang } from '../utils/lang'
import { useScrollEngine } from '../utils/scroll'
const Atmosphere = lazy(() => import('./Atmosphere'))
export function Ritual() {
  const { s } = useLang(),
    reduce = useReducedMotion(),
    { isLite } = useTier(),
    { refresh } = useScrollEngine(),
    [stage, setStage] = useState('initial')
  function light() {
    setStage('lit')
    refresh()
    try {
      sessionStorage.setItem('yogsala-lit', '1')
    } catch {}
  }
  useEffect(() => {
    if (reduce || isLite) {
      setStage('lit')
      return
    }
    try {
      if (sessionStorage.getItem('yogsala-lit')) {
        setStage('lit')
        return
      }
    } catch {}
    setStage('intro')
    const timer = setTimeout(light, 3000)
    return () => clearTimeout(timer)
  }, [reduce, isLite])
  return (
    <>
      {stage === 'lit' && !reduce && !isLite && (
        <Suspense fallback={null}>
          <Atmosphere />
        </Suspense>
      )}
      <AnimatePresence>
        {stage === 'intro' && !reduce && (
          <motion.div className="ritual-intro" exit={{ opacity: 0, y: -8 }}>
            <button onClick={light}>
              <Diya />
              {s('light')}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
