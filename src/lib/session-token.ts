import "server-only";

import { createHash, randomUUID } from "node:crypto";

/** Token en claro: solo vive en la cookie del navegador. */
export function generateSessionToken(): string {
  return randomUUID();
}

/**
 * SHA-256 en hexadecimal. Es lo único que se guarda en
 * `User.sesion_activa_token`, así una filtración de la BD no permite
 * suplantar sesiones. SHA-256 (sin sal ni coste) es suficiente porque el
 * token es aleatorio de alta entropía, no una contraseña elegida por una persona.
 */
export function hashSessionToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}
