// Personal fields every account has: citizen register and the admin's staff form
export const PERSON_FIELDS = [
  { name: 'firstName', label: 'الاسم الأول' },
  { name: 'lastName', label: 'اسم العائلة' },
  // Syrian mobile: 09 then 8 digits
  { name: 'phone', label: 'رقم الجوال', type: 'tel', dir: 'ltr', placeholder: '09xxxxxxxx', inputMode: 'numeric', pattern: '09[0-9]{8}', maxLength: 10, title: 'رقم من 10 أرقام يبدأ بـ 09' },
  { name: 'email', label: 'البريد الإلكتروني', type: 'email', dir: 'ltr' },
]