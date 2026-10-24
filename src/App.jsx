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
import { MENUS } from './constants/navigation'
import { COMPLAINT_STEPS } from './constants/complaintSteps'

// Demo user — replaced by the logged-in user (AuthContext) later
const CITIZEN = { name: 'محمد الشمري', subtitle: 'مواطن', role: 'citizen', notifications: 4 }

// Built citizen pages; the rest of the menu shows a placeholder for now
const CITIZEN_PAGES = {
  '/citizen': <CitizenDashboard />,
  '/citizen/new': <NewComplaintPage />,
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Route>

        <Route path="/citizen" element={<DashboardLayout user={CITIZEN} counts={{ notifications: CITIZEN.notifications }} />}>
          {MENUS.citizen.map(({ to, label }) => (
            <Route key={to} path={to} element={CITIZEN_PAGES[to] ?? <PageHeader title={label} subtitle="قريبًا" />} />
          ))}
          <Route path={COMPLAINT_STEPS[1].to} element={<ComplaintLocationPage />} />
          <Route path={COMPLAINT_STEPS[2].to} element={<ComplaintSentPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}