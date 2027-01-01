import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getPublicTripmates } from "@/lib/trip-roster";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  try {
    const db = getDb();
    const bookings = db.prepare(`
      SELECT full_name AS fullName, vibe
      FROM bookings
      WHERE trip_id = ? AND show_in_roster = 1 AND status != 'cancelled'
      ORDER BY booked_at ASC
    `).all(id) as Array<{ fullName: string; vibe: string | null }>;

    return NextResponse.json(getPublicTripmates(bookings));
  } catch (error) {
    console.warn("[API trip roster] Could not load the public roster:", error);
    return NextResponse.json({ error: "Trip roster unavailable" }, { status: 503 });
  }
}
