import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/lib/auth";

// Get the signed-in session (or null). `cache` means it runs once per request.
// `connection()` first: Better Auth reads the current time, which Next.js only allows
// at request time (otherwise prefetching dynamic routes like /dashboard/.../[id] errors).
export const getSession = cache(async () => {
  await connection();
  return auth.api.getSession({ headers: await headers() });
});

// Get the signed-in user. Not signed in? Go to the sign-in page.
export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session.user;
}

// Admin-only pages: not signed in -> /login, not an admin -> /dashboard.
// `connection()` = always load fresh data (dashboard pages are never cached).
export async function requireAdmin() {
  await connection();
  const user = await requireUser();
  if (user.role !== "admin") redirect("/dashboard");
  return user;
}

// For server actions: the signed-in admin, or null
export async function getAdmin() {
  const session = await getSession();
  return session?.user?.role === "admin" ? session.user : null;
}
