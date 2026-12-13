export type MenuCategory =
  | 'Tandoori'
  | 'Barbecue'
  | 'Mandi'
  | 'Biryani'
  | 'Platters'
  | 'Chinese'
  | 'Breads'
  | 'Falooda'
  | 'Shakes'
  | 'Desserts';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Tandoori',
  'Barbecue',
  'Mandi',
  'Biryani',
  'Platters',
  'Chinese',
  'Breads',
  'Falooda',
  'Shakes',
  'Desserts',
];

export type DietaryStatus = 'veg' | 'non-veg' | 'unconfirmed';
export type AvailabilityStatus = 'provisional' | 'available' | 'seasonal';

export interface MenuDish {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number | null;
  priceLabel?: string;
  dietary: DietaryStatus;
  dietaryConfirmed: boolean;
  availability: AvailabilityStatus;
  isFeatured?: boolean;
  isSignatureLead?: boolean;
  signatureOrder?: number;
  signatureSubtitle?: string;
  prepNotes?: string;
  image?: string;
  imageSm?: string;
  mediaSlotId?: string;
  instagramPostUrl?: string;
}

export const INITIAL_MENU_DISHES: MenuDish[] = [
  // --- Signature Leads & @umami_nation Instagram Dishes ---
  {
    id: 'tandoori-chicken',
    name: 'Tandoori Chicken',
    category: 'Tandoori',
    description:
      'Clay-oven roasted chicken marinated in warm spices, hung curd, and charred over embers — served with mint chutney, white dip, and onions.',
    price: null,
    dietary: 'non-veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
    isSignatureLead: true,
    signatureOrder: 1,
    signatureSubtitle: 'Signature · Clay Oven Classic',
    prepNotes: 'Verified from client photos & @umami_nation · pricing pending owner confirmation',
    image: '/media/optimized/tandoori-chicken-platter.webp',
    imageSm: '/media/optimized/tandoori-chicken-platter-sm.webp',
    mediaSlotId: 'ig-tandoori',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/DdL0XVNzVJs/',
  },
  {
    id: 'malabar-chicken-biryani',
    name: 'Malabar Chicken Biryani',
    category: 'Biryani',
    description:
      'Fragrant spiced rice layered with caramelized shallots, roasted cashews, ghee, and aromatic whole spices.',
    price: null,
    dietary: 'non-veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
    isSignatureLead: true,
    signatureOrder: 2,
    signatureSubtitle: 'Signature · Dum Biryani',
    prepNotes: 'Verified from client photos · final portion price pending owner confirmation',
    image: '/media/optimized/grand-biryani-parotta-spread.webp',
    imageSm: '/media/optimized/grand-biryani-parotta-spread-sm.webp',
    mediaSlotId: 'ig-biryani',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/DfroMK7PSfa/',
  },
  {
    id: 'indo-chinese-chilli-chicken',
    name: 'Wok-Tossed Chilli Chicken',
    category: 'Chinese',
    description:
      'Crispy wok-seared chicken tossed over high flame with bell peppers, onions, and glossy house sauces.',
    price: null,
    dietary: 'non-veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
    isSignatureLead: true,
    signatureOrder: 3,
    signatureSubtitle: 'Signature · High-Flame Wok',
    prepNotes: 'Verified from client gallery · pricing pending owner confirmation',
    image: '/media/optimized/indo-chinese-chilli-chicken.webp',
    imageSm: '/media/optimized/indo-chinese-chilli-chicken-sm.webp',
    mediaSlotId: 'ig-chinese',
  },
  {
    id: 'sizzling-brownie',
    name: 'Sizzling Brownie',
    category: 'Desserts',
    description:
      'Piping-hot chocolate brownie on a cast-iron sizzler plate topped with vanilla ice cream, bubbling fudge, and crisp wafer roll.',
    price: 207,
    priceLabel: '₹207',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
    isSignatureLead: true,
    signatureOrder: 4,
    signatureSubtitle: 'Verified Menu · Sizzler ₹207',
    prepNotes: 'Price verified from supplied printed menu page',
    image: '/media/optimized/sizzling-brownie-platter.webp',
    imageSm: '/media/optimized/sizzling-brownie-platter-sm.webp',
    mediaSlotId: 'ig-sizzler',
  },
  {
    id: 'royal-falooda',
    name: 'Loaded Ice Cream Falooda',
    category: 'Falooda',
    description:
      'Chilled layered dessert glass with sweet basil seeds, vermicelli, chocolate drizzle, cashews, and ice cream scoop.',
    price: null,
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
    isSignatureLead: true,
    signatureOrder: 5,
    signatureSubtitle: 'Signature · Chilled Dessert Glass',
    prepNotes: 'Verified from client gallery · variant pricing pending owner confirmation',
    image: '/media/optimized/falooda-ice-cream-glass.webp',
    imageSm: '/media/optimized/falooda-ice-cream-glass-sm.webp',
    mediaSlotId: 'ig-falooda',
  },

  // --- Confirmed from @umami_nation Instagram Reels & Posts ---
  {
    id: 'barbecue-charcoal-grill',
    name: 'Barbecue & Kebabs',
    category: 'Barbecue',
    description:
      'Live charcoal-grilled spiced chicken skewers and smoky kebabs basted over glowing coals.',
    price: null,
    dietary: 'non-veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
    prepNotes: 'Featured on @umami_nation · pricing pending owner confirmation',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/p/DYmUrggKNtk/',
  },
  {
    id: 'arabian-mandi',
    name: 'Arabian Mandhi',
    category: 'Mandi',
    description:
      'Aromatic saffron-spiced mandi rice topped with flame-charred chicken, served with creamy mayo and red salsa.',
    price: null,
    dietary: 'non-veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
    prepNotes: 'Featured on @umami_nation · portion pricing pending owner confirmation',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/Ddd4PMxTdFx/',
  },
  {
    id: 'umami-special-noodles',
    name: 'Umami Special Noodles',
    category: 'Chinese',
    description:
      'Signature wok-tossed noodles coated in bold house spice sauces, paired with spicy red chilli dip.',
    price: null,
    dietary: 'unconfirmed',
    dietaryConfirmed: false,
    availability: 'available',
    isFeatured: true,
    prepNotes: 'Featured on @umami_nation · pricing pending owner confirmation',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/DgUqu5dPZr7/',
  },
  {
    id: 'schezwan-fried-rice',
    name: 'Schezwan Fried Rice',
    category: 'Chinese',
    description:
      'Fiery high-flame Schezwan wok-fried rice tossed with crisp aromatics and rich red chilli paste.',
    price: null,
    dietary: 'unconfirmed',
    dietaryConfirmed: false,
    availability: 'available',
    prepNotes: 'Featured on @umami_nation · pricing pending owner confirmation',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/Df4ryJiPzWa/',
  },
  {
    id: 'nool-parotta-masala',
    name: 'Nool Parotta & Chicken Masala',
    category: 'Breads',
    description:
      'Multi-layered flaky Nool Parotta hand-flaked fresh off the tawa and served alongside spiced chicken masala.',
    price: null,
    dietary: 'non-veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
    image: '/media/optimized/grand-biryani-parotta-spread.webp',
    imageSm: '/media/optimized/grand-biryani-parotta-spread-sm.webp',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/DggsGIuzM3a/',
  },
  {
    id: 'tandoor-roti-parotta',
    name: 'Tandoor Roti & Classic Parotta',
    category: 'Breads',
    description:
      'Warm hand-stretched tandoor rotis and flaky tawa parottas to pair with tandoori grills and curries.',
    price: null,
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
    image: '/media/optimized/tandoori-chicken-platter.webp',
    imageSm: '/media/optimized/tandoori-chicken-platter-sm.webp',
  },
  {
    id: 'shawarma-roll-plate',
    name: 'Rotisserie Chicken Shawarma',
    category: 'Platters',
    description:
      'Slow-roasted vertical-spit chicken shaved thin, drizzled with creamy garlic mayo, and wrapped fresh.',
    price: null,
    dietary: 'non-veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
    prepNotes: 'Featured on @umami_nation · pricing pending owner confirmation',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/DfHqI-Evs8f/',
  },
  {
    id: 'sizzling-burger',
    name: 'Sizzling Cheese Burger',
    category: 'Platters',
    description:
      'Layered house burger served piping hot in melted cheese sauce on a cast-iron sizzler plate.',
    price: null,
    dietary: 'unconfirmed',
    dietaryConfirmed: false,
    availability: 'available',
    prepNotes: 'Featured on @umami_nation · pricing pending owner confirmation',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/DebzcF2TDhZ/',
  },
  {
    id: 'umami-special-pizza',
    name: 'Umami Special Pizza',
    category: 'Platters',
    description:
      'Oven-baked house pizza loaded with melted mozzarella, olives, and spiced toppings on a wooden paddle.',
    price: null,
    dietary: 'unconfirmed',
    dietaryConfirmed: false,
    availability: 'available',
    prepNotes: 'Featured on @umami_nation · pricing pending owner confirmation',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/DeJzkv8Tj4G/',
  },
  {
    id: 'zumbalaka-platter',
    name: 'Zumbalaka Platter',
    category: 'Platters',
    description:
      'A celebratory sharing platter bringing together signature grills, tandoor cuts, breads, and dips for the table.',
    price: null,
    dietary: 'unconfirmed',
    dietaryConfirmed: false,
    availability: 'provisional',
    prepNotes: 'Provisional research lead · inclusions & pricing pending owner confirmation',
  },

  // --- Verified Individual Items & Exact Prices from Supplied Printed Menu Pages ---
  {
    id: 'french-fries',
    name: 'French Fries / Cheese / Special',
    category: 'Platters',
    description:
      'Crisp salted & chili-dusted fries (₹69 / ₹89 / ₹99), Cheese Fries (₹99), or Special spiced cheese-mayo fries (₹129).',
    price: 69,
    priceLabel: '₹69 – ₹129',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
  },
  {
    id: 'veg-snacks',
    name: 'Spicy Veg Nuggets / Cheese Ball / Veg Pops',
    category: 'Platters',
    description:
      'Crispy Veg Pops (₹89), Veg Cheese Balls (₹99), and Spicy Veg Nuggets (₹99) from Crunchy & Munchy Snacks.',
    price: 89,
    priceLabel: '₹89 – ₹99',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
  },
  {
    id: 'chicken-pops',
    name: 'Chicken Pops',
    category: 'Platters',
    description:
      'Bite-sized pieces of spiced, crisp fried chicken seasoned with house aromas.',
    price: 119,
    priceLabel: '₹119',
    dietary: 'non-veg',
    dietaryConfirmed: true,
    availability: 'available',
  },
  {
    id: 'chicken-nuggets',
    name: 'Chicken Nuggets',
    category: 'Platters',
    description:
      'Crispy golden spicy chicken nuggets served with signature dipping sauce.',
    price: 129,
    priceLabel: '₹129',
    dietary: 'non-veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
  },
  {
    id: 'mint-cooler-lemonade',
    name: 'Mint Cooler / Virgin Mojito & Lemonades',
    category: 'Shakes',
    description:
      'Fresh mint & lime cooler (₹59 / ₹89), Ginger Pineapple, Mexican Lemonade, or Classic Lemonade (₹29 / ₹49).',
    price: 59,
    priceLabel: '₹29 – ₹89',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
    image: '/media/optimized/mint-cooler-mason-jar.webp',
    imageSm: '/media/optimized/mint-cooler-mason-jar-sm.webp',
    mediaSlotId: 'ig-cooler',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/DdEX-S0vru3/',
  },
  {
    id: 'club-sodas',
    name: 'Club Soda (Fresh Lemon / Chat Masala / Blue Ocean / Nannari Spl)',
    category: 'Shakes',
    description:
      'Sparkling Fresh Lemon (₹49/₹69), Chat Masala (₹59/₹99), Blue Ocean, Mexican Club & Nannari Spl (₹79/₹99) with basil seeds.',
    price: 49,
    priceLabel: '₹49 – ₹99',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
  },
  {
    id: 'rose-milk-smoothies',
    name: 'Rose Milk & Fruit Smoothies',
    category: 'Shakes',
    description:
      'Creamy Rose Milk (₹59 / ₹99) and Mango, Banana, Pineapple, Green Apple, Strawberry & Honey Banana Smoothies (₹97 / ₹137).',
    price: 59,
    priceLabel: '₹59 – ₹137',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
  },
  {
    id: 'belgian-chocolate-smoothie',
    name: 'Belgian Chocolate Smoothie',
    category: 'Shakes',
    description:
      'Rich cocoa powder, cookies, and Belgian chocolate ice cream blended smooth with chilled milk (Regular / Jumbo).',
    price: 107,
    priceLabel: '₹107 / ₹197',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
  },
  {
    id: 'classic-ice-cream-shakes',
    name: 'Vanilla, Strawberry & Pista Ice Cream Shakes',
    category: 'Shakes',
    description:
      'Thick ice-cream blended milkshakes in classic Vanilla, Strawberry, and Pista flavours.',
    price: 97,
    priceLabel: '₹97',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
  },
  {
    id: 'premium-ice-cream-shakes',
    name: 'Mango, Butterscotch, Chocolate & Tuti Fruti Shakes',
    category: 'Shakes',
    description:
      'Creamy thick shakes including Mango, Butterscotch, Belgian Chocolate, and Tuti Fruti (₹139) plus Black Currant & Fig & Honey (₹137).',
    price: 137,
    priceLabel: '₹137 – ₹139',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
  },
  {
    id: 'kulfi-kesar-pista-shake',
    name: 'Kulfi & Kesar Pista Thick Shakes',
    category: 'Shakes',
    description:
      'Rich Kulfi ice cream blended with full-cream milk and rose syrup, or nutty Kesar Pista shake.',
    price: 149,
    priceLabel: '₹149',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
  },
  {
    id: 'fruit-salad-butterscotch-sundae',
    name: 'Fruit Salad Ice Cream & Butterscotch Bliss',
    category: 'Desserts',
    description:
      'Fresh sliced fruits with vanilla ice cream & honey (₹99), or warm butterscotch cake layered with ice cream & nuts (₹159).',
    price: 99,
    priceLabel: '₹99 / ₹159',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
  },
  {
    id: 'bombastic-brownie-dbc',
    name: 'Bombastic Brownie & Death By Chocolate (DBC)',
    category: 'Desserts',
    description:
      'Homemade choco-truffle brownie with vanilla ice cream & hot fudge (₹179), plus rich double-chocolate custard DBC & Hot Fudge Sundae.',
    price: 179,
    priceLabel: '₹179+',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
    image: '/media/optimized/chocolate-nut-sundae.webp',
    imageSm: '/media/optimized/chocolate-nut-sundae-sm.webp',
    mediaSlotId: 'ig-sundae',
  },
  {
    id: 'signature-sundaes',
    name: 'Puttu Ice Cream, Rainbow Delight & King of Ramnad',
    category: 'Desserts',
    description:
      'Signature house sundaes: Puttu Ice Cream (₹249), Honey Moon Special (₹249), Rainbow Delight (₹333), and King of Ramnad (₹444).',
    price: 249,
    priceLabel: '₹249 – ₹444',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
  },
  {
    id: 'shahi-tukda',
    name: 'Shahi Tukda',
    category: 'Desserts',
    description:
      'Royal golden-fried bread soaked in saffron-cardamom milk and garnished with nuts.',
    price: null,
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
    prepNotes: 'Featured on @umami_nation · pricing pending owner confirmation',
    instagramPostUrl: 'https://www.instagram.com/umami_nation/reel/Dd3G82oRltc/',
  },
];
