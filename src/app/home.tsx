"use client";

import { useEffect, useState } from "react";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  ChevronDown,
  GraduationCap,
  LaptopMinimalCheck,
  Menu,
  MessageCircle,
  Phone,
  QrCode,
  X,
} from "lucide-react";
import TablaProposito, { type PropositoItem } from "@/components/tabla-proposito";
import TarjetaCurso, { type CourseMode, type CourseTone } from "@/components/tarjeta-curso";
import DetallesCurso, { type DetalleCurso } from "@/components/detalles-curso";
import { FaFacebookF, FaTiktok } from "react-icons/fa6";
// Nueva librería de animaciones: `npm i motion`
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  type Variants,
} from "motion/react";
import banner from "../../assets/banner.png";
import certificate from "../../assets/certificado.jpg";
import basicElectricity from "../../assets/cursos/Electricidad Básica.jpeg";
import residentialElectricity from "../../assets/cursos/Instalaciones Eléctricas Residenciales.jpeg";
import controlmotores from "../../assets/cursos/Control de motores eléctricos.jpeg";

const whatsappUrl = "https://l.facebook.com/l.php?u=https%3A%2F%2Fapi.whatsapp.com%2Fsend%3Fphone%3D51970335852%26token%3DeyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjEyNSJ9.eyJleHAiOjE3OTc2NzI0MTgsInBob25lIjoiNTE5NzAzMzU4NTIiLCJ0ZXh0IjoiRW5sYWNlOlxuaHR0cHM6XC9cL2ZiLm1lXC9pV2FIbHB2R2tcblxuSGUgdmlzdG8gZXN0byBlbiBGYWNlYm9vay4uLiIsImNvbnRleHQiOiJBZmhIUzlHREFpTHRWNEp2WVhDalJMek5BYkRUdkZ1M0V0eER4ZE9WNURSWl9rVW9FNTVWQWxKWm9ST3MxZWVpWldhMGNxZmFEY2k4V2oycWhuVFBQcFlBVFYtcXRaUzBIWjFmRDRYaGo1ZHhNRVhXay1sZlZvamQ1RXpMNXl1dDhWZllHU2EzUGoxbVc4THVVTVYyVFh1UGNnIiwic291cmNlIjoiIiwiYXBwIjoiZmFjZWJvb2sifQ.l5yGdWNRHw3wUq867QHVCfzHLbj6lwPe450soLzbXNIbtxGo8f9h_xxSGhUaaxT2Vw863RF19Kh8ewIInkDmEg%26fbclid%3DIwZXh0bgNhZW0CMTAAcGRvZgVicmlkETF0aHRRSVMwU0kxU2pObUFoc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABH0GJefObloqNEZGN7_Ntb9pGj34vUvtgkC8hH0s0e6xCJhyQNAnvBXHlQs0k_aem_suAziH_unwhRzJtLaUuArQ&h=AUAL9Cag7sZkoORqkhPZL8WP_HeD8EPqHhf-2BuHQ92dRV4zXfFneZFuiw7elD5Wl3yOn48uxpKr-nhanlkYdAG1G9-Tztc0UKwtHFq3BaEL1cFVclL3Te_AwoYN6w&__tn__=-UK-R&c[0]=AUAawSiioi84d6hY9LoDMLMCFkTLCNntUojXlxU5V8ff841PWWEgcIyPRketJdQf2sygIwkpTzlW9dmoCGYk-jPPih2t1S8xi72-3lFYjHNMhF7XdcRKvqQn5oDoThN_8WrhKyBtdgJGRxLMsLMEpoPJpL-1KHPtpMrsmg9f1k4zLxoCQ8kPR6AE6aBV-H13F1BLYKX5ltBX2GLaz4hgbRM80xeTWg";
const facebookUrl = "https://www.facebook.com/people/Cemitec-PER%C3%9A/61572931790550/?locale=es_LA";
const tiktokUrl = "https://www.tiktok.com/@cemitecperu?is_from_webapp=1&sender_device=pc";
const phoneNumber = "+51 970 335 852";

/* ------------------------------------------------------------------ */
/*  Sistema de movimiento: sobrio, corto y sin efectos decorativos.    */
/*  Único acento: cyan-700 (el mismo del menú). Cámbialo en `brand`.   */
/* ------------------------------------------------------------------ */
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];
const brand = "var(--color-cyan-700, #0e7490)";

const viewport = { once: true, amount: 0.25 } as const;

const contactHover = {
  x: 6,
  transition: { type: "spring", stiffness: 320, damping: 26 },
} as const;

const stagger = (gap = 0.08, delay = 0.05): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease } },
};

const slideIn: Variants = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
};

const wordReveal: Variants = {
  hidden: { y: "105%" },
  show: { y: "0%", transition: { duration: 0.8, ease } },
};

const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 1.6, ease: "easeInOut" } },
};

/** Revela un texto palabra por palabra con máscara. */
function SplitWords({ text }: { text: string }) {
  return (
    <>
      {text.trim().split(/\s+/).map((word, i) => (
        <span key={`${word}-${i}`} className="mr-[0.25em] inline-block overflow-hidden align-bottom pb-[0.12em]">
          <motion.span className="inline-block" variants={wordReveal}>
            {word}
          </motion.span>
        </span>
      ))}
    </>
  );
}

/** Barra fina de progreso de lectura. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-60 h-2px origin-left"
      style={{ scaleX, background: brand }}
    />
  );
}

/** Cuadrícula técnica muy tenue, sin colores ni luces. */
function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.07 }}
        transition={{ duration: 1.8, ease }}
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 75% 65% at 50% 45%, #000 25%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 50% 45%, #000 25%, transparent 78%)",
        }}
      />
    </div>
  );
}

type CourseContentItem = Omit<DetalleCurso, "mode"> & { tone: CourseTone };

const courseContent: Record<CourseMode, CourseContentItem[]> = {
  presencial: [
    { number: "01", tone: "blue", title: "Electricidad Básica", description: "Introducción a los principios de la electricidad y sus aplicaciones.", image: basicElectricity.src, duration: "4 clases", 
      topics: ["Magnestismo y electrostática",
    "Taller eléctrico, seguridad y empalmes",
    "Circuito serie, paralelo y mixto",
    "Parámetros fundamentales de la electricidad",
    "Leyes fundamentales de la electricidad",
    "Uso del multímetro y pinza amperimétrica",
    "Análisis de circuitos en corriente AC y DC",
    "Análisis de sobrecarga, corto circuito y fuga de corriente"
  ], 
    includes: ["Materiales",
    "Herramientas",
    "Repositorio de material de estudio",
    "Certificado"
  ] },
    { number: "02", tone: "teal", title: "Instalaciones Eléctricas Residenciales", description: "Aprendizaje sobre instalaciones eléctricas en viviendas siguiendo las normas de seguridad.", image: residentialElectricity.src, duration: "5 clases", 
      topics: ["Tablero, medidor eléctrico y puesta a tierra",
    "Cálculo de conductor, termomagnética y diferencial",
    "Instalación de circuitos de luminarias y tomacorrientes",
    "Instalación de timbre y sensor de movimiento",
    "Instalación de intercomunicador y chapa eléctrica",
    "Instalación y configuración de temporizador horario digital",
    "Interpretación de planos eléctricos residenciales"
  ], 
    includes: ["Materiales",
    "Herramientas",
    "Repositorio de material de estudio",
    "Certificado",
    "Planos eléctricos residenciales"
  ] },
    { number: "03", tone: "sand", title: "Control de motores eléctricos", description: "Aprendizaje sobre el control de motores eléctricos en entornos industriales.", image: controlmotores.src, duration: "5 clases", 
      topics: ["Arranque y control condicional",
    "Arranque y control con frenado por CC",
    "Control de bombas alternadas",
    "Arranque secuencial FIFO",
    "Arranque secuencial LIFO",
    "Dominio de software CADESimu"
  ], 
  includes: ["Materiales",
    "Herramientas",
    "Aula virtual",
    "Certificado",
    "Instalacion del programa CADESIMU",
    "Esquemas editables",
    "Videos de reforzamiento"
  ] },
    { number: "04", tone: "blue", title: "Electricidad Industrial", description: "Aprendizaje sobre electricidad en entornos industriales cumpliendo con las normativas de seguridad.", duration: "5 clases", 
      topics: ["Elementos de mando y señalización",
    "Elementos de control y protección",
    "Aplicación de temporizador ON DELAY / OFF DELAY",
    "Motor eléctrico: tipos, funcionamiento y conexión",
    "Arranque directo de motor eléctrico monofásico",
    "Arranque directo de motor eléctrico trifásico",
    "Inversión de giro de motor eléctrico trifásico",
    "Arranque estrella - triángulo"
  ], 
  includes: ["Materiales",
    "Herramientas",
    "Repositorio de material de estudio",
    "Certificado",
    "Instalacion del programa CADESIMU",
    "Esquemas editables",
  ] },
    { number: "05", tone: "teal", title: "Electrónica Básica", description: "Introducción a los principios de la electrónica.", duration: "5 clases", 
      topics: ["Resistencias, condensadores, LDR y bobinas",
    "Circuitos con diodos, transistores e integrados",
    "Señal digital, analógica y sensores",
    "Manejo de herramientas, soldadura y software",
    "Uso del osciloscopio y protoboard",
    "Desarrollo de circuitos de sistemas electrónicos"
  ], 
  includes: ["Materiales",
    "Herramientas",
    "Aula virtual",
    "Certificado",
    "Software Proteus"
  ] },
  ],
  virtual: [
    { number: "01", tone: "teal", title: "Nombre del curso", description: "Añade una descripción breve de los contenidos y objetivos del curso.", duration: "Por definir", topics: ["Temario por completar"], includes: ["Materiales por confirmar"] },
    { number: "02", tone: "blue", title: "Nombre del curso", description: "Añade una descripción breve de los contenidos y objetivos del curso.", duration: "Por definir", topics: ["Temario por completar"], includes: ["Materiales por confirmar"] },
    { number: "03", tone: "sand", title: "Nombre del curso", description: "Añade una descripción breve de los contenidos y objetivos del curso.", duration: "Por definir", topics: ["Temario por completar"], includes: ["Materiales por confirmar"] },
  ],
};

const propositoItems: PropositoItem[] = [
  {
    id: "mission-details",
    label: "Propósito",
    title: "Misión",
    icon: <BookOpen aria-hidden="true" />,
    text: "Capacitar a estudiantes y público general en electricidad y electrónica a través de talleres presenciales con módulos prácticos que acercan el aula a situaciones reales de trabajo, fomentando seguridad, criterio técnico y dominio de herramientas.",
  },
  {
    id: "vision-details",
    label: "Proyección",
    title: "Visión",
    icon: <ArrowDownRight aria-hidden="true" />,
    text: "Consolidarnos como un centro referente de capacitación técnica en el Perú, reconocido por formar parte del camino de profesionales listos para resolver fallas reales en campo, industria y automatización con estándares actuales.",
  },
  {
    id: "practice-details",
    label: "Metodología",
    title: "Aprendizaje",
    heading: "De la idea a la práctica.",
    icon: <GraduationCap aria-hidden="true" />,
    text: "Un recorrido pensado para pasar de la teoría a la operación segura.",
    points: ["Módulos de práctica", "Repositorios de estudio", "Simulación", "Práctica guiada"],
  },
];

export default function Home() {
  const [courseMode, setCourseMode] = useState<CourseMode>("presencial");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [navHovered, setNavHovered] = useState(false);
  const [phoneCopyStatus, setPhoneCopyStatus] = useState("");
  const [certificateZoomOpen, setCertificateZoomOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<DetalleCurso | null>(null);
  const [courseGridRef] = useAutoAnimate<HTMLDivElement>({
    duration: 360,
    easing: "ease-in-out",
    stagger: 35,
  });

  const selectCourseMode = (mode: CourseMode) => {
    setCourseMode(mode);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    let idleTimeout: number | undefined;

    const scheduleHide = () => {
      window.clearTimeout(idleTimeout);
      if (window.scrollY <= 80 || mobileMenuOpen || navHovered) return;

      idleTimeout = window.setTimeout(() => setNavHidden(true), 1400);
    };

    const handleScroll = () => {
      setNavHidden(false);
      scheduleHide();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    scheduleHide();

    return () => {
      window.clearTimeout(idleTimeout);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mobileMenuOpen, navHovered]);

  useEffect(() => {
    if (!phoneCopyStatus) return;

    const timeout = window.setTimeout(() => setPhoneCopyStatus(""), 1800);
    return () => window.clearTimeout(timeout);
  }, [phoneCopyStatus]);

  useEffect(() => {
    if (!certificateZoomOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCertificateZoomOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [certificateZoomOpen]);

  const copyPhoneNumber = async () => {
    try {
      await navigator.clipboard.writeText(phoneNumber);
      setPhoneCopyStatus("Número copiado");
    } catch {
      setPhoneCopyStatus("No se pudo copiar");
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="site-shell">
      <ScrollProgress />
      <div className="contact-strip">
        <div className="site-container contact-strip-inner">
          <div className="contact-strip-links">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp">
              <MessageCircle aria-hidden="true" /> <span>WhatsApp · +51 970 335 852</span>
            </a>
            <a href={tiktokUrl} target="_blank" rel="noopener noreferrer" aria-label="Visitar TikTok de Cemitec Perú">
              <FaTiktok aria-hidden="true" /> <span>TikTok · @cemitecperu</span>
            </a>
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Visitar Facebook de Cemitec Perú">
              <FaFacebookF aria-hidden="true" /> <span>Facebook · CEMITEC PERÚ</span>
            </a>
          </div>
        </div>
      </div>

      <header
        className={`site-header${navHidden ? " is-idle-hidden" : ""}`}
        onPointerEnter={() => {
          setNavHovered(true);
          setNavHidden(false);
        }}
        onPointerLeave={() => setNavHovered(false)}
        onFocusCapture={() => {
          setNavHovered(true);
          setNavHidden(false);
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setNavHovered(false);
          }
        }}
      >
        <div className="site-container header-inner">
          <a className="brand w-60 py-1" href="#inicio" aria-label="Cemitec Perú, ir al inicio">
            <img alt="Cemitec Perú" className="brand-logo" src={banner.src} />
          </a>

          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>

          <nav
            className={`main-navigation${mobileMenuOpen ? " is-open" : ""}`}
            aria-label="Navegación principal"
          >
            <a className="nav-link is-current" href="#inicio" onClick={() => setMobileMenuOpen(false)}>
              Inicio
            </a>
            <details className="courses-dropdown">
              <summary className="nav-link courses-summary">
                Cursos <ChevronDown aria-hidden="true" />
              </summary>
              <div className="courses-dropdown-panel">
                <p>Explora las modalidades</p><span className="nav-link-text hover:bg-cyan-700 hover:text-gray-100">
                <a href="#cursos" onClick={() => selectCourseMode("presencial")}>
                  <span><BookOpen aria-hidden="true" /> Cursos presenciales</span>
                  <ArrowRight aria-hidden="true" />
                </a></span><span className="nav-link-text hover:bg-cyan-700 hover:text-gray-100">
                <a href="#cursos" onClick={() => selectCourseMode("virtual")}>
                  <span><LaptopMinimalCheck aria-hidden="true" /> Cursos virtuales</span>
                  <ArrowRight aria-hidden="true" />
                </a></span>
              </div>
            </details>
            <a className="nav-link" href="#certificados" onClick={() => setMobileMenuOpen(false)}>
              Certificados
            </a>
            <a className="nav-link nav-link-campus" href="/login" onClick={() => setMobileMenuOpen(false)}>
              Aula virtual
            </a>
            <a className="nav-link" href="#contacto" onClick={() => setMobileMenuOpen(false)}>
              Contacto
            </a>
            <a className="nav-contact" href="#contacto" onClick={() => setMobileMenuOpen(false)}>
              Solicitar información <ArrowRight aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main>
        
        <section className="about-section section-space" id="nosotros" aria-labelledby="about-title">
          <div className="site-container">
            <div className="section-heading about-heading">
              <motion.div initial="hidden" whileInView="show" viewport={viewport} variants={stagger(0.14, 0)}>
                <motion.p className="eyebrow" variants={slideIn}><span /> Quiénes somos</motion.p>
                <motion.h2 id="about-title" variants={fadeUp}>Una idea clara.<br /><em>Un propósito técnico.</em></motion.h2>
              </motion.div>
            </div>

            <TablaProposito items={propositoItems} />
          </div>
        </section>

        <section className="courses-section section-space" id="cursos" aria-labelledby="courses-title">
          <div className="site-container">
            <motion.div
              className="section-heading courses-heading"
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              variants={stagger(0.14, 0)}
            >
              <div>
                <motion.p className="eyebrow eyebrow-light" variants={slideIn}><span /> Cursos aperturados</motion.p>
                <motion.h2 id="courses-title" variants={fadeUp}>Potencia <em>tu talento</em></motion.h2>
              </div>
              <motion.p className="section-intro text-right" variants={fadeUp}>
                Echa un vistazo a los cursos que ofrecemos y descubre cómo pueden ayudarte a avanzar en tu aprendizaje técnico.
              </motion.p>
            </motion.div>

            <div className="course-controls">
              <div className="course-tabs" role="tablist" aria-label="Modalidad de los cursos">
                {(
                  [
                    { mode: "presencial", label: "Presenciales", Icon: BookOpen },
                    { mode: "virtual", label: "Virtuales", Icon: LaptopMinimalCheck },
                  ] as const
                ).map(({ mode, label, Icon }) => (
                  <motion.button
                    key={mode}
                    type="button"
                    role="tab"
                    id={`tab-${mode}`}
                    className="relative"
                    aria-selected={courseMode === mode}
                    aria-controls="course-panel"
                    onClick={() => setCourseMode(mode)}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Icon aria-hidden="true" /> {label}
                    {courseMode === mode && (
                      <motion.span
                        layoutId="course-tab-indicator"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-3 -bottom-1 h-2px"
                        style={{ background: brand }}
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>
              <motion.span
                className="course-control-note"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewport}
                transition={{ duration: 0.7, ease, delay: 0.2 }}
              >
                Selecciona una modalidad para explorar
              </motion.span>
            </div>

            <div
              ref={courseGridRef}
              id="course-panel"
              className="course-grid"
              role="tabpanel"
              aria-labelledby={courseMode === "presencial" ? "tab-presencial" : "tab-virtual"}
            >
              {courseContent[courseMode].map((course, index) => (
                <TarjetaCurso
                  key={`${courseMode}-${course.number}`}
                  description={course.description}
                  details={{ ...course, mode: courseMode }}
                  image={course.image}
                  mode={courseMode}
                  number={course.number}
                  onOpenDetails={setSelectedCourse}
                  position={index + 1}
                  title={course.title}
                  tone={course.tone}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="certificate-section section-space" id="certificados" aria-labelledby="certificate-title">
          <div className="site-container certificate-layout">
            <motion.div className="certificate-copy" initial="hidden" whileInView="show" viewport={viewport} variants={stagger(0.13, 0)}>
              <motion.p className="eyebrow" variants={slideIn}><span /> Certificado</motion.p>
              <motion.h2 id="certificate-title" variants={fadeUp}>Un certificado que respalda <em>tu aprendizaje</em></motion.h2>
              <motion.ul className="certificate-features" aria-label="Características del certificado" variants={stagger(0.15, 0.1)}>
                <motion.li variants={slideIn} whileHover={{ x: 8 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>
                  <span className="certificate-feature-icon"><BadgeCheck aria-hidden="true" /></span>
                  <span className="certificate-feature-copy font-semibold">
                    <strong>Firma profesional</strong>
                    de ingeniero electricista colegiado
                  </span>
                </motion.li>
                <motion.li variants={slideIn} whileHover={{ x: 8 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>
                  <span className="certificate-feature-icon"><GraduationCap aria-hidden="true" /></span>
                  <span className="certificate-feature-copy font-semibold">
                    <strong>Respaldo institucional</strong>
                    del Colegio de Ingenieros del Perú
                  </span>
                </motion.li>
                <motion.li variants={slideIn} whileHover={{ x: 8 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>
                  <span className="certificate-feature-icon"><QrCode aria-hidden="true" /></span>
                  <span className="certificate-feature-copy font-semibold">
                    <strong>Verificación digital</strong>
                    mediante código QR para comprobar su autenticidad
                  </span>
                </motion.li>
              </motion.ul>
              <motion.a
                className="button button-primary"
                href="#contacto"
                variants={fadeUp}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Consultar certificado <ArrowRight aria-hidden="true" />
              </motion.a>
            </motion.div>
            <motion.div
              className="certificate-visual"
              initial={{ opacity: 0, x: 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1, ease }}
            >
              <motion.button
                type="button"
                className="certificate-sheet size-a4 certificate-zoom-trigger"
                onClick={() => setCertificateZoomOpen(true)}
                aria-label="Ampliar imagen del certificado"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
              >
                <img src={certificate.src} alt="Certificado de capacitación técnica" />
              </motion.button>
            </motion.div>
          </div>
        </section>

        <section className="contact-section" id="contacto" aria-labelledby="contact-title">
          <div className="site-container contact-layout">
            <motion.div initial="hidden" whileInView="show" viewport={viewport} variants={stagger(0.14, 0)}>
              <motion.p className="eyebrow eyebrow-light" variants={slideIn}><span /> Contáctanos</motion.p>
              <motion.h2 id="contact-title" variants={fadeUp}>Tu siguiente paso<br /><em>empieza aquí.</em></motion.h2>
              <motion.p className="contact-intro" variants={fadeUp}>Estamos aquí para apoyarte, no dudes en ponerte en contacto con nosotros.</motion.p>
            </motion.div>
            <motion.div className="contact-methods" initial="hidden" whileInView="show" viewport={viewport} variants={stagger(0.12, 0.1)}>
              <motion.a variants={fadeUp} whileHover={contactHover} whileTap={{ scale: 0.97 }} href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="contact-method">
                <span className="contact-method-icon"><MessageCircle aria-hidden="true" /></span>
                <span><small>WHATSAPP</small><strong>Mandar un mensaje</strong></span>
              </motion.a>

              <motion.button
                variants={fadeUp}
                whileHover={contactHover}
                whileTap={{ scale: 0.97 }}
                type="button"
                className="contact-method contact-method-button"
                onClick={copyPhoneNumber}
                aria-label="Copiar número de teléfono"
              >
                <span className="contact-method-icon"><Phone aria-hidden="true" /></span>
                <span>
                  <small>TELÉFONO</small>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.strong
                      key={phoneCopyStatus || "phone"}
                      style={{ display: "block" }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.18 }}
                    >
                      {phoneCopyStatus || phoneNumber}
                    </motion.strong>
                  </AnimatePresence>
                </span>
              </motion.button>

              <motion.a variants={fadeUp} whileHover={contactHover} whileTap={{ scale: 0.97 }} href={tiktokUrl} target="_blank" rel="noopener noreferrer" className="contact-method">
                <span className="contact-method-icon"><FaTiktok aria-hidden="true" /></span>
                <span><small>TIKTOK</small><strong>@cemitecperu</strong></span>
              </motion.a>

              <motion.a variants={fadeUp} whileHover={contactHover} whileTap={{ scale: 0.97 }} href={facebookUrl} target="_blank" rel="noopener noreferrer" className="contact-method">
                <span className="contact-method-icon"><FaFacebookF aria-hidden="true" /></span>
                <span><small>FACEBOOK</small><strong>CEMITEC PERÚ</strong></span>
              </motion.a>

            </motion.div>
          </div>
        </section>
      </main>

      <AnimatePresence>
        {certificateZoomOpen && (
          <motion.div
            className="certificate-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Certificado ampliado"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setCertificateZoomOpen(false);
            }}
          >
            <motion.button
              type="button"
              className="certificate-lightbox-close"
              onClick={() => setCertificateZoomOpen(false)}
              aria-label="Cerrar certificado ampliado"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, delay: 0.1 }}
            >
              <X aria-hidden="true" />
            </motion.button>
            <motion.img
              className="certificate-lightbox-image"
              src={certificate.src}
              alt="Certificado de capacitación técnica ampliado"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: 0.4, ease }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <DetallesCurso
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />

      <footer className="site-footer">
        <div className="site-container footer-main">
          <a className="brand brand-footer w-35" href="#inicio" aria-label="Cemitec Perú, ir al inicio">
            <img alt="Cemitec Perú" className="brand-logo" src={banner.src} />
          </a>
          <div className="footer-links">
            <a href="#nosotros">Nosotros</a>
            <a href="#cursos">Cursos</a>
            <a href="#certificados">Certificados</a>
            <a href="#contacto">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}