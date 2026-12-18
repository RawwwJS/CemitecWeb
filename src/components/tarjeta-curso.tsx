"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, LaptopMinimalCheck } from "lucide-react";
import Image from "next/image";
import type { DetalleCurso } from "@/components/detalles-curso";

export type CourseMode = "presencial" | "virtual";
export type CourseTone = "blue" | "teal" | "sand";

type TarjetaCursoProps = {
  description: string;
  details: DetalleCurso;
  image?: string;
  mode: CourseMode;
  number: string;
  position: number;
  title: string;
  tone: CourseTone;
  onOpenDetails: (details: DetalleCurso) => void;
};

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TarjetaCurso({
  description,
  details,
  image,
  mode,
  number,
  position,
  title,
  tone,
  onOpenDetails,
}: TarjetaCursoProps) {
  const isPresencial = mode === "presencial";
  const CourseIcon = isPresencial ? BookOpen : LaptopMinimalCheck;
  const [isArtActive, setIsArtActive] = useState(false);

  return (
    <motion.article
      className="course-card"
      // Entrada al hacer scroll, escalonada por posición
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: Math.min(position, 5) * 0.07, ease }}
      // Elevación sutil; los hijos reaccionan con la etiqueta "hover"
      whileHover="hover"
      variants={{ hover: { y: -4, transition: { duration: 0.35, ease } } }}
    >
      <motion.div
        className={`course-art course-art-${tone}${image ? " course-art-with-image" : ""}`}
        onPointerEnter={() => setIsArtActive(true)}
        onPointerLeave={() => setIsArtActive(false)}
        onFocusCapture={() => setIsArtActive(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsArtActive(false);
          }
        }}
      >
        {image && (
          <motion.div
            className="absolute inset-0 overflow-hidden"
            variants={{ hover: { scale: 1.05, transition: { duration: 0.8, ease } } }}
          >
            <Image
              className="course-art-image"
              src={image}
              alt=""
              fill
              sizes="(max-width: 680px) 100vw, (max-width: 900px) 50vw, 33vw"
            />
          </motion.div>
        )}
        {!image && <span className="course-art-grid" aria-hidden="true" />}
        <span className="course-art-index" aria-hidden="true">
          {number}
        </span>
        <motion.div
          className="course-art-icon"
          aria-hidden="true"
          style={{ pointerEvents: "none" }}
          animate={isArtActive ? { opacity: 0, scale: 0.82 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <CourseIcon />
        </motion.div>
        <motion.button
          className="course-art-cta"
          type="button"
          aria-label={`Ver más sobre el curso ${title}`}
          tabIndex={0}
          onClick={() => onOpenDetails(details)}
          animate={
            isArtActive
              ? { opacity: 1, x: "-50%", y: "-50%", pointerEvents: "auto" }
              : { opacity: 0, x: "-50%", y: "calc(-50% + 10px)", pointerEvents: "none" }
          }
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          Ver más sobre el curso <ArrowRight aria-hidden="true" />
        </motion.button>
        <span className="course-art-caption" aria-hidden="true">
          {isPresencial ? "TALLER" : "CURSO VIRTUAL"}
        </span>
      </motion.div>
      <div className="course-card-copy">
        <div className="course-card-meta">
          <span>{isPresencial ? "PRESENCIAL" : "VIRTUAL"}</span>
          <span>{String(position).padStart(2, "0")}</span>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        {/* Línea de acento que se extiende al pasar el cursor */}
        <motion.span
          aria-hidden="true"
          className="mt-5 block h-0.5 w-full origin-left bg-cyan-700"
          style={{ scaleX: 0.14 }}
          variants={{ hover: { scaleX: 1, transition: { duration: 0.5, ease } } }}
        />
      </div>
    </motion.article>
  );
}
