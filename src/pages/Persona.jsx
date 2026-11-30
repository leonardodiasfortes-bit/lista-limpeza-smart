import { Ear, MessageCircle, Frown, TrendingUp, Lightbulb, ArrowRight, UserRound } from 'lucide-react'
import SlideShell from '../components/SlideShell'
import { GLASS, GLASS_COLOR } from '../styles/glass'

const HEARS = [
  'Filhos: "Anota a lista, mãe!"',
  'Netos: "Tem um app que faz isso"',
  'Amigas: "Eu também esqueço sempre"',
  '"Tecnologia é difícil nessa idade"',
  'Dicas de uso do celular em família',
  'Ajuda: familiares e amigas que já usam',
]

const SAYS_AND_DOES = [
  'Usa papel, anotações ou tenta memorizar',
  'Costuma comprar sempre os mesmos itens',
  'Ao esquecer: "Ah, de novo!" e volta à loja',
  'Pode ter dificuldade com ferramentas digitais',
  'Prefere soluções simples e rápidas',
  'Pede ajuda só quando precisa',
]

const PAINS = [
  'Esquecer produtos importantes na hora da compra',
  'Chegar em casa e notar que faltaram itens',
  'Ter de voltar ao mercado por produtos esquecidos',
  'Dificuldade em manter a lista atualizada',
  'Não saber o que está acabando em casa',
  'Aplicativos complexos e difíceis de usar',
  'Frustração e perda de tempo com compras incompletas',
]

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

const TONE_STYLES = {
  navy: { chip: 'bg-navy-light text-navy', dot: 'bg-navy' },
  emerald: { chip: 'bg-emerald-light text-emerald-dark', dot: 'bg-emerald' },
  alert: { chip: 'bg-alert-light text-alert', dot: 'bg-alert' },
  amber: { chip: 'bg-amber-light text-amber', dot: 'bg-amber' },
  violet: { chip: 'bg-violet-100 text-violet-700', dot: 'bg-violet-500' },
}

function PersonaColumn({ icon: Icon, title, items, tone, className = '' }) {
  const styles = TONE_STYLES[tone]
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

export default function Persona({ onContinue }) {
  return (
    <SlideShell step={2} totalSteps={4}>
      <div className="flex flex-col gap-4">
        <div className="text-center shrink-0">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-ink leading-tight">
            Para quem é este sistema?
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

        <div className="grid grid-cols-2 gap-4">
          <PersonaColumn icon={Ear} title="Escuta" items={HEARS} tone="navy" />
          <PersonaColumn icon={MessageCircle} title="Diz e Faz" items={SAYS_AND_DOES} tone="emerald" />
          <PersonaColumn icon={Frown} title="Dores" items={PAINS} tone="alert" />
          <PersonaColumn icon={TrendingUp} title="Ganhos" items={GAINS} tone="amber" />
          <PersonaColumn
            icon={Lightbulb}
            title="Criadores de Ganhos"
            items={GAIN_CREATORS}
            tone="violet"
            className="col-span-2"
          />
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
