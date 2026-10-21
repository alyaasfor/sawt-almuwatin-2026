// T1 — Public pages layout · Alia

import { Outlet } from 'react-router-dom'
import PublicHeader from './PublicHeader'
import PublicFooter from './PublicFooter'
import { CONTAINER } from './container'

export default function PublicLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-page">
      <PublicHeader />
      <main className={`${CONTAINER} flex flex-1 flex-col gap-4 py-6`}>
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  )
}