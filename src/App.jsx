// App entry — routes

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import NotFoundPage from './pages/public/NotFoundPage'
import DashboardLayout from './layouts/DashboardLayout'
import PageHeader from './layouts/PageHeader'
import SplashScreen from './components/SplashScreen'
import HomePage from './pages/public/HomePage'
import LoginPage from './pages/public/LoginPage'
import RegisterPage from './pages/public/RegisterPage'
import ForgotPasswordPage from './pages/public/ForgotPasswordPage'
import CitizenDashboard from './pages/citizen/CitizenDashboard'
import NewComplaintPage from './pages/citizen/NewComplaintPage'
import ComplaintLocationPage from './pages/citizen/ComplaintLocationPage'
import ReviewComplaintPage from './pages/citizen/ReviewComplaintPage'
import ComplaintSentPage from './pages/citizen/ComplaintSentPage'
import MyComplaintsPage from './pages/citizen/MyComplaintsPage'
import ComplaintDetailsPage from './pages/citizen/ComplaintDetailsPage'
import NotificationsPage from './pages/shared/NotificationsPage'
import ProfilePage from './pages/shared/ProfilePage'
import OfficerDashboard from './pages/officer/OfficerDashboard'
import AssignedComplaintsPage from './pages/officer/AssignedComplaintsPage'
import ComplaintHandlingPage from './pages/officer/ComplaintHandlingPage'
import UpdateStatusPage from './pages/officer/UpdateStatusPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageComplaintsPage from './pages/admin/ManageComplaintsPage'
import AdminComplaintPage from './pages/admin/AdminComplaintPage'
import ComplaintsMapPage from './pages/admin/ComplaintsMapPage'
import ReportsPage from './pages/admin/ReportsPage'
import DepartmentsPage from './pages/admin/DepartmentsPage'
import AccountsPage from './pages/admin/AccountsPage'
import AccountDetailsPage from './pages/admin/AccountDetailsPage'
import AccountFormPage from './pages/admin/AccountFormPage'
import AuditLogPage from './pages/admin/AuditLogPage'
import { ADMIN_LINKS, AUTH_LINKS, CITIZEN_LINKS, MENUS, OFFICER_LINKS } from './constants/navigation'
import { COMPLAINT_SENT, COMPLAINT_STEPS } from './constants/complaintSteps'
import { DEMO_ADMIN_NOTIFICATIONS, DEMO_NOTIFICATIONS, DEMO_OFFICER_NOTIFICATIONS } from './data/demoNotifications'
import { DEMO_ADMIN, DEMO_CITIZEN, DEMO_OFFICER } from './data/demoUser'

// Built pages per role; the rest of each menu shows a placeholder for now
const CITIZEN_PAGES = {
  [CITIZEN_LINKS.dashboard]: <CitizenDashboard />,
  [CITIZEN_LINKS.newComplaint]: <NewComplaintPage />,
  [CITIZEN_LINKS.complaints]: <MyComplaintsPage />,
  [CITIZEN_LINKS.notifications]: <NotificationsPage />,
  [CITIZEN_LINKS.profile]: <ProfilePage />,
}
const OFFICER_PAGES = {
  [OFFICER_LINKS.dashboard]: <OfficerDashboard />,
  [OFFICER_LINKS.complaints]: <AssignedComplaintsPage />,
  [OFFICER_LINKS.notifications]: <NotificationsPage />,
  [OFFICER_LINKS.profile]: <ProfilePage />,
}
// The three account pages share one component; a key per role keeps their lists apart
const ADMIN_PAGES = {
  [ADMIN_LINKS.dashboard]: <AdminDashboard />,
  [ADMIN_LINKS.complaints]: <ManageComplaintsPage />,
  [ADMIN_LINKS.map]: <ComplaintsMapPage />,
  [ADMIN_LINKS.reports]: <ReportsPage />,
  [ADMIN_LINKS.departments]: <DepartmentsPage />,
  [ADMIN_LINKS.citizens]: <AccountsPage key="citizen" role="citizen" />,
  [ADMIN_LINKS.officers]: <AccountsPage key="officer" role="officer" />,
  [ADMIN_LINKS.admins]: <AccountsPage key="admin" role="admin" />,
  [ADMIN_LINKS.auditLog]: <AuditLogPage />,
  [ADMIN_LINKS.notifications]: <NotificationsPage />,
  [ADMIN_LINKS.profile]: <ProfilePage />,
}

// One route per menu link of the role
const menuRoutes = (role, pages) =>
  MENUS[role].map(({ to, label }) => <Route key={to} path={to} element={pages[to] ?? <PageHeader title={label} subtitle="قريبًا" />} />)

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <SplashScreen />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path={AUTH_LINKS.login.to} element={<LoginPage />} />
        <Route path={AUTH_LINKS.register.to} element={<RegisterPage />} />
        <Route path={AUTH_LINKS.forgotPassword.to} element={<ForgotPasswordPage />} />

        <Route path={CITIZEN_LINKS.dashboard} element={<DashboardLayout user={DEMO_CITIZEN} notifications={DEMO_NOTIFICATIONS} />}>
          {menuRoutes('citizen', CITIZEN_PAGES)}
          <Route path={COMPLAINT_STEPS[1].to} element={<ComplaintLocationPage />} />
          <Route path={COMPLAINT_STEPS[2].to} element={<ReviewComplaintPage />} />
          <Route path={COMPLAINT_SENT} element={<ComplaintSentPage />} />
          <Route path={`${CITIZEN_LINKS.complaints}/:id`} element={<ComplaintDetailsPage />} />
        </Route>

        <Route path={OFFICER_LINKS.dashboard} element={<DashboardLayout user={DEMO_OFFICER} notifications={DEMO_OFFICER_NOTIFICATIONS} />}>
          {menuRoutes('officer', OFFICER_PAGES)}
          <Route path={`${OFFICER_LINKS.complaints}/:id`} element={<ComplaintHandlingPage />} />
          <Route path={`${OFFICER_LINKS.complaints}/:id/update`} element={<UpdateStatusPage />} />
        </Route>

        <Route path={ADMIN_LINKS.dashboard} element={<DashboardLayout user={DEMO_ADMIN} notifications={DEMO_ADMIN_NOTIFICATIONS} />}>
          {menuRoutes('admin', ADMIN_PAGES)}
          <Route path={`${ADMIN_LINKS.complaints}/:id`} element={<AdminComplaintPage />} />
          <Route path={`${ADMIN_LINKS.officers}/new`} element={<AccountFormPage key="officer" role="officer" />} />
          <Route path={`${ADMIN_LINKS.admins}/new`} element={<AccountFormPage key="admin" role="admin" />} />
          <Route path={`${ADMIN_LINKS.officers}/:id/edit`} element={<AccountFormPage key="officer" role="officer" />} />
          <Route path={`${ADMIN_LINKS.admins}/:id/edit`} element={<AccountFormPage key="admin" role="admin" />} />
          <Route path={`${ADMIN_LINKS.citizens}/:id`} element={<AccountDetailsPage key="citizen" role="citizen" />} />
          <Route path={`${ADMIN_LINKS.officers}/:id`} element={<AccountDetailsPage key="officer" role="officer" />} />
          <Route path={`${ADMIN_LINKS.admins}/:id`} element={<AccountDetailsPage key="admin" role="admin" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}