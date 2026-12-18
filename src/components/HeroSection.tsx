import { MessageCircle, PhoneCall, ShieldCheck, Star } from 'lucide-react';
import {
  HOSPITAL_PHONE_DISPLAY,
  HOSPITAL_PHONE_TEL,
  buildWhatsAppUrl,
} from '../data/hospitalData';

export function HeroSection() {
  const bookingWaUrl = buildWhatsAppUrl(
    'Hello Jan Kalyan Hospital (Punhana), I would like to book an appointment with Dr. Kishan Chand.'
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-teal-50/70 via-white to-white pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Proposition & Actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2 text-sm font-semibold text-teal-800">
              <Star className="h-4 w-4 fill-amber-500 text-amber-500 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">4.5 ★ Rated on Google • Open 24 Hours</span>
            </div>

            <h1 className="font-display max-w-2xl text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.12] font-bold tracking-tight text-slate-900 text-balance">
              Trusted 24x7 Healthcare, Emergency &amp; Surgical Care in Punhana
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Led by <strong className="font-semibold text-slate-900">Dr. Kishan Chand</strong>{' '}
              (B.A.M.S. General Physician &amp; Surgeon) — Dedicated Medical Care for Punhana &amp;
              Nuh Families
            </p>

            {/* Primary & Secondary Call-to-Action Buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={bookingWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:text-base whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Book Appointment on WhatsApp</span>
              </a>

              <a
                href={HOSPITAL_PHONE_TEL}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-teal-700/25 bg-white px-6 py-3 text-sm font-semibold text-teal-900 transition-colors duration-150 hover:border-teal-700 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:text-base whitespace-nowrap shrink-0"
              >
                <PhoneCall className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                <span>Call 24x7 Helpline</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 tabular-nums">
                <ShieldCheck className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                Helpline: {HOSPITAL_PHONE_DISPLAY}
              </span>
              <span aria-hidden="true">·</span>
              <span>Bassdalla, Punhana, Dist. Nuh, Haryana</span>
            </div>
          </div>

          {/* Right Column: Clinical Care Environment Image */}
          <div className="lg:col-span-5">
            <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-teal-800 to-emerald-700 sm:h-88 lg:h-full lg:min-h-[380px]">
              <img
                src="/src/assets/images/hygienic_patient_ward_1797585619688.jpg"
                alt="Clean, well-lit patient care ward with oxygen support and attentive medical staff at Jan Kalyan Hospital, Punhana"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-right"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                <p className="text-xs font-medium tracking-wide text-emerald-200">
                  Bassdalla · Punhana-Hodal Road
                </p>
                <p className="font-display mt-1 text-lg font-semibold leading-snug">
                  24-Hour Patient Care, Oxygen Support &amp; Hygienic Wards
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust & Facility Strip */}
        <div className="mt-10 grid grid-cols-2 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white sm:mt-12 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          <div className="p-5 sm:p-6">
            <p className="font-display text-xl font-bold text-teal-800 tabular-nums sm:text-2xl">
              24x7
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">Emergency &amp; Trauma Care</p>
          </div>
          <div className="border-l border-slate-200 p-5 sm:p-6 lg:border-l-0">
            <p className="font-display text-xl font-bold text-teal-800 sm:text-2xl">B.A.M.S.</p>
            <p className="mt-1 text-sm font-medium text-slate-700">General Physician &amp; Surgeon</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-display text-xl font-bold text-teal-800 sm:text-2xl">
              Digital X-Ray
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">On-Site Diagnostic Lab</p>
          </div>
          <div className="border-l border-slate-200 p-5 sm:p-6 lg:border-l-0">
            <p className="font-display text-xl font-bold text-teal-800 tabular-nums sm:text-2xl">
              4.5 ★
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">Verified Patient Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}
