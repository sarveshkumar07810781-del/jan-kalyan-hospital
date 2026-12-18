export const HOSPITAL_PHONE_DISPLAY = '+91 94164 44959';
export const HOSPITAL_PHONE_TEL = 'tel:+919416444959';
export const HOSPITAL_WHATSAPP_NUMBER = '919416444959';
export const HOSPITAL_WHATSAPP_BASE = `https://wa.me/${HOSPITAL_WHATSAPP_NUMBER}`;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return HOSPITAL_WHATSAPP_BASE;
  }
  return `${HOSPITAL_WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export interface MedicalServiceItem {
  id: string;
  number: string;
  title: string;
  departmentOption: string;
  description: string;
  highlight: string;
}

export const MEDICAL_SERVICES: MedicalServiceItem[] = [
  {
    id: 'emergency-trauma',
    number: '01',
    title: '24x7 Emergency & Trauma Care',
    departmentOption: '24x7 Emergency & Trauma Care',
    description:
      'Immediate stabilization for accidents, fractures, acute medical emergencies, and trauma cases at any hour of day or night.',
    highlight: 'Round-the-clock triage',
  },
  {
    id: 'general-opd-surgery',
    number: '02',
    title: 'General Physician & Surgery OPD',
    departmentOption: 'General Physician & Surgery OPD',
    description:
      'Comprehensive outpatient consultations, fever and infection management, minor surgical procedures, and post-operative follow-ups.',
    highlight: 'Led by Dr. Kishan Chand',
  },
  {
    id: 'digital-xray-lab',
    number: '03',
    title: 'Digital X-Ray & Diagnostic Lab',
    departmentOption: 'Digital X-Ray & Diagnostic Lab',
    description:
      'Fast, accurate in-house digital radiography and essential blood and pathology testing for timely diagnosis without outside travel.',
    highlight: 'Same-day reports',
  },
  {
    id: 'oxygen-critical-care',
    number: '04',
    title: 'Oxygen & Critical Care Support',
    departmentOption: 'Oxygen & Critical Care Support',
    description:
      'Dedicated oxygen therapy, continuous vital monitoring, and critical stabilization beds for respiratory and acute care patients.',
    highlight: 'Continuous monitoring',
  },
  {
    id: 'rooms-general-wards',
    number: '05',
    title: 'Private Rooms & General Wards',
    departmentOption: 'Private Rooms & General Wards',
    description:
      'Clean, well-ventilated private rooms and attentive general wards designed for patient comfort and family peace of mind.',
    highlight: 'Sanitized daily',
  },
  {
    id: 'power-backup-pharmacy',
    number: '06',
    title: '24-Hour Power Backup & Pharmacy',
    departmentOption: '24-Hour Power Backup & Pharmacy',
    description:
      'Uninterrupted generator power for all medical equipment alongside an on-site pharmacy stocked with prescribed medicines.',
    highlight: 'Zero-interruption care',
  },
];

export const CARE_STANDARDS = [
  {
    title: 'Dr. Kishan Chand (Regd. No. 23746)',
    description:
      'B.A.M.S. General Physician & Surgeon providing ethical, evidence-based diagnosis and compassionate treatment for every age group.',
  },
  {
    title: 'Wheelchair-Accessible Entrance & Parking',
    description:
      'Step-free ramp access from Punhana-Hodal Road and convenient on-site parking for ambulances and family vehicles.',
  },
  {
    title: 'Hygienic Patient Wards',
    description:
      'Strict sanitization schedules, fresh linens, and clean recovery bays maintained across both private rooms and general wards.',
  },
  {
    title: 'Affordable Family Care',
    description:
      'Transparent, reasonable consultation and diagnostic fees tailored so Punhana and Nuh families receive dependable care close to home.',
  },
];
