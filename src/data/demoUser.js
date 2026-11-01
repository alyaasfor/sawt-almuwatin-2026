// Demo users — replaced by the logged-in user (AuthContext) later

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
  subtitle: 'قسم الطرق والحفريات',
  role: 'officer',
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