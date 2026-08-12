import { useEffect, useMemo, useState } from 'react'
import { Button, Icon, Pill } from '../lib/ui'
import { cx, fromKey, icsHref, longDate, money, nextDays, priceLabel, slotsFor } from '../lib/utils'
import { clinic, problems, sources, specialists, treatments } from '../data'

const STEPS = ['Zabieg', 'Termin', 'Potwierdzenie']

/* ————————————————————— Krok 1: problem i zabieg ————————————————————— */

function StepTreatment({ problem, setProblem, treatmentId, setTreatmentId }) {
  const [faqOpen, setFaqOpen] = useState(null)
  const list = treatments.filter((t) => t.problem === problem)

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[13px] text-mist">Z czym chce Pani/Pan pracować?</p>
        <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          {problems.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setProblem(p.id)
                setTreatmentId(null)
              }}
              className={cx(
                'shrink-0 rounded-full border px-4 py-2 text-[13px] transition-colors',
                problem === p.id
                  ? 'border-graphite bg-graphite text-porcelain'
                  : 'border-line bg-white/60 text-slate hover:border-mist'
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-px border border-line bg-line">
        {list.map((t) => {
          const selected = treatmentId === t.id
          return (
            <div key={t.id} className="bg-porcelain">
              <button
                onClick={() => setTreatmentId(t.id)}
                className={cx(
                  'flex w-full items-start gap-4 p-5 text-left transition-colors',
                  selected ? 'bg-linen/70' : 'hover:bg-linen/40'
                )}
              >
                <span
                  className={cx(
                    'mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors',
                    selected ? 'border-rose bg-rose text-white' : 'border-mist/60'
                  )}
                >
                  {selected && <Icon name="check" size={11} strokeWidth={2.4} />}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="display text-[1.15rem] text-graphite">{t.name}</span>
                    <span className="text-[13px] text-rose">{priceLabel(t)}</span>
                  </span>
                  <span className="mt-1.5 block text-[13px] leading-relaxed text-slate">
                    {t.short}
                  </span>
                  <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-mist">
                    <span className="inline-flex items-center gap-1.5">
                      <Icon name="clock" size={13} /> {t.duration} min
                    </span>
                    <span>{t.recovery}</span>
                    {t.deposit > 0 && (
                      <span className="text-clay">Zaliczka {money(t.deposit)}</span>
                    )}
                  </span>
                </span>
              </button>

              {/* FAQ zabiegu pokazywane przed rezerwacją — mniej powtarzalnych pytań w DM */}
              {selected && t.faq?.length > 0 && (
                <div className="fade border-t border-line bg-white/50 px-5 py-4">
                  <p className="eyebrow mb-3 text-mist">Zanim Pani zarezerwuje</p>
                  <div className="space-y-1">
                    {t.faq.map(([q, a], i) => (
                      <div key={q} className="border-b border-line/70 last:border-0">
                        <button
                          onClick={() => setFaqOpen(faqOpen === `${t.id}${i}` ? null : `${t.id}${i}`)}
                          className="flex w-full items-center justify-between gap-4 py-2.5 text-left"
                        >
                          <span className="text-[13px] text-graphite">{q}</span>
                          <Icon
                            name="chevron"
                            size={15}
                            className={cx(
                              'shrink-0 text-mist transition-transform',
                              faqOpen === `${t.id}${i}` && 'rotate-180'
                            )}
                          />
                        </button>
                        {faqOpen === `${t.id}${i}` && (
                          <p className="fade pb-3 text-[12.5px] leading-relaxed text-slate">{a}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ————————————————————— Krok 2: specjalista i termin ————————————————————— */

function StepSlot({ treatment, specialistId, setSpecialistId, dayKey, setDayKey, time, setTime }) {
  const days = useMemo(() => nextDays(10), [])
  const available = treatment?.doctorOnly ? specialists.filter((s) => s.doctor) : specialists
  const slots = useMemo(
    () => (specialistId && dayKey ? slotsFor(dayKey, specialistId, treatment?.duration || 45) : []),
    [specialistId, dayKey, treatment]
  )
  const free = slots.filter((s) => !s.taken).length

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[13px] text-mist">Kto poprowadzi wizytę?</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {available.map((s) => {
            const on = specialistId === s.id
            return (
              <button
                key={s.id}
                onClick={() => {
                  setSpecialistId(s.id)
                  setTime(null)
                }}
                className={cx(
                  'flex items-start gap-3 border p-4 text-left transition-colors',
                  on
                    ? 'border-graphite bg-graphite text-porcelain'
                    : 'border-line bg-white/50 hover:border-mist'
                )}
              >
                <span
                  className={cx(
                    'display flex h-10 w-10 shrink-0 items-center justify-center border text-[13px] tracking-widest',
                    on ? 'border-white/25 text-rose' : 'border-line text-rose'
                  )}
                >
                  {s.initials}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[13.5px]">{s.name}</span>
                  <span
                    className={cx('block text-[11.5px]', on ? 'text-porcelain/55' : 'text-mist')}
                  >
                    {s.focus}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
        {treatment?.doctorOnly && (
          <p className="mt-2 text-[12px] text-mist">
            Ten zabieg wykonuje lekarz — lista jest zawężona automatycznie.
          </p>
        )}
      </div>

      <div>
        <div className="flex items-baseline justify-between">
          <p className="text-[13px] text-mist">Data</p>
          <p className="text-[12px] text-mist">niedziele — nieczynne</p>
        </div>
        <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          {days.map((d) => {
            const on = dayKey === d.key
            return (
              <button
                key={d.key}
                onClick={() => {
                  setDayKey(d.key)
                  setTime(null)
                }}
                className={cx(
                  'w-16 shrink-0 border py-3 text-center transition-colors',
                  on
                    ? 'border-graphite bg-graphite text-porcelain'
                    : 'border-line bg-white/60 text-slate hover:border-mist'
                )}
              >
                <span className={cx('block text-[11px]', on ? 'text-porcelain/60' : 'text-mist')}>
                  {d.isToday ? 'dziś' : d.dayShort}
                </span>
                <span className="display block text-[1.3rem] leading-tight">{d.dayNum}</span>
                <span className={cx('block text-[10px]', on ? 'text-porcelain/50' : 'text-mist')}>
                  {d.monthShort}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between">
          <p className="text-[13px] text-mist">Godzina</p>
          {specialistId && dayKey && (
            <p className="text-[12px] text-mist">{free} wolnych terminów</p>
          )}
        </div>

        {!specialistId || !dayKey ? (
          <p className="mt-3 border border-dashed border-line px-4 py-6 text-center text-[13px] text-mist">
            Proszę wybrać specjalistę i datę.
          </p>
        ) : (
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {slots.map((s) => (
              <button
                key={s.label}
                disabled={s.taken}
                onClick={() => setTime(s.label)}
                className={cx(
                  'relative border py-2.5 text-[13.5px] transition-colors',
                  s.taken && 'cursor-not-allowed border-line/60 text-mist/40 line-through',
                  !s.taken && time === s.label && 'border-graphite bg-graphite text-porcelain',
                  !s.taken && time !== s.label && 'border-line bg-white/60 text-graphite hover:border-rose'
                )}
              >
                {s.label}
                {s.last && time !== s.label && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-rose px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-white">
                    ostatni
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/* ————————————————————— Krok 3: dane i zgody ————————————————————— */

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="block text-[12.5px] text-mist">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11.5px] text-mist">{hint}</span>}
    </label>
  )
}

const inputCls =
  'mt-1.5 w-full border border-line bg-white/70 px-3.5 py-2.5 text-[14px] text-graphite outline-none transition-colors placeholder:text-mist/70 focus:border-rose'

function StepDetails({ form, setForm }) {
  const set = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Imię i nazwisko">
          <input className={inputCls} value={form.name} onChange={set('name')} placeholder="Anna Kowalska" />
        </Field>
        <Field label="Telefon">
          <input
            className={inputCls}
            value={form.phone}
            onChange={set('phone')}
            placeholder="+48 600 000 000"
            inputMode="tel"
          />
        </Field>
      </div>

      <Field label="E-mail" hint="Na ten adres wyślemy potwierdzenie i zalecenia przed wizytą.">
        <input
          className={inputCls}
          value={form.email}
          onChange={set('email')}
          placeholder="anna@example.com"
          inputMode="email"
        />
      </Field>

      <Field
        label="Notatka do konsultacji — nieobowiązkowa"
        hint="Czego chce Pani uniknąć, na kiedy planuje Pani efekt, co Panią niepokoi."
      >
        <textarea
          className={cx(inputCls, 'min-h-[84px] resize-y')}
          value={form.note}
          onChange={set('note')}
          placeholder="Np. wesele za 6 tygodni, wolę efekt bardzo dyskretny."
        />
      </Field>

      <Field
        label="Leki, alergie, przeciwwskazania"
        hint="Informacja trafia wyłącznie do specjalisty prowadzącego wizytę."
      >
        <textarea
          className={cx(inputCls, 'min-h-[72px] resize-y')}
          value={form.contra}
          onChange={set('contra')}
          placeholder="Np. izotretynoina 2 lata temu, alergia na lidokainę, ciąża / karmienie."
        />
      </Field>

      <div className="space-y-3 border-t border-line pt-5">
        {[
          [
            'consent',
            'Wyrażam zgodę na przetwarzanie danych w celu obsługi rezerwacji i kontaktu w sprawie wizyty (RODO).',
            true,
          ],
          ['reminder', 'Chcę otrzymać przypomnienie SMS 24 godziny przed wizytą.', false],
        ].map(([key, label, required]) => (
          <label key={key} className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={form[key]}
              onChange={set(key)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#b8867c]"
            />
            <span className="text-[12.5px] leading-relaxed text-slate">
              {label}
              {required && <span className="text-rose"> *</span>}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}

/* ————————————————————— Podsumowanie boczne ————————————————————— */

function Summary({ treatment, specialist, dayKey, time, source }) {
  const rows = [
    ['Zabieg', treatment?.name || '—'],
    ['Specjalista', specialist?.name || '—'],
    ['Termin', dayKey && time ? `${longDate(fromKey(dayKey))}, ${time}` : '—'],
    ['Czas wizyty', treatment ? `${treatment.duration} min` : '—'],
    ['Koszt', treatment ? priceLabel(treatment) : '—'],
  ]
  return (
    <aside className="border border-line bg-white/60 p-5">
      <p className="eyebrow text-mist">Podsumowanie</p>
      <dl className="mt-4 space-y-3 text-[13px]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-b border-line/70 pb-3 last:border-0">
            <dt className="text-mist">{k}</dt>
            <dd className="text-right text-graphite">{v}</dd>
          </div>
        ))}
      </dl>

      {treatment?.deposit > 0 && (
        <div className="mt-4 border border-clay/30 bg-clay/5 p-3.5">
          <p className="text-[12.5px] font-medium text-clay">Zaliczka {money(treatment.deposit)}</p>
          <p className="mt-1 text-[12px] leading-relaxed text-slate">
            Link do płatności otrzyma Pani SMS-em. Termin blokujemy na 24 godziny — preparat
            zamawiamy imiennie.
          </p>
        </div>
      )}

      <p className="mt-4 flex items-center gap-2 text-[11.5px] text-mist">
        <Icon name="shield" size={13} />
        Rezerwacja bezpośrednio w Eleon Clinic · źródło: {sources[source]?.short}
      </p>
    </aside>
  )
}

/* ————————————————————— Ekran potwierdzenia ————————————————————— */

function Confirmation({ reservation, treatment, specialist, onChangeTerm, onClose }) {
  const href = icsHref({
    title: `${treatment.name} — Eleon Clinic`,
    dayKey: reservation.dayKey,
    time: reservation.time,
    duration: treatment.duration,
    location: clinic.address,
    description: `Specjalista: ${specialist.name}. Prosimy o przybycie 10 minut wcześniej.`,
  })

  return (
    <div className="sheet-up mx-auto max-w-xl px-1 py-6 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-rose/40 bg-rosesoft/30 text-rose">
        <Icon name="check" size={24} strokeWidth={1.6} />
      </span>
      <h2 className="display mt-6 text-3xl text-graphite">Termin zarezerwowany</h2>
      <p className="mt-3 text-[14px] leading-relaxed text-slate">
        Potwierdzenie wysłaliśmy SMS-em. Recepcja skontaktuje się tylko wtedy, gdy coś w notatce
        będzie wymagało doprecyzowania.
      </p>

      <div className="mt-8 border border-line bg-white/70 p-6 text-left">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="display text-[1.35rem] text-graphite">{treatment.name}</p>
            <p className="mt-1 text-[13px] text-slate">{specialist.name}</p>
          </div>
          <Pill tone="rose">{reservation.id}</Pill>
        </div>

        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-[13px] text-slate">
          <span className="inline-flex items-center gap-2">
            <Icon name="calendar" size={14} className="text-rose" />
            {longDate(fromKey(reservation.dayKey))}
          </span>
          <span className="inline-flex items-center gap-2">
            <Icon name="clock" size={14} className="text-rose" />
            {reservation.time} · {treatment.duration} min
          </span>
          <span className="inline-flex items-center gap-2">
            <Icon name="pin" size={14} className="text-rose" />
            {clinic.address}
          </span>
        </div>

        {treatment.deposit > 0 && (
          <p className="mt-5 border-t border-line pt-4 text-[12.5px] text-clay">
            Zaliczka {money(treatment.deposit)} — link do płatności w wiadomości SMS.
          </p>
        )}
      </div>

      <div className="mt-6 grid gap-2 sm:grid-cols-3">
        <Button as="a" href={href} download="eleon-clinic-wizyta.ics" variant="primary" size="md">
          <Icon name="calendar" size={15} /> Do kalendarza
        </Button>
        <Button variant="outline" size="md" onClick={onChangeTerm}>
          <Icon name="refresh" size={15} /> Zmień termin
        </Button>
        <Button variant="outline" size="md" onClick={onClose}>
          <Icon name="message" size={15} /> Napisz do nas
        </Button>
      </div>

      <p className="mt-6 text-[12px] leading-relaxed text-mist">
        Przypomnienie SMS wyślemy 24 godziny przed wizytą, razem z zaleceniami przygotowawczymi.
        Zmiana terminu nie kasuje historii wizyt.
      </p>
    </div>
  )
}

/* ————————————————————— Kontener ————————————————————— */

export default function Booking({ open, prefill, source, onClose, onComplete }) {
  const [step, setStep] = useState(1)
  const [problem, setProblem] = useState('konsultacja')
  const [treatmentId, setTreatmentId] = useState(null)
  const [specialistId, setSpecialistId] = useState(null)
  const [dayKey, setDayKey] = useState(null)
  const [time, setTime] = useState(null)
  const [done, setDone] = useState(null)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    note: '',
    contra: '',
    consent: false,
    reminder: true,
  })

  // Wejście z landingu: gdy termin jest już wybrany w widgecie, otwieramy krok 3.
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    setDone(null)

    const t = prefill?.treatmentId && treatments.find((x) => x.id === prefill.treatmentId)
    if (t) {
      setProblem(t.problem)
      setTreatmentId(t.id)
    }
    if (prefill?.specialistId) setSpecialistId(prefill.specialistId)
    if (prefill?.dayKey) setDayKey(prefill.dayKey)
    if (prefill?.time) setTime(prefill.time)

    setStep(prefill?.time && prefill?.dayKey && prefill?.specialistId ? 3 : 1)

    return () => {
      document.body.style.overflow = ''
    }
  }, [open, prefill])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const treatment = treatments.find((t) => t.id === treatmentId)
  const specialist = specialists.find((s) => s.id === specialistId)

  if (!open) return null

  const canNext =
    (step === 1 && !!treatmentId) ||
    (step === 2 && !!specialistId && !!dayKey && !!time) ||
    (step === 3 && form.name.trim().length > 2 && form.phone.trim().length > 5 && form.consent)

  const submit = () => {
    const reservation = {
      id: `R-${2488 + Math.floor(Math.random() * 40)}`,
      client: form.name,
      phone: form.phone,
      treatment: treatment.name,
      treatmentId: treatment.id,
      specialist: specialist.id,
      time,
      dayKey,
      duration: treatment.duration,
      price: treatment.priceFrom,
      status: 'nowe',
      source,
      vip: false,
      visits: 0,
      risk: 'nowy klient',
      deposit: { required: treatment.deposit, paid: false },
      note: form.note || form.contra ? `${form.note} ${form.contra}`.trim() : 'Bez uwag.',
      created: 'przed chwilą',
      fresh: true,
    }
    setDone(reservation)
    onComplete?.(reservation)
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-porcelain">
      {/* Nagłówek z krokami */}
      <div className="shrink-0 border-b border-line bg-porcelain/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-3xl items-center gap-4 px-5">
          <button
            onClick={() => (step > 1 && !done ? setStep(step - 1) : onClose())}
            className="-ml-2 flex h-9 w-9 items-center justify-center text-slate transition-colors hover:text-graphite"
            aria-label="Wstecz"
          >
            <Icon name={step > 1 && !done ? 'arrowLeft' : 'close'} size={18} />
          </button>

          <div className="flex min-w-0 flex-1 items-center gap-2">
            {STEPS.map((label, i) => {
              const n = i + 1
              const state = done || step > n ? 'done' : step === n ? 'on' : 'off'
              return (
                <div key={label} className="flex min-w-0 flex-1 items-center gap-2">
                  <span
                    className={cx(
                      'h-0.5 flex-1 transition-colors',
                      state === 'off' ? 'bg-line' : 'bg-rose'
                    )}
                  />
                  <span
                    className={cx(
                      'hidden whitespace-nowrap text-[11.5px] tracking-wide sm:inline',
                      state === 'on' ? 'text-graphite' : 'text-mist'
                    )}
                  >
                    {label}
                  </span>
                </div>
              )
            })}
          </div>

          <span className="shrink-0 text-[11.5px] text-mist sm:hidden">
            {done ? 'Gotowe' : `${step}/3`}
          </span>
        </div>
      </div>

      {/* Treść */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl px-5 pb-40 pt-8 sm:pb-32">
          {done ? (
            <Confirmation
              reservation={done}
              treatment={treatment}
              specialist={specialist}
              onChangeTerm={() => {
                setDone(null)
                setStep(2)
              }}
              onClose={onClose}
            />
          ) : (
            <div key={step} className="slide-in">
              <div className="mb-8">
                <p className="eyebrow text-rose">Krok {step} z 3</p>
                <h2 className="display mt-3 text-3xl leading-tight text-graphite sm:text-4xl">
                  {step === 1 && 'Co chcemy poprawić?'}
                  {step === 2 && 'Kto i kiedy?'}
                  {step === 3 && 'Dane do rezerwacji'}
                </h2>
                <p className="mt-2 text-[13.5px] text-slate">
                  {step === 1 && 'Jeśli nie ma Pani pewności — proszę wybrać konsultację. Ustalimy plan na miejscu.'}
                  {step === 2 && 'Terminy pokazujemy z grafiku kliniki, w czasie rzeczywistym.'}
                  {step === 3 && 'Potrzebujemy tylko tego, co niezbędne do bezpiecznego przeprowadzenia wizyty.'}
                </p>
              </div>

              {step === 1 && (
                <StepTreatment
                  problem={problem}
                  setProblem={setProblem}
                  treatmentId={treatmentId}
                  setTreatmentId={setTreatmentId}
                />
              )}

              {step === 2 && (
                <StepSlot
                  treatment={treatment}
                  specialistId={specialistId}
                  setSpecialistId={setSpecialistId}
                  dayKey={dayKey}
                  setDayKey={setDayKey}
                  time={time}
                  setTime={setTime}
                />
              )}

              {step === 3 && (
                <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
                  <StepDetails form={form} setForm={setForm} />
                  <Summary
                    treatment={treatment}
                    specialist={specialist}
                    dayKey={dayKey}
                    time={time}
                    source={source}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Pasek akcji */}
      {!done && (
        <div className="shrink-0 border-t border-line bg-porcelain/95 px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 backdrop-blur-xl">
          <div className="mx-auto flex max-w-3xl items-center gap-4">
            <div className="min-w-0 flex-1">
              {treatment ? (
                <>
                  <p className="truncate text-[13.5px] text-graphite">{treatment.name}</p>
                  <p className="truncate text-[12px] text-mist">
                    {priceLabel(treatment)} · {treatment.duration} min
                    {dayKey && time ? ` · ${longDate(fromKey(dayKey))}, ${time}` : ''}
                  </p>
                </>
              ) : (
                <p className="text-[12.5px] text-mist">Proszę wybrać zabieg lub konsultację.</p>
              )}
            </div>
            <Button
              size="md"
              disabled={!canNext}
              onClick={() => (step === 3 ? submit() : setStep(step + 1))}
              className="shrink-0"
            >
              {step === 3 ? 'Rezerwuję' : 'Dalej'}
              <Icon name="arrow" size={15} />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
