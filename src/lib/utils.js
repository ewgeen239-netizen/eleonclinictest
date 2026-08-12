/* Drobne pomocniki: ceny, daty, generowanie terminów, plik .ics */

export const cx = (...parts) => parts.filter(Boolean).join(' ')

export function priceLabel(t) {
  if (t.priceFrom === 0 && t.priceTo === 0) return 'Bezpłatnie'
  if (t.priceFrom === t.priceTo) return `${t.priceFrom} zł`
  return `${t.priceFrom}–${t.priceTo} zł`
}

export const money = (n) => `${n.toLocaleString('pl-PL')} zł`

const DAY_SHORT = ['niedz.', 'pon.', 'wt.', 'śr.', 'czw.', 'pt.', 'sob.']
const MONTH = [
  'stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca',
  'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia',
]

export function pad(n) {
  return String(n).padStart(2, '0')
}

/* Klucz dnia zawsze w czasie lokalnym — toISOString() przesuwałby datę o strefę. */
export const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function fromKey(key) {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function nextDays(count = 10, from = new Date()) {
  const out = []
  const start = new Date(from)
  start.setHours(0, 0, 0, 0)
  for (let i = 0; out.length < count; i++) {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    if (d.getDay() === 0) continue // niedziela — gabinet zamknięty
    out.push({
      key: toKey(d),
      date: d,
      dayShort: DAY_SHORT[d.getDay()],
      dayNum: d.getDate(),
      monthShort: MONTH[d.getMonth()].slice(0, 3),
      isToday: i === 0,
      isSaturday: d.getDay() === 6,
    })
  }
  return out
}

export function longDate(d) {
  return `${DAY_SHORT[d.getDay()]} ${d.getDate()} ${MONTH[d.getMonth()]}`
}

/* Deterministyczny "grafik" — te same wyniki przy tym samym dniu i specjaliście,
   dzięki czemu demo zachowuje się przewidywalnie podczas prezentacji. */
function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return Math.abs(h)
}

export function slotsFor(dayKey, specialistId, duration = 45) {
  const day = fromKey(dayKey)
  const saturday = day.getDay() === 6
  const open = 10
  const close = saturday ? 15 : 20
  const step = duration >= 60 ? 60 : 30
  const out = []
  for (let m = open * 60; m + duration <= close * 60; m += step) {
    const h = Math.floor(m / 60)
    const min = m % 60
    const label = `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`
    const seed = hash(`${dayKey}|${specialistId}|${label}`)
    const taken = seed % 10 < 4
    out.push({ label, taken, last: seed % 17 === 0 && !taken })
  }
  return out
}

/* Plik .ics generowany po stronie przeglądarki — w demo działa bez backendu */
export function icsHref({ title, dayKey, time, duration, location, description }) {
  const [h, m] = time.split(':').map(Number)
  const start = fromKey(dayKey)
  start.setHours(h, m, 0, 0)
  const end = new Date(start.getTime() + duration * 60000)
  const fmt = (d) =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(
      d.getMinutes()
    )}00`
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Eleon Clinic//Rezerwacje//PL',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@eleon.clinic`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${title}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT24H',
    'ACTION:DISPLAY',
    'DESCRIPTION:Przypomnienie o wizycie w Eleon Clinic',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`
}

/* Źródło wizyty pobierane z adresu (np. /?src=ig_story) — w realnym wdrożeniu
   ten sam mechanizm stoi za linkiem w bio i w kampaniach. */
export function detectSource() {
  if (typeof window === 'undefined') return 'direct'
  const p = new URLSearchParams(window.location.search)
  const src = p.get('src') || p.get('utm_source')
  const map = {
    ig_bio: 'ig_bio', bio: 'ig_bio', instagram: 'ig_bio',
    ig_story: 'ig_story', story: 'ig_story', stories: 'ig_story',
    ig_ads: 'ig_ads', ads: 'ig_ads',
    google: 'google', polecenie: 'polecenie', referral: 'polecenie',
  }
  return map[src] || 'direct'
}
