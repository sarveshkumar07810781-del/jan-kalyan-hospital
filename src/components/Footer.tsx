import { Clock, MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import {
  HOSPITAL_PHONE_DISPLAY,
  HOSPITAL_PHONE_TEL,
  buildWhatsAppUrl,
} from '../data/hospitalData';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Jan Kalyan Hospital (Punhana), I would like to inquire about hospital services.'
  );

  return (
    <footer id="location" className="bg-slate-900 text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Hospital Brand & Summary */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 text-white">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-600 text-white"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                  role="img"
                  aria-hidden="true"
                >
                  <path d="M9.5 3.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V9.5h6a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-6v6a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-6h-6a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h6V3.5Z" />
                </svg>
              </span>
              <span className="font-display text-base font-bold tracking-tight">
                JAN KALYAN HOSPITAL — PUNHANA
              </span>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Trusted 24x7 Healthcare, Emergency &amp; Surgical Care led by Dr. Kishan Chand
              (B.A.M.S. General Physician &amp; Surgeon, Regd. No. 23746).
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={HOSPITAL_PHONE_TEL}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 whitespace-nowrap"
              >
                <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Call {HOSPITAL_PHONE_DISPLAY}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp {HOSPITAL_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Exact Location & Hours */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7">
            <div>
              <h3 className="font-display text-sm font-semibold text-white">Hospital Address</h3>
              <div className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <address className="not-italic">
                  Punhana-Hodal Road, Opposite Kamal Hall, Near Aijaz Ki Kothi / Old Jurhara Bus
                  Stand, Bassdalla, Punhana, Haryana 122508
                </address>
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-white">
                Visiting &amp; Emergency Hours
              </h3>
              <div className="mt-3 flex items-start gap-2.5 text-sm text-slate-300">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Open 24 Hours (Mon–Sun)</p>
                  <p className="mt-1 text-slate-400">
                    24x7 Emergency, Trauma, Oxygen &amp; Pharmacy Support
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
                <a href="#services" className="hover:text-white">
                  Medical Services
                </a>
                <a href="#doctor-standards" className="hover:text-white">
                  Chief Doctor
                </a>
                <a href="#appointment" className="hover:text-white">
                  Book OPD
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Jan Kalyan Hospital, Bassdalla, Punhana. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">District Nuh, Haryana 122508</p>
        </div>
      </div>
    </footer>
  );
}
