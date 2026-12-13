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
}

export const INITIAL_MENU_DISHES: MenuDish[] = [
  {
    id: 'tandoori-chicken',
    name: 'Tandoori Chicken',
    category: 'Tandoori',
    description:
      'Clay-oven roasted chicken marinated in warm spices, hung curd, and charred over embers — served with mint chutney, white dip, and onions.',
    price: null,
    dietary: 'non-veg',
    dietaryConfirmed: true,
    availability: 'provisional',
    isFeatured: true,
    isSignatureLead: true,
    signatureOrder: 1,
    signatureSubtitle: 'Signature · Clay Oven Classic',
    prepNotes: 'Photographed from client gallery · portion pricing pending owner confirmation',
    image: '/media/optimized/tandoori-chicken-platter.webp',
    imageSm: '/media/optimized/tandoori-chicken-platter-sm.webp',
    mediaSlotId: 'ig-tandoori',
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
    availability: 'provisional',
    isFeatured: true,
    isSignatureLead: true,
    signatureOrder: 2,
    signatureSubtitle: 'Signature · Dum Biryani',
    prepNotes: 'Photographed alongside parotta & masala curry · final price pending owner confirmation',
    image: '/media/optimized/grand-biryani-parotta-spread.webp',
    imageSm: '/media/optimized/grand-biryani-parotta-spread-sm.webp',
    mediaSlotId: 'ig-biryani',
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
    availability: 'provisional',
    isFeatured: true,
    isSignatureLead: true,
    signatureOrder: 3,
    signatureSubtitle: 'Signature · High-Flame Wok',
    prepNotes: 'Photographed from client gallery · pricing pending owner confirmation',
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
    availability: 'provisional',
    isFeatured: true,
    isSignatureLead: true,
    signatureOrder: 5,
    signatureSubtitle: 'Signature · Chilled Dessert Glass',
    prepNotes: 'Photographed from client gallery · variant pricing pending owner confirmation',
    image: '/media/optimized/falooda-ice-cream-glass.webp',
    imageSm: '/media/optimized/falooda-ice-cream-glass-sm.webp',
    mediaSlotId: 'ig-falooda',
  },
  {
    id: 'barbecue-charcoal-grill',
    name: 'Barbecue Grill Selection',
    category: 'Barbecue',
    description:
      'Smoky live-charcoal grilled skewers glazed with house spice rubs and aromatic butter.',
    price: null,
    dietary: 'unconfirmed',
    dietaryConfirmed: false,
    availability: 'provisional',
    prepNotes: 'Research lead · varieties & pricing pending owner menu confirmation',
  },
  {
    id: 'arabian-mandi',
    name: 'Mandi',
    category: 'Mandi',
    description:
      'Slow-steamed spiced aromatic rice served alongside tender roasted meat and smoky tomato salsa.',
    price: null,
    dietary: 'unconfirmed',
    dietaryConfirmed: false,
    availability: 'provisional',
    prepNotes: 'Research lead · portion options & pricing pending owner confirmation',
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
    prepNotes: 'Research lead · platter inclusions & pricing pending owner confirmation',
  },
  {
    id: 'tandoor-roti-parotta',
    name: 'Tandoor Roti & Flaky Parotta',
    category: 'Breads',
    description:
      'Warm hand-stretched rotis, naan, and crisp layered parottas served fresh from the tawa and tandoor.',
    price: null,
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'provisional',
    image: '/media/optimized/tandoori-chicken-platter.webp',
    imageSm: '/media/optimized/tandoori-chicken-platter-sm.webp',
  },
  {
    id: 'mint-cooler-lemonade',
    name: 'Mint Cooler / Ginger Pineapple / Mexican Lemonade',
    category: 'Shakes',
    description:
      'Fresh mint swirled with lemon, crushed ice, and cooling sweet basil seeds in Regular or Jumbo pours.',
    price: 59,
    priceLabel: '₹59 / ₹89',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
    image: '/media/optimized/mint-cooler-mason-jar.webp',
    imageSm: '/media/optimized/mint-cooler-mason-jar-sm.webp',
    mediaSlotId: 'ig-cooler',
  },
  {
    id: 'ice-cream-shakes',
    name: 'Kulfi, Kesar Pista & Classic Ice Cream Shakes',
    category: 'Shakes',
    description:
      'Thick ice-cream blended shakes including Vanilla/Strawberry/Pista (₹97), Mango/Chocolate/Butterscotch (₹139), Black Currant/Fig & Honey (₹137), and Kulfi/Kesar Pista (₹149).',
    price: 97,
    priceLabel: '₹97 – ₹149',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
  },
  {
    id: 'rose-milk-belgian-smoothie',
    name: 'Rose Milk & Belgian Chocolate Smoothies',
    category: 'Shakes',
    description:
      'Classic creamy Rose Milk (₹59/₹99), fruit smoothies (₹97/₹137), and rich Belgian Chocolate smoothie (₹107/₹197).',
    price: 59,
    priceLabel: '₹59 – ₹197',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
  },
  {
    id: 'death-by-chocolate-sundae',
    name: 'Death By Chocolate (DBC) & Hot Fudge Sundae',
    category: 'Desserts',
    description:
      'Double chocolate custard ice cream layered with warm fudge, roasted cashews, and signature sundaes (Fruit Salad ₹99, Butterscotch Bliss ₹159, Bombastic Brownie ₹179, Puttu Ice Cream ₹249, King of Ramnad ₹444).',
    price: 179,
    priceLabel: '₹99 – ₹444',
    dietary: 'veg',
    dietaryConfirmed: true,
    availability: 'available',
    isFeatured: true,
    image: '/media/optimized/chocolate-nut-sundae.webp',
    imageSm: '/media/optimized/chocolate-nut-sundae-sm.webp',
    mediaSlotId: 'ig-sundae',
  },
  {
    id: 'chicken-pops-nuggets',
    name: 'Chicken Pops & Chicken Nuggets',
    category: 'Platters',
    description:
      'Crunchy bite-sized spiced chicken pops (₹119) and golden chicken nuggets (₹129) from the Crunchy & Munchy Snacks menu.',
    price: 119,
    priceLabel: '₹119 / ₹129',
    dietary: 'non-veg',
    dietaryConfirmed: true,
    availability: 'available',
  },
];
