export type StorePage =
  | 'store'
  | 'materials'
  | 'engineering'
  | 'simulation'
  | 'terms'
  | 'customer-service';

export type LoadProfile = 'light' | 'balanced' | 'heavy';

export type CampusWeather = 'clear' | 'drizzle' | 'storm';

export interface GearItemSpec {
  id: string;
  label: string;
  volumeL: number;
  weightGrams: number;
}

export type BackpackCategory =
  | 'All'
  | 'Everyday Commute'
  | 'Tech & Heavy Load'
  | 'Accessories';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'capacity-desc';

export type ColorName = 'Matte Black' | 'Olive' | 'Heather Grey' | 'Navy';

export interface ColorOption {
  name: ColorName;
  hex: string;
}

export interface StudentReview {
  id: string;
  author: string;
  program: string;
  rating: number;
  comment: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<BackpackCategory, 'All'>;
  price: number;
  capacityL: number;
  weightGrams: number;
  maxLaptopFit: '14"' | '16"' | '17"';
  laptopSleeveDimensions: string;
  material: string;
  weatherRating: string;
  ergonomicStraps: string;
  colors: ColorOption[];
  shortDesc: string;
  highlights: string[];
  reviews: StudentReview[];
  imageUrl: string;
  colorImages?: Partial<Record<ColorName, string>>;
  featuredTag?: string;
}

export interface CartItem {
  product: Product;
  selectedColor: ColorName;
  quantity: number;
}

export interface ShippingDetails {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface PaymentDetails {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

export interface OrderConfirmation {
  orderId: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  tax: number;
  total: number;
  shipping: ShippingDetails;
  maskedCard: string;
}
