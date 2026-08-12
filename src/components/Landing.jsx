import { useEffect, useMemo, useState } from 'react'
import {
  Button,
  Chip,
  Divider,
  Eyebrow,
  Icon,
  Pill,
  Plate,
  SectionHead,
  Segmented,
} from '../lib/ui'
import { Reveal } from '../lib/motion'
import { cx, fromKey, longDate, nextDays, priceLabel, slotsFor } from '../lib/utils'
import { clinic, faq, problems, processSteps, sources, specialists, treatments } from '../data'

/* ————————————————————— Nawigacja ————————————————————— */

function Nav({ onBook, onDashboard }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    ['Zabiegi', '#zabiegi'],
    ['Rezerwacja', '#rezerwacja'],
    ['Wizyta', '#wizyta'],
    ['FAQ', '#faq'],
  ]

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 transition-all duration-500',
        solid
          ? 'border-b border-line bg-porcelain/85 backdrop-blur-xl'
          : 'border-b border-transparent'
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <a href="#top" className="flex items-baseline gap-2.5">
          <span className="display text-xl tracking-[0.16em] text-graphite sm:text-[1.4rem]">
            ELEON
          </span>
          <span className="eyebrow hidden text-mist sm:inline">Clinic</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="relative text-[13px] tracking-wide text-slate transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-rose after:transition-all after:duration-300 hover:text-graphite hover:after:w-full"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onDashboard}
            className="hidden items-center gap-1.5 text-[13px] tracking-wide text-mist transition-colors hover:text-graphite lg:flex"
          >
            <Icon name="layers" size={15} />
            Panel kliniki
          </button>
          <span className="hidden sm:block">
            <Button size="sm" onClick={() => onBook()}>
              Umów konsultację
            </Button>
          </span>
          <button
            className="-mr-2 p-2 text-graphite md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <Icon name={open ? 'close' : 'layers'} size={20} />
          </button>
        </div>
      </div>

      {open && (
        <div className="fade border-t border-line bg-porcelain px-5 pb-5 pt-3 md:hidden">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block border-b border-line/70 py-3 text-[15px] text-slate"
            >
              {label}
            </a>
          ))}
          <button
            onClick={() => {
              setOpen(false)
              onDashboard()
            }}
            className="mt-3 flex items-center gap-2 text-[13px] text-mist"
          >
            <Icon name="layers" size={15} /> Panel kliniki (demo)
          </button>
        </div>
      )}
    </header>
  )
}

/* ————————————————————— Hero ————————————————————— */

function Hero({ onBook, source }) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const stagger = (i) =>
    cx(
      'transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
      ready ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
    )
  const delay = (i) => ({ transitionDelay: `${i * 90}ms` })

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-40">
      <div
        className="pointer-events-none absolute -right-40 -top-24 h-[34rem] w-[34rem] rounded-full opacity-70 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(232,213,207,0.5), rgba(251,249,247,0) 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute -left-52 top-64 h-[26rem] w-[26rem] rounded-full opacity-60 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(219,231,226,0.75), rgba(251,249,247,0) 70%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-end gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="min-w-0">
            <div className={stagger(0)} style={delay(0)}>
              <div className="flex flex-wrap items-center gap-2">
                <Chip icon="pin" tone="medical">
                  Warszawa — Mokotów
                </Chip>
                <Chip icon="shield">Lekarze i kosmetolodzy</Chip>
                <Chip icon="calendar" tone="rose">
                  Wolne terminy w tym tygodniu
                </Chip>
              </div>
            </div>

            <h1
              className={cx(
                'display mt-7 text-[2.5rem] leading-[1.08] text-graphite sm:text-[3.25rem] lg:text-[3.6rem]',
                stagger(1)
              )}
              style={delay(1)}
            >
              Estetyka, która nie zmienia Pani twarzy.
              <span className="mt-1 block text-rose">Tylko ją porządkuje.</span>
            </h1>

            <p
              className={cx('mt-7 max-w-lg text-[16px] leading-relaxed text-slate', stagger(2))}
              style={delay(2)}
            >
              Konsultacje i zabiegi prowadzone przez lekarzy medycyny estetycznej i kosmetologów.
              Plan leczenia zamiast pojedynczych zabiegów, jasny koszt przed wizytą i własny system
              rezerwacji — termin potwierdzamy od razu, bez wiadomości prywatnych.
            </p>

            <div
              className={cx('mt-9 flex flex-col gap-3 sm:flex-row sm:items-center', stagger(3))}
              style={delay(3)}
            >
              <Button size="lg" onClick={() => onBook()} className="group">
                Umów konsultację
                <Icon
                  name="arrow"
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Button>
              <Button as="a" href="#rezerwacja" variant="outline" size="lg">
                Wybierz termin teraz
              </Button>
            </div>

            <p
              className={cx('mt-6 flex items-center gap-2 text-[13px] text-mist', stagger(4))}
              style={delay(4)}
            >
              <Icon name="clock" size={14} />
              Rezerwacja zajmuje ok. 40 sekund. Źródło wizyty: {sources[source]?.label}.
            </p>
          </div>

          <div
            className={cx('relative min-w-0', stagger(2))}
            style={{ ...delay(2), transitionDelay: '260ms' }}
          >
            <div
              className="relative rounded-2xl border border-line bg-white/75 p-6 backdrop-blur-sm sm:p-8"
              style={{ boxShadow: 'var(--shadow-panel)' }}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="eyebrow text-mist">Najbliższe wolne terminy</p>
                  <p className="display mt-2 text-2xl text-graphite">Ten tydzień</p>
                </div>
                <Pill tone="medical">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-medical opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-medical" />
                  </span>
                  Grafik na żywo
                </Pill>
              </div>

              <div className="mt-6 space-y-px">
                {[
                  ['dziś', '16:30', 'Konsultacja lekarska', 'dr A. Wiśniewska'],
                  ['jutro', '11:00', 'Oczyszczanie wodorowodorowe', 'K. Dąbrowska'],
                  ['czw.', '18:00', 'Konsultacja kosmetologiczna', 'K. Dąbrowska'],
                ].map(([day, time, name, who]) => (
                  <button
                    key={time}
                    onClick={() => onBook()}
                    className="group flex w-full items-center gap-4 rounded-lg border-b border-line/70 bg-transparent px-2 py-3.5 text-left transition-all duration-300 hover:bg-linen/60"
                  >
                    <div className="w-14 shrink-0">
                      <p className="text-[11px] uppercase tracking-wider text-mist">{day}</p>
                      <p className="text-[15px] text-graphite">{time}</p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] text-graphite">{name}</p>
                      <p className="truncate text-[12px] text-mist">{who}</p>
                    </div>
                    <Icon
                      name="arrow"
                      size={15}
                      className="text-mist transition-all duration-300 group-hover:translate-x-1 group-hover:text-rose"
                    />
                  </button>
                ))}
              </div>

              <Button
                as="a"
                href="#rezerwacja"
                variant="outline"
                size="sm"
                className="mt-6 w-full"
              >
                Zobacz pełny grafik
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ————————————————————— Pas zaufania ————————————————————— */

function TrustStrip() {
  const items = [
    ['pin', 'Warszawa, Mokotów'],
    ['user', 'Konsultacje lekarskie'],
    ['spark', 'Medycyna estetyczna'],
    ['layers', 'Kosmetologia'],
    ['shield', 'Bezpieczna rezerwacja'],
  ]
  return (
    <section className="mt-16 border-y border-line bg-linen/50 sm:mt-24">
      <div className="no-scrollbar mx-auto flex max-w-6xl gap-8 overflow-x-auto px-5 py-5 sm:justify-between sm:px-8 sm:py-6">
        {items.map(([icon, label], i) => (
          <Reveal
            key={label}
            delay={i * 60}
            className="flex shrink-0 items-center gap-2.5 text-[12px] tracking-wide text-slate"
          >
            <Icon name={icon} size={16} className="text-rose" />
            {label}
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ————————————————————— Rezerwacja wprost na stronie ————————————————————— */

function QuickBooking({ onBook, source }) {
  const quick = useMemo(() => treatments.filter((t) => t.popular).slice(0, 5), [])
  const days = useMemo(() => nextDays(7), [])
  const [treatmentId, setTreatmentId] = useState(quick[0]?.id)
  const [dayKey, setDayKey] = useState(days[0].key)
  const [time, setTime] = useState(null)

  const treatment = treatments.find((t) => t.id === treatmentId)
  const specialist = treatment?.doctorOnly ? specialists[0] : specialists[2]
  const slots = useMemo(
    () => slotsFor(dayKey, specialist.id, treatment?.duration || 45).slice(0, 8),
    [dayKey, specialist.id, treatment]
  )

  return (
    <section id="rezerwacja" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead
            eyebrow="Rezerwacja"
            title="Termin wybiera się tutaj, nie w wiadomości prywatnej"
            lead="Grafik kliniki jest widoczny od razu na stronie. Trzy kliknięcia dzielą Panią od potwierdzonego terminu."
          />
          <Chip icon="instagram" tone="rose" className="shrink-0">
            Źródło wizyty: {sources[source]?.label}
          </Chip>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div
          className="mt-10 rounded-2xl border border-line bg-white/70 p-5 backdrop-blur-sm sm:p-7"
          style={{ boxShadow: 'var(--shadow-panel)' }}
        >
          <div className="grid gap-7 lg:grid-cols-[1fr_1fr_1.1fr] lg:gap-8">
            {/* 1 — zabieg */}
            <div className="min-w-0">
              <p className="eyebrow text-mist">01 · Zabieg</p>
              <div className="mt-4 space-y-1.5">
                {quick.map((t) => {
                  const on = treatmentId === t.id
                  return (
                    <button
                      key={t.id}
                      onClick={() => {
                        setTreatmentId(t.id)
                        setTime(null)
                      }}
                      className={cx(
                        'card-lift flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left',
                        on
                          ? 'border-rosesoft bg-linen/70'
                          : 'border-line bg-white/50 hover:border-mist'
                      )}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[13.5px] text-graphite">{t.name}</span>
                        <span className="mt-0.5 block text-[11.5px] text-mist">
                          {t.duration} min · od {t.priceFrom} zł
                        </span>
                      </span>
                      <span
                        className={cx(
                          'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors',
                          on ? 'border-rose bg-rose text-white' : 'border-mist/50'
                        )}
                      >
                        {on && <Icon name="check" size={9} strokeWidth={3} />}
                      </span>
                    </button>
                  )
                })}
              </div>
              <button
                onClick={() => onBook()}
                className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] text-rose transition-opacity hover:opacity-70"
              >
                Inny zabieg z katalogu <Icon name="arrow" size={13} />
              </button>
            </div>

            {/* 2 — dzień */}
            <div className="min-w-0">
              <p className="eyebrow text-mist">02 · Dzień</p>
              <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1 lg:grid lg:grid-cols-4">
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
                        'card-lift w-14 shrink-0 rounded-xl border py-2.5 text-center lg:w-auto',
                        on
                          ? 'border-graphite bg-graphite text-porcelain'
                          : 'border-line bg-white/50 text-slate hover:border-mist'
                      )}
                    >
                      <span
                        className={cx('block text-[10.5px]', on ? 'text-porcelain/60' : 'text-mist')}
                      >
                        {d.isToday ? 'dziś' : d.dayShort}
                      </span>
                      <span className="display block text-[1.2rem] leading-tight">{d.dayNum}</span>
                    </button>
                  )
                })}
              </div>
              <p className="mt-4 flex items-center gap-2 text-[11.5px] text-mist">
                <Icon name="user" size={13} className="text-rose" />
                {specialist.name}
              </p>
            </div>

            {/* 3 — godzina */}
            <div className="min-w-0">
              <p className="eyebrow text-mist">03 · Godzina</p>
              <div key={`${dayKey}-${treatmentId}`} className="mt-4 grid grid-cols-4 gap-1.5">
                {slots.map((s, i) => (
                  <button
                    key={s.label}
                    disabled={s.taken}
                    onClick={() => setTime(s.label)}
                    style={{ animationDelay: `${i * 28}ms` }}
                    className={cx(
                      'slide-in rounded-lg border py-2 text-[12.5px] transition-colors',
                      s.taken && 'cursor-not-allowed border-line/50 text-mist/40 line-through',
                      !s.taken && time === s.label && 'border-graphite bg-graphite text-porcelain',
                      !s.taken &&
                        time !== s.label &&
                        'border-line bg-white/60 text-graphite hover:border-rose'
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-line bg-linen/50 p-3.5">
                <p className="text-[12.5px] text-graphite">
                  {treatment?.name}
                  {time ? ` — ${longDate(fromKey(dayKey))}, ${time}` : ''}
                </p>
                <p className="mt-1 text-[11.5px] text-mist">
                  {time
                    ? 'Potwierdzenie SMS-em od razu po rezerwacji.'
                    : 'Proszę wybrać godzinę, aby przejść dalej.'}
                </p>
              </div>

              <Button
                size="md"
                className="mt-3 w-full"
                disabled={!time}
                onClick={() => onBook({ treatmentId, specialistId: specialist.id, dayKey, time })}
              >
                Rezerwuję ten termin
                <Icon name="arrow" size={15} />
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* ————————————————————— Katalog wg problemu ————————————————————— */

function TreatmentCard({ t, onBook, index }) {
  return (
    <Reveal
      as="article"
      delay={Math.min(index, 5) * 60}
      className="card-lift group flex flex-col rounded-2xl border border-line bg-white/50 p-6 hover:-translate-y-1 hover:border-rosesoft sm:p-7"
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="display text-[1.4rem] leading-snug text-graphite">{t.name}</h3>
        {t.deposit > 0 && (
          <Chip tone="clay" className="mt-1 shrink-0">
            Zaliczka
          </Chip>
        )}
      </div>
      <p className="mt-3 text-[13.5px] leading-relaxed text-slate">{t.short}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        <Chip icon="clock">{t.duration} min</Chip>
        <Chip icon="tag">
          {t.priceFrom === 0 ? 'Bezpłatnie' : `od ${t.priceFrom} zł`}
        </Chip>
        <Chip icon="leaf" tone="medical">
          {t.recovery}
        </Chip>
        {t.popular && (
          <Chip icon="star" tone="champagne">
            Popularne
          </Chip>
        )}
        {t.doctorOnly && (
          <Chip icon="shield" tone="rose">
            Konsultacja wymagana
          </Chip>
        )}
      </div>

      <dl className="mt-6 space-y-2 border-t border-line pt-5 text-[12.5px]">
        <div className="flex justify-between gap-4">
          <dt className="text-mist">Zakres cen</dt>
          <dd className="text-graphite">{priceLabel(t)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-mist">Charakter wizyty</dt>
          <dd className="text-right text-graphite">{t.tag}</dd>
        </div>
      </dl>

      <div className="mt-6 flex items-center justify-between gap-3 pt-1">
        <span className="text-[11.5px] text-mist">FAQ zabiegu przed rezerwacją</span>
        <Button size="sm" variant="outline" onClick={() => onBook({ treatmentId: t.id })}>
          Umów
          <Icon name="arrow" size={14} />
        </Button>
      </div>
    </Reveal>
  )
}

function Catalog({ onBook }) {
  const [active, setActive] = useState('konsultacja')
  const current = problems.find((p) => p.id === active)
  const list = treatments.filter((t) => t.problem === active)
  const items = problems.map((p) => ({
    id: p.id,
    label: p.label,
    count: treatments.filter((t) => t.problem === p.id).length,
  }))

  return (
    <section id="zabiegi" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHead
          eyebrow="Katalog"
          title="Zaczynamy od problemu, nie od nazwy zabiegu"
          lead="Większość osób nie szuka preparatu. Szuka rozwiązania konkretnej rzeczy, która przeszkadza jej w lustrze. Tak też ułożyliśmy katalog."
        />
      </Reveal>

      <Reveal delay={60} className="mt-10">
        <Segmented items={items} value={active} onChange={setActive} />
        <p key={`blurb-${active}`} className="fade mt-5 max-w-xl text-[13.5px] text-mist">
          <span className="text-graphite">{current.question}.</span> {current.blurb}
        </p>
      </Reveal>

      <div key={`grid-${active}`} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t, i) => (
          <TreatmentCard key={t.id} t={t} onBook={onBook} index={i} />
        ))}
      </div>

      <p className="mt-6 text-[12px] leading-relaxed text-mist">
        Podane widełki cenowe dotyczą standardowego zakresu zabiegu. Ostateczny koszt ustalany jest
        po konsultacji, na podstawie indywidualnego planu. Kwalifikację do zabiegów lekarskich
        przeprowadza lekarz.
      </p>
    </section>
  )
}

/* ————————————————————— Jak wygląda wizyta ————————————————————— */

function Process() {
  return (
    <section id="wizyta" className="bg-graphite py-20 text-porcelain sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-rose">Jak wygląda wizyta</p>
          <h2 className="display mt-4 text-3xl leading-[1.12] sm:text-4xl md:text-[2.75rem]">
            Cztery etapy, żadnych niespodzianek na fotelu
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80} className="bg-graphite p-7 lg:p-8">
              <span className="display text-3xl text-rose/80">{s.n}</span>
              <h3 className="mt-5 text-[15px] tracking-wide text-porcelain">{s.title}</h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-porcelain/60">{s.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[13.5px] leading-relaxed text-porcelain/60">
            Przypomnienie SMS otrzymuje Pani 24 godziny przed wizytą, razem z zaleceniami
            przygotowawczymi dla wybranego zabiegu.
          </p>
          <div className="flex flex-wrap gap-2">
            <Pill tone="dark">
              <Icon name="bell" size={13} /> Automatyczne przypomnienie
            </Pill>
            <Pill tone="dark">
              <Icon name="refresh" size={13} /> Zmiana terminu w 1 kroku
            </Pill>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ————————————————————— Zespół ————————————————————— */

function Team() {
  return (
    <section id="zespol" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <SectionHead
          eyebrow="Zespół"
          title="Wybiera Pani nie tylko termin, ale i osobę"
          lead="Przy rezerwacji widać, kto prowadzi wizytę i w czym się specjalizuje. Kontynuacja u tej samej osoby jest domyślna, nie wyjątkowa."
        />
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {specialists.map((s, i) => (
          <Reveal
            key={s.id}
            delay={i * 80}
            className="card-lift rounded-2xl border border-line bg-white/50 p-6 hover:-translate-y-1"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <Plate
              tone={s.doctor ? 'linen' : 'rose'}
              className="h-44 w-full rounded-xl"
              label="Portret"
            />
            <div className="mt-6 flex items-center gap-3">
              <span className="display flex h-11 w-11 items-center justify-center rounded-full border border-line text-[15px] tracking-widest text-rose">
                {s.initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[15px] text-graphite">{s.name}</p>
                <p className="text-[12px] text-mist">{s.role}</p>
              </div>
            </div>
            <p className="mt-4 text-[13px] text-slate">{s.focus}</p>
            <p className="mt-1 text-[12px] text-mist">{s.since}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ————————————————————— Dokumentacja efektów ————————————————————— */

function Results() {
  return (
    <section className="border-y border-line bg-linen/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHead
              eyebrow="Dokumentacja"
              title="Zdjęcia „przed i po” pokazujemy w gabinecie"
              lead="Fotografie zabiegowe prowadzimy w stałych warunkach oświetleniowych i udostępniamy podczas konsultacji, za zgodą pacjentów. Nie publikujemy ich w internecie i nie obiecujemy powtarzalnego efektu — reakcja skóry jest indywidualna."
            />
            <div className="mt-8 flex flex-wrap gap-2">
              <Chip icon="shield" tone="medical">
                Stałe warunki zdjęciowe
              </Chip>
              <Chip icon="note">Zgoda pacjenta wymagana</Chip>
              <Chip icon="spark">Bez retuszu</Chip>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-3">
            {[
              'Przed — kadr frontalny',
              'Po 14 dniach — kadr frontalny',
              'Przed — profil',
              'Po 14 dniach — profil',
            ].map((label, i) => (
              <Reveal
                key={label}
                delay={i * 70}
                className="rounded-2xl border border-line bg-porcelain p-3"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <Plate tone={i % 2 ? 'rose' : 'linen'} className="h-40 w-full rounded-xl sm:h-52" />
                <p className="mt-3 px-1 text-[11px] uppercase tracking-wider text-mist">{label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ————————————————————— FAQ ————————————————————— */

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <SectionHead
            eyebrow="Pierwsza wizyta"
            title="Pytania, które słyszymy najczęściej"
            lead="Jeśli czegoś tu brakuje — proszę zapytać przy rezerwacji, w polu na notatkę."
          />
        </Reveal>
        <Reveal delay={80} className="border-t border-line">
          {faq.map((item, i) => (
            <div key={item.q} className="border-b border-line">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-rose"
                aria-expanded={open === i}
              >
                <span className="text-[15px] leading-snug text-graphite">{item.q}</span>
                <Icon
                  name="chevron"
                  size={18}
                  className={cx(
                    'mt-0.5 shrink-0 text-mist transition-transform duration-300',
                    open === i && 'rotate-180 text-rose'
                  )}
                />
              </button>
              <div
                className="grid transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ gridTemplateRows: open === i ? '1fr' : '0fr' }}
              >
                <div className="overflow-hidden">
                  <p className="max-w-2xl pb-6 pr-8 text-[14px] leading-relaxed text-slate">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/* ————————————————————— Pas dla kliniki ————————————————————— */

function OwnerBand({ onDashboard }) {
  const points = [
    [
      'layers',
      'Własny system obok katalogu',
      'Można połączyć z Booksy albo zastąpić prostszym własnym systemem — rezerwacja działa na stronie kliniki.',
    ],
    [
      'chart',
      'Widać, skąd przychodzi pacjent',
      'Każda rezerwacja ma źródło: Instagram Bio, Instagram Story, Google, wejście bezpośrednie.',
    ],
    [
      'spark',
      'Strona pod jeden zabieg',
      'Osobny link i osobna strona dla kampanii — bez przebudowy całej witryny.',
    ],
    [
      'message',
      'Mniej chaosu w DM',
      'FAQ zabiegu przed rezerwacją zdejmuje powtarzalne pytania, reszta trafia do kolejki kontaktów.',
    ],
  ]
  return (
    <section className="border-y border-line bg-white/60">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead
            eyebrow="Dla kliniki"
            title="Rezerwacje wracają do Państwa systemu"
            lead="Ta sama strona obsługuje pacjenta i recepcję. Panel poniżej jest częścią tego samego demo."
          />
          <Button variant="primary" onClick={onDashboard} className="group shrink-0">
            Otwórz panel kliniki
            <Icon
              name="arrow"
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Button>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(([icon, title, text], i) => (
            <Reveal
              key={title}
              delay={i * 70}
              className="card-lift rounded-2xl border border-line bg-porcelain p-6 hover:-translate-y-1 hover:border-rosesoft"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <Icon name={icon} size={20} className="text-rose" />
              <h3 className="mt-5 text-[14px] tracking-wide text-graphite">{title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-slate">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ————————————————————— Stopka ————————————————————— */

function Footer({ onBook }) {
  return (
    <footer className="bg-graphite pb-28 pt-20 text-porcelain sm:pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="display text-2xl tracking-[0.16em]">ELEON CLINIC</p>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-porcelain/60">
              {clinic.tagline}. {clinic.address}.
            </p>
            <Button variant="light" size="md" className="mt-7" onClick={() => onBook()}>
              Umów konsultację
            </Button>
          </div>
          <div>
            <p className="eyebrow text-porcelain/40">Kontakt</p>
            <ul className="mt-4 space-y-2 text-[13.5px] text-porcelain/70">
              <li>{clinic.phone}</li>
              <li>{clinic.instagram}</li>
              <li>rezerwacje@eleon.clinic</li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-porcelain/40">Godziny</p>
            <ul className="mt-4 space-y-2 text-[13.5px] text-porcelain/70">
              <li>{clinic.hours}</li>
              <li>niedziela — nieczynne</li>
            </ul>
          </div>
        </div>

        <Divider className="my-10 bg-white/10" />
        <div className="flex flex-col gap-3 text-[11.5px] text-porcelain/40 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Eleon Clinic — prototyp demonstracyjny.</p>
          <p>Treści mają charakter informacyjny i nie zastępują konsultacji medycznej.</p>
        </div>
      </div>
    </footer>
  )
}

/* ————————————————————— Sticky CTA (mobile) ————————————————————— */

function StickyCta({ onBook }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={cx(
        'fixed inset-x-0 bottom-0 z-40 border-t border-line bg-porcelain/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl transition-transform duration-500 sm:hidden',
        show ? 'translate-y-0' : 'translate-y-full'
      )}
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] text-mist">Najbliższy wolny termin</p>
          <p className="truncate text-[14px] text-graphite">dziś, 16:30 — konsultacja</p>
        </div>
        <Button size="md" onClick={() => onBook()} className="shrink-0">
          Umów wizytę
        </Button>
      </div>
    </div>
  )
}

export default function Landing({ onBook, onDashboard, source }) {
  return (
    <div>
      <Nav onBook={onBook} onDashboard={onDashboard} />
      <main>
        <Hero onBook={onBook} source={source} />
        <TrustStrip />
        <QuickBooking onBook={onBook} source={source} />
        <Catalog onBook={onBook} />
        <Process />
        <Team />
        <Results />
        <Faq />
        <OwnerBand onDashboard={onDashboard} />
      </main>
      <Footer onBook={onBook} />
      <StickyCta onBook={onBook} />
    </div>
  )
}
