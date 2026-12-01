import { RotateCcw, Heart } from 'lucide-react'
import SlideShell from '../components/SlideShell'
import logoFull from '../assets/logo-klss.png'

export default function Encerramento({ onRestart }) {
  return (
    <SlideShell step={7} totalSteps={7}>
      <div className="flex flex-col items-center text-center gap-6">
        <img src={logoFull} alt="KL's — Sua lista inteligente" className="h-24 w-auto" />

        <div className="flex items-center gap-2 text-emerald-dark">
          <Heart size={24} className="fill-emerald text-emerald" />
          <p className="uppercase tracking-[0.2em] text-xs font-bold">Grupo 05</p>
          <Heart size={24} className="fill-emerald text-emerald" />
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-ink leading-none">Obrigado!</h1>

        <p className="text-slate-600 text-lg max-w-md">
          Agradecemos a atenção de todos. Ficamos à disposição para perguntas sobre o KL's.
        </p>

        <button
          type="button"
          onClick={onRestart}
          className="mt-2 min-h-[52px] flex items-center gap-2 bg-navy text-white font-bold text-lg rounded-2xl px-8 py-3 shadow-[0_8px_30px_rgba(30,64,175,0.35)] hover:bg-navy-dark transition-colors"
        >
          <RotateCcw size={22} />
          Reiniciar Demonstração
        </button>
      </div>
    </SlideShell>
  )
}
