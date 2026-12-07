// SERVER ONLY (Server Components, Server Actions, Route Handlers).
// Gets a JWT for the signed-in user straight from Better Auth (no browser involved)
// and calls estate-server with it.

import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { apiRequest } from "./apiRequest";

// The signed-in user's JWT, or null when nobody is signed in
export async function getServerToken() {
  try {
    const { token } = await auth.api.getToken({ headers: await headers() });
    return token ?? null;
  } catch {
    return null; // not signed in
  }
}

// Call estate-server as the signed-in user.
// Example: await serverFetch(`/api/properties/${id}`)
export async function serverFetch(path, options = {}) {
  const token = await getServerToken();
  return apiRequest(path, { ...options, token });
}
