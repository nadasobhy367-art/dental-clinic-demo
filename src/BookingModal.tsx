import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, Copy, MessageCircle, X } from 'lucide-react'
import { SERVICES, waLink } from './data'

type Props = { open: boolean; initialService?: string; onClose: () => void }

const DAYS = ['النهاردة', 'بكرة', 'خلال الأسبوع ده', 'مش متأكد لسه']

export default function BookingModal({ open, initialService, onClose }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState(initialService ?? SERVICES[0].title)
  const [day, setDay] = useState(DAYS[0])
  const [notes, setNotes] = useState('')
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})

  useEffect(() => {
    if (!open) return
    setSent(false)
    setCopied(false)
    setErrors({})
    if (initialService) setService(initialService)
  }, [open, initialService])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  const message = useMemo(
    () =>
      [
        'حجز موعد جديد',
        `الاسم: ${name.trim()}`,
        `الموبايل: ${phone.trim()}`,
        `الخدمة: ${service}`,
        `اليوم المفضل: ${day}`,
        notes.trim() ? `ملاحظات: ${notes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
    [name, phone, service, day, notes],
  )

  const validate = () => {
    const e: { name?: string; phone?: string } = {}
    if (name.trim().length < 2) e.name = 'اكتب اسمك بالكامل'
    const digits = phone.replace(/\D/g, '')
    if (!/^01[0125]\d{8}$/.test(digits))
      e.phone = 'الرقم لازم يبدأ بـ 010 أو 011 أو 012 أو 015 ويكون 11 رقم'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setSent(true)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <button
        aria-label="إغلاق"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-ink/50 backdrop-blur-[3px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className="relative max-h-[93vh] w-full overflow-y-auto rounded-t-[28px] bg-white px-5 pb-7 pt-4 shadow-lift sm:max-w-lg sm:rounded-[28px] sm:px-7 sm:pt-6"
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-ink/10 sm:hidden" />
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="booking-title" className="text-[19px] font-bold text-ink">
              {sent ? 'رسالتك جاهزة' : 'احجز ميعادك على واتساب'}
            </h2>
            <p className="mt-1 text-[12.5px] leading-6 text-muted">
              {sent
                ? 'دوس على الزرار، وواتساب هيفتح والرسالة مكتوبة. ابعت وبس.'
                : 'املا البيانات، وإحنا هنجهزلك رسالة واتساب فيها كل حاجة.'}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="إغلاق"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/10 text-muted transition hover:bg-cream hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {sent ? (
          <div className="mt-5">
            <div className="whitespace-pre-line rounded-2xl rounded-tr-md bg-[#DCF8C6] p-4 text-[13.5px] leading-7 text-[#0B2B1B] shadow-sm">
              {message}
            </div>
            <a
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-4 w-full"
            >
              <MessageCircle className="h-[18px] w-[18px]" />
              افتح واتساب وابعت الرسالة
            </a>
            <div className="mt-2 flex gap-2">
              <button onClick={copy} className="btn-ghost flex-1 py-3 text-[13.5px]">
                <Copy className="h-4 w-4" />
                {copied ? 'تم النسخ' : 'انسخ الرسالة'}
              </button>
              <button
                onClick={() => setSent(false)}
                className="btn-ghost flex-1 py-3 text-[13.5px]"
              >
                تعديل البيانات
              </button>
            </div>
            <p className="mt-4 text-center text-[11px] leading-5 text-muted/80">
              الرقم هنا رقم وهمي للعرض — في النسخة النهائية بيتغيّر لرقم العيادة.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-5 space-y-3.5">
            <div>
              <label className="label" htmlFor="bk-name">
                الاسم
              </label>
              <input
                id="bk-name"
                className="field"
                placeholder="مثال: منة محمد"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
              {errors.name && <p className="mt-1 text-[12px] text-red-600">{errors.name}</p>}
            </div>
            <div>
              <label className="label" htmlFor="bk-phone">
                رقم الموبايل
              </label>
              <input
                id="bk-phone"
                className="field text-left"
                dir="ltr"
                inputMode="tel"
                placeholder="01xxxxxxxxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel"
              />
              {errors.phone && <p className="mt-1 text-[12px] text-red-600">{errors.phone}</p>}
            </div>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="bk-service">
                  الخدمة
                </label>
                <div className="relative">
                  <select
                    id="bk-service"
                    className="field appearance-none pl-10"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                </div>
              </div>
              <div>
                <label className="label" htmlFor="bk-day">
                  اليوم المفضل
                </label>
                <div className="relative">
                  <select
                    id="bk-day"
                    className="field appearance-none pl-10"
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                  >
                    {DAYS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                </div>
              </div>
            </div>
            <div>
              <label className="label" htmlFor="bk-notes">
                ملاحظات <span className="font-normal text-muted/70">(اختياري)</span>
              </label>
              <textarea
                id="bk-notes"
                className="field min-h-[74px] resize-none"
                placeholder="مثال: عندي وجع في الضرس الشمال"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              <MessageCircle className="h-[18px] w-[18px]" />
              جهّز رسالة واتساب
            </button>
            <p className="text-center text-[11px] leading-5 text-muted/80">
              مفيش تسجيل ومفيش بيانات بتتخزن — الرسالة بتروح للعيادة على واتساب على طول.
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
