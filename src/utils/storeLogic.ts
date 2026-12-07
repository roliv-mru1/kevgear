import {
  BackpackCategory,
  CartItem,
  ColorName,
  OrderConfirmation,
  PaymentDetails,
  Product,
  ShippingDetails,
  SortOption,
} from '../types/store';

export const CART_STORAGE_KEY = 'kevgear_student_cart_v2';
export const FREE_SHIPPING_THRESHOLD = 75;
export const STANDARD_CAMPUS_SHIPPING = 6;
export const SIMULATED_TAX_RATE = 0.08;

export const DEFAULT_TEST_PAYMENT: PaymentDetails = {
  cardholderName: 'Jordan Patel',
  cardNumber: '4242 •••• •••• 4242',
  expiry: '12/28',
  cvc: '424',
};

export const DUMMY_STUDENT_SHIPPING: ShippingDetails = {
  fullName: 'Jordan Patel',
  email: 'jordan.patel@stateuniv.edu',
  address: 'North Quad Hall, Room 412',
  city: 'Ann Arbor, MI',
  postalCode: '48104',
  country: 'United States',
};

export function filterAndSortProducts(
  products: Product[],
  category: BackpackCategory,
  sortBy: SortOption = 'featured'
): Product[] {
  const safeProducts = Array.isArray(products) ? products : [];
  const filtered =
    category === 'All'
      ? [...safeProducts]
      : safeProducts.filter((item) => item.category === category);

  switch (sortBy) {
    case 'price-asc':
      return filtered.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return filtered.sort((a, b) => b.price - a.price);
    case 'capacity-desc':
      return filtered.sort((a, b) => b.capacityL - a.capacityL);
    case 'featured':
    default:
      return filtered;
  }
}

export function getCategoryCounts(products: Product[]): Record<BackpackCategory, number> {
  const safeProducts = Array.isArray(products) ? products : [];
  const counts: Record<BackpackCategory, number> = {
    All: safeProducts.length,
    'Everyday Commute': 0,
    'Tech & Heavy Load': 0,
    Accessories: 0,
  };
  for (const product of safeProducts) {
    counts[product.category] += 1;
  }
  return counts;
}

export function addToCart(
  items: CartItem[],
  product: Product,
  selectedColor?: ColorName,
  quantity = 1
): CartItem[] {
  const color = selectedColor ?? product.colors[0].name;
  const safeQty = Math.max(1, Math.floor(quantity));
  const existingIndex = items.findIndex(
    (item) => item.product.id === product.id && item.selectedColor === color
  );
  if (existingIndex === -1) {
    return [...items, { product, selectedColor: color, quantity: safeQty }];
  }
  return items.map((item, idx) =>
    idx === existingIndex ? { ...item, quantity: item.quantity + safeQty } : item
  );
}

export function updateCartQuantity(
  items: CartItem[],
  productId: string,
  selectedColor: ColorName,
  delta: number
): CartItem[] {
  return items
    .map((item) =>
      item.product.id === productId && item.selectedColor === selectedColor
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeFromCart(
  items: CartItem[],
  productId: string,
  selectedColor: ColorName
): CartItem[] {
  return items.filter(
    (item) => !(item.product.id === productId && item.selectedColor === selectedColor)
  );
}

export function calculateCartTotals(items: CartItem[]): {
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  tax: number;
  total: number;
  freeShippingProgress: number;
  amountToFreeShipping: number;
  qualifiesForFreeShipping: boolean;
} {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const shippingFee =
    subtotal === 0 || qualifiesForFreeShipping ? 0 : STANDARD_CAMPUS_SHIPPING;
  const tax = Math.round(subtotal * SIMULATED_TAX_RATE * 100) / 100;
  const total = Math.round((subtotal + shippingFee + tax) * 100) / 100;

  return {
    itemCount,
    subtotal,
    shippingFee,
    tax,
    total,
    freeShippingProgress,
    amountToFreeShipping,
    qualifiesForFreeShipping,
  };
}

export function formatCurrency(amount: number): string {
  return `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

export function loadCartFromStorage(
  storage: StorageLike | undefined,
  catalog: Product[]
): CartItem[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const catalogMap = new Map(catalog.map((p) => [p.id, p]));
    const restored: CartItem[] = [];
    for (const entry of parsed) {
      if (
        entry &&
        typeof entry.productId === 'string' &&
        typeof entry.quantity === 'number' &&
        entry.quantity > 0
      ) {
        const product = catalogMap.get(entry.productId);
        if (product) {
          const validColor =
            product.colors.find((c) => c.name === entry.selectedColor)?.name ??
            product.colors[0].name;
          restored.push({
            product,
            selectedColor: validColor,
            quantity: Math.floor(entry.quantity),
          });
        }
      }
    }
    return restored;
  } catch {
    return [];
  }
}

export function saveCartToStorage(
  storage: StorageLike | undefined,
  items: CartItem[]
): void {
  if (!storage) return;
  try {
    const compact = items.map((item) => ({
      productId: item.product.id,
      selectedColor: item.selectedColor,
      quantity: item.quantity,
    }));
    storage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
  } catch {
    // Ignore storage restriction errors
  }
}

export function validateShippingDetails(
  details: ShippingDetails
): Partial<Record<keyof ShippingDetails, string>> {
  const errors: Partial<Record<keyof ShippingDetails, string>> = {};
  if (!details.fullName.trim()) {
    errors.fullName = 'Student full name is required.';
  }
  if (!details.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!details.address.trim()) {
    errors.address = 'Campus hall or street address is required.';
  }
  if (!details.city.trim()) {
    errors.city = 'City and state are required.';
  }
  if (!details.postalCode.trim()) {
    errors.postalCode = 'Postal code is required.';
  }
  if (!details.country.trim()) {
    errors.country = 'Country is required.';
  }
  return errors;
}

export function validatePaymentDetails(
  details: PaymentDetails
): Partial<Record<keyof PaymentDetails, string>> {
  const errors: Partial<Record<keyof PaymentDetails, string>> = {};
  if (!details.cardholderName.trim()) {
    errors.cardholderName = 'Cardholder name is required.';
  }
  const normalizedCard = details.cardNumber.replace(/\s+/g, '');
  const isMaskedTestCard = normalizedCard === '4242••••••••4242';
  const digitsOnly = details.cardNumber.replace(/\D/g, '');
  if (!isMaskedTestCard && digitsOnly.length < 13) {
    errors.cardNumber = 'Enter the simulated card number (4242 •••• •••• 4242).';
  }
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(details.expiry.trim())) {
    errors.expiry = 'Use MM/YY format.';
  }
  if (!/^\d{3,4}$/.test(details.cvc.trim())) {
    errors.cvc = 'Enter 3 or 4 digit CVC.';
  }
  return errors;
}

export function generateOrderId(randomFn: () => number = Math.random): string {
  const num = Math.floor(10000 + randomFn() * 90000);
  return `#QP-${num}`;
}

export function maskCardDisplay(cardNumber: string): string {
  const trimmed = cardNumber.trim();
  if (trimmed === '4242 •••• •••• 4242') return trimmed;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length >= 4) {
    const last4 = digits.slice(-4);
    const first4 = digits.length >= 8 ? digits.slice(0, 4) : '••••';
    return `${first4} •••• •••• ${last4}`;
  }
  return '4242 •••• •••• 4242';
}

export function createMockOrder(
  items: CartItem[],
  shipping: ShippingDetails,
  payment: PaymentDetails,
  randomFn: () => number = Math.random
): OrderConfirmation {
  const totals = calculateCartTotals(items);
  return {
    orderId: generateOrderId(randomFn),
    createdAt: new Date().toISOString(),
    items: items.map((item) => ({ ...item })),
    subtotal: totals.subtotal,
    shippingFee: totals.shippingFee,
    tax: totals.tax,
    total: totals.total,
    shipping: { ...shipping },
    maskedCard: maskCardDisplay(payment.cardNumber),
  };
}

export function parseRouteFromHash(hash: string): import('../types/store').StorePage {
  const cleaned = hash.replace(/^#\/?/, '').toLowerCase();
  if (cleaned === 'materials') return 'materials';
  if (cleaned === 'engineering') return 'engineering';
  if (cleaned === 'simulation') return 'simulation';
  if (cleaned === 'terms') return 'terms';
  if (cleaned === 'customer-service') return 'customer-service';
  return 'store';
}

export function getHashForPage(page: import('../types/store').StorePage): string {
  switch (page) {
    case 'materials':
      return '#/materials';
    case 'engineering':
      return '#/engineering';
    case 'simulation':
      return '#/simulation';
    case 'terms':
      return '#/terms';
    case 'customer-service':
      return '#/customer-service';
    case 'store':
    default:
      return '#/';
  }
}

export function recommendPackEngineering(
  products: Product[],
  laptopSize: '14"' | '16"' | '17"',
  loadProfile: import('../types/store').LoadProfile
): {
  recommendedId: string;
  reason: string;
  clearanceNote: string;
} {
  const safeProducts = Array.isArray(products) ? products : [];

  if (laptopSize === '17"' || loadProfile === 'heavy') {
    const lab =
      safeProducts.find((p) => p.id === 'kg-labpro-32') ?? safeProducts[0];
    return {
      recommendedId: lab?.id ?? 'kg-labpro-32',
      reason:
        '32L clamshell volume and molded EVA load-lifter yoke stabilize 17" workstations and heavy lab kits.',
      clearanceNote: lab?.laptopSleeveDimensions ?? 'Fits up to 17" suspended bay',
    };
  }

  if (laptopSize === '16"' || loadProfile === 'balanced') {
    const seminar =
      safeProducts.find((p) => p.id === 'kg-seminar-28') ?? safeProducts[0];
    return {
      recommendedId: seminar?.id ?? 'kg-seminar-28',
      reason:
        '28L dual-compartment architecture keeps a 16" laptop isolated from textbooks and chargers.',
      clearanceNote: seminar?.laptopSleeveDimensions ?? 'Fits up to 16" suspended bay',
    };
  }

  const quad =
    safeProducts.find((p) => p.id === 'kg-quad-22') ?? safeProducts[0];
  return {
    recommendedId: quad?.id ?? 'kg-quad-22',
    reason:
      '22L streamlined silhouette eliminates dead weight for light 14" ultrabook commutes across campus.',
    clearanceNote: quad?.laptopSleeveDimensions ?? 'Fits up to 14" suspended bay',
  };
}

export const SIMULATION_GEAR_ITEMS: import('../types/store').GearItemSpec[] = [
  { id: 'laptop', label: '16" Student Laptop', volumeL: 2.5, weightGrams: 1650 },
  { id: 'textbook', label: 'Hardcover Textbook', volumeL: 4.0, weightGrams: 1450 },
  { id: 'notebook', label: 'Lab Notebook & Folders', volumeL: 2.0, weightGrams: 520 },
  { id: 'bottle', label: '32 oz Insulated Flask', volumeL: 1.5, weightGrams: 480 },
  { id: 'cordvault', label: 'CordVault Charger Kit', volumeL: 1.5, weightGrams: 410 },
  { id: 'hoodie', label: 'Campus Hoodie / Shell', volumeL: 5.5, weightGrams: 580 },
  { id: 'labkit', label: 'Robotics Lab Case', volumeL: 8.5, weightGrams: 1850 },
];

export function simulateBackpackLoadout(
  pack: Product,
  selectedGearIds: string[],
  weather: import('../types/store').CampusWeather
): {
  usedVolumeL: number;
  volumePercent: number;
  isOverCapacity: boolean;
  gearWeightGrams: number;
  totalWeightKg: number;
  comfortRating: 'Balanced' | 'Moderate' | 'Heavy Load';
  weatherStatus: string;
  weatherSafe: boolean;
} {
  const chosen = SIMULATION_GEAR_ITEMS.filter((item) =>
    selectedGearIds.includes(item.id)
  );
  const usedVolumeL =
    Math.round(chosen.reduce((sum, item) => sum + item.volumeL, 0) * 10) / 10;
  const volumePercent = Math.round((usedVolumeL / pack.capacityL) * 100);
  const isOverCapacity = usedVolumeL > pack.capacityL;

  const gearWeightGrams = chosen.reduce((sum, item) => sum + item.weightGrams, 0);
  const totalWeightKg =
    Math.round(((pack.weightGrams + gearWeightGrams) / 1000) * 100) / 100;

  let comfortRating: 'Balanced' | 'Moderate' | 'Heavy Load' = 'Balanced';
  if (totalWeightKg >= 6.2) {
    comfortRating = 'Heavy Load';
  } else if (totalWeightKg >= 4.0) {
    comfortRating = 'Moderate';
  }

  let weatherSafe = true;
  let weatherStatus = 'Dry & Protected — Clear campus conditions.';
  if (weather === 'drizzle') {
    weatherStatus = `${pack.weatherRating} sheds light rain cleanly across quad crossings.`;
  } else if (weather === 'storm') {
    if (pack.weatherRating.includes('IPX5')) {
      weatherStatus =
        'Seam-taped IPX5 shell & storm zippers keep electronics dry in heavy rain.';
    } else {
      weatherSafe = false;
      weatherStatus =
        'IPX4 shell handles moderate rain, but sustained downpours favor IPX5 LabPro 32L.';
    }
  }

  return {
    usedVolumeL,
    volumePercent,
    isOverCapacity,
    gearWeightGrams,
    totalWeightKg,
    comfortRating,
    weatherStatus,
    weatherSafe,
  };
}

export function getProductImageForColor(
  product: Product,
  selectedColor?: ColorName
): string {
  if (selectedColor && product.colorImages?.[selectedColor]) {
    return product.colorImages[selectedColor] as string;
  }
  return product.imageUrl;
}

const PAGE_TAB_ORDER: Record<import('../types/store').StorePage, number> = {
  store: 0,
  materials: 1,
  engineering: 2,
  simulation: 3,
  terms: 4,
  'customer-service': 5,
};

export function getPageTabDirection(
  fromPage: import('../types/store').StorePage,
  toPage: import('../types/store').StorePage
): number {
  if (fromPage === toPage) return 1;
  return PAGE_TAB_ORDER[toPage] >= PAGE_TAB_ORDER[fromPage] ? 1 : -1;
}