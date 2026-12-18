import { getVerifiedSession, hashPassword, isAdminEmail } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_BYTES = 72;

export async function POST(request: Request) {
  const session = await getVerifiedSession();
  if (!session) {
    return Response.json({ error: "Inicia sesión para continuar." }, { status: 401 });
  }
  if (!session.debe_cambiar_contrasena) {
    return Response.json(
      { error: "No hay un cambio inicial de contraseña pendiente." },
      { status: 409 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "El cuerpo debe ser JSON válido." }, { status: 400 });
  }

  const password =
    typeof body === "object" && body !== null
      ? (body as Record<string, unknown>).contrasena
      : undefined;
  if (typeof password !== "string") {
    return Response.json({ error: "Introduce una contraseña válida." }, { status: 400 });
  }

  const passwordBytes = new TextEncoder().encode(password).length;
  if (password.length < MIN_PASSWORD_LENGTH || passwordBytes > MAX_PASSWORD_BYTES) {
    return Response.json(
      {
        error: `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres y no superar ${MAX_PASSWORD_BYTES} bytes.`,
      },
      { status: 400 },
    );
  }

  const passwordHash = await hashPassword(password);
  const { error } = await supabaseAdmin
    .from("User")
    .update({ contrasena: passwordHash, debe_cambiar_contrasena: false })
    .eq("id", session.id);

  if (error) {
    console.error("POST /api/auth/change-password:", error.message);
    return Response.json(
      { error: "No se pudo actualizar la contraseña." },
      { status: 500 },
    );
  }

  return Response.json(
    {
      ok: true,
      redirectTo: isAdminEmail(session.correo) ? "/admin/accounts" : "/campus",
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}