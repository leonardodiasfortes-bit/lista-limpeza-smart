import { TrendingUp, Lightbulb, ArrowRight, UserRound } from 'lucide-react'
import SlideShell from '../components/SlideShell'
import PersonaColumn from '../components/PersonaColumn'
import { GLASS_COLOR } from '../styles/glass'

const GAINS = [
  'Lista de compras organizada e sempre acessível',
  'Lembretes para não esquecer produtos',
  'Registrar com facilidade o que está acabando',
  'Economizar tempo e evitar deslocamentos',
  'Mais autonomia e tranquilidade',
  'Plataforma simples e intuitiva',
  'Segurança de que não esqueceu nada',
]

const GAIN_CREATORS = [
  'Mais organização da rotina doméstica',
  'Praticidade ao criar e consultar listas',
  'Economia de tempo no planejamento',
  'Mais autonomia e independência',
  'Tranquilidade e segurança nas compras',
  'Controle dos produtos de limpeza da casa',
]

export default function Ganhos({ onContinue }) {
  return (
    <SlideShell step={3} totalSteps={7}>
      <div className="flex flex-col h-full gap-4">
        <div className="text-center shrink-0">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-ink leading-tight">
            O que ela ganha com o sistema?
          </h1>
        </div>

        <div className={`${GLASS_COLOR.navy} flex items-center gap-4 text-white rounded-2xl p-4 shrink-0`}>
          <div className="bg-white/20 rounded-full p-3 shrink-0">
            <UserRound size={30} />
          </div>
          <div>
            <p className="text-xl font-extrabold tracking-tight leading-tight">Dona Maria, 68 anos</p>
            <p className="text-sm opacity-90">Nossa persona principal</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 flex-1 min-h-0">
          <PersonaColumn icon={TrendingUp} title="Ganhos" items={GAINS} tone="amber" />
          <PersonaColumn icon={Lightbulb} title="Criadores de Ganhos" items={GAIN_CREATORS} tone="violet" />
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
