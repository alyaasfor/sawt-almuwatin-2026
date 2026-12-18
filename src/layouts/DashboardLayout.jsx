// T3 — Dashboard layout for all roles

import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import BottomNav from './BottomNav'
import ChatBot from '../components/ChatBot'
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
  // Larger screens can hide the sidebar for a full-width page
  const [sidebarHidden, setSidebarHidden] = useState(false)
  const openDrawer = () => setDrawerOpen(true)
  const closeDrawer = () => setDrawerOpen(false)
  const navigate = useNavigate()
  // Back to the login page; the backend ends the session later
  const logout = () => navigate(AUTH_LINKS.login.to)

  return (
    <div className="flex h-dvh bg-page">
      {/* Slides closed by shrinking to zero width; inert keeps the hidden links out of keyboard reach */}
      <div
        inert={sidebarHidden}
        className={`hidden shrink-0 overflow-hidden transition-[width] duration-300 ease-in-out motion-reduce:transition-none md:block ${sidebarHidden ? 'w-0' : 'w-60 max-lg:w-18'}`}
      >
        <Sidebar user={user} counts={counts} onLogout={logout} />
      </div>
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button type="button" onClick={closeDrawer} className="absolute inset-0 animate-fade bg-forest-900/40 motion-reduce:animate-none" aria-label="إغلاق" />
          <div className="absolute inset-y-0 start-0 animate-drawer motion-reduce:animate-none">
            <Sidebar user={user} counts={counts} drawer onNavigate={closeDrawer} onLogout={logout} />
          </div>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          user={user}
          counts={counts}
          onMenuClick={openDrawer}
          sidebarHidden={sidebarHidden}
          onSidebarToggle={() => setSidebarHidden(!sidebarHidden)}
        />
        <main className="flex flex-1 flex-col gap-3 overflow-y-auto p-4 md:gap-4 md:p-6">
          <Outlet context={{ user, setPhoto, notifications, setNotifications }} />
        </main>
        <BottomNav role={user.role} onMoreClick={openDrawer} />
      </div>
      <ChatBot user={user} />
    </div>
  )
}