import "server-only";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { cache } from "react";

import { SESSION_COOKIE_NAME } from "@/lib/session-cookie";
import { hashSessionToken } from "@/lib/session-token";
import { supabaseAdmin } from "@/lib/supabase/admin";

const BCRYPT_COST = 12;

export type SessionUser = {
  id: string | number;
  correo: string;
  debe_cambiar_contrasena: boolean;
};

export function isAdminEmail(correo: string): boolean {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  return Boolean(adminEmail && correo.trim().toLowerCase() === adminEmail);
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, BCRYPT_COST);
}

export async function verifyPassword(
  plain: string,
  hash: string,
): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

/**
 * Devuelve el usuario dueño de la sesión actual, o `null` si:
 *  - no hay cookie `device_session`, o
 *  - el token no coincide con `sesion_activa_token` de ningún usuario
 *    (sesión inválida, cerrada o reemplazada por un login en otro dispositivo).
 *
 * Nunca selecciona `contrasena`. Memoizada por request con `cache`.
 */
export const getVerifiedSession = cache(
  async (): Promise<SessionUser | null> => {
    const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;

    const { data, error } = await supabaseAdmin
      .from("User")
      .select("id, correo, debe_cambiar_contrasena")
      .eq("sesion_activa_token", hashSessionToken(token))
      .maybeSingle<SessionUser>();

    if (error) {
      console.error("getVerifiedSession:", error.message);
      return null;
    }

    return data ?? null;
  },
);
