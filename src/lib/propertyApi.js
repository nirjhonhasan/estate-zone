import { cache } from "react";
import { redirect } from "next/navigation";
import { serverFetch } from "@/lib/token/serverToken";
import { toDetails } from "@/lib/properties";

// SERVER ONLY. Full details of one property, loaded from estate-server with the user's JWT.
// Returns null when the property doesn't exist. Not signed in -> sign-in page.
// `cache` = the page and its tab title share one API call.
export const fetchPropertyDetails = cache(async (id) => {
  let doc;
  try {
    doc = await serverFetch(`/api/properties/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error.status === 400 || error.status === 404) return null;
    if (error.status === 401) redirect(`/login?redirect=/properties/${encodeURIComponent(id)}`);
    throw error; // server down etc. -> error page
  }
  return toDetails(doc);
});
