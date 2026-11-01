// Demo data — loaded from the backend later; «today» groups the list
export const DEMO_NOTIFICATIONS = [
  { id: 1, complaintId: 'CMP-003655', status: 'received', title: 'تم استلام شكواك', text: 'CMP-003655 — أشجار تحجب الإشارة', time: 'منذ 10 د', unread: true, today: true },
  { id: 2, complaintId: 'CMP-004817', status: 'in_progress', title: 'بدأت معالجة شكواك', text: 'CMP-004817 — قسم الطرق والحفريات', time: 'منذ ساعتين', unread: true, today: true },
  { id: 3, complaintId: 'CMP-004702', status: 'assigned', title: 'حُوّلت شكواك إلى المختص', text: 'CMP-004702 — قسم الإنارة', time: 'أمس', unread: true },
  { id: 4, complaintId: 'CMP-004533', status: 'resolved', title: 'تم حل شكواك', text: 'CMP-004533 — شكرًا لتعاونك', time: 'قبل 3 أيام' },
  { id: 5, complaintId: 'CMP-004410', status: 'closed', title: 'تم إغلاق شكواك', text: 'CMP-004410 — شكرًا لتعاونك', time: '20/09' },
  { id: 6, complaintId: 'CMP-004302', status: 'rejected', title: 'رُفضت شكواك', text: 'CMP-004302 — السبب: خارج اختصاص البلدية', time: '04/09' },
]

export const DEMO_OFFICER_NOTIFICATIONS = [
  { id: 1, complaintId: 'CMP-004842', status: 'assigned', title: 'شكوى جديدة مسندة إليك', text: 'CMP-004842 — أولوية عالية', time: 'منذ 20 د', unread: true, today: true },
  { id: 2, complaintId: 'CMP-004817', status: 'reminder', title: 'مطلوب تحديث الحالة', text: 'CMP-004817 — مضى يومان دون تحديث', time: 'منذ ساعة', unread: true, today: true },
  { id: 3, complaintId: 'CMP-004791', status: 'late', title: 'تجاوز المهلة', text: 'CMP-004791 — انهيار جزئي في الرصيف', time: 'منذ 3 س', unread: true, today: true },
]

export const DEMO_ADMIN_NOTIFICATIONS = [
  { id: 1, complaintId: 'CMP-003655', status: 'received', title: 'شكوى جديدة بانتظار الإسناد', text: 'CMP-003655 — أشجار تحجب الإشارة', time: 'منذ 10 د', unread: true, today: true },
  { id: 2, complaintId: 'CMP-004798', status: 'late', title: 'تجاوز المهلة', text: 'CMP-004798 — حفرة عند الدوار', time: 'منذ ساعة', unread: true, today: true },
  { id: 3, complaintId: 'CMP-004650', status: 'review', title: 'أُعيدت شكوى إلى الإدارة', text: 'CMP-004650 — مخلفات بناء على الرصيف', time: 'أمس', unread: true },
  { id: 4, complaintId: 'CMP-004533', status: 'resolved', title: 'شكوى بانتظار الإغلاق', text: 'CMP-004533 — تراكم نفايات قرب الحديقة', time: 'قبل 3 أيام' },
]