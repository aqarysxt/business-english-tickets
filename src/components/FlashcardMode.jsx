import { useState, useEffect } from 'react'

export default function FlashcardMode({ ticket }) {
  const [flipped, setFlipped] = useState(false)

  useEffect(() => {
    setFlipped(false)
  }, [ticket.id])

  return (
    <div className="space-y-4">
      <p className="text-center text-xs text-slate-400">
        Тақырыпты оқы → есіңе түсіруге тырыс → картаны айналдыр
      </p>

      <div
        className="perspective"
        onClick={() => setFlipped((f) => !f)}
      >
        <div
          className={`preserve-3d relative h-[420px] sm:h-[460px] w-full cursor-pointer transition-transform duration-500 ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front */}
          <div className="backface-hidden absolute inset-0 rounded-2xl border border-indigo-500/40 bg-gradient-to-br from-indigo-900/50 to-slate-900 p-6 flex flex-col items-center justify-center text-center">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-400">
              Билет №{ticket.id}
            </div>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-white">
              {ticket.title}
            </h2>
            <p className="mt-6 text-xs text-slate-400">Жауапты есіңе түсір</p>
            <div className="mt-1 text-[11px] text-slate-500">(басу арқылы аш)</div>
          </div>

          {/* Back */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-2xl border border-emerald-500/40 bg-gradient-to-br from-emerald-950/40 to-slate-900 p-5 overflow-y-auto">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              Негізгі ойлар
            </div>
            <ul className="mt-3 space-y-2">
              {ticket.bullets.map((b, i) => (
                <li
                  key={i}
                  className="flex gap-2 rounded-lg bg-slate-950/60 px-3 py-2 text-[13px] text-slate-100"
                >
                  <span className="text-emerald-400 font-bold">{i + 1}.</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-lg border border-slate-800 bg-slate-950/50 p-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Top vocab
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ticket.vocab.slice(0, 6).map((v, i) => (
                  <span
                    key={i}
                    className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300"
                  >
                    {v.en}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => setFlipped((f) => !f)}
        className="w-full rounded-lg bg-indigo-500 px-3 py-3 text-sm font-semibold text-white hover:bg-indigo-400 active:scale-95 transition"
      >
        {flipped ? '↩ Қайта жабу' : '🔄 Картаны айналдыр'}
      </button>
    </div>
  )
}
