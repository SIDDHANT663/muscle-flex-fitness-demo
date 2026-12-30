import heroAthleteImg from '../assets/images/hero_athlete_strength_1798551062596.jpg';
import brandIntroImg from '../assets/images/editorial_brand_intro_1798551060095.jpg';
import strengthZoneImg from '../assets/images/training_strength_zone_1798551060943.jpg';
import cardioZoneImg from '../assets/images/training_cardio_zone_1798551063010.jpg';
import personalSessionImg from '../assets/images/training_personal_session_1798551062066.jpg';
import environmentWideImg from '../assets/images/environment_gym_wide_1798551063509.jpg';

export const BUSINESS_INFO = {
  brandShort: 'MUSCLE FLEX',
  brandFull: 'Muscle Flex Fitness Club',
  addressLine1: 'Shop No. 22, Ground Floor, Shivshakti Co-operative Housing Society',
  addressLine2: 'S.K. Bole Road, Agar Bazar, Prabhadevi',
  addressLine3: 'Mumbai, Maharashtra 400028',
  fullAddress:
    'Shop No. 22, Ground Floor, Shivshakti Co-operative Housing Society, S.K. Bole Road, Agar Bazar, Prabhadevi, Mumbai, Maharashtra 400028',
  neighborhood: 'Agar Bazar, Prabhadevi, Mumbai',
  phoneDisplay: '+91 93265 10792',
  phoneHref: 'tel:+919326510792',
  whatsappNumber: '919326510792',
  googleMapsUrl: 'https://maps.app.goo.gl/hMT8ThJfQpcB4eNQ9',
  hoursNotice: 'Contact the club directly for daily training timings.',
  demoCredit: 'Website concept by Sid Automations.',
} as const;

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello Muscle Flex Fitness Club, I would like to enquire about memberships and training sessions.';
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    message ?? defaultMsg
  )}`;
}

export const IMAGES = {
  heroAthlete: heroAthleteImg,
  brandIntro: brandIntroImg,
  strengthZone: strengthZoneImg,
  cardioZone: cardioZoneImg,
  personalSession: personalSessionImg,
  environmentWide: environmentWideImg,
} as const;

export interface TrainingOffering {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  focusPoints: string[];
  image: string;
  imageAlt: string;
}

export const TRAINING_OFFERINGS: TrainingOffering[] = [
  {
    index: '01',
    id: 'strength',
    title: 'STRENGTH TRAINING',
    subtitle: 'Foundational Iron & Progressive Overload',
    description:
      'A dedicated floor built for structured resistance work, compound lifts, and steady muscular progression without distraction.',
    focusPoints: [
      'Free weights and structured resistance stations',
      'Progressive overload and strength fundamentals',
      'Focused training floor designed for serious sessions',
    ],
    image: IMAGES.strengthZone,
    imageAlt: 'Strength training floor with matte black power racks and plates',
  },
  {
    index: '02',
    id: 'cardio',
    title: 'CARDIO TRAINING',
    subtitle: 'Endurance, Stamina & Conditioning',
    description:
      'Build cardiovascular capacity, active recovery, and sustained work output to support every training goal.',
    focusPoints: [
      'Dedicated aerobic and interval conditioning area',
      'Endurance development and metabolic conditioning',
      'Climate-controlled environment for consistent output',
    ],
    image: IMAGES.cardioZone,
    imageAlt: 'Cardio conditioning athlete sprinting on a dark curved treadmill',
  },
  {
    index: '03',
    id: 'personal',
    title: 'PERSONAL TRAINING',
    subtitle: 'One-on-One Guided Progression',
    description:
      'Individualized coaching tailored around your current baseline, movement quality, and long-term training consistency.',
    focusPoints: [
      'Structured one-on-one session scheduling',
      'Goal-aligned programming and accountability',
      'Form guidance for beginners and experienced lifters',
    ],
    image: IMAGES.personalSession,
    imageAlt: 'Personal training coaching session with barbell instruction',
  },
];

export interface ClubAmenity {
  id: string;
  title: string;
  category: string;
  description: string;
}

export const CLUB_AMENITIES: ClubAmenity[] = [
  {
    id: 'air-conditioning',
    title: 'Air Conditioning',
    category: 'Climate Comfort',
    description:
      'Temperature-controlled training environment designed for comfortable high-effort workouts throughout Mumbai seasons.',
  },
  {
    id: 'water-cooler',
    title: 'Water Cooler',
    category: 'Hydration Access',
    description:
      'Chilled drinking water available on the floor so you stay hydrated between sets without interrupting your routine.',
  },
  {
    id: 'wifi',
    title: 'Club Wi-Fi',
    category: 'Member Connectivity',
    description:
      'On-site wireless connectivity for logging training sessions, tracking workouts, and streaming your training playlists.',
  },
];

export interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  billingLabel: string;
  demoPriceInr: number;
  demoPriceFormatted: string;
  perMonthNote: string;
  tagline: string;
  featured?: boolean;
  category: 'membership' | 'personal-training';
  placeholderBenefits: string[];
  comparison: {
    strengthFloor: boolean;
    cardioZone: boolean;
    airConditioned: boolean;
    orientationEnquiry: boolean;
    personalCoaching: boolean;
    priorityScheduling: boolean;
  };
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    duration: '1 Month',
    billingLabel: 'Monthly billing',
    demoPriceInr: 2500,
    demoPriceFormatted: '₹2,500',
    perMonthNote: 'Flexible monthly access',
    tagline: 'Flexible entry for testing your routine and building initial training momentum.',
    category: 'membership',
    placeholderBenefits: [
      'Full access to strength training floor',
      'Cardio conditioning area access',
      'Air-conditioned facility, water cooler & Wi-Fi',
      'Initial floor orientation session',
    ],
    comparison: {
      strengthFloor: true,
      cardioZone: true,
      airConditioned: true,
      orientationEnquiry: true,
      personalCoaching: false,
      priorityScheduling: false,
    },
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    duration: '3 Months',
    billingLabel: '3-month cycle',
    demoPriceInr: 6500,
    demoPriceFormatted: '₹6,500',
    perMonthNote: 'Approx. ₹2,167 / month',
    tagline: 'Structured 90-day commitment window to establish measurable strength habits.',
    category: 'membership',
    placeholderBenefits: [
      'Full strength & cardio floor access',
      'Air-conditioned space, hydration & Wi-Fi',
      'Quarterly training check-in',
      'Eligibility for personal training add-ons',
    ],
    comparison: {
      strengthFloor: true,
      cardioZone: true,
      airConditioned: true,
      orientationEnquiry: true,
      personalCoaching: false,
      priorityScheduling: false,
    },
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly',
    duration: '6 Months',
    billingLabel: '6-month cycle',
    demoPriceInr: 11500,
    demoPriceFormatted: '₹11,500',
    perMonthNote: 'Approx. ₹1,917 / month',
    tagline: 'Sustained mid-year consistency built for real body-composition and strength cycles.',
    category: 'membership',
    placeholderBenefits: [
      'Uninterrupted strength & cardio access',
      'All club amenities included',
      'Periodic goal review consultation',
      'Priority scheduling for personal training',
    ],
    comparison: {
      strengthFloor: true,
      cardioZone: true,
      airConditioned: true,
      orientationEnquiry: true,
      personalCoaching: false,
      priorityScheduling: true,
    },
  },
  {
    id: 'annual',
    name: 'Annual',
    duration: '12 Months',
    billingLabel: '12-month cycle',
    demoPriceInr: 19500,
    demoPriceFormatted: '₹19,500',
    perMonthNote: 'Approx. ₹1,625 / month',
    tagline: 'Year-round commitment for dedicated lifters who treat discipline as a daily standard.',
    featured: true,
    category: 'membership',
    placeholderBenefits: [
      'Full year strength & cardio access',
      'All club amenities included',
      'Priority consultation & onboarding support',
      'Best value across club memberships',
    ],
    comparison: {
      strengthFloor: true,
      cardioZone: true,
      airConditioned: true,
      orientationEnquiry: true,
      personalCoaching: false,
      priorityScheduling: true,
    },
  },
  {
    id: 'personal-training',
    name: 'Personal Training',
    duration: 'Custom Package',
    billingLabel: '12-session coaching pack',
    demoPriceInr: 12000,
    demoPriceFormatted: '₹12,000',
    perMonthNote: 'One-on-one coaching package',
    tagline: 'Dedicated one-on-one coaching tailored to form, strength targets, and accountability.',
    category: 'personal-training',
    placeholderBenefits: [
      'Structured one-on-one coached sessions',
      'Personalized workout plan aligned to goals',
      'Movement form feedback & progression tracking',
      'Flexible session booking around your schedule',
    ],
    comparison: {
      strengthFloor: true,
      cardioZone: true,
      airConditioned: true,
      orientationEnquiry: true,
      personalCoaching: true,
      priorityScheduling: true,
    },
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string;
  aspectClass: string;
  spanClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Barbell Execution',
    category: 'Strength',
    caption: 'Compound barbell performance under focused lighting.',
    src: IMAGES.heroAthlete,
    aspectClass: 'aspect-[16/10]',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'g-2',
    title: 'Preparation & Grip',
    category: 'Discipline',
    caption: 'Chalk, knurled steel, and intent before the lift.',
    src: IMAGES.brandIntro,
    aspectClass: 'aspect-[4/5]',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'g-3',
    title: 'The Iron Floor',
    category: 'Environment',
    caption: 'Architectural strength floor and rack geometry.',
    src: IMAGES.strengthZone,
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'g-4',
    title: 'Club Architecture',
    category: 'Space',
    caption: 'Clean dark atmosphere engineered for uninterrupted focus.',
    src: IMAGES.environmentWide,
    aspectClass: 'aspect-[16/10]',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'g-5',
    title: 'Endurance Output',
    category: 'Cardio',
    caption: 'High-output conditioning and cardiovascular drive.',
    src: IMAGES.cardioZone,
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-6',
  },
  {
    id: 'g-6',
    title: 'Guided Coaching',
    category: 'Personal Training',
    caption: 'Attentive one-on-one technique supervision.',
    src: IMAGES.personalSession,
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-6',
  },
];

export const HERO_ILLUSTRATIVE_LOGS = [
  { date: 'Session 04', focus: 'Barbell Squat', duration: '45 min', volume: '4,800 kg' },
  { date: 'Session 03', focus: 'Upper Pull', duration: '50 min', volume: '3,950 kg' },
  { date: 'Session 02', focus: 'Cardio Sprint', duration: '30 min', volume: '6.4 km' },
  { date: 'Session 01', focus: 'Deadlift Work', duration: '55 min', volume: '5,200 kg' },
] as const;

export const BOOKING_TYPES = [
  {
    id: 'free-trial',
    title: 'Free Trial Session',
    subtitle: 'Experience the floor',
    duration: '60 Min Visit',
    description:
      'Tour Muscle Flex Fitness Club in Agar Bazar and complete a guided introductory floor workout.',
  },
  {
    id: 'membership-consultation',
    title: 'Membership Consultation',
    subtitle: 'Find the right plan',
    duration: '20 Min Visit',
    description:
      'Review official membership options, club timings, and facilities directly with management.',
  },
  {
    id: 'personal-training',
    title: 'Personal Training Consultation',
    subtitle: 'One-on-one roadmap',
    duration: '30 Min Visit',
    description:
      'Discuss your strength, conditioning, or physique targets and explore coached training availability.',
  },
] as const;

export type BookingTypeId = (typeof BOOKING_TYPES)[number]['id'];

export const BOOKING_TIME_SLOTS = [
  { group: 'Morning', slots: ['06:30 AM', '07:30 AM', '08:30 AM', '10:00 AM'] },
  { group: 'Afternoon', slots: ['12:00 PM', '02:00 PM', '04:00 PM'] },
  { group: 'Evening', slots: ['05:30 PM', '06:30 PM', '07:30 PM', '08:30 PM'] },
] as const;

export const FITNESS_GOALS = [
  'Strength & Muscle Building',
  'Fat Loss & Conditioning',
  'General Fitness & Consistency',
  'Athletic Stamina & Cardio',
  'Guided Beginner Onboarding',
] as const;
