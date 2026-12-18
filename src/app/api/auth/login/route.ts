import { cookies } from "next/headers";

import { parseAuthCredentials } from "@/lib/auth-input";
import { isAdminEmail, verifyPassword } from "@/lib/auth";
import {
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
} from "@/lib/session-cookie";
import {
  generateSessionToken,
  hashSessionToken,
} from "@/lib/session-token";
import { supabaseAdmin } from "@/lib/supabase/admin";

const GENERIC_LOGIN_ERROR = "Correo o contraseña incorrectos";
const DUMMY_HASH =
  "$2b$12$Lm5YfXCivkFuHzDqqwzxpe66M9JhSsQsz3XXbrT3fGSpV95QBFhTq";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "El cuerpo debe ser JSON válido." }, { status: 400 });
  }

  const credentials = parseAuthCredentials(body);
  if (!credentials) {
    return Response.json(
      { error: "Envía un correo válido y una contraseña." },
      { status: 400 },
    );
  }

  const { data: user, error: lookupError } = await supabaseAdmin
    .from("User")
    .select("id, correo, contrasena, debe_cambiar_contrasena")
    .eq("correo", credentials.correo)
    .maybeSingle<{
      id: string | number;
      correo: string;
      contrasena: string;
      debe_cambiar_contrasena: boolean;
    }>();

  if (lookupError) {
    console.error("POST /api/auth/login (lookup):", lookupError.message);
    return Response.json(
      { error: "No se pudo iniciar sesión. Inténtalo de nuevo." },
      { status: 500 },
    );
  }

  const passwordOk = await verifyPassword(
    credentials.contrasena,
    user?.contrasena ?? DUMMY_HASH,
  );
  if (!user || !passwordOk) {
    return Response.json({ error: GENERIC_LOGIN_ERROR }, { status: 401 });
  }

  const token = generateSessionToken();
  const { error: updateError } = await supabaseAdmin
    .from("User")
    .update({ sesion_activa_token: hashSessionToken(token) })
    .eq("id", user.id);

  if (updateError) {
    console.error("POST /api/auth/login (session):", updateError.message);
    return Response.json(
      { error: "No se pudo iniciar sesión. Inténtalo de nuevo." },
      { status: 500 },
    );
  }

  (await cookies()).set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });

  return Response.json({
    user: { id: user.id, correo: user.correo },
    redirectTo: user.debe_cambiar_contrasena
      ? "/change-password"
      : isAdminEmail(user.correo)
        ? "/admin/accounts"
        : "/campus",
  });
}