import { Gift, Crown, Users, ArrowRight, Handshake, Megaphone, Tag, Sparkles } from 'lucide-react'
import SlideShell from '../components/SlideShell'
import { GLASS, GLASS_SUBTLE, GLASS_COLOR } from '../styles/glass'

const PLANS = [
  {
    icon: Gift,
    tone: 'bg-slate-400',
    title: 'Versão Gratuita',
    description: 'Sem scanner de NF — inclusão manual dos produtos.',
  },
  {
    icon: Crown,
    tone: 'bg-amber',
    title: 'Versão Premium',
    description: 'Scanner de NF para maior agilidade e entrega de relatórios comparativos.',
  },
]

const SIMULATION = [
  { users: '1.000', subscribers: '100', revenue: 'R$ 990' },
  { users: '3.000', subscribers: '300', revenue: 'R$ 2.970' },
  { users: '5.000', subscribers: '500', revenue: 'R$ 4.950' },
  { users: '10.000', subscribers: '1.000', revenue: 'R$ 9.900' },
]

const OTHER_SOURCES = [
  { icon: Handshake, label: 'Parcerias com supermercados' },
  { icon: Megaphone, label: 'Publicidade de marcas (indústria)' },
  { icon: Tag, label: 'Cupons de desconto' },
  { icon: Sparkles, label: 'Indicação de produtos e ofertas' },
]

export default function PotencialFinanceiro({ onContinue }) {
  return (
    <SlideShell step={6} totalSteps={7}>
      <div className="flex flex-col h-full gap-4">
        <div className="text-center shrink-0">
          <h1 className="text-2xl md:text-3xl font-extrabold text-ink leading-tight">
            Como apresentar o potencial financeiro?
          </h1>
          <p className="text-slate-600 mt-1 max-w-2xl mx-auto text-sm">
            Com uma versão gratuita e uma assinatura premium, simulamos uma receita recorrente.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 shrink-0">
          {PLANS.map((plan) => {
            const Icon = plan.icon
            return (
              <div key={plan.title} className={`${GLASS} rounded-2xl p-4 flex items-center gap-3`}>
                <div className={`${plan.tone} text-white rounded-2xl p-2.5 shrink-0`}>
                  <Icon size={22} />
                </div>
                <div>
                  <p className="font-bold text-ink leading-tight">{plan.title}</p>
                  <p className="text-slate-600 text-xs leading-snug">{plan.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className={`${GLASS} rounded-3xl p-5 flex-1 min-h-0 flex flex-col gap-3`}>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <p className="font-bold text-ink text-lg leading-tight">Simulação de receita mensal</p>
            <span className="text-[11px] font-bold uppercase tracking-wide text-navy bg-navy-light rounded-full px-2.5 py-1">
              Assinatura hipotética: R$ 9,90/mês
            </span>
          </div>
          <p className="text-slate-500 text-xs -mt-1">Premissa: 10% dos usuários ativos contratam a versão premium.</p>

          <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-bold uppercase tracking-wide text-slate-400 px-1">
            <span className="text-left flex items-center gap-1">
              <Users size={12} /> Usuários
            </span>
            <span>Assinantes</span>
            <span className="text-right">Receita</span>
          </div>

          <div className="flex flex-col gap-2">
            {SIMULATION.map((row) => (
              <div
                key={row.users}
                className={`${GLASS_SUBTLE} grid grid-cols-3 gap-2 rounded-xl px-3 py-2.5 items-center`}
              >
                <span className="font-bold text-ink text-left tabular-nums">{row.users}</span>
                <span className="text-slate-600 text-center tabular-nums">{row.subscribers}</span>
                <span className="font-extrabold text-emerald-dark text-right tabular-nums">{row.revenue}</span>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-slate-400 mt-auto">
            Receita bruta estimada, sem descontar impostos, taxas, custos de desenvolvimento, marketing e operação.
          </p>
        </div>

        <div className={`${GLASS_COLOR.navy} rounded-2xl p-4 shrink-0`}>
          <p className="text-white font-bold text-sm mb-2.5">Além da assinatura, outras possibilidades:</p>
          <div className="grid grid-cols-2 gap-2">
            {OTHER_SOURCES.map((source) => {
              const Icon = source.icon
              return (
                <div key={source.label} className="flex items-center gap-2 text-white/90 text-xs">
                  <Icon size={14} className="shrink-0" />
                  <span>{source.label}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="flex justify-center shrink-0">
          <button
            type="button"
            onClick={onContinue}
            className="min-h-[52px] flex items-center gap-2 bg-navy text-white font-bold text-lg rounded-2xl px-8 py-3 shadow-[0_8px_30px_rgba(30,64,175,0.35)] hover:bg-navy-dark transition-colors"
          >
            Continuar
            <ArrowRight size={22} />
          </button>
        </div>
      </div>
    </SlideShell>
  )
}
