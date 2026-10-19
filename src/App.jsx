// App entry — routes (demo pages for now) · Alia

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import PageHeader from './layouts/PageHeader'
import { MENUS } from './constants/navigation'

// Demo users — replaced by real login data later
const DEMO_USERS = [
  { name: 'أ. سارة الحربي', subtitle: 'مدير النظام', role: 'admin', notifications: 0 },
  { name: 'محمد الشمري', subtitle: 'مواطن', role: 'citizen', notifications: 4 },
  { name: 'م. خالد العتيبي', subtitle: 'قسم الطرق والحفريات', role: 'officer', notifications: 9 },
]

// Placeholder page — replaced by real pages later
function Demo({ title }) {
  return <PageHeader title={title} subtitle="صفحة تجريبية داخل القالب" />
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        {DEMO_USERS.map((user) => (
          <Route
            key={user.role}
            path={`/${user.role}`}
            element={<DashboardLayout user={user} counts={{ notifications: user.notifications }} />}
          >
            {MENUS[user.role].map(({ to, label }) => (
              <Route key={to} path={to} element={<Demo title={label} />} />
            ))}
          </Route>
        ))}
        <Route path="*" element={<Navigate to="/admin" />} />
      </Routes>
    </BrowserRouter>
  )
}
