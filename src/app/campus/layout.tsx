import { Suspense } from "react";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { getVerifiedSession } from "@/lib/auth";

export default function CampusLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-slate-100 text-slate-600">
          Cargando campus...
        </main>
      }
    >
      <VerifiedCampus>{children}</VerifiedCampus>
    </Suspense>
  );
}

async function VerifiedCampus({ children }: { children: ReactNode }) {
  const session = await getVerifiedSession();

  if (!session) {
    redirect("/login");
  }
  if (session.debe_cambiar_contrasena) {
    redirect("/change-password");
  }

  return children;
}