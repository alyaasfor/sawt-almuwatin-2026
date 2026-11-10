// Demo users — replaced by the logged-in user (AuthContext) later

import { DEPARTMENT_NAMES } from './demoDepartments'

const citizen = { firstName: 'محمد', lastName: 'الحلبي' }
const officer = { firstName: 'خالد', lastName: 'الإدلبي' }
const admin = { firstName: 'سارة', lastName: 'الأحمد' }

export const DEMO_CITIZEN = {
  id: 'CIT-10234',
  ...citizen,
  name: `${citizen.firstName} ${citizen.lastName}`,
  subtitle: 'مواطن',
  role: 'citizen',
  nationalId: '01020304050',
  phone: '0934321987',
  email: 'm.alhalabi@mail.com',
  joinedAt: '2025-03-12',
  photo: null,
}

export const DEMO_OFFICER = {
  id: 'EMP-20481',
  ...officer,
  name: `م. ${officer.firstName} ${officer.lastName}`,
  subtitle: DEPARTMENT_NAMES.roads,
  role: 'officer',
  departmentId: 'roads',
  phone: '0931234876',
  email: 'k.aledlibi@mail.com',
  joinedAt: '2024-01-21',
  photo: null,
}

export const DEMO_ADMIN = {
  id: 'EMP-10032',
  ...admin,
  name: `أ. ${admin.firstName} ${admin.lastName}`,
  subtitle: 'مدير النظام',
  role: 'admin',
  phone: '0939876123',
  email: 's.alahmad@mail.com',
  joinedAt: '2023-09-03',
  photo: null,
}

// Demo data — every officer and their department, for the admin's assign form
export const DEMO_OFFICERS = [
  { id: DEMO_OFFICER.id, name: DEMO_OFFICER.name, departmentId: DEMO_OFFICER.departmentId },
  { id: 'EMP-20533', name: 'م. فادي الخطيب', departmentId: 'roads' },
  { id: 'EMP-20617', name: 'م. ريم النجار', departmentId: 'lighting' },
  { id: 'EMP-20644', name: 'أ. ماجد البيطار', departmentId: 'cleaning' },
  { id: 'EMP-20702', name: 'م. نور الحموي', departmentId: 'water' },
  { id: 'EMP-20735', name: 'أ. سامر العطار', departmentId: 'parks' },
  { id: 'EMP-20790', name: 'م. هند الخياط', departmentId: 'building' },
]

// Keeps only what the users table needs
const account = ({ id, name, role, departmentId = null, phone, email, joinedAt }, status = 'active') => ({
  id,
  name,
  role,
  departmentId,
  phone,
  email,
  joinedAt,
  status,
})

// Demo data — every account in the system, for the admin's account pages
export const DEMO_USERS = [
  account(DEMO_ADMIN),
  { id: 'EMP-10047', name: 'أ. يوسف الرفاعي', role: 'admin', departmentId: null, phone: '0935546721', email: 'y.alrifai@mail.com', joinedAt: '2024-05-15', status: 'active' },
  account(DEMO_OFFICER),
  { id: 'EMP-20533', name: 'م. فادي الخطيب', role: 'officer', departmentId: 'roads', phone: '0933218765', email: 'f.alkhatib@mail.com', joinedAt: '2024-02-14', status: 'active' },
  { id: 'EMP-20617', name: 'م. ريم النجار', role: 'officer', departmentId: 'lighting', phone: '0937712340', email: 'r.alnajjar@mail.com', joinedAt: '2024-03-02', status: 'active' },
  { id: 'EMP-20644', name: 'أ. ماجد البيطار', role: 'officer', departmentId: 'cleaning', phone: '0938840215', email: 'm.albitar@mail.com', joinedAt: '2024-04-18', status: 'active' },
  { id: 'EMP-20702', name: 'م. نور الحموي', role: 'officer', departmentId: 'water', phone: '0931098734', email: 'n.alhamwi@mail.com', joinedAt: '2024-06-09', status: 'active' },
  { id: 'EMP-20735', name: 'أ. سامر العطار', role: 'officer', departmentId: 'parks', phone: '0936623901', email: 's.alattar@mail.com', joinedAt: '2024-08-27', status: 'active' },
  { id: 'EMP-20790', name: 'م. هند الخياط', role: 'officer', departmentId: 'building', phone: '0932237865', email: 'h.alkhayyat@mail.com', joinedAt: '2025-01-11', status: 'active' },
  { id: 'EMP-20841', name: 'م. عبدالله السقا', role: 'officer', departmentId: 'lighting', phone: '0934419082', email: 'a.alsakka@mail.com', joinedAt: '2026-11-02', status: 'active' },
  { id: 'EMP-20856', name: 'أ. لمى القباني', role: 'officer', departmentId: 'cleaning', phone: '0939910476', email: 'l.alqabbani@mail.com', joinedAt: '2026-11-04', status: 'active' },
  account(DEMO_CITIZEN),
  { id: 'CIT-10311', name: 'عبدالرحمن الدباغ', role: 'citizen', departmentId: null, phone: '0930187632', email: 'a.aldabbagh@mail.com', joinedAt: '2025-05-20', status: 'active' },
  { id: 'CIT-10408', name: 'منى الشامي', role: 'citizen', departmentId: null, phone: '0937765210', email: 'm.alshami@mail.com', joinedAt: '2025-09-03', status: 'active' },
  { id: 'CIT-10522', name: 'طارق العلي', role: 'citizen', departmentId: null, phone: '0933340918', email: 't.alali@mail.com', joinedAt: '2026-02-16', status: 'active' },
  { id: 'CIT-10590', name: 'باسل الحسن', role: 'citizen', departmentId: null, phone: '0938821047', email: 'b.alhasan@mail.com', joinedAt: '2025-12-08', status: 'suspended' },
]