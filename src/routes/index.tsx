import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

export const Route = createFileRoute('/')({
  component: NexoHumano,
})

// ─── Icons ───────────────────────────────────────────────────────────────────

function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-7 h-7">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function IconTarget() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-7 h-7">
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
    </svg>
  )
}

function IconStar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-7 h-7">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

function IconMessageSquare() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-7 h-7">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function IconTrendingUp() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-7 h-7">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
    </svg>
  )
}

function IconHeart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-7 h-7">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

function IconCheckCircle() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5 flex-shrink-0">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function IconMapPin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function IconMail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
    </svg>
  )
}

function IconChevronRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

function IconChevronDown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

function IconMenu() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
      <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

function IconX() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )
    const els = document.querySelectorAll('.reveal')
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Sobre Nosotros', href: '#sobre-nosotros' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Formaciones', href: '#formaciones' },
    { label: 'Metodología', href: '#metodologia' },
    { label: 'Contacto', href: '#contacto' },
  ]

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(10, 22, 40, 0.97)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.3)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3">
          {/* Logo aumentado en encabezado: h-20 en lugar de h-14 */}
          <img src="/logo.png" alt="Nexo Humano" className="h-20 w-auto object-contain" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-sm font-medium"
              style={{ color: scrolled ? 'rgba(255,255,255,0.85)' : '#334155' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="ml-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
            style={{ background: '#2563eb', color: '#fff' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#1d4ed8')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#2563eb')}
          >
            Solicitar Información
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2"
          style={{ color: scrolled ? 'white' : '#334155' }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          {menuOpen ? <IconX /> : <IconMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6"
          style={{ background: 'rgba(10, 22, 40, 0.98)' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-white/85 hover:text-white text-base font-medium border-b border-white/10"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setMenuOpen(false)}
            className="block mt-4 px-5 py-3 rounded-lg text-center text-sm font-semibold text-white"
            style={{ background: '#2563eb' }}
          >
            Solicitar Información
          </a>
        </div>
      )}
    </header>
  )
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      id="inicio"
      className="hero-gradient min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background shapes */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 70% 50%, rgba(37,99,235,0.07) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(59,130,246,0.05) 0%, transparent 50%)',
        }}
      />
      <div
        className="absolute top-32 right-10 w-72 h-72 rounded-full opacity-5 animate-float"
        style={{ background: 'linear-gradient(135deg, #3b82f6, #2563eb)', filter: 'blur(40px)' }}
      />
      <div
        className="absolute bottom-20 left-10 w-48 h-48 rounded-full opacity-5 animate-float delay-200"
        style={{ background: 'linear-gradient(135deg, #60a5fa, #3b82f6)', filter: 'blur(30px)' }}
      />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10 pt-32 pb-20">
        {/* Logo aumentado en hero: h-60 en lugar de h-44 */}
        <div className="flex justify-center mb-10 animate-fade-in">
          <img
            src="/logo.png"
            alt="Nexo Humano"
            className="h-60 w-auto object-contain animate-float"
            style={{ filter: 'drop-shadow(0 4px 24px rgba(10,22,40,0.12))' }}
          />
        </div>

        <div
          className="badge mb-6 animate-fade-in delay-100"
          style={{ background: '#dbeafe', color: '#1a3a6b', border: '1px solid #bfdbfe', display: 'inline-flex' }}
        >
          <span>✦</span>
          <span>Formación Empresarial Especializada</span>
        </div>

        {/* Cabecera principal aumentada: text-5xl sm:text-6xl md:text-7xl */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6 animate-fade-in-up delay-100"
          style={{ color: '#0a1628', letterSpacing: '-0.02em' }}
        >
          Impulsamos el{' '}
          <span style={{ color: '#2563eb' }}>potencial humano</span>{' '}
          de tu organización
        </h1>

        <p
          className="text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-200"
          style={{ color: '#64748b' }}
        >
          Formaciones y talleres personalizados para fortalecer los equipos de Recursos Humanos y mejorar el
          rendimiento empresarial.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
          <a
            href="#contacto"
            className="px-8 py-4 rounded-xl font-semibold text-white text-base transition-all duration-200 shadow-lg"
            style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 28px rgba(37,99,235,0.5)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
          >
            Solicitar información
          </a>
          <a
            href="#formaciones"
            className="px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200"
            style={{ background: 'rgba(10,22,40,0.06)', color: '#0a1628', border: '1.5px solid rgba(10,22,40,0.15)', backdropFilter: 'blur(6px)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(10,22,40,0.11)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(10,22,40,0.06)' }}
          >
            Ver formaciones
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-xl mx-auto animate-fade-in delay-400">
          {[
            { value: '+50', label: 'Empresas clientes' },
            { value: '12+', label: 'Talleres disponibles' },
            { value: '100%', label: 'Personalización' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold mb-1" style={{ color: '#0a1628' }}>{stat.value}</div>
              <div className="text-sm" style={{ color: '#64748b' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-12 md:h-20" fill="white">
          <path d="M0,80 C360,0 1080,80 1440,20 L1440,80 Z" />
        </svg>
      </div>
    </section>
  )
}

// ─── Corporate Image Strip ────────────────────────────────────────────────────

function CorporateImages() {
  const images = [
    {
      src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&auto=format&fit=crop&q=80',
      alt: 'Sesión de formación empresarial en sala de conferencias',
      label: 'Formación en sala',
    },
    {
      src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&auto=format&fit=crop&q=80',
      alt: 'Presentación corporativa con equipo de directivos',
      label: 'Presentaciones directivas',
    },
    {
      src: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&auto=format&fit=crop&q=80',
      alt: 'Reunión de equipo de Recursos Humanos',
      label: 'Equipos de RRHH',
    },
    {
      src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=80',
      alt: 'Taller de desarrollo de habilidades profesionales',
      label: 'Talleres prácticos',
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10 reveal">
          <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: '#2563eb' }}>
            En acción
          </p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ color: '#0a1628' }}>
            Formación que transforma organizaciones
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 reveal delay-100">
          {images.map((img) => (
            <div key={img.alt} className="relative rounded-2xl overflow-hidden group" style={{ height: '220px' }}>
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 flex items-end p-4"
                style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.75) 0%, transparent 60%)' }}
              >
                <span className="text-white text-xs font-semibold">{img.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── About Section ────────────────────────────────────────────────────────────

function About() {
  return (
    <section id="sobre-nosotros" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="reveal">
            <div className="badge mb-4" style={{ background: '#dbeafe', color: '#1a3a6b' }}>
              Sobre Nosotros
            </div>
            {/* Cabecera aumentada: text-4xl md:text-5xl */}
            <h2
              className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
              style={{ color: '#0a1628', letterSpacing: '-0.02em' }}
            >
              Conectamos personas,{' '}
              <span style={{ color: '#2563eb' }}>talento y crecimiento.</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              En Nexo Humano somos especialistas en el desarrollo organizacional a través de la formación. Creemos que
              el verdadero crecimiento empresarial empieza por las personas: sus habilidades, su bienestar y su
              cohesión como equipo.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Diseñamos programas formativos completamente personalizados para cada organización. No ofrecemos
              soluciones genéricas: cada empresa tiene sus propios retos, cultura y objetivos, y nuestros talleres se
              adaptan exactamente a esa realidad. Tú eliges los módulos, nosotros construimos la formación que tu
              equipo de RRHH necesita.
            </p>
            <div className="flex flex-col gap-3">
              {[
                'Diagnóstico previo de necesidades formativas',
                'Programas 100% adaptados a cada empresa',
                'Facilitadores con amplia experiencia empresarial',
                'Seguimiento post-formación y evaluación de resultados',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3" style={{ color: '#334155' }}>
                  <span style={{ color: '#2563eb' }}>
                    <IconCheckCircle />
                  </span>
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Corporate image + feature cards */}
          <div className="reveal delay-200 flex flex-col gap-5">
            <div className="rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&q=80"
                alt="Profesional de Recursos Humanos en entorno ejecutivo corporativo"
                className="w-full h-auto"
                style={{ display: 'block' }}
              />
            </div>
            <div className="grid grid-cols-2 gap-5">
              {[
                {
                  icon: <IconUsers />,
                  title: 'Enfoque humano',
                  desc: 'Las personas son el centro de todo proceso de transformación organizacional.',
                },
                {
                  icon: <IconTarget />,
                  title: 'Objetivos claros',
                  desc: 'Cada programa tiene KPIs definidos y medibles para garantizar el retorno de la inversión.',
                },
                {
                  icon: <IconStar />,
                  title: 'Excelencia formativa',
                  desc: 'Metodologías contrastadas y adaptadas a la realidad de cada sector empresarial.',
                },
                {
                  icon: <IconTrendingUp />,
                  title: 'Resultados reales',
                  desc: 'Acompañamos a las organizaciones desde el diagnóstico hasta la mejora sostenida.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="card-hover rounded-2xl p-6"
                  style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0' }}
                >
                  <div className="mb-3" style={{ color: '#2563eb' }}>{card.icon}</div>
                  <h3 className="font-semibold text-sm mb-2" style={{ color: '#0a1628' }}>{card.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: '#64748b' }}>{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Services Section ─────────────────────────────────────────────────────────

const services = [
  {
    icon: <IconUsers />,
    title: 'Talleres personalizados',
    desc: 'Diseñamos talleres a medida combinando los módulos de nuestro catálogo según las necesidades específicas de tu organización.',
    detail: {
      fullDesc: 'Nuestros talleres personalizados son el resultado de un proceso previo de diagnóstico y análisis de la realidad de cada empresa. Combinamos módulos de nuestro catálogo con contenidos de desarrollo propio para construir experiencias formativas únicas que respondan exactamente a los retos y objetivos de tu organización.',
      highlights: [
        'Diagnóstico inicial de necesidades formativas y cultura organizacional',
        'Diseño de itinerario formativo a medida con módulos combinados',
        'Facilitadores especializados en el sector y temática de la empresa',
        'Metodologías experienciales: role-play, casos prácticos, dinámicas grupales',
        'Evaluación de aprendizajes y medición del impacto post-formación',
      ],
      duration: 'De 4 horas a programas multianuales',
      audience: 'Equipos de todos los niveles jerárquicos',
      imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=700&auto=format&fit=crop&q=80',
    },
  },
  {
    icon: <IconTarget />,
    title: 'Desarrollo de equipos RRHH',
    desc: 'Fortalecemos las competencias y la efectividad de los departamentos de Recursos Humanos para que lideren el cambio organizacional.',
    detail: {
      fullDesc: 'Los departamentos de Recursos Humanos son el motor del cambio en cualquier organización. Nuestros programas específicos para equipos de RRHH desarrollan las competencias técnicas y relacionales necesarias para liderar con autoridad y confianza los procesos de transformación organizacional.',
      highlights: [
        'Gestión estratégica del talento y planificación de la plantilla',
        'Diseño e implementación de planes de formación internos',
        'Técnicas avanzadas de selección y evaluación del desempeño',
        'People Analytics: uso de datos para la toma de decisiones de RRHH',
        'Employer branding y propuesta de valor al empleado (EVP)',
      ],
      duration: 'Programas de 20 a 60 horas lectivas',
      audience: 'Directores, técnicos y responsables de RRHH',
      imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=700&auto=format&fit=crop&q=80',
    },
  },
  {
    icon: <IconStar />,
    title: 'Liderazgo y gestión de personas',
    desc: 'Desarrollamos las habilidades de liderazgo de managers y directivos para inspirar, motivar y gestionar equipos de alto rendimiento.',
    detail: {
      fullDesc: 'El liderazgo efectivo es la clave del rendimiento organizacional. Nuestros programas de liderazgo combinan el desarrollo de competencias personales con herramientas prácticas de gestión de equipos, adaptadas al estilo de liderazgo de cada participante y a los retos concretos de su entorno profesional.',
      highlights: [
        'Autoconocimiento y estilos de liderazgo situacional',
        'Gestión de equipos multigeneracionales y multiculturales',
        'Feedback constructivo, reconocimiento y gestión del desempeño',
        'Toma de decisiones bajo incertidumbre y gestión de la ambigüedad',
        'Inteligencia emocional aplicada a la dirección de personas',
      ],
      duration: 'Módulos de 8 horas o programas de 40+ horas',
      audience: 'Mandos intermedios, directivos y gerentes',
      imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=700&auto=format&fit=crop&q=80',
    },
  },
  {
    icon: <IconMessageSquare />,
    title: 'Comunicación interna',
    desc: 'Mejoramos los flujos de comunicación dentro de las organizaciones para reducir fricciones y aumentar la colaboración.',
    detail: {
      fullDesc: 'La comunicación interna deficiente es una de las principales causas de pérdida de productividad y deterioro del clima laboral en las empresas. Trabajamos con los equipos para identificar los cuellos de botella comunicativos y dotarles de herramientas concretas para construir una cultura de comunicación abierta, honesta y efectiva.',
      highlights: [
        'Diagnóstico de los flujos y canales de comunicación internos',
        'Escucha activa, comunicación asertiva y gestión de conversaciones difíciles',
        'Reuniones efectivas: estructura, facilitación y seguimiento de acuerdos',
        'Comunicación escrita profesional: correo, informes y presentaciones',
        'Diseño de un plan de comunicación interna para la organización',
      ],
      duration: 'Talleres de 6 a 16 horas',
      audience: 'Todos los niveles de la organización',
      imageUrl: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&auto=format&fit=crop&q=80',
    },
  },
  {
    icon: <IconTrendingUp />,
    title: 'Gestión del talento',
    desc: 'Implementamos estrategias para identificar, desarrollar y retener el talento clave en cada etapa del ciclo de vida del empleado.',
    detail: {
      fullDesc: 'Gestionar el talento de forma estratégica es una ventaja competitiva fundamental en el mercado laboral actual. Nuestros programas ayudan a las organizaciones a construir sistemas robustos de identificación, desarrollo y retención del talento, reduciendo la rotación no deseada y maximizando el potencial de cada persona.',
      highlights: [
        'Mapping de talento y matrices de potencial-desempeño',
        'Planes de carrera y desarrollo individualizados (PDI)',
        'Programas de mentoring y shadowing interno',
        'Gestión de la salida: offboarding y entrevistas de salida',
        'Estrategias de retención y fidelización del talento crítico',
      ],
      duration: 'Programas de 16 a 40 horas',
      audience: 'Departamentos de RRHH y responsables de área',
      imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&auto=format&fit=crop&q=80',
    },
  },
  {
    icon: <IconHeart />,
    title: 'Cultura y bienestar organizacional',
    desc: 'Construimos culturas de empresa sólidas, inclusivas y orientadas al bienestar, que se convierten en ventaja competitiva.',
    detail: {
      fullDesc: 'La cultura organizacional y el bienestar de las personas no son un lujo, son una inversión con retorno medible. Las organizaciones con culturas sólidas y programas de bienestar consistentes muestran mayor productividad, menor absentismo y una atracción de talento significativamente superior.',
      highlights: [
        'Diagnóstico de cultura organizacional y clima laboral',
        'Diseño e implantación de valores corporativos vividos',
        'Programas de bienestar integral: físico, emocional y social',
        'Gestión de la diversidad, equidad e inclusión (DEI)',
        'Medición de la experiencia del empleado (EX) y net promoter score interno',
      ],
      duration: 'Proyectos de 3 a 12 meses de acompañamiento',
      audience: 'Dirección general, RRHH y toda la organización',
      imageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=700&auto=format&fit=crop&q=80',
    },
  },
]

function Services() {
  const [expandedService, setExpandedService] = useState<string | null>(null)

  function toggleService(title: string) {
    setExpandedService(expandedService === title ? null : title)
  }

  return (
    <section
      id="servicios"
      className="py-24 relative overflow-hidden"
      style={{ background: '#f8fafc' }}
    >
      {/* Semi-transparent background image */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&auto=format&fit=crop&q=60)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.06,
        }}
      />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 reveal">
          <div className="badge mb-4" style={{ background: '#dbeafe', color: '#1a3a6b', display: 'inline-flex' }}>
            Nuestros Servicios
          </div>
          {/* Cabecera aumentada: text-4xl md:text-5xl */}
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: '#0a1628', letterSpacing: '-0.02em' }}
          >
            Soluciones formativas para cada necesidad
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Cada organización es única. Por eso ofrecemos servicios modulares que se adaptan a los retos
            específicos de tu empresa y equipo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const isExpanded = expandedService === service.title
            return (
              <div key={service.title} className={`flex flex-col reveal delay-${(i % 3) * 100 + 100}`}>
                <div
                  className="card-hover rounded-2xl p-8 bg-white flex flex-col flex-1"
                  style={{ border: `1.5px solid ${isExpanded ? '#2563eb' : '#e2e8f0'}`, transition: 'border-color 0.3s' }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                    style={{ background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)', color: '#1a3a6b' }}
                  >
                    {service.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-3" style={{ color: '#0a1628' }}>
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed flex-1" style={{ color: '#64748b' }}>
                    {service.desc}
                  </p>
                  <button
                    onClick={() => toggleService(service.title)}
                    className="mt-5 flex items-center gap-1 text-sm font-semibold transition-all duration-200 w-fit"
                    style={{ color: '#2563eb', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                  >
                    <span>{isExpanded ? 'Cerrar' : 'Saber más'}</span>
                    <span style={{ display: 'inline-flex', transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>
                      {isExpanded ? <IconChevronDown /> : <IconChevronRight />}
                    </span>
                  </button>

                  {/* Expanded detail panel */}
                  {isExpanded && (
                    <div
                      className="mt-6 pt-6"
                      style={{ borderTop: '1.5px solid #e2e8f0', animation: 'fadeInUp 0.4s ease-out' }}
                    >
                      <div className="rounded-xl overflow-hidden mb-5" style={{ height: '160px' }}>
                        <img
                          src={service.detail.imageUrl}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-sm leading-relaxed mb-5" style={{ color: '#475569' }}>
                        {service.detail.fullDesc}
                      </p>
                      <h4 className="font-bold text-sm mb-3" style={{ color: '#0a1628' }}>Lo que incluye:</h4>
                      <ul className="space-y-2 mb-5">
                        {service.detail.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-xs" style={{ color: '#475569' }}>
                            <span style={{ color: '#2563eb', marginTop: '2px', flexShrink: 0 }}>
                              <IconCheckCircle />
                            </span>
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl p-3" style={{ background: '#eff6ff' }}>
                          <div className="text-xs font-bold mb-1" style={{ color: '#1a3a6b' }}>Duración</div>
                          <div className="text-xs" style={{ color: '#475569' }}>{service.detail.duration}</div>
                        </div>
                        <div className="rounded-xl p-3" style={{ background: '#eff6ff' }}>
                          <div className="text-xs font-bold mb-1" style={{ color: '#1a3a6b' }}>Dirigido a</div>
                          <div className="text-xs" style={{ color: '#475569' }}>{service.detail.audience}</div>
                        </div>
                      </div>
                      <a
                        href="#contacto"
                        className="block mt-4 text-center py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200"
                        style={{ background: 'linear-gradient(135deg, #1a3a6b, #2563eb)' }}
                      >
                        Solicitar información
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── Catalogue Section ────────────────────────────────────────────────────────

const workshops = [
  'Liderazgo efectivo',
  'Inteligencia emocional',
  'Comunicación interpersonal',
  'Gestión de conflictos',
  'Trabajo en equipo',
  'Employer Branding',
  'Selección de personal',
  'Onboarding',
  'Motivación laboral',
  'Gestión del cambio',
  'Desarrollo del talento',
  'Cultura organizacional',
]

function Catalogue() {
  return (
    <section id="formaciones" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div className="badge mb-4" style={{ background: '#dbeafe', color: '#1a3a6b', display: 'inline-flex' }}>
            Catálogo de Formaciones
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: '#0a1628', letterSpacing: '-0.02em' }}
          >
            Elige y combina tus formaciones
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Nuestro catálogo de talleres es el punto de partida. Cada empresa selecciona y combina los módulos que
            mejor se adaptan a sus objetivos, creando un programa formativo único y personalizado.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-12 reveal delay-100">
          {workshops.map((w) => (
            <span key={w} className="tag-pill cursor-default">{w}</span>
          ))}
        </div>

        <div
          className="rounded-3xl p-8 md:p-12 text-center reveal delay-200"
          style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1a3a6b 100%)' }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Diseña el programa formativo ideal para tu empresa
          </h3>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
            Combina módulos del catálogo o solicita contenidos a medida. Nuestro equipo te ayuda a construir el
            itinerario formativo perfecto para los objetivos de tu organización.
          </p>
          <a
            href="#contacto"
            className="inline-block px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200"
            style={{ background: '#2563eb', color: '#fff' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#1d4ed8'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#2563eb'; e.currentTarget.style.transform = '' }}
          >
            Solicitar propuesta personalizada
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── Methodology Section ──────────────────────────────────────────────────────

const steps = [
  {
    num: '01',
    title: 'Diagnóstico',
    desc: 'Analizamos las necesidades formativas de tu organización, los retos actuales y los objetivos que quieres alcanzar.',
  },
  {
    num: '02',
    title: 'Diseño personalizado',
    desc: 'Creamos un programa formativo a medida, seleccionando y adaptando los módulos más adecuados para tu equipo.',
  },
  {
    num: '03',
    title: 'Implementación',
    desc: 'Llevamos a cabo las formaciones con metodologías participativas, dinámicas y orientadas a resultados prácticos.',
  },
  {
    num: '04',
    title: 'Seguimiento y evaluación',
    desc: 'Medimos el impacto del programa, recogemos feedback y proponemos acciones de mejora continua.',
  },
]

function Methodology() {
  return (
    <section id="metodologia" className="py-24 relative overflow-hidden" style={{ background: '#f8fafc' }}>
      {/* Semi-transparent background image */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&auto=format&fit=crop&q=50)',
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          opacity: 0.05,
        }}
      />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 reveal">
          <div className="badge mb-4" style={{ background: '#dbeafe', color: '#1a3a6b', display: 'inline-flex' }}>
            Nuestra Metodología
          </div>
          {/* Cabecera aumentada */}
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: '#0a1628', letterSpacing: '-0.02em' }}
          >
            Un proceso claro y orientado a resultados
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Cada proyecto formativo sigue una hoja de ruta estructurada que garantiza el éxito en cada fase.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.num} className={`reveal delay-${i * 100 + 100}`}>
              <div
                className="card-hover rounded-2xl p-8 bg-white h-full"
                style={{ border: '1.5px solid #e2e8f0' }}
              >
                <div
                  className="text-4xl font-black mb-4"
                  style={{ color: '#dbeafe', WebkitTextStroke: '1px #93c5fd' }}
                >
                  {step.num}
                </div>
                <h3 className="font-bold text-lg mb-3" style={{ color: '#0a1628' }}>{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Benefits Section ─────────────────────────────────────────────────────────

const benefits = [
  { icon: '📈', title: 'Mayor productividad', desc: 'Equipos más eficientes y alineados con los objetivos empresariales.' },
  { icon: '💡', title: 'Equipos más comprometidos', desc: 'El aprendizaje continuo aumenta la motivación y el sentido de pertenencia.' },
  { icon: '🗣️', title: 'Mejor comunicación interna', desc: 'Menos conflictos, más colaboración y flujos de trabajo optimizados.' },
  { icon: '🌟', title: 'Desarrollo del liderazgo', desc: 'Managers preparados para afrontar los retos de la gestión moderna.' },
  { icon: '🤝', title: 'Retención del talento', desc: 'Las empresas que invierten en formación retienen mejor a sus mejores personas.' },
  { icon: '🏛️', title: 'Cultura organizacional sólida', desc: 'Valores compartidos y una identidad de empresa que atrae y compromete.' },
]

function Benefits() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div className="badge mb-4" style={{ background: '#dbeafe', color: '#1a3a6b', display: 'inline-flex' }}>
            Beneficios
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: '#0a1628', letterSpacing: '-0.02em' }}
          >
            ¿Qué obtiene tu empresa?
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Invertir en formación es invertir en el activo más valioso de cualquier organización: las personas.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className={`card-hover rounded-2xl p-7 reveal delay-${(i % 3) * 100 + 100}`}
              style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0' }}
            >
              <div className="text-3xl mb-4">{b.icon}</div>
              <h3 className="font-bold text-base mb-2" style={{ color: '#0a1628' }}>{b.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Specialist Section ───────────────────────────────────────────────────────

function Specialist() {
  const areas = [
    'Liderazgo consciente',
    'Gestión emocional',
    'Dinámicas de alto impacto',
  ]

  const collaborations = [
    'Fundación ONCE – Inserta Empleo',
    'Senda Gestión',
    'ENAE',
    'Develand',
  ]

  return (
    <section id="especialista" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div className="badge mb-4" style={{ background: '#dbeafe', color: '#1a3a6b', display: 'inline-flex' }}>
            Equipo Especialista
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: '#0a1628', letterSpacing: '-0.02em' }}
          >
            Nuestra Especialista en{' '}
            <span style={{ color: '#2563eb' }}>Desarrollo de Equipos</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <div className="reveal relative flex justify-center md:justify-start">
            <div
              className="absolute -inset-4 rounded-3xl pointer-events-none"
              style={{
                background: 'linear-gradient(135deg, rgba(37,99,235,0.12), rgba(26,58,107,0.08))',
                filter: 'blur(24px)',
              }}
            />
            <div
              className="relative rounded-2xl overflow-hidden w-full"
              style={{ maxWidth: '440px', height: '500px', boxShadow: '0 24px 60px rgba(10,22,40,0.14)' }}
            >
              <img
                src="/maite-perez-diez.jpg"
                alt="Maite Pérez Díez – Especialista en Desarrollo de Equipos"
                className="w-full h-full object-cover object-top"
              />
              <div
                className="absolute bottom-0 left-0 right-0 px-6 py-5"
                style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.88) 0%, transparent 100%)' }}
              >
                <div className="text-white font-bold text-xl leading-tight">Maite Pérez Díez</div>
                <div className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  Especialista en Desarrollo de Equipos · Coach · Facilitadora
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="reveal delay-200">
            <p className="text-lg leading-relaxed mb-8" style={{ color: '#475569' }}>
              Maite Pérez Díez es especialista en desarrollo de equipos, coach y facilitadora. Cuenta con
              experiencia acompañando a líderes, equipos y organizaciones en procesos de transformación,
              integrando el desarrollo personal con la consecución de resultados empresariales.
            </p>

            {/* Areas */}
            <div className="mb-8">
              <h3 className="font-bold text-base mb-4" style={{ color: '#0a1628' }}>Áreas de trabajo</h3>
              <div className="flex flex-wrap gap-3">
                {areas.map((area) => (
                  <span
                    key={area}
                    className="px-4 py-2 rounded-full text-sm font-semibold"
                    style={{ background: '#dbeafe', color: '#1a3a6b', border: '1px solid #bfdbfe' }}
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Collaborations */}
            <div>
              <h3 className="font-bold text-base mb-4" style={{ color: '#0a1628' }}>Colaboraciones</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {collaborations.map((name) => (
                  <div
                    key={name}
                    className="flex items-center gap-3 rounded-xl px-4 py-3"
                    style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0' }}
                  >
                    <span style={{ color: '#2563eb', flexShrink: 0 }}>
                      <IconCheckCircle />
                    </span>
                    <span className="text-sm font-medium" style={{ color: '#334155' }}>{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

const testimonials = [
  {
    name: 'María García',
    role: 'Directora de RRHH — Grupo Mediterráneo',
    text: 'Nexo Humano transformó la manera en que gestionamos el talento en nuestra empresa. El taller de liderazgo efectivo fue clave para que nuestros managers adquirieran herramientas reales. El impacto en el clima laboral fue inmediato.',
    stars: 5,
  },
  {
    name: 'Carlos Jiménez',
    role: 'CEO — TechSur Solutions',
    text: 'Lo que más valoramos es la personalización total. No nos ofrecieron un programa estándar, sino que analizaron nuestra realidad y diseñaron una formación que encajó perfectamente con nuestros retos. Muy recomendable.',
    stars: 5,
  },
  {
    name: 'Laura Martínez',
    role: 'Responsable de Formación — Corporación Levante',
    text: 'Llevamos dos años trabajando con Nexo Humano y cada año ampliamos la colaboración. Sus facilitadores son expertos de primer nivel y el seguimiento post-formación marca la diferencia frente a otras empresas del sector.',
    stars: 5,
  },
]

function Testimonials() {
  return (
    <section className="py-24" style={{ background: 'linear-gradient(135deg, #0a1628 0%, #1a3a6b 100%)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div
            className="badge mb-4"
            style={{ background: 'rgba(37,99,235,0.2)', color: '#93c5fd', border: '1px solid rgba(59,130,246,0.3)', display: 'inline-flex' }}
          >
            Testimonios
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ letterSpacing: '-0.02em' }}>
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Empresas que han confiado en Nexo Humano para transformar sus equipos.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`rounded-2xl p-8 reveal delay-${i * 100 + 100}`}
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <span key={j} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
              <div>
                <div className="font-semibold text-white text-sm">{t.name}</div>
                <div className="text-white/50 text-xs mt-1">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Contact Section ──────────────────────────────────────────────────────────

function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form) as any).toString(),
      })
      if (res.ok) {
        setStatus('success')
        formRef.current?.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div className="badge mb-4" style={{ background: '#dbeafe', color: '#1a3a6b', display: 'inline-flex' }}>
            Contacto
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: '#0a1628', letterSpacing: '-0.02em' }}
          >
            Hablemos sobre tu proyecto formativo
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Cuéntanos qué necesitas y diseñaremos juntos el programa ideal para tu empresa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div className="reveal">
            <form
              ref={formRef}
              name="contacto"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <input type="hidden" name="form-name" value="contacto" />
              <p style={{ display: 'none' }}>
                <label>No rellenar: <input name="bot-field" /></label>
              </p>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#334155' }}>Nombre *</label>
                  <input name="nombre" type="text" required placeholder="Tu nombre" className="form-input" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#334155' }}>Empresa *</label>
                  <input name="empresa" type="text" required placeholder="Nombre de tu empresa" className="form-input" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#334155' }}>Correo electrónico *</label>
                  <input name="email" type="email" required placeholder="tu@empresa.com" className="form-input" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#334155' }}>Teléfono</label>
                  <input name="telefono" type="tel" placeholder="+34 600 000 000" className="form-input" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#334155' }}>Mensaje *</label>
                <textarea
                  name="mensaje"
                  required
                  rows={5}
                  placeholder="Cuéntanos qué necesitas: tipo de formación, número de personas, objetivos..."
                  className="form-input resize-none"
                />
              </div>

              {status === 'success' && (
                <div className="rounded-xl p-4 text-sm font-medium" style={{ background: '#dcfce7', color: '#166534' }}>
                  ✓ Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto.
                </div>
              )}
              {status === 'error' && (
                <div className="rounded-xl p-4 text-sm font-medium" style={{ background: '#fee2e2', color: '#991b1b' }}>
                  Ha ocurrido un error. Por favor, inténtalo de nuevo o llámanos directamente.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg, #1a3a6b, #2563eb)' }}
                onMouseEnter={(e) => { if (status !== 'sending') e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = '' }}
              >
                {status === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
              </button>
            </form>
          </div>

          {/* Contact info + Map */}
          <div className="reveal delay-200 space-y-6">
            <div
              className="rounded-2xl p-8"
              style={{ background: '#f8fafc', border: '1.5px solid #e2e8f0' }}
            >
              <h3 className="font-bold text-lg mb-6" style={{ color: '#0a1628' }}>Información de contacto</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: '#dbeafe', color: '#1a3a6b' }}
                  >
                    <IconMapPin />
                  </div>
                  <div>
                    <div className="text-sm font-semibold mb-0.5" style={{ color: '#0a1628' }}>Dirección</div>
                    <div className="text-sm" style={{ color: '#64748b' }}>Av. Calle Río Segura, 5<br />30002 Murcia, España</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: '#dbeafe', color: '#1a3a6b' }}
                  >
                    <IconPhone />
                  </div>
                  <div>
                    <div className="text-sm font-semibold mb-0.5" style={{ color: '#0a1628' }}>Teléfono</div>
                    <a href="tel:+34968934041" className="text-sm" style={{ color: '#2563eb' }}>968 934 041</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: '#dbeafe', color: '#1a3a6b' }}
                  >
                    <IconMail />
                  </div>
                  <div>
                    <div className="text-sm font-semibold mb-0.5" style={{ color: '#0a1628' }}>Email</div>
                    <div className="text-sm" style={{ color: '#64748b' }}>info@nexohumano.es</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps embed */}
            <div className="rounded-2xl overflow-hidden" style={{ border: '1.5px solid #e2e8f0' }}>
              <iframe
                title="Nexo Humano - Ubicación"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3143.123456789!2d-1.1307!3d37.9861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd6381a7ae9e7a9d%3A0x0!2sCalle%20R%C3%ADo%20Segura%205%2C%2030002%20Murcia!5e0!3m2!1ses!2ses!4v1234567890"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const navLinks = [
    { label: 'Sobre Nosotros', href: '#sobre-nosotros' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Formaciones', href: '#formaciones' },
    { label: 'Metodología', href: '#metodologia' },
    { label: 'Contacto', href: '#contacto' },
  ]

  return (
    <footer style={{ background: '#0a1628' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <img src="/logo.png" alt="Nexo Humano" className="h-16 w-auto object-contain mb-4" />
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Desarrollando personas. Impulsando organizaciones.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Navegación</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: 'rgba(255,255,255,0.55)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Contacto</h4>
            <div className="space-y-3 text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>
              <div className="flex items-start gap-2">
                <span className="mt-0.5 flex-shrink-0"><IconMapPin /></span>
                <span>Av. Calle Río Segura, 5<br />30002 Murcia, España</span>
              </div>
              <div className="flex items-center gap-2">
                <IconPhone />
                <a
                  href="tel:+34968934041"
                  style={{ color: 'rgba(255,255,255,0.55)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                >
                  968 934 041
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.35)' }}
        >
          <span>© {new Date().getFullYear()} Nexo Humano. Todos los derechos reservados.</span>
          <span>Murcia, España</span>
        </div>
      </div>
    </footer>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

function NexoHumano() {
  useScrollReveal()

  return (
    <>
      <Navbar />
      <Hero />
      <CorporateImages />
      <About />
      <Services />
      <Catalogue />
      <Methodology />
      <Benefits />
      <Specialist />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}
