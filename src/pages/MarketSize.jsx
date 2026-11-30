import { MapPin, Smartphone, Wifi, ArrowRight } from 'lucide-react'
import SlideShell from '../components/SlideShell'

const FUNNEL = [
  { label: 'População de Curitiba (estimativa 2026)', value: '1.832.183', width: '100%', tone: 'navy' },
  { label: 'Com 60 anos ou mais', value: '≈ 328 mil', width: '74%', tone: 'emerald' },
  { label: 'Com 65 anos ou mais', value: '≈ 227 mil', width: '52%', tone: 'amber' },
  { label: 'Com 80 anos ou mais', value: '≈ 48 mil', width: '30%', tone: 'alert' },
]

const TONE_BAR = {
  navy: 'bg-navy',
  emerald: 'bg-emerald',
  amber: 'bg-amber',
  alert: 'bg-alert',
}

export default function MarketSize({ onContinue }) {
  return (
    <SlideShell step={2} totalSteps={4}>
      <div className="flex flex-col h-full gap-4">
        <div className="text-center shrink-0">
          <div className="inline-flex items-center gap-1.5 bg-navy-light text-navy rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide mb-2">
            <MapPin size={14} />
            Curitiba e Região Metropolitana
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-ink leading-tight">Qual o tamanho desse mercado?</h1>
        </div>

        <div className="bg-white rounded-3xl border-2 border-slate-200 p-5 flex flex-col gap-3 flex-1 min-h-0 justify-center">
          {FUNNEL.map((tier) => (
            <div key={tier.label}>
              <div className="flex items-baseline justify-between mb-1 gap-2">
                <span className="font-semibold text-ink text-sm">{tier.label}</span>
                <span className="font-extrabold text-ink shrink-0">{tier.value}</span>
              </div>
              <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                <div className={`h-full rounded-full ${TONE_BAR[tier.tone]}`} style={{ width: tier.width }} />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 shrink-0">
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 flex items-center gap-3">
            <div className="bg-emerald text-white rounded-2xl p-2.5 shrink-0">
              <Smartphone size={22} />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-ink leading-none">80,3%</p>
              <p className="text-slate-600 text-sm">têm celular próprio (60+)</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 flex items-center gap-3">
            <div className="bg-navy text-white rounded-2xl p-2.5 shrink-0">
              <Wifi size={22} />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-ink leading-none">74,5%</p>
              <p className="text-slate-600 text-sm">usaram internet (60+)</p>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400 text-center shrink-0 max-w-xl mx-auto">
          Fontes: IBGE, Censo 2022 e estimativa populacional 2026 de Curitiba. Os percentuais de celular e internet são
          dados nacionais (PNAD Contínua TIC, 2025), usados aqui como referência de comportamento digital — não uma
          medição direta da Grande Curitiba.
        </p>

        <div className="flex justify-center shrink-0">
          <button
            type="button"
            onClick={onContinue}
            className="min-h-[52px] flex items-center gap-2 bg-navy text-white font-bold text-lg rounded-2xl px-8 py-3 shadow-md hover:bg-navy-dark transition-colors"
          >
            Continuar
            <ArrowRight size={22} />
          </button>
        </div>
      </div>
    </SlideShell>
  )
}
