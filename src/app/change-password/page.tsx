import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";

import { getVerifiedSession, isAdminEmail } from "@/lib/auth";
import ChangePasswordForm from "./form";

export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-slate-100 text-slate-600">
          Verificando cuenta...
        </main>
      }
    >
      <VerifiedChangePassword />
    </Suspense>
  );
}

async function VerifiedChangePassword(): Promise<ReactNode> {
  const session = await getVerifiedSession();
  if (!session) redirect("/login");
  if (!session.debe_cambiar_contrasena) {
    redirect(isAdminEmail(session.correo) ? "/admin/accounts" : "/campus");
  }

  return <ChangePasswordForm />;
}