import { useEffect, useMemo, useRef, useState } from "react";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");
const AGENCY_WHATSAPP_NUMBER = "50582241088";

const INITIAL_MESSAGES = [
    {
        role: "assistant",
        content: "¡Hola! Soy Nova, el asistente de NovaCreativa. Cuéntame qué idea o proyecto tienes en mente.",
    },
];

function stripMarkdownSymbols(text) {
    return String(text || "")
        .replace(/^#{1,6}\s+/gm, "")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/\*([^*]+)\*/g, "$1")
        .replace(/\*/g, "");
}

function renderFormattedMessage(text) {
    const cleaned = String(text || "").replace(/^#{1,6}\s+/gm, "");
    const parts = cleaned.split(/(\*\*[^*]+\*\*)/g);

    return parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
            return (
                <strong key={i} className="font-semibold text-white">
                    {part.slice(2, -2)}
                </strong>
            );
        }
        return part.replace(/\*/g, "");
    });
}

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [showBubble, setShowBubble] = useState(true);
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const listEndRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            setShowBubble(false);
            listEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages, isLoading, isOpen]);

    const isIdeaReadyForQuote = useMemo(() => {
        const userMessages = messages.filter((m) => m.role === "user");
        const assistantMessages = messages.filter((m) => m.role === "assistant");
        const lastAssistantText = (assistantMessages[assistantMessages.length - 1]?.content || "").toLowerCase();
        const mentionsQuoteOrSummary =
            lastAssistantText.includes("cotiz") ||
            lastAssistantText.includes("resumen") ||
            lastAssistantText.includes("whatsapp") ||
            lastAssistantText.includes("propuesta");

        return userMessages.length >= 2 || (userMessages.length >= 1 && mentionsQuoteOrSummary);
    }, [messages]);

    const whatsappHref = useMemo(() => {
        const recentTranscript = messages
            .slice(-10)
            .map((m) => `${m.role === "user" ? "Cliente" : "Nova"}: ${stripMarkdownSymbols(m.content)}`)
            .join("\n");

        const text = [
            "Hola NovaCreativa, aquí está el resumen de mi consulta desde el chat web:",
            "",
            recentTranscript,
        ].join("\n");

        return `https://wa.me/${AGENCY_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    }, [messages]);

    async function handleSubmit(e) {
        e.preventDefault();
        const text = input.trim();
        if (!text || isLoading) return;

        const nextMessages = [...messages, { role: "user", content: text }];
        setMessages(nextMessages);
        setInput("");
        setErrorMsg("");
        setIsLoading(true);

        try {
            const response = await fetch(`${API_BASE_URL}/api/chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: nextMessages }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || data.message || "No se pudo obtener respuesta.");
            }

            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: data.reply || "Sin respuesta del asistente." },
            ]);
        } catch (err) {
            setErrorMsg(err.message || "Error de conexión con el servidor.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 font-sans">
            {isOpen && (
                <div className="mb-3 flex h-[78vh] max-h-[calc(100vh-5.5rem)] w-[calc(100vw-2rem)] sm:w-[390px] flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 text-slate-100 shadow-2xl">
                    <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-4 py-3">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 p-1.5">
                                <img
                                    src="/images/LOGOBLANCO.png"
                                    alt="Nova"
                                    className="h-full w-full object-contain"
                                />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-white">Nova</p>
                                <p className="text-xs text-emerald-400">En línea</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Cerrar chat"
                            className="rounded-lg px-2 py-1 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-white cursor-pointer"
                        >
                            ✕
                        </button>
                    </div>

                    <div className="flex-1 space-y-3 overflow-y-auto px-3.5 py-3 text-sm">
                        {messages.map((msg, idx) => {
                            const isUser = msg.role === "user";
                            return (
                                <div
                                    key={idx}
                                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                                >
                                    <div
                                        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 leading-relaxed ${isUser
                                            ? "bg-blue-600 text-white"
                                            : "bg-slate-800 text-slate-100"
                                            }`}
                                    >
                                        {isUser ? msg.content : renderFormattedMessage(msg.content)}
                                    </div>
                                </div>
                            );
                        })}

                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="rounded-2xl bg-slate-800 px-3.5 py-2 text-xs text-slate-300">
                                    Escribiendo...
                                </div>
                            </div>
                        )}

                        {errorMsg && (
                            <div className="rounded-xl border border-red-500/40 bg-red-950/60 px-3 py-2 text-xs text-red-200">
                                {errorMsg}
                            </div>
                        )}

                        <div ref={listEndRef} />
                    </div>

                    {isIdeaReadyForQuote && (
                        <div className="border-t border-slate-800 bg-slate-900/95 px-3 py-2">
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow transition hover:from-cyan-400 hover:to-blue-500"
                            >
                                <span>Enviar información de cotización a WhatsApp</span>
                            </a>
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="flex items-center gap-2 border-t border-slate-800 bg-slate-950 p-3"
                    >
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Escribe tu consulta..."
                            disabled={isLoading}
                            className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none disabled:opacity-60"
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !input.trim()}
                            className="rounded-xl bg-blue-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                        >
                            Enviar
                        </button>
                    </form>
                </div>
            )}

            <div className="relative flex flex-col items-end">
                {!isOpen && showBubble && (
                    <div className="mb-3 flex flex-col items-end">
                        <div
                            onClick={() => setIsOpen(true)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") setIsOpen(true);
                            }}
                            className="group relative max-w-[245px] cursor-pointer rounded-3xl border border-cyan-400/35 bg-slate-900/95 px-4 py-3 text-left shadow-xl shadow-cyan-950/40 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-cyan-400/70"
                        >
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowBubble(false);
                                }}
                                aria-label="Ocultar aviso"
                                className="absolute right-2.5 top-2 rounded-full px-1.5 py-0.5 text-[11px] text-slate-400 transition hover:bg-slate-800 hover:text-white"
                            >
                                ✕
                            </button>
                            <p className="pr-4 text-xs font-semibold text-cyan-300">
                                ¡Hola! Soy Nova
                            </p>
                            <p className="mt-0.5 text-xs leading-snug text-slate-200">
                                Tu asistente creativo. ¿Tienes una idea o proyecto? Haz clic aquí y te ayudo.
                            </p>
                        </div>

                        {/* nube de pensamiento */}
                        <span className="mr-7 mt-1 h-2.5 w-2.5 rounded-full border border-cyan-400/40 bg-slate-900 shadow" />
                        <span className="mr-5 mt-1 h-1.5 w-1.5 rounded-full border border-cyan-400/40 bg-slate-900 shadow" />
                    </div>
                )}

                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    aria-label={isOpen ? "Cerrar chat Nova" : "Abrir chat Nova"}
                    className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 p-3 text-white shadow-lg shadow-cyan-500/30 transition duration-200 hover:scale-105 hover:shadow-cyan-400/50 cursor-pointer"
                >
                    {isOpen ? (
                        <span className="text-lg font-bold leading-none">✕</span>
                    ) : (
                        <>
                            <img
                                src="/images/LOGOBLANCO.png"
                                alt="NovaCreativa Assistant"
                                className="h-full w-full object-contain"
                            />
                            <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-slate-950 bg-emerald-400" />
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}