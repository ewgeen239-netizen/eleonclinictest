import { useMemo, useState } from 'react'
import { Button, Chip, Icon, Pill } from '../lib/ui'
import { CountUp, Reveal } from '../lib/motion'
import { cx, money } from '../lib/utils'
import {
  followUps,
  popularity,
  sourceStats,
  sources,
  specialists,
  statusMeta,
} from '../data'

const COLUMNS = ['nowe', 'potwierdzone', 'przelozenie', 'zakonczone']

const riskTone = {
  niskie: 'text-mist',
  podwyższone: 'text-clay',
  wysokie: 'text-clay',
  'nowy klient': 'text-clay',
}

function initials(id) {
  return specialists.find((s) => s.id === id)?.initials || '—'
}

/* ————————————————————— Kafle KPI ————————————————————— */

function Stat({ label, value, sub, tone = 'default', delay = 0 }) {
  const numeric = typeof value === 'number'
  return (
    <Reveal
      delay={delay}
      className="card-lift rounded-2xl border border-line bg-porcelain p-5 hover:-translate-y-0.5"
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      <p className="text-[11.5px] uppercase tracking-wider text-mist">{label}</p>
      <p
        className={cx(
          'display mt-2 text-[2rem] leading-none tabular-nums',
          tone === 'rose' ? 'text-rose' : tone === 'medical' ? 'text-medicaldeep' : 'text-graphite'
        )}
      >
        {numeric ? <CountUp value={value} /> : value}
      </p>
      {sub && <p className="mt-2 text-[12px] text-slate">{sub}</p>}
    </Reveal>
  )
}

/* ————————————————————— Oś dnia ————————————————————— */

function Timeline({ items, onAction, flashId }) {
  const ordered = [...items].sort((a, b) => a.time.localeCompare(b.time))
  return (
    <div
      className="overflow-hidden rounded-2xl border border-line bg-white/60"
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <div>
          <h3 className="text-[14px] tracking-wide text-graphite">Dzisiaj w gabinecie</h3>
          <p className="mt-0.5 text-[12px] text-mist">{items.length} wizyt · 3 specjalistów</p>
        </div>
        <Pill tone="sage">
          <span className="h-1.5 w-1.5 rounded-full bg-sage" /> Grafik aktualny
        </Pill>
      </div>

      <div className="divide-y divide-line">
        {ordered.map((r) => (
          <div
            key={r.id}
            className={cx(
              'group flex gap-4 px-5 py-4 transition-colors hover:bg-linen/40',
              r.fresh && 'bg-rosesoft/20',
              flashId === r.id && 'flash'
            )}
          >
            <div className="w-14 shrink-0 pt-0.5">
              <p className="display text-[1.15rem] text-graphite">{r.time}</p>
              <p className="text-[11px] text-mist">{r.duration} min</p>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="text-[14px] text-graphite">{r.client}</span>
                {r.vip && <Pill tone="rose">VIP · {r.visits} wizyt</Pill>}
                {r.fresh && <Pill tone="rose">nowa rezerwacja</Pill>}
                <span className={cx('flex items-center gap-1.5 text-[11.5px]', 'text-mist')}>
                  <span className={cx('h-1.5 w-1.5 rounded-full', statusMeta[r.status].dot)} />
                  {statusMeta[r.status].label}
                </span>
              </div>

              <p className="mt-1 text-[13px] text-slate">
                {r.treatment} · {initials(r.specialist)} · {money(r.price)}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-mist">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="instagram" size={12} /> {sources[r.source].label}
                </span>
                <span className={riskTone[r.risk]}>Ryzyko no-show: {r.risk}</span>
                {r.deposit.required > 0 && (
                  <span className={r.deposit.paid ? 'text-sage' : 'text-clay'}>
                    Zaliczka {money(r.deposit.required)} — {r.deposit.paid ? 'opłacona' : 'brak wpłaty'}
                  </span>
                )}
              </div>

              {r.note && (
                <p className="mt-2 flex items-start gap-2 rounded-lg border-l-2 border-clay/40 bg-clay/5 py-2 pl-3 pr-2 text-[12px] leading-relaxed text-slate">
                  <Icon name="note" size={13} className="mt-0.5 text-clay" />
                  <span>
                    <span className="text-clay">Notatka wewnętrzna: </span>
                    {r.note}
                  </span>
                </p>
              )}

              {r.history && (
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <Chip icon="history">Ostatnia wizyta: {r.history.last}</Chip>
                  <Chip icon="user">Preferowany: {r.history.preferred}</Chip>
                  <Chip icon="tag" tone="medical">
                    Suma wizyt: {r.history.spend}
                  </Chip>
                  {r.history.notes > 0 && <Chip icon="note">{r.history.notes} notatki</Chip>}
                </div>
              )}

              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  ['Potwierdź', 'check', () => onAction(r, 'potwierdzone', `Potwierdzono wizytę ${r.id}`)],
                  ['Przełóż', 'refresh', () => onAction(r, 'przelozenie', `${r.client} — wysłano link do zmiany terminu`)],
                  ['Zadzwoń', 'phone', () => onAction(r, null, `Łączenie: ${r.phone}`)],
                  ['Przypomnienie', 'bell', () => onAction(r, null, `Przypomnienie SMS wysłane do ${r.client}`)],
                ].map(([label, icon, fn]) => (
                  <button
                    key={label}
                    onClick={fn}
                    className="card-lift inline-flex items-center gap-1.5 rounded-full border border-line bg-porcelain px-3 py-1.5 text-[11.5px] text-slate hover:-translate-y-px hover:border-graphite hover:text-graphite"
                  >
                    <Icon name={icon} size={12} />
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ————————————————————— Kanban ————————————————————— */

function Kanban({ items, onAction }) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="text-[14px] tracking-wide text-graphite">Status rezerwacji</h3>
        <p className="text-[11.5px] text-mist">Kliknij kartę, aby przesunąć dalej</p>
      </div>

      <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:px-0">
        {COLUMNS.map((col) => {
          const list = items.filter((r) => r.status === col)
          return (
            <div key={col} className="w-64 shrink-0 lg:w-auto">
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="flex items-center gap-2 text-[12.5px] text-graphite">
                  <span className={cx('h-1.5 w-1.5 rounded-full', statusMeta[col].dot)} />
                  {statusMeta[col].label}
                </span>
                <span className="text-[11.5px] text-mist">{list.length}</span>
              </div>

              <div className="space-y-2">
                {list.map((r) => {
                  const next =
                    r.status === 'nowe'
                      ? 'potwierdzone'
                      : r.status === 'potwierdzone'
                        ? 'zakonczone'
                        : r.status === 'przelozenie'
                          ? 'potwierdzone'
                          : null
                  return (
                    <button
                      key={r.id}
                      disabled={!next}
                      onClick={() =>
                        next && onAction(r, next, `${r.id} → ${statusMeta[next].label.toLowerCase()}`)
                      }
                      style={{ boxShadow: 'var(--shadow-card)' }}
                      className={cx(
                        'card-lift w-full rounded-xl border border-line bg-porcelain p-3.5 text-left',
                        next ? 'hover:-translate-y-1 hover:border-rosesoft' : 'opacity-70'
                      )}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-[13px] text-graphite">{r.client}</span>
                        <span className="shrink-0 text-[11.5px] text-mist">{r.time}</span>
                      </div>
                      <p className="mt-1 truncate text-[12px] text-slate">{r.treatment}</p>
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <span className="truncate text-[10.5px] uppercase tracking-wider text-mist">
                          {sources[r.source].short}
                        </span>
                        <span className="text-[10.5px] text-mist">{initials(r.specialist)}</span>
                      </div>
                      {r.deposit.required > 0 && !r.deposit.paid && (
                        <p className="mt-2 border-t border-line pt-2 text-[10.5px] text-clay">
                          Zaliczka nieopłacona
                        </p>
                      )}
                    </button>
                  )
                })}
                {list.length === 0 && (
                  <p className="border border-dashed border-line px-3 py-6 text-center text-[11.5px] text-mist">
                    Pusto
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ————————————————————— Panele boczne ————————————————————— */

function SourcePanel({ items }) {
  const max = Math.max(...sourceStats.map((s) => s.count))
  const live = useMemo(() => {
    const c = {}
    items.forEach((r) => (c[r.source] = (c[r.source] || 0) + 1))
    return c
  }, [items])

  return (
    <section className="rounded-2xl border border-line bg-white/60 p-5" style={{ boxShadow: 'var(--shadow-card)' }}>
      <div className="flex items-baseline justify-between">
        <h3 className="text-[14px] tracking-wide text-graphite">Źródła rezerwacji</h3>
        <span className="text-[11.5px] text-mist">30 dni</span>
      </div>

      <div className="mt-5 space-y-3.5">
        {sourceStats.map((s) => (
          <div key={s.key}>
            <div className="flex items-baseline justify-between text-[12.5px]">
              <span className="text-slate">{sources[s.key].label}</span>
              <span className="text-graphite">
                {s.count}
                <span className="ml-2 text-[11px] text-mist">{s.delta}</span>
              </span>
            </div>
            <div className="mt-1.5 h-1 w-full bg-line">
              <div
                className={cx('h-full', s.key.startsWith('ig') ? 'bg-rose' : 'bg-graphite/60')}
                style={{ width: `${(s.count / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-5 border-t border-line pt-4 text-[11.5px] leading-relaxed text-mist">
        Każdy link ma własny znacznik źródła: bio, story, kampania, Google, polecenie. Dzięki temu
        widać, co realnie przynosi wizyty, a nie tylko wyświetlenia.
      </p>

      {Object.keys(live).length > 0 && (
        <p className="mt-3 text-[11.5px] text-mist">
          Dzisiaj z Instagrama:{' '}
          <span className="text-graphite">
            {(live.ig_bio || 0) + (live.ig_story || 0) + (live.ig_ads || 0)} rezerwacji
          </span>
        </p>
      )}
    </section>
  )
}

function PopularityPanel() {
  const max = Math.max(...popularity.map((p) => p.count))
  return (
    <section className="rounded-2xl border border-line bg-white/60 p-5" style={{ boxShadow: 'var(--shadow-card)' }}>
      <div className="flex items-baseline justify-between">
        <h3 className="text-[14px] tracking-wide text-graphite">Popularność zabiegów</h3>
        <span className="text-[11.5px] text-mist">30 dni</span>
      </div>
      <div className="mt-5 space-y-3">
        {popularity.map((p) => (
          <div key={p.name} className="flex items-center gap-3">
            <span className="w-40 shrink-0 truncate text-[12.5px] text-slate">{p.name}</span>
            <span className="h-4 flex-1 bg-linen">
              <span
                className="block h-full bg-rose/70"
                style={{ width: `${(p.count / max) * 100}%` }}
              />
            </span>
            <span className="w-8 shrink-0 text-right text-[12px] text-graphite">{p.count}</span>
            <span className="hidden w-20 shrink-0 text-right text-[11.5px] text-mist sm:block">
              {p.revenue}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

function FollowUpPanel({ onToast }) {
  const [done, setDone] = useState([])
  return (
    <section className="rounded-2xl border border-line bg-white/60 p-5" style={{ boxShadow: 'var(--shadow-card)' }}>
      <div className="flex items-baseline justify-between">
        <h3 className="text-[14px] tracking-wide text-graphite">Kolejka kontaktów</h3>
        <Pill tone="clay">{followUps.length - done.length} oczekuje</Pill>
      </div>
      <p className="mt-1.5 text-[11.5px] text-mist">
        Nieodebrane połączenia, wiadomości i porzucone rezerwacje — w jednym miejscu.
      </p>

      <div className="mt-4 divide-y divide-line border-t border-line">
        {followUps.map((f) => {
          const isDone = done.includes(f.id)
          return (
            <div key={f.id} className={cx('py-3.5', isDone && 'opacity-40')}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[12.5px] text-graphite">{f.client}</span>
                <span className="shrink-0 text-[11px] text-mist">{f.waiting}</span>
              </div>
              <p className="mt-0.5 text-[11px] uppercase tracking-wider text-mist">{f.channel}</p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate">{f.text}</p>
              <button
                disabled={isDone}
                onClick={() => {
                  setDone((d) => [...d, f.id])
                  onToast(`${f.action} — ${f.client}`)
                }}
                className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-rose transition-opacity hover:opacity-70 disabled:text-mist"
              >
                {isDone ? 'Obsłużone' : f.action}
                {!isDone && <Icon name="arrow" size={13} />}
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function DailySummary({ items }) {
  const confirmed = items.filter((r) => r.status === 'potwierdzone').length
  const nowe = items.filter((r) => r.status === 'nowe').length
  const revenue = items.reduce((sum, r) => sum + r.price, 0)
  const deposits = items.filter((r) => r.deposit.required > 0 && !r.deposit.paid)

  return (
    <section className="rounded-2xl border border-graphite bg-graphite p-5 text-porcelain" style={{ boxShadow: 'var(--shadow-panel)' }}>
      <div className="flex items-baseline justify-between">
        <h3 className="text-[14px] tracking-wide">Podsumowanie dla recepcji</h3>
        <span className="text-[11.5px] text-porcelain/40">08:30</span>
      </div>
      <ul className="mt-4 space-y-2.5 text-[12.5px] leading-relaxed text-porcelain/70">
        <li className="flex gap-2.5">
          <Icon name="check" size={14} className="mt-0.5 text-rose" />
          {items.length} wizyt w grafiku, {confirmed} potwierdzonych, {nowe} do potwierdzenia.
        </li>
        <li className="flex gap-2.5">
          <Icon name="chart" size={14} className="mt-0.5 text-rose" />
          Prognozowany obrót dnia: {money(revenue)}.
        </li>
        <li className="flex gap-2.5">
          <Icon name="shield" size={14} className="mt-0.5 text-rose" />
          {deposits.length > 0
            ? `${deposits.length} rezerwacja bez zaliczki — do wyjaśnienia przed 12:00.`
            : 'Wszystkie zaliczki opłacone.'}
        </li>
        <li className="flex gap-2.5">
          <Icon name="bell" size={14} className="mt-0.5 text-rose" />
          Przypomnienia na jutro wychodzą automatycznie o 18:00.
        </li>
      </ul>
      <p className="mt-4 border-t border-white/10 pt-3 text-[11.5px] text-porcelain/40">
        Podsumowanie trafia rano na e-mail recepcji i na telefon właścicielki.
      </p>
    </section>
  )
}

/* ————————————————————— Widok ————————————————————— */

export default function Dashboard({ items, setItems, onBackToSite }) {
  const [toast, setToast] = useState(null)
  const [flashId, setFlashId] = useState(null)

  const push = (msg) => {
    setToast(msg)
    window.clearTimeout(push.t)
    push.t = window.setTimeout(() => setToast(null), 2600)
  }

  const handleAction = (r, status, msg) => {
    if (status) {
      setItems((prev) => prev.map((x) => (x.id === r.id ? { ...x, status, fresh: false } : x)))
    }
    setFlashId(r.id)
    window.clearTimeout(handleAction.t)
    handleAction.t = window.setTimeout(() => setFlashId(null), 1200)
    push(msg)
  }

  const igToday = items.filter((r) => r.source.startsWith('ig')).length
  const risky = items.filter((r) => r.risk !== 'niskie').length

  return (
    <div className="min-h-screen bg-linen/40">
      <header className="sticky top-0 z-30 border-b border-line bg-porcelain/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToSite}
              className="flex items-center gap-2 text-[12.5px] text-slate transition-colors hover:text-graphite"
            >
              <Icon name="arrowLeft" size={16} />
              <span className="hidden sm:inline">Wróć na stronę</span>
            </button>
            <span className="hidden h-4 w-px bg-line sm:block" />
            <div className="hidden sm:block">
              <p className="display text-[1.05rem] tracking-[0.16em] text-graphite">ELEON</p>
              <p className="text-[10.5px] uppercase tracking-wider text-mist">Panel kliniki</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Pill>
              <Icon name="calendar" size={12} /> Dziś
            </Pill>
            <Button size="sm" variant="outline" onClick={() => push('Eksport dnia gotowy (PDF)')}>
              Eksport dnia
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <Stat label="Wizyty dziś" value={items.length} sub="w tym 2 pierwsze wizyty" />
          <Stat
            label="Z Instagrama"
            value={igToday}
            sub="bio, story i kampanie"
            tone="rose"
            delay={60}
          />
          <Stat
            label="Do potwierdzenia"
            value={items.filter((r) => r.status === 'nowe').length}
            sub="reakcja średnio 11 min"
            delay={120}
          />
          <Stat
            label="Ryzyko no-show"
            value={risky}
            sub="oznaczone do przypomnienia"
            tone="medical"
            delay={180}
          />
          <Stat
            delay={240}
            label="Zaliczki"
            value={`${items.filter((r) => r.deposit.required > 0 && r.deposit.paid).length}/${
              items.filter((r) => r.deposit.required > 0).length
            }`}
            sub="opłacone / wymagane"
          />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.55fr_1fr]">
          <div className="min-w-0 space-y-8">
            <Timeline items={items} onAction={handleAction} flashId={flashId} />
            <Kanban items={items} onAction={handleAction} />
          </div>

          <div className="min-w-0 space-y-6">
            <DailySummary items={items} />
            <FollowUpPanel onToast={push} />
            <SourcePanel items={items} />
            <PopularityPanel />
          </div>
        </div>

        <p className="mt-10 max-w-3xl text-[11.5px] leading-relaxed text-mist">
          Panel demonstracyjny. Dane pacjentów są fikcyjne. W docelowym wdrożeniu rezerwacje ze
          strony kliniki trafiają tutaj razem ze znacznikiem źródła i notatką pacjenta. System można
          połączyć z Booksy albo zastąpić prostszym własnym systemem — decyzja należy do kliniki.
        </p>
      </main>

      {toast && (
        <div className="sheet-up fixed bottom-6 left-1/2 z-50 -translate-x-1/2 border border-line bg-graphite px-5 py-3 text-[13px] text-porcelain shadow-xl">
          {toast}
        </div>
      )}
    </div>
  )
}
