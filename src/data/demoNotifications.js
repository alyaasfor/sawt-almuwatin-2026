// Demo data — loaded from the backend later; «today» groups the list
export const DEMO_NOTIFICATIONS = [
  { id: 1, complaintId: 'CMP-003655', status: 'received', title: 'تم استلام شكواك', text: 'CMP-003655 — أشجار تحجب الإشارة', time: 'منذ 10 د', unread: true, today: true },
  { id: 2, complaintId: 'CMP-004817', status: 'in_progress', title: 'بدأت معالجة شكواك', text: 'CMP-004817 — قسم الطرق والحفريات', time: 'منذ ساعتين', unread: true, today: true },
  { id: 3, complaintId: 'CMP-004702', status: 'assigned', title: 'حُوّلت شكواك إلى المختص', text: 'CMP-004702 — قسم الإنارة', time: 'أمس', unread: true },
  { id: 4, complaintId: 'CMP-004533', status: 'resolved', title: 'تم حل شكواك', text: 'CMP-004533 — شكرًا لتعاونك', time: 'قبل 3 أيام' },
  { id: 5, complaintId: 'CMP-004410', status: 'closed', title: 'تم إغلاق شكواك', text: 'CMP-004410 — شكرًا لتعاونك', time: '20/09' },
  { id: 6, complaintId: 'CMP-004302', status: 'rejected', title: 'رُفضت شكواك', text: 'CMP-004302 — السبب: خارج اختصاص البلدية', time: '04/09' },
]