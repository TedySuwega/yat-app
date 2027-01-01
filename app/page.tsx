"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Compass, MapPin, Star, Calendar, Users, ArrowRight, Quote } from "lucide-react";
import { destinations as fallbackDestinations, type Destination, type OpenTrip } from "./data/destinations";

const sampleTestimonials = [
  { name: "Nadia", detail: "Joined solo · sample traveler", quote: "The small group made it easy to get to know everyone. We had a plan, but there was room to slow down together." },
  { name: "Rafi", detail: "MotoGP weekend · sample traveler", quote: "I liked knowing who the crew was before booking. The shared event gave the group an easy way to connect." },
  { name: "Mira", detail: "First group trip · sample traveler", quote: "I joined without knowing anyone. Having the trip leader there made the first day feel less awkward." },
];

export default function HomePage() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVibe, setSelectedVibe] = useState<string>("All");

  useEffect(() => {
    fetch("/api/destinations")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch destinations");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setDestinations(data);
        } else {
          setDestinations(fallbackDestinations);
        }
      })
      .catch((err) => {
        console.warn("Using fallback destinations on client:", err);
        setDestinations(fallbackDestinations);
      })
      .finally(() => setLoading(false));
  }, []);

  const vibesList = [
    { label: "All Vibes ✨", value: "All" },
    { label: "Chill Explorer 🌴", value: "Chill Explorer" },
    { label: "Adrenaline Junkie ⚡", value: "Adrenaline Junkie" },
    { label: "Foodie 🍜", value: "Foodie" },
    { label: "Culture Nomad 🏛️", value: "Culture Nomad" },
    { label: "Sports Fan 🏁", value: "Sports Fan" },
  ];

  // Filtered destinations
  const filteredDestinations = useMemo(() => {
    return destinations.filter((dest) => {
      const matchesSearch =
        dest.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesVibe = selectedVibe === "All" || dest.vibe === selectedVibe;
      return matchesSearch && matchesVibe;
    });
  }, [searchQuery, selectedVibe, destinations]);

  // All open trips from filtered destinations
  const openTripsList = useMemo(() => {
    const list: Array<OpenTrip & { destination: Destination }> = [];
    filteredDestinations.forEach((dest) => {
      dest.openTrips.forEach((trip) => {
        list.push({
          ...trip,
          destination: dest,
        });
      });
    });
    list.sort((a, b) => new Date(`${a.startDate} ${a.year}`).getTime() - new Date(`${b.startDate} ${b.year}`).getTime());
    return list;
  }, [filteredDestinations]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="text-gray-500 font-sans text-sm animate-pulse">Loading destinations...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-16 md:gap-24 pb-16">
      <section className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-amber-100 via-amber-50 to-teal-50 border border-amber-200/40 p-8 sm:p-12 md:p-16 lg:p-20 text-center">
        <div className="relative z-10 flex flex-col items-center max-w-3xl mx-auto gap-6">
          <p className="text-brand-orange text-xs font-bold uppercase tracking-[0.18em]">Indonesia · Small-group travel</p>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-brand-dark leading-tight tracking-tight">
            Take the scenic route <span className="text-brand-orange relative inline-block">
              together.
              <svg className="absolute left-0 bottom-[-6px] w-full h-[8px] text-brand-teal fill-current" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="3" fill="none" />
              </svg>
            </span>
          </h1>

          <p className="text-gray-600 font-sans text-base sm:text-lg max-w-xl leading-relaxed">
            Browse sample itineraries, compare trip dates, and see what each route includes before you book.
          </p>

          {/* Search bar & filter wrapper */}
          <div className="w-full max-w-xl mt-6 p-2 rounded-2xl sm:rounded-full bg-white shadow-xl shadow-brand-dark/5 border border-amber-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="flex-1 flex items-center px-4 gap-2">
              <Search className="w-5 h-5 text-gray-400 shrink-0" />
              <input
                type="text"
                aria-label="Search destinations and trip details"
                placeholder="Try Bali, Bromo, sailing, or temples"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-2.5 text-sm bg-transparent border-none outline-none focus:ring-0 text-brand-dark placeholder-gray-400 font-sans"
              />
            </div>
          </div>
          <p className="max-w-xl text-xs leading-relaxed text-gray-500">This preview uses sample itineraries, prices, ratings, and availability. Check trip details before making plans.</p>
        </div>
      </section>

      {/* 2. Interactive Vibe Filters */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <span className="text-brand-teal font-sans font-bold text-xs uppercase tracking-wider">Browse by interest</span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-dark">What would you like to do?</h2>
          </div>
        </div>

        {/* Horizontal scroll vibe tags */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
          {vibesList.map((vibe) => (
            <button
              key={vibe.value}
              onClick={() => setSelectedVibe(vibe.value)}
              className={`px-5 py-3 rounded-2xl font-sans font-bold text-sm shrink-0 transition-all duration-200 cursor-pointer border ${
                selectedVibe === vibe.value
                  ? "bg-brand-teal border-brand-teal text-white shadow-md shadow-brand-teal/20 hover:scale-105"
                  : "bg-white border-amber-100 text-gray-600 hover:border-brand-teal hover:text-brand-teal"
              }`}
            >
              {vibe.label}
            </button>
          ))}
        </div>
      </section>

      {/* 3. Featured Destinations Cards */}
      <section className="flex flex-col gap-8">
        <div className="flex justify-between items-end">
          <h3 className="font-display font-bold text-xl sm:text-2xl text-brand-dark flex items-center gap-2">
            <Compass className="w-6 h-6 text-brand-orange animate-spin-slow" />
            Destinations ({filteredDestinations.length})
          </h3>
        </div>

        {filteredDestinations.length === 0 ? (
          <div className="text-center py-16 px-6 bg-white border border-dashed border-amber-200 rounded-3xl flex flex-col items-center gap-3">
            <span className="text-4xl">🏜️</span>
            <h4 className="font-display font-bold text-lg text-brand-dark">No destinations found</h4>
            <p className="text-sm font-sans text-gray-500">Try another search or clear the filters.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedVibe("All");
              }}
              className="mt-2 px-5 py-2.5 bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold font-sans rounded-xl transition-colors"
            >
              Reset Search & Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredDestinations.map((dest) => (
              <Link
                href={`/destination/${dest.id}`}
                key={dest.id}
                className="group flex flex-col bg-white border border-amber-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                {/* Image Wrap */}
                <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={dest.image}
                    alt={dest.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    priority
                  />
                  {/* Floating Rating Badge */}
                  <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-white/50 text-brand-dark font-sans font-bold text-xs flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    {dest.rating}
                  </div>
                  {/* Vibe icon stamp */}
                  <div className="absolute bottom-4 left-4 w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm border border-white/50 flex items-center justify-center text-lg shadow-sm">
                    {dest.vibeIcon}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-grow flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {dest.tags.slice(0, 2).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-0.5 rounded-full bg-brand-sand-dark text-[10px] font-sans font-bold text-gray-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h4 className="font-display font-extrabold text-lg text-brand-dark leading-snug group-hover:text-brand-orange transition-colors">
                      {dest.title}
                    </h4>

                    <p className="text-gray-500 font-sans text-xs line-clamp-2 leading-relaxed">
                      {dest.tagline}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-sans font-medium text-gray-400 block uppercase">starts from</span>
                      <span className="text-lg font-display font-black text-brand-orange">${dest.price}</span>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-brand-orange/10 group-hover:bg-brand-orange text-brand-orange group-hover:text-white flex items-center justify-center transition-all duration-300">
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 4. Open Trip Schedule Section */}
      <section id="open-trips" className="flex flex-col gap-8 scroll-mt-24">
        <div>
          <span className="text-brand-orange font-sans font-bold text-xs uppercase tracking-wider">Example departures</span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-dark flex items-center gap-2">
            📅 Sample Trip Dates
          </h2>
          <p className="text-gray-500 font-sans text-sm mt-1">
            Crew-led trips aim for 8–12 travelers. The counts below are sample seat totals, not a public list of names. Open a trip to meet the example crew and see the opt-in traveler list.
          </p>
        </div>

        {openTripsList.length === 0 ? (
          <div className="text-center py-12 px-6 bg-white border border-dashed border-amber-200 rounded-3xl">
            <p className="text-gray-500 font-sans text-sm">No scheduled trips match your filters. Reset your filters to see all dates!</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {openTripsList.map((trip) => {
              const slotsLeft = trip.totalSlots - trip.bookedSlots;
              const percentBooked = (trip.bookedSlots / trip.totalSlots) * 100;
              const isSoldOut = slotsLeft <= 0;
              const participantsNeeded = Math.max(0, trip.minimumSlots - trip.bookedSlots);

              return (
                <div
                  key={trip.id}
                  className="grid grid-cols-1 gap-5 rounded-3xl border border-amber-100 bg-white p-5 shadow-sm transition-colors duration-200 hover:border-brand-teal/40 hover:shadow-md sm:grid-cols-2 sm:items-center sm:gap-x-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(150px,0.85fr)_minmax(185px,1.2fr)_minmax(218px,1fr)] lg:gap-5 lg:p-6"
                >
                  {/* Destination Thumb & Title */}
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-gray-100 bg-gray-100 sm:h-20 sm:w-20">
                      <Image
                        src={trip.destination.image}
                        alt={trip.destination.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="mb-1.5 block min-h-4 w-fit rounded-full bg-brand-orange/10 px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider text-brand-orange">
                        {trip.destination.vibe}
                      </span>
                      <h4 className="line-clamp-2 min-h-12 font-display text-base font-extrabold leading-6 text-brand-dark sm:text-lg">
                        {trip.destination.title}
                      </h4>
                      <div className="mt-0.5 flex items-center gap-1.5 font-sans text-xs text-gray-500">
                        <MapPin className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                        <span className="truncate">{trip.destination.id === "motogp-sepang" ? "Sepang, Malaysia" : trip.destination.id === "motogp-mandalika" ? "Lombok, Indonesia" : "Indonesia"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Dates & Schedule */}
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-sand-dark text-brand-teal">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-sans text-[10px] font-medium uppercase text-gray-400">Sample dates</span>
                      <span className="mt-1 block whitespace-nowrap font-sans text-sm font-bold text-brand-dark sm:text-base">
                        {trip.startDate} – {trip.endDate}
                      </span>
                      <span className="block font-sans text-xs text-gray-500">{trip.year}</span>
                    </div>
                  </div>

                  {/* Slots Remaining with Bar Indicator */}
                  <div className="flex min-w-0 flex-col gap-2 sm:col-span-2 lg:col-span-1">
                    <div className="flex items-center justify-between gap-3 font-sans text-xs">
                      <span className="flex items-center gap-1 whitespace-nowrap font-medium text-gray-400">
                        <Users className="w-3.5 h-3.5" /> Small-group size
                      </span>
                      <span className={`text-right font-bold ${isSoldOut ? "text-red-500" : "text-brand-teal"}`}>
                        {`${trip.bookedSlots} / ${trip.totalSlots} sample places`}
                      </span>
                    </div>
                    {/* Progress Bar */}
                    <div
                      className="h-2.5 w-full overflow-hidden rounded-full bg-brand-sand-dark"
                      role="progressbar"
                      aria-label={`Sample places booked for ${trip.destination.title}`}
                      aria-valuemin={0}
                      aria-valuemax={trip.totalSlots}
                      aria-valuenow={trip.bookedSlots}
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isSoldOut
                            ? "bg-red-500"
                            : slotsLeft <= 3
                            ? "bg-amber-500"
                            : "bg-brand-teal"
                        }`}
                        style={{ width: `${Math.max(0, Math.min(100, percentBooked))}%` }}
                      />
                    </div>
                    <p className="font-sans text-[11px] text-gray-500">
                      {participantsNeeded > 0
                        ? `${participantsNeeded} more to reach the ${trip.minimumSlots}-traveler minimum`
                        : `Minimum reached · up to ${trip.totalSlots} travelers`}
                    </p>
                  </div>

                  {/* Pricing and Action */}
                  <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_120px] items-center gap-3 border-t border-gray-100 pt-4 sm:col-span-2 lg:col-span-1 lg:border-0 lg:pt-0">
                    <div className="min-w-0">
                      <span className="block whitespace-nowrap font-sans text-[10px] font-medium uppercase text-gray-400">Sample price (USD)</span>
                      <span className="block font-display text-xl font-black text-brand-orange sm:text-2xl">${trip.price}</span>
                    </div>
                    <Link
                      href={isSoldOut ? "#" : `/destination/${trip.destination.id}?tripId=${trip.id}`}
                      aria-disabled={isSoldOut}
                      className={`flex h-14 w-[120px] shrink-0 items-center justify-center whitespace-nowrap rounded-2xl px-3 font-sans text-sm font-extrabold shadow-md transition-colors duration-200 ${
                        isSoldOut
                          ? "cursor-not-allowed border border-gray-200 bg-gray-100 text-gray-400 shadow-none"
                          : "cursor-pointer bg-brand-orange text-white shadow-brand-orange/20 hover:bg-brand-orange-hover"
                      }`}
                      onClick={(e) => {
                        if (isSoldOut) e.preventDefault();
                      }}
                    >
                      {isSoldOut ? "Full" : "View trip"}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-6" aria-labelledby="join-process-heading">
        <div>
          <span className="text-brand-teal font-sans font-bold text-xs uppercase tracking-wider">From interest to departure</span>
          <h2 id="join-process-heading" className="font-display font-extrabold text-2xl sm:text-3xl text-brand-dark">How to join a trip</h2>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-gray-500">A simple outline of the YoloTrips small-group process. The crew confirms each departure and shares final terms before payment.</p>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Choose a departure", "Pick dates that work for you and check the group size."],
            ["Send traveler details", "Share the information the crew needs to follow up about your request."],
            ["Wait for crew confirmation", "The crew checks whether the group reaches its 8-traveler minimum and confirms trip details."],
            ["Review the final plan", "Read confirmed costs, inclusions, itinerary, and payment or cancellation terms before committing."],
          ].map(([title, description], index) => (
            <li key={title} className="flex gap-3 rounded-2xl border border-brand-teal/15 bg-brand-teal/5 p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-teal text-xs font-extrabold text-white">{index + 1}</span>
              <div><h3 className="text-sm font-bold text-brand-dark">{title}</h3><p className="mt-1 text-xs leading-relaxed text-gray-600">{description}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-3xl border border-amber-100 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="group-stories-heading">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div><span className="text-[10px] font-bold uppercase tracking-wider text-brand-orange">Community stories</span><h2 id="group-stories-heading" className="mt-1 font-display text-xl font-extrabold text-brand-dark">A feel for the group</h2></div>
          <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[11px] font-bold text-amber-700">Sample testimonials · demo</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">Example feedback cards to show how real post-trip stories could appear. These are fictional placeholders, not reviews from actual YoloTrips travelers.</p>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {sampleTestimonials.map((testimonial) => <article key={testimonial.name} className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4">
            <Quote className="h-5 w-5 text-brand-orange" />
            <p className="mt-3 text-sm leading-relaxed text-gray-700">“{testimonial.quote}”</p>
            <div className="mt-4 border-t border-gray-200 pt-3"><p className="text-sm font-bold text-brand-dark">{testimonial.name}</p><p className="mt-0.5 text-[11px] text-gray-500">{testimonial.detail}</p></div>
          </article>)}
        </div>
      </section>
    </div>
  );
}
