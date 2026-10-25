// App entry — routes · Alia

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import DashboardLayout from './layouts/DashboardLayout'
import PageHeader from './layouts/PageHeader'
import HomePage from './pages/public/HomePage'
import LoginPage from './pages/public/LoginPage'
import RegisterPage from './pages/public/RegisterPage'
import ForgotPasswordPage from './pages/public/ForgotPasswordPage'
import CitizenDashboard from './pages/citizen/CitizenDashboard'
import NewComplaintPage from './pages/citizen/NewComplaintPage'
import ComplaintLocationPage from './pages/citizen/ComplaintLocationPage'
import ComplaintSentPage from './pages/citizen/ComplaintSentPage'
import MyComplaintsPage from './pages/citizen/MyComplaintsPage'
import ComplaintDetailsPage from './pages/citizen/ComplaintDetailsPage'
import NotificationsPage from './pages/citizen/NotificationsPage'
import ProfilePage from './pages/citizen/ProfilePage'
import { AUTH_LINKS, CITIZEN_LINKS, MENUS } from './constants/navigation'
import { COMPLAINT_STEPS } from './constants/complaintSteps'
import { DEMO_CITIZEN } from './data/demoUser'

// Built citizen pages; the rest of the menu shows a placeholder for now
const CITIZEN_PAGES = {
  [CITIZEN_LINKS.dashboard]: <CitizenDashboard />,
  [CITIZEN_LINKS.newComplaint]: <NewComplaintPage />,
  [CITIZEN_LINKS.complaints]: <MyComplaintsPage />,
  [CITIZEN_LINKS.notifications]: <NotificationsPage />,
  [CITIZEN_LINKS.profile]: <ProfilePage />,
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path={AUTH_LINKS.login.to} element={<LoginPage />} />
          <Route path={AUTH_LINKS.register.to} element={<RegisterPage />} />
          <Route path={AUTH_LINKS.forgotPassword.to} element={<ForgotPasswordPage />} />
        </Route>

        <Route path={CITIZEN_LINKS.dashboard} element={<DashboardLayout user={DEMO_CITIZEN} counts={{ notifications: DEMO_CITIZEN.notifications }} />}>
          {MENUS.citizen.map(({ to, label }) => (
            <Route key={to} path={to} element={CITIZEN_PAGES[to] ?? <PageHeader title={label} subtitle="قريبًا" />} />
          ))}
          <Route path={COMPLAINT_STEPS[1].to} element={<ComplaintLocationPage />} />
          <Route path={COMPLAINT_STEPS[2].to} element={<ComplaintSentPage />} />
          <Route path={`${CITIZEN_LINKS.complaints}/:id`} element={<ComplaintDetailsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}