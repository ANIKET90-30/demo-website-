export interface TrainingZone {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  equipment: string;
  image?: string;
  aspectClass?: string;
}

export interface BatchSlot {
  id: string;
  shift: 'morning' | 'evening';
  timeRange: string;
  label: string;
  focus: string;
  coach: string;
  intensity: string;
  spotsLeft: number;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  durationLabel: string;
  months: number;
  priceInr: number;
  savingsText: string;
  featured?: boolean;
  summary: string;
  perks: string[];
}

export interface MemberOutcome {
  id: string;
  name: string;
  context: string;
  timeframe: string;
  metric: string;
  quote: string;
}

export type BookingKind = 'trial' | 'day-pass' | 'subscription' | 'pt-session';

export type PaymentMethod = 'upi' | 'card' | 'netbanking';

export interface GymBooking {
  id: string;
  createdAt: string;
  kind: BookingKind;
  itemTitle: string;
  amountInr: number;
  memberName: string;
  phone: string;
  email?: string;
  preferredDate: string;
  batchId: string;
  batchLabel: string;
  goal: string;
  includePtAddon: boolean;
  paymentStatus: 'free' | 'pending' | 'paid';
  paymentMethod?: PaymentMethod;
  transactionId?: string;
  channel: 'online' | 'whatsapp';
}

export const STUDIO_INFO = {
  name: 'FitCore Studio',
  city: 'Azamgarh',
  state: 'Uttar Pradesh',
  addressLine1: 'Bhwarnath Road, Kartalpur Tiraha',
  addressLine2: 'Azamgarh, Uttar Pradesh 276001',
  coordinates: {
    lat: 26.083371,
    lng: 83.1728619,
    display: '26.0834° N, 83.1729° E',
  },
  mapsUrl: 'https://maps.app.goo.gl/T8BxpiJcc6iv1rsY9',
  phoneDisplay: '+91 63949 09422',
  whatsappNumber: '916394909422',
  upiId: 'fitcorestudio.azm@okaxis',
  rating: '4.6',
  hours: {
    weekdays: 'Monday – Saturday',
    morning: '5:30 AM – 11:00 AM',
    evening: '5:30 PM – 11:00 PM',
    middayReset: '11:00 AM – 5:30 PM',
    sunday: 'Closed',
  },
} as const;

export const HERO_IMAGE = '/src/assets/images/hero_fitcore_gym_1797571926582.jpg';

export const TRAINING_ZONES: TrainingZone[] = [
  {
    id: 'strength',
    number: '01.',
    title: 'Strength & Free Weights',
    subtitle: 'Calibrated Barbells · Squat Racks · Dumbbell Floor',
    description:
      'Dedicated power racks, Olympic lifting platforms, and heavy dumbbell runs up to 50 kg built for progressive overload and compound training.',
    equipment: 'Power Racks · 20kg Olympic Bars · Cast Iron & Bumper Plates',
    image: '/src/assets/images/zone_strength_floor_1797571926066.jpg',
  },
  {
    id: 'conditioning',
    number: '02.',
    title: 'Functional Turf & Conditioning',
    subtitle: 'Sprint Lane · Kettlebells · Ergometers',
    description:
      'High-density turf track equipped with weighted sleds, battle ropes, rowing ergs, and pull-up rigs for athletic endurance and fat loss.',
    equipment: 'Sled Turf · Competition Kettlebells · Concept Rowers',
    image: '/src/assets/images/zone_functional_turf_1797571927452.jpg',
  },
  {
    id: 'coaching',
    number: '03.',
    title: '1-on-1 Personal Coaching',
    subtitle: 'Form Correction · Custom Splits · Weekly Check-ins',
    description:
      'Structured programming paired with hands-on floor supervision, biomechanics cues, and realistic Indian nutrition guidance tailored to your schedule.',
    equipment: 'Dedicated Coach · Weekly Body Check-in · Macro Blueprint',
    image: '/src/assets/images/coach_personal_training_1797571925053.jpg',
  },
  {
    id: 'recovery',
    number: '04.',
    title: 'Mobility & Core Reset',
    subtitle: 'Post-Lift Decompression · Joint Health · Guided Warmups',
    description:
      'Structured warmup protocols, resistance bands, foam rollers, and core stability circuits designed to keep joints resilient across every training cycle.',
    equipment: 'Decompression Mats · Resistance Bands · Core Rig',
  },
];

export const BATCH_TIMINGS: BatchSlot[] = [
  {
    id: 'm-early',
    shift: 'morning',
    timeRange: '05:30 – 07:00 AM',
    label: 'Early Iron & Mobility',
    focus: 'Compound Lifts & Joint Prep',
    coach: 'Vikram Singh',
    intensity: 'Moderate–High',
    spotsLeft: 6,
  },
  {
    id: 'm-foundations',
    shift: 'morning',
    timeRange: '07:00 – 08:30 AM',
    label: 'Strength Foundations',
    focus: 'Barbell Squat, Press & Pull',
    coach: 'Aman Yadav',
    intensity: 'High',
    spotsLeft: 4,
  },
  {
    id: 'm-hypertrophy',
    shift: 'morning',
    timeRange: '08:30 – 10:00 AM',
    label: 'Hypertrophy & Ladies Batch',
    focus: 'Lean Tone & Guided Form',
    coach: 'Priya Verma',
    intensity: 'Moderate',
    spotsLeft: 7,
  },
  {
    id: 'm-open',
    shift: 'morning',
    timeRange: '10:00 – 11:00 AM',
    label: 'Morning Open Floor',
    focus: 'Self-Paced Split & Cardio',
    coach: 'Floor Coach On Duty',
    intensity: 'Custom',
    spotsLeft: 10,
  },
  {
    id: 'e-conditioning',
    shift: 'evening',
    timeRange: '05:30 – 07:00 PM',
    label: 'Functional Conditioning',
    focus: 'Turf Sleds, Kettlebells & Core',
    coach: 'Vikram Singh',
    intensity: 'High',
    spotsLeft: 5,
  },
  {
    id: 'e-peak',
    shift: 'evening',
    timeRange: '07:00 – 08:30 PM',
    label: 'Peak Strength & Barbell',
    focus: 'Progressive Overload Split',
    coach: 'Aman Yadav',
    intensity: 'High',
    spotsLeft: 3,
  },
  {
    id: 'e-fatloss',
    shift: 'evening',
    timeRange: '08:30 – 10:00 PM',
    label: 'Metabolic Circuit',
    focus: 'Fat Loss & Conditioning',
    coach: 'Rohit Tiwari',
    intensity: 'Moderate–High',
    spotsLeft: 6,
  },
  {
    id: 'e-late',
    shift: 'evening',
    timeRange: '10:00 – 11:00 PM',
    label: 'Late Evening Open Floor',
    focus: 'Uninterrupted Strength Floor',
    coach: 'Floor Coach On Duty',
    intensity: 'Custom',
    spotsLeft: 9,
  },
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly Flex',
    durationLabel: '1 Month',
    months: 1,
    priceInr: 1200,
    savingsText: 'Standard Monthly Rate',
    summary: 'Full access to strength floor, turf zone, and cardio bays in your preferred shift.',
    perks: [
      'Morning or evening shift floor access',
      'Initial movement & posture orientation',
      'Locker & hydration station access',
      'General floor trainer guidance',
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly Transform',
    durationLabel: '3 Months',
    months: 3,
    priceInr: 3200,
    savingsText: 'Save ₹400 vs Monthly',
    featured: true,
    summary: 'Built for a 12-week strength or body-recomposition block with structured tracking.',
    perks: [
      'Dual-shift access (Morning & Evening)',
      'Custom 12-week workout split chart',
      'Monthly body-composition check-ins',
      'Priority batch booking & WhatsApp support',
    ],
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly Pro',
    durationLabel: '6 Months',
    months: 6,
    priceInr: 5800,
    savingsText: 'Save ₹1,400 vs Monthly',
    summary: 'Sustained six-month progression with Indian macro meal framework and guest passes.',
    perks: [
      'All-hours Mon–Sat floor access',
      'Practical Indian diet & protein plan',
      '2 complimentary guest passes / month',
      '14-day membership freeze option',
    ],
  },
  {
    id: 'annual',
    name: 'Annual Founders',
    durationLabel: '12 Months',
    months: 12,
    priceInr: 10500,
    savingsText: 'Save ₹3,900 · Best Annual Rate',
    summary: 'Year-round commitment for serious lifters seeking consistent coaching continuity.',
    perks: [
      'Unrestricted Mon–Sat dual-shift access',
      '2 private 1-on-1 coaching assessments',
      'Quarterly program periodization updates',
      '30-day travel freeze & priority support',
    ],
  },
];

export const PT_ADDON_PRICE_INR = 2500;
export const DAY_PASS_PRICE_INR = 150;
export const PT_TRIAL_PRICE_INR = 500;

export const MEMBER_OUTCOMES: MemberOutcome[] = [
  {
    id: 'out-1',
    name: 'Raghavendra Pratap',
    context: 'Software Engineer · Kartalpur',
    timeframe: '16 Weeks · 7:00 PM Batch',
    metric: '-9.4 kg Fat Mass · +25 kg Deadlift',
    quote:
      'Before joining FitCore Studio I was skipping workouts from lower-back stiffness. Coach Aman fixed my hinge mechanics in week one and kept me accountable.',
  },
  {
    id: 'out-2',
    name: 'Ananya Srivastava',
    context: 'Postgraduate Student · Civil Lines',
    timeframe: '12 Weeks · 8:30 AM Batch',
    metric: '+18% Upper-Body Strength · Zero Knee Pain',
    quote:
      'The morning batch feels disciplined and welcoming. Having real coaching on dumbbell technique instead of random cardio changed everything for me.',
  },
  {
    id: 'out-3',
    name: 'Mohit Chaturvedi',
    context: 'Business Owner · Bhwarnath Road',
    timeframe: '6 Months · 5:30 AM Batch',
    metric: '-11 cm Waist · 5-Day Consistency',
    quote:
      'Opening at 5:30 AM lets me finish heavy lifting before opening my shop at 9. Clean racks, no waiting for benches, and straightforward guidance.',
  },
];

export interface StudioLiveStatus {
  isOpen: boolean;
  headline: string;
  subline: string;
  istTimeFormatted: string;
}

export function getStudioLiveStatus(now: Date = new Date()): StudioLiveStatus {
  // Compute current date/time in Asia/Kolkata (IST, UTC+5:30)
  const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  const istDate = new Date(istString);
  const day = istDate.getDay(); // 0 = Sunday
  const minutes = istDate.getHours() * 60 + istDate.getMinutes();

  const istTimeFormatted = now.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  if (day === 0) {
    return {
      isOpen: false,
      headline: 'Closed Today (Sunday)',
      subline: 'Reopens Monday at 5:30 AM IST',
      istTimeFormatted,
    };
  }

  const morningStart = 5 * 60 + 30; // 330
  const morningEnd = 11 * 60; // 660
  const eveningStart = 17 * 60 + 30; // 1050
  const eveningEnd = 23 * 60; // 1380

  if (minutes >= morningStart && minutes < morningEnd) {
    return {
      isOpen: true,
      headline: 'Open Now · Morning Shift',
      subline: 'Floor open until 11:00 AM IST',
      istTimeFormatted,
    };
  }

  if (minutes >= morningEnd && minutes < eveningStart) {
    return {
      isOpen: false,
      headline: 'Midday Reset Window',
      subline: 'Evening shift opens at 5:30 PM IST',
      istTimeFormatted,
    };
  }

  if (minutes >= eveningStart && minutes < eveningEnd) {
    return {
      isOpen: true,
      headline: 'Open Now · Evening Shift',
      subline: 'Floor open until 11:00 PM IST',
      istTimeFormatted,
    };
  }

  return {
    isOpen: false,
    headline: 'Closed for the Night',
    subline: day === 6 && minutes >= eveningEnd
      ? 'Closed Sunday · Reopens Monday 5:30 AM IST'
      : 'Opens at 5:30 AM IST',
    istTimeFormatted,
  };
}

export function getNextOpenDateIso(): string {
  const d = new Date();
  // If Sunday (0), advance to Monday
  if (d.getDay() === 0) {
    d.setDate(d.getDate() + 1);
  }
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function isSundayDate(dateIso: string): boolean {
  if (!dateIso) return false;
  const parts = dateIso.split('-').map(Number);
  if (parts.length !== 3) return false;
  const localDate = new Date(parts[0], parts[1] - 1, parts[2]);
  return localDate.getDay() === 0;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function generateBookingRef(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `FC-AZM-${code}`;
}

export function generateTransactionRef(): string {
  const num = Math.floor(10000000 + Math.random() * 90000000);
  return `PAY-FC-${num}`;
}

export function buildWhatsAppMessage(params: {
  bookingRef?: string;
  memberName: string;
  phone: string;
  itemTitle: string;
  preferredDate: string;
  batchLabel: string;
  goal: string;
  amountInr: number;
  paymentStatus: 'free' | 'pending' | 'paid';
  transactionId?: string;
}): string {
  const lines = [
    `*FitCore Studio — Booking Request*`,
    params.bookingRef ? `Booking ID: ${params.bookingRef}` : null,
    `Name: ${params.memberName || 'Guest Member'}`,
    `Phone: ${params.phone || 'Not provided'}`,
    `Selection: ${params.itemTitle}`,
    `Preferred Date: ${params.preferredDate}`,
    `Batch Timing: ${params.batchLabel}`,
    `Fitness Goal: ${params.goal}`,
    `Fee: ${params.amountInr === 0 ? 'Free Trial (₹0)' : formatInr(params.amountInr)}`,
    `Status: ${
      params.paymentStatus === 'paid'
        ? `Paid Online (${params.transactionId || 'Verified'})`
        : params.paymentStatus === 'free'
          ? 'Trial Reservation'
          : 'Pay at Desk / UPI on WhatsApp'
    }`,
    `Location: Bhwarnath Road, Kartalpur Tiraha, Azamgarh`,
  ].filter(Boolean);

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
