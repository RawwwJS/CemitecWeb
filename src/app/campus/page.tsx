import { logoutAction } from "@/app/actions/auth";

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900">
      <section className="mx-auto w-full max-w-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
          Campus
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Sesión iniciada</h1>
        <p className="mt-2 text-slate-600">
          Estas dentroo del aula virtual
        </p>

        <form action={logoutAction} className="mt-8">
          <button
            className="border border-slate-300 px-4 py-2.5 font-medium transition-colors hover:bg-slate-100"
            type="submit"
          >
            Cerrar sesión
          </button>
        </form>
      </section>
    </main>
  );
}