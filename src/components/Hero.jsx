import { useEffect, useState } from 'react'
import { BRAND } from '../brand.config'

const SLIDES = [
  '/images/hero-banner.jpg',
  '/images/hero-2.jpg',
  '/images/hero-3.jpg',
]

export default function Hero({ lang, openSize, openCatalog }) {
  const [idx, setIdx] = useState(0)
  const h = BRAND.hero

  useEffect(() => {
    const timer = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 5500)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)
  const next = () => setIdx((i) => (i + 1) % SLIDES.length)

  return (
    <section className="relative w-full h-[calc(100vh-32px)] min-h-[580px] overflow-hidden bg-[#D0D1D3] select-none">
      {SLIDES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${BRAND.name} — ${h.title[lang]} (${i + 1})`}
          className={`absolute inset-0 w-full h-full object-cover object-[center_20%] transition-opacity duration-700 ${
            idx === i ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/60 pointer-events-none" />

      {/* Стрелки переключения слайдов */}
      <button
        onClick={prev}
        aria-label="Предыдущий слайд"
        className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-black/25 hover:bg-black/55 text-white flex items-center justify-center transition"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M15 18l-6-6 6-6" /></svg>
      </button>
      <button
        onClick={next}
        aria-label="Следующий слайд"
        className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-black/25 hover:bg-black/55 text-white flex items-center justify-center transition"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M9 18l6-6-6-6" /></svg>
      </button>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center z-20 w-full px-4">
        <p className="text-xs uppercase tracking-[0.2em] text-white/90 mb-1.5">{h.eyebrow[lang]}</p>
        <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
          {BRAND.name} · {h.title[lang]}
        </h1>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            onClick={openCatalog}
            className="min-h-[44px] bg-black/40 backdrop-blur-sm border border-white/25 text-white px-7 py-3 text-xs tracking-widest uppercase hover:bg-white hover:text-black transition"
          >
            {h.primaryCta[lang]}
          </button>
          <button
            onClick={openSize}
            className="min-h-[44px] bg-black/40 backdrop-blur-sm border border-white/25 text-white px-7 py-3 text-xs tracking-widest uppercase hover:bg-white hover:text-black transition"
          >
            {h.secondaryCta[lang]}
          </button>
        </div>

        {/* Индикаторы слайдов */}
        <div className="flex justify-center gap-2 mt-5">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Слайд ${i + 1}`}
              className={`h-1 transition-all ${idx === i ? 'w-8 bg-white' : 'w-4 bg-white/45 hover:bg-white/75'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
