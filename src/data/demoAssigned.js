import { DAY } from '../utils/formatDate'
import { DEMO_OFFICER } from './demoUser'

// Due date a number of days from today, so the demo never goes stale
const inDays = (days) => new Date(Date.now() + days * DAY).toISOString()

const ME = DEMO_OFFICER.id
const COLLEAGUE = 'EMP-20533'

// Demo data — department complaints, loaded from the backend later
export const DEMO_ASSIGNED = [
  { id: 'CMP-004791', title: 'انهيار جزئي في الرصيف', street: 'شارع المدرسة', priority: 'high', dueDate: inDays(-1), status: 'in_progress', officerId: ME },
  { id: 'CMP-004817', title: 'حفرة كبيرة أمام المدرسة', street: 'الشارع الرئيسي', priority: 'high', dueDate: inDays(3), status: 'in_progress', officerId: ME },
  { id: 'CMP-004830', title: 'هبوط في الأسفلت', street: 'شارع السوق', priority: 'medium', dueDate: inDays(4), status: 'assigned', officerId: ME },
  { id: 'CMP-004842', title: 'غطاء تصريف مكسور', street: 'الشارع الرئيسي', priority: 'high', dueDate: inDays(5), status: 'assigned', officerId: ME },
  { id: 'CMP-004760', title: 'تشققات في الطريق', street: 'شارع الجامع', priority: 'medium', dueDate: inDays(6), status: 'assigned', officerId: ME },
  { id: 'CMP-004722', title: 'مطب غير نظامي', street: 'شارع المدرسة', priority: 'medium', dueDate: inDays(-2), status: 'in_progress', officerId: ME },
  { id: 'CMP-004690', title: 'حفرة بعد أعمال صيانة', street: 'شارع السوق', priority: 'medium', dueDate: inDays(-5), status: 'resolved', officerId: ME },
  { id: 'CMP-004655', title: 'طمس خطوط المشاة', street: 'الشارع الرئيسي', priority: 'normal', dueDate: inDays(-12), status: 'closed', officerId: ME },
  { id: 'CMP-004805', title: 'رصيف مكسور قرب الجامع', street: 'شارع الجامع', priority: 'normal', dueDate: inDays(2), status: 'in_progress', officerId: COLLEAGUE },
  { id: 'CMP-004798', title: 'حفرة عند الدوار', street: 'الشارع الرئيسي', priority: 'high', dueDate: inDays(-3), status: 'in_progress', officerId: COLLEAGUE },
  { id: 'CMP-004770', title: 'تجمع مياه في الطريق', street: 'شارع السوق', priority: 'medium', dueDate: inDays(-8), status: 'resolved', officerId: COLLEAGUE },
]


// Demo details shared by all assigned complaints
export const DEMO_ASSIGNED_DETAILS = {
  type: 'roads',
  assignedAt: inDays(-2),
  citizen: { name: 'محمد الشمري', phone: '0554321987' },
  description: 'توجد حفرة كبيرة أمام البوابة الرئيسية للمدرسة تعيق حركة السيارات وتشكّل خطرًا على الطلاب.',
  landmark: 'بجوار بوابة المدرسة',
  images: ['صورة المواطن 1', 'صورة المواطن 2'],
  notes: [
    { id: 2, author: 'م. خالد العتيبي', kind: 'internal', time: inDays(-1), text: 'تم الكشف الميداني، الحفرة بعمق 25 سم تقريبًا وتحتاج ردمًا وسفلتة.' },
       { id: 1, author: 'أ. سارة — الإدارة', kind: 'admin', time: inDays(-2), text: 'أولوية عالية لقربها من مدرسة.' },
  ],
  // Status changes, newest first
  history: [
    { status: 'in_progress', actor: 'م. خالد العتيبي', time: inDays(-1), note: 'تم الكشف الميداني.' },
    { status: 'assigned', actor: 'أ. سارة — الإدارة', time: inDays(-2) },
    { status: 'review', actor: 'أ. سارة — الإدارة', time: inDays(-3) },
    { status: 'received', actor: 'النظام', time: inDays(-3) },
  ],
}