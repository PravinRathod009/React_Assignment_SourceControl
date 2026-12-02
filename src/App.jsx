import { lazy, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import ChatBot from './components/chatbot/ChatBot'


const loadContact = () => import('./pages/Contact')
const Contact = lazy(loadContact)
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
 
  useEffect(() => {
    const run = () => loadContact().catch(() => {})
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(run, { timeout: 4000 })
      return () => cancelIdleCallback(id)
    }
    const t = setTimeout(run, 2500)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    <ChatBot/>
    </>
  )
}
