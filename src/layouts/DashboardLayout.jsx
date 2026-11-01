// T3 — Dashboard layout for all roles · Alia

import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import BottomNav from './BottomNav'
import { AUTH_LINKS } from '../constants/navigation'

export default function DashboardLayout({ user: account, notifications: initialNotifications }) {
  // The photo changes from the profile page; the backend keeps it later
  const [photo, setPhoto] = useState(account.photo)
  const user = { ...account, photo }
  // Kept here so the read state survives page changes; the backend keeps it later
  const [notifications, setNotifications] = useState(initialNotifications)
  // Menu badges, e.g. unread notifications
  const counts = { notifications: notifications.filter((item) => item.unread).length }
  const [drawerOpen, setDrawerOpen] = useState(false)
  const openDrawer = () => setDrawerOpen(true)
  const closeDrawer = () => setDrawerOpen(false)
  const navigate = useNavigate()
  // Back to the login page; the backend ends the session later
  const logout = () => navigate(AUTH_LINKS.login.to)

  return (
    <div className="flex h-dvh bg-page">
      <div className="hidden md:block">
        <Sidebar user={user} counts={counts} onLogout={logout} />
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button type="button" onClick={closeDrawer} className="absolute inset-0 bg-forest-900/40" aria-label="إغلاق" />
          <div className="absolute inset-y-0 start-0">
            <Sidebar user={user} counts={counts} drawer onNavigate={closeDrawer} onLogout={logout} />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar user={user} counts={counts} onMenuClick={openDrawer} />

        <main className="flex flex-1 flex-col gap-3 overflow-y-auto p-4 md:gap-4 md:p-6">
          <Outlet context={{ user, setPhoto, notifications, setNotifications }} />
        </main>

        <BottomNav role={user.role} onMoreClick={openDrawer} />
      </div>
    </div>
  )
}