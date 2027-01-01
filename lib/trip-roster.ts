export interface PublicTripmate {
  firstName: string;
  vibe: string | null;
}

export function getPublicTripmates(bookings: Array<{ fullName: string; vibe: string | null }>): PublicTripmate[] {
  return bookings
    .map(({ fullName, vibe }) => ({
      firstName: fullName.trim().split(/\s+/)[0] ?? "",
      vibe,
    }))
    .filter((traveler) => traveler.firstName.length > 0);
}
