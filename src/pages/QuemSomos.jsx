import { ArrowRight } from 'lucide-react'
import SlideShell from '../components/SlideShell'
import logoFull from '../assets/logo-klss.png'

const MEMBERS = [
  { name: 'Keven Armani', bio: null, avatar: null },
  { name: 'Léa Mooz', bio: null, avatar: null },
  { name: 'Leonardo Ceccon', bio: null, avatar: null },
  {
    name: 'Leonardo Dias',
    bio: 'Profissional do comércio exterior, com habilidade de desenvolvimento e programação.',
    avatar: null,
  },
  { name: 'Leticia Pacheco', bio: null, avatar: null },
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
    <SlideShell step={1} totalSteps={4}>
      <div className="flex flex-col items-center text-center gap-5">
        <img src={logoFull} alt="KL's — Sua lista inteligente" className="h-24 w-auto" />

        <div>
          <p className="uppercase tracking-[0.2em] text-xs font-bold text-navy mb-2">
            Projeto de Inovação Corporativa
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-ink leading-none">Grupo 05</h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 w-full max-w-4xl mt-1">
          {MEMBERS.map((member) => (
            <div
              key={member.name}
              className="flex flex-col items-center gap-2 bg-white/80 backdrop-blur rounded-2xl p-4 border-2 border-slate-200 shadow-sm"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-light text-emerald-dark flex items-center justify-center font-bold text-base overflow-hidden shrink-0">
                {member.avatar ? (
                  <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                ) : (
                  initialsOf(member.name)
                )}
              </div>
              <span className="font-semibold text-ink text-sm text-center leading-tight">{member.name}</span>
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
