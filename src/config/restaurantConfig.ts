export interface VerificationItem {
  id: string;
  label: string;
  currentStatus: string;
  verified: boolean;
}

export interface VerifiedReview {
  id: string;
  author: string;
  quote: string;
  dateLabel?: string;
  source?: string;
}

export interface OrderingChannel {
  id: 'whatsapp' | 'official' | 'swiggy' | 'zomato';
  name: string;
  statusLabel: string;
  description: string;
  url: string | null;
  verified: boolean;
}

export const restaurantConfig = {
  demoMode: true,
  provisionalName: 'Umami Nation',
  brandSubline: 'A World of Flavours',
  logoUrl: '/media/optimized/umami-nation-logo-sm.webp',
  logoOriginalUrl: '/media/originals/umami-nation-logo.jpg',
  tagline: 'GOOD FOOD. GREAT MOMENTS.',
  supportingCopy:
    'Discover flavours, explore our menu and make every dining experience memorable.',
  location: {
    street: '120 Feet Road',
    city: 'Karaikudi',
    state: 'Tamil Nadu',
    country: 'India',
    fullAddress: '120 Feet Road, Karaikudi, Tamil Nadu, India',
    addressVerified: false,
    mapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Umami+Nation+120+Feet+Road+Karaikudi+Tamil+Nadu+India',
  },
  contact: {
    phoneDisplay: 'Pending owner verification',
    phoneHref: null as string | null,
    whatsappDigits: '' as string,
    whatsappVerified: false,
    openingHours: 'To be confirmed with owner',
    hoursVerified: false,
    instagramHandle: '@umami_nation' as string | null,
    instagramUrl: 'https://www.instagram.com/umami_nation/',
    instagramVerified: true,
  },
  orderingChannels: [
    {
      id: 'whatsapp',
      name: 'Direct WhatsApp Enquiry',
      statusLabel: 'Demo Enquiry Flow',
      description:
        'Send a dish enquiry or table request directly to WhatsApp once the owner confirms their official business number.',
      url: null,
      verified: false,
    },
    {
      id: 'official',
      name: 'Official Direct Ordering',
      statusLabel: 'Pending Owner Confirmation',
      description:
        'Direct ordering will only be enabled after the owner confirms menu pricing, kitchen readiness, and fulfilment.',
      url: null,
      verified: false,
    },
    {
      id: 'swiggy',
      name: 'Swiggy',
      statusLabel: 'Pending Verified Store Link',
      description:
        'Official Swiggy storefront link will be linked once verified directly with the Umami Nation team.',
      url: null,
      verified: false,
    },
    {
      id: 'zomato',
      name: 'Zomato',
      statusLabel: 'Pending Verified Store Link',
      description:
        'Official Zomato listing link will be connected after owner sign-off.',
      url: null,
      verified: false,
    },
  ] as OrderingChannel[],
  verifiedReviews: [] as VerifiedReview[],
  verificationChecklist: [
    {
      id: 'brand',
      label: 'Exact business name, spelling, and logo mark',
      currentStatus: 'Logo emblem supplied ("Umami Nation · A World of Flavours")',
      verified: true,
    },
    {
      id: 'address',
      label: 'Exact street landmark & pin on 120 Feet Road, Karaikudi',
      currentStatus: 'Provisional: 120 Feet Road, Karaikudi, TN',
      verified: false,
    },
    {
      id: 'phone',
      label: 'Official phone number & WhatsApp Business number',
      currentStatus: 'Awaiting owner number',
      verified: false,
    },
    {
      id: 'hours',
      label: 'Official daily opening & closing hours',
      currentStatus: 'Awaiting owner confirmation',
      verified: false,
    },
    {
      id: 'menu',
      label: 'Current savory menu prices (Tandoori, Mandi, Biryani, Platters, Chinese, Breads)',
      currentStatus: 'Desserts/Shakes/Snacks prices loaded from supplied menu photos · savory prices pending',
      verified: false,
    },
    {
      id: 'instagram',
      label: 'Official Instagram post URLs or Graph API Professional authorization',
      currentStatus: 'Handle connected (@umami_nation) · 15 original photographs loaded & optimized',
      verified: true,
    },
    {
      id: 'ordering',
      label: 'Verified Swiggy / Zomato / direct ordering URLs',
      currentStatus: 'No unverified third-party links published',
      verified: false,
    },
  ] as VerificationItem[],
};

export function buildWhatsAppUrl(message: string, customDigits?: string): string {
  const digits = (customDigits || restaurantConfig.contact.whatsappDigits || '').replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return digits ? `https://wa.me/${digits}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}
