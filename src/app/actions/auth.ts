"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { SESSION_COOKIE_NAME } from "@/lib/session-cookie";
import { hashSessionToken } from "@/lib/session-token";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (token) {
    const { error } = await supabaseAdmin
      .from("User")
      .update({ sesion_activa_token: null })
      .eq("sesion_activa_token", hashSessionToken(token));

    if (error) {
      console.error("logoutAction:", error.message);
    }
  }

  cookieStore.delete(SESSION_COOKIE_NAME);
  redirect("/login");
}
