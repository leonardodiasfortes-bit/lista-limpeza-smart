import { PiggyBank, Recycle, Box } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { getStatus, computeDuration, CONSUMPTION_LEVELS } from '../data/initialData'
import ProgressBar from '../components/ProgressBar'
import StatusTag from '../components/StatusTag'
import ProductIcon from '../components/ProductIcon'
import { formatBRL } from '../utils/format'
import { GLASS, GLASS_SUBTLE, GLASS_COLOR } from '../styles/glass'

export default function Home() {
  const { state, products } = useApp()
  const { profile } = state
  const firstName = profile?.name?.trim().split(' ')[0] || 'Visitante'
  const consumptionLabel = CONSUMPTION_LEVELS.find((l) => l.id === profile?.consumption)?.label

  return (
    <div className="flex flex-col gap-6">
      {profile && (
        <section>
          <h2 className="text-2xl font-bold tracking-tight leading-tight">Olá, {firstName}!</h2>
          <p className="text-slate-600">
            Casa com {profile.people} pessoas • {profile.rooms} cômodos • {profile.bathrooms} banheiros • Consumo{' '}
            {consumptionLabel}
          </p>
        </section>
      )}

      <section className="flex flex-col gap-3">
        <div className={`${GLASS_COLOR.emerald} relative overflow-hidden rounded-3xl p-6 text-white`}>
          <div className="relative z-10 flex items-start gap-4">
            <PiggyBank size={36} className="shrink-0" />
            <div>
              <p className="text-sm font-medium opacity-90">Economia no mês</p>
              <p className="text-4xl font-extrabold tracking-tight tabular-nums leading-tight">
                {formatBRL(state.impact.savings)}
              </p>
            </div>
          </div>
          <svg
            viewBox="0 0 200 50"
            className="absolute bottom-0 left-0 w-full h-16 opacity-30"
            preserveAspectRatio="none"
          >
            <path
              d="M0 40 L25 32 L50 36 L75 20 L100 26 L125 12 L150 18 L175 6 L200 10"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className={`${GLASS_SUBTLE} rounded-2xl p-4 flex items-center gap-3`}>
          <div className="bg-navy text-white rounded-2xl p-2.5 shrink-0">
            <Recycle size={22} />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Sustentabilidade</p>
            <p className="text-lg font-extrabold tracking-tight tabular-nums text-ink leading-tight">
              {state.impact.packagesAvoided} embalagens plásticas evitadas
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold tracking-tight mb-3 flex items-center gap-2">
          <Box size={26} className="text-navy" />
          Minha Despensa
        </h2>
        <div className="flex flex-col gap-3">
          {Object.entries(state.pantry).map(([productId, percent]) => {
            const product = products[productId]
            const status = getStatus(percent)
            return (
              <div key={productId} className={`${GLASS} rounded-2xl p-4 flex gap-3`}>
                <ProductIcon productId={productId} size={52} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-3 flex-wrap mb-2">
                    <p className="font-bold text-lg tracking-tight">{product.name}</p>
                    <StatusTag label={status.label} tone={status.tone} />
                  </div>
                  <div className="flex items-center gap-3">
                    <ProgressBar percent={percent} tone={status.tone} />
                    <span className="font-semibold text-slate-600 w-16 text-right tabular-nums">{percent}%</span>
                  </div>
                  <p className="text-slate-500 mt-2">
                    Dura em média <strong className="text-ink tabular-nums">{computeDuration(productId, profile)} dias</strong> com
                    seu perfil
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
