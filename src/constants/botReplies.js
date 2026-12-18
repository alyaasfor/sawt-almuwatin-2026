// Chat assistant — quick buttons, common answers and how a message is understood

import { APPEAL_DAYS } from './appeals'
import { ADMIN_LINKS, AUTH_LINKS, CITIZEN_LINKS, OFFICER_LINKS, ROLE_LINKS } from './navigation'
import { STATUS_LABELS } from './statuses'
import { DATE_ONLY, daysLeft, daysText, formatDate } from '../utils/formatDate'
import { normalizeArabic } from '../utils/text'

// Buttons under the welcome message and under «I did not understand», per role; public = not logged in
export const QUICK = {
  public: [
    { label: 'تتبع شكوى', intent: 'track' },
    { label: 'كيف أقدم شكوى؟', intent: 'submit' },
    { label: 'الاعتراض', intent: 'appeal' },
    { label: 'التواصل مع البلدية', intent: 'contact' },
  ],
  citizen: [
    { label: 'شكاواي المفتوحة', intent: 'my-open' },
    { label: 'كيف أقدم شكوى؟', intent: 'submit' },
    { label: 'الاعتراض', intent: 'appeal' },
    { label: 'التواصل مع البلدية', intent: 'contact' },
  ],
  officer: [
    { label: 'شو عندي اليوم؟', intent: 'officer-today' },
    { label: 'كيف أحدّث الحالة؟', intent: 'update' },
    { label: 'إعادة شكوى للإدارة', intent: 'return' },
    { label: 'معاني الحالات', intent: 'statuses' },
  ],
  admin: [
    { label: 'ملخص اليوم', intent: 'admin-daily' },
    { label: 'إسناد شكوى', intent: 'assign' },
    { label: 'الاعتراضات', intent: 'appeals' },
    { label: 'معاني الحالات', intent: 'statuses' },
  ],
}

// Answers built from the user's own data; ChatBot loads them, then the matching text below writes the reply
export const DATA_INTENTS = ['my-open', 'officer-today', 'admin-daily']

// What each role can ask in its own words; matched after normalizeArabic
const ROLE_WORDS = {
  citizen: { intent: 'my-open', pattern: /شكاو(ي|اي) المفتوحه|شكاويي|شكوتي|شكواي|شو صار|وين وصلت/ },
  officer: { intent: 'officer-today', pattern: /عندي|مهام|متاخر|شغلي|شكاويي/ },
  admin: { intent: 'admin-daily', pattern: /ملخص|اليوم|متاخر|الوضع/ },
}

// What each complaint status means, for staff
const STATUSES_TEXT = [
  'معاني الحالات:',
  '• تم الاستلام: وصلت ولم يراجعها المدير بعد',
  '• قيد المراجعة: عند المدير، ومنها ما اعترض عليه المواطن بعد الإغلاق',
  '• تم التحويل: أُسندت لقسم ومسؤول',
  '• قيد المعالجة: بدأ العمل عليها',
  '• تم الحل: أصلحها المسؤول وتنتظر تأكيد المدير',
  `• مغلقة: أكّد المدير الحل، ويحق للمواطن الاعتراض خلال ${APPEAL_DAYS} يومًا`,
  '• مرفوضة: خارج الاختصاص أو مكررة، مع ذكر السبب للمواطن',
].join('\n')

// Work questions for staff; searched before the citizen answers, so a staff meaning wins
const STAFF_FAQ = {
  officer: [
    {
      intent: 'update',
      keywords: ['حدث', 'تحديث', 'غير الحاله', 'غير حاله', 'خلصت', 'انهيت', 'تم الحل', 'قيد المعالجه'],
      text: 'افتح الشكوى من «الشكاوى المسندة» واضغط «تحديث حالة الشكوى». الترتيب: تم التحويل ← قيد المعالجة ← تم الحل.\nعند «تم الحل» صورة بعد الإصلاح إلزامية، ورسالتك للمواطن اختيارية، ويصله إشعار تلقائيًا.',
      link: { label: 'الشكاوى المسندة', to: OFFICER_LINKS.complaints },
    },
    {
      intent: 'return',
      keywords: ['ارجع', 'رجع', 'اعيد', 'اعاده', 'اختصاص'],
      text: 'افتح الشكوى واضغط «إعادة للإدارة (ليست من اختصاصي)»، واكتب السبب، ثم «تأكيد الإعادة». تخرج الشكوى من قائمتك ويعيد المدير إسنادها.',
      link: { label: 'الشكاوى المسندة', to: OFFICER_LINKS.complaints },
    },
    {
      intent: 'notes',
      keywords: ['ملاحظه', 'ملاحظات', 'زميل', 'داخلي'],
      text: 'للملاحظات الداخلية بين الموظفين استخدم «الملاحظات» في صفحة الشكوى. أما الرسالة للمواطن فتكتبها عند تحديث الحالة.',
    },
    {
      intent: 'late-meaning',
      keywords: ['مهله', 'موعد', 'متي تصير متاخره', 'شو يعني متاخره'],
      text: 'المهلة يحددها المدير عند الإسناد. إذا مرّ موعدها والشكوى ما زالت «تم التحويل» أو «قيد المعالجة» تصير متأخرة.',
    },
    { intent: 'statuses', keywords: ['معاني الحالات', 'الحالات', 'معني'], text: STATUSES_TEXT },
  ],
  admin: [
    {
      intent: 'assign',
      keywords: ['اسند', 'اسناد', 'حول', 'تحويل', 'وزع'],
      text: 'افتح الشكوى من «إدارة الشكاوى»، وفي «إسناد الشكوى» اختر القسم والمسؤول والأولوية والمهلة، ثم اضغط «إسناد الشكوى».',
      link: { label: 'إدارة الشكاوى', to: ADMIN_LINKS.complaints },
    },
    {
      intent: 'appeals',
      keywords: ['اعتراض', 'عترض'],
      text: `إذا اعترض المواطن على شكوى مغلقة ترجع حالتها «قيد المراجعة»، وتجد سبب الاعتراض في «الاعتراضات» بصفحة الشكوى. للمواطن اعتراضان خلال ${APPEAL_DAYS} يومًا من الإغلاق.`,
      link: { label: 'إدارة الشكاوى', to: ADMIN_LINKS.complaints },
    },
    {
      intent: 'reject',
      keywords: ['رفض', 'ارفض', 'مكرره', 'خارج الاختصاص'],
      text: 'من صفحة الشكوى اضغط «رفض الشكوى (خارج الاختصاص أو مكررة)» واكتب السبب، ثم «تأكيد الرفض». يظهر السبب للمواطن.',
    },
    {
      intent: 'close',
      keywords: ['اغلق', 'اغلاق', 'سكر', 'تاكيد الحل'],
      text: `بعد «تم الحل» راجع صور الإصلاح في صفحة الشكوى، ثم اضغط «تأكيد الحل وإغلاق الشكوى». من تاريخ الإغلاق تبدأ مهلة اعتراض المواطن (${APPEAL_DAYS} يومًا).`,
    },
    {
      intent: 'reports',
      keywords: ['تقرير', 'تقارير', 'احصائيات', 'احصاء', 'طباعه', 'اداء'],
      text: 'صفحة «الإحصائيات والتقارير» تعرض أداء البلدية والأقسام حسب الفترة، ويمكنك طباعتها.',
      link: { label: 'الإحصائيات والتقارير', to: ADMIN_LINKS.reports },
    },
    {
      intent: 'accounts',
      keywords: ['موظف جديد', 'اضافه موظف', 'ضيف موظف', 'حساب', 'اوقف', 'ايقاف', 'تفعيل'],
      text: 'من «الموظفون» اضغط «إضافة موظف». ومن القائمة نفسها توقف أي حساب أو تعيد تفعيله.',
      link: { label: 'الموظفون', to: ADMIN_LINKS.officers },
    },
    { intent: 'statuses', keywords: ['معاني الحالات', 'الحالات', 'معني'], text: STATUSES_TEXT },
  ],
}

// Common questions; a keyword is matched after normalizeArabic, so write it without hamza or ta marbuta
// early = checked before the tracking words, so «my complaint was rejected» explains the rejection
const FAQ = [
  {
    intent: 'about',
    keywords: ['مين انت', 'من انت', 'شو انت', 'مين حضرتك', 'عرفني عليك', 'شو اسمك'],
    text: 'أنا مساعد صوت المواطن الذكي 🤖\nأساعدك تتابع حالة شكواك برقمها، وأجيبك عن تقديم الشكاوى والاعتراض والتواصل مع بلدية تادف، في أي وقت.',
  },
  {
    intent: 'submit',
    keywords: ['قدم', 'اقدم', 'شكوي جديده', 'ارفع شكوي', 'بلغ', 'ابلغ'],
    text: 'سجّل دخولك، ثم اضغط «تقديم شكوى»: اختر النوع واكتب الوصف وأرفق صورة، ثم حدّد الموقع على الخريطة أو اكتبه، وراجع وأرسل.',
    link: { label: 'تقديم شكوى', to: CITIZEN_LINKS.newComplaint },
  },
  {
    intent: 'appeal',
    keywords: ['عترض', 'اعتراض', 'مو راضي', 'غير راضي', 'ما انحلت', 'لم تحل'],
    text: `يمكنك الاعتراض على شكوى مغلقة خلال ${APPEAL_DAYS} يومًا من إغلاقها، بحد أقصى اعتراضين. افتح الشكوى من «شكاواي»، واكتب سبب الاعتراض في «الاعتراض على الإغلاق».`,
    link: { label: 'شكاواي', to: CITIZEN_LINKS.complaints },
  },
  {
    intent: 'account',
    keywords: ['كلمه المرور', 'كلمه السر', 'نسيت', 'حساب', 'تسجيل'],
    text: 'لاستعادة كلمة المرور اضغط «نسيت كلمة المرور؟» في صفحة الدخول. ولإنشاء حساب تحتاج جوالك وبريدك الإلكتروني.',
    link: { label: 'نسيت كلمة المرور؟', to: AUTH_LINKS.forgotPassword.to },
  },
  {
    intent: 'time',
    keywords: ['قديش', 'كم يوم', 'متي', 'وقت', 'تاخر', 'مده'],
    text: 'تختلف المدة حسب نوع المشكلة والقسم المختص، وتصلك رسالة عند كل تغيير في حالة شكواك.',
  },
  {
    intent: 'photos',
    keywords: ['صوره', 'صور', 'ارفق'],
    text: 'نعم، صور بصيغة JPG أو PNG، وحجم الصورة الواحدة حتى 5 ميغابايت.',
  },
  {
    intent: 'rejected',
    early: true,
    keywords: ['رفضت', 'رفضو', 'مرفوضه', 'انرفضت', 'رفض'],
    text: 'يظهر سبب الرفض في تفاصيل الشكوى، ويمكنك تقديم شكوى جديدة بمعلومات أوضح.',
    link: { label: 'شكاواي', to: CITIZEN_LINKS.complaints },
  },
  {
    intent: 'privacy',
    keywords: ['بياناتي', 'خصوصيه', 'مين بيشوف', 'من يري', 'معلوماتي'],
    text: 'بياناتك يراها الموظف المختص بشكواك ومدير النظام فقط.',
  },
  {
    intent: 'contact',
    keywords: ['تواصل', 'اتصل', 'رقم البلديه', 'هاتف', 'عنوان', 'دوام'],
    text: 'الرقم الموحّد 940، من الأحد إلى الخميس، 8 صباحًا – 2 ظهرًا.',
    link: { label: 'تواصل معنا', to: '/#contact' },
  },
]

const ASK_NUMBER = 'اكتب رقم الشكوى، مثل CMP-004817، أو أرقامه فقط مثل 4817.'
const FALLBACK = 'عذرًا، أساعدك فقط بالشكاوى البلدية. اختر من الأزرار:'

// Arabic-Indic digits to Latin, so «٤٨١٧» reads as 4817
const latinDigits = (text) => text.replace(/[٠-٩]/g, (digit) => '٠١٢٣٤٥٦٧٨٩'.indexOf(digit))

// «CMP-004817», «cmp 4817» or «4817» → «CMP-004817»; null when the message has no number
export function findComplaintId(text) {
  const match = latinDigits(text).match(/(?:cmp[\s-]*)?(\d{1,6})/i)
  return match ? `CMP-${match[1].padStart(6, '0')}` : null
}

// What the citizen wants: tracking, one of the common answers, or not understood
export function replyFor(text, role = 'public') {
  const clean = normalizeArabic(latinDigits(text))
  const id = findComplaintId(clean)
  const asksTracking = /شكوتي|شكواي|تتبع|تابع|شو صار|وين وصلت/.test(clean)
  // A number is a complaint id only after «CMP», alone in the message, or with a tracking word
  if (id && (clean.includes('cmp') || !/\p{L}/u.test(clean) || asksTracking)) return { intent: 'track', id }
  const hasWord = ({ keywords }) => keywords.some((word) => clean.includes(word))
  const staffMatch = STAFF_FAQ[role]?.find(hasWord)
  if (staffMatch) return staffMatch
  const earlyMatch = FAQ.find((item) => item.early && hasWord(item))
  if (earlyMatch) return earlyMatch
  if (ROLE_WORDS[role]?.pattern.test(clean)) return { intent: ROLE_WORDS[role].intent }
  if (asksTracking) return { intent: 'ask-number', text: ASK_NUMBER }
  const match = FAQ.find(hasWord)
  return match ?? { intent: 'fallback', text: FALLBACK }
}

// The answer of a quick button
export function answerFor(intent, role = 'public') {
  if (intent === 'track') return { intent: 'ask-number', text: ASK_NUMBER }
  if (DATA_INTENTS.includes(intent)) return { intent }
  return [...(STAFF_FAQ[role] ?? []), ...FAQ].find((item) => item.intent === intent) ?? { intent: 'fallback', text: FALLBACK }
}

// The reply to a tracked complaint, or to a number that matches none
export function trackText(id, complaint, role = 'public') {
  if (!complaint) return { intent: 'not-found', text: `لا توجد شكوى بالرقم ${id}. تأكد من الرقم وحاول مرة أخرى.` }
  const { title, status, createdAt } = complaint
  return {
    intent: 'tracked',
    text: `الشكوى ${id} «${title}»، قُدّمت في ${formatDate(createdAt, DATE_ONLY)}، وحالتها الآن: ${STATUS_LABELS[status] ?? status}.`,
    link: { label: 'عرض التفاصيل', to: `${(ROLE_LINKS[role] ?? CITIZEN_LINKS).complaints}/${id}` },
  }
}

// «late 3 days» or «3 days left», from the due date
const dueText = (dueDate) => {
  const days = daysLeft(dueDate)
  if (days < 0) return `متأخرة ${daysText(-days, 'يومًا', 'يومين')}`
  if (days === 0) return 'مهلتها اليوم'
  return `باقي ${daysText(days, 'يوم', 'يومان')}`
}

// Citizen: their complaints that are not finished
export function citizenOpenText(complaints) {
  if (!complaints.length) return { text: 'ما عندك شكاوى مفتوحة الآن 👌', link: { label: 'تقديم شكوى', to: CITIZEN_LINKS.newComplaint } }
  const list = complaints.map(({ id, title, status }) => `• ${id}: ${title} — ${STATUS_LABELS[status] ?? status}`).join('\n')
  return { text: `شكاواك المفتوحة (${complaints.length}):\n${list}`, link: { label: 'شكاواي', to: CITIZEN_LINKS.complaints } }
}

// Officer: their open complaints, the nearest due date first
export function officerText({ open, late, first }) {
  if (!open) return { text: 'ما عندك شكاوى مفتوحة اليوم 👌' }
  const list = first.map(({ id, title, dueDate }) => `• ${id}: ${title} (${dueText(dueDate)})`).join('\n')
  return {
    text: `شكاواك المفتوحة: ${open}، والمتأخرة منها: ${late}.\nالأولى بالمتابعة:\n${list}`,
    link: { label: 'الشكاوى المسندة', to: ROLE_LINKS.officer.complaints },
  }
}

// Admin: today's picture of the whole system
export function adminText({ newToday, waiting, late, appealsToday, byDepartment }) {
  const departments = byDepartment.map(({ name, open }) => `• ${name}: ${open}`).join('\n')
  return {
    text: `ملخص اليوم:\n• شكاوى جديدة اليوم: ${newToday}\n• بانتظار المراجعة والتحويل: ${waiting}\n• متأخرة عن المهلة: ${late}\n• اعتراضات اليوم: ${appealsToday}\nالمفتوحة حسب القسم:\n${departments}`,
    link: { label: 'إدارة الشكاوى', to: ROLE_LINKS.admin.complaints },
  }
}
