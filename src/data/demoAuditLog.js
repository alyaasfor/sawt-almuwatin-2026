// Demo data — every change in the system, newest first; loaded from the backend later

import { DEMO_ADMIN, DEMO_CITIZEN, DEMO_OFFICER } from './demoUser'

// Who did it: only what the log shows
const by = ({ id, name, role }) => ({ id, name, role })
const ADMIN = by(DEMO_ADMIN)
const OFFICER = by(DEMO_OFFICER)
const CITIZEN = by(DEMO_CITIZEN)
const LIGHTING_OFFICER = { id: 'EMP-20617', name: 'م. ريم الزهراني', role: 'officer' }
const NEW_CITIZEN = { id: 'CIT-10522', name: 'تركي العمري', role: 'citizen' }

export const DEMO_AUDIT_LOG = [
  { id: 'LOG-0020', time: '2026-11-05T10:42:00', actor: ADMIN, action: 'user_approve', target: 'EMP-20790', details: 'اعتماد حساب م. هند العنزي' },
  { id: 'LOG-0019', time: '2026-11-05T09:15:00', actor: OFFICER, action: 'status_change', target: 'CMP-004817', details: 'من «تم التحويل» إلى «قيد المعالجة»' },
  { id: 'LOG-0018', time: '2026-11-04T16:30:00', actor: ADMIN, action: 'complaint_assign', target: 'CMP-004842', details: 'إلى م. خالد العتيبي — قسم الطرق والحفريات' },
  { id: 'LOG-0017', time: '2026-11-04T13:05:00', actor: NEW_CITIZEN, action: 'complaint_create', target: 'CMP-004858', details: 'عمود إنارة مائل' },
  { id: 'LOG-0016', time: '2026-11-04T11:20:00', actor: ADMIN, action: 'complaint_close', target: 'CMP-004655', details: 'بعد مراجعة صور الإصلاح' },
  { id: 'LOG-0015', time: '2026-11-03T15:48:00', actor: LIGHTING_OFFICER, action: 'status_change', target: 'CMP-004702', details: 'من «قيد المعالجة» إلى «تم الحل»' },
  { id: 'LOG-0014', time: '2026-11-03T12:10:00', actor: ADMIN, action: 'complaint_reject', target: 'CMP-004302', details: 'خارج اختصاص البلدية' },
  { id: 'LOG-0013', time: '2026-11-03T09:30:00', actor: ADMIN, action: 'user_suspend', target: 'CIT-10590', details: 'إيقاف حساب بدر الرشيدي' },
  { id: 'LOG-0012', time: '2026-11-02T17:02:00', actor: ADMIN, action: 'complaint_reassign', target: 'CMP-004760', details: 'من م. فهد القحطاني إلى م. خالد العتيبي' },
  { id: 'LOG-0011', time: '2026-11-02T14:25:00', actor: OFFICER, action: 'note_add', target: 'CMP-004791', details: 'ملاحظة داخلية: نحتاج آلية حفر' },
  { id: 'LOG-0010', time: '2026-11-02T10:00:00', actor: ADMIN, action: 'department_edit', target: 'building', details: 'تغيير الاسم إلى «قسم الرقابة على البناء»' },
  { id: 'LOG-0009', time: '2026-11-01T16:40:00', actor: CITIZEN, action: 'complaint_create', target: 'CMP-004817', details: 'حفرة كبيرة أمام المدرسة' },
  { id: 'LOG-0008', time: '2026-11-01T11:12:00', actor: ADMIN, action: 'complaint_assign', target: 'CMP-004830', details: 'إلى م. خالد العتيبي — قسم الطرق والحفريات' },
  { id: 'LOG-0007', time: '2026-10-31T13:30:00', actor: ADMIN, action: 'user_reactivate', target: 'CIT-10408', details: 'إعادة تفعيل حساب منى القرني' },
  { id: 'LOG-0006', time: '2026-10-30T09:05:00', actor: ADMIN, action: 'department_add', target: 'parks', details: 'إضافة «قسم الحدائق»' },
]
