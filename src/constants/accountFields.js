// Personal fields every account has: citizen register and the admin's staff form
export const PERSON_FIELDS = [
  { name: 'firstName', label: 'الاسم الأول' },
  { name: 'lastName', label: 'اسم العائلة' },
  // Syrian mobile: 09 then 8 digits
  { name: 'phone', label: 'رقم الجوال', type: 'tel', dir: 'ltr', placeholder: '09xxxxxxxx', inputMode: 'numeric', pattern: '09[0-9]{8}', maxLength: 10, title: 'رقم من 10 أرقام يبدأ بـ 09' },
  // Syrian national number: 11 digits
  { name: 'nationalId', label: 'الرقم الوطني', dir: 'ltr', inputMode: 'numeric', pattern: '[0-9]{11}', maxLength: 11, title: 'الرقم الوطني من 11 رقمًا' },
  // Full row, so the fields after it start a new row
  { name: 'email', label: 'البريد الإلكتروني', type: 'email', dir: 'ltr', className: 'sm:col-span-2' },
]
