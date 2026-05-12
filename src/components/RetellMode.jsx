import { useEffect, useState } from 'react'

const TARGET_SECONDS = 90 // suggested retell length

export default function RetellMode({ ticket }) {
  const [running, setRunning] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    setRunning(false)
    setSeconds(0)
    setRevealed(false)
  }, [ticket.id])

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [running])

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')
  const progress = Math.min(seconds / TARGET_SECONDS, 1)

  return (
    <div className="space-y-5">
      <p className="text-center text-xs text-slate-400">
        Тек bullets көрсетіледі. Дауыстап өз сөзіңмен айт.
      </p>

      {/* Timer */}
      <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-center">
        <div className="text-[10px] uppercase tracking-widest text-slate-500">Уақыт</div>
        <div className="mt-1 font-mono text-4xl font-bold tabular-nums text-white">
          {mm}:{ss}
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className={`h-full rounded-full transition-all ${
              progress >= 1 ? 'bg-emerald-400' : 'bg-indigo-400'
            }`}
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div className="mt-1.5 text-[10px] text-slate-500">
          Мақсат: ~{TARGET_SECONDS}сек
        </div>

        <div className="mt-4 flex justify-center gap-2">
          {!running && seconds === 0 && (
            <button
              onClick={() => setRunning(true)}
              className="rounded-lg bg-rose-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-rose-500/20 hover:bg-rose-400 active:scale-95 transition"
            >
              🎤 Бастау
            </button>
          )}
          {running && (
            <button
              onClick={() => setRunning(false)}
              className="rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-900 hover:bg-amber-400 active:scale-95 transition"
            >
              ⏸ Пауза
            </button>
          )}
          {!running && seconds > 0 && (
            <>
              <button
                onClick={() => setRunning(true)}
                className="rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400 active:scale-95 transition"
              >
                ▶ Жалғастыру
              </button>
              <button
                onClick={() => {
                  setRunning(false)
                  setSeconds(0)
                }}
                className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-700 active:scale-95 transition"
              >
                ↺ Қайта
              </button>
            </>
          )}
        </div>
      </div>

      {/* Bullets */}
      <section>
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          🎯 Тірек нүктелер
        </div>
        <ul className="mt-2 space-y-2">
          {ticket.bullets.map((b, i) => (
            <li
              key={i}
              className="flex gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm text-slate-100"
            >
              <span className="text-indigo-400 font-bold">{i + 1}.</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Vocab compact */}
      <section>
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
          📚 Қажет vocab
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ticket.vocab.map((v, i) => (
            <span
              key={i}
              className="rounded-full border border-slate-800 bg-slate-950/60 px-2.5 py-1 text-[11px] text-slate-200"
              title={v.kz}
            >
              {v.en}
            </span>
          ))}
        </div>
      </section>

      {/* Reveal essay */}
      <section>
        <button
          onClick={() => setRevealed((r) => !r)}
          className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2.5 text-sm font-semibold text-slate-300 hover:bg-slate-900 transition"
        >
          {revealed ? '🙈 Эссені жасыру' : '👁 Эссені тексеру үшін аш'}
        </button>
        {revealed && (
          <div className="mt-3 rounded-lg border border-slate-800 bg-slate-950/60 p-4 space-y-3 text-[14px] leading-relaxed text-slate-300">
            {ticket.essay.split('\n\n').map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
