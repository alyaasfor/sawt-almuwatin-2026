// Demo user — replaced by the logged-in user (AuthContext) later
const firstName = 'محمد'
const lastName = 'الشمري'

export const DEMO_CITIZEN = {
  firstName,
  lastName,
  name: `${firstName} ${lastName}`,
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
  firstName: 'خالد',
  lastName: 'العتيبي',
  name: 'م. خالد العتيبي',
  subtitle: 'قسم الطرق والحفريات',
  role: 'officer',
  phone: '0551234876',
  email: 'k.alotaibi@mail.com',
  joinedAt: '2024-01-21',
  photo: null,
}