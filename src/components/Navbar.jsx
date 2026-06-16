import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'

const links = [
  { to: '/', label: 'Strona główna', end: true },
  { to: '/oferta', label: 'Oferta' },
  { to: '/realizacje', label: 'Realizacje' },
  { to: '/blog', label: 'Blog' },
  { to: '/o-nas', label: 'O nas' },
  { to: '/kontakt', label: 'Kontakt' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [location.pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-ink-950/80 backdrop-blur-2xl border-b border-white/5' : 'bg-transparent'}`}>
        <div className="container-x flex h-16 sm:h-20 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0" aria-label="FALP Event - strona główna">
            <div className="relative grid h-10 w-10 sm:h-11 sm:w-11 place-items-center rounded-xl bg-brand text-ink-900 font-black text-lg sm:text-xl shadow-glow-brand transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
              Fe
              <span className="absolute inset-0 rounded-xl bg-brand blur-xl opacity-40 -z-10 animate-glow-pulse" />
            </div>
            <span className="text-base sm:text-lg font-extrabold tracking-tight">FALP <span className="text-brand">EVENT</span></span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Główna nawigacja">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-sm font-medium transition ${isActive ? 'text-brand' : 'text-white/75 hover:text-white'}`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && <span className="absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 rounded-full bg-brand shadow-[0_0_10px_rgba(125,209,63,0.8)]" />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link to="/kontakt" className="hidden md:inline-flex btn-primary !py-2.5 !px-5 text-sm !min-h-0">
              Wycena
              <ArrowRight size={14} />
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] active:scale-95 transition"
              aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`lg:hidden fixed inset-0 z-40 transition-all duration-500 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-ink-950/95 backdrop-blur-2xl" onClick={() => setOpen(false)} />
        <nav className="relative h-full flex flex-col justify-center container-x pt-20 pb-12 safe-bottom overflow-y-auto" aria-label="Menu mobilne">
          <div className="flex flex-col gap-1">
            {links.map((l, i) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                style={{ transitionDelay: open ? `${i * 50}ms` : '0ms' }}
                className={({ isActive }) =>
                  `rounded-2xl px-5 py-4 text-2xl font-bold font-display transition-all duration-500 ${
                    open ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                  } ${isActive ? 'bg-brand/10 text-brand border border-brand/30' : 'text-white/85 hover:bg-white/5'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>
          <Link to="/kontakt" className="btn-primary mt-6 text-base">
            Bezpłatna wycena <ArrowRight size={18} />
          </Link>
        </nav>
      </div>
    </>
  )
}
