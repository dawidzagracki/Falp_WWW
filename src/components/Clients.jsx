import { useState } from 'react'
import { clients } from '../data/realizations.js'

const logoUrl = (slug, color) => `https://cdn.simpleicons.org/${slug}/${color}`

function LogoTile({ client }) {
  const [error, setError] = useState(false)

  return (
    <div
      className="group relative shrink-0 card grid place-items-center h-20 sm:h-24 w-44 sm:w-52 px-6 transition duration-500 hover:border-white/20 hover:bg-white/[0.06] hover:-translate-y-0.5 overflow-hidden"
      style={{ '--brand-glow': `#${client.color}` }}
    >
      {/* Color glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, #${client.color}33, transparent 70%)`
        }}
      />

      {error || !client.slug ? (
        <span
          className="relative font-bold text-center text-sm sm:text-base tracking-wide whitespace-nowrap transition duration-500"
          style={{ color: `#${client.color}` }}
        >
          {client.name}
        </span>
      ) : (
        <img
          src={logoUrl(client.slug, client.color)}
          alt={`${client.name} — logo`}
          loading="lazy"
          decoding="async"
          onError={() => setError(true)}
          className="relative max-h-7 sm:max-h-9 w-auto object-contain opacity-80 transition duration-500 group-hover:opacity-100 group-hover:scale-110"
          style={{ filter: `drop-shadow(0 0 0 transparent)` }}
          draggable={false}
        />
      )}
    </div>
  )
}

export default function Clients() {
  const row1 = [...clients, ...clients]
  const row2 = [...clients.slice().reverse(), ...clients.slice().reverse()]

  return (
    <section className="py-16 sm:py-20 lg:py-24 border-y border-white/5 bg-ink-950/40 overflow-hidden">
      <div className="container-x">
        <div className="text-center mb-10 sm:mb-12">
          <div className="chip mb-5 mx-auto">Zaufali nam</div>
          <h2 className="text-fluid-h2 font-black text-balance">
            Pracujemy z <span className="grad-text">najlepszymi</span>
          </h2>
        </div>
      </div>

      <div className="space-y-4">
        {[row1, row2].map((row, idx) => (
          <div key={idx} className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-ink-950 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-ink-950 to-transparent z-10 pointer-events-none" />
            <div
              className={`flex gap-4 ${idx === 0 ? 'animate-marquee' : 'animate-marquee-reverse'}`}
              style={{ width: 'max-content' }}
            >
              {row.map((c, i) => (
                <LogoTile key={`${c.name}-${idx}-${i}`} client={c} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
