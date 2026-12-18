import { PhoneCall } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/hospitalData';

export function Navbar() {
  const emergencyWaUrl = buildWhatsAppUrl(
    'Hello Jan Kalyan Hospital (Punhana), I need urgent 24x7 emergency / medical assistance.'
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Emblem */}
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2.5 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white shadow-xs sm:h-9 sm:w-9"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-current"
              role="img"
              aria-hidden="true"
            >
              <path d="M9.5 3.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V9.5h6a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-6v6a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-6h-6a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h6V3.5Z" />
            </svg>
          </span>
          <span className="font-display truncate text-xs font-bold tracking-tight text-teal-950 sm:text-sm md:text-base whitespace-nowrap">
            JAN KALYAN HOSPITAL — PUNHANA
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex"
        >
          <a
            href="#services"
            className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors duration-150 hover:text-teal-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Services
          </a>
          <a
            href="#doctor-standards"
            className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors duration-150 hover:text-teal-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Doctor &amp; Care
          </a>
          <a
            href="#appointment"
            className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors duration-150 hover:text-teal-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            OPD Booking
          </a>
          <a
            href="#location"
            className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors duration-150 hover:text-teal-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Location
          </a>
        </nav>

        {/* Zone 3: Primary Emergency & WhatsApp Action */}
        <div className="shrink-0">
          <a
            href={emergencyWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:px-4 sm:text-sm whitespace-nowrap shrink-0"
          >
            <span
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-red-600 text-white"
              aria-hidden="true"
            >
              <PhoneCall className="h-3 w-3" />
            </span>
            <span className="whitespace-nowrap">24x7 Emergency &amp; WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
