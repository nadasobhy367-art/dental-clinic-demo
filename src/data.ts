export const WHATSAPP_NUMBER = '201000000000'

export const CLINIC = {
  name: 'عيادة د. مريم عبد الحميد',
  shortName: 'عيادة د. مريم',
  tagline: 'طب وتجميل الأسنان',
  area: 'الزقازيق، الشرقية',
  phoneDisplay: '٠١٠ ٠٠٠٠ ٠٠٠٠',
  address: 'شارع الجيش، فوق صيدلية النور، الزقازيق، الشرقية',
  landmark: '٥ دقايق من ميدان الزقازيق — فيه مواقف قدام العيادة.',
  instagram: 'https://www.instagram.com/',
}

export const TEL_URL = `tel:+${WHATSAPP_NUMBER}`

export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('عيادة أسنان الزقازيق الشرقية')

export const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export type Service = {
  id: string
  title: string
  desc: string
  duration: string
  icon: 'tooth' | 'sparkles' | 'braces' | 'implant' | 'baby' | 'check'
}

export const SERVICES: Service[] = [
  {
    id: 'checkup',
    title: 'كشف وتشخيص',
    desc: 'كشف كامل وأشعة رقمية، وتشخيص واضح مكتوب قبل أي علاج.',
    duration: '٢٠ دقيقة',
    icon: 'check',
  },
  {
    id: 'filling',
    title: 'حشو وعلاج عصب',
    desc: 'حشو تجميلي بلون السن، وعلاج عصب في جلسة واحدة في أغلب الحالات.',
    duration: '٤٥–٦٠ دقيقة',
    icon: 'tooth',
  },
  {
    id: 'cleaning',
    title: 'تنظيف وتبييض',
    desc: 'إزالة الجير والتصبغات، وتبييض بالليزر من غير حساسية.',
    duration: '٤٠ دقيقة',
    icon: 'sparkles',
  },
  {
    id: 'ortho',
    title: 'تقويم الأسنان',
    desc: 'تقويم معدني أو شفاف، بخطة علاج ومتابعة شهرية لحد ما تخلص.',
    duration: 'متابعة شهرية',
    icon: 'braces',
  },
  {
    id: 'implant',
    title: 'زراعة الأسنان',
    desc: 'زراعة بغرسات ألمانية وأشعة مقطعية، بعد كشف وتحليل العظم.',
    duration: 'من ساعة لساعتين',
    icon: 'implant',
  },
  {
    id: 'kids',
    title: 'أسنان الأطفال',
    desc: 'جلسات هادية للأطفال، وتوعية بالتفريش من غير خوف ولا صراخ.',
    duration: '٢٥ دقيقة',
    icon: 'baby',
  },
]

export const HOURS = [
  { day: 'السبت', time: '٤ العصر — ١٠ بالليل', weekday: 6 },
  { day: 'الأحد', time: '٤ العصر — ١٠ بالليل', weekday: 0 },
  { day: 'الاثنين', time: '٤ العصر — ١٠ بالليل', weekday: 1 },
  { day: 'الثلاثاء', time: '٤ العصر — ١٠ بالليل', weekday: 2 },
  { day: 'الأربعاء', time: '٤ العصر — ١٠ بالليل', weekday: 3 },
  { day: 'الخميس', time: '٤ العصر — ١٠ بالليل', weekday: 4 },
  { day: 'الجمعة', time: 'مغلق', weekday: 5 },
]

export const STATS = [
  { value: '١٢', label: 'سنة خبرة' },
  { value: '+٢٠٠٠', label: 'حالة اتعالجت' },
  { value: '٤.٩', label: 'تقييم على جوجل' },
  { value: '٦', label: 'أيام في الأسبوع' },
]

export const WHY = [
  {
    title: 'تعقيم كامل',
    desc: 'أدوات لكل مريض، وتقفيل وتعقيم في أوتوكلاف بعد كل حالة. المريض يشوف كل حاجة بتتفتح قدامه.',
    icon: 'shield' as const,
  },
  {
    title: 'سعر معلوم قبل ما تبدأ',
    desc: 'بنقولك التكلفة والخطة قبل الجلوس على الكرسي، من غير أي مفاجأة في الآخر.',
    icon: 'price' as const,
  },
  {
    title: 'ميعاد بيتحترم',
    desc: 'الحجز بميعاد محدد، ومتوسط الانتظار أقل من ١٠ دقايق. مفيش «استنى شوية» كل مرة.',
    icon: 'clock' as const,
  },
  {
    title: 'متابعة بعد الجلسة',
    desc: 'بنبعتلك على واتساب نسأل عليك بعد الجلسة، ولو حصل أي حاجة إحنا موجودين.',
    icon: 'chat' as const,
  },
]

export const TESTIMONIALS = [
  {
    name: 'منة ع.',
    meta: 'زراعة ضرس — نوفمبر ٢٠٢٦',
    text: 'كنت خايفة من الزراعة جدًا، بس د. مريم شرحتلي كل خطوة وقاست السعر قدامي قبل ما نبدأ. الجلسة كانت أهدى بكتير من اللي تخيلته.',
  },
  {
    name: 'أحمد س.',
    meta: 'حشو وعلاج عصب — أكتوبر ٢٠٢٦',
    text: 'دخلت بوجع جامد وطلعت ماشي عادي في نفس اليوم. الميعاد كان مكتوب ٧، دخلت ٧ وربع. ده حاجة مش بتشوفها كتير.',
  },
  {
    name: 'هبة م.',
    meta: 'أسنان أطفال — ديسمبر ٢٠٢٦',
    text: 'ابني كان بيعيّط من دكاترة الأسنان. هنا خلّته يضحك ويدخل لوحده. بقى يسألني إمتى هنروح تاني.',
  },
]
