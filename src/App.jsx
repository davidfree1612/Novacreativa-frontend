import { useState, useRef, useMemo, useEffect } from 'react';
import LogosMarquee from './components/LogosMarquee';
import ProjectDetailPage from './components/ProjectDetailPage';
import ContactQuoteForm from './components/ContactQuoteForm';
import ChatWidget from './components/ChatWidget';
import {
  Palette,
  Globe,
  Rocket,
  Layers,
  ArrowRight,
  Menu,
  Lightbulb,
  PenTool,
  Code2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const NAV_LINKS = [
  { label: 'Inicio', href: '#' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#portafolio' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Contacto', href: '#contacto' }
];

const CATEGORIES = ['Todos', 'Branding', 'Manejo de Redes Sociales'];

const WHATSAPP_URL =
  'https://wa.me/50582241088?text=' +
  encodeURIComponent('Hola Nova Creativa, me gustaría cotizar un proyecto.');

const MAILTO_URL = 'mailto:novacreativanic@gmail.com';

const FACEBOOK_URL = 'https://www.facebook.com/share/1BL7ksVmL4/?mibextid=wwXIfr';

const SERVICES = [
  {
    num: '1.',
    icon: Palette,
    title: 'Branding e Identidad Visual',
    desc: 'Creamos marcas desde su concepto hasta su identidad visual, desarrollando logotipos, paletas cromáticas, tipografías y sistemas gráficos.'
  },
  {
    num: '2.',
    icon: Layers,
    title: 'Diseño Gráfico Publicitario',
    desc: 'Diseñamos piezas visuales para comunicar, promocionar productos, presentar servicios y fortalecer la imagen de tu empresa.'
  },
  {
    num: '3.',
    icon: Globe,
    title: 'Gestión de Redes Sociales',
    desc: 'Planificamos, diseñamos y gestionamos contenido digital para mantener una comunicación constante y profesional con tu audiencia.'
  },
  {
    num: '4.',
    icon: Rocket,
    title: 'Producción y Edición Audiovisual',
    desc: 'Desarrollamos contenido audiovisual para promocionar marcas, productos, servicios y experiencias.'
  }
];

const PROJECTS = [
  {
    id: 1,
    slug: 'autopartes-albuquerque',
    title: 'AUTOPARTES ALBUQUERQUE',
    client: 'Autopartes Albuquerque',
    year: '2026',
    category: 'Manejo de Redes Sociales',
    tags: ['Manejo de Redes Sociales', 'Diseño Publicitario', 'Contenido Digital'],
    image: '/images/albuquerquebaner.jpg',
    theProject: [
      'Autopartes Albuquerque necesitaba estructurar una línea gráfica comercial sólida que comunicara confianza, disponibilidad inmediata de repuestos para equipo pesado y respaldo técnico en Nueva Guinea.',
      'El reto consistió en diseñar piezas promocionales altamente legibles que destacaran cada línea de producto y facilitaran la cotización directa por WhatsApp.'
    ],
    ourApproach: [
      'Desarrollamos un sistema de flyers comerciales con identidad visual unificada, jerarquía clara de producto, ubicación de tienda y llamados directos a la acción.',
      'Con este sistema gráfico, la marca logró proyectar orden, profesionalismo y recordación visual en cada publicación.'
    ],
    quote: 'Una identidad clara y comercial que posiciona cada repuesto con fuerza y respaldo.',
    gallery: [
      { src: '/images/Flyer ubicacion.jpg', label: '01 · Flyer Ubicación de Tienda' },
      { src: '/images/Flyer ubicacion 17112026.jpg', label: '02 · Fachada y Punto de Venta' },
      { src: '/images/Focos CASCADIA.jpg', label: '03 · Campaña Focos Freightliner Cascadia' },
      { src: '/images/Loderas para Camión.jpg', label: '04 · Campaña Loderas para Camión' },
      { src: '/images/Antenas Camiones.jpg', label: '05 · Campaña Antenas Triple Resorte' },
      { src: '/images/FILTROS DE AIRE.jpg', label: '06 · Catálogo Filtros de Aire' },
      {
        src: '/images/albuquerque-spot.mp4',
        poster: '/images/Flyer ubicacion 17112026.jpg',
        label: '07 · Spot Publicitario Autopartes Albuquerque'
      }
    ]
  },
  {
    id: 2,
    slug: 'multec',
    title: 'MULTEC',
    client: 'MULTEC',
    year: '2026',
    category: 'Manejo de Redes Sociales',
    tags: ['Manejo de Redes Sociales', 'Diseño Publicitario', 'Comunicación Comercial'],
    image: '/images/multecbaner.png',
    theProject: [
      'MULTEC requería fortalecer su comunicación comercial en Nueva Guinea y Ciudad El Rama para promover tanto la venta de equipos de climatización como sus servicios técnicos de mantenimiento preventivo.'
    ],
    ourApproach: [
      'Construimos una serie de piezas publicitarias educativas y comerciales con paleta azul y amarilla institucional, destacando beneficios técnicos y líneas directas de atención por sucursal.'
    ],
    quote: 'Soluciones técnicas respaldadas por una imagen corporativa sólida y moderna.',
    gallery: [
      { src: '/images/FLyer Tipo de Aire 16092026.jpg', label: '01 · Guía de Capacidad Ideal' },
      { src: '/images/Aire Tipo Cassette 15112026.jpg', label: '02 · Campaña Aire Tipo Cassette' },
      { src: '/images/Flyer 09092026.jpg', label: '03 · Mantenimiento Preventivo' },
      { src: '/images/Flyer 22102026.jpg', label: '04 · Portafolio de Climatización' },
      { src: '/images/TIenda Rama.jpg', label: '05 · Sucursal Ciudad El Rama' }
    ]
  },
  {
    id: 3,
    slug: 'segmeco',
    title: 'SEGMECO',
    client: 'SEGMECO · Servicios Generales de Mantenimiento y Comercial',
    year: '2026',
    category: 'Manejo de Redes Sociales',
    tags: ['Manejo de Redes Sociales', 'Diseño Gráfico', 'Producción Audiovisual'],
    image: '/images/segmecobaner.png',
    theProject: [
      'SEGMECO buscaba posicionar sus servicios especializados en sistemas eléctricos, climatización y refrigeración comercial mediante piezas visuales claras y confiables.'
    ],
    ourApproach: [
      'Diseñamos una línea gráfica corporativa combinando fotografía real de campo con infografías de servicios, resaltando precisión técnica, seguridad y atención en Nueva Guinea y El Rama.'
    ],
    quote: 'Comunicación visual de alto impacto para servicios industriales y comerciales.',
    gallery: [
      { src: '/images/FLYEYR SISTEMAS ELECTRICOS2.jpg', label: '01 · Diseño de Sistemas Eléctricos' },
      { src: '/images/Flyer 09112026.jpg', label: '02 · Diagnóstico y Climatización' },
      { src: '/images/Flyer SEGMECO Aires Fogel.jpg', label: '03 · Venta e Instalación Fogel' },
      { src: '/images/Flyeyr Tipos de Aire 24112026.jpg', label: '04 · Asesoría en Equipos de Aire' },
      {
        src: '/images/segmeco-video.mp4',
        poster: '/images/Flyer 09112026.jpg',
        label: '05 · ¿De qué trata SEGMECO?'
      }
    ]
  },
  {
    id: 4,
    slug: 'francinny',
    title: 'FRANCINNY',
    client: 'Francinny Luxury Nails',
    year: '2026',
    category: 'Branding',
    tags: ['Branding', 'Identidad Visual', 'Papelería y Packaging'],
    image: '/images/francinnybaner.png',
    theProject: [
      'Francinny Luxury Nails necesitaba construir una identidad visual sofisticada, femenina y exclusiva que elevara la percepción de lujo en cada detalle de su salón.'
    ],
    ourApproach: [
      'Creamos un monograma estilizado con tipografía editorial de alto contraste y una paleta en tonos magenta profundo y rosa empolvado, aplicada en rotulación exterior, papelería corporativa, empaques e indumentaria.'
    ],
    quote: 'Elegancia y detalle en cada punto de contacto físico y visual de la marca.',
    gallery: [
      { src: '/images/Rótulo de lujo Francinny Nails.png', label: '01 · Rotulación Exterior 3D' },
      { src: '/images/Tarjetas de lujo Francinny Nails.png', label: '02 · Tarjetas de Presentación' },
      { src: '/images/Bolsita de lujo Francinny Nails.png', label: '03 · Packaging y Bolsa Boutique' },
      { src: '/images/Delantal magenta de salón de uñas de lujo.png', label: '04 · Indumentaria de Salón' }
    ]
  },
  {
    id: 5,
    slug: 'umami',
    title: 'UMAMI',
    client: 'UMAMI · ¡Sabor único como tú!',
    year: '2026',
    category: 'Branding',
    tags: ['Branding', 'Identidad Visual', 'Packaging y Merchandising'],
    image: '/images/umamibaner.png',
    theProject: [
      'UMAMI buscaba una identidad gastronómica fresca, divertida y memorable bajo el eslogan “¡Sabor único como tú!”, capaz de conectar con un público joven y destacar en punto de venta.'
    ],
    ourApproach: [
      'Desarrollamos un logotipo ilustrado con tipografía orgánica y detalles culinarios, acompañado de un sistema de aplicaciones en rótulos, uniformes, tazas y vasos promocionales.'
    ],
    quote: 'Una marca gastronómica con carácter propio y sabor inolvidable.',
    gallery: [
      { src: '/images/Entregables UMAMI_Logo con Slogan.jpg', label: '01 · Logotipo Principal con Slogan' },
      { src: '/images/Entregables UMAMI_Logo Sin Slogan.png', label: '02 · Logotipo Versión Limpia' },
      { src: '/images/Entregables UMAMI_Isotipo.png', label: '03 · Isotipo Oficial UMAMI' }
    ]
  },
  {
    id: 6,
    slug: 'el-mundo-magico-de-alessia',
    title: 'EL MUNDO MAGICO DE ALESSIA',
    client: 'El Mundo Mágico de Alessia',
    year: '2026',
    category: 'Branding',
    tags: ['Branding', 'Ilustración', 'Identidad Visual'],
    image: '/images/alessiabaner.png',
    theProject: [
      'El Mundo Mágico de Alessia requería una identidad tierna, cálida y llena de sensibilidad que transmitiera el vínculo especial entre mamá y bebé.'
    ],
    ourApproach: [
      'Diseñamos un isotipo ilustrado con trazos suaves y armónicos acompañado de una tipografía editorial delicada, logrando una marca emotiva y reconocible.'
    ],
    quote: 'Sensibilidad, ternura y cercanía traducidas en una identidad atemporal.',
    gallery: [
      { src: '/images/alessiabaner.png', label: '01 · Presentación de Marca' },
      { src: '/images/alessia.png', label: '02 · Isotipo Ilustrado' },
      { src: '/images/alessiabaner.png', label: '03 · Aplicaciones Visuales' }
    ]
  },
  {
    id: 7,
    slug: 'suzuki-motos',
    title: 'SUZUKI MOTOS',
    client: 'Suzuki Motos Caribe Sur',
    year: '2026',
    category: 'Manejo de Redes Sociales',
    tags: ['Manejo de Redes Sociales', 'Diseño Publicitario', 'Campaña Digital'],
    image: '/images/suzukibaner.png',
    theProject: [
      'Suzuki Motos Caribe Sur necesitaba una campaña visual de alto impacto para impulsar la línea DR 150 en Nueva Guinea y San Carlos, conectando con el espíritu todo terreno de la región.'
    ],
    ourApproach: [
      'Creamos composiciones fotográficas dinámicas integrando puntos emblemáticos del Caribe Sur y Río San Juan, destacando especificaciones técnicas y opciones de financiamiento.'
    ],
    quote: 'Potencia visual y dinamismo alineados con el espíritu todo terreno de la DR 150.',
    gallery: [
      { src: '/images/Suzuki Motos NG 2712026.jpg', label: '01 · Lanzamiento DR 150 Nueva Guinea' },
      { src: '/images/Flyer SC.jpg', label: '02 · Campaña DR 150 San Carlos' },
      { src: '/images/SUZUKI DR 150 1.jpg', label: '03 · Serie Sentí Cada Terreno' },
      { src: '/images/SUZUKI DR 150 2.jpg', label: '04 · Serie Explorá Nuevos Caminos' },
      { src: '/images/SUZUKI DR 150 3.jpg', label: '05 · Serie Movete Sin Límites' }
    ]
  }
];

const PROCESS_STEPS = [
  {
    num: '01',
    icon: Lightbulb,
    title: 'Descubrimos',
    desc: 'Conocemos tu negocio, objetivos y necesidades.'
  },
  {
    num: '02',
    icon: PenTool,
    title: 'Creamos',
    desc: 'Desarrollamos una propuesta creativa y estratégica.'
  },
  {
    num: '03',
    icon: Code2,
    title: 'Diseñamos',
    desc: 'Damos forma a la idea con soluciones visuales de alto impacto.'
  },
  {
    num: '04',
    icon: Rocket,
    title: 'Impulsamos',
    desc: 'Te acompañamos para llevar tu marca a sus puntos de contacto y comunicar con coherencia.'
  }
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('proyecto');
  });

  const carouselRef = useRef(null);

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      setSelectedSlug(params.get('proyecto'));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const activeProject = useMemo(() => {
    if (!selectedSlug) return null;
    return PROJECTS.find((p) => p.slug === selectedSlug) || null;
  }, [selectedSlug]);

  const openProject = (slug) => {
    const newUrl = `${window.location.pathname}?proyecto=${slug}`;
    window.history.pushState({ proyecto: slug }, '', newUrl);
    setSelectedSlug(slug);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const closeProject = (scrollToPortfolio = false) => {
    window.history.pushState({}, '', window.location.pathname);
    setSelectedSlug(null);

    if (scrollToPortfolio) {
      requestAnimationFrame(() => {
        document.getElementById('portafolio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const filteredProjects = useMemo(() => {
    return activeFilter === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const scrollCarousel = (direction) => {
    if (!carouselRef.current) return;
    const scrollAmount = direction === 'left' ? -420 : 420;
    carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const handleSelectLogoFromMarquee = (logo) => {
    const matchedProject = PROJECTS.find(
      (p) => p.title.toUpperCase() === (logo.projectTitle || logo.nombre).toUpperCase()
    );

    if (matchedProject) {
      openProject(matchedProject.slug);
    } else {
      document.getElementById('portafolio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (activeProject) {
    return (
      <>
        <ProjectDetailPage
          project={activeProject}
          onBack={closeProject}
          whatsappUrl={WHATSAPP_URL}
          mailtoUrl={MAILTO_URL}
          facebookUrl={FACEBOOK_URL}
        />
        <ChatWidget />
      </>
    );
  }

  return (
    <>
      {/* NAVEGACIÓN PRINCIPAL */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#090D16]/90 border-b border-slate-800/80">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <img
              src="/images/nova-logo.png"
              alt="Isotipo NovaCreativa"
              className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <img
              src="/images/nova-letras.png"
              alt="NovaCreativa"
              className="h-7 w-auto object-contain brightness-0 invert"
            />
          </a>

          <ul className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-cyan-400 transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#contacto"
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-5 py-2.5 rounded-full font-bold text-sm transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]"
            >
              Hablemos
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Abrir menú"
              className="md:hidden text-slate-300 cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </nav>

        {/* MENÚ MÓVIL */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#111827] border-b border-slate-800 px-6 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block text-sm text-slate-300 hover:text-cyan-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setIsMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm"
            >
              Hablemos
            </a>
          </div>
        )}
      </header>

      <main className="min-h-screen bg-[#090D16] text-slate-50 selection:bg-cyan-500 selection:text-slate-950">
        {/* PORTADA PRINCIPAL (HERO) */}
        <section className="relative overflow-hidden border-b border-slate-800/60">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25 pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/15 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-24 flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-8 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
              <img src="/images/nova-logo.png" alt="" className="w-4 h-4 object-contain" />
              ESTUDIO CREATIVO · BRANDING · DISEÑO DIGITAL
            </span>

            <h1 className="text-5xl md:text-7xl font-black tracking-tight max-w-4xl leading-tight mb-8 text-slate-50">
              Marcas que conectan. Ideas que comunican.
            </h1>

            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
              Creamos identidades visuales, contenido estratégico y soluciones de comunicación digital que ayudan a las empresas a construir una imagen sólida y destacar en su mercado.
            </p>

            <a
              href="#portafolio"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-8 py-4 rounded-full font-bold text-base transition-all shadow-[0_0_25px_rgba(6,182,212,0.35)] hover:scale-105 active:scale-95"
            >
              Conoce nuestros proyectos
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </section>

        {/* CARRUSEL DE LOGOS DE CLIENTES */}
        <LogosMarquee onSelectLogo={handleSelectLogoFromMarquee} />

        {/* NOSOTROS */}
        <section id="nosotros" className="py-20 max-w-7xl mx-auto px-6 border-b border-slate-800/80">
          <div className="bg-[#111827] border border-slate-800 rounded-3xl p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl border-l-4 border-cyan-500 pl-6">
              <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-3">
                SOBRE NOSOTROS
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-5 text-slate-50">
                Creatividad con propósito. Diseño con estrategia.
              </h2>
              <p className="text-slate-300 text-base leading-relaxed mb-4">
                En Nova Creativa creemos que cada marca tiene algo que comunicar y una historia que merece destacar. Somos un estudio creativo que combina diseño, estrategia y comunicación para desarrollar soluciones visuales que conectan a las empresas con sus clientes.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Desde la creación de una identidad de marca hasta el desarrollo de contenido publicitario y digital, trabajamos para que cada proyecto tenga coherencia, personalidad y propósito.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[#090D16] border border-cyan-500/25 shadow-[0_0_30px_rgba(6,182,212,0.1)] w-full lg:w-auto min-w-[260px]">
              <div className="p-3 rounded-xl bg-white shadow-inner">
                <img
                  src="/images/QR.png"
                  alt="Código QR Nova Creativa"
                  className="w-44 h-44 object-contain"
                />
              </div>
              <span className="mt-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                Escanea y conéctate
              </span>
            </div>
          </div>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="py-24 bg-[#111827]/40 border-b border-slate-800/80">
          <div className="max-w-7xl mx-auto px-6">
            <header className="border-l-4 border-cyan-500 pl-6 mb-14 max-w-3xl">
              <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-3">
                SERVICIOS
              </span>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-50 leading-tight">
                Soluciones creativas para marcas que quieren destacar.
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                Integramos diferentes disciplinas creativas para construir y fortalecer la comunicación de tu negocio.
              </p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SERVICES.map((s, idx) => {
                const ServiceIcon = s.icon;
                return (
                  <article
                    key={idx}
                    className="bg-[#111827] border border-slate-800 p-7 rounded-2xl hover:border-cyan-500/50 transition-all hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(6,182,212,0.12)] flex items-start gap-5"
                  >
                    <div className="p-3.5 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/25 flex-shrink-0">
                      <ServiceIcon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold mb-2 text-slate-50">
                        {s.num} {s.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {s.desc}
                      </p>
                    </div>
                  </article>
                );
              })}
            </section>
          </div>
        </section>

        {/* PORTAFOLIO (CARRUSEL HORIZONTAL DESLIZABLE -> ABRE CASO DE ESTUDIO EN LA MISMA PESTAÑA) */}
        <section id="portafolio" className="py-24 max-w-7xl mx-auto px-6 border-b border-slate-800/80">
          <header className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-3">
                NUESTRO TRABAJO
              </span>
              <h2 className="text-3xl md:text-5xl font-bold mb-3 text-slate-50">
                Ideas que toman forma. Marcas que dejan huella.
              </h2>
              <p className="text-slate-400 max-w-2xl">
                Cada proyecto representa una oportunidad para construir algo diferente. Conoce una selección de identidades visuales, campañas publicitarias y soluciones creativas desarrolladas por Nova Creativa.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <nav
                aria-label="Filtro de proyectos"
                className="flex flex-wrap gap-2 bg-[#111827] p-1.5 rounded-xl border border-slate-800"
              >
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveFilter(cat)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${activeFilter === cat
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.35)]'
                      : 'text-slate-400 hover:text-slate-50'
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollCarousel('left')}
                  aria-label="Proyecto anterior"
                  className="p-2.5 rounded-xl bg-[#111827] border border-slate-800 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 transition cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel('right')}
                  aria-label="Siguiente proyecto"
                  className="p-2.5 rounded-xl bg-[#111827] border border-slate-800 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 transition cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </header>

          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filteredProjects.map((proj) => (
              <a
                key={proj.id}
                id={`proyecto-slide-${proj.id}`}
                href={`?proyecto=${proj.slug}`}
                onClick={(e) => {
                  if (!e.ctrlKey && !e.metaKey && e.button === 0) {
                    e.preventDefault();
                    openProject(proj.slug);
                  }
                }}
                className="snap-start flex-shrink-0 w-[85%] sm:w-[48%] lg:w-[32%] rounded-2xl border border-slate-800 bg-[#111827] hover:border-cyan-500/50 transition-all overflow-hidden flex flex-col justify-between cursor-pointer group"
              >
                <figure className="aspect-video overflow-hidden bg-[#090D16]">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </figure>
                <footer className="p-5 flex items-center justify-between gap-4 border-t border-slate-800 bg-[#111827]">
                  <h3 className="text-lg font-bold text-slate-50 truncate">{proj.title}</h3>
                  <span className="flex-shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 group-hover:bg-cyan-500/20 transition">
                    Ver detalles
                  </span>
                </footer>
              </a>
            ))}
          </div>
        </section>

        {/* PROCESO CREATIVO */}
        <section id="proceso" className="py-24 max-w-7xl mx-auto px-6 border-b border-slate-800/80">
          <header className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-widest mb-4">
              NUESTRO PROCESO
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-50">
              Así hacemos realidad tu proyecto.
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Un flujo de trabajo claro, eficiente y colaborativo para materializar tus proyectos.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => {
              const StepIcon = step.icon;
              return (
                <article
                  key={step.num}
                  className="group bg-[#111827] border border-slate-800 p-7 rounded-2xl hover:border-cyan-500/60 transition-all hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white font-black text-base shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                        {step.num}
                      </span>
                      <div className="p-2.5 rounded-xl bg-[#090D16] border border-slate-800 group-hover:border-cyan-500/40 transition-colors">
                        <StepIcon className="w-6 h-6 text-cyan-400" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-slate-50 mb-3 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* CONTACTO DIRECTO + FORMULARIO DE COTIZACIÓN */}
        <section id="contacto" className="bg-[#070b12] text-white px-6 py-20 md:py-24">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-8">
            {/* COLUMNA IZQUIERDA: LOGO, TITULAR Y BOTONES DIRECTOS */}
            <div className="lg:col-span-4 w-full">
              <div className="inline-flex items-center gap-3.5 mb-8">
                <img
                  src="/images/nova-logo.png"
                  alt="Isotipo NovaCreativa"
                  className="h-12 md:h-14 w-auto object-contain"
                />
                <img
                  src="/images/nova-letras.png"
                  alt="NovaCreativa"
                  className="h-9 md:h-10 w-auto object-contain brightness-0 invert"
                />
              </div>

              <h2 className="text-3xl md:text-[2.15rem] font-extrabold leading-[1.18] tracking-tight text-white mb-4">
                Tu próximo proyecto comienza con una idea.
              </h2>
              <p className="text-[0.95rem] leading-relaxed text-slate-400 mb-8">
                Cuéntanos qué tienes en mente. En Nova Creativa estamos listos para ayudarte a desarrollar, renovar o fortalecer la imagen y comunicación de tu negocio.
              </p>

              <div className="flex flex-col gap-3.5 w-full max-w-[340px]">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-cyan-500 via-sky-600 to-blue-600 text-white text-[0.92rem] font-semibold shadow-[0_0_22px_rgba(6,182,212,0.35),0_0_40px_rgba(0,102,255,0.2)] hover:shadow-[0_0_28px_rgba(6,182,212,0.55),0_0_48px_rgba(0,102,255,0.35)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 shrink-0" aria-hidden="true">
                    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                  </svg>
                  <span>WhatsApp</span>
                </a>

                <a
                  href={MAILTO_URL}
                  className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-cyan-500 via-sky-600 to-blue-600 text-white text-[0.92rem] font-semibold shadow-[0_0_22px_rgba(6,182,212,0.35),0_0_40px_rgba(0,102,255,0.2)] hover:shadow-[0_0_28px_rgba(6,182,212,0.55),0_0_48px_rgba(0,102,255,0.35)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 shrink-0" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>novacreativanic@gmail.com</span>
                </a>

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-cyan-500 via-sky-600 to-blue-600 text-white text-[0.92rem] font-semibold shadow-[0_0_22px_rgba(6,182,212,0.35),0_0_40px_rgba(0,102,255,0.2)] hover:shadow-[0_0_28px_rgba(6,182,212,0.55),0_0_48px_rgba(0,102,255,0.35)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 shrink-0" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  <span>Nova Creativa en Facebook</span>
                </a>
              </div>
            </div>

            {/* COLUMNA CENTRAL: FORMULARIO EN EL ESPACIO VACÍO */}
            <div className="lg:col-span-6 w-full">
              <ContactQuoteForm />
            </div>

            {/* COLUMNA DERECHA: SÍGUENOS */}
            <div className="lg:col-span-2 flex flex-col items-start lg:items-center pt-2">
              <span className="text-[0.95rem] font-bold text-white mb-6 lg:mb-8">
                Síguenos
              </span>
              <div className="flex flex-row lg:flex-col items-center gap-6 lg:gap-8">
                <a
                  href={MAILTO_URL}
                  aria-label="Correo electrónico"
                  className="text-slate-300 hover:text-sky-400 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </a>

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-slate-300 hover:text-sky-400 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="text-slate-300 hover:text-sky-400 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
                    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#090D16] border-t border-slate-800/80 py-12">
        <section className="max-w-7xl mx-auto px-6 text-center space-y-3 text-sm text-slate-400">
          <p className="max-w-2xl mx-auto text-slate-300">
            Nova Creativa es un estudio creativo que desarrolla identidad de marca, diseño gráfico, contenido audiovisual y soluciones de comunicación digital.
          </p>
          <p>© 2026 Nova Creativa. Todos los derechos reservados.</p>
        </section>
      </footer>

      <ChatWidget />
    </>
  );
}