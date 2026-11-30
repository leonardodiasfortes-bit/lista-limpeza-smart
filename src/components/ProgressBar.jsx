const TONE_BAR = {
  alert: 'bg-alert shadow-[0_0_10px_rgba(220,38,38,0.5)]',
  amber: 'bg-amber shadow-[0_0_10px_rgba(217,119,6,0.5)]',
  navy: 'bg-navy shadow-[0_0_10px_rgba(30,64,175,0.5)]',
  emerald: 'bg-emerald shadow-[0_0_10px_rgba(5,150,105,0.5)]',
}

export default function ProgressBar({ percent, tone }) {
  return (
    <div
      className="h-4 w-full rounded-full bg-slate-200/70 overflow-hidden"
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full transition-all duration-500 ${TONE_BAR[tone] || TONE_BAR.navy}`}
        style={{ width: `${Math.max(4, percent)}%` }}
      />
    </div>
  )
}
