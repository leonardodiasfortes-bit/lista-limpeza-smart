const TONE_STYLES = {
  alert: 'bg-alert-light/80 backdrop-blur-sm text-alert border border-red-300/70',
  amber: 'bg-amber-light/80 backdrop-blur-sm text-amber border border-amber-300/70',
  navy: 'bg-navy-light/80 backdrop-blur-sm text-navy border border-blue-300/70',
  emerald: 'bg-emerald-light/80 backdrop-blur-sm text-emerald-dark border border-emerald-300/70',
}

export default function StatusTag({ label, tone }) {
  return (
    <span
      className={`inline-block rounded-full px-4 py-1.5 text-base font-semibold whitespace-nowrap ${TONE_STYLES[tone] || TONE_STYLES.navy}`}
    >
      {label}
    </span>
  )
}
