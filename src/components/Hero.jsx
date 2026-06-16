import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Play, ArrowRight, Sparkles } from 'lucide-react'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 100])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 grid-bg" />
      <motion.div style={{ y, opacity }} className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-brand/15 blur-[120px] animate-glow-pulse" />
        <div className="absolute top-1/3 -right-40 h-[400px] w-[400px] rounded-full bg-brand/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[300px] w-[600px] rounded-full bg-brand/8 blur-[120px]" />
      </motion.div>

      <div className="container-x grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="chip mb-6 sm:mb-8"
          >
            <Sparkles size={11} /> 15 lat doświadczenia
          </motion.div>

          <h1 className="text-fluid-h1 font-black leading-[1.02] mb-5 sm:mb-6 text-balance">
            Tworzymy<br />
            <span className="grad-text relative inline-block">
              niezapomniane
              <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 300 12" fill="none" aria-hidden>
                <path d="M2 9C50 3 150 3 298 7" stroke="url(#g)" strokeWidth="3" strokeLinecap="round" />
                <defs><linearGradient id="g" x1="0" x2="300"><stop stopColor="#A8FF6C" stopOpacity="0"/><stop offset="0.5" stopColor="#7DD13F"/><stop offset="1" stopColor="#5BA82A" stopOpacity="0"/></linearGradient></defs>
              </svg>
            </span><br />
            wydarzenia
          </h1>

          <p className="text-base sm:text-lg text-white/65 max-w-xl mb-8 sm:mb-10 leading-relaxed text-pretty">
            Agencja eventowa z pełnym zakresem usług. Organizujemy imprezy firmowe, eventy, konferencje i gale na najwyższym poziomie.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link to="/kontakt" className="btn-primary group">
              Zapytaj o wycenę
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <button className="btn-secondary group" aria-label="Obejrzyj showreel">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-brand/20 ring-1 ring-brand/50 transition group-hover:scale-110">
                <Play size={12} fill="currentColor" className="text-brand ml-0.5" />
              </span>
              Showreel
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-10 sm:mt-12 flex items-center gap-5 text-xs text-white/40">
            <div className="flex -space-x-2">
              {[0,1,2,3].map(i => (
                <div key={i} className="h-8 w-8 rounded-full border-2 border-ink-950 bg-gradient-to-br from-brand/40 to-brand-dark grid place-items-center text-[10px] font-bold text-white">
                  {['LM','AM','BM','PO'][i]}
                </div>
              ))}
            </div>
            <span><span className="text-brand font-bold">250+</span> zaufanych klientów</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-video rounded-3xl overflow-hidden glow-ring border border-brand/20 shadow-glow-brand-lg bg-gradient-to-br from-brand/40 via-brand-dark/40 to-ink-700">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(125,209,63,0.25),transparent_70%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_40%,rgba(0,0,0,0.3))]" />

            <button className="absolute inset-0 grid place-items-center group" aria-label="Odtwórz showreel">
              <span className="absolute h-24 w-24 lg:h-28 lg:w-28 rounded-full bg-brand/30 animate-ping" />
              <span className="relative grid h-20 w-20 lg:h-24 lg:w-24 place-items-center rounded-full border-2 border-brand/60 bg-ink-950/40 backdrop-blur transition-all duration-300 group-hover:scale-110 group-hover:bg-brand/30 group-hover:border-brand">
                <Play size={28} fill="currentColor" className="text-brand ml-1" />
              </span>
            </button>

            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between rounded-xl bg-ink-950/70 backdrop-blur-md px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm border border-white/10">
              <span className="font-medium truncate">FALP Event — Showreel 2026</span>
              <span className="text-white/60 shrink-0 ml-2">2:34</span>
            </div>
          </div>

          {/* Floating accent */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-6 -right-6 hidden sm:block"
          >
            <div className="card px-4 py-3 flex items-center gap-2.5 shadow-2xl">
              <div className="h-2 w-2 rounded-full bg-brand animate-pulse" />
              <span className="text-xs font-semibold">Dostępni online</span>
            </div>
          </motion.div>

          <div className="absolute -bottom-10 -right-10 h-44 w-44 rounded-full border border-brand/20 hidden lg:block" />
          <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-brand/10 hidden lg:block" />
        </motion.div>
      </div>
    </section>
  )
}
