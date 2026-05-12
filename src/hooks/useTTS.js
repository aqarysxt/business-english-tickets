import { useEffect, useRef, useState } from 'react'

// Browser Text-to-Speech wrapper. Tries to pick an English voice.
export function useTTS() {
  const [speaking, setSpeaking] = useState(false)
  const [paused, setPaused] = useState(false)
  const utteranceRef = useRef(null)

  useEffect(() => {
    // Voices load asynchronously in some browsers
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    const ping = () => window.speechSynthesis.getVoices()
    ping()
    window.speechSynthesis.onvoiceschanged = ping
    return () => {
      window.speechSynthesis.cancel()
    }
  }, [])

  const pickVoice = () => {
    const voices = window.speechSynthesis.getVoices()
    return (
      voices.find((v) => /en[-_]?(US|GB)/i.test(v.lang) && /female|samantha|google/i.test(v.name)) ||
      voices.find((v) => /en[-_]?(US|GB)/i.test(v.lang)) ||
      voices.find((v) => v.lang?.toLowerCase().startsWith('en')) ||
      null
    )
  }

  const speak = (text, { rate = 0.95, pitch = 1 } = {}) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    const voice = pickVoice()
    if (voice) u.voice = voice
    u.lang = voice?.lang || 'en-US'
    u.rate = rate
    u.pitch = pitch
    u.onstart = () => {
      setSpeaking(true)
      setPaused(false)
    }
    u.onend = () => {
      setSpeaking(false)
      setPaused(false)
    }
    u.onerror = () => {
      setSpeaking(false)
      setPaused(false)
    }
    utteranceRef.current = u
    window.speechSynthesis.speak(u)
  }

  const pause = () => {
    if (window.speechSynthesis?.speaking) {
      window.speechSynthesis.pause()
      setPaused(true)
    }
  }

  const resume = () => {
    if (window.speechSynthesis?.paused) {
      window.speechSynthesis.resume()
      setPaused(false)
    }
  }

  const stop = () => {
    window.speechSynthesis?.cancel()
    setSpeaking(false)
    setPaused(false)
  }

  return { speak, pause, resume, stop, speaking, paused }
}
