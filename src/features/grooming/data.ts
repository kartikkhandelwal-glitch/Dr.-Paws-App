/** Mock data for the grooming flow — verbatim from the design handoff's catalogue and screens. */

export const PET = {
  name: 'Joe',
  species: 'Beagle',
  ageLabel: '3 yrs',
};

export const CLINIC = {
  name: 'Koramangala clinic',
  distanceLabel: '2.1 km',
  groomer: 'Ritu',
};

export type RitualProduct = {
  id: string;
  name: string;
};

export type CatalogueItemType = 'regular' | 'medicated' | 'ritual';

export type CatalogueItem = {
  id: string;
  type: CatalogueItemType;
  name: string;
  price: number;
  durationLabel: string;
  durationMinutes: number;
  description: string;
  tag?: string;
  products?: RitualProduct[];
};

export const CATALOGUE_ITEMS: CatalogueItem[] = [
  {
    id: 'regular',
    type: 'regular',
    name: 'Regular grooming',
    price: 699,
    durationLabel: '45–90 min',
    durationMinutes: 90,
    description: 'Bath, coat, nails, ears',
  },
  {
    id: 'medicated',
    type: 'medicated',
    name: 'Medicated grooming',
    price: 999,
    durationLabel: '1 hr',
    durationMinutes: 60,
    description: 'Mycosan Vet anti-fungal & anti-bacterial shampoo',
    tag: 'Vet advised',
  },
  {
    id: 'mud-to-clean-reset',
    type: 'ritual',
    name: 'Mud to Clean Reset',
    price: 1499,
    durationLabel: '1 hr 30 min',
    durationMinutes: 90,
    description:
      'To remove dirt, helps to balance, rebuild, regain and maintain the texture of the coat',
    products: [
      { id: 'itch-no-more-oil-message', name: 'Itch No More Oil Message' },
      { id: 'deep-cleansing-shampoo', name: 'Deep Cleansing Shampoo' },
      { id: 'texture-plus-shampoo', name: 'Texture Plus Shampoo' },
      { id: 'silk-protein-conditioner', name: 'Silk Protein Conditioner' },
      { id: 'shine-comb-serum', name: 'Shine & Comb Serum' },
    ],
  },
  {
    id: 'calm-coat-ritual',
    type: 'ritual',
    name: 'Calm Coat Ritual',
    price: 1499,
    durationLabel: '1 hr 30 min',
    durationMinutes: 90,
    description:
      'Skin Supportive grooming for Dogs prone to mild irritation or sensitive skin.',
    products: [
      { id: 'itch-no-more-oil', name: 'Itch No More Oil' },
      { id: 'sensitive-skin-shampoo', name: 'Sensitive skin Shampoo' },
      { id: 'coat-rescue-sea-breeze', name: 'Coat Rescue + Sea Breeze oil Pack' },
      { id: 'shine-comb-on-approval', name: 'Shine & Comb (On Approval from Parent / Dr)' },
    ],
  },
  {
    id: 'seasonal-hyderation-therapy',
    type: 'ritual',
    name: 'Seasonal Hyderation Therapy',
    price: 1499,
    durationLabel: '1 hr 30 min',
    durationMinutes: 90,
    description:
      'Used for Dehydrated Dry skin could be caused due to weather, air conditioning or environmental exposure.',
    products: [
      { id: 'shine-o-furr-maintainance', name: 'Shine o Furr (Maintainance)' },
      { id: 'itch-no-more-oil-if-itchy', name: 'Itch No More Oil (if itchy)' },
      { id: 'deep-cleansing-shampoo-2', name: 'Deep Cleansing Shampoo' },
      { id: 'texture-plus-shampoo-2', name: 'Texture Plus Shampoo' },
      {
        id: 'coat-rescue-sea-breeze-warm-water',
        name: 'Coat Rescue Pack + Sea Breeze Oil + Luke warm water pack',
      },
      { id: 'shine-comb-serum-2', name: 'Shine & Comb Serum' },
    ],
  },
  {
    id: 'tone-glow-studio-edit',
    type: 'ritual',
    name: 'Tone & Glow Studio Edit',
    price: 1499,
    durationLabel: '1 hr 30 min',
    durationMinutes: 90,
    description:
      'Use to enhance the coat colour it brightens white, blacks and revive rich brown coats.',
    products: [
      { id: 'shine-o-fur-oil', name: 'Shine O Fur Oil' },
      { id: 'deep-cleansing-shampoo-3', name: 'Deep Cleansing Shampoo' },
      { id: 'herbal-whitening-shampoo', name: 'Herbal Whitening Shampoo' },
      { id: 'silk-protein-conditioner-mild', name: 'Silk Protein Conditioner (Mild)' },
      { id: 'shine-comb-serum-3', name: 'Shine & Comb Serum' },
    ],
  },
];

export const RITUAL_ITEMS = CATALOGUE_ITEMS.filter((i) => i.type === 'ritual');

export function getCatalogueItem(id: string): CatalogueItem | undefined {
  return CATALOGUE_ITEMS.find((i) => i.id === id);
}

export type GroomingService = {
  id: string;
  name: string;
  price: number;
  available: boolean;
  note?: string;
};

export const ALL_SERVICES: GroomingService[] = [
  { id: 'dematting', name: 'Dematting', price: 299, available: true },
  { id: 'de-shedding', name: 'De-shedding', price: 399, available: true },
  { id: 'hair-shaping', name: 'Hair Shaping', price: 499, available: true },
  { id: 'hair-cut', name: 'Hair Cut', price: 599, available: true },
  { id: 'face-shaping', name: 'Face Shaping', price: 299, available: true },
  {
    id: 'hair-highlights',
    name: 'Hair Highlights',
    price: 899,
    available: false,
    note: 'Selected branches only — not at Koramangala',
  },
  { id: 'oil-massage', name: 'Oil Massage', price: 349, available: true },
  { id: 'anal-gland-expression', name: 'Anal Gland Expression', price: 249, available: true },
  { id: 'nail-trimming', name: 'Nail Trimming & Grinding', price: 199, available: true },
  { id: 'sanitary-trims', name: 'Sanitary Trims', price: 249, available: true },
  { id: 'ear-cleaning', name: 'Ear Cleaning', price: 149, available: true },
  { id: 'teeth-brushing', name: 'Teeth Brushing', price: 199, available: true },
];

export const TOP_SERVICE_IDS = ['nail-trimming', 'ear-cleaning', 'de-shedding', 'sanitary-trims'];
export const DEFAULT_CHECKED_SERVICE_IDS = ['nail-trimming'];

export function getService(id: string): GroomingService | undefined {
  return ALL_SERVICES.find((s) => s.id === id);
}

export type CologneOption = { id: string; name: string };

export const COLOGNE_OPTIONS: CologneOption[] = [
  { id: 'forever-love', name: 'Forever Love' },
  { id: 'forever-baby', name: 'Forever Baby' },
  { id: 'forever-candy', name: 'Forever Candy' },
  { id: 'none', name: 'None' },
];

export const DEFAULT_COLOGNE_ID = 'forever-love';

export type RecommendedProduct = {
  id: string;
  name: string;
  note: string;
  price: number;
};

export const RECOMMENDED_PRODUCTS: RecommendedProduct[] = [
  { id: 'neem-coat-oil', name: 'Neem coat oil', note: 'Dry patch at the back', price: 249 },
  { id: 'oatmeal-shampoo', name: 'Oatmeal shampoo', note: 'Between grooms', price: 329 },
  { id: 'ear-wipes', name: 'Ear wipes', note: 'Weekly clean', price: 179 },
];

export function getProduct(id: string): RecommendedProduct | undefined {
  return RECOMMENDED_PRODUCTS.find((p) => p.id === id);
}

export type CalendarDay = {
  date: number;
  dayLabel: string;
  available: boolean;
  isGroomerDay?: boolean;
};

export const MONTH_LABEL = 'AUGUST';

export const CALENDAR_DAYS: CalendarDay[] = [
  { date: 20, dayLabel: 'WED', available: true },
  { date: 21, dayLabel: 'THU', available: true, isGroomerDay: true },
  { date: 22, dayLabel: 'FRI', available: true },
  { date: 23, dayLabel: 'SAT', available: false },
];

export type TimeSlot = { time: string; available: boolean };

export const MORNING_SLOTS: TimeSlot[] = [
  { time: '9:00', available: true },
  { time: '10:30', available: false },
  { time: '11:30', available: true },
];

export const AFTERNOON_SLOTS: TimeSlot[] = [
  { time: '2:00', available: true },
  { time: '3:30', available: true },
  { time: '5:00', available: false },
];

export const BEFORE_YOU_COME_NOTE = "Bring Joe's vaccine card and skip his meal two hours before.";

export const VET_CROSS_SELL = {
  title: 'Anything worrying you about Joe?',
  subtitle: 'See a vet the same morning · from ₹500',
};

/** Static mock list for the veterinary tab (screen 02b) — the full veterinary flow is a separate design, out of scope here. */
export const VETERINARY_DOCTORS = [
  {
    id: 'any',
    name: 'Any available doctor',
    price: 500,
    subtitle: 'Earliest today 11:20',
  },
  {
    id: 'meera-rao',
    name: 'Dr. Meera Rao',
    price: 700,
    tags: ['Dermatology', '8 yrs'],
    subtitle: 'Next: today 12:40',
  },
  {
    id: 'arjun-nair',
    name: 'Dr. Arjun Nair',
    price: 600,
    tags: ['General', '5 yrs'],
    subtitle: 'Next: today 3:10',
  },
];
