import { DAY } from '../utils/formatDate'

// Due date a number of days from today, so the demo never goes stale
const inDays = (days) => new Date(Date.now() + days * DAY).toISOString()

// Demo data — loaded from the backend later
export const DEMO_ASSIGNED = [
  { id: 'CMP-004791', title: 'انهيار جزئي في الرصيف', street: 'شارع المدرسة', priority: 'high', dueDate: inDays(-1), status: 'in_progress' },
  { id: 'CMP-004817', title: 'حفرة كبيرة أمام المدرسة', street: 'الشارع الرئيسي', priority: 'high', dueDate: inDays(3), status: 'in_progress' },
  { id: 'CMP-004830', title: 'هبوط في الأسفلت', street: 'شارع السوق', priority: 'medium', dueDate: inDays(4), status: 'assigned' },
  { id: 'CMP-004842', title: 'غطاء تصريف مكسور', street: 'الشارع الرئيسي', priority: 'high', dueDate: inDays(5), status: 'assigned' },
  { id: 'CMP-004760', title: 'تشققات في الطريق', street: 'شارع الجامع', priority: 'medium', dueDate: inDays(6), status: 'assigned' },
  { id: 'CMP-004722', title: 'مطب غير نظامي', street: 'شارع المدرسة', priority: 'medium', dueDate: inDays(-2), status: 'in_progress' },
  { id: 'CMP-004690', title: 'حفرة بعد أعمال صيانة', street: 'شارع السوق', priority: 'medium', dueDate: inDays(-5), status: 'resolved' },
  { id: 'CMP-004655', title: 'طمس خطوط المشاة', street: 'الشارع الرئيسي', priority: 'normal', dueDate: inDays(-12), status: 'closed' },
]