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

// Where the problem is: the citizen's GPS point, or their own description of the place
const gps = (lat, lng) => ({ method: 'gps', coords: { lat, lng }, placeDescription: '' })
const described = (placeDescription) => ({ method: 'description', coords: null, placeDescription })
// The citizen's reason for reopening a closed complaint
const appeal = (days, reason) => ({ time: inDays(days), reason })

// Demo data — every complaint in the municipality, loaded from the backend later; newest first
// One shape for all roles. departmentId, officerId, assignedAt and dueDate stay null until the admin assigns the complaint
// closedAt is set when the admin closes it; appeals keep every appeal, even after the complaint is closed again
export const DEMO_COMPLAINTS = [
  { id: 'CMP-004860', title: 'أشجار تحجب الإشارة', type: 'parks', ...gps(36.3462, 37.5275), priority: 'medium', status: 'received', createdAt: minutesAgo(10), assignedAt: null, dueDate: null, departmentId: null, officerId: null, citizenId: CITIZEN },
  { id: 'CMP-004858', title: 'عمود إنارة مائل', type: 'lighting', ...described('حي البساتين، خلف المستوصف'), priority: 'high', status: 'received', createdAt: minutesAgo(95), assignedAt: null, dueDate: null, departmentId: null, officerId: null, citizenId: 'CIT-10522' },
  { id: 'CMP-004855', title: 'تسرّب مياه من الشبكة', type: 'water', ...gps(36.3470, 37.5281), priority: 'high', status: 'received', createdAt: inDays(-1), assignedAt: null, dueDate: null, departmentId: null, officerId: null, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004849', title: 'حاوية نفايات ممتلئة', type: 'cleaning', ...described('شارع الجامع، بجانب الجامع الكبير'), priority: 'medium', status: 'review', createdAt: inDays(-2), assignedAt: null, dueDate: null, departmentId: null, officerId: null, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004842', title: 'غطاء تصريف مكسور', type: 'roads', ...gps(36.3478, 37.5287), priority: 'high', status: 'assigned', createdAt: inDays(-2), assignedAt: inDays(-1), dueDate: inDays(5), departmentId: 'roads', officerId: ME, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004830', title: 'هبوط في الأسفلت', type: 'roads', ...described('شارع السوق، مقابل محلات الخضار'), priority: 'medium', status: 'assigned', createdAt: inDays(-3), assignedAt: inDays(-2), dueDate: inDays(4), departmentId: 'roads', officerId: ME, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004817', title: 'حفرة كبيرة أمام المدرسة', type: 'roads', ...gps(36.3486, 37.5293), priority: 'high', status: 'in_progress', createdAt: inDays(-4), assignedAt: inDays(-3), dueDate: inDays(3), departmentId: 'roads', officerId: ME, citizenId: CITIZEN },
  { id: 'CMP-004805', title: 'رصيف مكسور قرب الجامع', type: 'roads', ...described('شارع الجامع، بجانب الجامع الكبير'), priority: 'normal', status: 'in_progress', createdAt: inDays(-5), assignedAt: inDays(-4), dueDate: inDays(2), departmentId: 'roads', officerId: COLLEAGUE, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004798', title: 'حفرة عند الدوار', type: 'roads', ...gps(36.3494, 37.5299), priority: 'high', status: 'in_progress', createdAt: inDays(-9), assignedAt: inDays(-8), dueDate: inDays(-3), departmentId: 'roads', officerId: COLLEAGUE, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004791', title: 'انهيار جزئي في الرصيف', type: 'roads', ...described('شارع المدرسة، أمام مدرسة البنات'), priority: 'high', status: 'in_progress', createdAt: inDays(-10), assignedAt: inDays(-9), dueDate: inDays(-1), departmentId: 'roads', officerId: ME, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004770', title: 'تجمع مياه في الطريق', type: 'roads', ...gps(36.3502, 37.5305), priority: 'medium', status: 'resolved', createdAt: inDays(-11), assignedAt: inDays(-10), dueDate: inDays(-8), departmentId: 'roads', officerId: COLLEAGUE, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004760', title: 'تشققات في الطريق', type: 'roads', ...described('شارع الجامع، بجانب الجامع الكبير'), priority: 'medium', status: 'assigned', createdAt: inDays(-12), assignedAt: inDays(-11), dueDate: inDays(6), departmentId: 'roads', officerId: ME, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004722', title: 'مطب غير نظامي', type: 'roads', ...gps(36.3510, 37.5311), priority: 'medium', status: 'in_progress', createdAt: inDays(-13), assignedAt: inDays(-12), dueDate: inDays(-2), departmentId: 'roads', officerId: ME, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004702', title: 'عمود إنارة معطّل', type: 'lighting', ...described('شارع المدرسة، أمام مدرسة البنات'), priority: 'medium', status: 'assigned', createdAt: inDays(-14), assignedAt: inDays(-13), dueDate: inDays(3), departmentId: 'lighting', officerId: LIGHTING, citizenId: CITIZEN },
  { id: 'CMP-004690', title: 'حفرة بعد أعمال صيانة', type: 'roads', ...gps(36.3518, 37.5317), priority: 'medium', status: 'resolved', createdAt: inDays(-20), assignedAt: inDays(-19), dueDate: inDays(-5), departmentId: 'roads', officerId: ME, citizenId: OTHER_CITIZEN },
  { id: 'CMP-004655', title: 'طمس خطوط المشاة', type: 'roads', ...described('الشارع الرئيسي، قرب الدوار'), priority: 'normal', status: 'closed', createdAt: inDays(-24), assignedAt: inDays(-23), dueDate: inDays(-12), closedAt: inDays(-7), appeals: [], departmentId: 'roads', officerId: ME, citizenId: OTHER_CITIZEN },
  // Returned by the officer, so it waits for the admin again
  { id: 'CMP-004650', title: 'مخلفات بناء على الرصيف', type: 'building', ...gps(36.3526, 37.5323), priority: 'normal', status: 'review', createdAt: inDays(-26), assignedAt: null, dueDate: null, departmentId: null, officerId: null, citizenId: CITIZEN },
  { id: 'CMP-004533', title: 'تراكم نفايات قرب الحديقة', type: 'cleaning', ...described('شارع الحديقة، قرب المدخل الرئيسي للحديقة'), priority: 'medium', status: 'resolved', createdAt: inDays(-30), assignedAt: inDays(-29), dueDate: inDays(-1), departmentId: 'cleaning', officerId: CLEANING, citizenId: CITIZEN },
  // Closed 25 days ago: the appeal window is over
  { id: 'CMP-004410', title: 'تسرّب مياه في الشارع', type: 'water', ...gps(36.3534, 37.5329), priority: 'high', status: 'closed', createdAt: inDays(-35), assignedAt: inDays(-34), dueDate: inDays(-28), closedAt: inDays(-25), appeals: [], departmentId: 'water', officerId: WATER, citizenId: CITIZEN },
  // Rejected by the admin before any assignment
  { id: 'CMP-004302', title: 'طلب تشجير الجزيرة الوسطى', type: 'parks', ...described('الشارع الرئيسي، قرب الدوار'), priority: 'normal', status: 'rejected', createdAt: inDays(-45), assignedAt: null, dueDate: null, departmentId: null, officerId: null, citizenId: CITIZEN },
  // Appealed once before and closed again: one appeal left
  { id: 'CMP-004188', title: 'كتابات على الجدران', type: 'visual', ...gps(36.3542, 37.5335), priority: 'normal', status: 'closed', createdAt: inDays(-58), assignedAt: inDays(-57), dueDate: inDays(-50), closedAt: inDays(-4), appeals: [appeal(-20, 'ما زالت الكتابات ظاهرة على الجدار الخلفي، ولم يُطلَ إلا الجزء الأمامي.')], departmentId: 'cleaning', officerId: CLEANING, citizenId: CITIZEN },
  // Closed 2 days ago, no appeal yet: the citizen can appeal
  { id: 'CMP-004095', title: 'إنارة ضعيفة في الممر', type: 'lighting', ...described('حي البساتين، خلف المستوصف'), priority: 'normal', status: 'closed', createdAt: inDays(-70), assignedAt: inDays(-69), dueDate: inDays(-63), closedAt: inDays(-2), appeals: [], departmentId: 'lighting', officerId: LIGHTING, citizenId: CITIZEN },
  // Both appeals used: no more appeals
  { id: 'CMP-003960', title: 'مطب غير مطابق', type: 'roads', ...gps(36.3550, 37.5341), priority: 'medium', status: 'closed', createdAt: inDays(-82), assignedAt: inDays(-81), dueDate: inDays(-76), closedAt: inDays(-6), appeals: [appeal(-60, 'المطب ما زال أعلى من المسموح ويضرّ السيارات.'), appeal(-30, 'أُعيد بناؤه بنفس الارتفاع تقريبًا، ولم تتغيّر المشكلة.')], departmentId: 'roads', officerId: COLLEAGUE, citizenId: CITIZEN },
  { id: 'CMP-003871', title: 'حاوية نفايات مكسورة', type: 'cleaning', ...described('شارع الحديقة، قرب المدخل الرئيسي للحديقة'), priority: 'normal', status: 'resolved', createdAt: inDays(-96), assignedAt: inDays(-95), dueDate: inDays(-90), departmentId: 'cleaning', officerId: CLEANING, citizenId: CITIZEN },
  { id: 'CMP-003702', title: 'انسداد مصرف مياه الأمطار', type: 'water', ...gps(36.3558, 37.5347), priority: 'high', status: 'resolved', createdAt: inDays(-112), assignedAt: inDays(-111), dueDate: inDays(-105), departmentId: 'water', officerId: WATER, citizenId: CITIZEN },
].map((complaint) => ({ closedAt: null, appeals: [], ...complaint }))

// Who wrote a note or changed a status, as the backend sends it
const person = ({ id, name }) => ({ id, name })
const SYSTEM = { id: null, name: 'النظام' }

// Demo details shared by all complaints
export const DEMO_DETAILS = {
  description: 'توجد حفرة كبيرة أمام البوابة الرئيسية للمدرسة تعيق حركة السيارات وتشكّل خطرًا على الطلاب.',
  images: ['صورة المواطن 1', 'صورة المواطن 2'],
  fixImages: ['بعد الإصلاح — تظهر عند الحل'],
  rejectReason: 'الطلب خارج اختصاص البلدية، وحُوّل إلى الجهة المعنية.',
  citizen: { ...person(DEMO_CITIZEN), phone: DEMO_CITIZEN.phone },
  notes: [
    { id: 2, author: person(DEMO_OFFICER), kind: 'internal', time: inDays(-2), text: 'تم الكشف الميداني، الحفرة بعمق 25 سم تقريبًا وتحتاج ردمًا وسفلتة.' },
    { id: 1, author: person(DEMO_ADMIN), kind: 'admin', time: inDays(-3), text: 'أولوية عالية لقربها من مدرسة.' },
  ],
  // Status changes, newest first; «note» is the optional message to the citizen, sent with the update's notification
  // Internal notes for staff live in «notes» above and never reach the citizen
  history: [
    { status: 'in_progress', actor: person(DEMO_OFFICER), time: inDays(-2), note: 'تم تحويل المشكلة إلى فريق الصيانة وسيتم العمل عليها قريبًا.' },
    { status: 'assigned', actor: person(DEMO_ADMIN), time: inDays(-3) },
    { status: 'review', actor: person(DEMO_ADMIN), time: inDays(-4) },
    { status: 'received', actor: SYSTEM, time: inDays(-4) },
  ],
}