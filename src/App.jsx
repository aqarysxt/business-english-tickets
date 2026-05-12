import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import TicketDetail from './pages/TicketDetail.jsx'

export default function App() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-800/60 bg-slate-950/85 backdrop-blur safe-top">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 text-sm font-extrabold text-slate-950">
              BE
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-tight">Business English</div>
              <div className="text-[11px] text-slate-400 -mt-0.5">Билет Тренажёрі · 30 эссе</div>
            </div>
          </Link>
          {!isHome && (
            <Link
              to="/"
              className="text-xs font-medium text-slate-300 hover:text-white px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700"
            >
              ← Барлық билеттер
            </Link>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 safe-bottom">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ticket/:id" element={<TicketDetail />} />
        </Routes>
      </main>

      <footer className="border-t border-slate-800/60 py-6 text-center text-[11px] text-slate-500">
        ESIL University · Business English Intermediate · 2026
      </footer>
    </div>
  )
}
