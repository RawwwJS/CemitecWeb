"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import banner from "../../../assets/banner.jpeg";

type LoginResponse = {
  error?: string;
  redirectTo?: string;
};

export default function Page() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10 text-slate-900">
      <section>
        <img alt="banner" className="mx-auto mb-8 block h-40 w-105 rounded-xl shadow-[0_0_14px_rgba(15,23,42,0.28)] shadow-cyan-950" src={banner.src} />
        <p className="font-sans text-sm font-semibold uppercase tracking-wide text-cyan-700">
          Aula Virtual
        </p>
        <h1 className="font-extrabold text-3xl ">Iniciar sesión</h1>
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
            className="rounded-lg w-full py-1.5 block cursor-pointer bg-cyan-600 font-medium text-white transition-colors hover:bg-cyan-800 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Ingresando..." : "Ingresar al aula ➔" }
          </button>
        </form>

        <p className="text-center mt-6 text-cyan-700 text-xs text-secondary-foreground">
          ¿Necesitas acceso al campus? Contacta con Cemitec Peru.
        </p>
      </section>
    </main>
  );
}