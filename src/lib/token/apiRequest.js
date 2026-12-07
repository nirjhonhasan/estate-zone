// Shared by serverToken.js and clientToken.js: one call to estate-server (Express API).
// Safe on the server and in the browser (no secrets here).

// estate-server address. NEXT_PUBLIC_ so the browser can read it too (it is not a secret).
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// Error with the HTTP status, e.g. 401 (not signed in), 403 (not admin), 404 (not found)
export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

// Calls the API. `token` (optional) is sent as "Authorization: Bearer <token>".
// `body` objects are sent as JSON. Returns the JSON answer, or throws an ApiError.
export async function apiRequest(path, { token, body, headers, ...options } = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      cache: "no-store", // always fresh data
      headers: {
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("Can't reach the server right now. Please try again in a moment.", 503);
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) throw new ApiError(data?.message || "Something went wrong.", response.status);
  return data;
}
