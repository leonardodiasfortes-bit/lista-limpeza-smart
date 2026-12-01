import { ArrowRight } from 'lucide-react'
import SlideShell from '../components/SlideShell'
import logoIcon from '../assets/logo-icon.png'
import avatarKeven from '../assets/avatars/avatar-1.jpg'
import avatarLeticia from '../assets/avatars/avatar-2.jpg'
import avatarLea from '../assets/avatars/avatar-3.jpg'
import avatarCeccon from '../assets/avatars/avatar-4.jpg'
import avatarDias from '../assets/avatars/avatar-5.jpg'
import { GLASS } from '../styles/glass'

const MEMBERS = [
  {
    name: 'Keven Armani',
    role: 'CEO',
    bio: 'Estudante recém-formado em Negócios Internacionais e empreendedor.',
    avatar: avatarKeven,
  },
  {
    name: 'Léa Mooz',
    role: 'COO',
    bio: 'Supervisora Administrativa no segmento industrial, com experiência em gestão administrativa, planejamento e desenvolvimento de processos.',
    avatar: avatarLea,
  },
  {
    name: 'Leonardo Ceccon',
    role: 'CFO',
    bio: 'Profissional da área administrativa no segmento industrial, com experiência em recursos humanos e finanças.',
    avatar: avatarCeccon,
  },
  {
    name: 'Leonardo Dias',
    role: 'CIO',
    bio: 'Profissional do comércio exterior, com habilidade de gestão de pessoas, desenvolvimento de sistemas e automações.',
    avatar: avatarDias,
  },
  {
    name: 'Letícia Pacheco',
    role: 'COO',
    bio: 'Profissional da área comercial no segmento industrial, com habilidades em planejamento e gestão.',
    avatar: avatarLeticia,
  },
]

function initialsOf(name) {
  return name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export default function QuemSomos({ onContinue }) {
  return (
    <SlideShell step={1} totalSteps={7}>
      <div className="flex flex-col items-center text-center gap-5">
        <div className="flex flex-col items-center gap-1">
          <img src={logoIcon} alt="Listou" className="h-20 w-20" />
          <p className="text-4xl font-extrabold tracking-tight text-ink leading-none">Listou</p>
          <p className="text-slate-500 font-semibold">Sua lista inteligente</p>
        </div>

        <div>
          <p className="uppercase tracking-[0.2em] text-xs font-bold text-navy mb-2">
            Projeto de Inovação Corporativa
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-ink leading-none">Grupo 05</h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 w-full max-w-4xl mt-1">
          {MEMBERS.map((member) => (
            <div key={member.name} className={`${GLASS} flex flex-col items-center gap-2 rounded-2xl p-4`}>
              <div className="w-14 h-14 rounded-full bg-emerald-light text-emerald-dark flex items-center justify-center font-bold text-base overflow-hidden shrink-0">
                {member.avatar ? (
                  <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                ) : (
                  initialsOf(member.name)
                )}
              </div>
              <span className="font-semibold text-ink text-sm text-center leading-tight">{member.name}</span>
              {member.role && (
                <span className="text-[10px] font-bold uppercase tracking-wide text-navy bg-navy-light rounded-full px-2 py-0.5">
                  {member.role}
                </span>
              )}
              {member.bio && (
                <span className="text-[11px] text-slate-500 text-center leading-snug">{member.bio}</span>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="mt-2 min-h-[52px] flex items-center gap-2 bg-navy text-white font-bold text-lg rounded-2xl px-8 py-3 shadow-md hover:bg-navy-dark transition-colors"
        >
          Continuar
          <ArrowRight size={22} />
        </button>
      </div>
    </SlideShell>
  )
}
