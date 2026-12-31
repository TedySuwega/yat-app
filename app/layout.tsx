import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "YoloTrips | Small-group trips in Indonesia", template: "%s | YoloTrips" },
  description: "Explore sample small-group itineraries for Bali, Labuan Bajo, Mount Bromo, Yogyakarta, and MotoGP weekends.",
  keywords: "Indonesia small-group trips, Bali itinerary, Mount Bromo, Labuan Bajo, Yogyakarta, MotoGP Mandalika",
  authors: [{ name: "YoloTrips" }],
  openGraph: {
    type: "website",
    siteName: "YoloTrips",
    title: "YoloTrips | Small-group trips in Indonesia",
    description: "Browse sample small-group itineraries and trip dates across Indonesia.",
    images: [{ url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&h=630&q=80", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "YoloTrips | Small-group trips in Indonesia",
    description: "Browse sample small-group itineraries and trip dates across Indonesia.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${outfit.variable} h-full scroll-smooth antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-brand-sand font-sans text-brand-dark">
        <Navbar />
        <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
