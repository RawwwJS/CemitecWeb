import { randomBytes } from "node:crypto";

import { getVerifiedSession, hashPassword, isAdminEmail } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const session = await getVerifiedSession();
  if (!session) {
    return Response.json({ error: "Inicia sesión para continuar." }, { status: 401 });
  }
  if (!isAdminEmail(session.correo)) {
    return Response.json({ error: "No tienes permisos para esta acción." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "El cuerpo debe ser JSON válido." }, { status: 400 });
  }

  const correoRaw =
    typeof body === "object" && body !== null
      ? (body as Record<string, unknown>).correo
      : undefined;
  if (typeof correoRaw !== "string") {
    return Response.json({ error: "Introduce un correo válido." }, { status: 400 });
  }

  const correo = correoRaw.trim().toLowerCase();
  if (correo.length > 254 || !EMAIL_REGEX.test(correo)) {
    return Response.json({ error: "Introduce un correo válido." }, { status: 400 });
  }

  const contrasena = randomBytes(24).toString("base64url");
  const passwordHash = await hashPassword(contrasena);
  const { data: user, error } = await supabaseAdmin
    .from("User")
    .insert({
      correo,
      contrasena: passwordHash,
      debe_cambiar_contrasena: true,
    })
    .select("id, correo")
    .single();

  if (error) {
    if (error.code === "23505") {
      return Response.json(
        { error: "Ya existe una cuenta con ese correo." },
        { status: 409 },
      );
    }
    console.error("POST /api/admin/users:", error.message);
    return Response.json(
      { error: "No se pudo crear la cuenta. Inténtalo de nuevo." },
      { status: 500 },
    );
  }

  return Response.json(
    { user, temporaryPassword: contrasena },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}