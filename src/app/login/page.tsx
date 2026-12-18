"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { WordRotate } from "@/components/ui/word-rotate";

const loginHeadlines = [
  "Iniciar sesión",
  "Enciende tu potencial",
  "Domina la técnica",
  "Capacítate hoy. Destaca mañana",
  "Tu futuro técnico se construye hoy",
];

type LoginResponse = {
  error?: string;
  redirectTo?: string;
};

export default function Page() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const seekToStart = () => {
      video.currentTime = Math.min(1, video.duration);
    };
    const playFromStart = () => {
      if (video.currentTime < 0.95) return;
      void video.play().catch(() => {});
    };

    video.addEventListener("loadedmetadata", seekToStart);
    video.addEventListener("seeked", playFromStart);

    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
      seekToStart();
    }

    return () => {
      video.removeEventListener("loadedmetadata", seekToStart);
      video.removeEventListener("seeked", playFromStart);
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          correo: formData.get("correo"),
          contrasena: formData.get("contrasena"),
        }),
      });
      const result = (await response.json()) as LoginResponse;

      if (!response.ok) {
        setError(result.error ?? "No se pudo iniciar sesión.");
        return;
      }

      router.replace(result.redirectTo ?? "/campus");
      router.refresh();
    } catch {
      setError("No se pudo conectar. Inténtalo de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-10 text-white">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/assets/fondo.mp4"
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-slate-950/55" aria-hidden="true" />
      <section className="relative z-10 w-full max-w-md border-0 bg-transparent p-8 shadow-none backdrop-blur-0">
          <WordRotate
            className="login-headline text-center text-3xl font-bold leading-tight text-cyan-100 drop-shadow-lg shadow-black sm:text-4xl"
            duration={4700}
            words={loginHeadlines}
          />
        <form className="mt-3 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2 ">
            <label className="text-sm font-stretch-75%" htmlFor="correo">
              Correo electrónico
            </label>
            <input
              autoComplete="email"
              className="rounded-lg shadow-lg w-full border border-slate-300 px-3 py-2.5 outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-700/20"
              id="correo"
              name="correo"
              placeholder="nombre@correo.com"
              required
              type="email"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-stretch-75%" htmlFor="contrasena">
              Contraseña
            </label>
            <input
              autoComplete="current-password"
              className="rounded-lg shadow-lg w-full border border-slate-300 px-3 py-2.5 outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-700/20"
              id="contrasena"
              name="contrasena"
              placeholder="••••••••" 
              required
              type="password"
            />
          </div>

          {error && (
            <p className="text-sm text-red-700" role="alert">
              {error}
            </p>
          )}

          <button
            className="rounded-lg w-full py-1.5 block cursor-pointer bg-cyan-600 font-medium text-gray-100 hover:bg-cyan-800 hover:text-white"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Ingresando..." : "Ingresar al aula ➔" }
          </button>
        </form>

        <p className="text-center mt-6 text-cyan-100 text-xs">
          ¿Necesitas acceso al campus? Contacta con Cemitec Peru.
        </p>
      </section>
    </main>
  );
}