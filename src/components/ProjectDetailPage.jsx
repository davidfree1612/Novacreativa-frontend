import { useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import ContactQuoteForm from './ContactQuoteForm';

function VideoCardWithPoster({ item }) {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <figure className="group rounded-2xl overflow-hidden border border-cyan-500/30 bg-[#111827] shadow-[0_0_35px_rgba(6,182,212,0.12)] flex flex-col justify-between">
            <div className="relative w-full aspect-[4/5] bg-[#090D16] flex items-center justify-center overflow-hidden">
                {!isPlaying ? (
                    <button
                        type="button"
                        onClick={() => setIsPlaying(true)}
                        aria-label={`Reproducir ${item.label}`}
                        className="relative w-full h-full flex items-center justify-center cursor-pointer group/btn focus:outline-none"
                    >
                        {item.poster ? (
                            <img
                                src={item.poster}
                                alt={item.label}
                                className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover/btn:scale-[1.03]"
                            />
                        ) : (
                            <video
                                src={item.src}
                                preload="metadata"
                                muted
                                playsInline
                                className="w-full h-full object-contain p-2"
                            />
                        )}

                        {/* Capa oscura sutil + Botón Play central */}
                        <div className="absolute inset-0 bg-slate-950/35 group-hover/btn:bg-slate-950/20 transition-colors flex items-center justify-center">
                            <span className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.65)] group-hover/btn:scale-110 transition-transform duration-300">
                                <Play className="w-7 h-7 fill-white ml-1" />
                            </span>
                        </div>
                    </button>
                ) : (
                    <video
                        src={item.src}
                        poster={item.poster}
                        controls
                        autoPlay
                        playsInline
                        className="w-full h-full object-contain bg-black"
                    />
                )}
            </div>

            <figcaption className="px-4 py-3.5 border-t border-slate-800/90 bg-[#111827] flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-200 tracking-wider">
                    {item.label}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                    Video
                </span>
            </figcaption>
        </figure>
    );
}

export default function ProjectDetailPage({
    project,
    onBack,
    whatsappUrl,
    mailtoUrl,
    facebookUrl
}) {
    if (!project) return null;

    const handleBackToHome = (e, scrollToPortfolio = false) => {
        if (onBack && !e.ctrlKey && !e.metaKey && e.button === 0) {
            e.preventDefault();
            onBack(scrollToPortfolio);
        }
    };

    const galleryItems = project.gallery || [
        { src: project.image, label: '01 · Identidad Principal' }
    ];

    const imageItems = galleryItems.filter(
        (item) => item.type !== 'video' && !item.src.toLowerCase().endsWith('.mp4')
    );
    const videoItems = galleryItems.filter(
        (item) => item.type === 'video' || item.src.toLowerCase().endsWith('.mp4')
    );

    return (
        <div className="min-h-screen bg-[#070b12] text-slate-50 selection:bg-cyan-500 selection:text-slate-950">
            {/* BARRA SUPERIOR */}
            <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#070b12]/90 border-b border-slate-800/80">
                <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <a
                        href="/"
                        onClick={(e) => handleBackToHome(e, false)}
                        className="flex items-center gap-3 group"
                    >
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

                    <div className="flex items-center gap-4">
                        <a
                            href="/#portafolio"
                            onClick={(e) => handleBackToHome(e, true)}
                            className="text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-cyan-400 transition-colors"
                        >
                            Proyectos
                        </a>
                        <a
                            href="#contacto-proyecto"
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-5 py-2.5 rounded-full font-bold text-sm transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                        >
                            Hablemos
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                </nav>
            </header>

            <main>
                {/* ENCABEZADO DEL CASO DE ESTUDIO */}
                <section className="max-w-5xl mx-auto px-6 pt-14 pb-12">
                    <a
                        href="/#portafolio"
                        onClick={(e) => handleBackToHome(e, true)}
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-cyan-400 transition-colors mb-10"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Todos los proyectos
                    </a>

                    <span className="block text-xs font-bold uppercase tracking-[0.22em] text-cyan-400 mb-3">
                        Caso de estudio
                    </span>

                    <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-10">
                        {project.title}
                    </h1>

                    {/* METADATOS (AÑO, CLIENTE, SERVICIOS) */}
                    <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-slate-800/80">
                        <div className="flex items-center gap-10">
                            <div>
                                <span className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1">
                                    Año
                                </span>
                                <span className="text-sm font-bold text-slate-100">
                                    {project.year || '2026'}
                                </span>
                            </div>
                            <div>
                                <span className="block text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1">
                                    Cliente
                                </span>
                                <span className="text-sm font-bold text-slate-100">
                                    {project.client || project.title}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                            {(project.tags || [project.category]).map((tag, idx) => (
                                <span
                                    key={idx}
                                    className="px-3.5 py-1 rounded-full text-xs font-semibold bg-[#111827] border border-slate-800 text-slate-300"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* IMAGEN PRINCIPAL PANORÁMICA COMPLETA SIN RECORTE */}
                <section className="max-w-5xl mx-auto px-6 pb-20">
                    <div className="rounded-3xl overflow-hidden border border-slate-800 bg-[#0d1320] shadow-[0_0_50px_rgba(6,182,212,0.12)] flex items-center justify-center">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full max-h-[620px] object-contain"
                        />
                    </div>
                </section>

                {/* EL PROYECTO & NUESTRA PROPUESTA */}
                <section className="max-w-3xl mx-auto px-6 space-y-20 pb-24">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 tracking-tight">
                            El proyecto
                        </h2>
                        <div className="space-y-4 text-slate-300 text-base md:text-[1.05rem] leading-relaxed">
                            {(project.theProject || [
                                `${project.title} buscaba proyectar una imagen sólida, profesional y memorable capaz de conectar con su público objetivo y diferenciarse en su sector.`
                            ]).map((paragraph, i) => (
                                <p key={i}>{paragraph}</p>
                            ))}
                        </div>
                    </div>

                    <div className="border-t border-slate-800/80 pt-16">
                        <span className="block text-xs font-bold uppercase tracking-[0.22em] text-cyan-400 mb-3">
                            Nuestro enfoque
                        </span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 tracking-tight">
                            Nuestra propuesta
                        </h2>
                        <div className="space-y-4 text-slate-300 text-base md:text-[1.05rem] leading-relaxed">
                            {(project.ourApproach || [
                                'Desarrollamos un sistema visual coherente, piezas gráficas de alto impacto y lineamientos de comunicación pensados para funcionar tanto en entornos físicos como digitales.'
                            ]).map((paragraph, i) => (
                                <p key={i}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CITA DESTACADA */}
                {project.quote && (
                    <section className="max-w-4xl mx-auto px-6 py-16 text-center border-y border-slate-800/70">
                        <blockquote className="text-2xl md:text-4xl font-bold text-white leading-snug tracking-tight">
                            “{project.quote}”
                        </blockquote>
                    </section>
                )}

                {/* GALERÍA DEL PROYECTO (FLYERS A LA IZQUIERDA + VIDEO DESTACADO A LA DERECHA) */}
                <section className="max-w-7xl mx-auto px-6 py-24">
                    <span className="block text-xs font-bold uppercase tracking-[0.22em] text-cyan-400 mb-8">
                        Galería de piezas y entregables
                    </span>

                    <div
                        className={
                            videoItems.length > 0
                                ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'
                                : 'block'
                        }
                    >
                        {/* COLUMNA IZQUIERDA: PIEZAS GRÁFICAS */}
                        <div
                            className={
                                videoItems.length > 0
                                    ? 'lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5'
                                    : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                            }
                        >
                            {imageItems.map((item, index) => (
                                <figure
                                    key={index}
                                    className="group rounded-2xl overflow-hidden border border-slate-800 bg-[#111827] hover:border-cyan-500/40 transition-all flex flex-col justify-between"
                                >
                                    <div className="w-full h-72 sm:h-80 bg-[#090D16] p-3 flex items-center justify-center overflow-hidden">
                                        <img
                                            src={item.src}
                                            alt={item.label}
                                            className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-[1.03] transition-transform duration-500"
                                        />
                                    </div>
                                    <figcaption className="px-4 py-3 border-t border-slate-800/90 bg-[#111827] text-xs font-semibold text-slate-300 tracking-wider">
                                        {item.label}
                                    </figcaption>
                                </figure>
                            ))}
                        </div>

                        {/* COLUMNA DERECHA: SPOT / VIDEO CON MINIATURA Y BOTÓN PLAY CENTRAL */}
                        {videoItems.length > 0 && (
                            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
                                {videoItems.map((videoItem, idx) => (
                                    <VideoCardWithPoster key={idx} item={videoItem} />
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                {/* CONTACTO DIRECTO + FORMULARIO DE COTIZACIÓN */}
                <section id="contacto-proyecto" className="bg-[#070b12] text-white px-6 py-20 md:py-24">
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
                                    href={whatsappUrl}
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
                                    href={mailtoUrl}
                                    className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-cyan-500 via-sky-600 to-blue-600 text-white text-[0.92rem] font-semibold shadow-[0_0_22px_rgba(6,182,212,0.35),0_0_40px_rgba(0,102,255,0.2)] hover:shadow-[0_0_28px_rgba(6,182,212,0.55),0_0_48px_rgba(0,102,255,0.35)] hover:-translate-y-0.5 transition-all duration-200"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 shrink-0" aria-hidden="true">
                                        <rect width="20" height="16" x="2" y="4" rx="2" />
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                    </svg>
                                    <span>novacreativanic@gmail.com</span>
                                </a>

                                <a
                                    href={facebookUrl}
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
                                    href={mailtoUrl}
                                    aria-label="Correo electrónico"
                                    className="text-slate-300 hover:text-sky-400 hover:-translate-y-0.5 transition-all duration-200"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
                                        <rect width="20" height="16" x="2" y="4" rx="2" />
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                    </svg>
                                </a>

                                <a
                                    href={facebookUrl}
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
                                    href={whatsappUrl}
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
        </div>
    );
}