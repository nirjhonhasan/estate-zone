// Booking choices shared by the server and the browser

export const VISIT_TIMES = ["10:00 AM", "12:00 PM", "3:00 PM", "5:00 PM"];

// Request status, in order:
// pending -> approved -> paid      (visit, buy and rent: every approved request is paid online)
// pending -> rejected / cancelled
export const BOOKING_STATUSES = ["pending", "approved", "paid", "rejected", "cancelled"];

// Biggest amount Stripe can take in one payment: 99,999,999 poisha = ৳ 9,99,999.99
export const MAX_ONLINE_PAYMENT = 999999;

// Share of the price paid as booking money for homes on sale
export const BOOKING_MONEY_RATE = 0.1;

// Rent homes pay the first month, sale homes pay 10% booking money.
// A visit pays the same as its home (buy/rent requests already match their home).
function isRentHome(type, purpose) {
  return type === "rent" || (type === "visit" && purpose === "rent");
}

// What the customer pays online after approval (up to the Stripe limit above)
export function paymentAmount(type, price, purpose) {
  const amount = isRentHome(type, purpose) ? price : price * BOOKING_MONEY_RATE;
  return Math.min(Math.round(Number(amount) || 0), MAX_ONLINE_PAYMENT);
}

export function paymentLabel(type, purpose) {
  return isRentHome(type, purpose) ? "First month's rent" : "Booking money (10%)";
}

// Approved and not paid yet = the customer should see "Pay now"
export function needsPayment(booking) {
  return booking.status === "approved";
}
