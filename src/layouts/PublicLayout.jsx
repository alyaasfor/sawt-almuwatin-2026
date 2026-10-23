// T1 — Public pages layout · Alia

import { Outlet } from 'react-router-dom'
import PublicHeader from './PublicHeader'
import PublicFooter from './PublicFooter'

// Each page sets its own width (PAGE), so a section can span the full screen
export default function PublicLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-page">
      <PublicHeader />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  )
}