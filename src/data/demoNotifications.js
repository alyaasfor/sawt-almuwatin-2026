import { inDays, minutesAgo } from './demoDates'

// Demo data — loaded from the backend later; newest first
// type: status_changed (with the new status) for the citizen; its text carries the officer's message when there is one; assigned, reminder, late for the officer;
// new, returned, late, awaiting_close for the admin
export const DEMO_NOTIFICATIONS = [
  { id: 1, type: 'status_changed', status: 'received', complaintId: 'CMP-004860', title: 'تم استلام شكواك', text: 'CMP-004860 — أشجار تحجب الإشارة', createdAt: minutesAgo(10), unread: true },
  { id: 2, type: 'status_changed', status: 'assigned', complaintId: 'CMP-004702', title: 'حُوّلت شكواك إلى المختص', text: 'CMP-004702 — قسم الإنارة', createdAt: inDays(-1), unread: true },
  { id: 3, type: 'status_changed', status: 'in_progress', complaintId: 'CMP-004817', title: 'بدأت معالجة شكواك', text: 'CMP-004817 — تم تحويل المشكلة إلى فريق الصيانة وسيتم العمل عليها قريبًا.', createdAt: inDays(-2), unread: true },
  { id: 4, type: 'status_changed', status: 'resolved', complaintId: 'CMP-004533', title: 'تم حل شكواك', text: 'CMP-004533 — شكرًا لتعاونك', createdAt: inDays(-3) },
  { id: 5, type: 'status_changed', status: 'closed', complaintId: 'CMP-004410', title: 'تم إغلاق شكواك', text: 'CMP-004410 — شكرًا لتعاونك', createdAt: inDays(-25) },
  { id: 6, type: 'status_changed', status: 'rejected', complaintId: 'CMP-004302', title: 'رُفضت شكواك', text: 'CMP-004302 — السبب: خارج اختصاص البلدية', createdAt: inDays(-43) },
]

export const DEMO_OFFICER_NOTIFICATIONS = [
  { id: 1, type: 'assigned', complaintId: 'CMP-004842', title: 'شكوى جديدة مسندة إليك', text: 'CMP-004842 — أولوية عالية', createdAt: minutesAgo(20), unread: true },
  { id: 2, type: 'reminder', complaintId: 'CMP-004817', title: 'مطلوب تحديث الحالة', text: 'CMP-004817 — مضى يومان دون تحديث', createdAt: minutesAgo(60), unread: true },
  { id: 3, type: 'late', complaintId: 'CMP-004791', title: 'تجاوز المهلة', text: 'CMP-004791 — انهيار جزئي في الرصيف', createdAt: inDays(-1), unread: true },
]

export const DEMO_ADMIN_NOTIFICATIONS = [
  { id: 1, type: 'new', complaintId: 'CMP-004860', title: 'شكوى جديدة بانتظار الإسناد', text: 'CMP-004860 — أشجار تحجب الإشارة', createdAt: minutesAgo(10), unread: true },
  { id: 2, type: 'returned', complaintId: 'CMP-004650', title: 'أُعيدت شكوى إلى الإدارة', text: 'CMP-004650 — مخلفات بناء على الرصيف', createdAt: inDays(-1), unread: true },
  { id: 3, type: 'late', complaintId: 'CMP-004798', title: 'تجاوز المهلة', text: 'CMP-004798 — حفرة عند الدوار', createdAt: inDays(-3), unread: true },
  { id: 4, type: 'awaiting_close', complaintId: 'CMP-004533', title: 'شكوى بانتظار الإغلاق', text: 'CMP-004533 — تراكم نفايات قرب الحديقة', createdAt: inDays(-3) },
]
