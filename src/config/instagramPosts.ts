export type InstagramIntegrationMode = 'fallback' | 'oembed' | 'graph-api';

export interface InstagramMediaSlot {
  id: string;
  title: string;
  subjectCategory:
    | 'Signature Dishes'
    | 'Biryani & Mandi'
    | 'Tandoori & Grill'
    | 'Ambience & Interior'
    | 'Desserts & Shakes';
  aspect: 'portrait' | 'square' | 'landscape';
  caption: string;
  altText: string;
  motif: 'tandoor' | 'biryani' | 'platter' | 'mandi' | 'ambience' | 'interior' | 'falooda' | 'grill';
  optimizedImageSrc?: string;
  optimizedSmSrc?: string;
  originalImageSrc?: string;
  instagramPostUrl?: string;
}

export const instagramConfig = {
  mode: 'fallback' as InstagramIntegrationMode,
  officialProfileUrl: 'https://www.instagram.com/umami_nation/',
  officialHandleLabel: '@umami_nation · Official Instagram Profile',
  serverFeedEndpoint: null as string | null,
  officialEmbedUrls: [] as string[],
};

export const HERO_PHOTO_SLIDES = [
  {
    src: '/media/optimized/tandoori-chicken-platter.webp',
    label: 'Tandoori & Hot Rotis',
    note: 'Charred tandoori cuts with mint chutney, masala curry, and fresh tandoor rotis.',
  },
  {
    src: '/media/optimized/grand-biryani-parotta-spread.webp',
    label: 'Biryani, Parotta & Shared Table',
    note: 'Golden biryani topped with crisp onions and cashews alongside flaky parottas and starters.',
  },
  {
    src: '/media/optimized/interior-main-dining-hall.webp',
    label: 'Dining Room Atmosphere',
    note: 'Contemporary indoor seating with warm pendant lighting on 120 Feet Road, Karaikudi.',
  },
  {
    src: '/media/optimized/sizzling-brownie-platter.webp',
    label: 'Sizzlers & Desserts',
    note: 'Piping hot sizzling chocolate brownie topped with vanilla ice cream and wafer roll.',
  },
];

export const PRINTED_MENU_PAGES = [
  {
    id: 'menu-page-1',
    title: 'Smoothies, Crunchy Snacks, Sundaes & Sizzlers',
    src: '/media/optimized/printed-menu-desserts-snacks.webp',
    original: '/media/originals/printed-menu-desserts-snacks.jpg',
  },
  {
    id: 'menu-page-2',
    title: 'Ice Cream Shakes, Lemonade, Club Soda & Scoops',
    src: '/media/optimized/printed-menu-shakes-coolers.webp',
    original: '/media/originals/printed-menu-shakes-coolers.jpg',
  },
];

export const INSTAGRAM_GALLERY_SLOTS: InstagramMediaSlot[] = [
  {
    id: 'ig-tandoori',
    title: 'Tandoori Chicken Platter',
    subjectCategory: 'Tandoori & Grill',
    aspect: 'landscape',
    caption:
      'Flame-charred tandoori chicken served on a dark platter with mint chutney, white dip, sliced onions, masala gravy, and hot rotis.',
    altText: 'Umami Nation Tandoori Chicken platter served with green mint chutney, white dip, gravy and rotis',
    motif: 'tandoor',
    optimizedImageSrc: '/media/optimized/tandoori-chicken-platter.webp',
    optimizedSmSrc: '/media/optimized/tandoori-chicken-platter-sm.webp',
    originalImageSrc: '/media/originals/tandoori-chicken-platter.jpg',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/DdL0XVNzVJs/',
  },
  {
    id: 'ig-biryani',
    title: 'Biryani, Parotta & Curry Spread',
    subjectCategory: 'Biryani & Mandi',
    aspect: 'portrait',
    caption:
      'Table feast featuring spiced golden biryani garnished with fried shallots and cashews alongside flaky parotta, tandoori naan, and wok starter.',
    altText: 'Umami Nation table spread with biryani, flaky parotta, naan, pepper starter, and masala curry',
    motif: 'biryani',
    optimizedImageSrc: '/media/optimized/grand-biryani-parotta-spread.webp',
    optimizedSmSrc: '/media/optimized/grand-biryani-parotta-spread-sm.webp',
    originalImageSrc: '/media/originals/grand-biryani-parotta-spread.jpg',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/DggsGIuzM3a/',
  },
  {
    id: 'ig-chinese',
    title: 'Indo-Chinese Chilli Chicken',
    subjectCategory: 'Signature Dishes',
    aspect: 'square',
    caption:
      'High-flame wok-tossed crispy chicken glazed with capsicum and onions on a black leaf platter.',
    altText: 'Umami Nation Indo-Chinese chilli chicken with bell peppers and onions on black ceramic dish',
    motif: 'platter',
    optimizedImageSrc: '/media/optimized/indo-chinese-chilli-chicken.webp',
    optimizedSmSrc: '/media/optimized/indo-chinese-chilli-chicken-sm.webp',
    originalImageSrc: '/media/originals/indo-chinese-chilli-chicken.jpg',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/DgUqu5dPZr7/',
  },
  {
    id: 'ig-ambience',
    title: 'Main Dining Hall',
    subjectCategory: 'Ambience & Interior',
    aspect: 'landscape',
    caption:
      'Warm contemporary family dining room framed by brick texture, wood armchairs, and golden pendant lighting.',
    altText: 'Umami Nation indoor dining hall with warm pendant lights and wooden seating',
    motif: 'ambience',
    optimizedImageSrc: '/media/optimized/interior-main-dining-hall.webp',
    optimizedSmSrc: '/media/optimized/interior-main-dining-hall-sm.webp',
    originalImageSrc: '/media/originals/interior-main-dining-hall.jpg',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/Df11eb6vikC/',
  },
  {
    id: 'ig-falooda',
    title: 'Loaded Ice Cream Falooda',
    subjectCategory: 'Desserts & Shakes',
    aspect: 'portrait',
    caption:
      'Chilled glass layered with falooda, basil seeds, chocolate drizzle, cashews, and black currant ice cream.',
    altText: 'Umami Nation loaded falooda glass topped with purple ice cream scoop, chocolate syrup and nuts',
    motif: 'falooda',
    optimizedImageSrc: '/media/optimized/falooda-ice-cream-glass.webp',
    optimizedSmSrc: '/media/optimized/falooda-ice-cream-glass-sm.webp',
    originalImageSrc: '/media/originals/falooda-ice-cream-glass.jpg',
  },
  {
    id: 'ig-bamboo',
    title: 'Bamboo Courtyard Dining',
    subjectCategory: 'Ambience & Interior',
    aspect: 'landscape',
    caption:
      'Covered outdoor garden dining area surrounded by fresh green bamboo and sleek stone tables.',
    altText: 'Umami Nation covered bamboo courtyard patio dining area',
    motif: 'interior',
    optimizedImageSrc: '/media/optimized/interior-bamboo-courtyard.webp',
    optimizedSmSrc: '/media/optimized/interior-bamboo-courtyard-sm.webp',
    originalImageSrc: '/media/originals/interior-bamboo-courtyard.jpg',
  },
  {
    id: 'ig-sizzler',
    title: 'Sizzling Brownie Platter',
    subjectCategory: 'Desserts & Shakes',
    aspect: 'landscape',
    caption:
      'Bubbling hot cast-iron chocolate brownie sizzler finished with vanilla ice cream and crisp wafer roll (₹207).',
    altText: 'Umami Nation sizzling brownie with melting chocolate fudge and ice cream on cast iron platter',
    motif: 'falooda',
    optimizedImageSrc: '/media/optimized/sizzling-brownie-platter.webp',
    optimizedSmSrc: '/media/optimized/sizzling-brownie-platter-sm.webp',
    originalImageSrc: '/media/originals/sizzling-brownie-platter.jpg',
  },
  {
    id: 'ig-street-view',
    title: 'Evening Glass-Front Dining',
    subjectCategory: 'Ambience & Interior',
    aspect: 'landscape',
    caption:
      'Warm timber booths overlooking 120 Feet Road at dusk under glowing amber fixtures.',
    altText: 'Umami Nation evening dining interior overlooking the street through full-height glass',
    motif: 'ambience',
    optimizedImageSrc: '/media/optimized/interior-street-booth-dusk.webp',
    optimizedSmSrc: '/media/optimized/interior-street-booth-dusk-sm.webp',
    originalImageSrc: '/media/originals/interior-street-booth-dusk.jpg',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/Dg1718dvKES/',
  },
  {
    id: 'ig-sundae',
    title: 'Hot Fudge & Nut Sundae',
    subjectCategory: 'Desserts & Shakes',
    aspect: 'portrait',
    caption:
      'Coupe sundae layered with vanilla ice cream, hot chocolate fudge, and roasted cashew crunch.',
    altText: 'Umami Nation hot fudge and roasted nut ice cream sundae in glass coupe',
    motif: 'falooda',
    optimizedImageSrc: '/media/optimized/chocolate-nut-sundae.webp',
    optimizedSmSrc: '/media/optimized/chocolate-nut-sundae-sm.webp',
    originalImageSrc: '/media/originals/chocolate-nut-sundae.jpg',
  },
  {
    id: 'ig-cooler',
    title: 'Mint Cooler / Virgin Mojito',
    subjectCategory: 'Desserts & Shakes',
    aspect: 'portrait',
    caption:
      'Refreshing fresh mint and lime cooler served ice-cold in a classic mason jar (₹59 / ₹89).',
    altText: 'Umami Nation chilled mint cooler in glass mason jar inside dining room',
    motif: 'falooda',
    optimizedImageSrc: '/media/optimized/mint-cooler-mason-jar.webp',
    optimizedSmSrc: '/media/optimized/mint-cooler-mason-jar-sm.webp',
    originalImageSrc: '/media/originals/mint-cooler-mason-jar.jpg',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/DdEX-S0vru3/',
  },
  {
    id: 'ig-entrance',
    title: 'Brick Wall & Storefront Lounge',
    subjectCategory: 'Ambience & Interior',
    aspect: 'landscape',
    caption:
      'Welcoming entrance lounge featuring warm illuminated brick, circular sconces, and chandelier centerpiece.',
    altText: 'Umami Nation storefront entrance with illuminated brick wall and crystal chandelier',
    motif: 'interior',
    optimizedImageSrc: '/media/optimized/interior-brick-entrance.webp',
    optimizedSmSrc: '/media/optimized/interior-brick-entrance-sm.webp',
    originalImageSrc: '/media/originals/interior-brick-entrance.jpg',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/DfbQCt1Piwr/',
  },
  {
    id: 'ig-sizzler-portrait',
    title: 'Hot Fudge Sizzler Pour',
    subjectCategory: 'Desserts & Shakes',
    aspect: 'portrait',
    caption:
      'Close-up of steaming chocolate sauce bubbling around warm brownie and cold ice cream.',
    altText: 'Umami Nation steaming sizzling chocolate brownie close-up',
    motif: 'falooda',
    optimizedImageSrc: '/media/optimized/sizzling-brownie-closeup.webp',
    optimizedSmSrc: '/media/optimized/sizzling-brownie-closeup-sm.webp',
    originalImageSrc: '/media/originals/sizzling-brownie-closeup.jpg',
  },
];
