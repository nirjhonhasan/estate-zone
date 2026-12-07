import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { createBooking, getUserBookings } from "@/lib/bookings";

// Who is calling? (null when not signed in)
async function getUser() {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user ?? null;
}

// POST /api/bookings  -> send a visit / buy / rent request (signed-in users only)
// Body: { propertyId, type, phone, date, time, message }
export async function POST(request) {
  const user = await getUser();
  if (!user) {
    return Response.json({ error: "Please sign in first." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const result = await createBooking(user, body);
  if (!result.ok) {
    return Response.json({ error: result.error }, { status: result.status });
  }
  return Response.json(result.booking, { status: 201 });
}

// GET /api/bookings  -> the signed-in user's own requests
export async function GET() {
  const user = await getUser();
  if (!user) {
    return Response.json({ error: "Please sign in first." }, { status: 401 });
  }
  return Response.json(await getUserBookings(user.id));
}
