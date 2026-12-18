// Chat assistant — quick buttons, common answers and how a message is understood

import { APPEAL_DAYS } from './appeals'
import { AUTH_LINKS, CITIZEN_LINKS, ROLE_LINKS } from './navigation'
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
  officer: [{ label: 'شو عندي اليوم؟', intent: 'officer-today' }],
  admin: [{ label: 'ملخص اليوم', intent: 'admin-daily' }],
}

// Answers built from the user's own data; ChatBot loads them, then the matching text below writes the reply
export const DATA_INTENTS = ['my-open', 'officer-today', 'admin-daily']

// What each role can ask in its own words; matched after normalizeArabic
const ROLE_WORDS = {
  citizen: { intent: 'my-open', pattern: /شكاو(ي|اي) المفتوحه|شكاويي|شكوتي|شكواي|شو صار|وين وصلت/ },
  officer: { intent: 'officer-today', pattern: /عندي|مهام|متاخر|شغلي|شكاويي/ },
  admin: { intent: 'admin-daily', pattern: /ملخص|احصاء|اليوم|متاخر|الوضع/ },
}

// Common questions; a keyword is matched after normalizeArabic, so write it without hamza or ta marbuta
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
  if (ROLE_WORDS[role]?.pattern.test(clean)) return { intent: ROLE_WORDS[role].intent }
  if (asksTracking) return { intent: 'ask-number', text: ASK_NUMBER }
  const match = FAQ.find(({ keywords }) => keywords.some((word) => clean.includes(word)))
  return match ?? { intent: 'fallback', text: FALLBACK }
}

// The answer of a quick button
export function answerFor(intent) {
  if (intent === 'track') return { intent: 'ask-number', text: ASK_NUMBER }
  if (DATA_INTENTS.includes(intent)) return { intent }
  return FAQ.find((item) => item.intent === intent) ?? { intent: 'fallback', text: FALLBACK }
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
