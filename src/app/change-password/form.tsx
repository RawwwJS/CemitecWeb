"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type ChangePasswordResponse = { error?: string; redirectTo?: string };

export default function ChangePasswordForm() {
	const router = useRouter();
	const [error, setError] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setError("");

		const formData = new FormData(event.currentTarget);
		const password = String(formData.get("contrasena") ?? "");
		const confirmation = String(formData.get("confirmacion") ?? "");
		if (password !== confirmation) {
			setError("Las contraseñas no coinciden.");
			return;
		}

		setIsSubmitting(true);
		try {
			const response = await fetch("/api/auth/change-password", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ contrasena: password }),
			});
			const result = (await response.json()) as ChangePasswordResponse;
			if (!response.ok) {
				setError(result.error ?? "No se pudo actualizar la contraseña.");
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
			<section className="w-full max-w-md border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
				<p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
					Primer acceso
				</p>
				<h1 className="mt-3 text-3xl font-semibold">Crea tu contraseña</h1>
				<p className="mt-2 text-sm text-slate-600">
					Cambia la contraseña temporal antes de continuar al campus.
				</p>

				<form className="mt-8 space-y-5" onSubmit={handleSubmit}>
					<div className="space-y-2">
						<label className="block text-sm font-medium" htmlFor="contrasena">
							Nueva contraseña
						</label>
						<input
							autoComplete="new-password"
							className="w-full border border-slate-300 px-3 py-2.5 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
							id="contrasena"
							minLength={8}
							name="contrasena"
							required
							type="password"
						/>
					</div>

					<div className="space-y-2">
						<label className="block text-sm font-medium" htmlFor="confirmacion">
							Confirma la nueva contraseña
						</label>
						<input
							autoComplete="new-password"
							className="w-full border border-slate-300 px-3 py-2.5 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20"
							id="confirmacion"
							minLength={8}
							name="confirmacion"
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
						className="w-full bg-emerald-800 px-4 py-3 font-medium text-white transition-colors hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
						disabled={isSubmitting}
						type="submit"
					>
						{isSubmitting ? "Guardando..." : "Guardar contraseña"}
					</button>
				</form>
			</section>
		</main>
	);
}