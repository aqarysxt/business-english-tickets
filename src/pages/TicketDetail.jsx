import { useParams, useNavigate, Link } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { tickets } from '../data/tickets.js'
import { useProgress, statusLabel, statusColor } from '../hooks/useProgress.js'
import ReadMode from '../components/ReadMode.jsx'
import FlashcardMode from '../components/FlashcardMode.jsx'
import RetellMode from '../components/RetellMode.jsx'

const TABS = [
  { key: 'read', label: '📖 Оқу', desc: 'Эссе + аударма + дыбыс' },
  { key: 'flash', label: '🎴 Карточка', desc: 'Тақырып → ашу' },
  { key: 'retell', label: '🎤 Айту', desc: 'Тек bullets — өзің айт' },
]

export default function TicketDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const ticket = useMemo(() => tickets.find((t) => String(t.id) === String(id)), [id])
  const { progress, setStatus } = useProgress()
  const [tab, setTab] = useState('read')

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [id, tab])

  if (!ticket) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-center">
        <p className="text-slate-400">Билет табылмады.</p>
        <Link to="/" className="mt-3 inline-block text-indigo-400 hover:text-indigo-300">
          ← Басына қайту
        </Link>
      </div>
    )
  }

  const status = progress[ticket.id] || 'new'
  const prevId = ticket.id > 1 ? ticket.id - 1 : null
  const nextId = ticket.id < tickets.length ? ticket.id + 1 : null

  return (
    <div>
      {/* Title block */}
      <div className="mb-4 rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
              Билет №{ticket.id}
            </div>
            <h1 className="mt-1 text-lg sm:text-xl font-extrabold leading-tight">
              {ticket.title}
            </h1>
          </div>
          <span className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-semibold ${statusColor[status]}`}>
            {statusLabel[status]}
          </span>
        </div>

        {/* Status buttons */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <StatusBtn
            active={status === 'new'}
            onClick={() => setStatus(ticket.id, 'new')}
            tone="slate"
            label="Жаңа"
          />
          <StatusBtn
            active={status === 'review'}
            onClick={() => setStatus(ticket.id, 'review')}
            tone="amber"
            label="Қайталау"
          />
          <StatusBtn
            active={status === 'learned'}
            onClick={() => setStatus(ticket.id, 'learned')}
            tone="emerald"
            label="Білемін ✓"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-4 grid grid-cols-3 gap-1 rounded-xl border border-slate-800 bg-slate-900 p-1">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-lg px-2 py-2 text-center transition ${
              tab === t.key
                ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <div className="text-[13px] font-semibold leading-tight">{t.label}</div>
            <div className="mt-0.5 text-[10px] text-slate-400 hidden sm:block">{t.desc}</div>
          </button>
        ))}
      </div>

      {/* Mode content */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
        {tab === 'read' && <ReadMode ticket={ticket} />}
        {tab === 'flash' && <FlashcardMode ticket={ticket} />}
        {tab === 'retell' && <RetellMode ticket={ticket} />}
      </div>

      {/* Prev / Next nav */}
      <div className="mt-5 flex items-center justify-between gap-2">
        <button
          disabled={!prevId}
          onClick={() => prevId && navigate(`/ticket/${prevId}`)}
          className="flex-1 rounded-lg border border-slate-800 bg-slate-900 px-3 py-3 text-sm font-medium text-slate-200 hover:bg-slate-800 disabled:opacity-30 active:scale-95 transition"
        >
          ← №{prevId ?? '—'}
        </button>
        <button
          disabled={!nextId}
          onClick={() => nextId && navigate(`/ticket/${nextId}`)}
          className="flex-1 rounded-lg bg-indigo-500 px-3 py-3 text-sm font-semibold text-white hover:bg-indigo-400 disabled:opacity-30 active:scale-95 transition"
        >
          №{nextId ?? '—'} →
        </button>
      </div>
    </div>
  )
}

function StatusBtn({ active, onClick, tone, label }) {
  const tones = {
    slate: active
      ? 'bg-slate-700 text-white border-slate-500'
      : 'bg-slate-800/50 text-slate-400 border-slate-800 hover:bg-slate-800',
    amber: active
      ? 'bg-amber-500/20 text-amber-200 border-amber-500/60'
      : 'bg-slate-800/50 text-slate-400 border-slate-800 hover:bg-amber-500/10 hover:text-amber-300',
    emerald: active
      ? 'bg-emerald-500/20 text-emerald-200 border-emerald-500/60'
      : 'bg-slate-800/50 text-slate-400 border-slate-800 hover:bg-emerald-500/10 hover:text-emerald-300',
  }
  return (
    <button
      onClick={onClick}
      className={`rounded-lg border px-2 py-2 text-xs font-semibold transition active:scale-95 ${tones[tone]}`}
    >
      {label}
    </button>
  )
}
