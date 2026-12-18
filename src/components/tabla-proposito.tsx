"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ArrowRight, Check } from "lucide-react";

export type PropositoItem = {
  id: string;
  /** Etiqueta pequeña sobre el título, ej. "PROPÓSITO" */
  label: string;
  /** Título corto que aparece en la lista */
  title: string;
  /** Título grande del panel (por defecto, igual a `title`) */
  heading?: string;
  icon: ReactNode;
  text: string;
  /** Lista opcional de puntos clave */
  points?: string[];
};

type TablaPropositoProps = {
  items: PropositoItem[];
};

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const panelList: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.18 } },
};

const panelItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

/**
 * Misión / Visión / Aprendizaje como índice vertical + panel de lectura.
 * Navegable con mouse, teclado (flechas, Home, End) y lector de pantalla.
 */
export default function TablaProposito({ items }: TablaPropositoProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = items[activeIndex];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = items.length - 1;
    let next = activeIndex;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = activeIndex === last ? 0 : activeIndex + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = activeIndex === 0 ? last : activeIndex - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;

    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:items-stretch lg:gap-16">
      {/* Índice */}
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label="Quiénes somos"
        onKeyDown={onKeyDown}
        className="flex flex-col border-t border-slate-300"
      >
        {items.map((item, i) => {
          const isActive = i === activeIndex;

          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`${item.id}-tab`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${item.id}-panel`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveIndex(i)}
              className="group relative flex w-full flex-1 items-center gap-5 border-b border-slate-300 py-6 pl-6 pr-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-cyan-700 focus-visible:ring-offset-2"
            >
              {isActive && (
                <motion.span
                  layoutId="about-active-bar"
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-3px bg-cyan-700"
                  transition={{ type: "spring", stiffness: 420, damping: 38 }}
                />
              )}

              <span
                className={`w-7 text-sm font-semibold tabular-nums transition-colors duration-300 ${
                  isActive ? "text-cyan-700" : "text-slate-400 group-hover:text-slate-600"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <span className="flex-1">
                <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  {item.label}
                </span>
                <span
                  className={`mt-1 block text-xl font-semibold transition-colors duration-300 ${
                    isActive ? "text-slate-900" : "text-slate-500 group-hover:text-slate-800"
                  }`}
                >
                  {item.title}
                </span>
              </span>

              <ArrowRight
                aria-hidden="true"
                className={`h-5 w-5 transition-all duration-300 ${
                  isActive
                    ? "translate-x-0 text-cyan-700 opacity-100"
                    : "-translate-x-2 text-slate-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Panel de lectura */}
      <div className="relative min-h-22rem overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            id={`${active.id}-panel`}
            role="tabpanel"
            aria-labelledby={`${active.id}-tab`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-8 select-none text-[11rem] font-semibold leading-none text-slate-100"
            >
              {String(activeIndex + 1).padStart(2, "0")}
            </span>

            <motion.div className="relative" variants={panelList} initial="hidden" animate="show">
              <motion.p
                variants={panelItem}
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700 [&>svg]:h-4 [&>svg]:w-4"
              >
                {active.icon} {active.label}
              </motion.p>

              <motion.h3
                variants={panelItem}
                className="mt-4 max-w-md text-3xl font-semibold leading-tight text-slate-900 md:text-4xl"
              >
                {active.heading ?? active.title}
              </motion.h3>

              <motion.span
                aria-hidden="true"
                className="mt-6 block h-px w-16 origin-left bg-cyan-700"
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.6, ease } } }}
              />

              <motion.p variants={panelItem} className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
                {active.text}
              </motion.p>

              {active.points && (
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {active.points.map((point) => (
                    <motion.li
                      key={point}
                      variants={panelItem}
                      className="flex items-center gap-3 border-t border-slate-200 pt-3 text-sm font-medium text-slate-700"
                    >
                      <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-700" />
                      {point}
                    </motion.li>
                  ))}
                </ul>
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
