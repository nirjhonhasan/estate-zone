// Booking choices shared by the server and the browser

export const VISIT_TIMES = ["10:00 AM", "12:00 PM", "3:00 PM", "5:00 PM"];

// Request status, in order:
// pending -> approved -> paid      (buy / rent)
// pending -> approved              (visit)
// pending -> rejected / cancelled
export const BOOKING_STATUSES = ["pending", "approved", "paid", "rejected", "cancelled"];

export const PAYMENT_METHODS = [
  { id: "bkash", label: "bKash", note: "Mobile wallet" },
  { id: "nagad", label: "Nagad", note: "Mobile wallet" },
  { id: "card", label: "Card", note: "Visa / Mastercard" },
  { id: "bank", label: "Bank transfer", note: "Any Bangladeshi bank" },
];

// What the customer pays after approval:
// rent = first month's rent, buy = 10% booking money
export function paymentAmount(type, price) {
  if (type === "rent") return Math.round(price);
  if (type === "buy") return Math.round(price * 0.1);
  return 0;
}

export function paymentLabel(type) {
  return type === "rent" ? "First month's rent" : "Booking money (10%)";
}
