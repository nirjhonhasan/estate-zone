// BROWSER ONLY (Client Components, inside event handlers or effects).
// Asks our own site for a JWT (the login cookie proves who you are),
// keeps it in memory until it is about to expire, and calls estate-server with it.

import { apiRequest } from "./apiRequest";

let saved = null; // { token, expiresAt } kept in memory only (not localStorage, so other scripts can't read it later)

// Read "exp" (seconds) from the middle part of the JWT
function expiryOf(token) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return payload.exp * 1000;
  } catch {
    return 0;
  }
}

// The signed-in user's JWT, or null when nobody is signed in
export async function getClientToken() {
  // Reuse the saved token until 1 minute before it expires
  if (saved && saved.expiresAt - Date.now() > 60_000) return saved.token;

  const response = await fetch("/api/auth/token", {
    credentials: "same-origin",
    cache: "no-store",
  });
  if (!response.ok) {
    saved = null;
    return null;
  }
  const { token } = await response.json();
  saved = { token, expiresAt: expiryOf(token) };
  return token;
}

// Forget the token (call it after signing out)
export function clearClientToken() {
  saved = null;
}

// Call estate-server as the signed-in user.
// Example: await clientFetch(`/api/properties/${id}`, { method: "DELETE" })
export async function clientFetch(path, options = {}) {
  const token = await getClientToken();
  return apiRequest(path, { ...options, token });
}
