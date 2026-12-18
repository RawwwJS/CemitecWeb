"use client";

import { useState, type FormEvent } from "react";
import { logoutAction } from "@/app/actions/auth";
import logo from "../../../../assets/logo.jpg";

type CreateUserResponse = {
  error?: string;
  user?: { correo: string };
  temporaryPassword?: string;
};

async function copyTextToClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();

  try {
    if (!document.execCommand("copy")) {
      throw new Error("El navegador no permitió copiar el texto.");
    }
  } finally {
    textArea.remove();
  }
}

export default function Page() {
  const [error, setError] = useState("");
  const [createdCredentials, setCreatedCredentials] =
    useState<CreateUserResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setError("");
    setCreatedCredentials(null);
    setCopied(false);
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo: formData.get("correo") }),
      });
      const result = (await response.json()) as CreateUserResponse;

      if (!response.ok) {
        setError(result.error ?? "No se pudo crear la cuenta.");
        return;
      }

      setCreatedCredentials(result);
      form.reset();
    } catch {
      setError("No se pudo conectar. Inténtalo de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function copyCredentials() {
    if (!createdCredentials?.user || !createdCredentials.temporaryPassword) return;

    try {
      await copyTextToClipboard(
        `Correo: ${createdCredentials.user.correo}\nContraseña: ${createdCredentials.temporaryPassword}`,
      );
      setError("");
      setCopied(true);
    } catch {
      setError("No se pudo copiar. Selecciona y copia el texto manualmente.");
    }
  }

  async function copyContrasena() {
    if (!createdCredentials?.user || !createdCredentials.temporaryPassword) return;

    try {
      await copyTextToClipboard(createdCredentials.temporaryPassword);
      setError("");
      setCopied(true);
    } catch {
      setError("No se pudo copiar. Selecciona y copia el texto manualmente.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900">
      <section className="mx-auto w-full max-w-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <div className="mb-6 flex items-center justify-between gap-4">
          <img alt="Logo" className="block w-19 rounded-full shadow-[0_0_14px_rgba(15,23,42,0.28)] shadow-cyan-950" src={logo.src} />
          <form action={logoutAction}>
            <button
              className="cursor-pointer rounded-lg border text-white bg-transparent border-red-800 px-4 py-2 font-medium transition-colors hover:bg-red-600"
              type="submit"
            >
              Cerrar sesión
            </button>
          </form>
        </div>
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">
          Administrador
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Crear Acceso</h1>
        <p className="mt-2 text-sm text-slate-600">
          La contraseña es temporal y se muestra una sola vez.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="block text-sm font-medium" htmlFor="correo">
              Correo de la persona
            </label>
            <input
              autoComplete="off"
              className="rounded-lg w-full border border-slate-300 px-3 py-2.5 outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-700/20"
              id="correo"
              maxLength={254}
              name="correo"
              required
              type="email"
            />
          </div>

          {error && (
            <p className="text-sm text-red-700" role="alert">
              {error}
            </p>
          )}

          <button
            className="mx-auto block rounded-xl bg-cyan-600 px-5 py-3 font-medium text-white transition-colors hover:bg-cyan-900 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Creando cuenta..." : "Crear cuenta"}
          </button>
        </form>

        {createdCredentials?.user && createdCredentials.temporaryPassword && (
          <section
            aria-live="polite"
            className="mt-8 border-l-4 border-cyan-600 bg-cyan-50 p-5"
          >
            <h2 className="font-bold">Cuenta creada</h2>
            <p className="mt-2 text-sm text-slate-700">
              Comparte estas credenciales con la persona ahora. No podrás volver a
              consultar esta contraseña.
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="font-semibold">Correo</dt>
                <dd className="break-all">{createdCredentials.user.correo}</dd>
              </div>
              <div>
                <dt className="font-semibold">Contraseña temporal</dt>
                <dd className="break-all font-mono">
                  {createdCredentials.temporaryPassword}
                </dd>
              </div>
            </dl>
            <button
              className="mt-4 border bg-cyan-200 border-black px-4 py-2 font-medium text-cyan-700 hover:bg-cyan-100 hover:text-cyan-900"
              onClick={copyCredentials}
              type="button"
            >
              {copied ? "Credenciales copiadas" : "Copiar credenciales"}
            </button>
            <button
              className="mt-4 border bg-red-200 border-black px-4 py-2 font-medium text-red-700 hover:bg-red-100 hover:text-red-900"
              onClick={copyContrasena}
              type="button"
            >
              {copied ? "Contrasena copiada" : "Copiar solo contrasena"}
            </button>
          </section>
        )}
      </section>
    </main>
  );
}