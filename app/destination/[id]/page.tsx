"use client";

import React, { useState, use, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Star,
  Check,
  ChevronDown,
  Calendar,
  Sparkles,
  ArrowLeft,
  Luggage,
  Info,
  MapPin,
  Users,
} from "lucide-react";
import { destinations as fallbackDestinations, type Destination } from "../../data/destinations";

const sampleCrew = [
  {
    name: "Dimas Pratama",
    initials: "DP",
    role: "Trip leader",
    description: "Hosts the trip, keeps the group connected, and helps the crew adjust the plan together.",
  },
  {
    name: "Ayu Lestari",
    initials: "AL",
    role: "Guide & crew",
    description: "Supports local activities, coordinates the day, and helps travelers on the ground.",
  },
];

interface PublicTripmate {
  firstName: string;
  vibe: string | null;
}

interface DestinationPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tripId?: string | string[] }>;
}

export default function DestinationDetailPage({ params, searchParams }: DestinationPageProps) {
  const resolvedParams = use(params);
  const resolvedSearchParams = use(searchParams);
  const requestedTripId = Array.isArray(resolvedSearchParams.tripId)
    ? resolvedSearchParams.tripId[0]
    : resolvedSearchParams.tripId;
  const router = useRouter();
  const [dest, setDest] = useState<Destination | null>(null);
  const [loading, setLoading] = useState(true);

  // States
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({});
  const [openDay, setOpenDay] = useState<number | null>(1);
  const [selectedTripId, setSelectedTripId] = useState<string>("");
  const [tripmates, setTripmates] = useState<PublicTripmate[]>([]);

  useEffect(() => {
    const chooseTrip = (destination: Destination | null) => {
      setDest(destination);
      const requestedTrip = destination?.openTrips.find((trip) => trip.id === requestedTripId);
      const availableTrip = requestedTrip || destination?.openTrips.find((trip) => trip.totalSlots - trip.bookedSlots > 0) || destination?.openTrips[0];
      setSelectedTripId(availableTrip?.id ?? "");
    };

    fetch(`/api/destinations/${resolvedParams.id}`)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Not found");
      })
      .then((data) => {
        if (data && data.id) {
          chooseTrip(data);
        } else {
          const fallback = fallbackDestinations.find((d) => d.id === resolvedParams.id);
          chooseTrip(fallback || null);
        }
      })
      .catch((err) => {
        console.warn("Using fallback destination on client:", err);
        const fallback = fallbackDestinations.find((d) => d.id === resolvedParams.id);
        chooseTrip(fallback || null);
      })
      .finally(() => setLoading(false));
  }, [resolvedParams.id, requestedTripId]);

  useEffect(() => {
    if (!selectedTripId) return;

    let active = true;
    fetch(`/api/trips/${selectedTripId}/roster`)
      .then((response) => response.ok ? response.json() : [])
      .then((data) => {
        if (active) setTripmates(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (active) setTripmates([]);
      });

    return () => { active = false; };
  }, [selectedTripId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="text-gray-500 font-sans text-sm animate-pulse">Loading destination...</p>
      </div>
    );
  }

  if (!dest) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-6 bg-white border border-amber-100 rounded-3xl gap-4">
        <span className="text-4xl">🏝️</span>
        <h2 className="font-display font-extrabold text-2xl text-brand-dark">Destination not found</h2>
        <p className="text-sm font-sans text-gray-500 max-w-sm">
          Oops, this destination doesn&apos;t seem to exist in our travel guides. Let&apos;s find you another epic spot!
        </p>
        <Link
          href="/"
          className="px-6 py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-sans font-bold text-sm rounded-xl transition-colors shadow-md shadow-brand-orange/20"
        >
          Back to Explore
        </Link>
      </div>
    );
  }

  const selectedTrip = dest.openTrips.find((t) => t.id === selectedTripId);
  const slotsLeft = selectedTrip ? selectedTrip.totalSlots - selectedTrip.bookedSlots : 0;
  const isSoldOut = slotsLeft <= 0;

  // Toggle checklist items
  const toggleChecklist = (item: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };

  // Toggle itinerary days
  const toggleDay = (day: number) => {
    setOpenDay((prev) => (prev === day ? null : day));
  };

  return (
    <div className="flex flex-col gap-10 pb-16">
      {/* Back link */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-sans font-bold text-sm text-gray-500 hover:text-brand-orange transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Explore
        </Link>
      </div>

      {/* Hero Header Banner */}
      <section className="relative h-[300px] sm:h-[450px] w-full rounded-[2.5rem] overflow-hidden shadow-md">
        <Image
          src={dest.image}
          alt={dest.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/20 to-transparent" />

        {/* Hero content overlays */}
        <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl text-white">
            {/* Vibe badge */}
            <div className="flex items-center gap-1.5 w-fit px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-xs font-sans font-bold uppercase tracking-wider">
              <span>{dest.vibeIcon}</span>
              <span>{dest.vibe} Vibe</span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight leading-none drop-shadow-sm">
              {dest.title}
            </h1>

            <p className="text-gray-200 font-sans text-sm sm:text-base leading-relaxed drop-shadow-sm font-medium">
              {dest.tagline}
            </p>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end gap-3 shrink-0">
            {/* Rating badge */}
            <div className="px-3.5 py-1.5 rounded-full bg-white/95 text-brand-dark font-sans font-extrabold text-sm flex items-center gap-1 shadow-sm">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>{dest.rating}</span>
              <span className="text-gray-400 font-normal text-xs">sample reviews</span>
            </div>
            <div className="text-white hidden sm:block">
              <span className="text-xs text-gray-300 font-sans font-medium uppercase block tracking-wider">sample price · USD</span>
              <span className="text-3xl font-display font-black text-white">${dest.price}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-3 rounded-3xl border border-amber-100 bg-white p-4 shadow-sm sm:grid-cols-3 sm:p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal"><MapPin className="h-5 w-5" /></span>
          <div><span className="block text-[10px] font-bold uppercase text-gray-400">Location</span><span className="text-sm font-bold text-brand-dark">{dest.location}</span></div>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange"><Calendar className="h-5 w-5" /></span>
          <div><span className="block text-[10px] font-bold uppercase text-gray-400">Sample route</span><span className="text-sm font-bold text-brand-dark">{dest.itinerary.length} days · adjustable pace</span></div>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal"><Users className="h-5 w-5" /></span>
          <div><span className="block text-[10px] font-bold uppercase text-gray-400">Group size</span><span className="text-sm font-bold text-brand-dark">{selectedTrip?.minimumSlots ?? 8}–{selectedTrip?.totalSlots ?? 12} travelers</span></div>
        </div>
      </section>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Details, Packing, Itinerary */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Description */}
          <div className="bg-white border border-amber-100 rounded-3xl p-6 sm:p-8 flex flex-col gap-4 shadow-sm">
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-brand-dark flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-orange" /> Route overview
            </h2>
            <p className="text-gray-600 font-sans text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {dest.description}
            </p>

            {/* highlights box */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <h3 className="font-display font-bold text-base text-brand-dark mb-3">✨ Trip Highlights</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {dest.highlights.map((hl, index) => (
                  <li key={index} className="flex gap-2.5 items-start text-sm font-sans text-gray-600">
                    <span className="w-5 h-5 rounded-full bg-brand-teal/10 text-brand-teal flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">✓</span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <section className="rounded-3xl border border-amber-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal">Hosted by YoloTrips</span>
                <h2 className="mt-1 font-display text-xl font-extrabold text-brand-dark">Trip leader &amp; crew</h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-600">Meet the people hosting the trip. Each departure should show its own leader and guide so travelers know who will be with them.</p>
              </div>
              <span className="w-fit rounded-full bg-amber-50 px-3 py-1.5 text-[11px] font-bold text-amber-700">Example crew · demo</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-gray-500">The names and bios below are placeholders for the POC, not actual YoloTrips crew profiles.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {sampleCrew.map((crewMember, index) => (
                <article key={crewMember.initials} className="flex gap-4 rounded-2xl border border-gray-100 bg-gray-50/70 p-4 sm:p-5">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold ${index === 0 ? "bg-brand-teal/15 text-brand-teal" : "bg-brand-orange/15 text-brand-orange"}`} aria-label={`Example avatar for ${crewMember.name}`}>
                    {crewMember.initials}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wide text-brand-teal">{crewMember.role}</span>
                    <h3 className="mt-0.5 font-display text-base font-bold text-brand-dark">{crewMember.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">{crewMember.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-amber-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal">Opt-in traveler list</span>
                <h2 className="mt-1 font-display text-xl font-extrabold text-brand-dark">Your tripmates</h2>
              </div>
              <span className="rounded-full bg-brand-teal/10 px-3 py-1.5 text-[11px] font-bold text-brand-teal">{tripmates.length} shared</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">Only travelers who chose to share their first name appear here. Contact details are never shown.</p>
            {tripmates.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {tripmates.map((traveler, index) => (
                  <div key={`${traveler.firstName}-${index}`} className="flex items-center gap-2 rounded-full border border-gray-100 bg-gray-50 px-3 py-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-teal/10 text-xs font-bold text-brand-teal">{traveler.firstName.slice(0, 1).toUpperCase()}</span>
                    <span className="text-sm font-bold text-brand-dark">{traveler.firstName}</span>
                    {traveler.vibe && <span className="text-xs text-gray-500">· {traveler.vibe}</span>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 rounded-2xl bg-gray-50 px-4 py-3 text-sm text-gray-500">No travelers have opted to share their name for this departure yet.</p>
            )}
          </section>

          <section className="overflow-hidden rounded-3xl border border-amber-100 bg-white shadow-sm">
            <div className="p-6 pb-4 sm:p-8 sm:pb-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-teal">Location preview</span>
              <h2 className="mt-1 flex items-center gap-2 font-display text-xl font-extrabold text-brand-dark"><MapPin className="h-5 w-5 text-brand-orange" />{dest.location}</h2>
              <p className="mt-2 text-xs text-gray-500">Map shows the destination area, not a confirmed day-by-day route or meeting point.</p>
            </div>
            <iframe
              title={`Map preview for ${dest.location}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(dest.location)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full border-0 sm:h-80"
            />
          </section>

          {/* Interactive Day-by-Day Itinerary Accordion */}
          <div className="bg-white border border-amber-100 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm">
            <div>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-brand-dark flex items-center gap-2">
                🗺️ Day-by-Day Itinerary
              </h2>
              <p className="text-xs font-sans text-gray-500 mt-1">A route outline, not a minute-by-minute schedule. Crew may swap non-essential stops when timing, weather, or the group calls for it.</p>
            </div>

            <div className="grid gap-3 rounded-2xl border border-brand-teal/20 bg-brand-teal/5 p-4 sm:grid-cols-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wide text-brand-teal">Fixed anchors</span>
                <p className="mt-1 text-xs leading-relaxed text-gray-600">Travel dates and any confirmed event or ticket commitments stay the priority.</p>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wide text-brand-orange">Flexible time</span>
                <p className="mt-1 text-xs leading-relaxed text-gray-600">Meals, shops, and optional stops can move with the day and the crew’s discussion.</p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {dest.itinerary.map((dayItem) => {
                const isOpen = openDay === dayItem.day;
                return (
                  <div
                    key={dayItem.day}
                    className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                      isOpen ? "border-brand-teal bg-brand-teal/5" : "border-gray-100 bg-gray-50/50 hover:bg-gray-50"
                    }`}
                  >
                    <button
                      onClick={() => toggleDay(dayItem.day)}
                      className="w-full text-left px-5 py-4 flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-sm shrink-0 transition-colors ${
                          isOpen ? "bg-brand-teal text-white" : "bg-brand-sand-dark text-gray-600"
                        }`}>
                          D{dayItem.day}
                        </span>
                        <h4 className="font-display font-bold text-sm sm:text-base text-brand-dark line-clamp-1">
                          {dayItem.title}
                        </h4>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "transform rotate-180 text-brand-teal" : ""
                      }`} />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 pl-[3.25rem] text-sm font-sans text-gray-600 leading-relaxed animate-pop">
                        <div className="relative mb-3 h-44 overflow-hidden rounded-xl sm:h-56">
                          <Image
                            src={dayItem.image || dest.image}
                            alt={dayItem.imageAlt || `Sample destination photo for ${dayItem.title}`}
                            fill
                            sizes="(max-width: 768px) 100vw, 640px"
                            className="object-cover"
                          />
                        </div>
                        <p>{dayItem.details}</p>
                        <p className="mt-2 text-[11px] font-medium text-gray-400">Illustrative destination photo · day-specific photos can be added for real trips.</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <section className="rounded-3xl border border-amber-100 bg-white p-6 shadow-sm sm:p-8">
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-orange">Price clarity</span>
            <h2 className="mt-1 font-display text-xl font-extrabold text-brand-dark">What is included?</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">This preview does not have a confirmed cost breakdown yet. Before a real reservation, the crew should list what the price covers and what travelers pay separately.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-brand-teal/5 p-4"><span className="text-xs font-bold text-brand-dark">Crew needs to confirm</span><p className="mt-1 text-xs leading-relaxed text-gray-600">Event tickets, local transport, accommodation, planned activities, and crew support.</p></div>
              <div className="rounded-2xl bg-brand-orange/5 p-4"><span className="text-xs font-bold text-brand-dark">Often paid separately</span><p className="mt-1 text-xs leading-relaxed text-gray-600">Meals, personal spending, travel to the meetup, optional activities, and any local fees.</p></div>
            </div>
          </section>

          <section className="rounded-3xl border border-amber-100 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-xl font-extrabold text-brand-dark">Before you reserve</h2>
            <div className="mt-4 divide-y divide-gray-100">
              <details className="group py-3" open>
                <summary className="cursor-pointer list-none font-sans text-sm font-bold text-brand-dark">When is the trip confirmed?</summary>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">Once at least {selectedTrip?.minimumSlots ?? 8} travelers are registered, the crew still needs to confirm the departure, event logistics, and final costs. Reaching the minimum alone does not guarantee a trip.</p>
              </details>
              <details className="group py-3">
                <summary className="cursor-pointer list-none font-sans text-sm font-bold text-brand-dark">Can the itinerary change?</summary>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">Fixed dates and confirmed tickets stay the priority. Optional stops and meal plans can move with timing, weather, and a group discussion.</p>
              </details>
              <details className="group py-3">
                <summary className="cursor-pointer list-none font-sans text-sm font-bold text-brand-dark">Can I join on my own?</summary>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">Yes. A traveler can register for one place and meet the rest of the small group on the trip.</p>
              </details>
            </div>
          </section>

          {/* Interactive Packing Checklist */}
          <div className="bg-white border border-amber-100 rounded-3xl p-6 sm:p-8 flex flex-col gap-4 shadow-sm">
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-brand-dark flex items-center gap-2">
              <Luggage className="w-5.5 h-5.5 text-brand-orange" /> Interactive Packing Checklist
            </h2>
            <p className="text-xs font-sans text-gray-400">
              Prepare for the trip! Mark items you&apos;ve already packed, so you don&apos;t forget anything.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              {dest.whatToBring.map((item, idx) => {
                const isChecked = !!checkedItems[item];
                return (
                  <button
                    key={idx}
                    onClick={() => toggleChecklist(item)}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border text-left cursor-pointer transition-all duration-200 hover:scale-[1.01] ${
                      isChecked
                        ? "border-brand-teal bg-brand-teal/5 text-gray-400"
                        : "border-gray-100 bg-gray-50/50 text-gray-700 hover:border-amber-200"
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-all duration-200 ${
                      isChecked
                        ? "bg-brand-teal border-brand-teal text-white"
                        : "border-gray-300 bg-white"
                    }`}>
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                    </span>
                    <span className={`font-sans text-xs sm:text-sm font-medium ${isChecked ? "line-through" : ""}`}>
                      {item}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Booking Selector Sidebar */}
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 h-fit">
          <div className="bg-white border-2 border-brand-teal/20 rounded-[2rem] p-6 sm:p-8 flex flex-col gap-6 shadow-lg shadow-brand-dark/5">
            <div className="flex justify-between items-end border-b border-gray-100 pb-4">
              <div>
                <span className="text-[10px] font-sans font-medium text-gray-400 block uppercase">sample price · USD</span>
                <span className="text-3xl font-display font-black text-brand-orange">${dest.price}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-brand-teal/10 text-brand-teal font-sans font-bold text-xs">
                Per traveler
              </span>
            </div>

            {/* Date Select Section */}
            <div className="flex flex-col gap-3">
              <label className="font-display font-bold text-sm text-brand-dark flex items-center gap-1.5">
                <Calendar className="w-4.5 h-4.5 text-brand-teal" /> Sample dates
              </label>

              <div className="flex flex-col gap-2.5">
                {dest.openTrips.map((trip) => {
                  const left = trip.totalSlots - trip.bookedSlots;
                  const sold = left <= 0;
                  const active = selectedTripId === trip.id;

                  return (
                    <button
                      key={trip.id}
                      onClick={() => !sold && setSelectedTripId(trip.id)}
                      className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between gap-3 cursor-pointer transition-all duration-200 ${
                        sold
                          ? "bg-gray-50 border-gray-100 text-gray-400 opacity-60 cursor-not-allowed"
                          : active
                          ? "border-brand-teal bg-brand-teal/5 text-brand-dark font-semibold ring-2 ring-brand-teal/10"
                          : "border-amber-100 bg-white text-gray-600 hover:border-brand-teal"
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className="text-xs sm:text-sm font-sans font-bold">
                          {trip.startDate} - {trip.endDate}, {trip.year}
                        </span>
                        <span className="text-[10px] text-gray-400 font-sans mt-0.5">
                          ${trip.price} USD per traveler
                        </span>
                        <span className="text-[10px] text-gray-500 font-sans mt-1">
                          {trip.bookedSlots >= trip.minimumSlots
                            ? `Minimum ${trip.minimumSlots} reached · max ${trip.totalSlots}`
                            : `${trip.minimumSlots - trip.bookedSlots} more to reach minimum ${trip.minimumSlots} · max ${trip.totalSlots}`}
                        </span>
                      </div>
                      <span className={`text-[10px] font-sans font-bold px-2 py-0.5 rounded-full ${
                        sold
                          ? "bg-gray-200 text-gray-500"
                          : left <= 3
                          ? "bg-amber-100 text-amber-600"
                          : "bg-brand-teal/10 text-brand-teal"
                      }`}>
                        {sold ? "No sample places" : `${left} sample places`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Trip Vibe Card */}
            <div className="flex items-center gap-3 p-3.5 bg-brand-sand rounded-2xl border border-amber-100">
              <span className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-lg border border-amber-200/40">
                {dest.vibeIcon}
              </span>
              <div>
                <span className="text-[10px] font-sans font-semibold text-gray-400 uppercase tracking-wider block">Recommended Vibe</span>
                <span className="font-display font-extrabold text-sm text-brand-dark">{dest.vibe}</span>
              </div>
            </div>

            {/* Large Call To Action Button */}
            <button
              onClick={() => {
                if (!isSoldOut && selectedTripId) {
                  router.push(`/book/${dest.id}?tripId=${selectedTripId}`);
                }
              }}
              className={`w-full py-4.5 rounded-2xl font-sans font-extrabold text-base shadow-md text-center transition-all duration-200 flex items-center justify-center gap-2 ${
                isSoldOut
                  ? "bg-gray-100 border border-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                  : "bg-brand-orange hover:bg-brand-orange-hover text-white hover:scale-105 active:scale-95 shadow-brand-orange/25 cursor-pointer"
              }`}
              disabled={isSoldOut}
            >
              {isSoldOut ? "No sample places" : "Continue to traveler details"}
            </button>
          </div>

          {/* Quick Info Box */}
          <div className="p-4 bg-gray-50 border border-gray-200/60 rounded-2xl text-xs font-sans text-gray-500 flex gap-2">
            <Info className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">Sample dates, prices, ratings, and availability. Trips are crew-led, target at least 8 travelers, and cap at 12. Registration does not confirm departure; the crew should confirm the group and final itinerary before you book transport.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
