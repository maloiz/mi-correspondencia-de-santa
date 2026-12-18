"use client";

import { FormEvent, useEffect, useState } from "react";

interface CartaRecord {
  id: string;
  nombre: string;
  ciudad: string;
  carta?: string;
  respuesta: string;
  createdAt: string;
}

const MAX_CARTA_LENGTH = 500;

const SUGERENCIAS_RAPIDAS = [
  {
    etiqueta: "Aprender a programar",
    texto: "Este año quiero aprender a programar como jefe.",
  },
  {
    etiqueta: "Paz y familia",
    texto: "Deseo mucha salud, paz y alegría para toda mi familia esta Navidad.",
  },
  {
    etiqueta: "Buen comportamiento",
    texto: "Me porté muy bien este año. ¿Cómo van los preparativos en el taller?",
  },
  {
    etiqueta: "Mal comportamiento",
    texto: "Me porte un poco mal este año, pero prometo portarme mejor. ¿Podrías darme una segunda oportunidad?",
  },
  {
    etiqueta: "Gracias a los elfos",
    texto: "¡Gracias a los elfos y a Rodolfo por iluminar el cielo esta Navidad!",
  },
  {
    etiqueta: "Galletas y leche",
    texto: "Prometo dejar galletas recién horneadas y leche tibia junto al árbol.",
  },
];

const LUCES_NAVIDENAS = [
  { color: "#ff4d6d", glow: "rgba(255, 77, 109, 0.85)", delay: "0s" },
  { color: "#ffd166", glow: "rgba(255, 209, 102, 0.85)", delay: "0.4s" },
  { color: "#2ec4b6", glow: "rgba(46, 196, 182, 0.85)", delay: "0.8s" },
  { color: "#4ea8de", glow: "rgba(78, 168, 222, 0.85)", delay: "1.2s" },
  { color: "#c77dff", glow: "rgba(199, 125, 255, 0.85)", delay: "1.6s" },
  { color: "#80ed99", glow: "rgba(128, 237, 153, 0.85)", delay: "0.3s" },
  { color: "#ff9f1c", glow: "rgba(255, 159, 28, 0.85)", delay: "0.9s" },
  { color: "#ff4d6d", glow: "rgba(255, 77, 109, 0.85)", delay: "1.4s" },
  { color: "#ffd166", glow: "rgba(255, 209, 102, 0.85)", delay: "0.2s" },
  { color: "#4ea8de", glow: "rgba(78, 168, 222, 0.85)", delay: "1.1s" },
  { color: "#80ed99", glow: "rgba(128, 237, 153, 0.85)", delay: "0.6s" },
  { color: "#c77dff", glow: "rgba(199, 125, 255, 0.85)", delay: "1.5s" },
  { color: "#ff9f1c", glow: "rgba(255, 159, 28, 0.85)", delay: "0.5s" },
  { color: "#2ec4b6", glow: "rgba(46, 196, 182, 0.85)", delay: "1.3s" },
];

const ESFERAS_CLARO = [
  { color: "#dc2626", brillo: "#fca5a5", alto: "h-4", tamano: "w-5 h-5" },
  { color: "#d97706", brillo: "#fde68a", alto: "h-6", tamano: "w-4.5 h-4.5" },
  { color: "#15803d", brillo: "#86efac", alto: "h-3.5", tamano: "w-5 h-5" },
  { color: "#0284c7", brillo: "#bae6fd", alto: "h-5", tamano: "w-4 h-4" },
  { color: "#b91c1c", brillo: "#fecaca", alto: "h-4.5", tamano: "w-5 h-5" },
  { color: "#ca8a04", brillo: "#fef08a", alto: "h-6", tamano: "w-4.5 h-4.5" },
  { color: "#166534", brillo: "#bbf7d0", alto: "h-3.5", tamano: "w-5 h-5" },
  { color: "#dc2626", brillo: "#fca5a5", alto: "h-5", tamano: "w-4.5 h-4.5" },
  { color: "#0369a1", brillo: "#bae6fd", alto: "h-4", tamano: "w-5 h-5" },
  { color: "#d97706", brillo: "#fde68a", alto: "h-5.5", tamano: "w-4 h-4" },
];

const COPOS_NIEVE = [
  { left: "6%", size: "w-1.5 h-1.5", duration: "13s", delay: "-2s", mobile: true },
  { left: "14%", size: "w-2 h-2", duration: "16s", delay: "-7s", mobile: false },
  { left: "22%", size: "w-1.5 h-1.5", duration: "12s", delay: "-4s", mobile: true },
  { left: "31%", size: "w-2.5 h-2.5", duration: "18s", delay: "-11s", mobile: false },
  { left: "39%", size: "w-1.5 h-1.5", duration: "14s", delay: "-5s", mobile: true },
  { left: "47%", size: "w-2 h-2", duration: "15s", delay: "-9s", mobile: false },
  { left: "54%", size: "w-1.5 h-1.5", duration: "13s", delay: "-1s", mobile: true },
  { left: "62%", size: "w-2 h-2", duration: "17s", delay: "-13s", mobile: false },
  { left: "70%", size: "w-1.5 h-1.5", duration: "12.5s", delay: "-6s", mobile: true },
  { left: "78%", size: "w-2.5 h-2.5", duration: "19s", delay: "-8s", mobile: false },
  { left: "86%", size: "w-1.5 h-1.5", duration: "14.5s", delay: "-3s", mobile: true },
  { left: "93%", size: "w-2 h-2", duration: "16.5s", delay: "-10s", mobile: true },
  { left: "10%", size: "w-2 h-2", duration: "15.5s", delay: "-12s", mobile: false },
  { left: "27%", size: "w-1.5 h-1.5", duration: "11.5s", delay: "-3s", mobile: true },
  { left: "66%", size: "w-2 h-2", duration: "15s", delay: "-4s", mobile: true },
  { left: "82%", size: "w-1.5 h-1.5", duration: "13.5s", delay: "-7s", mobile: true },
];

function AdornoEscarchaYEsferas() {
  return (
    <div
      aria-hidden="true"
      className="flex dark:hidden w-full overflow-hidden flex-col pointer-events-none select-none relative z-10"
    >
      {/* Guirnalda de escarcha invernal */}
      <div className="w-full h-3.5 bg-gradient-to-b from-[#166534] via-[#15803d] to-[#bbf7d0]/70 border-b-2 border-[#e0f2fe] shadow-xs relative">
        <div
          className="absolute inset-0 opacity-65"
          style={{
            backgroundImage:
              "radial-gradient(circle at 8px 10px, #ffffff 2px, transparent 2.5px), radial-gradient(circle at 22px 6px, #e0f2fe 1.5px, transparent 2px)",
            backgroundSize: "30px 14px",
          }}
        />
      </div>

      {/* Esferas navideñas colgantes */}
      <div className="w-full flex justify-between items-start px-4 sm:px-10">
        {ESFERAS_CLARO.map((esfera, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center ${idx % 2 === 1 ? "hidden sm:flex" : "flex"
              }`}
          >
            <div className={`w-0.5 ${esfera.alto} bg-[#b45309]/60`} />
            <div className="w-2 h-1 bg-[#d97706] rounded-t-xs" />
            <div
              className={`${esfera.tamano} rounded-full shadow-sm relative`}
              style={{
                background: `radial-gradient(circle at 30% 30%, ${esfera.brillo}, ${esfera.color} 70%)`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function PatronPapelRegalo() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none opacity-[0.07] dark:opacity-[0.055] blur-[1.5px]"
    >
      <svg className="w-full h-full text-[#991b1b] dark:text-amber-200">
        <defs>
          <pattern
            id="papel-regalo-navidad"
            width="140"
            height="140"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-12)"
          >
            {/* Pino navideño */}
            <path
              d="M32 18 L44 36 H37 L46 50 H18 L27 36 H20 Z M29 50 H35 V56 H29 Z"
              fill="currentColor"
            />
            {/* Estrella */}
            <path
              d="M102 20 L106 29 L116 30 L108 37 L110 47 L102 42 L94 47 L96 37 L88 30 L98 29 Z"
              fill="currentColor"
            />
            {/* Caja de regalo */}
            <g transform="translate(84, 84)">
              <rect x="0" y="8" width="28" height="22" rx="2" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <line x1="14" y1="8" x2="14" y2="30" stroke="currentColor" strokeWidth="2.5" />
              <line x1="0" y1="18" x2="28" y2="18" stroke="currentColor" strokeWidth="2.5" />
              <path d="M14 8 C10 1, 4 2, 7 8 M14 8 C18 1, 24 2, 21 8" fill="none" stroke="currentColor" strokeWidth="2" />
            </g>
            {/* Copo de nieve */}
            <g transform="translate(32, 102)" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line x1="0" y1="-12" x2="0" y2="12" />
              <line x1="-10.5" y1="-6" x2="10.5" y2="6" />
              <line x1="-10.5" y1="6" x2="10.5" y2="-6" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#papel-regalo-navidad)" />
      </svg>
    </div>
  );
}

function NieveFondo() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      {COPOS_NIEVE.map((copo, idx) => (
        <span
          key={idx}
          className={`santa-snowflake absolute -top-4 rounded-full bg-sky-300/55 dark:bg-white/45 ${copo.size
            } ${copo.mobile ? "block" : "hidden sm:block"}`}
          style={
            {
              left: copo.left,
              "--snow-duration": copo.duration,
              "--snow-delay": copo.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

function LucesNavidenas() {
  return (
    <div
      aria-hidden="true"
      className="hidden dark:flex w-full overflow-hidden justify-between items-start px-3 sm:px-8 pt-0 pb-2 pointer-events-none select-none relative z-10"
    >
      <div className="absolute top-1.5 left-0 right-0 h-0.5 bg-slate-700/80" />
      {LUCES_NAVIDENAS.map((luz, idx) => (
        <div
          key={idx}
          className="relative flex flex-col items-center z-10"
        >
          <div className="w-1.5 h-2.5 bg-slate-600 rounded-t-sm" />
          <div
            className="santa-bulb w-3.5 h-4.5 sm:w-4 sm:h-5 rounded-full"
            style={{
              backgroundColor: luz.color,
              boxShadow: `0 0 12px 3px ${luz.glow}`,
              animationDelay: luz.delay,
            }}
          />
        </div>
      ))}
    </div>
  );
}

function formatearFecha(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [pestanaActiva, setPestanaActiva] = useState<"postal" | "recientes">(
    "postal"
  );
  const [postalActual, setPostalActual] = useState<CartaRecord | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaRecord[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(false);

  const [modoOscuro, setModoOscuro] = useState(true);

  useEffect(() => {
    const temaGuardado = window.localStorage.getItem("santa-theme");
    const usarOscuro = temaGuardado !== "light";

    document.documentElement.classList.toggle("dark", usarOscuro);
    if (!usarOscuro) {
      queueMicrotask(() => setModoOscuro(false));
    }
  }, []);

  const alternarTema = () => {
    setModoOscuro((prev) => {
      const siguiente = !prev;
      document.documentElement.classList.toggle("dark", siguiente);
      window.localStorage.setItem("santa-theme", siguiente ? "dark" : "light");
      return siguiente;
    });
  };

  const cargarCartasRecientes = async () => {
    setCargandoRecientes(true);
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { cartas?: CartaRecord[] };
        setCartasRecientes(data.cartas ?? []);
      }
    } catch {
      // Silencioso para no interrumpir la experiencia si falla la recarga inicial
    } finally {
      setCargandoRecientes(false);
    }
  };

  useEffect(() => {
    let activo = true;
    fetch("/api/cartas", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { cartas?: CartaRecord[] } | null) => {
        if (activo && data?.cartas) {
          setCartasRecientes(data.cartas);
        }
      })
      .catch(() => {
        // Silencioso en carga inicial
      });
    return () => {
      activo = false;
    };
  }, []);

  const aplicarSugerencia = (texto: string) => {
    setError(null);
    setCarta((prev) => {
      const base = prev.trim();
      if (!base) return texto.slice(0, MAX_CARTA_LENGTH);
      const combinado = `${base} ${texto}`;
      return combinado.slice(0, MAX_CARTA_LENGTH);
    });
  };

  const manejarEnvio = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setError("Por favor completa tu nombre, tu ciudad y tu carta para Santa.");
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      setError(`Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`);
      return;
    }

    setEnviando(true);
    setPestanaActiva("postal");

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
        }),
      });

      const data = (await res.json()) as {
        carta?: CartaRecord;
        error?: string;
      };

      if (!res.ok || !data.carta) {
        setError(
          data.error ?? "No pudimos enviar tu carta al Polo Norte. Intenta de nuevo."
        );
        return;
      }

      setPostalActual(data.carta);
      setCarta("");
      await cargarCartasRecientes();
    } catch {
      setError("Ocurrió un problema de conexión con el taller de Santa.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <PatronPapelRegalo />
      <NieveFondo />
      <LucesNavidenas />
      <AdornoEscarchaYEsferas />

      <header className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-3 flex flex-col items-center gap-4">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#b91c1c]/10 text-[#991b1b] border border-[#b91c1c]/20 dark:bg-amber-400/15 dark:text-amber-200 dark:border-amber-400/30">
            <span>Oficina Postal del Polo Norte</span>
          </div>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#7f1d1d] dark:text-amber-100">
            La Correspondencia de Santa
          </h1>
          <p className="mt-1 text-sm sm:text-base text-[#5c4033] dark:text-slate-300">
            Escribe tu carta navideña y recibe una divertida postal directa desde el taller de Santa.
          </p>
        </div>

        <button
          type="button"
          onClick={alternarTema}
          aria-label={
            modoOscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
          }
          className="sm:absolute sm:right-6 sm:top-4 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors cursor-pointer bg-white/90 text-[#2b1d16] border-[#d6c2a8] hover:bg-[#f5ead9] dark:bg-slate-800/90 dark:text-amber-100 dark:border-slate-600 dark:hover:bg-slate-700 shadow-xs"
        >
          <span aria-hidden="true">{modoOscuro ? "☀️" : "🌙"}</span>
          <span>{modoOscuro ? "Modo Claro" : "Modo Oscuro"}</span>
        </button>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Panel Izquierdo: Formulario */}
        <section
          aria-labelledby="titulo-formulario"
          className="lg:col-span-5 rounded-2xl p-5 sm:p-6 shadow-md border bg-white/95 border-[#e6d5bd] dark:bg-[#111c2e] dark:border-slate-700/80"
        >
          <div className="flex items-center gap-2.5 pb-4 border-b border-[#efe2d0] dark:border-slate-700/70">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b91c1c] text-white text-lg"
            >
              ✉️
            </span>
            <div>
              <h2
                id="titulo-formulario"
                className="font-serif text-xl font-semibold text-[#2b1d16] dark:text-amber-50"
              >
                Escribe tu carta
              </h2>
              <p className="text-xs text-[#6e5244] dark:text-slate-400">
                Los elfos la entregarán en persona
              </p>
            </div>
          </div>

          <form onSubmit={manejarEnvio} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="nombre"
                className="block text-sm font-semibold text-[#3b2820] dark:text-slate-200 mb-1.5"
              >
                Tu nombre:
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                required
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Sofía Ramírez"
                className="w-full rounded-xl px-3.5 py-2.5 text-sm border bg-[#fffcf7] text-[#2b1d16] placeholder-[#9c8273] border-[#d9c4aa] focus:outline-none focus:ring-2 focus:ring-[#b91c1c] dark:bg-slate-900/90 dark:text-slate-100 dark:placeholder-slate-500 dark:border-slate-600 dark:focus:ring-amber-400"
              />
            </div>

            <div>
              <label
                htmlFor="ciudad"
                className="block text-sm font-semibold text-[#3b2820] dark:text-slate-200 mb-1.5"
              >
                Tu ciudad:
              </label>
              <input
                id="ciudad"
                name="ciudad"
                type="text"
                required
                value={ciudad}
                onChange={(e) => setCiudad(e.target.value)}
                placeholder="Ej. Guadalajara"
                className="w-full rounded-xl px-3.5 py-2.5 text-sm border bg-[#fffcf7] text-[#2b1d16] placeholder-[#9c8273] border-[#d9c4aa] focus:outline-none focus:ring-2 focus:ring-[#b91c1c] dark:bg-slate-900/90 dark:text-slate-100 dark:placeholder-slate-500 dark:border-slate-600 dark:focus:ring-amber-400"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="carta"
                  className="block text-sm font-semibold text-[#3b2820] dark:text-slate-200"
                >
                  Tu carta para Santa:
                </label>
                <span
                  className={`text-xs font-mono ${carta.length >= MAX_CARTA_LENGTH
                    ? "text-[#b91c1c] dark:text-rose-400 font-semibold"
                    : "text-[#6e5244] dark:text-slate-400"
                    }`}
                >
                  {carta.length}/{MAX_CARTA_LENGTH}
                </span>
              </div>
              <textarea
                id="carta"
                name="carta"
                rows={4}
                required
                maxLength={MAX_CARTA_LENGTH}
                value={carta}
                onChange={(e) => setCarta(e.target.value)}
                placeholder="Querido Santa, este año quiero pedirte..."
                className="w-full rounded-xl px-3.5 py-2.5 text-sm border resize-y bg-[#fffcf7] text-[#2b1d16] placeholder-[#9c8273] border-[#d9c4aa] focus:outline-none focus:ring-2 focus:ring-[#b91c1c] dark:bg-slate-900/90 dark:text-slate-100 dark:placeholder-slate-500 dark:border-slate-600 dark:focus:ring-amber-400"
              />
            </div>

            {/* Chips de sugerencias rápidas */}
            <div>
              <p className="text-xs font-medium text-[#6e5244] dark:text-slate-400 mb-2">
                Sugerencias rápidas:
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                  <button
                    key={sugerencia.etiqueta}
                    type="button"
                    onClick={() => aplicarSugerencia(sugerencia.texto)}
                    className="text-xs px-3 py-1.5 rounded-full border transition-colors cursor-pointer bg-[#f8efe2] text-[#5c3a21] border-[#e2ceb5] hover:bg-[#efe0cb] dark:bg-slate-800 dark:text-amber-200 dark:border-slate-600 dark:hover:bg-slate-700"
                  >
                    + {sugerencia.etiqueta}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium bg-red-50 text-red-800 border border-red-200 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800/70"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={enviando}
              className="w-full py-3 px-4 rounded-xl font-semibold text-sm sm:text-base text-white shadow-sm transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed bg-[#b91c1c] hover:bg-[#991b1b] active:scale-[0.99] dark:bg-emerald-700 dark:hover:bg-emerald-600"
            >
              {enviando
                ? "Enviando al Polo Norte..."
                : "Enviar carta al Polo Norte"}
            </button>
          </form>
        </section>

        {/* Panel Derecho: Buzón Postal Navideño */}
        <section
          aria-labelledby="titulo-buzon"
          className="lg:col-span-7 rounded-2xl p-5 sm:p-6 shadow-md border bg-white/95 border-[#e6d5bd] dark:bg-[#111c2e] dark:border-slate-700/80"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#efe2d0] dark:border-slate-700/70">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#166534] text-white text-lg dark:bg-amber-600"
              >
                📮
              </span>
              <div>
                <h2
                  id="titulo-buzon"
                  className="font-serif text-xl font-semibold text-[#2b1d16] dark:text-amber-50"
                >
                  Buzón Postal Navideño
                </h2>
                <p className="text-xs text-[#6e5244] dark:text-slate-400">
                  Respuestas oficiales y correspondencia reciente
                </p>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Secciones del buzón"
              className="inline-flex rounded-xl p-1 bg-[#f3e7d7] dark:bg-slate-800/90"
            >
              <button
                type="button"
                role="tab"
                aria-selected={pestanaActiva === "postal"}
                onClick={() => setPestanaActiva("postal")}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${pestanaActiva === "postal"
                  ? "bg-white text-[#7f1d1d] shadow-xs dark:bg-slate-700 dark:text-amber-200"
                  : "text-[#5c4033] hover:text-[#2b1d16] dark:text-slate-300 dark:hover:text-white"
                  }`}
              >
                Postal de Santa
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={pestanaActiva === "recientes"}
                onClick={() => {
                  setPestanaActiva("recientes");
                  void cargarCartasRecientes();
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${pestanaActiva === "recientes"
                  ? "bg-white text-[#7f1d1d] shadow-xs dark:bg-slate-700 dark:text-amber-200"
                  : "text-[#5c4033] hover:text-[#2b1d16] dark:text-slate-300 dark:hover:text-white"
                  }`}
              >
                <span>Cartas recientes</span>
                <span className="px-1.5 py-0.5 text-[11px] rounded-full bg-[#b91c1c]/15 text-[#7f1d1d] dark:bg-amber-400/20 dark:text-amber-200">
                  {cartasRecientes.length}
                </span>
              </button>
            </div>
          </div>

          {/* Contenido de Pestañas */}
          <div className="mt-5">
            {pestanaActiva === "postal" ? (
              enviando ? (
                <div
                  aria-live="polite"
                  className="py-16 px-4 text-center rounded-xl border border-dashed border-[#d9c4aa] bg-[#fffaf2] dark:border-slate-700 dark:bg-slate-900/60"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#b91c1c]/10 text-3xl animate-bounce dark:bg-amber-400/15">
                    🛷
                  </div>
                  <p className="mt-4 font-serif text-lg font-semibold text-[#7f1d1d] dark:text-amber-200">
                    Los elfos están entregando tu carta...
                  </p>
                  <p className="mt-1 text-sm text-[#6e5244] dark:text-slate-400">
                    Rodolfo está preparando el sello del Polo Norte.
                  </p>
                </div>
              ) : postalActual ? (
                <article className="relative rounded-2xl p-1.5 bg-[repeating-linear-gradient(135deg,#b91c1c_0px,#b91c1c_12px,#fdf8f0_12px,#fdf8f0_24px,#166534_24px,#166534_36px,#fdf8f0_36px,#fdf8f0_48px)] shadow-sm">
                  <div className="rounded-xl p-5 sm:p-7 bg-[#fffdf8] text-[#2b1d16] dark:bg-[#162238] dark:text-slate-100">
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#eadbc8] dark:border-slate-700">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-[#166534] dark:text-emerald-300">
                          Correo Aéreo • Polo Norte
                        </p>
                        <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-[#7f1d1d] dark:text-amber-200">
                          Para: {postalActual.nombre}
                        </h3>
                        <p className="text-sm text-[#6e5244] dark:text-slate-300">
                          Destino: {postalActual.ciudad}
                        </p>
                      </div>

                      <div className="flex flex-col items-center justify-center w-20 h-20 rounded-xl border-2 border-dashed border-[#b91c1c]/60 bg-[#b91c1c]/5 text-center p-1.5 rotate-3 dark:border-amber-400/60 dark:bg-amber-400/10">
                        <span className="text-xl" aria-hidden="true">
                          ❄️
                        </span>
                        <span className="text-[10px] font-bold uppercase leading-tight text-[#7f1d1d] dark:text-amber-200">
                          Sello Polo Norte
                        </span>
                      </div>
                    </div>

                    <div className="py-5 space-y-4">
                      <p className="font-serif whitespace-pre-line text-base sm:text-lg leading-relaxed text-[#2b1d16] dark:text-slate-100">
                        {postalActual.respuesta}
                      </p>

                      {postalActual.carta && (
                        <div className="rounded-xl p-3.5 bg-[#f7efe3] border border-[#eadbc8] dark:bg-slate-900/70 dark:border-slate-700">
                          <p className="text-xs font-semibold uppercase tracking-wide text-[#6e5244] dark:text-slate-400">
                            Tu carta original:
                          </p>
                          <p className="mt-1 text-sm italic text-[#4a3529] dark:text-slate-300">
                            &ldquo;{postalActual.carta}&rdquo;
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#eadbc8] dark:border-slate-700 flex items-center justify-between text-sm">
                      <span className="font-serif font-semibold text-[#7f1d1d] dark:text-amber-200">
                        Con cariño navideño, Santa Claus 🎅
                      </span>
                      <span className="text-xs text-[#7c6152] dark:text-slate-400">
                        {formatearFecha(postalActual.createdAt)}
                      </span>
                    </div>
                  </div>
                </article>
              ) : (
                <div className="py-16 px-6 text-center rounded-xl border border-dashed border-[#d9c4aa] bg-[#fffaf2] dark:border-slate-700 dark:bg-slate-900/50">
                  <div className="text-4xl" aria-hidden="true">
                    🎄
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-[#2b1d16] dark:text-amber-100">
                    Tu buzón está esperando
                  </h3>
                  <p className="mt-1.5 text-sm text-[#6e5244] dark:text-slate-400 max-w-md mx-auto">
                    Completa el formulario de la izquierda y envíanos tu carta para recibir una postal personalizada de Santa Claus.
                  </p>
                </div>
              )
            ) : cargandoRecientes && cartasRecientes.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#6e5244] dark:text-slate-400">
                Revisando el saco de correspondencia...
              </div>
            ) : cartasRecientes.length === 0 ? (
              <div className="py-14 px-6 text-center rounded-xl border border-dashed border-[#d9c4aa] bg-[#fffaf2] dark:border-slate-700 dark:bg-slate-900/50">
                <p className="font-serif text-base font-semibold text-[#2b1d16] dark:text-amber-100">
                  Aún no hay cartas recientes
                </p>
                <p className="mt-1 text-sm text-[#6e5244] dark:text-slate-400">
                  ¡Sé la primera persona en escribirle a Santa hoy!
                </p>
              </div>
            ) : (
              <ul className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
                {cartasRecientes.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-xl p-4 border transition-colors bg-[#fffcf7] border-[#eadbc8] hover:border-[#d3b692] dark:bg-slate-900/70 dark:border-slate-700 dark:hover:border-slate-500"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-sm text-[#2b1d16] dark:text-amber-100">
                          {item.nombre}{" "}
                          <span className="font-normal text-[#6e5244] dark:text-slate-400">
                            desde {item.ciudad}
                          </span>
                        </p>
                        <p className="text-xs text-[#8a6d5e] dark:text-slate-500 mt-0.5">
                          {formatearFecha(item.createdAt)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setPostalActual(item);
                          setPestanaActiva("postal");
                        }}
                        className="text-xs font-semibold px-2.5 py-1 rounded-lg cursor-pointer bg-[#b91c1c]/10 text-[#991b1b] hover:bg-[#b91c1c]/20 dark:bg-amber-400/15 dark:text-amber-200 dark:hover:bg-amber-400/25"
                      >
                        Ver postal
                      </button>
                    </div>
                    <p className="mt-2 text-sm text-[#4a3529] dark:text-slate-300 line-clamp-2">
                      &ldquo;{item.respuesta}&rdquo;
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
