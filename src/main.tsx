import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
  ScrollRestoration,
} from 'react-router-dom'
import './index.css'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Apps } from './pages/Apps'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { WifeLoveNotesPrivacy } from './pages/WifeLoveNotesPrivacy'
import { WifeLoveNotesSupport } from './pages/WifeLoveNotesSupport'
import { SlipstreamPrivacy } from './pages/SlipstreamPrivacy'
import { SlipstreamSupport } from './pages/SlipstreamSupport'
import { CoParentTabPrivacy } from './pages/CoParentTabPrivacy'
import { CoParentTabSupport } from './pages/CoParentTabSupport'
import { CoParentTabPrivacyEs } from './pages/CoParentTabPrivacyEs'
import { CoParentTabSupportEs } from './pages/CoParentTabSupportEs'
import { NotFound } from './pages/NotFound'

function Root() {
  return (
    <>
      <ScrollRestoration />
      <Layout />
    </>
  )
}

const router = createBrowserRouter([
  {
    element: <Root />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/apps', element: <Apps /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
      { path: '/wifelovenotes/privacy', element: <WifeLoveNotesPrivacy /> },
      { path: '/wifelovenotes/support', element: <WifeLoveNotesSupport /> },
      { path: '/slipstreamgp/privacy', element: <SlipstreamPrivacy /> },
      { path: '/slipstreamgp/support', element: <SlipstreamSupport /> },
      { path: '/coparenttab/privacy', element: <CoParentTabPrivacy /> },
      { path: '/coparenttab/support', element: <CoParentTabSupport /> },
      { path: '/coparenttab/es/privacy', element: <CoParentTabPrivacyEs /> },
      { path: '/coparenttab/es/support', element: <CoParentTabSupportEs /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
