import StudioRoutes from './components/StudioRoutes'
import React, { Suspense, lazy } from 'react'
import { preferredLanguage } from './utils/lang'
import { ScrollProvider } from './utils/scroll'
import { TierProvider } from './utils/tier'
import ScrollDebugOverlay from './components/ScrollDebugOverlay'
import SceneBoundary from './components/SceneBoundary'
import { MotionConfig } from 'framer-motion'
import { Ritual } from './components/Ritual'
import { Hero } from './components/Sections'
import {
  Navigation,
  Floating,
  Cursor,
  useSection,
} from './components/Navigation'

function lazyRetry(loader) {
  return lazy(() =>
    loader().catch(() => loader()),
  )
}

const ScrollSystems = lazyRetry(() => import('./components/ScrollSystems'))
const BelowSections = lazyRetry(() => import('./components/BelowSections'))

function Home({ trial }) {
  const section = useSection()
  return (
    <MotionConfig reducedMotion="user">
      <Navigation trial={trial} section={section} />
      <main id="main" tabIndex="-1">
        <SceneBoundary>
          <Suspense fallback={null}>
            <ScrollSystems />
          </Suspense>
        </SceneBoundary>
        <Hero trial={trial}>
          <Ritual />
        </Hero>
        <div id="section-start" aria-hidden="true" />
        <SceneBoundary>
          <Suspense fallback={null}>
            <BelowSections trial={trial} />
          </Suspense>
        </SceneBoundary>
      </main>
      <Floating section={section} />
      <Cursor />
    </MotionConfig>
  )
}

const Studio = lazyRetry(() => import('./components/Studio'))
function StudioView(props) {
  return (
    <SceneBoundary fallback={<div style={{ height: '100svh', background: '#fff1d6' }} />}>
      <Suspense
        fallback={<div style={{ height: '100svh', background: '#fff1d6' }} />}
      >
        <Studio {...props} />
      </Suspense>
    </SceneBoundary>
  )
}
export default function App() {
  return (
    <TierProvider>
      <ScrollProvider>
        <StudioRoutes Home={Home} Studio={StudioView} />
        <ScrollDebugOverlay />
      </ScrollProvider>
    </TierProvider>
  )
}
