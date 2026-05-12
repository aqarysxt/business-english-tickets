import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { tickets } from '../data/tickets.js'
import { useProgress, statusLabel, statusColor } from '../hooks/useProgress.js'

const FILTERS = [
  { key: 'all', label: 'Барлығы' },
  { key: 'new', label: 'Жаңа' },
  { key: 'review', label: 'Қайталау' },
  { key: 'learned', label: 'Білемін' },
]

export default function Home() {
  const { progress, reset } = useProgress()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return tickets.filter((t) => {
      const st = progress[t.id] || 'new'
      if (filter !== 'all' && st !== filter) return false
      if (!q) return true
      return t.title.toLowerCase().includes(q) || String(t.id) === q
    })
  }, [query, filter, progress])

  const stats = useMemo(() => {
    let learned = 0, review = 0
    for (const t of tickets) {
      const st = progress[t.id]
      if (st === 'learned') learned++
      else if (st === 'review') review++
    }
    return { learned, review, total: tickets.length }
  }, [progress])

  const randomTicket = () => {
    const list = filtered.length ? filtered : tickets
    const t = list[Math.floor(Math.random() * list.length)]
    window.location.hash = `#/ticket/${t.id}`
  }

  return (
    <div>
      {/* Hero / stats */}
      <section className="mb-5 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              30 билетке 2 сағатта дайындал
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Қысқа эссе · қазақша аударма · vocab · retell bullets · TTS
            </p>
          </div>
          <button
            onClick={randomTicket}
            className="shrink-0 rounded-lg bg-indigo-500 px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-400 active:scale-95 transition"
          >
            🎲 Кездейсоқ билет
          </button>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <Stat label="Барлығы" value={stats.total} color="text-slate-200" />
          <Stat label="Қайталау" value={stats.review} color="text-amber-300" />
          <Stat label="Білемін" value={stats.learned} color="text-emerald-300" />
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all"
            style={{ width: `${(stats.learned / stats.total) * 100}%` }}
          />
        </div>
      </section>

      {/* Search + filter */}
      <section className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          type="text"
          inputMode="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Билет № немесе тақырып іздеу..."
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm placeholder-slate-500 focus:border-indigo-400 focus:outline-none"
        />
        <div className="flex gap-1 overflow-x-auto">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition ${
                filter === f.key
                  ? 'bg-indigo-500 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Tickets grid */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {filtered.map((t) => {
          const st = progress[t.id] || 'new'
          return (
            <Link
              key={t.id}
              to={`/ticket/${t.id}`}
              className="group rounded-xl border border-slate-800 bg-slate-900 p-4 transition hover:border-indigo-500/50 hover:bg-slate-900/80 active:scale-[0.99]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
                    Билет №{t.id}
                  </div>
                  <div className="mt-1 text-[15px] font-semibold leading-snug text-slate-100 group-hover:text-white">
                    {t.title}
                  </div>
                </div>
                <span className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold ${statusColor[st]}`}>
                  {statusLabel[st]}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-500">
                <span>📖 {t.essay.length > 600 ? 'long' : 'short'}</span>
                <span>·</span>
                <span>📚 {t.vocab.length} sözdik</span>
                <span>·</span>
                <span>🎯 {t.bullets.length} retell</span>
              </div>
            </Link>
          )
        })}
      </section>

      {filtered.length === 0 && (
        <div className="mt-8 text-center text-sm text-slate-500">Билет табылмады.</div>
      )}

      {/* Reset progress */}
      {(stats.learned > 0 || stats.review > 0) && (
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              if (confirm('Барлық прогресс өшіріледі. Сенімдісіз бе?')) reset()
            }}
            className="text-[11px] text-slate-500 hover:text-rose-400"
          >
            Прогрессті тазалау
          </button>
        </div>
      )}
    </div>
  )
}

function Stat({ label, value, color }) {
  return (
    <div className="rounded-lg bg-slate-900/70 p-2">
      <div className={`text-xl font-bold ${color}`}>{value}</div>
      <div className="text-[10px] uppercase tracking-wider text-slate-500">{label}</div>
    </div>
  )
}
