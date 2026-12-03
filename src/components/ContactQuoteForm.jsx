import { useState } from 'react';
import { Send, Mail, CheckCircle2 } from 'lucide-react';

const ROLE_OPTIONS = [
    'Gerente General',
    'Coordinador de Mercadeo',
    'Negocio Propio',
    'OTRO'
];

const SERVICE_OPTIONS = [
    'Branding e Identidad Visual',
    'Diseño Gráfico Publicitario',
    'Gestión de Redes Sociales',
    'Producción y Edición Audiovisual',
    'Paquete Integral / Varios servicios'
];

export default function ContactQuoteForm({ defaultService = '' }) {
    const [formData, setFormData] = useState({
        nombre: '',
        empresa: '',
        email: '',
        telefono: '',
        cargo: '',
        servicio: defaultService,
        moneda: 'USD ($)',
        presupuesto: '',
        mensaje: ''
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const buildSummaryText = () => {
        const currencySymbol = formData.moneda.startsWith('NIO') ? 'C$' : '$';
        return [
            `Hola Nova Creativa, me gustaría cotizar un proyecto:`,
            ``,
            `*Nombre:* ${formData.nombre}`,
            `*Empresa:* ${formData.empresa}`,
            `*Email:* ${formData.email}`,
            formData.telefono ? `*Teléfono:* +505 ${formData.telefono}` : null,
            `*Cargo:* ${formData.cargo}`,
            `*Servicio de interés:* ${formData.servicio}`,
            formData.presupuesto
                ? `*Presupuesto estimado:* ${currencySymbol} ${formData.presupuesto} (${formData.moneda})`
                : null,
            `*Acerca del proyecto:* ${formData.mensaje}`
        ]
            .filter(Boolean)
            .join('\n');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const text = buildSummaryText();
        const waUrl = `https://wa.me/50582241088?text=${encodeURIComponent(text)}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
    };

    const handleSendByEmail = () => {
        const subject = `Nueva cotización web - ${formData.empresa || formData.nombre || 'Cliente'}`;
        const body = buildSummaryText().replace(/\*/g, '');
        window.location.href = `mailto:novacreativanic@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    const inputBaseClass =
        'w-full rounded-xl bg-[#0d1320] border border-slate-700/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 transition-all';

    const labelBaseClass = 'block text-xs font-semibold text-slate-200 mb-1.5';

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full rounded-2xl bg-[#0b101b]/90 border border-slate-800/90 p-6 md:p-7 shadow-[0_0_40px_rgba(6,182,212,0.07)] space-y-4"
        >
            {/* FILA 1: NOMBRE Y EMPRESA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="quote-nombre" className={labelBaseClass}>
                        Nombre <span className="text-cyan-400">*</span>
                    </label>
                    <input
                        id="quote-nombre"
                        type="text"
                        name="nombre"
                        required
                        value={formData.nombre}
                        onChange={handleChange}
                        placeholder="Tu nombre"
                        className={inputBaseClass}
                    />
                </div>

                <div>
                    <label htmlFor="quote-empresa" className={labelBaseClass}>
                        Empresa <span className="text-cyan-400">*</span>
                    </label>
                    <input
                        id="quote-empresa"
                        type="text"
                        name="empresa"
                        required
                        value={formData.empresa}
                        onChange={handleChange}
                        placeholder="Nombre de tu marca o empresa"
                        className={inputBaseClass}
                    />
                </div>
            </div>

            {/* FILA 2: EMAIL Y TELÉFONO */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="quote-email" className={labelBaseClass}>
                        Email <span className="text-cyan-400">*</span>
                    </label>
                    <input
                        id="quote-email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="correo@empresa.com"
                        className={inputBaseClass}
                    />
                </div>

                <div>
                    <label htmlFor="quote-telefono" className={labelBaseClass}>
                        Teléfono
                    </label>
                    <div className="flex items-center rounded-xl bg-[#0d1320] border border-slate-700/80 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-500/20 transition-all overflow-hidden">
                        <span className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-slate-800/70 border-r border-slate-700/80 text-xs font-semibold text-slate-200 select-none shrink-0">
                            <span>+505</span>
                        </span>
                        <input
                            id="quote-telefono"
                            type="tel"
                            name="telefono"
                            value={formData.telefono}
                            onChange={handleChange}
                            placeholder="8888 8888"
                            className="w-full bg-transparent px-3 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
                        />
                    </div>
                </div>
            </div>

            {/* FILA 3: CARGO Y SERVICIO DE INTERÉS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="quote-cargo" className={labelBaseClass}>
                        ¿Cuál es tu cargo? <span className="text-cyan-400">*</span>
                    </label>
                    <select
                        id="quote-cargo"
                        name="cargo"
                        required
                        value={formData.cargo}
                        onChange={handleChange}
                        className={`${inputBaseClass} cursor-pointer`}
                    >
                        <option value="" disabled className="bg-[#0d1320] text-slate-400">
                            - Opciones -
                        </option>
                        {ROLE_OPTIONS.map((role) => (
                            <option key={role} value={role} className="bg-[#0d1320] text-slate-100">
                                {role}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="quote-servicio" className={labelBaseClass}>
                        ¿Servicio de interés? <span className="text-cyan-400">*</span>
                    </label>
                    <select
                        id="quote-servicio"
                        name="servicio"
                        required
                        value={formData.servicio}
                        onChange={handleChange}
                        className={`${inputBaseClass} cursor-pointer`}
                    >
                        <option value="" disabled className="bg-[#0d1320] text-slate-400">
                            - Opciones -
                        </option>
                        {SERVICE_OPTIONS.map((srv) => (
                            <option key={srv} value={srv} className="bg-[#0d1320] text-slate-100">
                                {srv}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* FILA 4: PRESUPUESTO LIBRE CON SELECTOR DE MONEDA */}
            <div>
                <label htmlFor="quote-presupuesto" className={labelBaseClass}>
                    Presupuesto estimado <span className="text-slate-400 font-normal">(opcional)</span>
                </label>
                <div className="flex items-center rounded-xl bg-[#0d1320] border border-slate-700/80 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-500/20 transition-all overflow-hidden">
                    <select
                        aria-label="Moneda del presupuesto"
                        name="moneda"
                        value={formData.moneda}
                        onChange={handleChange}
                        className="px-3 py-2.5 bg-slate-800/70 border-r border-slate-700/80 text-xs font-semibold text-cyan-300 focus:outline-none cursor-pointer shrink-0"
                    >
                        <option value="USD ($)" className="bg-[#0d1320] text-slate-100">
                            USD ($)
                        </option>
                        <option value="NIO (C$)" className="bg-[#0d1320] text-slate-100">
                            NIO (C$)
                        </option>
                    </select>
                    <input
                        id="quote-presupuesto"
                        type="number"
                        name="presupuesto"
                        min="0"
                        step="any"
                        value={formData.presupuesto}
                        onChange={handleChange}
                        placeholder="Ej. 250 o la cantidad que tengas disponible"
                        className="w-full bg-transparent px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
                    />
                </div>
            </div>

            {/* FILA 5: HÁBLANOS ACERCA DE TU PROYECTO */}
            <div>
                <label htmlFor="quote-mensaje" className={labelBaseClass}>
                    Háblanos acerca de tu proyecto <span className="text-cyan-400">*</span>
                </label>
                <textarea
                    id="quote-mensaje"
                    name="mensaje"
                    required
                    rows={3}
                    value={formData.mensaje}
                    onChange={handleChange}
                    placeholder="Cuéntanos brevemente qué necesitas, plazos o ideas que tengas en mente..."
                    className={`${inputBaseClass} resize-y`}
                />
            </div>

            {/* BOTONES DE ACCIÓN */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-600 to-blue-600 text-white text-sm font-bold shadow-[0_0_22px_rgba(6,182,212,0.35)] hover:shadow-[0_0_28px_rgba(6,182,212,0.55)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                    <Send className="w-4 h-4" />
                    <span>Enviar</span>
                </button>

                <button
                    type="button"
                    onClick={handleSendByEmail}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#111827] border border-slate-700/80 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 text-xs font-semibold transition-all cursor-pointer"
                >
                    <Mail className="w-4 h-4" />
                    <span>Enviar por correo</span>
                </button>
            </div>

            {submitted && (
                <p className="flex items-center gap-2 text-xs font-medium text-cyan-300 pt-1">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>¡Listo! Abrimos WhatsApp con los datos de tu proyecto listos para enviar.</span>
                </p>
            )}
        </form>
    );
} 