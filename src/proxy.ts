import { NextResponse, type NextRequest } from "next/server";

import { SESSION_COOKIE_NAME } from "@/lib/session-cookie";

/**
 * Filtro rápido (sin tocar la base de datos): si no hay cookie, fuera.
 * La validación real contra `sesion_activa_token` y los permisos de admin
 * ocurren en sus layouts y Route Handlers del servidor.
 */
export function proxy(request: NextRequest) {
  if (!request.cookies.has(SESSION_COOKIE_NAME)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/campus/:path*", "/admin/:path*", "/change-password"],
};