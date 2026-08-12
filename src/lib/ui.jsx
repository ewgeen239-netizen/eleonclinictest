import { useEffect, useRef } from 'react'
import { cx } from './utils'

/* ————— Ikony: cienka linia, jednolita siatka 24px, bez „słodkich” kształtów ————— */
const PATHS = {
  arrow: 'M4 12h16M14 6l6 6-6 6',
  arrowLeft: 'M20 12H4M10 18l-6-6 6-6',
  check: 'M4 12.5l5 5L20 6.5',
  close: 'M6 6l12 12M18 6L6 18',
  chevron: 'M6 9l6 6 6-6',
  clock: 'M12 7v5l3 2',
  calendar: 'M7 3v3M17 3v3M3 9h18M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z',
  phone:
    'M6 3h3l2 5-2.5 1.5a12 12 0 005 5L15 12l5 2v3a2 2 0 01-2.2 2A16 16 0 014 6.2 2 2 0 016 3z',
  message: 'M21 12a8 8 0 01-8 8H4l2-3a8 8 0 1115-5z',
  bell: 'M6 9a6 6 0 1112 0c0 5 2 6 2 6H4s2-1 2-6zM10 20a2 2 0 004 0',
  shield: 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z',
  user: 'M4 20a8 8 0 0116 0M12 4a4 4 0 110 8 4 4 0 010-8z',
  refresh: 'M20 11a8 8 0 10-2.3 6M20 5v6h-6',
  pin: 'M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zM12 8a2.5 2.5 0 110 5 2.5 2.5 0 010-5z',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  layers: 'M12 3l9 5-9 5-9-5 9-5zM3 14l9 5 9-5',
  instagram:
    'M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 8.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7zM17.2 6.9h.01',
  note: 'M8 3h8l4 4v14H4V3h4zM8 12h8M8 16h5',
  plus: 'M12 5v14M5 12h14',
  star: 'M12 4l2.3 4.7 5.2.8-3.8 3.6.9 5.1-4.6-2.4-4.6 2.4.9-5.1L4.5 9.5l5.2-.8L12 4z',
  tag: 'M4 4h7l9 9-7 7-9-9V4zM8.5 8.5h.01',
  leaf: 'M20 4s-1 12-9 15c-4 1.5-7-1-7-4 0-6 7-9 16-11zM8 17c2-4 5-6 9-8',
  history: 'M4 12a8 8 0 108-8 8 8 0 00-6.9 4M4 5v4h4M12 8v4.5l3 1.8',
}

export function Icon({ name, className = '', size = 18, strokeWidth = 1.4 }) {
  const d = PATHS[name]
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx('shrink-0', className)}
      aria-hidden="true"
    >
      {name === 'clock' && <circle cx="12" cy="12" r="9" />}
      <path d={d} />
    </svg>
  )
}

/* ————— Przyciski ————— */
export function Button({
  as: Tag = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xs font-medium tracking-wide transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none select-none'
  const sizes = {
    sm: 'text-[13px] px-4 h-9',
    md: 'text-sm px-6 h-11',
    lg: 'text-[15px] px-8 h-13',
  }
  const variants = {
    primary: 'bg-graphite text-porcelain hover:bg-black active:scale-[0.99]',
    rose: 'bg-rose text-white hover:bg-[#a5776e] active:scale-[0.99]',
    outline:
      'border border-line bg-transparent text-graphite hover:border-graphite hover:bg-linen/60',
    ghost: 'text-slate hover:text-graphite hover:bg-linen',
    light: 'bg-porcelain text-graphite hover:bg-white',
    medical: 'bg-medical text-white hover:bg-medicaldeep active:scale-[0.99]',
  }
  return (
    <Tag className={cx(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </Tag>
  )
}

export function Pill({ children, tone = 'default', className = '' }) {
  const tones = {
    default: 'border-line text-slate bg-white/60',
    rose: 'border-rosesoft text-rose bg-rosesoft/30',
    dark: 'border-white/20 text-porcelain/80 bg-white/5',
    sage: 'border-sage/30 text-sage bg-sage/10',
    clay: 'border-clay/30 text-clay bg-clay/10',
    medical: 'border-medicalsoft text-medicaldeep bg-medicalsoft/50',
  }
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] tracking-wide',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  )
}

/* Segmentowany wybór kategorii — pigułki, nie zwykłe przyciski.
   Na mobile przewija się poziomo, aktywny element sam wjeżdża w kadr. */
export function Segmented({ items, value, onChange, className = '' }) {
  const railRef = useRef(null)

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    const active = rail.querySelector('[data-active="true"]')
    if (!active) return
    const r = active.getBoundingClientRect()
    const c = rail.getBoundingClientRect()
    if (r.left < c.left || r.right > c.right) {
      rail.scrollTo({
        left: active.offsetLeft - rail.clientWidth / 2 + active.clientWidth / 2,
        behavior: 'smooth',
      })
    }
  }, [value])

  return (
    <div
      ref={railRef}
      role="tablist"
      className={cx(
        'no-scrollbar flex gap-1 overflow-x-auto rounded-full border border-line bg-white/70 p-1.5 backdrop-blur-sm',
        className
      )}
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      {items.map((item) => {
        const on = value === item.id
        return (
          <button
            key={item.id}
            role="tab"
            aria-selected={on}
            data-active={on}
            onClick={() => onChange(item.id)}
            className={cx(
              'group relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[13px] tracking-wide transition-all duration-300',
              on
                ? 'bg-linen text-graphite ring-1 ring-rosesoft'
                : 'text-slate hover:bg-linen/60 hover:text-graphite'
            )}
            style={on ? { boxShadow: '0 1px 2px rgba(31,28,26,0.06)' } : undefined}
          >
            <span
              className={cx(
                'h-1.5 w-1.5 rounded-full transition-all duration-300',
                on ? 'scale-100 bg-rose' : 'scale-0 bg-transparent'
              )}
            />
            <span className={cx('-ml-1 transition-all duration-300', on && 'ml-0')}>
              {item.label}
            </span>
            {item.count != null && (
              <span
                className={cx(
                  'text-[11px] tabular-nums transition-colors',
                  on ? 'text-rose' : 'text-mist'
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

/* Chip metadanych na karcie zabiegu */
export function Chip({ icon, children, tone = 'default', className = '' }) {
  const tones = {
    default: 'border-line/80 bg-white/60 text-slate',
    rose: 'border-rosesoft bg-rosesoft/25 text-rose',
    medical: 'border-medicalsoft bg-medicalsoft/40 text-medicaldeep',
    champagne: 'border-champagne/40 bg-champagne/15 text-[#8a7657]',
    clay: 'border-clay/30 bg-clay/8 text-clay',
  }
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11.5px] leading-none',
        tones[tone],
        className
      )}
    >
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  )
}

export function Eyebrow({ children, className = '' }) {
  return <p className={cx('eyebrow text-rose', className)}>{children}</p>
}

export function SectionHead({ eyebrow, title, lead, align = 'left', className = '' }) {
  return (
    <div
      className={cx(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <h2 className="display text-3xl leading-[1.12] text-graphite sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {lead && <p className="mt-4 text-[15px] leading-relaxed text-slate">{lead}</p>}
    </div>
  )
}

export function Divider({ className = '' }) {
  return <div className={cx('h-px w-full bg-line', className)} />
}

/* Neutralny wypełniacz obrazowy — bez zdjęć pacjentów i bez stocku */
export function Plate({ className = '', label, tone = 'linen' }) {
  const tones = {
    linen: 'from-linen via-sand to-linen',
    rose: 'from-rosesoft/70 via-linen to-sand',
    graphite: 'from-graphite via-[#2c2825] to-graphite',
  }
  return (
    <div
      className={cx(
        'relative overflow-hidden bg-gradient-to-br',
        tones[tone],
        className
      )}
    >
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            'radial-gradient(120% 90% at 30% 20%, rgba(255,255,255,0.75), transparent 60%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.35] mix-blend-multiply"
        style={{
          backgroundImage:
            'repeating-linear-gradient(115deg, rgba(0,0,0,0.035) 0 1px, transparent 1px 14px)',
        }}
      />
      {label && (
        <span
          className={cx(
            'absolute bottom-3 left-3 eyebrow',
            tone === 'graphite' ? 'text-porcelain/50' : 'text-mist'
          )}
        >
          {label}
        </span>
      )}
    </div>
  )
}
