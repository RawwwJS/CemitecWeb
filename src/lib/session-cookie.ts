// Constantes compartidas. Sin "server-only" a propósito: el proxy
// (runtime edge) también necesita importarlas.

export const SESSION_COOKIE_NAME = "device_session";

export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 días
