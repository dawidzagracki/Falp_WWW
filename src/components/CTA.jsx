import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-brand/30 bg-gradient-to-br from-brand/15 via-ink-700 to-ink-800 p-8 sm:p-12 lg:p-16 glow-ring"
        >
          <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-brand/30 blur-3xl animate-glow-pulse" />
          <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-brand/15 blur-3xl" />
          <div className="absolute inset-0 grid-bg opacity-40" />

          <div className="relative grid lg:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <div className="chip mb-5 sm:mb-6"><Sparkles size={11} /> Bezpłatna wycena</div>
              <h2 className="text-fluid-h2 font-black leading-[1.05] mb-4 max-w-2xl text-balance">
                Zaplanujmy Twoje<br />
                <span className="grad-text">wydarzenie marzeń</span>
              </h2>
              <p className="text-white/70 max-w-xl text-pretty">
                Odpowiadamy w ciągu 24h. Bez zobowiązań, bez ukrytych kosztów — wycena dopasowana do Twoich potrzeb.
              </p>
            </div>
            <Link to="/kontakt" className="btn-primary text-base !py-4 !px-7 shrink-0 group whitespace-nowrap">
              Porozmawiajmy
              <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
