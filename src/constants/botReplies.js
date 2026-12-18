// Chat assistant — every question it answers, how a message is understood, and how a reply is written

import { APPEAL_DAYS } from './appeals'
import { AREA } from './complaintSteps'
import { COMPLAINT_TYPES } from './complaintTypes'
import { ADMIN_LINKS, AUTH_LINKS, CITIZEN_LINKS, OFFICER_LINKS, ROLE_LINKS } from './navigation'
import { STATUS_LABELS } from './statuses'
import { IMAGE_MAX_MB } from '../components/ImageUpload'
import { DATE_ONLY, daysLeft, daysText, formatDate } from '../utils/formatDate'
import { normalizeArabic } from '../utils/text'

const MAX_IMAGES = 5
const CONTACT = 'الرقم الموحّد 940\nالبريد info@tadef.example\nالعنوان: الشارع الرئيسي، تادف\nالدوام: الأحد – الخميس، 8 صباحًا – 2 ظهرًا'

// Buttons under the welcome message and under «I did not understand», per role; public = not logged in
export const QUICK = {
  public: [
    { label: 'تتبع شكوى', intent: 'track' },
    { label: 'كيف أقدم شكوى؟', intent: 'submit' },
    { label: 'الاعتراض', intent: 'appeal' },
    { label: 'التواصل مع البلدية', intent: 'contact' },
    { label: 'كل الأسئلة', intent: 'menu' },
  ],
  citizen: [
    { label: 'شكاواي المفتوحة', intent: 'my-open' },
    { label: 'كيف أقدم شكوى؟', intent: 'submit' },
    { label: 'الاعتراض', intent: 'appeal' },
    { label: 'التواصل مع البلدية', intent: 'contact' },
    { label: 'كل الأسئلة', intent: 'menu' },
  ],
  officer: [
    { label: 'شو عندي اليوم؟', intent: 'officer-today' },
    { label: 'كيف أحدّث الحالة؟', intent: 'update' },
    { label: 'إعادة شكوى للإدارة', intent: 'return' },
    { label: 'معاني الحالات', intent: 'statuses' },
    { label: 'كل الأسئلة', intent: 'menu' },
  ],
  admin: [
    { label: 'ملخص اليوم', intent: 'admin-daily' },
    { label: 'إسناد شكوى', intent: 'assign' },
    { label: 'الاعتراضات', intent: 'appeals' },
    { label: 'معاني الحالات', intent: 'statuses' },
    { label: 'كل الأسئلة', intent: 'menu' },
  ],
}

// Answers built from the user's own data; ChatBot loads them, then the matching text below writes the reply
export const DATA_INTENTS = ['my-open', 'officer-today', 'admin-daily']

// What each role can ask about its own data in its own words; matched after normalizeArabic
const ROLE_WORDS = {
  citizen: { intent: 'my-open', pattern: /شكاو(ي|اي) المفتوحه|شكاويي|شكوتي|شكواي|شو صار|وين وصلت/ },
  officer: { intent: 'officer-today', pattern: /عندي|مهام|متاخر|شغلي|شكاويي/ },
  admin: { intent: 'admin-daily', pattern: /ملخص|اليوم|متاخر|الوضع/ },
}

// What each complaint status means
const STATUSES_TEXT = [
  'معاني حالات الشكوى:',
  '• تم الاستلام: وصلت ولم يراجعها المدير بعد',
  '• قيد المراجعة: عند المدير، ومنها ما اعترض عليه المواطن بعد الإغلاق',
  '• تم التحويل: أُسندت لقسم ومسؤول',
  '• قيد المعالجة: بدأ العمل عليها',
  '• تم الحل: أصلحها المسؤول وتنتظر تأكيد المدير',
  `• مغلقة: أكّد المدير الحل، ويحق للمواطن الاعتراض خلال ${APPEAL_DAYS} يومًا`,
  '• مرفوضة: خارج الاختصاص أو مكررة، مع ذكر السبب للمواطن',
].join('\n')

// Everyday talk: greetings, thanks, how are you, goodbye; a reply list gives a different answer each time
const SMALL_TALK = [
  {
    intent: 'bye',
    keywords: ['مع السلامه', 'باي', 'الله معك', 'يلا سلام', 'تصبح علي خير'],
    text: ['الله معك 👋 بخدمتك أي وقت.', 'مع السلامة 🌿 نتمنى لك يومًا جميلًا.', 'بأمان الله 🤍 إذا احتجت شي، أنا هون.'],
  },
  {
    intent: 'salam',
    keywords: ['السلام عليكم', 'سلام عليكم', 'سلام'],
    text: ['وعليكم السلام ورحمة الله وبركاته 🌿\nأهلًا وسهلًا، كيف أقدر أساعدك؟', 'وعليكم السلام ورحمة الله 🤍\nنوّرت، شو بتحتاج اليوم؟'],
    quick: true,
  },
  {
    intent: 'morning',
    keywords: ['صباح الخير', 'صباحو', 'صباح النور'],
    text: ['صباح النور والسرور ☀️\nكيف أقدر أساعدك اليوم؟', 'صباح الورد 🌷 أهلًا فيك، شو بتحتاج؟'],
    quick: true,
  },
  {
    intent: 'evening',
    keywords: ['مساء الخير', 'مسا الخير', 'مسائو', 'مساء النور'],
    text: ['مساء النور 🌙\nكيف أقدر أساعدك؟', 'مساء الورد 🌷 أهلًا فيك، شو بتحتاج؟'],
    quick: true,
  },
  {
    intent: 'occasion',
    keywords: ['رمضان كريم', 'رمضان مبارك', 'عيد مبارك', 'كل عام وانتم بخير', 'جمعه مباركه'],
    text: ['وعليك تنعاد بالخير والبركة 🌙✨\nكيف أقدر أساعدك؟', 'علينا وعليك بالخير 🤍 كل عام وأنت بخير.'],
  },
  {
    intent: 'how-are-you',
    keywords: ['كيفك', 'كيف حالك', 'شلونك', 'كيف الحال', 'شو اخبارك', 'كيفكم'],
    text: ['الحمد لله بخير، شكرًا لسؤالك 😊 إنت كيفك؟\nإذا عندك أي سؤال عن شكواك، أنا جاهز.', 'تمام والحمد لله 🌿 ودائمًا جاهز لخدمتك. شو بتحتاج؟'],
  },
  {
    intent: 'thanks',
    keywords: ['شكرا', 'مشكور', 'يعطيك العافيه', 'تسلم', 'ممنون', 'الله يعطيك'],
    text: ['العفو، هذا واجبنا 🌿', 'الله يعافيك 🌷 بخدمتك أي وقت.', 'تسلم إنت 🤍 إذا احتجت شي تاني أنا هون.'],
  },
  {
    intent: 'ok',
    keywords: ['اوك', 'ok', 'طيب', 'ماشي', 'تمام شكرا'],
    text: ['تمام 👍 إذا احتجت أي شي، أنا هون.', 'ممتاز 🌿 بخدمتك.'],
  },
  {
    intent: 'praise',
    keywords: ['شاطر', 'برافو', 'ممتاز', 'رائع', 'حلو', 'عاش'],
    text: ['شكرًا لك! 😊 يسعدني أكون مفيد.', 'كلك ذوق 🌷 هدفنا نسهّل عليك.'],
  },
  {
    intent: 'human',
    keywords: ['انت بوت', 'انت روبوت', 'انت انسان', 'بدي موظف', 'احكي مع', 'موظف حقيقي', 'بدي انسان'],
    text: 'أنا مساعد آلي 🤖 بجاوب فورًا على أسئلة المنصة.\nإذا بدك تحكي مع موظف من البلدية: الرقم الموحّد 940، من الأحد إلى الخميس، 8 صباحًا – 2 ظهرًا.',
  },
  {
    intent: 'upset',
    keywords: ['زعلان', 'معصب', 'مستاء', 'ما حدا رد', 'ما حدا عم يرد', 'مهملين', 'سيء', 'زفت'],
    text: 'معك حق تنزعج 🙏 ونحنا هون لنساعدك.\nإذا شكواك انغلقت وما انحلت المشكلة، فيك تقدّم اعتراض خلال 15 يومًا. وإذا تأخرت، تواصل معنا على 940.',
    link: { label: 'شكاواي', to: CITIZEN_LINKS.complaints },
  },
  {
    intent: 'fine',
    keywords: ['الحمد لله', 'منيح', 'بخير', 'تمام', 'كويس'],
    text: ['الحمد لله دايمًا 🌿 كيف أقدر أساعدك؟', 'يارب دايمًا بخير 🤍 شو بتحتاج اليوم؟'],
    quick: true,
  },
  {
    intent: 'hello',
    keywords: ['مرحبا', 'مرحبتين', 'هلا', 'اهلين', 'اهلا', 'هاي', 'hello'],
    text: ['مرحبتين 😊 أهلًا وسهلًا!\nكيف أقدر أساعدك اليوم؟', 'أهلين فيك 🌿 نوّرت!\nشو بتحتاج؟', 'هلا والله 👋 كيف أقدر أساعدك؟'],
    quick: true,
  },
].map((item) => ({ ...item, staff: true, plain: true }))

// Answers for everyone; a keyword is matched after normalizeArabic, so write it without hamza or ta marbuta
// question = its name in «كل الأسئلة»; early = checked before the tracking words; staff = also for officers and admins
const FAQ = [
  {
    intent: 'emergency',
    question: 'حالة طارئة',
    early: true,
    staff: true,
    keywords: ['حريق', 'اسعاف', 'طوارئ', 'طارئ', 'حادث', 'شرطه', 'دفاع مدني', 'نجده'],
    text: '🚨 سلامتك أولًا! المنصة ليست للحالات الطارئة، اتصل فورًا:\n• الدفاع المدني 113\n• الإسعاف 110\n• الشرطة 112',
    tone: 'alert',
    plain: true,
  },
  {
    intent: 'rejected',
    question: 'ماذا لو رُفضت شكواي؟',
    early: true,
    keywords: ['رفضت', 'رفضو', 'مرفوضه', 'انرفضت', 'رفض'],
    text: 'يظهر سبب الرفض في تفاصيل الشكوى، ويمكنك تقديم شكوى جديدة بمعلومات أوضح.',
    link: { label: 'شكاواي', to: CITIZEN_LINKS.complaints },
  },
  {
    intent: 'about',
    question: 'مين أنت؟',
    staff: true,
    keywords: ['مين انت', 'من انت', 'شو انت', 'مين حضرتك', 'عرفني عليك', 'شو اسمك'],
    text: 'أنا مساعد صوت المواطن الذكي 🤖\nأساعدك تتابع شكاواك، وأجيبك عن كل خطوة في منصة بلدية تادف، في أي وقت.',
  },
  {
    intent: 'login',
    question: 'كيف أسجل الدخول؟',
    staff: true,
    keywords: ['ادخل', 'دخول', 'تسجيل الدخول', 'لوجن', 'ما عم يفتح'],
    text: 'من «تسجيل الدخول» اكتب بريدك الإلكتروني (والموظفون رقمهم الوظيفي) وكلمة المرور. إذا ظهر «البيانات غير صحيحة» تأكّد منها، أو استعد كلمة المرور.',
    link: { label: 'تسجيل الدخول', to: AUTH_LINKS.login.to },
  },
  {
    intent: 'register',
    question: 'كيف أنشئ حسابًا؟',
    keywords: ['انشئ حساب', 'انشاء حساب', 'حساب جديد', 'سجل', 'اشترك', 'احتاج حساب', 'بدون حساب', 'لازم حساب'],
    text: 'نعم، تحتاج حسابًا لتقديم شكوى، حتى نرسل لك كل تحديث عليها.\nاضغط «إنشاء حساب» واكتب: اسمك الأول، واسم العائلة، ورقم جوالك (10 أرقام يبدأ بـ 09)، وبريدك الإلكتروني، وكلمة مرور من 8 أحرف على الأقل، ثم وافق على الشروط.',
    link: { label: 'إنشاء حساب', to: AUTH_LINKS.register.to },
  },
  {
    intent: 'profile',
    question: 'تعديل بياناتي',
    keywords: ['عدل بيانات', 'تعديل بيانات', 'غير رقمي', 'غير ايميلي', 'غير اسمي', 'ملف الشخصي', 'بروفايل', 'غير كلمه'],
    text: 'من «الملف الشخصي» تعدّل اسمك ورقم جوالك وبريدك، وتغيّر كلمة المرور بإدخال الحالية ثم الجديدة (8 أحرف على الأقل).',
    link: { label: 'الملف الشخصي', to: CITIZEN_LINKS.profile },
  },
  {
    intent: 'forgot',
    question: 'نسيت كلمة المرور',
    staff: true,
    keywords: ['نسيت', 'كلمه المرور', 'كلمه السر', 'الباسورد', 'باسورد'],
    text: 'اضغط «نسيت كلمة المرور؟» في صفحة الدخول، واكتب بريدك الإلكتروني. يصلك رابط، ومنه تختار كلمة مرور جديدة من 8 أحرف على الأقل.',
    link: { label: 'نسيت كلمة المرور؟', to: AUTH_LINKS.forgotPassword.to },
  },
  {
    intent: 'suspended',
    question: 'حسابي موقوف',
    staff: true,
    keywords: ['موقوف', 'اتوقف', 'محظور', 'مقفول'],
    text: 'إذا ظهرت لك «هذا الحساب موقوف»، تواصل مع البلدية على الرقم الموحّد 940 ليُعاد تفعيله.',
  },
  {
    intent: 'edit-complaint',
    question: 'هل أعدّل شكوى بعد إرسالها؟',
    keywords: ['عدل الشكوي', 'تعديل الشكوي', 'عدل شكوي', 'احذف', 'حذف', 'الغي', 'الغاء', 'غلطت'],
    text: 'لا يوجد تعديل أو حذف للشكوى بعد إرسالها، لذلك راجع بياناتك في خطوة «المراجعة والإرسال». إذا أرسلتها بمعلومة خاطئة، قدّم شكوى جديدة بالمعلومات الصحيحة.',
  },
  {
    intent: 'submit',
    question: 'كيف أقدم شكوى؟',
    keywords: ['اقدم', 'قدم شكوي', 'تقديم', 'شكوي جديده', 'ارفع شكوي', 'بلغ', 'ابلغ'],
    text: 'سجّل دخولك واضغط «تقديم شكوى»، ثم 3 خطوات:\n1. بيانات الشكوى: النوع والعنوان والوصف والصور\n2. تحديد الموقع: من جهازك أو بوصف المكان\n3. المراجعة والإرسال\nبعدها يظهر رقم شكواك.',
    link: { label: 'تقديم شكوى', to: CITIZEN_LINKS.newComplaint },
  },
  {
    intent: 'types',
    question: 'أنواع الشكاوى',
    keywords: ['انواع', 'نوع', 'شو بقدر بلغ', 'عن شو'],
    text: `أنواع الشكاوى:\n${COMPLAINT_TYPES.map(({ label }) => `• ${label}`).join('\n')}`,
    link: { label: 'تقديم شكوى', to: CITIZEN_LINKS.newComplaint },
  },
  {
    intent: 'photos',
    question: 'هل يمكنني إرفاق صور؟',
    keywords: ['صوره', 'صور', 'ارفق', 'مرفق'],
    text: `نعم، صور بصيغة JPG أو PNG، وحجم الصورة الواحدة حتى ${IMAGE_MAX_MB} ميغابايت، وحتى ${MAX_IMAGES} صور. صورة واضحة تساعد على حل المشكلة أسرع.`,
  },
  {
    intent: 'location',
    question: 'كيف أحدد الموقع؟',
    keywords: ['موقع', 'خريطه', 'مكان', 'gps', 'لوكيشن'],
    text: 'في خطوة «تحديد الموقع»:\n• «أنا في مكان المشكلة»: نأخذ موقعك من جهازك\n• «لست في مكان المشكلة»: تكتب وصفًا للمكان\nإذا تعذّر تحديد موقعك، اسمح للمتصفح بالوصول إلى الموقع.',
  },
  {
    intent: 'area',
    question: 'أي مناطق تخدمون؟',
    keywords: ['منطقه', 'مناطق', 'مدينه', 'برا تادف', 'قريه'],
    text: `المنصة تستقبل شكاوى منطقة ${AREA} فقط.`,
  },
  {
    intent: 'time',
    question: 'كم تستغرق المعالجة؟',
    keywords: ['قديش', 'كم يوم', 'متي', 'وقت', 'تاخر', 'مده', 'بطيء'],
    text: 'تُراجع الشكوى وتُحوَّل للقسم المختص خلال يوم عمل، والمدة المتوقعة للمعالجة 3–5 أيام عمل، وتختلف حسب نوع المشكلة. تصلك رسالة عند كل تغيير في حالتها.',
  },
  {
    intent: 'notifications',
    question: 'كيف أعرف بالتحديثات؟',
    keywords: ['اشعار', 'تنبيه', 'رساله', 'خبروني', 'بتوصلني'],
    text: 'يصلك إشعار عند كل تغيير في حالة شكواك، ومعه رسالة الموظف إن كتبها. تجد كل التنبيهات في «الإشعارات».',
    link: { label: 'الإشعارات', to: CITIZEN_LINKS.notifications },
  },
  {
    intent: 'appeal',
    question: 'كيف أعترض على شكوى مغلقة؟',
    keywords: ['عترض', 'اعتراض', 'مو راضي', 'غير راضي', 'ما انحلت', 'لم تحل'],
    text: `يمكنك الاعتراض على شكوى مغلقة خلال ${APPEAL_DAYS} يومًا من إغلاقها، بحد أقصى اعتراضين. افتح الشكوى من «شكاواي»، واكتب سبب الاعتراض في «الاعتراض على الإغلاق»، فتعود الشكوى للمراجعة.`,
    link: { label: 'شكاواي', to: CITIZEN_LINKS.complaints },
  },
  {
    intent: 'statuses',
    question: 'معاني الحالات',
    staff: true,
    keywords: ['معاني الحالات', 'الحالات', 'معني', 'شو يعني'],
    text: STATUSES_TEXT,
    plain: true,
  },
  {
    intent: 'privacy',
    question: 'من يرى بياناتي؟',
    keywords: ['بياناتي', 'خصوصيه', 'مين بيشوف', 'من يري', 'معلوماتي'],
    text: 'بياناتك يراها الموظف المختص بشكواك ومدير النظام فقط.',
  },
  {
    intent: 'contact',
    question: 'التواصل مع البلدية',
    staff: true,
    keywords: ['تواصل', 'اتصل', 'رقم البلديه', 'هاتف', 'عنوان', 'دوام', 'ايميل', 'بريد'],
    text: CONTACT,
    link: { label: 'تواصل معنا', to: '/#contact' },
  },
  { intent: 'menu', staff: true, keywords: ['شو بتعرف', 'شو فيك', 'الاسئله', 'اسئله', 'قائمه', 'ساعدني', 'مساعده'], menu: true },
  ...SMALL_TALK,
]

// Work questions for staff; searched before the answers above, so a staff meaning wins
const STAFF_FAQ = {
  officer: [
    {
      intent: 'my-list',
      question: 'قائمة شكاواي المسندة',
      keywords: ['قائمه', 'فلتر', 'ترتيب', 'ابحث', 'جديده مسنده'],
      text: 'في «الشكاوى المسندة إليّ» تجد كل شكاواك، وتفلترها: الكل، جديدة مسندة، متأخرة. وترتبها حسب الأقرب للمهلة أو الأولوية، وتبحث برقم الشكوى أو العنوان.',
      link: { label: 'الشكاوى المسندة إليّ', to: OFFICER_LINKS.complaints },
    },
    {
      intent: 'update',
      question: 'كيف أحدّث الحالة؟',
      keywords: ['حدث', 'تحديث', 'غير الحاله', 'غير حاله', 'خلصت', 'انهيت', 'تم الحل', 'قيد المعالجه', 'صوره بعد'],
      text: 'افتح الشكوى من «الشكاوى المسندة إليّ» واضغط «تحديث حالة الشكوى». الترتيب: تم التحويل ← قيد المعالجة ← تم الحل.\nعند «تم الحل» صورة بعد الإصلاح إلزامية، ورسالتك للمواطن اختيارية، ويمكنك طلب تقييم الخدمة. يصله إشعار تلقائيًا.',
      link: { label: 'الشكاوى المسندة إليّ', to: OFFICER_LINKS.complaints },
    },
    {
      intent: 'return',
      question: 'إعادة شكوى للإدارة',
      keywords: ['ارجع', 'رجع', 'اعيد', 'اعاده', 'اختصاص'],
      text: 'افتح الشكوى واضغط «إعادة للإدارة (ليست من اختصاصي)»، واكتب السبب، ثم «تأكيد الإعادة». تخرج الشكوى من قائمتك ويعيد المدير إسنادها.',
      link: { label: 'الشكاوى المسندة إليّ', to: OFFICER_LINKS.complaints },
    },
    {
      intent: 'notes',
      question: 'الملاحظات الداخلية',
      keywords: ['ملاحظه', 'ملاحظات', 'زميل', 'داخلي'],
      text: 'للملاحظات الداخلية بين الموظفين استخدم «الملاحظات» في صفحة الشكوى. أما الرسالة للمواطن فتكتبها عند تحديث الحالة.',
    },
    {
      intent: 'late-meaning',
      question: 'متى تصير الشكوى متأخرة؟',
      keywords: ['مهله', 'موعد', 'متي تصير متاخره', 'شو يعني متاخره'],
      text: 'المهلة يحددها المدير عند الإسناد. إذا مرّ موعدها والشكوى ما زالت «تم التحويل» أو «قيد المعالجة» تصير متأخرة.',
    },
    {
      intent: 'staff-notifications',
      question: 'الإشعارات',
      keywords: ['اشعار', 'تنبيه'],
      text: 'في «الإشعارات» كل التنبيهات المتعلقة بالشكاوى المسندة إليك، وتقدر تعرض غير المقروءة فقط.',
      link: { label: 'الإشعارات', to: OFFICER_LINKS.notifications },
    },
    {
      intent: 'staff-profile',
      question: 'تعديل بياناتي',
      keywords: ['عدل', 'ملف الشخصي', 'بروفايل', 'بياناتي', 'غير كلمه'],
      text: 'من «الملف الشخصي» تعدّل اسمك وجوالك وبريدك، وتغيّر كلمة المرور. أما بياناتك الوظيفية فيعدّلها مدير النظام فقط.',
      link: { label: 'الملف الشخصي', to: OFFICER_LINKS.profile },
    },
  ],
  admin: [
    {
      intent: 'assign',
      question: 'إسناد شكوى',
      keywords: ['اسند', 'اسناد', 'حول', 'تحويل', 'وزع', 'انقل', 'نقل'],
      text: 'افتح الشكوى من «إدارة الشكاوى»، وفي «إسناد الشكوى» اختر القسم والمسؤول والأولوية والمهلة، ثم اضغط «إسناد الشكوى». ولنقلها لقسم آخر استخدم «تعديل الإسناد».',
      link: { label: 'إدارة الشكاوى', to: ADMIN_LINKS.complaints },
    },
    {
      intent: 'filters',
      question: 'فرز الشكاوى',
      keywords: ['فلتر', 'فرز', 'ترتيب', 'بانتظار', 'ابحث'],
      text: 'في «إدارة الشكاوى» تفرزها: الكل، بانتظار الإسناد، لدى الأقسام، متأخرة. وتفلتر بالقسم والنوع والأولوية، وترتب حسب الأحدث أو الأقرب للمهلة.',
      link: { label: 'إدارة الشكاوى', to: ADMIN_LINKS.complaints },
    },
    {
      intent: 'appeals',
      question: 'الاعتراضات',
      keywords: ['اعتراض', 'عترض'],
      text: `إذا اعترض المواطن على شكوى مغلقة ترجع حالتها «قيد المراجعة»، وتجد سبب الاعتراض في «الاعتراضات» بصفحة الشكوى. للمواطن اعتراضان خلال ${APPEAL_DAYS} يومًا من الإغلاق.`,
      link: { label: 'إدارة الشكاوى', to: ADMIN_LINKS.complaints },
    },
    {
      intent: 'reject',
      question: 'رفض شكوى',
      keywords: ['رفض', 'ارفض', 'مكرره', 'خارج الاختصاص'],
      text: 'من صفحة الشكوى اضغط «رفض الشكوى (خارج الاختصاص أو مكررة)» واكتب السبب، ثم «تأكيد الرفض». يظهر السبب للمواطن.',
    },
    {
      intent: 'close',
      question: 'إغلاق شكوى',
      keywords: ['اغلق', 'اغلاق', 'سكر', 'تاكيد الحل'],
      text: `بعد «تم الحل» راجع صور الإصلاح في صفحة الشكوى، ثم اضغط «تأكيد الحل وإغلاق الشكوى». من تاريخ الإغلاق تبدأ مهلة اعتراض المواطن (${APPEAL_DAYS} يومًا).`,
    },
    {
      intent: 'map',
      question: 'خريطة الشكاوى',
      keywords: ['خريطه', 'مواقع', 'ماب'],
      text: '«خريطة الشكاوى» تعرض مواقع شكاوى البلدية، بلون لكل حالة.',
      link: { label: 'خريطة الشكاوى', to: ADMIN_LINKS.map },
    },
    {
      intent: 'departments',
      question: 'الأقسام والمسؤولون',
      keywords: ['قسم', 'اقسام', 'مسؤول'],
      text: 'من «الأقسام والمسؤولون» تضيف قسمًا جديدًا أو تعدّله. القسم الذي ليس فيه مسؤول لا يمكن إسناد شكاوى له.',
      link: { label: 'الأقسام والمسؤولون', to: ADMIN_LINKS.departments },
    },
    {
      intent: 'accounts',
      question: 'حسابات الموظفين',
      keywords: ['موظف جديد', 'اضافه موظف', 'ضيف موظف', 'حساب', 'اوقف', 'ايقاف', 'تفعيل'],
      text: 'من «الموظفون» اضغط «إضافة موظف»، واكتب بياناته وكلمة مرور أولية، وأعطه بريده وكلمة المرور ليدخل بهما. ومن القائمة نفسها توقف أي حساب أو تعيد تفعيله، وكذلك في «المواطنون» و«المديرون».',
      link: { label: 'الموظفون', to: ADMIN_LINKS.officers },
    },
    {
      intent: 'reports',
      question: 'الإحصائيات والتقارير',
      keywords: ['تقرير', 'تقارير', 'احصائيات', 'احصاء', 'طباعه', 'اداء'],
      text: '«الإحصائيات والتقارير» تعرض أداء البلدية والأقسام حسب الفترة، ويمكنك طباعتها.',
      link: { label: 'الإحصائيات والتقارير', to: ADMIN_LINKS.reports },
    },
    {
      intent: 'audit',
      question: 'سجل التغييرات',
      keywords: ['سجل', 'مين عدل', 'مين غير', 'عمليات'],
      text: '«سجل التغييرات» يعرض كل عملية: من قام بها ومتى، مثل إسناد شكوى أو تحديث حالة أو إيقاف حساب. وتبحث فيه باسم المستخدم أو رقم الشكوى.',
      link: { label: 'سجل التغييرات', to: ADMIN_LINKS.auditLog },
    },
    {
      intent: 'staff-profile',
      question: 'تعديل بياناتي',
      keywords: ['عدل', 'ملف الشخصي', 'بروفايل', 'بياناتي', 'غير كلمه'],
      text: 'من «الملف الشخصي» تعدّل اسمك وجوالك وبريدك، وتغيّر كلمة المرور.',
      link: { label: 'الملف الشخصي', to: ADMIN_LINKS.profile },
    },
  ],
}

// «كل الأسئلة», grouped, per role; each item is an intent answered by answerFor
export const MENU = {
  public: [
    { title: 'الحساب', intents: ['register', 'login', 'forgot', 'suspended'] },
    { title: 'تقديم شكوى', intents: ['submit', 'types', 'photos', 'location', 'area', 'edit-complaint'] },
    { title: 'المتابعة', intents: ['track', 'statuses', 'time', 'notifications', 'rejected', 'appeal'] },
    { title: 'عام', intents: ['contact', 'emergency', 'privacy', 'about'] },
  ],
  citizen: [
    { title: 'شكاواي', intents: ['my-open', 'track', 'statuses', 'time', 'notifications', 'rejected', 'appeal'] },
    { title: 'تقديم شكوى', intents: ['submit', 'types', 'photos', 'location', 'area', 'edit-complaint'] },
    { title: 'حسابي', intents: ['profile', 'forgot', 'privacy'] },
    { title: 'عام', intents: ['contact', 'emergency', 'about'] },
  ],
  officer: [
    { title: 'شغلي', intents: ['officer-today', 'my-list', 'update', 'return', 'notes', 'late-meaning'] },
    { title: 'عام', intents: ['track', 'statuses', 'staff-notifications', 'staff-profile', 'contact', 'emergency'] },
  ],
  admin: [
    { title: 'اليوم', intents: ['admin-daily'] },
    { title: 'الشكاوى', intents: ['assign', 'filters', 'reject', 'close', 'appeals', 'map'] },
    { title: 'النظام', intents: ['departments', 'accounts', 'reports', 'audit'] },
    { title: 'عام', intents: ['track', 'statuses', 'staff-profile', 'contact', 'emergency'] },
  ],
}

// Names of the menu items that are not written answers
const SPECIAL_QUESTIONS = {
  track: 'تتبع شكوى برقمها',
  'my-open': 'شكاواي المفتوحة',
  'officer-today': 'شو عندي اليوم؟',
  'admin-daily': 'ملخص اليوم',
}

const ASK_NUMBER = 'أكيد! 🔎 اكتب لي رقم الشكوى، مثل CMP-004817، أو أرقامه فقط مثل 4817.'
const FALLBACK = 'ما فهمت عليك تمامًا 🙈\nممكن تكتبها بكلمات تانية؟ أو اختار من هون 👇'

const isStaff = (role) => role === 'officer' || role === 'admin'

// A friendly start for written answers; everyday talk, emergency and lists keep their own words
const WARM = ['أكيد 😊', 'تكرم عينك 🌿', 'من عيوني 🌷', 'بكل سرور ✨', 'ولا يهمك 👌']
const pick = (list) => list[Math.floor(Math.random() * list.length)]

// The words of a reply: one of its versions, with a friendly start when it is a written answer
export function say(reply) {
  const text = Array.isArray(reply.text) ? pick(reply.text) : reply.text
  return reply.question && !reply.plain ? `${pick(WARM)}\n${text}` : text
}

// The answers a role can get: its work answers first, then the shared ones
const answersFor = (role) => [...(STAFF_FAQ[role] ?? []), ...FAQ.filter((item) => !isStaff(role) || item.staff)]

// The name of a menu item, e.g. register → «كيف أنشئ حسابًا؟»
export const questionOf = (intent, role) => SPECIAL_QUESTIONS[intent] ?? answersFor(role).find((item) => item.intent === intent)?.question ?? intent

// Arabic-Indic digits to Latin, so «٤٨١٧» reads as 4817
const latinDigits = (text) => text.replace(/[٠-٩]/g, (digit) => '٠١٢٣٤٥٦٧٨٩'.indexOf(digit))

// «CMP-004817», «cmp 4817» or «4817» → «CMP-004817»; null when the message has no number
export function findComplaintId(text) {
  const match = latinDigits(text).match(/(?:cmp[\s-]*)?(\d{1,6})/i)
  return match ? `CMP-${match[1].padStart(6, '0')}` : null
}

// What the user wants, in this order: tracking, a staff answer, an early answer, a shared answer, their own data, the tracking number
export function replyFor(text, role = 'public') {
  const clean = normalizeArabic(latinDigits(text))
  const id = findComplaintId(clean)
  const asksTracking = /شكوتي|شكواي|تتبع|تابع|شو صار|وين وصلت/.test(clean)
  // A number is a complaint id only after «CMP», alone in the message, or with a tracking word
  if (id && (clean.includes('cmp') || !/\p{L}/u.test(clean) || asksTracking)) return { intent: 'track', id }
  const hasWord = ({ keywords }) => keywords.some((word) => clean.includes(word))
  const staffMatch = STAFF_FAQ[role]?.find(hasWord)
  if (staffMatch) return staffMatch
  const answers = answersFor(role)
  const earlyMatch = answers.find((item) => item.early && hasWord(item))
  if (earlyMatch) return earlyMatch
  const match = answers.find(hasWord)
  if (match) return match
  if (ROLE_WORDS[role]?.pattern.test(clean)) return { intent: ROLE_WORDS[role].intent }
  if (asksTracking) return { intent: 'ask-number', text: ASK_NUMBER }
  return { intent: 'fallback', text: FALLBACK, quick: true }
}

// The answer of a button or a menu item
export function answerFor(intent, role = 'public') {
  if (intent === 'track') return { intent: 'ask-number', text: ASK_NUMBER }
  if (DATA_INTENTS.includes(intent)) return { intent }
  return answersFor(role).find((item) => item.intent === intent) ?? { intent: 'fallback', text: FALLBACK, quick: true }
}

// The reply to a tracked complaint, or to a number that matches none
export function trackText(id, complaint, role = 'public') {
  if (!complaint) return { intent: 'not-found', text: `ما لقيت شكوى بالرقم ${id} 🤔\nتأكد من الرقم وجرّب مرة تانية.` }
  const { title, status, createdAt } = complaint
  return {
    intent: 'tracked',
    text: `لقيتها! 🎯 الشكوى ${id} «${title}»، حالتها الآن: ${STATUS_LABELS[status] ?? status}.`,
    card: { id, title, status, date: formatDate(createdAt, DATE_ONLY) },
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
  if (!complaints.length) return { text: 'ما عندك شكاوى مفتوحة الآن 👌 كل شي تمام!', link: { label: 'تقديم شكوى', to: CITIZEN_LINKS.newComplaint } }
  return {
    text: `هي شكاواك المفتوحة (${complaints.length}) 👇`,
    items: complaints.map(({ id, title, status }) => ({ id, title, status })),
    link: { label: 'شكاواي', to: CITIZEN_LINKS.complaints },
  }
}

// Officer: their open complaints, the nearest due date first
export function officerText({ open, late, first }) {
  if (!open) return { text: 'ما عندك شكاوى مفتوحة اليوم 👌 يعطيك العافية!' }
  return {
    text: late ? 'هذا ملخص شغلك اليوم 👇 ابدأ بالمتأخرة.' : 'هذا ملخص شغلك اليوم 👇 كل شي ضمن المهلة، برافو!',
    stats: [
      { label: 'مفتوحة', value: open },
      { label: 'متأخرة', value: late, alert: late > 0 },
    ],
    items: first.map(({ id, title, dueDate }) => ({ id, title, note: dueText(dueDate), alert: daysLeft(dueDate) < 0 })),
    link: { label: 'الشكاوى المسندة إليّ', to: ROLE_LINKS.officer.complaints },
  }
}

// Admin: today's picture of the whole system
export function adminText({ newToday, waiting, late, appealsToday, byDepartment }) {
  return {
    text: 'هذا ملخص النظام اليوم 👇',
    stats: [
      { label: 'جديدة اليوم', value: newToday },
      { label: 'بانتظار الإسناد', value: waiting },
      { label: 'متأخرة', value: late, alert: late > 0 },
      { label: 'اعتراضات اليوم', value: appealsToday },
    ],
    title: 'المفتوحة حسب القسم',
    items: byDepartment.map(({ name, open }) => ({ title: name, note: `${open} مفتوحة` })),
    link: { label: 'إدارة الشكاوى', to: ROLE_LINKS.admin.complaints },
  }
}
