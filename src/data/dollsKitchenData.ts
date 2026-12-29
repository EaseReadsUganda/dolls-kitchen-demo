export const CONTACT_EMAIL = 'diseledolly217@gmail.com';

export function buildMailtoHref(subject: string, body?: string): string {
  const params = new URLSearchParams();
  params.set('subject', subject);
  if (body) {
    params.set('body', body);
  }
  return `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, '%20')}`;
}

export const KITCHEN_IMAGES = {
  interior: '/src/assets/images/dolls_kitchen_interior.jpg',
  hospitality: '/src/assets/images/dolls_kitchen_hospitality.jpg',
  plate1: '/src/assets/images/dolls_kitchen_plate_1.jpg',
  plate2: '/src/assets/images/dolls_kitchen_plate_2.jpg',
  plate3: '/src/assets/images/dolls_kitchen_plate_3.jpg',
  plate4: '/src/assets/images/dolls_kitchen_plate_4.jpg',
} as const;

export interface TraditionalMenuItem {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  image: string;
  cropMode: 'default' | 'plate3-left' | 'plate3-right' | 'plate1-center';
}

export const TRADITIONAL_MENU: TraditionalMenuItem[] = [
  {
    id: 'weekend-plate',
    name: 'Weekend Plate',
    subtitle: 'Traditional Tswana weekend plate · G-West, Gaborone',
    price: 'P60/plate',
    image: KITCHEN_IMAGES.plate2,
    cropMode: 'default',
  },
  {
    id: 'daily-plate',
    name: 'Daily Plate',
    subtitle: 'Traditional Tswana daily serving · Prepared fresh',
    price: 'Price on request',
    image: KITCHEN_IMAGES.plate1,
    cropMode: 'plate1-center',
  },
  {
    id: 'seswaa',
    name: 'Seswaa',
    subtitle: 'Traditional slow-cooked Tswana pounded beef',
    price: 'Price on request',
    image: KITCHEN_IMAGES.plate2,
    cropMode: 'default',
  },
  {
    id: 'bogobe',
    name: 'Bogobe',
    subtitle: 'Traditional Botswana sorghum porridge',
    price: 'Price on request',
    image: KITCHEN_IMAGES.plate1,
    cropMode: 'plate1-center',
  },
  {
    id: 'morogo',
    name: 'Morogo',
    subtitle: 'Traditional leafy greens prepared Tswana style',
    price: 'Price on request',
    image: KITCHEN_IMAGES.plate3,
    cropMode: 'plate3-left',
  },
  {
    id: 'oxtail',
    name: 'Oxtail',
    subtitle: 'Slow-braised traditional oxtail',
    price: 'Price on request',
    image: KITCHEN_IMAGES.plate4,
    cropMode: 'default',
  },
  {
    id: 'grilled-chicken',
    name: 'Grilled Chicken',
    subtitle: 'Flame-grilled traditional seasoned chicken',
    price: 'Price on request',
    image: KITCHEN_IMAGES.plate3,
    cropMode: 'plate3-right',
  },
];

export interface EnvironmentItem {
  id: string;
  label: string;
  icon: 'kitchen' | 'catering' | 'delivery' | 'community';
  summary: string;
  detail: string;
}

export const ENVIRONMENT_ITEMS: EnvironmentItem[] = [
  {
    id: 'kitchen',
    label: 'Kitchen',
    icon: 'kitchen',
    summary:
      "Traditional Tswana meals cooked with care at Ka Doll's Kitchen in G-West, by KFC, Gaborone.",
    detail: 'G-West, by KFC · Gaborone, Botswana',
  },
  {
    id: 'catering',
    label: 'Catering',
    icon: 'catering',
    summary:
      'Traditional Tswana catering prepared by Dolly Disele and her dedicated employees for gatherings large and small.',
    detail: 'Family, corporate & community events',
  },
  {
    id: 'delivery',
    label: 'Delivery',
    icon: 'delivery',
    summary:
      "Dependable local delivery with branded Doll's Kitchen delivery cars bringing meals across Gaborone.",
    detail: 'Branded delivery cars',
  },
  {
    id: 'community',
    label: 'Community',
    icon: 'community',
    summary:
      'Connected with 5K Facebook followers through free-lunch community posts and heartfelt local appreciation.',
    detail: '5K Facebook community',
  },
];

export interface CateringOccasion {
  id: string;
  title: string;
  description: string;
  image: string;
  cropMode: 'default' | 'plate3-right' | 'plate1-full' | 'hospitality-crop';
}

export const CATERING_OCCASIONS: CateringOccasion[] = [
  {
    id: 'family-gatherings',
    title: 'Family Gatherings',
    description:
      'Traditional Tswana plates prepared for family tables and weekend get-togethers.',
    image: KITCHEN_IMAGES.plate1,
    cropMode: 'plate1-full',
  },
  {
    id: 'corporate-catering',
    title: 'Corporate Catering',
    description:
      'Traditional meals and catering for workplace lunches, meetings, and office functions.',
    image: KITCHEN_IMAGES.plate2,
    cropMode: 'default',
  },
  {
    id: 'celebrations',
    title: 'Celebrations',
    description:
      'Generous traditional spreads for birthdays, milestones, and special occasions.',
    image: KITCHEN_IMAGES.plate3,
    cropMode: 'plate3-right',
  },
  {
    id: 'community-events',
    title: 'Community Events',
    description:
      'Warm traditional catering served for local gatherings and neighbourhood events in Gaborone.',
    image: KITCHEN_IMAGES.plate4,
    cropMode: 'default',
  },
];

export interface CommunityHighlight {
  id: string;
  kicker: string;
  headline: string;
  caption: string;
}

export const COMMUNITY_SLIDES: [CommunityHighlight, CommunityHighlight][] = [
  [
    {
      id: 'absa-feature',
      kicker: 'FEATURED · MAY 2026',
      headline:
        "FEATURED BY ABSA BANK BOTSWANA IN MAY 2026 — CELEBRATING DOLL'S KITCHEN IN GABORONE.",
      caption: 'Absa Bank Botswana Feature · May 2026',
    },
    {
      id: 'facebook-community',
      kicker: 'OUR COMMUNITY',
      headline:
        'A GROWING 5K FACEBOOK COMMUNITY UNITING LOVERS OF TRADITIONAL TSWANA FOOD.',
      caption: "5K Facebook Followers · Ka Doll's Kitchen",
    },
  ],
  [
    {
      id: 'free-lunch-posts',
      kicker: 'GIVING BACK',
      headline:
        'FREE-LUNCH COMMUNITY POSTS SHARING WARM TRADITIONAL PLATES WITH OUR NEIGHBOURS.',
      caption: 'Community Spirit · G-West, Gaborone',
    },
    {
      id: 'holiday-gratitude',
      kicker: 'THANK YOU',
      headline:
        'OUR HOLIDAY LETTER OF GRATITUDE THANKING EVERY CUSTOMER, EMPLOYEE, AND SUPPORTER.',
      caption: 'Dolly Disele & Team · Gaborone',
    },
  ],
];
