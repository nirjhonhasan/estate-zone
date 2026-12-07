import { connection } from "next/server";
import { getProperties, readFilters } from "@/lib/properties";

// GET /api/properties?category=villa&city=Dhaka&minPrice=...&page=2
// Same filters as the properties page. Returns one page of results.
export async function GET(request) {
  await connection();
  const filters = readFilters(Object.fromEntries(request.nextUrl.searchParams));
  const result = await getProperties(filters);
  return Response.json(result);
}
