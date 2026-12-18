export type AuthCredentials = {
  correo: string;
  contrasena: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseAuthCredentials(value: unknown): AuthCredentials | null {
  if (typeof value !== "object" || value === null) return null;

  const payload = value as Record<string, unknown>;
  if (
    typeof payload.correo !== "string" ||
    typeof payload.contrasena !== "string"
  ) {
    return null;
  }

  const correo = payload.correo.trim().toLowerCase();
  if (!EMAIL_REGEX.test(correo) || !payload.contrasena) return null;

  return { correo, contrasena: payload.contrasena };
}