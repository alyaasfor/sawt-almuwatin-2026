// Demo data — loaded from the backend later
export const DEMO_COMPLAINTS = [
  { id: 'CMP-004817', title: 'حفرة كبيرة أمام المدرسة', type: 'roads', createdAt: '2026-10-14', status: 'in_progress' },
  { id: 'CMP-004702', title: 'عمود إنارة معطّل', type: 'lighting', createdAt: '2026-10-09', status: 'assigned' },
  { id: 'CMP-004650', title: 'مخلفات بناء على الرصيف', type: 'building', createdAt: '2026-10-05', status: 'review' },
  { id: 'CMP-004533', title: 'تراكم نفايات قرب الحديقة', type: 'cleaning', createdAt: '2026-09-28', status: 'resolved' },
  { id: 'CMP-004410', title: 'تسرّب مياه في الشارع', type: 'water', createdAt: '2026-09-17', status: 'closed' },
  { id: 'CMP-004302', title: 'طلب تشجير الجزيرة الوسطى', type: 'parks', createdAt: '2026-09-02', status: 'rejected' },
  { id: 'CMP-004188', title: 'كتابات على الجدران', type: 'visual', createdAt: '2026-08-21', status: 'resolved' },
  { id: 'CMP-004095', title: 'إنارة ضعيفة في الممر', type: 'lighting', createdAt: '2026-08-10', status: 'resolved' },
  { id: 'CMP-003960', title: 'مطب غير مطابق', type: 'roads', createdAt: '2026-07-29', status: 'resolved' },
  { id: 'CMP-003871', title: 'حاوية نفايات مكسورة', type: 'cleaning', createdAt: '2026-07-15', status: 'resolved' },
  { id: 'CMP-003702', title: 'انسداد مصرف مياه الأمطار', type: 'water', createdAt: '2026-06-30', status: 'resolved' },
  { id: 'CMP-003655', title: 'أشجار تحجب الإشارة', type: 'parks', createdAt: '2026-06-18', status: 'received' },
]


// Demo details shared by all demo complaints
export const DEMO_DETAILS = {
  description: 'توجد حفرة كبيرة أمام البوابة الرئيسية للمدرسة تعيق حركة السيارات وتشكّل خطرًا على الطلاب.',
  department: 'قسم الطرق والحفريات',
  dueDate: '2026-10-19',
  address: 'تادف — الشارع الرئيسي، بجوار بوابة المدرسة',
  images: ['صورة المواطن 1', 'صورة المواطن 2', 'بعد الإصلاح — تظهر عند الحل'],
  rejectReason: 'الطلب خارج اختصاص البلدية، وحُوّل إلى الجهة المعنية.',
}