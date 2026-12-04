import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "bfis_admin";

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD?.trim() || "bharat2026";
}

function token() {
  return createHmac("sha256", `bfis::${getAdminPassword()}`)
    .update("owner-session-v1")
    .digest("hex");
}

export function isValidToken(value?: string | null) {
  if (!value) return false;
  const expected = token();
  const a = Buffer.from(value);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function isAdmin() {
  const store = await cookies();
  return isValidToken(store.get(ADMIN_COOKIE)?.value);
}

export const sessionToken = token;
