'use client'

import { Home as HomeIcon, Users, Building2, Check, ArrowRight, Menu, X } from 'lucide-react'
import { useState } from 'react'

const tools = [
  {
    icon: HomeIcon,
    title: 'Vermietertools',
    description: 'Mietverträge erstellen, Nebenkostenabrechnungen, Mieterhöhungen berechnen und mehr.',
    href: '/vermietertools',
  },
  {
    icon: Users,
    title: 'Mietertools',
    description: 'Nebenkosten prüfen, Mieterhöhungen kontrollieren und Ihre Rechte als Mieter kennen.',
    href: '/mietertools',
  },
  {
    icon: Building2,
    title: 'Objektverwaltung',
    description: 'Alle Ihre Immobilien im Blick. Mieter, Verträge und Finanzen zentral verwalten.',
    href: '/dashboard',
  },
]

const testimonials = [
  {
    quote: 'Endlich eine einfache Lösung für meine Nebenkostenabrechnung. Spart mir jedes Jahr Stunden.',
    author: 'Thomas K., Vermieter aus Hamburg',
  },
  {
    quote: 'Die Bewerbungsmappe war in 10 Minuten fertig. Hat mir bei der Wohnungssuche sehr geholfen!',
    author: 'Sarah M., Mieterin aus Berlin',
  },
  {
    quote: 'Übersichtlich, schnell und rechtssicher. Genau was ich als Kleinvermieter gebraucht habe.',
    author: 'Andreas W., Vermieter aus München',
  },
]

const plans = [
  {
    name: 'Free',
    price: '0',
    description: 'Zum Ausprobieren',
    features: [
      'Alle Tools verfügbar',
      'PDF mit Wasserzeichen',
      '1 Objekt',
    ],
    cta: 'Kostenlos starten',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '8,90',
    description: 'für aktive Vermieter',
    features: [
      'Alle Tools ohne Einschränkungen',
      'PDF ohne Wasserzeichen',
      'Bis zu 5 Objekte',
    ],
    cta: 'Pro wählen',
    highlighted: true,
  },
  {
    name: 'Business',
    price: '18,90',
    description: 'für wachsende Portfolios',
    features: [
      'Alles aus Pro',
      'Bis zu 20 Objekte',
    ],
    cta: 'Business wählen',
    highlighted: false,
  },
  {
    name: 'Profi',
    price: '38,90',
    description: 'für Hausverwaltungen',
    features: [
      'Alles aus Business',
      'Bis zu 50 Objekte',
      '2 Teammitglieder',
    ],
    cta: 'Profi wählen',
    highlighted: false,
  },
  {
    name: 'Expert',
    price: '68,90',
    description: 'für große Portfolios',
    features: [
      'Alles aus Profi',
      'Bis zu 100 Objekte',
      '3 Teammitglieder',
    ],
    cta: 'Expert wählen',
    highlighted: false,
  },
  {
    name: 'Premium',
    price: '128,90',
    description: 'für professionelle Verwalter',
    features: [
      'Alles aus Expert',
      'Bis zu 200 Wohneinheiten',
      '5 Teammitglieder',
    ],
    cta: 'Premium wählen',
    highlighted: false,
  },
]

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="relative z-50">
      <div className="bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-white">Mariplex</span>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#tools" className="text-white hover:text-blue-200 transition-colors">Tools</a>
              <a href="#pricing" className="text-white hover:text-blue-200 transition-colors">Preise</a>
              <a href="/login" className="text-white hover:text-blue-200 transition-colors">Anmelden</a>
              <a href="/register" className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200">
                Kostenlos starten
              </a>
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-blue-200 transition-colors"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/10 backdrop-blur-lg border-t border-white/20">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#tools" className="block px-3 py-2 text-white hover:text-blue-200 transition-colors">Tools</a>
              <a href="#pricing" className="block px-3 py-2 text-white hover:text-blue-200 transition-colors">Preise</a>
              <a href="/login" className="block px-3 py-2 text-white hover:text-blue-200 transition-colors">Anmelden</a>
              <a href="/register" className="block mx-3 mt-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold rounded-lg text-center">
                Kostenlos starten
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-white/5 backdrop-blur-lg border-t border-white/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4">Mariplex</h3>
            <p className="text-blue-200 mb-4 max-w-md">
              Professionelle Immobilien-Tools für Vermieter und Mieter. 
              Einfach, rechtssicher und transparent.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                Twitter
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                LinkedIn
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                GitHub
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Produkt</h4>
            <ul className="space-y-2">
              <li><a href="/vermietertools" className="text-blue-200 hover:text-white transition-colors">Vermietertools</a></li>
              <li><a href="/mietertools" className="text-blue-200 hover:text-white transition-colors">Mietertools</a></li>
              <li><a href="/objektverwaltung" className="text-blue-200 hover:text-white transition-colors">Objektverwaltung</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Unternehmen</h4>
            <ul className="space-y-2">
              <li><a href="/impressum" className="text-blue-200 hover:text-white transition-colors">Impressum</a></li>
              <li><a href="/datenschutz" className="text-blue-200 hover:text-white transition-colors">Datenschutz</a></li>
              <li><a href="/kontakt" className="text-blue-200 hover:text-white transition-colors">Kontakt</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/20">
          <p className="text-center text-blue-200 text-sm">
            © 2026 Mariplex. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Professionelle{' '}
              <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Immobilien-Tools
              </span>
              <br />für Vermieter und Mieter
            </h1>
            <p className="text-lg sm:text-xl text-blue-200 max-w-2xl mx-auto mb-8">
              Vermietertools, Mietertools und Objektverwaltung – 
              alles was Sie für Ihre Immobilien brauchen, an einem Ort.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold hover:from-indigo-500 hover:to-blue-500 shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200">
                Kostenlos starten
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-white/10 backdrop-blur-lg border border-white/30 text-white font-semibold hover:bg-white/20 transition-all duration-200">
                Anmelden
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 text-center shadow-2xl">
              <p className="text-3xl font-bold text-white">+1.200</p>
              <p className="text-blue-200">erstellte Dokumente</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 text-center shadow-2xl">
              <p className="text-3xl font-bold text-white">+500</p>
              <p className="text-blue-200">zufriedene Nutzer</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 text-center shadow-2xl">
              <p className="text-3xl font-bold text-white">4,8/5</p>
              <p className="text-blue-200">Bewertung</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="tools" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Alles was Sie brauchen</h2>
            <p className="text-blue-200 max-w-2xl mx-auto">
              Unsere Tools decken alle wichtigen Bereiche der Immobilienverwaltung ab.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {tools.map((tool) => (
              <div
                key={tool.title}
                className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl hover:bg-white/20 hover:border-purple-500/50 transition-all duration-300 group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <tool.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{tool.title}</h3>
                <p className="text-blue-200 mb-6 line-height-relaxed">{tool.description}</p>
                <span className="inline-flex items-center text-purple-400 font-medium group-hover:text-purple-300 group-hover:translate-x-1 transition-all duration-300">
                  Mehr erfahren
                  <ArrowRight className="ml-2 h-4 w-4" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Was unsere Nutzer sagen</h2>
            <p className="text-blue-200 max-w-2xl mx-auto">
              Echtes Feedback von Vermietern und Mietern aus ganz Deutschland.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.author} className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-2xl">
                <p className="text-blue-200 mb-4 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                <p className="text-white font-semibold">{testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Einfache Preise</h2>
            <p className="text-blue-200 max-w-2xl mx-auto">
              Wählen Sie den Plan, der zu Ihnen passt. Jederzeit kündbar.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-white/10 backdrop-blur-lg rounded-2xl p-6 border shadow-2xl transition-all duration-300 hover:scale-105 ${
                  plan.highlighted
                    ? 'border-purple-500 shadow-purple-500/25 bg-white/15 scale-105 z-10'
                    : 'border-white/20 hover:border-purple-500/50'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-sm font-medium bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full shadow-lg">
                    Beliebt
                  </span>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-lg font-semibold text-white mb-2">{plan.name}</h3>
                  <p className="text-blue-200 text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-2xl lg:text-3xl font-bold text-white">{plan.price}€</span>
                    {plan.price !== '0' && <span className="text-blue-200 ml-1 text-sm">/Monat</span>}
                  </div>
                </div>
                <ul className="space-y-2 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start text-sm">
                      <Check className="h-4 w-4 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-blue-200">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`block w-full text-center py-2 px-4 rounded-lg font-semibold transition-all duration-300 text-sm ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-500 hover:to-indigo-500 shadow-lg hover:shadow-xl'
                      : 'bg-white/10 border border-white/30 text-white hover:bg-white/20 hover:border-purple-500/50'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-blue-200 mt-8">
            Alle Preise verstehen sich als Nettopreise zzgl. der gesetzlichen Umsatzsteuer.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 lg:p-12 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-4">
              Bereit für professionelle Immobilienverwaltung?
            </h2>
            <p className="text-blue-200 mb-8 max-w-2xl mx-auto">
              Starten Sie noch heute und erleben Sie, wie einfach und effizient 
              Immobilienverwaltung sein kann.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200">
                Kostenlos starten
              </button>
              <button className="px-8 py-3 bg-white/10 backdrop-blur-lg border border-white/30 text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-200">
                Demo ansehen
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}