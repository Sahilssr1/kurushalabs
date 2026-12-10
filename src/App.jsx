import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import SmoothScroll from './components/layout/SmoothScroll'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import PageTransition from './components/layout/PageTransition'
import Home from './pages/Home'

// Home ships in the main bundle; every other route is split into its own chunk.
const WorkPage = lazy(() => import('./pages/WorkPage'))
const ServicesPage = lazy(() => import('./pages/ServicesPage'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

const routes = [
  { path: '/', element: <Home /> },
  { path: '/services', element: <ServicesPage /> },
  { path: '/work', element: <WorkPage /> },
  { path: '/products', element: <ProductsRedirect /> },
  { path: '/about', element: <About /> },
  { path: '/contact', element: <Contact /> },
  { path: '*', element: <NotFound /> },
]

/** /products was renamed /work; old links (and their #anchors) still land. */
function ProductsRedirect() {
  const { hash } = useLocation()
  return <Navigate to={`/work${hash}`} replace />
}

export default function App() {
  const location = useLocation()

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
              {routes.map(({ path, element }) => (
                <Route
                  key={path}
                  path={path}
                  element={
                    <PageTransition>
                      <Suspense fallback={<div className="page" />}>{element}</Suspense>
                    </PageTransition>
                  }
                />
              ))}
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </SmoothScroll>
    </MotionConfig>
  )
}
