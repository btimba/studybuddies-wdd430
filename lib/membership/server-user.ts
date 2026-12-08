import { cookies } from "next/headers";
import {
  SESSION_COOKIE,
  verifySessionToken,
} from "@/lib/session";

/**
 * Returns the authenticated user's ID from the verified session cookie.
 * Returns null when the user is not authenticated.
 */
export async function getServerUserId(): Promise<number | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  return verifySessionToken(token);
}
