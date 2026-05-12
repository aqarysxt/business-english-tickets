import { useState } from 'react'
import { useTTS } from '../hooks/useTTS.js'

export default function ReadMode({ ticket }) {
  const [showKz, setShowKz] = useState(false)
  const [showVocab, setShowVocab] = useState(true)
  const [showBullets, setShowBullets] = useState(true)
  const { speak, pause, resume, stop, speaking, paused } = useTTS()

  const onSpeak = () => {
    if (speaking) {
      paused ? resume() : pause()
    } else {
      speak(ticket.essay)
    }
  }

  return (
    <div className="space-y-5">
      {/* TTS + translation toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            onClick={onSpeak}
            className="rounded-lg bg-indigo-500 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-400 active:scale-95 transition"
          >
            {speaking ? (paused ? '▶ Жалғастыру' : '⏸ Пауза') : '🔊 Тыңдау'}
          </button>
          {speaking && (
            <button
              onClick={stop}
              className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 active:scale-95 transition"
            >
              ⏹ Тоқтату
            </button>
          )}
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={showKz}
            onChange={(e) => setShowKz(e.target.checked)}
            className="h-4 w-4 accent-indigo-500"
          />
          Қазақша аударманы көрсету
        </label>
      </div>

      {/* English essay */}
      <section>
        <SectionTitle icon="🇬🇧" text="Essay (English)" />
        <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-slate-100">
          {ticket.essay.split('\n\n').map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* Kazakh translation */}
      {showKz && (
        <section className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
          <SectionTitle icon="🇰🇿" text="Аударма (Қазақша)" />
          <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-slate-300">
            {ticket.essayKz.split('\n\n').map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {/* Vocabulary */}
      <section>
        <button
          onClick={() => setShowVocab((v) => !v)}
          className="flex w-full items-center justify-between"
        >
          <SectionTitle icon="📚" text={`Vocabulary (${ticket.vocab.length})`} />
          <span className="text-xs text-slate-500">{showVocab ? '▼' : '▶'}</span>
        </button>
        {showVocab && (
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {ticket.vocab.map((v, i) => (
              <div
                key={i}
                className="rounded-lg border border-slate-800 bg-slate-950/60 p-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-semibold text-indigo-300">{v.en}</div>
                  <button
                    onClick={() => speak(v.en, { rate: 0.85 })}
                    className="shrink-0 text-[10px] text-slate-500 hover:text-indigo-300"
                    title="Pronounce"
                  >
                    🔊
                  </button>
                </div>
                <div className="mt-0.5 text-xs text-slate-400">{v.kz}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Bullets */}
      <section>
        <button
          onClick={() => setShowBullets((v) => !v)}
          className="flex w-full items-center justify-between"
        >
          <SectionTitle icon="🎯" text={`Retell bullets (${ticket.bullets.length})`} />
          <span className="text-xs text-slate-500">{showBullets ? '▼' : '▶'}</span>
        </button>
        {showBullets && (
          <ul className="mt-2 space-y-1.5">
            {ticket.bullets.map((b, i) => (
              <li
                key={i}
                className="flex gap-2 rounded-lg bg-slate-950/40 px-3 py-2 text-sm text-slate-200"
              >
                <span className="text-indigo-400">{i + 1}.</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

function SectionTitle({ icon, text }) {
  return (
    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
      <span className="text-base leading-none">{icon}</span>
      <span>{text}</span>
    </div>
  )
}
