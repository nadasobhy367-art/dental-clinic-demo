import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  Baby,
  Check,
  ChevronLeft,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react'
import BookingModal from './BookingModal'
import {
  CLINIC,
  HOURS,
  MAPS_URL,
  SERVICES,
  STATS,
  TEL_URL,
  TESTIMONIALS,
  WHY,
  type Service,
} from './data'

const asset = (p: string) => import.meta.env.BASE_URL + p

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' },
    )
    els.forEach((el) => io.observe(el))
    const fallback = window.setTimeout(() => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-visible')
      })
    }, 1200)
    return () => {
      io.disconnect()
      window.clearTimeout(fallback)
    }
  }, [])
}

function ToothIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M8.6 3.6c-2.1 0-3.7 1.5-3.7 3.9 0 1.5.6 2.3.9 3.6.3 1.4.4 2.9.8 4.7.3 1.2.7 2.9 1.7 2.9 1.1 0 .9-2.7 1.4-4.2.4-1 1-1.6 2.3-1.6s1.9.6 2.3 1.6c.5 1.5.3 4.2 1.4 4.2 1 0 1.4-1.7 1.7-2.9.4-1.8.5-3.3.8-4.7.3-1.3.9-2.1.9-3.6 0-2.4-1.6-3.9-3.7-3.9-1.2 0-1.9.7-2.7.7s-1.5-.7-2.7-.7Z" />
    </svg>
  )
}

function BracesIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 9h18M3 15h18" />
      <rect x="5.5" y="6.6" width="4" height="4.8" rx="1.2" />
      <rect x="14.5" y="6.6" width="4" height="4.8" rx="1.2" />
      <rect x="5.5" y="12.6" width="4" height="4.8" rx="1.2" />
      <rect x="14.5" y="12.6" width="4" height="4.8" rx="1.2" />
    </svg>
  )
}

function ImplantIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M8 3.5h8l-1.2 3.2H9.2L8 3.5Z" />
      <path d="M9.6 6.7h4.8v10.4a2.4 2.4 0 0 1-4.8 0V6.7Z" />
      <path d="M9.6 10.2h4.8M9.6 13.2h4.8M9.6 16.2h4.8" />
    </svg>
  )
}

function InstagramIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

function ServiceIcon({ icon, className = '' }: { icon: Service['icon']; className?: string }) {
  if (icon === 'tooth') return <ToothIcon className={className} />
  if (icon === 'braces') return <BracesIcon className={className} />
  if (icon === 'implant') return <ImplantIcon className={className} />
  if (icon === 'sparkles') return <Sparkles className={className} />
  if (icon === 'baby') return <Baby className={className} />
  return <Check className={className} />
}

function WhyIcon({ icon, className = '' }: { icon: string; className?: string }) {
  if (icon === 'shield') return <ShieldCheck className={className} />
  if (icon === 'price') return <Star className={className} />
  if (icon === 'clock') return <Clock className={className} />
  return <MessageCircle className={className} />
}

function DemoBar() {
  return (
    <div className="bg-sand/80 text-[#7A5426]">
      <div className="container-x flex items-center justify-center gap-2 py-2 text-center text-[11.5px] leading-5 sm:text-[12px]">
        <span className="hidden rounded-full bg-[#7A5426]/10 px-2 py-0.5 font-semibold sm:inline">
          نسخة تجريبية
        </span>
        <span>الموقع ده عرض تصميم — العيادة والأسماء والأرقام هنا وهمية ومش حقيقية. الصور للتوضيح فقط ومش لأطباء العيادة.</span>
      </div>
    </div>
  )
}

function Header({ onBook }: { onBook: () => void }) {
  const [menu, setMenu] = useState(false)
  const links = [
    { href: '#services', label: 'الخدمات' },
    { href: '#about', label: 'عن العيادة' },
    { href: '#reviews', label: 'آراء المرضى' },
    { href: '#visit', label: 'المواعيد والموقع' },
  ]
  return (
    <header className="sticky top-0 z-40 border-b border-ink/[.06] bg-cream/85 backdrop-blur-md">
      <div className="container-x flex h-[68px] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand text-white shadow-soft">
            <ToothIcon className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold text-ink">{CLINIC.shortName}</span>
            <span className="block text-[11px] font-medium text-muted">{CLINIC.tagline}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13.5px] font-medium text-ink/75 transition hover:text-brand"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={onBook} className="btn-primary hidden px-5 py-2.5 text-[13.5px] sm:inline-flex">
            <MessageCircle className="h-4 w-4" />
            احجز ميعاد
          </button>
          <button
            onClick={() => setMenu((v) => !v)}
            aria-label="القائمة"
            aria-expanded={menu}
            className="grid h-10 w-10 place-items-center rounded-xl border border-ink/10 text-ink md:hidden"
          >
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menu && (
        <div className="border-t border-ink/[.06] bg-cream md:hidden">
          <div className="container-x flex flex-col py-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenu(false)}
                className="border-b border-ink/[.05] py-3 text-[14px] font-medium text-ink/80 last:border-0"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

function Hero({ onBook }: { onBook: () => void }) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-18%] h-[460px] w-[460px] rounded-full bg-mint/70 blur-3xl" />
        <div className="absolute top-40 left-[-18%] h-[400px] w-[400px] rounded-full bg-sand/80 blur-3xl" />
      </div>

      <div className="container-x grid items-center gap-10 pb-14 pt-9 sm:pb-20 sm:pt-14 lg:grid-cols-[1.04fr_.96fr] lg:gap-14">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/70 px-3.5 py-1.5 text-[12px] font-medium text-brand">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand/50" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
            </span>
            بنستقبل حجوزات النهاردة — {CLINIC.area}
          </span>

          <h1 className="mt-5 text-[33px] font-bold leading-[1.24] text-ink sm:text-[44px] lg:text-[52px]">
            ابتسامة مرتاحة
            <br />
            <span className="relative inline-block pb-1.5 text-brand">
              تبدأ بموعد واحد
              <svg
                aria-hidden
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute bottom-0 right-0 h-2.5 w-full text-gold/60"
                fill="none"
              >
                <path d="M2 8c40-6 100-7 196-3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-[15px] leading-[2] text-muted">
            كشف وتشخيص، حشو وعلاج عصب، تقويم وزراعة، وتنظيف وتبييض — بأجهزة حديثة وتعقيم كامل.
            اختار الخدمة وابعتلنا على واتساب، وهنأكدلك الميعاد في نفس اليوم.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={onBook} className="btn-primary">
              <MessageCircle className="h-[18px] w-[18px]" />
              احجز موعدك على واتساب
            </button>
            <a href="#services" className="btn-ghost">
              شوف الخدمات
              <ChevronLeft className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12.5px] text-muted">
            <span className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-gold text-gold" />
              <b className="font-semibold text-ink">٤.٩</b> على جوجل
            </span>
            <span className="hidden h-4 w-px bg-ink/10 sm:block" />
            <span>
              <b className="font-semibold text-ink">+٢٠٠٠</b> حالة
            </span>
            <span className="hidden h-4 w-px bg-ink/10 sm:block" />
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-brand" />
              تعقيم بمعايير عالمية
            </span>
          </div>
        </div>

        <div className="reveal relative">
          <div className="overflow-hidden rounded-[32px] bg-mint/40 shadow-lift ring-1 ring-ink/[.06] sm:rounded-[36px]">
            <img
              src={asset('img/hero.jpg')}
              alt="غرفة العلاج في العيادة"
              width={900}
              height={601}
              fetchPriority="high"
              className="h-full w-full object-cover"
              style={{ aspectRatio: '4 / 3' }}
            />
          </div>

          <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lift ring-1 ring-ink/[.06] backdrop-blur sm:right-6">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-mint text-brand">
              <Clock className="h-[18px] w-[18px]" />
            </span>
            <span className="leading-tight">
              <span className="block text-[11px] text-muted">أقرب ميعاد متاح</span>
              <span className="block text-[13.5px] font-semibold text-ink">النهاردة ٦:٣٠ م</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services({ onBook }: { onBook: (service: string) => void }) {
  return (
    <section id="services" className="border-y border-ink/[.06] bg-white py-16 sm:py-24">
      <div className="container-x">
        <div className="reveal max-w-2xl">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            الخدمات
          </span>
          <h2 className="h2">كل اللي محتاجه سنانك في مكان واحد</h2>
          <p className="lead">
            من الكشف الأول لحد الزراعة. بنشرحلك المشكلة والخطة والسعر قبل ما نبدأ، وبتعرف كل خطوة
            بتاخد وقت قد إيه.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article
              key={s.id}
              className="reveal group flex flex-col rounded-3xl border border-ink/[.07] bg-cream/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/20 hover:bg-white hover:shadow-soft"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mint text-brand transition group-hover:bg-brand group-hover:text-white">
                <ServiceIcon icon={s.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-[16.5px] font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 flex-1 text-[13.5px] leading-[1.9] text-muted">{s.desc}</p>
              <div className="mt-5 flex items-center justify-between border-t border-ink/[.07] pt-4">
                <span className="flex items-center gap-1.5 text-[12px] text-muted">
                  <Clock className="h-3.5 w-3.5" />
                  {s.duration}
                </span>
                <button
                  onClick={() => onBook(s.title)}
                  className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand transition hover:gap-2"
                >
                  احجز
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Doctor() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
        <div className="reveal relative order-1 lg:order-none">
          <div className="overflow-hidden rounded-[32px] bg-mint/50 shadow-lift ring-1 ring-ink/[.06] sm:rounded-[36px]">
            <img
              src={asset('img/doctor.jpg')}
              alt="د. مريم عبد الحميد"
              width={875}
              height={1313}
              loading="lazy"
              className="h-full w-full object-cover object-top"
              style={{ aspectRatio: '4 / 5' }}
            />
          </div>
          <div className="absolute -bottom-4 left-3 rounded-2xl bg-white/95 px-4 py-2.5 shadow-lift ring-1 ring-ink/[.06] backdrop-blur sm:left-5">
            <span className="block text-[10.5px] text-muted">عضو</span>
            <span className="block text-[12.5px] font-semibold text-ink">نقابة أطباء الأسنان</span>
          </div>
        </div>

        <div className="reveal">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            عن العيادة
          </span>
          <h2 className="h2">د. مريم عبد الحميد</h2>
          <p className="mt-1.5 text-[13.5px] font-medium text-brand">
            بكالوريوس طب وجراحة الفم والأسنان — جامعة الزقازيق
          </p>
          <p className="mt-5 text-[14.5px] leading-[2] text-muted">
            ١٢ سنة في علاج وتجميل الأسنان. بدأت في المستشفى الجامعي، وفتحت العيادة في الزقازيق سنة
            ٢٠١٧. الشغل كله قايم على حاجة واحدة: إن المريض يفهم مشكلته وخياراته والسعر قبل ما يقعد
            على الكرسي.
          </p>

          <ul className="mt-6 space-y-3">
            {[
              'دبلومة زراعة الأسنان — جامعة عين شمس',
              'شهادة في التعقيم ومكافحة العدوى',
              'متخصصة في علاج أسنان الأطفال والخوف من الدكتور',
              'متابعة على واتساب بعد كل جلسة',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-7 text-ink/80">
                <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mint text-brand">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <blockquote className="mt-7 rounded-2xl border-r-[3px] border-gold/70 bg-white/70 px-5 py-4 text-[14px] leading-8 text-ink/80">
            «مش هعمل حاجة من غير ما تعرف ليه، وبكام.»
          </blockquote>
        </div>
      </div>
    </section>
  )
}

function Why() {
  return (
    <section className="pb-16 sm:pb-24">
      <div className="container-x">
        <div className="reveal overflow-hidden rounded-[32px] bg-brand px-6 py-12 text-white sm:rounded-[40px] sm:px-12 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-mint">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                ليه العيادة دي
              </span>
              <h2 className="mt-3 text-[26px] font-bold leading-[1.35] sm:text-[32px]">
                الناس بترجع تاني،
                <br />
                والسبب مش الإعلانات
              </h2>
              <p className="mt-4 max-w-sm text-[13.5px] leading-[1.95] text-mint/90">
                أربع حاجات بنعملها كل يوم، وبتفرق أكتر من أي حاجة تانية.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-5 border-t border-white/15 pt-6">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <div className="text-[24px] font-bold leading-none">{s.value}</div>
                    <div className="mt-1.5 text-[11.5px] text-mint/80">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {WHY.map((w) => (
                <div
                  key={w.title}
                  className="rounded-2xl border border-white/10 bg-white/[.06] p-5 backdrop-blur-sm"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-mint">
                    <WhyIcon icon={w.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3.5 text-[14.5px] font-semibold">{w.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-[1.9] text-mint/80">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section id="reviews" className="border-y border-ink/[.06] bg-white py-16 sm:py-24">
      <div className="container-x">
        <div className="reveal max-w-2xl">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            آراء المرضى
          </span>
          <h2 className="h2">الناس بتقول إيه</h2>
          <p className="lead">تقييمات حقيقية من مرضى زاروا العيادة في آخر ٣ شهور.</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="reveal flex flex-col rounded-3xl border border-ink/[.07] bg-cream/50 p-6"
            >
              <div className="flex gap-0.5 text-gold">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-gold" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-[13.5px] leading-[2] text-ink/80">
                {t.text}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-ink/[.07] pt-4">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand/10 text-[12.5px] font-bold text-brand">
                  {t.name.slice(0, 1)}
                </span>
                <span className="leading-tight">
                  <span className="block text-[13px] font-semibold text-ink">{t.name}</span>
                  <span className="block text-[11px] text-muted">{t.meta}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Visit() {
  const today = new Date().getDay()
  return (
    <section id="visit" className="py-16 sm:py-24">
      <div className="container-x">
        <div className="reveal max-w-2xl">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            المواعيد والموقع
          </span>
          <h2 className="h2">إمتى وفين تلاقينا</h2>
        </div>

        <div className="mt-9 grid gap-4 lg:grid-cols-2">
          <div className="reveal card">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-mint text-brand">
                <Clock className="h-[18px] w-[18px]" />
              </span>
              <h3 className="text-[15px] font-semibold text-ink">مواعيد العمل</h3>
            </div>
            <ul className="mt-4 divide-y divide-ink/[.06]">
              {HOURS.map((h) => {
                const isToday = h.weekday === today
                const closed = h.time === 'مغلق'
                return (
                  <li
                    key={h.day}
                    className={`flex items-center justify-between py-2.5 text-[13px] ${
                      isToday ? 'font-semibold text-ink' : 'text-ink/70'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {h.day}
                      {isToday && (
                        <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-semibold text-brand">
                          النهاردة
                        </span>
                      )}
                    </span>
                    <span className={closed ? 'text-muted/70' : 'text-ink/80'}>{h.time}</span>
                  </li>
                )
              })}
            </ul>
            <p className="mt-4 rounded-xl bg-cream px-3.5 py-2.5 text-[11.5px] leading-6 text-muted">
              آخر ميعاد ٩:٣٠ بالليل. الحجز مسبقًا أفضل عشان مفيش انتظار.
            </p>
          </div>

          <div className="reveal card flex flex-col">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-mint text-brand">
                <MapPin className="h-[18px] w-[18px]" />
              </span>
              <h3 className="text-[15px] font-semibold text-ink">العنوان</h3>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl">
              <img
                src={asset('img/clinic.jpg')}
                alt="كشف الأشعة داخل العيادة"
                width={1100}
                height={825}
                loading="lazy"
                className="h-40 w-full object-cover"
              />
            </div>

            <p className="mt-4 text-[14px] font-medium leading-7 text-ink">{CLINIC.address}</p>
            <p className="mt-1 text-[12.5px] leading-6 text-muted">{CLINIC.landmark}</p>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1 py-3 text-[13.5px]">
                <MapPin className="h-4 w-4" />
                افتح على الخريطة
              </a>
              <a href={TEL_URL} className="btn-ghost flex-1 py-3 text-[13.5px]">
                <Phone className="h-4 w-4" />
                اتصل بالعيادة
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FinalCta({ onBook }: { onBook: () => void }) {
  return (
    <section className="pb-20 sm:pb-24">
      <div className="container-x">
        <div className="reveal grid overflow-hidden rounded-[32px] border border-ink/[.07] bg-white shadow-soft sm:rounded-[36px] lg:grid-cols-[1.1fr_.9fr]">
          <div className="p-7 sm:p-10">
            <h2 className="text-[24px] font-bold leading-[1.35] text-ink sm:text-[30px]">
              محتاج ميعاد؟
              <br />
              ابعتلنا اسمك ورقمك، وإحنا نكمل.
            </h2>
            <p className="mt-3 max-w-md text-[13.5px] leading-[1.95] text-muted">
              اختار الخدمة، اكتب رقمك، وهنجهزلك رسالة واتساب جاهزة فيها كل حاجة. الرد في خلال ساعة
              في مواعيد العمل.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button onClick={onBook} className="btn-primary">
                <MessageCircle className="h-[18px] w-[18px]" />
                احجز على واتساب
              </button>
              <a href={TEL_URL} className="btn-ghost">
                <Phone className="h-4 w-4" />
                {CLINIC.phoneDisplay}
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-[12px] text-muted">
              <span className="flex items-center gap-1.5">
                <InstagramIcon className="h-4 w-4" />
                <a href={CLINIC.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                  إنستجرام العيادة
                </a>
              </span>
            </div>
          </div>
          <div className="relative min-h-[220px] lg:min-h-full">
            <img
              src={asset('img/smile.jpg')}
              alt="ابتسامة بعد التنظيف والتبييض"
              width={1100}
              height={733}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-white/20" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-ink/[.07] bg-cream pb-24 pt-10 md:pb-10">
      <div className="container-x">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white">
                <ToothIcon className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[14px] font-bold text-ink">{CLINIC.shortName}</span>
                <span className="block text-[11px] text-muted">{CLINIC.tagline}</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[12px] leading-6 text-muted">
              {CLINIC.address}
              <br />
              {CLINIC.phoneDisplay}
            </p>
          </div>

          <div className="text-[12px] leading-7 text-muted">
            <p className="font-semibold text-ink">تنبيه</p>
            <p className="max-w-xs">
              الموقع ده نموذج تجريبي لعرض التصميم. اسم العيادة والدكتورة والتقييمات والأرقام كلها
              وهمية. الصور المعروضة للتوضيح فقط ومش لأطباء العيادة.
            </p>
          </div>

          <div className="text-[12px] leading-7 text-muted">
            <p className="font-semibold text-ink">التصميم والتطوير</p>
            <a
              href="https://nadasobhy367-art.github.io/portfolio/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand"
            >
              ندى صبحي
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-ink/[.07] pt-5 text-[11px] text-muted/80">
          © ٢٠٢٦ — نموذج تجريبي. كل الحقوق محفوظة لأصحابها.
        </div>
      </div>
    </footer>
  )
}

function MobileBar({ onBook }: { onBook: () => void }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/[.08] bg-white/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden">
      <div className="flex gap-2">
        <button onClick={onBook} className="btn-primary flex-1 py-3 text-[14px]">
          <MessageCircle className="h-[18px] w-[18px]" />
          احجز على واتساب
        </button>
        <a
          href={TEL_URL}
          aria-label="اتصل بالعيادة"
          className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full border border-ink/10 text-ink"
        >
          <Phone className="h-[18px] w-[18px]" />
        </a>
      </div>
    </div>
  )
}

export default function App() {
  const [booking, setBooking] = useState<{ open: boolean; service?: string }>({ open: false })
  useReveal()

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('book')) {
      setBooking({ open: true })
    }
  }, [])

  return (
    <div className="min-h-screen bg-cream">
      <DemoBar />
      <Header onBook={() => setBooking({ open: true })} />
      <main>
        <Hero onBook={() => setBooking({ open: true })} />
        <Services onBook={(service) => setBooking({ open: true, service })} />
        <Doctor />
        <Why />
        <Testimonials />
        <Visit />
        <FinalCta onBook={() => setBooking({ open: true })} />
      </main>
      <Footer />
      <MobileBar onBook={() => setBooking({ open: true })} />
      <BookingModal
        open={booking.open}
        initialService={booking.service}
        onClose={() => setBooking({ open: false })}
      />
    </div>
  )
}
