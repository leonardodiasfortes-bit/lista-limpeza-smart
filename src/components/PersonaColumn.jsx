import { GLASS } from '../styles/glass'

export const PERSONA_TONE_STYLES = {
  navy: { chip: 'bg-navy-light text-navy', dot: 'bg-navy' },
  emerald: { chip: 'bg-emerald-light text-emerald-dark', dot: 'bg-emerald' },
  alert: { chip: 'bg-alert-light text-alert', dot: 'bg-alert' },
  amber: { chip: 'bg-amber-light text-amber', dot: 'bg-amber' },
  violet: { chip: 'bg-violet-100 text-violet-700', dot: 'bg-violet-500' },
}

export default function PersonaColumn({ icon: Icon, title, items, tone, className = '' }) {
  const styles = PERSONA_TONE_STYLES[tone]
  return (
    <div className={`${GLASS} flex flex-col min-h-0 rounded-3xl p-4 ${className}`}>
      <div
        className={`inline-flex items-center gap-1.5 self-start ${styles.chip} rounded-full px-3 py-1 mb-3 font-bold text-sm`}
      >
        <Icon size={16} />
        {title}
      </div>
      <ul className="flex flex-col gap-1.5 overflow-y-auto min-h-0">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm leading-snug">
            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${styles.dot} shrink-0`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
