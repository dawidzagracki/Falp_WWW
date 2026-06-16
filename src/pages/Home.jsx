import SEO from '../components/SEO.jsx'
import Hero from '../components/Hero.jsx'
import Stats from '../components/Stats.jsx'
import Services from '../components/Services.jsx'
import Gallery from '../components/Gallery.jsx'
import Process from '../components/Process.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Clients from '../components/Clients.jsx'
import FAQ from '../components/FAQ.jsx'
import CTA from '../components/CTA.jsx'

export default function Home() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'FALP Event',
    url: 'https://falp.pl/',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://falp.pl/realizacje?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  }

  return (
    <>
      <SEO schema={schema} />
      <Hero />
      <Stats />
      <Services />
      <Gallery />
      <Process />
      <Testimonials />
      <Clients />
      <FAQ />
      <CTA />
    </>
  )
}
