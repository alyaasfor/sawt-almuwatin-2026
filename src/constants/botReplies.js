// Chat assistant — quick buttons, common answers and how a message is understood

import { APPEAL_DAYS } from './appeals'
import { AUTH_LINKS, CITIZEN_LINKS } from './navigation'
import { STATUS_LABELS } from './statuses'
import { DATE_ONLY, formatDate } from '../utils/formatDate'
import { normalizeArabic } from '../utils/text'

// Buttons under the welcome message and under «I did not understand»
export const QUICK = [
  { label: 'تتبع شكوى', intent: 'track' },
  { label: 'كيف أقدم شكوى؟', intent: 'submit' },
  { label: 'الاعتراض', intent: 'appeal' },
  { label: 'التواصل مع البلدية', intent: 'contact' },
]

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
export function replyFor(text) {
  const clean = normalizeArabic(latinDigits(text))
  const id = findComplaintId(clean)
  const asksTracking = /شكوتي|شكواي|تتبع|تابع|شو صار|وين وصلت/.test(clean)
  // A number is a complaint id only after «CMP», alone in the message, or with a tracking word
  if (id && (clean.includes('cmp') || !/\p{L}/u.test(clean) || asksTracking)) return { intent: 'track', id }
  if (asksTracking) return { intent: 'ask-number', text: ASK_NUMBER }
  const match = FAQ.find(({ keywords }) => keywords.some((word) => clean.includes(word)))
  return match ?? { intent: 'fallback', text: FALLBACK }
}

// The answer of a quick button
export function answerFor(intent) {
  if (intent === 'track') return { intent: 'ask-number', text: ASK_NUMBER }
  return FAQ.find((item) => item.intent === intent) ?? { intent: 'fallback', text: FALLBACK }
}

// The reply to a tracked complaint, or to a number that matches none
export function trackText(id, complaint) {
  if (!complaint) return { intent: 'not-found', text: `لا توجد شكوى بالرقم ${id}. تأكد من الرقم وحاول مرة أخرى.` }
  const { title, status, createdAt } = complaint
  return {
    intent: 'tracked',
    text: `الشكوى ${id} «${title}»، قُدّمت في ${formatDate(createdAt, DATE_ONLY)}، وحالتها الآن: ${STATUS_LABELS[status] ?? status}.`,
    link: { label: 'عرض التفاصيل', to: `${CITIZEN_LINKS.complaints}/${id}` },
  }
}
