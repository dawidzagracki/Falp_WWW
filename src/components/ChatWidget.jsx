import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'
import { Link } from 'react-router-dom'

const quickReplies = [
  { q: 'Jaką macie ofertę?', a: 'Realizujemy 6 obszarów usług: agencja artystyczna, imprezy firmowe, PR events, technika sceniczna, agencja reklamowa oraz hostessy i hości. Zerknij na 👉 [Ofertę](/oferta).' },
  { q: 'Gdzie jest wasze biuro?', a: 'Nasze biuro mieści się w Będzinie (woj. śląskie). Działamy w całej Polsce — przyjeżdżamy tam, gdzie jest Twoje wydarzenie.' },
  { q: 'Jak się z wami skontaktować?', a: 'Najszybciej przez 👉 [formularz kontaktowy](/kontakt). Możesz też napisać na biuro@falp.pl lub zadzwonić: +48 000 000 000.' },
  { q: 'Czy macie wolny termin?', a: 'Terminy potwierdzamy indywidualnie. Wypełnij krótki 👉 [formularz](/kontakt) z datą i typem wydarzenia — odpowiemy w 24h.' },
  { q: 'Ile kosztuje organizacja eventu?', a: 'Każdy event wyceniamy indywidualnie — zależy od skali, lokalizacji i zakresu. Bezpłatną wycenę otrzymasz po wypełnieniu 👉 [formularza](/kontakt).' }
]

function renderMessage(text) {
  // simple [text](url) parser
  const parts = []
  const regex = /\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0, m
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push({ type: 'text', value: text.slice(last, m.index) })
    parts.push({ type: 'link', label: m[1], to: m[2] })
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push({ type: 'text', value: text.slice(last) })
  return parts.map((p, i) => p.type === 'link'
    ? <Link key={i} to={p.to} className="text-brand underline underline-offset-2 font-semibold">{p.label}</Link>
    : <span key={i}>{p.value}</span>
  )
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Cześć! 👋 Jestem asystentem FALP Event. W czym mogę pomóc?' }
  ])
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, open])

  const handleQuick = (item) => {
    setMessages(m => [...m, { from: 'user', text: item.q }, { from: 'bot', text: item.a }])
  }

  const handleFallback = () => {
    setMessages(m => [...m, { from: 'bot', text: 'Najlepiej skontaktuj się bezpośrednio z naszym zespołem — wypełnij 👉 [formularz kontaktowy](/kontakt), a wrócimy z odpowiedzią w 24h.' }])
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-brand text-ink-900 shadow-[0_10px_40px_-10px_rgba(125,209,63,0.8)] transition hover:scale-110 ${open ? 'rotate-90' : ''}`}
        aria-label="Asystent"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-40 w-[calc(100vw-3rem)] max-w-sm rounded-2xl border border-white/10 bg-ink-800/95 backdrop-blur-xl shadow-2xl overflow-hidden animate-fade-up">
          <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-brand/20 to-transparent p-4">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-brand text-ink-900 font-black">Fe</div>
            <div>
              <div className="font-bold text-sm">Asystent FALP Event</div>
              <div className="flex items-center gap-1.5 text-xs text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
                Zazwyczaj odpowiada od razu
              </div>
            </div>
          </div>

          <div ref={scrollRef} className="max-h-80 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.from === 'user'
                    ? 'bg-brand text-ink-900 font-medium rounded-br-sm'
                    : 'bg-white/[0.05] text-white/90 rounded-bl-sm'
                }`}>
                  {renderMessage(m.text)}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 p-3 space-y-2 bg-ink-900/40">
            <p className="text-xs text-white/40 px-1">Szybkie pytania:</p>
            <div className="flex flex-wrap gap-1.5">
              {quickReplies.map(q => (
                <button
                  key={q.q}
                  onClick={() => handleQuick(q)}
                  className="text-xs px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-white/80 hover:border-brand/50 hover:text-brand transition"
                >
                  {q.q}
                </button>
              ))}
            </div>
            <Link to="/kontakt" onClick={() => setOpen(false)} className="mt-2 flex items-center justify-center gap-2 w-full rounded-xl bg-brand text-ink-900 font-semibold py-2.5 text-sm">
              Przejdź do formularza <Send size={14} />
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
