import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getSimilarProperties } from "@/lib/properties";
import { fetchPropertyDetails } from "@/lib/propertyApi";
import { getSession } from "@/lib/session";
import { getUserBookings, today } from "@/lib/bookings";
import { needsPayment } from "@/lib/bookingOptions";
import DetailsHeader from "./DetailsHeader";
import Gallery from "./Gallery";
import KeyFacts from "./KeyFacts";
import SectionTitle from "./SectionTitle";
import Amenities from "./Amenities";
import InfoTable from "./InfoTable";
import LocationMap from "./LocationMap";
import BookingPanel from "./booking/BookingPanel";
import AgentCard from "./AgentCard";
import SimilarProperties from "./SimilarProperties";
import MobileBookingBar from "./MobileBookingBar";

// Loads one property (by the id in the URL) and shows everything about it
export default async function PropertyDetails({ params }) {
  const { id } = await params;
  await connection(); // fresh data on every visit

  // From estate-server, with the signed-in user's JWT (see lib/token/serverToken.js)
  const property = await fetchPropertyDetails(id);
  if (!property) notFound();

  const [session, similar] = await Promise.all([getSession(), getSimilarProperties(property)]);
  const user = session ? { name: session.user.name } : null;

  // The customer's approved request for this home that still needs paying (shows "Pay now")
  const myBookings = session ? await getUserBookings(session.user.id) : [];
  const due = myBookings.find((b) => b.property.id === property.id && needsPayment(b));
  const toPay = due ? { id: due.id, type: due.type, amount: due.amount } : null;

  return (
    <>
      <DetailsHeader property={property} />
      <Gallery images={property.images} title={property.title} />

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]">
        {/* Left: all the information */}
        <div className="min-w-0 space-y-14">
          <KeyFacts property={property} />

          {property.description && (
            <section>
              <SectionTitle label="Overview">About this property</SectionTitle>
              <p className="max-w-3xl leading-relaxed whitespace-pre-line text-white/65">
                {property.description}
              </p>
            </section>
          )}

          <Amenities items={property.amenities} />
          <InfoTable property={property} />
          <LocationMap area={property.area} city={property.city} />
        </div>

        {/* Right: booking (stays in view while scrolling) */}
        <aside>
          <div className="space-y-4 lg:sticky lg:top-24">
            <BookingPanel property={property} user={user} minDate={today()} toPay={toPay} />
            <AgentCard />
          </div>
        </aside>
      </div>

      <SimilarProperties items={similar} />
      <MobileBookingBar property={property} toPay={toPay} />
    </>
  );
}
