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
