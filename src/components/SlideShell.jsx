import { useEffect } from 'react'

export default function SlideShell({ step, totalSteps, children }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen w-full overflow-y-auto bg-bg flex flex-col relative">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-0">
        <div className="absolute -top-24 -left-20 w-96 h-96 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-[26rem] h-[26rem] rounded-full bg-navy/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-cyan-300/20 blur-3xl" />
      </div>

      <div className="relative z-10 flex-1 min-h-0 flex flex-col justify-center px-6 md:px-16 py-6 max-w-6xl mx-auto w-full">
        {children}
      </div>
      <div className="relative z-10 flex items-center justify-center gap-2 pb-6 shrink-0">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all ${
              i + 1 === step ? 'w-8 bg-navy' : 'w-1.5 bg-slate-300'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
