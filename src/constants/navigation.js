// T3 — Sidebar menus per role

import {
  Bell,
  BriefcaseBusiness,
  Building2,
  ChartColumn,
  CircleUserRound,
  History,
  LayoutGrid,
  List,
  MapPin,
  Plus,
  ShieldCheck,
  Users,
} from 'lucide-react'

export const PORTAL_NAMES = {
  citizen: 'بوابة المواطن',
  officer: 'بوابة المسؤول المختص',
  admin: 'بوابة مدير النظام',
}

// Citizen page links
export const CITIZEN_LINKS = {
  dashboard: '/citizen',
  newComplaint: '/citizen/new',
  complaints: '/citizen/complaints',
  notifications: '/citizen/notifications',
  profile: '/citizen/profile',
}

// Officer page links
export const OFFICER_LINKS = {
  dashboard: '/officer',
  complaints: '/officer/complaints',
  notifications: '/officer/notifications',
  profile: '/officer/profile',
}

// Admin page links
export const ADMIN_LINKS = {
  dashboard: '/admin',
  complaints: '/admin/complaints',
  map: '/admin/map',
  reports: '/admin/reports',
  departments: '/admin/departments',
  citizens: '/admin/citizens',
  officers: '/admin/officers',
  admins: '/admin/admins',
  auditLog: '/admin/audit-log',
  notifications: '/admin/notifications',
  profile: '/admin/profile',
}

// Links per role, for the shared pages
export const ROLE_LINKS = {
  citizen: CITIZEN_LINKS,
  officer: OFFICER_LINKS,
  admin: ADMIN_LINKS,
}

// Sidebar items; «short» is the phone bottom-bar name when the first word is not clear
export const MENUS = {
  citizen: [
    { to: CITIZEN_LINKS.dashboard, label: 'لوحة التحكم', icon: LayoutGrid, end: true },
    { to: CITIZEN_LINKS.newComplaint, label: 'تقديم شكوى', icon: Plus },
    { to: CITIZEN_LINKS.complaints, label: 'شكاواي', icon: List },
    { to: CITIZEN_LINKS.notifications, label: 'الإشعارات', icon: Bell, countKey: 'notifications' },
    { to: CITIZEN_LINKS.profile, label: 'الملف الشخصي', icon: CircleUserRound },
  ],
  officer: [
    { to: OFFICER_LINKS.dashboard, label: 'لوحة التحكم', icon: LayoutGrid, end: true },
    { to: OFFICER_LINKS.complaints, label: 'الشكاوى المسندة إليّ', icon: List },
    { to: OFFICER_LINKS.notifications, label: 'الإشعارات', icon: Bell, countKey: 'notifications' },
    { to: OFFICER_LINKS.profile, label: 'الملف الشخصي', icon: CircleUserRound },
  ],
  admin: [
    { to: ADMIN_LINKS.dashboard, label: 'لوحة التحكم', icon: LayoutGrid, end: true },
    { to: ADMIN_LINKS.complaints, label: 'إدارة الشكاوى', short: 'الشكاوى', icon: List },
    { to: ADMIN_LINKS.map, label: 'خريطة الشكاوى', icon: MapPin },
    { to: ADMIN_LINKS.reports, label: 'الإحصائيات والتقارير', icon: ChartColumn },
    { to: ADMIN_LINKS.departments, label: 'الأقسام والمسؤولون', icon: Building2 },
    { to: ADMIN_LINKS.citizens, label: 'المواطنون', icon: Users },
    { to: ADMIN_LINKS.officers, label: 'الموظفون', icon: BriefcaseBusiness },
    { to: ADMIN_LINKS.admins, label: 'المديرون', icon: ShieldCheck },
    { to: ADMIN_LINKS.auditLog, label: 'سجل التغييرات', icon: History },
    { to: ADMIN_LINKS.notifications, label: 'الإشعارات', icon: Bell, countKey: 'notifications' },
    { to: ADMIN_LINKS.profile, label: 'الملف الشخصي', icon: CircleUserRound },
  ],
}

// Public pages: top links and footer links
export const PUBLIC_LINKS = [
  { to: '/', label: 'الرئيسية' },
  { to: CITIZEN_LINKS.newComplaint, label: 'تقديم شكوى' },
  { to: '/#track', label: 'متابعة شكوى' },
  { to: '/#steps', label: 'خطوات الاستخدام' },
  { to: '/#contact', label: 'تواصل معنا' },
]

// Quick links in the public footer
export const FOOTER_LINKS = [
  { to: '/#track', label: 'متابعة شكوى' },
  { to: '/#faq', label: 'الأسئلة الشائعة' },
  { to: '/#contact', label: 'تواصل معنا' },
]

// Links between the auth pages
export const AUTH_LINKS = {
  login: { to: '/login', label: 'تسجيل الدخول' },
  register: { to: '/register', label: 'إنشاء حساب' },
  forgotPassword: { to: '/forgot-password', label: 'نسيت كلمة المرور؟' },
}