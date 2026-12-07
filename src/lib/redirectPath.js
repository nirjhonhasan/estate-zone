// Where to go after signing in: the "?redirect=/some/page" in the URL, or the homepage.
// Only paths on this site are allowed (no other websites).
export function getRedirectPath() {
  const value = new URLSearchParams(window.location.search).get("redirect") || "/";
  return value.startsWith("/") && !value.startsWith("//") ? value : "/";
}
