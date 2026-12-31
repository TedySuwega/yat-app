import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-brand-dark text-white rounded-t-[2.5rem] mt-auto">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-12 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <Link href="/" className="font-display text-xl font-bold tracking-tight">
              YoloTrips
            </Link>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              Small-group trips around Indonesia, with the route and dates laid out before you book.
            </p>
          </div>
          <nav aria-label="Footer" className="flex gap-5 text-sm text-gray-300">
            <Link href="/" className="transition-colors hover:text-white">Destinations</Link>
            <Link href="/#open-trips" className="transition-colors hover:text-white">Trip dates</Link>
          </nav>
        </div>
        <div className="mt-8 border-t border-white/10 pt-5 text-xs text-gray-500">
          © {new Date().getFullYear()} YoloTrips
        </div>
      </div>
    </footer>
  );
}
