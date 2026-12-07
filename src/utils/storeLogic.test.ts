import test from 'node:test';
import assert from 'node:assert/strict';
import { BACKPACK_PRODUCTS } from '../data/products';
import {
  addToCart,
  calculateCartTotals,
  CART_STORAGE_KEY,
  createMockOrder,
  DEFAULT_TEST_PAYMENT,
  DUMMY_STUDENT_SHIPPING,
  filterAndSortProducts,
  FREE_SHIPPING_THRESHOLD,
  generateOrderId,
  getCategoryCounts,
  getHashForPage,
  getPageTabDirection,
  getProductImageForColor,
  loadCartFromStorage,
  parseRouteFromHash,
  recommendPackEngineering,
  removeFromCart,
  saveCartToStorage,
  simulateBackpackLoadout,
  STANDARD_CAMPUS_SHIPPING,
  updateCartQuantity,
  validatePaymentDetails,
  validateShippingDetails,
} from './storeLogic';

test('filterAndSortProducts filters student categories and sorts accurately', () => {
  const all = filterAndSortProducts(BACKPACK_PRODUCTS, 'All');
  assert.equal(all.length, 5);

  const commute = filterAndSortProducts(BACKPACK_PRODUCTS, 'Everyday Commute');
  assert.equal(commute.length, 2);
  assert.ok(commute.every((p) => p.category === 'Everyday Commute'));

  const heavy = filterAndSortProducts(BACKPACK_PRODUCTS, 'Tech & Heavy Load');
  assert.equal(heavy.length, 1);
  assert.equal(heavy[0].maxLaptopFit, '17"');

  const accessories = filterAndSortProducts(BACKPACK_PRODUCTS, 'Accessories');
  assert.equal(accessories.length, 2);

  const counts = getCategoryCounts(BACKPACK_PRODUCTS);
  assert.equal(counts.All, 5);
  assert.equal(counts['Everyday Commute'], 2);
  assert.equal(counts['Tech & Heavy Load'], 1);
  assert.equal(counts.Accessories, 2);
});

test('color-aware cart add, quantity, free-shipping progress over $75, and mock tax work properly', () => {
  const quad = BACKPACK_PRODUCTS[0]; // $68
  const pouch = BACKPACK_PRODUCTS[4]; // $18

  let cart = addToCart([], quad, 'Olive', 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].selectedColor, 'Olive');

  // Adding same product in different color creates a separate line item
  cart = addToCart(cart, quad, 'Navy', 1);
  assert.equal(cart.length, 2);

  // Under $75 threshold -> $6.00 shipping
  let singleCart = addToCart([], quad, 'Olive', 1);
  let underTotals = calculateCartTotals(singleCart);
  assert.equal(underTotals.subtotal, 68);
  assert.equal(underTotals.qualifiesForFreeShipping, false);
  assert.equal(underTotals.amountToFreeShipping, FREE_SHIPPING_THRESHOLD - 68);
  assert.equal(underTotals.shippingFee, STANDARD_CAMPUS_SHIPPING);
  assert.equal(underTotals.tax, 5.44);
  assert.equal(underTotals.total, 79.44);

  // Add pouch ($18) -> $86 >= $75 -> Free Campus Delivery ($0.00)
  singleCart = addToCart(singleCart, pouch, 'Matte Black', 1);
  const overTotals = calculateCartTotals(singleCart);
  assert.equal(overTotals.subtotal, 86);
  assert.equal(overTotals.qualifiesForFreeShipping, true);
  assert.equal(overTotals.amountToFreeShipping, 0);
  assert.equal(overTotals.freeShippingProgress, 100);
  assert.equal(overTotals.shippingFee, 0);
  assert.equal(overTotals.tax, 6.88);
  assert.equal(overTotals.total, 92.88);

  // Quantity update & remove by product + color
  cart = updateCartQuantity(cart, quad.id, 'Olive', 1);
  assert.equal(cart[0].quantity, 2);
  cart = removeFromCart(cart, quad.id, 'Navy');
  assert.equal(cart.length, 1);
});

test('localStorage persistence saves selectedColor and handles corrupt JSON safely', () => {
  const memory = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => memory.get(k) ?? null,
    setItem: (k: string, v: string) => {
      memory.set(k, v);
    },
  };

  const cart = addToCart([], BACKPACK_PRODUCTS[1], 'Olive', 2);
  saveCartToStorage(mockStorage, cart);

  const restored = loadCartFromStorage(mockStorage, BACKPACK_PRODUCTS);
  assert.equal(restored.length, 1);
  assert.equal(restored[0].product.id, BACKPACK_PRODUCTS[1].id);
  assert.equal(restored[0].selectedColor, 'Olive');
  assert.equal(restored[0].quantity, 2);

  memory.set(CART_STORAGE_KEY, '{corrupt');
  assert.deepEqual(loadCartFromStorage(mockStorage, BACKPACK_PRODUCTS), []);
});

test('pre-filled student shipping, test card validation, and #QP order ID generation', () => {
  assert.deepEqual(validateShippingDetails(DUMMY_STUDENT_SHIPPING), {});
  assert.equal(DEFAULT_TEST_PAYMENT.cardNumber, '4242 •••• •••• 4242');
  assert.deepEqual(validatePaymentDetails(DEFAULT_TEST_PAYMENT), {});

  const orderId = generateOrderId(() => 0.5);
  assert.match(orderId, /^#QP-\d{5}$/);

  const cart = addToCart([], BACKPACK_PRODUCTS[2], 'Navy', 1); // $95
  const order = createMockOrder(
    cart,
    DUMMY_STUDENT_SHIPPING,
    DEFAULT_TEST_PAYMENT,
    () => 0.25
  );
  assert.equal(order.orderId, '#QP-32500');
  assert.equal(order.subtotal, 95);
  assert.equal(order.shippingFee, 0);
  assert.equal(order.tax, 7.6);
  assert.equal(order.total, 102.6);
  assert.equal(order.maskedCard, '4242 •••• •••• 4242');
});

test('hash route parsing and generation map all storefront pages', () => {
  assert.equal(parseRouteFromHash(''), 'store');
  assert.equal(parseRouteFromHash('#/'), 'store');
  assert.equal(parseRouteFromHash('#/materials'), 'materials');
  assert.equal(parseRouteFromHash('#/Engineering'), 'engineering');
  assert.equal(parseRouteFromHash('#/simulation'), 'simulation');
  assert.equal(parseRouteFromHash('#/terms'), 'terms');
  assert.equal(parseRouteFromHash('#/customer-service'), 'customer-service');
  assert.equal(parseRouteFromHash('#/unknown'), 'store');

  assert.equal(getHashForPage('store'), '#/');
  assert.equal(getHashForPage('materials'), '#/materials');
  assert.equal(getHashForPage('engineering'), '#/engineering');
  assert.equal(getHashForPage('simulation'), '#/simulation');
  assert.equal(getHashForPage('terms'), '#/terms');
  assert.equal(getHashForPage('customer-service'), '#/customer-service');
});

test('recommendPackEngineering picks Quad 22L, Seminar 28L, or LabPro 32L appropriately', () => {
  const light14 = recommendPackEngineering(BACKPACK_PRODUCTS, '14"', 'light');
  assert.equal(light14.recommendedId, 'kg-quad-22');

  const balanced16 = recommendPackEngineering(BACKPACK_PRODUCTS, '16"', 'balanced');
  assert.equal(balanced16.recommendedId, 'kg-seminar-28');

  const heavy14 = recommendPackEngineering(BACKPACK_PRODUCTS, '14"', 'heavy');
  assert.equal(heavy14.recommendedId, 'kg-labpro-32');

  const light17 = recommendPackEngineering(BACKPACK_PRODUCTS, '17"', 'light');
  assert.equal(light17.recommendedId, 'kg-labpro-32');
});

test('simulateBackpackLoadout computes volume fill, weight, overflow, and IPX4/IPX5 weather protection', () => {
  const quad = BACKPACK_PRODUCTS[0]; // 22L, 790g, IPX4
  const labPro = BACKPACK_PRODUCTS[2]; // 32L, 1290g, IPX5

  const standardQuad = simulateBackpackLoadout(
    quad,
    ['laptop', 'notebook', 'bottle'],
    'drizzle'
  );
  assert.equal(standardQuad.usedVolumeL, 6);
  assert.equal(standardQuad.volumePercent, 27);
  assert.equal(standardQuad.isOverCapacity, false);
  assert.equal(standardQuad.weatherSafe, true);
  assert.equal(standardQuad.comfortRating, 'Balanced');

  const overloadedQuad = simulateBackpackLoadout(
    quad,
    ['laptop', 'textbook', 'notebook', 'bottle', 'cordvault', 'hoodie', 'labkit'],
    'storm'
  );
  assert.equal(overloadedQuad.usedVolumeL, 25.5);
  assert.equal(overloadedQuad.isOverCapacity, true);
  assert.equal(overloadedQuad.weatherSafe, false);
  assert.equal(overloadedQuad.comfortRating, 'Heavy Load');

  const stormLabPro = simulateBackpackLoadout(
    labPro,
    ['laptop', 'textbook', 'labkit'],
    'storm'
  );
  assert.equal(stormLabPro.isOverCapacity, false);
  assert.equal(stormLabPro.weatherSafe, true);
  assert.ok(stormLabPro.weatherStatus.includes('IPX5'));
});

test('getProductImageForColor returns distinct colorway image for every product option', () => {
  for (const product of BACKPACK_PRODUCTS) {
    const resolvedUrls = product.colors.map((color) =>
      getProductImageForColor(product, color.name)
    );
    const uniqueUrls = new Set(resolvedUrls);
    assert.equal(
      uniqueUrls.size,
      product.colors.length,
      `Expected unique colorway images for ${product.id}`
    );
    assert.equal(getProductImageForColor(product), product.imageUrl);
  }
});

test('getPageTabDirection computes forward and backward directions across primary tabs', () => {
  assert.equal(getPageTabDirection('store', 'materials'), 1);
  assert.equal(getPageTabDirection('materials', 'simulation'), 1);
  assert.equal(getPageTabDirection('simulation', 'engineering'), -1);
  assert.equal(getPageTabDirection('engineering', 'store'), -1);
  assert.equal(getPageTabDirection('store', 'store'), 1);
});


