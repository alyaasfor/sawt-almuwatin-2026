// T1 — Public pages layout

import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import PublicHeader from './PublicHeader'
import PublicFooter from './PublicFooter'
import ChatBot from '../components/ChatBot'

// Each page sets its own width (PAGE), so a section can span the full screen
export default function PublicLayout() {
  const { pathname, hash } = useLocation()

  // A new page opens at the top; section links (#) scroll on their own
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="flex min-h-dvh flex-col bg-page">
      <PublicHeader />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <PublicFooter />
      <ChatBot />
    </div>
  )
}