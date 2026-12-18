import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";

import { getVerifiedSession, isAdminEmail } from "@/lib/auth";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-slate-100 text-slate-600">
          Verificando acceso...
        </main>
      }
    >
      <VerifiedAdmin>{children}</VerifiedAdmin>
    </Suspense>
  );
}

async function VerifiedAdmin({ children }: { children: ReactNode }) {
  const session = await getVerifiedSession();
  if (!session) redirect("/login");
  if (session.debe_cambiar_contrasena) redirect("/change-password");
  if (!isAdminEmail(session.correo)) redirect("/campus");
  return children;
}