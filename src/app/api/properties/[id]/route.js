import { connection } from "next/server";
import { getPropertyById } from "@/lib/properties";

// GET /api/properties/:id  -> one property with all its details
export async function GET(request, { params }) {
  const { id } = await params;
  await connection();

  const property = await getPropertyById(id);
  if (!property) {
    return Response.json({ error: "Property not found" }, { status: 404 });
  }
  return Response.json(property);
}
