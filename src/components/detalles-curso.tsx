"use client";

import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { BookOpenCheck, Clock3, PackageCheck, ShoppingCart, X } from "lucide-react";

const subscribeToPortal = () => () => {};
const getPortalRoot = () => document.body;
const getServerPortalRoot = () => null;

export type DetalleCurso = {
  description: string;
  duration: string;
  image?: string;
  includes: string[];
  mode: "presencial" | "virtual";
  number: string;
  title: string;
  topics: string[];
};

type DetallesCursoProps = {
  course: DetalleCurso | null;
  onClose: () => void;
};

export default function DetallesCurso({ course, onClose }: DetallesCursoProps) {
  const portalRoot = useSyncExternalStore(
    subscribeToPortal,
    getPortalRoot,
    getServerPortalRoot,
  );

  useEffect(() => {
    if (!course) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [course, onClose]);

  const buyUrl = course
    ? `https://wa.me/51970335852?text=${encodeURIComponent(`Hola, quiero comprar el curso: ${course.title}`)}`
    : "#";

  if (!portalRoot) return null;

  return createPortal(
    <AnimatePresence>
      {course && (
        <motion.div
          key={course.title}
          className="course-dialog-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.section
            className="course-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-dialog-title"
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="course-dialog-visual">
              {course.image && (
                <Image
                  className="course-dialog-image"
                  src={course.image}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 100vw, 35vw"
                />
              )}
              <span className="course-dialog-number">CURSO {course.number}</span>
              <span className="course-dialog-mode">
                {course.mode === "presencial" ? "PRESENCIAL" : "VIRTUAL"}
              </span>
            </div>

            <div className="course-dialog-content">
              <header className="course-dialog-header">
                <div>
                  <span className="course-dialog-eyebrow">DETALLES DEL CURSO</span>
                  <h2 id="course-dialog-title">{course.title}</h2>
                </div>
                <button
                  className="course-dialog-close"
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar detalles del curso"
                >
                  <X aria-hidden="true" />
                </button>
              </header>

              <div className="course-dialog-duration">
                <Clock3 aria-hidden="true" />
                <span><strong>Duración</strong>{course.duration}</span>
              </div>

              <p className="course-dialog-description">{course.description}</p>

              <div className="course-dialog-sections">
                <section className="course-dialog-section">
                  <h3><BookOpenCheck aria-hidden="true" /> Contenido</h3>
                  <ul>
                    {course.topics.map((topic) => <li key={topic}>{topic}</li>)}
                  </ul>
                </section>
                <section className="course-dialog-section">
                  <h3><PackageCheck aria-hidden="true" /> Incluye</h3>
                  <ul>
                    {course.includes.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </section>
              </div>

              <footer className="course-dialog-footer">
                <span>Inscripciones y pagos coordinados por WhatsApp</span>
                <a href={buyUrl} target="_blank" rel="noopener noreferrer">
                  <ShoppingCart aria-hidden="true" /> Comprar curso
                </a>
              </footer>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>,
    portalRoot,
  );
}
