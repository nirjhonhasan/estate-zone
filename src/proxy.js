import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

// Runs before the pages in `config.matcher` below (Next.js 16 "proxy", the old "middleware").
// It is the first gate only: every page and server action still checks the user again on the server.
//
//   /properties/:id     details page      -> signed in
//   /dashboard/...      dashboard, profile, bookings, payment -> signed in
//   ADMIN_PAGES         admin tools       -> admin role
//   /login, /register   already signed in -> sent on to where they were going

// Dashboard pages only admins may open
const ADMIN_PAGES = [
  "/dashboard/users",
  "/dashboard/properties",
  "/dashboard/transactions",
  "/dashboard/messages",
];
const AUTH_PAGES = ["/login", "/register"];

// "/dashboard/users/5" starts with "/dashboard/users"
const isUnder = (path, base) => path === base || path.startsWith(`${base}/`);

// Only paths on this site (never another website)
const safePath = (value) => (value?.startsWith("/") && !value.startsWith("//") ? value : null);

export async function proxy(request) {
  const { pathname, search } = request.nextUrl;
  const session = await auth.api.getSession({ headers: request.headers });
  const go = (path) => NextResponse.redirect(new URL(path, request.url));

  // Sign-in pages: nothing to do there when already signed in
  if (AUTH_PAGES.includes(pathname)) {
    if (!session) return NextResponse.next();
    return go(safePath(request.nextUrl.searchParams.get("redirect")) || "/dashboard");
  }

  // Everything else in the matcher needs a signed-in user.
  // The sign-in page sends them back here afterwards (?redirect=...).
  if (!session) {
    return go(`/login?redirect=${encodeURIComponent(pathname + search)}`);
  }

  // Admin tools: customers go back to their own dashboard
  if (ADMIN_PAGES.some((base) => isUnder(pathname, base)) && session.user.role !== "admin") {
    return go("/dashboard");
  }

  return NextResponse.next();
}

// Where the proxy runs. The property list (/properties), homepage, about and contact stay public.
export const config = {
  matcher: ["/dashboard/:path*", "/properties/:id", "/login", "/register"],
};
