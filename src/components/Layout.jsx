import { useState } from 'react'
import { Home, ScanLine, ShoppingCart, History, RotateCcw, AlertTriangle, Flag } from 'lucide-react'
import { FooterAdBanner } from './AdBanner'
import Modal from './Modal'
import Logo from './Logo'
import { useApp } from '../context/AppContext'
import { GLASS, GLASS_STRONG } from '../styles/glass'

const TABS = [
  { id: 'inicio', label: 'Início', icon: Home },
  { id: 'ler-nota', label: 'Ler Nota', icon: ScanLine },
  { id: 'lista', label: 'Lista e Mercados', icon: ShoppingCart },
  { id: 'historico', label: 'Histórico', icon: History },
]

export default function Layout({ activeTab, setActiveTab, children, onEndPresentation }) {
  const { dispatch } = useApp()
  const [showResetConfirm, setShowResetConfirm] = useState(false)

  function confirmReset() {
    dispatch({ type: 'RESET' })
    setActiveTab('inicio')
    setShowResetConfirm(false)
  }

  return (
    <div className="min-h-full flex flex-col text-ink">
      <header className="sticky top-3 z-40 mx-3">
        <div className={`${GLASS} rounded-3xl px-4 py-3 flex items-center gap-3`}>
          <Logo />
          <div>
            <h1 className="text-xl font-bold tracking-tight leading-tight">Listou</h1>
            <p className="text-xs text-slate-500 -mt-0.5">Lista de Limpeza Inteligente</p>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full px-3 pt-4 pb-3">{children}</main>

      <div className="px-3 pb-3">
        <FooterAdBanner />
      </div>

      <div className="px-3 pb-3 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => setShowResetConfirm(true)}
          className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-600 px-3 py-1.5 rounded-full"
        >
          <RotateCcw size={14} />
          Reiniciar Demonstração
        </button>
        <button
          type="button"
          onClick={onEndPresentation}
          className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-600 px-3 py-1.5 rounded-full"
        >
          <Flag size={14} />
          Encerrar Demonstração
        </button>
      </div>

      <nav className="sticky bottom-3 z-40 mx-3">
        <ul className={`${GLASS_STRONG} rounded-3xl p-2 grid grid-cols-4 gap-1.5`}>
          {TABS.map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <li key={tab.id}>
                <button
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2 font-semibold transition-all ${
                    active
                      ? 'bg-navy text-white shadow-[0_0_16px_rgba(30,64,175,0.45)]'
                      : 'text-slate-500 hover:text-navy hover:bg-white/60'
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-[10px] leading-none text-center">{tab.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <Modal open={showResetConfirm} onClose={() => setShowResetConfirm(false)}>
        <div className="flex items-start gap-3 mb-4">
          <AlertTriangle size={32} className="text-amber shrink-0" />
          <h3 className="text-xl font-bold">Reiniciar demonstração?</h3>
        </div>
        <p className="text-ink mb-6">
          Todos os dados, incluindo o cadastro, voltarão ao estado inicial e você verá a tela de boas-vindas
          novamente.
        </p>
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={confirmReset}
            className="min-h-[48px] flex-1 bg-navy text-white font-bold rounded-xl px-4 py-3 hover:bg-navy-dark transition-colors"
          >
            Sim, reiniciar
          </button>
          <button
            type="button"
            onClick={() => setShowResetConfirm(false)}
            className="min-h-[48px] flex-1 bg-slate-100 hover:bg-slate-200 text-ink font-semibold rounded-xl px-4 py-3"
          >
            Cancelar
          </button>
        </div>
      </Modal>
    </div>
  )
}
