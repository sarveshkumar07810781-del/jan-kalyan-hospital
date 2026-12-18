import { Calendar, CheckCircle2, MessageCircle, PhoneCall } from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  HOSPITAL_PHONE_DISPLAY,
  HOSPITAL_PHONE_TEL,
  MEDICAL_SERVICES,
  buildWhatsAppUrl,
} from '../data/hospitalData';

interface AppointmentSectionProps {
  selectedDepartment: string;
  onDepartmentChange: (department: string) => void;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function AppointmentSection({
  selectedDepartment,
  onDepartmentChange,
}: AppointmentSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState(getTodayIsoDate);
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    phone: string;
    department: string;
    date: string;
  } | null>(null);

  const waTriggerRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (submittedUrl && waTriggerRef.current) {
      waTriggerRef.current.click();
    }
  }, [submittedUrl]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const normalizedPhone = phone.replace(/[^\d+]/g, '');
    const digitsOnly = normalizedPhone.replace(/\D/g, '');
    const trimmedDept = selectedDepartment.trim();

    if (trimmedName.length < 2) {
      setError('Please enter the patient’s full name.');
      return;
    }

    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!trimmedDept) {
      setError('Please select a department or enter a symptom.');
      return;
    }

    if (!preferredDate) {
      setError('Please choose a preferred consultation date.');
      return;
    }

    setError(null);

    const formattedDate = new Date(`${preferredDate}T00:00:00`).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const message = [
      'Hello Jan Kalyan Hospital (Punhana),',
      'I would like to book an OPD / Consultation Appointment:',
      `• Patient Name: ${trimmedName}`,
      `• Phone: ${phone.trim()}`,
      `• Department / Symptom: ${trimmedDept}`,
      `• Preferred Date: ${formattedDate}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(message);
    setSubmittedSummary({
      name: trimmedName,
      phone: phone.trim(),
      department: trimmedDept,
      date: formattedDate,
    });
    setSubmittedUrl(waUrl);
  }

  const departmentChoices = [
    ...MEDICAL_SERVICES.map((s) => s.departmentOption),
    'Fever / Seasonal Illness',
    'Injury / Wound Dressing',
    'General Health Checkup',
  ];

  return (
    <section id="appointment" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Booking Guidance */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-teal-700">Fast WhatsApp Confirmation</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
              Online OPD &amp; Consultation Appointment
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Skip waiting queues. Fill in your basic details to open WhatsApp directly with your
              appointment request pre-filled for our hospital desk.
            </p>

            <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">Open 24 Hours (Monday – Sunday)</p>
                  <p className="mt-0.5">
                    Daily OPD consultations and 24x7 emergency admissions in Bassdalla, Punhana.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">Urgent Medical Emergency?</p>
                  <p className="mt-0.5">
                    For critical trauma, chest pain, or breathing difficulty, call{' '}
                    <a
                      href={HOSPITAL_PHONE_TEL}
                      className="font-semibold text-teal-800 underline underline-offset-2 hover:text-teal-950 tabular-nums"
                    >
                      {HOSPITAL_PHONE_DISPLAY}
                    </a>{' '}
                    immediately.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Appointment Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="patient-name"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Patient Name
                  </label>
                  <input
                    id="patient-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (submittedUrl) setSubmittedUrl(null);
                    }}
                    placeholder="e.g. Rajesh Kumar"
                    className="mt-1.5 block min-h-11 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="patient-phone"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Phone Number
                  </label>
                  <input
                    id="patient-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (submittedUrl) setSubmittedUrl(null);
                    }}
                    placeholder="e.g. 98123 45678"
                    className="mt-1.5 block min-h-11 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="patient-department"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Department / Symptom
                  </label>
                  <select
                    id="patient-department"
                    name="department"
                    value={selectedDepartment}
                    onChange={(e) => {
                      onDepartmentChange(e.target.value);
                      if (submittedUrl) setSubmittedUrl(null);
                    }}
                    className="mt-1.5 block min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none"
                  >
                    {departmentChoices.map((choice) => (
                      <option key={choice} value={choice}>
                        {choice}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="preferred-date"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="preferred-date"
                    name="preferredDate"
                    type="date"
                    min={getTodayIsoDate()}
                    required
                    value={preferredDate}
                    onChange={(e) => {
                      setPreferredDate(e.target.value);
                      if (submittedUrl) setSubmittedUrl(null);
                    }}
                    className="mt-1.5 block min-h-11 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 tabular-nums focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:text-base"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Send Appointment Request via WhatsApp</span>
              </button>
            </form>

            {/* Hidden anchor triggered cleanly without window.open */}
            <a
              ref={waTriggerRef}
              href={submittedUrl ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="sr-only"
              tabIndex={-1}
              aria-hidden="true"
            >
              Launch WhatsApp
            </a>

            {submittedUrl && submittedSummary && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">
                      Appointment message prepared for {submittedSummary.name}
                    </p>
                    <p className="mt-1 text-emerald-900/90">
                      {submittedSummary.department} · {submittedSummary.date} ·{' '}
                      <span className="tabular-nums">{submittedSummary.phone}</span>
                    </p>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-emerald-800"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Open WhatsApp Chat Now</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
