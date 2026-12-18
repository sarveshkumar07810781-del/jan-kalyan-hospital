import { Accessibility, Award, HeartHandshake, PhoneCall, Sparkles, Stethoscope } from 'lucide-react';
import {
  CARE_STANDARDS,
  HOSPITAL_PHONE_DISPLAY,
  HOSPITAL_PHONE_TEL,
} from '../data/hospitalData';

const STANDARD_ICONS = [Award, Accessibility, Sparkles, HeartHandshake];

export function DoctorCareSection() {
  return (
    <section
      id="doctor-standards"
      className="border-y border-slate-200 bg-slate-50/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Chief Doctor Credential Dossier */}
          <div className="rounded-2xl border border-teal-800/15 bg-white p-7 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-4">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white"
                aria-hidden="true"
              >
                <Stethoscope className="h-7 w-7" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-emerald-700">
                  Chief Physician &amp; Surgeon
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  Dr. Kishan Chand
                </h3>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-y border-slate-100 py-5 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-slate-500">Qualification</span>
                <span className="font-semibold text-slate-900">
                  B.A.M.S. General Physician &amp; Surgeon
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-slate-500">Medical Registration</span>
                <span className="font-semibold text-teal-800 tabular-nums">Regd. No. 23746</span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-slate-500">Hospital Hours</span>
                <span className="font-semibold text-slate-900">Open 24 Hours (Mon–Sun)</span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-slate-500">Service Region</span>
                <span className="font-semibold text-slate-900">Punhana &amp; District Nuh</span>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-600">
              Committed to patient-first clinical ethics, accurate primary diagnosis, and timely
              surgical and emergency care for families across Bassdalla, Punhana, and surrounding
              villages.
            </p>

            <div className="mt-6">
              <a
                href={HOSPITAL_PHONE_TEL}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Direct Helpline: {HOSPITAL_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Care Standards */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-teal-700">Clinical Leadership &amp; Ethics</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              About Our Chief Doctor &amp; Care Standards
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Every aspect of Jan Kalyan Hospital is organized around safety, dignity, physical
              accessibility, and honest treatment guidance for local families.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {CARE_STANDARDS.map((item, idx) => {
                const Icon = STANDARD_ICONS[idx] ?? Award;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700"
                        aria-hidden="true"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
