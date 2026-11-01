import { DAY } from '../utils/formatDate'
import { DEMO_OFFICER } from './demoUser'

// Due date a number of days from today, so the demo never goes stale
const inDays = (days) => new Date(Date.now() + days * DAY).toISOString()

const ME = DEMO_OFFICER.id
const COLLEAGUE = 'EMP-20533'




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