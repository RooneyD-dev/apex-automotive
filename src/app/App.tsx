import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from '../components/layout/Layout'
import { Preloader } from '../components/preloader/Preloader'
import { useUIStore } from '../store/useUIStore'
import { Home } from '../pages/Home'

const Inventory = lazy(() => import('../pages/Inventory'))
const VehicleDetail = lazy(() => import('../pages/VehicleDetail'))
const About = lazy(() => import('../pages/About'))
const Services = lazy(() => import('../pages/Services'))
const Contact = lazy(() => import('../pages/Contact'))
const NotFound = lazy(() => import('../pages/NotFound'))

function RouteFallback() {
  return <div className="route-fallback" aria-label="Loading page" />
}

export function App() {
  const phase = useUIStore((s) => s.preloaderPhase)

  return (
    <>
      {phase !== 'done' && <Preloader />}
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/vehicles/:slug" element={<VehicleDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}
