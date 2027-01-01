export interface ItineraryItem {
  day: number;
  title: string;
  details: string;
  image?: string;
  imageAlt?: string;
}

export interface OpenTrip {
  id: string;
  startDate: string; // e.g., "10 Oct"
  endDate: string;   // e.g., "14 Oct"
  year: string;      // e.g., "2026"
  price: number;
  minimumSlots: number;
  totalSlots: number;
  bookedSlots: number;
}

export interface Destination {
  id: string;
  title: string;
  tagline: string;
  location: string;
  description: string;
  image: string;
  rating: number;
  reviewsCount: number;
  price: number; // Base price
  tags: string[];
  vibe: "Chill Explorer" | "Adrenaline Junkie" | "Foodie" | "Culture Nomad" | "Sports Fan";
  vibeIcon: string;
  whatToBring: string[];
  highlights: string[];
  itinerary: ItineraryItem[];
  openTrips: OpenTrip[];
}

export const destinations: Destination[] = [
  {
    id: "bali-chill",
    title: "Bali Chill Vibes",
    tagline: "Four days between Ubud’s rice terraces, beginner surf, and Uluwatu at sunset.",
    location: "Bali, Indonesia",
    description: "This sample four-day route pairs an Ubud waterfall walk and Tegalalang visit with a beginner surf session in the south. The final days leave time for the Uluwatu temple and Kecak performance. Surf conditions and site access can vary, so confirm the operator’s plan before booking.",
    image: "/images/destinations/chill/bali-chill.jpg",
    rating: 4.9,
    reviewsCount: 142,
    price: 349,
    tags: ["🔥 Popular", "🌴 Beach Vibe", "🍹 Chill"],
    vibe: "Chill Explorer",
    vibeIcon: "🌴",
    whatToBring: [
      "Swimwear & Boardshorts",
      "Biodegradable Sunscreen",
      "Flowy outfits for cafe photos",
      "Comfortable sandals & sneakers",
      "Reusable water bottle",
      "Power bank for long days out"
    ],
    highlights: [
      "Sunset beach campfire & acoustic session in Canggu",
      "Hidden jungle swing and waterfall trek in Ubud",
      "Surfing lessons with cool local instructors",
      "Uluwatu cliff temple visit & Kecak fire dance show"
    ],
    itinerary: [
      {
        day: 1,
        title: "Welcome to Paradise & Canggu Sunset",
        details: "Arrive in Bali! We'll pick you up from the airport and head to our aesthetic villa. After settling in, we'll head to Canggu Beach for a welcome sunset drink, chill acoustic tunes, and a cozy beachside dinner to get to know the crew."
      },
      {
        day: 2,
        title: "Ubud Jungles, Swings & Waterfalls",
        details: "Rise and shine! We are heading north to Ubud. We will trek down to a gorgeous jungle waterfall, try out the famous Ubud giant swing, and stroll through the Tegalalang rice terraces. Lunch at a local organic cafe."
      },
      {
        day: 3,
        title: "Surf Session & Uluwatu Sunset",
        details: "Time to hit the waves! We will have an easy-going morning surf session suitable for beginners. In the afternoon, we head south to Uluwatu Temple, perched on a dramatic cliff, and watch the traditional Kecak dance during sunset."
      },
      {
        day: 4,
        title: "Beach Club Chill & Farewell Dinner",
        details: "A dedicated chill day! Spend your morning lounging by the pool or cafe hopping. In the afternoon, we gather at a premium beach club with infinity pools, daybeds, and DJ sets, leading into our big farewell seafood dinner."
      }
    ],
    openTrips: [
      {
        id: "bali-oct-10",
        startDate: "10 Oct",
        endDate: "14 Oct",
        year: "2026",
        price: 349,
        totalSlots: 12,
        minimumSlots: 8,
        bookedSlots: 8
      },
      {
        id: "bali-nov-05",
        startDate: "05 Nov",
        endDate: "09 Nov",
        year: "2026",
        price: 349,
        totalSlots: 12,
        minimumSlots: 8,
        bookedSlots: 4
      }
    ]
  },
  {
    id: "labuan-bajo",
    title: "Labuan Bajo Sailing",
    tagline: "A four-day boat route through Komodo National Park, starting in Labuan Bajo.",
    location: "Labuan Bajo & Komodo National Park, Indonesia",
    description: "The sample route visits Kelor and Padar islands, Pink Beach, Komodo Island, and Manta Point before returning to Labuan Bajo. It includes early starts and time on the water. Wildlife sightings and sea conditions are not guaranteed; check the boat, cabin, and park-fee details with the operator.",
    image: "/images/destinations/adventure/labuan-bajo.jpg",
    rating: 4.8,
    reviewsCount: 96,
    price: 549,
    tags: ["🍃 Nature", "⛵ Sailing", "🐋 Adventure"],
    vibe: "Adrenaline Junkie",
    vibeIcon: "⚡",
    whatToBring: [
      "Trekking shoes or sneakers (for Padar Island)",
      "Snorkeling gear (if you prefer your own)",
      "Dry bag for boat trips",
      "Sun hat & sunglasses",
      "Windbreaker jacket for boat decks",
      "Motion sickness pills (just in case)"
    ],
    highlights: [
      "Hiking Padar Island for the legendary panoramic view",
      "Strolling on the surreal Pink Beach",
      "Snorkeling with majestic Manta Rays at Manta Point",
      "Living onboard a traditional luxury Phinisi boat"
    ],
    itinerary: [
      {
        day: 1,
        title: "Boarding the Phinisi & Kelor Island Hike",
        details: "Meet at Labuan Bajo harbor and check into your cozy boat cabin. We set sail immediately! Our first stop is Kelor Island for a short, steep hike yielding gorgeous sea views, followed by snorkeling and a gorgeous sunset dinner onboard."
      },
      {
        day: 2,
        title: "Padar Island Sunrise & Pink Beach",
        details: "An early 4:30 AM wake-up call for the highlight hike: Padar Island sunrise! The view of the three colored bays is breathtaking. Afterward, we sail to the magical Pink Beach to swim, take photos, and relax on the rosy sand."
      },
      {
        day: 3,
        title: "Komodo Dragons & Manta Point Snorkel",
        details: "We land on Komodo Island to spot the legendary pre-historic Komodo Dragons with local rangers. Next, we head to Manta Point. Jump into the turquoise water to snorkel alongside giant, gentle manta rays!"
      },
      {
        day: 4,
        title: "Kanawa Island Snorkel & Return",
        details: "Enjoy breakfast on deck as we sail to Kanawa Island, a paradise of colorful coral reefs and friendly fish. We'll do a final snorkel session, then head back to Labuan Bajo harbor by midday for airport drops."
      }
    ],
    openTrips: [
      {
        id: "bajo-oct-18",
        startDate: "18 Oct",
        endDate: "21 Oct",
        year: "2026",
        price: 549,
        totalSlots: 12,
        minimumSlots: 8,
        bookedSlots: 8
      },
      {
        id: "bajo-nov-12",
        startDate: "12 Nov",
        endDate: "15 Nov",
        year: "2026",
        price: 549,
        totalSlots: 12,
        minimumSlots: 8,
        bookedSlots: 3
      }
    ]
  },
  {
    id: "bromo-sunrise",
    title: "Mount Bromo Sunrise",
    tagline: "A pre-dawn jeep ride, sunrise viewpoint, and walk across Bromo’s Sea of Sand.",
    location: "Mount Bromo, East Java, Indonesia",
    description: "This sample route starts in the early hours for a jeep transfer to a Bromo sunrise viewpoint, then crosses the Sea of Sand to the crater stairs. The highland mornings are cold and dusty, and access can change with weather or volcanic activity. Confirm the pickup city and current park access before travel.",
    image: "/images/destinations/adventure/bromo-sunrise.jpg",
    rating: 4.7,
    reviewsCount: 88,
    price: 219,
    tags: ["🌋 Active Volcano", "📸 Photography", "⚡ Epic"],
    vibe: "Adrenaline Junkie",
    vibeIcon: "⚡",
    whatToBring: [
      "Heavy warm jacket & gloves (it gets down to 5°C!)",
      "Face mask/buff (to protect from volcanic dust)",
      "Headlamp or flashlight",
      "Sturdy hiking boots or sports shoes",
      "Warm beanie & scarf",
      "Thermos or snacks for the chilly morning"
    ],
    highlights: [
      "Catching Bromo sunrise from King Kong Hill (unbelievable colors!)",
      "Off-road vintage 4x4 Jeep ride across the volcanic ash desert",
      "Hiking up to the smoking rim of Bromo's active crater",
      "Strolling through the misty Whispering Sands"
    ],
    itinerary: [
      {
        day: 1,
        title: "Journey to Bromo Highlands & Meet-up",
        details: "We'll pick the crew up from Malang or Surabaya. We drive up into the cool Bromo highlands, check into our cozy mountain lodge, and enjoy a warm local dinner around a fireplace. Early night, because the adventure starts at midnight!"
      },
      {
        day: 2,
        title: "The Midnight Jeep Chase & Epic Sunrise",
        details: "Wake up at 2:30 AM! We board our vintage open-top Jeeps and rumble up the mountain paths to King Kong Hill. We'll sip hot coffee as the sun rises over Bromo, Batok, and Semeru volcanoes. A truly spiritual view!"
      },
      {
        day: 3,
        title: "Hiking the Crater Rim & Sea of Sand",
        details: "After sunrise, we cross the vast Sea of Sand in our Jeeps. We will hike (or ride a pony) to the foot of Bromo, then climb 250 concrete steps to look directly inside the smoking, rumbling crater. Back to lodge for hot breakfast."
      },
      {
        day: 4,
        title: "Madakaripura Waterfall & Farewell",
        details: "Before heading home, we stop by Madakaripura, a spectacular, deep canyon waterfall where water rains down from the sky. Put on your raincoats! After this epic splash, we head back for airport/train drops."
      }
    ],
    openTrips: [
      {
        id: "bromo-nov-02",
        startDate: "02 Nov",
        endDate: "05 Nov",
        year: "2026",
        price: 219,
        totalSlots: 12,
        minimumSlots: 8,
        bookedSlots: 7
      },
      {
        id: "bromo-dec-04",
        startDate: "04 Dec",
        endDate: "07 Dec",
        year: "2026",
        price: 219,
        totalSlots: 12,
        minimumSlots: 8,
        bookedSlots: 10
      }
    ]
  },
  {
    id: "yogyakarta-culture",
    title: "Yogyakarta Cultural Stroll",
    tagline: "Borobudur, Prambanan, a batik workshop, and an evening around Malioboro.",
    location: "Yogyakarta, Indonesia",
    description: "The sample four-day Jogja route combines visits to Borobudur and Prambanan with a batik workshop, the Keraton, and Taman Sari. It also leaves time to try gudeg and other local dishes around Malioboro. Temple entry, sunrise access, and workshop availability should be confirmed for your dates.",
    image: "/images/destinations/culture/jogja-culture.jpg",
    rating: 4.8,
    reviewsCount: 112,
    price: 179,
    tags: ["🏛️ History", "🍜 Foodie", "🎨 Arts"],
    vibe: "Foodie",
    vibeIcon: "🍜",
    whatToBring: [
      "Comfortable light clothing (Jogja is warm!)",
      "Camera or phone with plenty of storage",
      "Modest clothing for temple visits (shoulders & knees covered)",
      "Umbrella or light raincoat",
      "Cash for local street snacks and handicrafts",
      "Hand sanitizer & wet wipes"
    ],
    highlights: [
      "Watching the majestic Borobudur Temple sunrise",
      "Exploring the massive Prambanan Hindu Temple complex",
      "Traditional batik workshop with local master artists",
      "Late-night culinary crawl along the iconic Malioboro street"
    ],
    itinerary: [
      {
        day: 1,
        title: "Malioboro Vibes & Culinary Stroll",
        details: "Arrive in Jogja! We check into our boutique hotel, then head out in traditional cycle-rickshaws (becak) to Malioboro. We will taste local specialties like Gudeg, charcoal coffee (kopi joss), and sweet bakpia pastries."
      },
      {
        day: 2,
        title: "Borobudur Sunrise & Batik Making",
        details: "A 4:00 AM trip to Borobudur Temple to watch the fog lift off the volcanic plains. We'll explore the temple reliefs. In the afternoon, we head to a local village for a hands-on batik painting workshop, creating our own custom souvenir."
      },
      {
        day: 3,
        title: "Jeep Tour at Mount Merapi & Prambanan",
        details: "Adrenaline check! We go on a rugged off-road Jeep ride near the active Mt. Merapi, exploring bunkers and ruins. In the late afternoon, we visit the towering Prambanan temple complex and watch a beautiful sunset backdrop."
      },
      {
        day: 4,
        title: "Sultan's Palace & Farewell Lunch",
        details: "We visit the Keraton (Sultan's Palace) and the mysterious Water Castle (Taman Sari) with its secret underground chambers. We finish with a grand royal-style Javanese farewell lunch before heading to the airport."
      }
    ],
    openTrips: [
      {
        id: "jogja-nov-12",
        startDate: "12 Nov",
        endDate: "15 Nov",
        year: "2026",
        price: 179,
        totalSlots: 12,
        minimumSlots: 8,
        bookedSlots: 6
      },
      {
        id: "jogja-dec-18",
        startDate: "18 Dec",
        endDate: "21 Dec",
        year: "2026",
        price: 179,
        totalSlots: 12,
        minimumSlots: 8,
        bookedSlots: 9
      }
    ]
  },
  {
    id: "motogp-sepang",
    title: "MotoGP Sepang GP Weekend",
    tagline: "A sample race-weekend itinerary based around Sepang International Circuit.",
    location: "Sepang International Circuit, Selangor, Malaysia",
    description: "This sample four-day plan is built around practice, qualifying, and race day at Sepang, with time for Kuala Lumpur food stops. Race dates, ticket categories, paddock access, transport, and accommodation depend on the event year and must be confirmed before booking.",
    image: "/images/destinations/sports/motogp-sepang.jpg",
    rating: 4.9,
    reviewsCount: 78,
    price: 499,
    tags: ["🏁 MotoGP", "🇲🇾 Malaysia", "🔥 Race Weekend"],
    vibe: "Sports Fan",
    vibeIcon: "🏁",
    whatToBring: [
      "Earplugs (trust us, you'll need them!)",
      "Sunscreen & cap for open grandstands",
      "Light rain jacket (Sepang weather is unpredictable)",
      "Portable charger for all the race-day content",
      "Team merch or national flag for the vibe",
      "Comfortable walking shoes for the circuit grounds"
    ],
    highlights: [
      "Grandstand seat for the full MotoGP race day (Sunday)",
      "Paddock & pit lane walk access on Saturday",
      "Friday free practice + Saturday qualifying sessions",
      "Kuala Lumpur night market food crawl with the crew"
    ],
    itinerary: [
      {
        day: 1,
        title: "Touch Down KL & Sepang Circuit Orientation",
        details: "Land in Kuala Lumpur! We pick you up and check into our hotel near Sepang International Circuit. Evening welcome dinner with the crew, race weekend briefing, and a chill session planning our grandstand strategy for the big day."
      },
      {
        day: 2,
        title: "Friday Practice Day at Sepang",
        details: "First engines fire up! We head to the circuit for Moto3, Moto2, and MotoGP free practice sessions. Feel the speed up close, explore the fan zones, grab merch, and soak in the paddock atmosphere. Post-session group dinner at a local mamak spot."
      },
      {
        day: 3,
        title: "Saturday Qualifying & Paddock Walk",
        details: "Qualifying day — watch riders push for pole position in every class! Our package includes paddock walk access so you can get closer to the teams and bikes. Evening is free for optional KL city exploration or rest up for race day."
      },
      {
        day: 4,
        title: "RACE DAY — Malaysian Grand Prix! 🏁",
        details: "THE main event! Grandstand seats locked in, engines at full song, and 44 laps of pure chaos. Cheer with the crew, witness the podium ceremony live, then celebrate (or commiserate) at our post-race dinner before airport drops the next morning."
      }
    ],
    openTrips: [
      {
        id: "sepang-oct-24",
        startDate: "24 Oct",
        endDate: "27 Oct",
        year: "2026",
        price: 499,
        totalSlots: 12,
        minimumSlots: 8,
        bookedSlots: 11
      },
      {
        id: "sepang-nov-07",
        startDate: "07 Nov",
        endDate: "10 Nov",
        year: "2026",
        price: 499,
        totalSlots: 12,
        minimumSlots: 8,
        bookedSlots: 5
      }
    ]
  },
  {
    id: "motogp-mandalika",
    title: "MotoGP Mandalika GP Weekend",
    tagline: "A sample race-weekend itinerary near Lombok’s Mandalika circuit.",
    location: "Mandalika International Street Circuit, Lombok, Indonesia",
    description: "This sample four-day plan combines the Mandalika race weekend with time around Kuta Lombok. Race dates, ticket categories, circuit transfers, and accommodation vary by event year; confirm what is included with the operator before booking.",
    image: "/images/destinations/sports/motogp-mandalika.jpg",
    rating: 4.8,
    reviewsCount: 94,
    price: 449,
    tags: ["🏁 MotoGP", "🇮🇩 Indonesia", "🏝️ Lombok"],
    vibe: "Sports Fan",
    vibeIcon: "🏁",
    whatToBring: [
      "Earplugs and sun protection (open-air circuit!)",
      "Swimwear for Kuta Lombok beach sessions",
      "Indonesia team merch or rider flags",
      "Reusable water bottle (it gets HOT)",
      "Power bank for race-day photos and clips",
      "Cash for local warung food and souvenirs"
    ],
    highlights: [
      "Grandstand seat for the full MotoGP race on Sunday",
      "Paddock walk & fan zone access on Saturday",
      "Friday practice and Saturday qualifying sessions",
      "Beach sunset session at Kuta Lombok with the crew"
    ],
    itinerary: [
      {
        day: 1,
        title: "Welcome to Lombok & Beach Crew Meetup",
        details: "Arrive at Lombok International Airport! Transfer to our beachside accommodation near Kuta Lombok. Welcome dinner, race weekend briefing, and a sunset chill on the sand to meet your fellow MotoGP squad before the action begins."
      },
      {
        day: 2,
        title: "Friday Practice — First Roar at Mandalika",
        details: "Circuit day one! Shuttle to Mandalika International Street Circuit for Moto3, Moto2, and MotoGP free practice. Explore the fan zones, snap pics with the Lombok coastline backdrop, and grab official GP merch. Evening local seafood BBQ with the crew."
      },
      {
        day: 3,
        title: "Saturday Qualifying & Paddock Walk",
        details: "Qualifying day at Mandalika — watch riders battle for grid position with the ocean on one side and volcanoes on the other. Paddock walk included! Afternoon free for optional surf lesson or scooter ride around south Lombok."
      },
      {
        day: 4,
        title: "RACE DAY — Indonesian Grand Prix! 🏁",
        details: "The moment we've been waiting for! Your grandstand seat is ready for 44 laps of home-soil MotoGP madness. Scream, cheer, film the flybys, and witness the podium ceremony. Post-race celebration dinner before transfers back to the airport."
      }
    ],
    openTrips: [
      {
        id: "mandalika-oct-17",
        startDate: "17 Oct",
        endDate: "20 Oct",
        year: "2026",
        price: 449,
        totalSlots: 12,
        minimumSlots: 8,
        bookedSlots: 10
      },
      {
        id: "mandalika-oct-31",
        startDate: "31 Oct",
        endDate: "03 Nov",
        year: "2026",
        price: 449,
        totalSlots: 12,
        minimumSlots: 8,
        bookedSlots: 8
      }
    ]
  }
];

// Helper functions
export function getDestinationById(id: string): Destination | undefined {
  return destinations.find((d) => d.id === id);
}

export function getOpenTripById(tripId: string): { destination: Destination; trip: OpenTrip } | undefined {
  for (const dest of destinations) {
    const trip = dest.openTrips.find((t) => t.id === tripId);
    if (trip) {
      return { destination: dest, trip };
    }
  }
  return undefined;
}
