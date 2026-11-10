import { inDays, minutesAgo } from './demoDates'
import { DEMO_ADMIN, DEMO_CITIZEN, DEMO_OFFICER } from './demoUser'

const CITIZEN = DEMO_CITIZEN.id
// Real citizens from the account list, so their details show their complaints
const OTHER_CITIZEN = 'CIT-10311'

// Officers by account number; ME and COLLEAGUE share the roads department
const ME = DEMO_OFFICER.id
const COLLEAGUE = 'EMP-20533'
const LIGHTING = 'EMP-20617'
const CLEANING = 'EMP-20644'
const WATER = 'EMP-20702'

// Demo data — every complaint in the municipality, loaded from the backend later; newest first
// One shape for all roles. departmentId, officerId, assignedAt and dueDate stay null until the admin assigns the complaint
export const DEMO_COMPLAINTS = [
  { id: 'CMP-004860', title: 'أشجار تحجب الإشارة', type: 'parks', street: 'شارع الحديقة', priority: 'medium', status: 'received', createdAt: minutesAgo(10), assignedAt: null, dueDate: null, departmentId: null, officerId: null, citizenId: CITIZEN },
  { id: 'CMP-004858', title: 'عمود إنارة مائل', type: 'lighting', street: 'حي البساتين', priority: 'high', status: 'received', createdAt: minutesAgo(95), assignedAt: null, dueDate: null, departmentId: null, officerId: null, citizenId: 'CIT-10522' },
  { id: 'CMP-004855', title: 'تسرّب مياه من الشبكة', type: 'water', street: 'شارع السوق', priority: 'high', status: 'received', createdAt: inDays(-1), assignedAt: null, dueDate: null, departmentId: null, officerId: null, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004849', title: 'حاوية نفايات ممتلئة', type: 'cleaning', street: 'شارع الجامع', priority: 'medium', status: 'review', createdAt: inDays(-2), assignedAt: null, dueDate: null, departmentId: null, officerId: null, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004842', title: 'غطاء تصريف مكسور', type: 'roads', street: 'الشارع الرئيسي', priority: 'high', status: 'assigned', createdAt: inDays(-2), assignedAt: inDays(-1), dueDate: inDays(5), departmentId: 'roads', officerId: ME, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004830', title: 'هبوط في الأسفلت', type: 'roads', street: 'شارع السوق', priority: 'medium', status: 'assigned', createdAt: inDays(-3), assignedAt: inDays(-2), dueDate: inDays(4), departmentId: 'roads', officerId: ME, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004817', title: 'حفرة كبيرة أمام المدرسة', type: 'roads', street: 'الشارع الرئيسي', priority: 'high', status: 'in_progress', createdAt: inDays(-4), assignedAt: inDays(-3), dueDate: inDays(3), departmentId: 'roads', officerId: ME, citizenId: CITIZEN },
  { id: 'CMP-004805', title: 'رصيف مكسور قرب الجامع', type: 'roads', street: 'شارع الجامع', priority: 'normal', status: 'in_progress', createdAt: inDays(-5), assignedAt: inDays(-4), dueDate: inDays(2), departmentId: 'roads', officerId: COLLEAGUE, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004798', title: 'حفرة عند الدوار', type: 'roads', street: 'الشارع الرئيسي', priority: 'high', status: 'in_progress', createdAt: inDays(-9), assignedAt: inDays(-8), dueDate: inDays(-3), departmentId: 'roads', officerId: COLLEAGUE, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004791', title: 'انهيار جزئي في الرصيف', type: 'roads', street: 'شارع المدرسة', priority: 'high', status: 'in_progress', createdAt: inDays(-10), assignedAt: inDays(-9), dueDate: inDays(-1), departmentId: 'roads', officerId: ME, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004770', title: 'تجمع مياه في الطريق', type: 'roads', street: 'شارع السوق', priority: 'medium', status: 'resolved', createdAt: inDays(-11), assignedAt: inDays(-10), dueDate: inDays(-8), departmentId: 'roads', officerId: COLLEAGUE, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004760', title: 'تشققات في الطريق', type: 'roads', street: 'شارع الجامع', priority: 'medium', status: 'assigned', createdAt: inDays(-12), assignedAt: inDays(-11), dueDate: inDays(6), departmentId: 'roads', officerId: ME, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004722', title: 'مطب غير نظامي', type: 'roads', street: 'شارع المدرسة', priority: 'medium', status: 'in_progress', createdAt: inDays(-13), assignedAt: inDays(-12), dueDate: inDays(-2), departmentId: 'roads', officerId: ME, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004702', title: 'عمود إنارة معطّل', type: 'lighting', street: 'شارع المدرسة', priority: 'medium', status: 'assigned', createdAt: inDays(-14), assignedAt: inDays(-13), dueDate: inDays(3), departmentId: 'lighting', officerId: LIGHTING, citizenId: CITIZEN },
  { id: 'CMP-004690', title: 'حفرة بعد أعمال صيانة', type: 'roads', street: 'شارع السوق', priority: 'medium', status: 'resolved', createdAt: inDays(-20), assignedAt: inDays(-19), dueDate: inDays(-5), departmentId: 'roads', officerId: ME, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004655', title: 'طمس خطوط المشاة', type: 'roads', street: 'الشارع الرئيسي', priority: 'normal', status: 'closed', createdAt: inDays(-24), assignedAt: inDays(-23), dueDate: inDays(-12), departmentId: 'roads', officerId: ME, citizenId: OTHER_CITIZEN },
  // Returned by the officer, so it waits for the admin again
  { id: 'CMP-004650', title: 'مخلفات بناء على الرصيف', type: 'building', street: 'شارع المدرسة', priority: 'normal', status: 'review', createdAt: inDays(-26), assignedAt: null, dueDate: null, departmentId: null, officerId: null, citizenId: CITIZEN },
  { id: 'CMP-004533', title: 'تراكم نفايات قرب الحديقة', type: 'cleaning', street: 'شارع الحديقة', priority: 'medium', status: 'resolved', createdAt: inDays(-30), assignedAt: inDays(-29), dueDate: inDays(-1), departmentId: 'cleaning', officerId: CLEANING, citizenId: CITIZEN },
  { id: 'CMP-004410', title: 'تسرّب مياه في الشارع', type: 'water', street: 'شارع السوق', priority: 'high', status: 'closed', createdAt: inDays(-35), assignedAt: inDays(-34), dueDate: inDays(-28), departmentId: 'water', officerId: WATER, citizenId: CITIZEN },
  // Rejected by the admin before any assignment
  { id: 'CMP-004302', title: 'طلب تشجير الجزيرة الوسطى', type: 'parks', street: 'الشارع الرئيسي', priority: 'normal', status: 'rejected', createdAt: inDays(-45), assignedAt: null, dueDate: null, departmentId: null, officerId: null, citizenId: CITIZEN },
  { id: 'CMP-004188', title: 'كتابات على الجدران', type: 'visual', street: 'شارع الجامع', priority: 'normal', status: 'resolved', createdAt: inDays(-58), assignedAt: inDays(-57), dueDate: inDays(-50), departmentId: 'cleaning', officerId: CLEANING, citizenId: CITIZEN },
  { id: 'CMP-004095', title: 'إنارة ضعيفة في الممر', type: 'lighting', street: 'حي البساتين', priority: 'normal', status: 'resolved', createdAt: inDays(-70), assignedAt: inDays(-69), dueDate: inDays(-63), departmentId: 'lighting', officerId: LIGHTING, citizenId: CITIZEN },
  { id: 'CMP-003960', title: 'مطب غير مطابق', type: 'roads', street: 'شارع المدرسة', priority: 'medium', status: 'resolved', createdAt: inDays(-82), assignedAt: inDays(-81), dueDate: inDays(-76), departmentId: 'roads', officerId: COLLEAGUE, citizenId: CITIZEN },
  { id: 'CMP-003871', title: 'حاوية نفايات مكسورة', type: 'cleaning', street: 'شارع الحديقة', priority: 'normal', status: 'resolved', createdAt: inDays(-96), assignedAt: inDays(-95), dueDate: inDays(-90), departmentId: 'cleaning', officerId: CLEANING, citizenId: CITIZEN },
  { id: 'CMP-003702', title: 'انسداد مصرف مياه الأمطار', type: 'water', street: 'شارع السوق', priority: 'high', status: 'resolved', createdAt: inDays(-112), assignedAt: inDays(-111), dueDate: inDays(-105), departmentId: 'water', officerId: WATER, citizenId: CITIZEN },
]

// Who wrote a note or changed a status, as the backend sends it
const person = ({ id, name }) => ({ id, name })
const SYSTEM = { id: null, name: 'النظام' }

// Demo details shared by all complaints
export const DEMO_DETAILS = {
  description: 'توجد حفرة كبيرة أمام البوابة الرئيسية للمدرسة تعيق حركة السيارات وتشكّل خطرًا على الطلاب.',
  landmark: 'بجوار بوابة المدرسة',
  images: ['صورة المواطن 1', 'صورة المواطن 2'],
  fixImages: ['بعد الإصلاح — تظهر عند الحل'],
  rejectReason: 'الطلب خارج اختصاص البلدية، وحُوّل إلى الجهة المعنية.',
  citizen: { ...person(DEMO_CITIZEN), phone: DEMO_CITIZEN.phone },
  notes: [
    { id: 2, author: person(DEMO_OFFICER), kind: 'internal', time: inDays(-2), text: 'تم الكشف الميداني، الحفرة بعمق 25 سم تقريبًا وتحتاج ردمًا وسفلتة.' },
    { id: 1, author: person(DEMO_ADMIN), kind: 'admin', time: inDays(-3), text: 'أولوية عالية لقربها من مدرسة.' },
  ],
  // Status changes, newest first
  history: [
    { status: 'in_progress', actor: person(DEMO_OFFICER), time: inDays(-2), note: 'تم الكشف الميداني.' },
    { status: 'assigned', actor: person(DEMO_ADMIN), time: inDays(-3) },
    { status: 'review', actor: person(DEMO_ADMIN), time: inDays(-4) },
    { status: 'received', actor: SYSTEM, time: inDays(-4) },
  ],
}