import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout'
import PageHeader from './layouts/PageHeader'

const OFFICER = { name: 'م. خالد العتيبي', subtitle: 'قسم الطرق والحفريات', role: 'officer' }
const CITIZEN = { name: 'محمد الشمري', subtitle: 'مواطن', role: 'citizen' }
const ADMIN = { name: 'أ. سارة الحربي', subtitle: 'مدير النظام', role: 'admin' }

function Demo({ title }) {
  return <PageHeader title={title} subtitle="صفحة تجريبية داخل القالب" />
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/admin" element={<DashboardLayout user={ADMIN} counts={{ notifications: 4 }} />}>
          <Route index element={<Demo title="لوحة التحكم" />} />
          <Route path="complaints" element={<Demo title="إدارة الشكاوى" />} />
          <Route path="map" element={<Demo title="خريطة الشكاوى" />} />
          <Route path="reports" element={<Demo title="الإحصائيات والتقارير" />} />
          <Route path="departments" element={<Demo title="الأقسام والمسؤولون" />} />
          <Route path="users" element={<Demo title="المستخدمون والموظفون" />} />
          <Route path="audit-log" element={<Demo title="سجل التغييرات" />} />
          <Route path="notifications" element={<Demo title="الإشعارات" />} />
        </Route>
        <Route path="/citizen" element={<DashboardLayout user={CITIZEN} counts={{ notifications: 4 }} />}>
          <Route index element={<Demo title="لوحة التحكم" />} />
          <Route path="new" element={<Demo title="تقديم شكوى" />} />
          <Route path="complaints" element={<Demo title="شكاواي" />} />
          <Route path="notifications" element={<Demo title="الإشعارات" />} />
          <Route path="profile" element={<Demo title="الملف الشخصي" />} />
        </Route>
        <Route path="/officer" element={<DashboardLayout user={OFFICER} counts={{ notifications: 4 }} />}>
          <Route index element={<Demo title="لوحة التحكم" />} />
          <Route path="complaints" element={<Demo title="الشكاوى المسندة إليّ" />} />
          <Route path="notifications" element={<Demo title="الإشعارات" />} />
          <Route path="profile" element={<Demo title="الملف الشخصي" />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin" />} />
      </Routes>
    </BrowserRouter>
  )
}
