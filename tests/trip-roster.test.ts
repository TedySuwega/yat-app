import assert from "node:assert/strict";
import test from "node:test";
import { getPublicTripmates } from "../lib/trip-roster";
import { CreateBookingSchema } from "../lib/validations";

test("public trip roster exposes only first names and the selected vibe", () => {
  const result = getPublicTripmates([
    { fullName: "  Rani Putri  ", vibe: "Foodie" },
    { fullName: "Alex Cooper", vibe: null },
  ]);

  assert.deepEqual(result, [
    { firstName: "Rani", vibe: "Foodie" },
    { firstName: "Alex", vibe: null },
  ]);
  assert.equal(JSON.stringify(result).includes("Putri"), false);
});

test("public trip roster ignores empty names", () => {
  assert.deepEqual(getPublicTripmates([{ fullName: "   ", vibe: null }]), []);
});

test("roster sharing is optional and off by default", () => {
  const booking = {
    tripId: "jogja-nov-12",
    destinationId: "yogyakarta-culture",
    fullName: "Rani Putri",
    email: "rani@example.com",
    whatsapp: "+628123456789",
    seats: 1,
    totalPrice: 179,
  };

  assert.equal(CreateBookingSchema.parse(booking).showInRoster, false);
  assert.equal(CreateBookingSchema.parse({ ...booking, showInRoster: true }).showInRoster, true);
});
