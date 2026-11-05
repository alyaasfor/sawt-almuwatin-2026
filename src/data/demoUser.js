// Demo users — replaced by the logged-in user (AuthContext) later

import { DEPARTMENT_NAMES } from './demoDepartments'

const citizen = { firstName: 'محمد', lastName: 'الشمري' }
const officer = { firstName: 'خالد', lastName: 'العتيبي' }
const admin = { firstName: 'سارة', lastName: 'الأحمد' }

export const DEMO_CITIZEN = {
  id: 'CIT-10234',
  ...citizen,
  name: `${citizen.firstName} ${citizen.lastName}`,
  subtitle: 'مواطن',
  role: 'citizen',
  nationalId: '01020304050',
  phone: '0554321987',
  email: 'm.alshamri@mail.com',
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
  phone: '0551234876',
  email: 'k.alotaibi@mail.com',
  joinedAt: '2024-01-21',
  photo: null,
}

export const DEMO_ADMIN = {
  id: 'EMP-10032',
  ...admin,
  name: `أ. ${admin.firstName} ${admin.lastName}`,
  subtitle: 'مدير النظام',
  role: 'admin',
  phone: '0559876123',
  email: 's.alahmad@mail.com',
  joinedAt: '2023-09-03',
  photo: null,
}

// Demo data — every officer and their department, for the admin's assign form
export const DEMO_OFFICERS = [
  { id: DEMO_OFFICER.id, name: DEMO_OFFICER.name, departmentId: DEMO_OFFICER.departmentId },
  { id: 'EMP-20533', name: 'م. فهد القحطاني', departmentId: 'roads' },
  { id: 'EMP-20617', name: 'م. ريم الزهراني', departmentId: 'lighting' },
  { id: 'EMP-20644', name: 'أ. ماجد السبيعي', departmentId: 'cleaning' },
  { id: 'EMP-20702', name: 'م. نورة الدوسري', departmentId: 'water' },
  { id: 'EMP-20735', name: 'أ. سلمان الحربي', departmentId: 'parks' },
  { id: 'EMP-20790', name: 'م. هند العنزي', departmentId: 'building' },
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

// Demo data — every account in the system, for the admin's users page
export const DEMO_USERS = [
  account(DEMO_ADMIN),
  account(DEMO_OFFICER),
  { id: 'EMP-20533', name: 'م. فهد القحطاني', role: 'officer', departmentId: 'roads', phone: '0553218765', email: 'f.alqahtani@mail.com', joinedAt: '2024-02-14', status: 'active' },
  { id: 'EMP-20617', name: 'م. ريم الزهراني', role: 'officer', departmentId: 'lighting', phone: '0557712340', email: 'r.alzahrani@mail.com', joinedAt: '2024-03-02', status: 'active' },
  { id: 'EMP-20644', name: 'أ. ماجد السبيعي', role: 'officer', departmentId: 'cleaning', phone: '0558840215', email: 'm.alsubaie@mail.com', joinedAt: '2024-04-18', status: 'active' },
  { id: 'EMP-20702', name: 'م. نورة الدوسري', role: 'officer', departmentId: 'water', phone: '0551098734', email: 'n.aldosari@mail.com', joinedAt: '2024-06-09', status: 'active' },
  { id: 'EMP-20735', name: 'أ. سلمان الحربي', role: 'officer', departmentId: 'parks', phone: '0556623901', email: 's.alharbi@mail.com', joinedAt: '2024-08-27', status: 'active' },
  { id: 'EMP-20790', name: 'م. هند العنزي', role: 'officer', departmentId: 'building', phone: '0552237865', email: 'h.alanazi@mail.com', joinedAt: '2025-01-11', status: 'active' },
  { id: 'EMP-20841', name: 'م. عبدالله المطيري', role: 'officer', departmentId: 'lighting', phone: '0554419082', email: 'a.almutairi@mail.com', joinedAt: '2026-11-02', status: 'pending' },
  { id: 'EMP-20856', name: 'أ. لمى الشهري', role: 'officer', departmentId: 'cleaning', phone: '0559910476', email: 'l.alshehri@mail.com', joinedAt: '2026-11-04', status: 'pending' },
  account(DEMO_CITIZEN),
  { id: 'CIT-10311', name: 'عبدالرحمن الغامدي', role: 'citizen', departmentId: null, phone: '0550187632', email: 'a.alghamdi@mail.com', joinedAt: '2025-05-20', status: 'active' },
  { id: 'CIT-10408', name: 'منى القرني', role: 'citizen', departmentId: null, phone: '0557765210', email: 'm.alqarni@mail.com', joinedAt: '2025-09-03', status: 'active' },
  { id: 'CIT-10522', name: 'تركي العمري', role: 'citizen', departmentId: null, phone: '0553340918', email: 't.alomari@mail.com', joinedAt: '2026-02-16', status: 'active' },
  { id: 'CIT-10590', name: 'بدر الرشيدي', role: 'citizen', departmentId: null, phone: '0558821047', email: 'b.alrashidi@mail.com', joinedAt: '2025-12-08', status: 'suspended' },
]
