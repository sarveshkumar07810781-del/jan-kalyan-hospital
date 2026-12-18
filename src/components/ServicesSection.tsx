import {
  Ambulance,
  ArrowRight,
  BedDouble,
  HeartPulse,
  ScanLine,
  Stethoscope,
  Zap,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { MEDICAL_SERVICES } from '../data/hospitalData';

interface ServicesSectionProps {
  onSelectService: (department: string) => void;
}

const SERVICE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  'emergency-trauma': Ambulance,
  'general-opd-surgery': Stethoscope,
  'digital-xray-lab': ScanLine,
  'oxygen-critical-care': HeartPulse,
  'rooms-general-wards': BedDouble,
  'power-backup-pharmacy': Zap,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-teal-700">Clinical Departments &amp; Support</p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
            Our Medical Services &amp; Facilities
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Essential emergency, diagnostic, surgical, and inpatient services available under one
            roof for families across Bassdalla, Punhana, and District Nuh.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MEDICAL_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Stethoscope;
            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-teal-600/50 hover:bg-teal-50/25"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-colors duration-150 group-hover:bg-teal-700 group-hover:text-white"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold text-slate-400 tabular-nums">
                      {service.number} · {service.highlight}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-lg font-bold tracking-tight text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.departmentOption)}
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors duration-150 hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 whitespace-nowrap"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
