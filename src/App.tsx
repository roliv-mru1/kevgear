import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { PlasmicComponent, PlasmicRootProvider } from '@plasmicapp/loader-react';
import { PLASMIC } from './plasmic-init';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { CustomerServicePage } from './components/CustomerServicePage';
import { DemoBanner } from './components/DemoBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductGrid } from './components/ProductGrid';
import { SpecsModal } from './components/SpecsModal';
import { TermsPage } from './components/TermsPage';
import { BACKPACK_PRODUCTS } from './data/products';
import {
  BackpackCategory,
  CartItem,
  ColorName,
  Product,
  SortOption,
  StorePage,
} from './types/store';
import {
  addToCart,
  calculateCartTotals,
  filterAndSortProducts,
  getCategoryCounts,
  getHashForPage,
  getPageTabDirection,
  loadCartFromStorage,
  parseRouteFromHash,
  removeFromCart,
  saveCartToStorage,
  updateCartQuantity,
} from './utils/storeLogic';

declare global {
  interface Window {
    __kevgearAddToCart?: (product: Product, color?: ColorName) => void;
    __kevgearInspectProduct?: (product: Product, color?: ColorName) => void;
  }
}

const MOBILE_PAGE_LINKS: Array<{ page: StorePage; label: string }> = [
  { page: 'store', label: 'Backpacks' },
  { page: 'materials', label: 'Materials' },
  { page: 'engineering', label: 'Engineering' },
  { page: 'simulation', label: 'Simulation' },
];

const PLASMIC_PAGE_MAP: Partial<Record<StorePage, string>> = {
  store: 'Homepage',
  materials: 'Materials',
  engineering: 'Engineering',
  simulation: 'Simulation',
};

const pageTransitionVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction * 20,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -20,
  }),
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<StorePage>(() =>
    parseRouteFromHash(typeof window !== 'undefined' ? window.location.hash : '')
  );
  const [pageDirection, setPageDirection] = useState<number>(1);
  const prevPageRef = useRef<StorePage>(currentPage);
  const scrollTimeoutRef = useRef<number | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<BackpackCategory>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadCartFromStorage(
      typeof window !== 'undefined' ? window.localStorage : undefined,
      BACKPACK_PRODUCTS
    )
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [inspectedState, setInspectedState] = useState<{
    product: Product;
    color?: ColorName;
  } | null>(null);

  useEffect(() => {
    saveCartToStorage(
      typeof window !== 'undefined' ? window.localStorage : undefined,
      cartItems
    );
  }, [cartItems]);

  const categoryCounts = useMemo(() => getCategoryCounts(BACKPACK_PRODUCTS), []);

  const visibleProducts = useMemo(
    () => filterAndSortProducts(BACKPACK_PRODUCTS, selectedCategory, sortBy),
    [selectedCategory, sortBy]
  );

  const { itemCount } = useMemo(() => calculateCartTotals(cartItems), [cartItems]);

  function scrollToCatalog(attempt = 0) {
    if (typeof document === 'undefined') return;
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      return;
    }
    if (attempt < 10) {
      window.setTimeout(() => scrollToCatalog(attempt + 1), 50);
    }
  }

  function handleNavigate(page: StorePage) {
    setPageDirection(getPageTabDirection(prevPageRef.current, page));
    prevPageRef.current = page;
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const targetHash = getHashForPage(page);
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  useEffect(() => {
    function handleHashChange() {
      if (window.location.hash === '#catalog') {
        setPageDirection(getPageTabDirection(prevPageRef.current, 'store'));
        prevPageRef.current = 'store';
        setCurrentPage('store');
        scrollToCatalog();
        return;
      }
      const nextPage = parseRouteFromHash(window.location.hash);
      setPageDirection(getPageTabDirection(prevPageRef.current, nextPage));
      prevPageRef.current = nextPage;
      setCurrentPage(nextPage);
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      if (scrollTimeoutRef.current !== null) {
        window.clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  function handleShopBackpacks() {
    if (scrollTimeoutRef.current !== null) {
      window.clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = null;
    }
    if (currentPage !== 'store') {
      handleNavigate('store');
      scrollTimeoutRef.current = window.setTimeout(() => {
        scrollToCatalog();
        scrollTimeoutRef.current = null;
      }, 100);
      return;
    }
    scrollToCatalog();
  }

  function handleAddToCart(product: Product, color?: ColorName) {
    console.log('App handleAddToCart received:', product?.id, color);
    setCartItems((prev) => addToCart(prev, product, color, 1));
    setIsCartOpen(true);
  }

  function handleInspectProduct(product: Product, color?: ColorName) {
    console.log('App onInspectProduct received:', product?.id, color);
    setInspectedState({ product, color });
  }

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.__kevgearAddToCart = handleAddToCart;
    window.__kevgearInspectProduct = handleInspectProduct;
    return () => {
      delete window.__kevgearAddToCart;
      delete window.__kevgearInspectProduct;
    };
  });

  function handleUpdateQuantity(productId: string, color: ColorName, delta: number) {
    setCartItems((prev) => updateCartQuantity(prev, productId, color, delta));
  }

  function handleRemoveItem(productId: string, color: ColorName) {
    setCartItems((prev) => removeFromCart(prev, productId, color));
  }

  function handleProceedToCheckout() {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  }

  function handleOrderComplete() {
    setCartItems([]);
  }

  const plasmicPageName = PLASMIC_PAGE_MAP[currentPage];

  return (
    <PlasmicRootProvider loader={PLASMIC}>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen w-full max-w-full flex flex-col bg-slate-50 text-slate-900">
          <div className="sticky top-0 z-40 w-full">
            <DemoBanner />
            <Header
              cartCount={itemCount}
              currentPage={currentPage}
              onNavigate={handleNavigate}
              onOpenCart={() => setIsCartOpen(true)}
            />
            <div className="w-full bg-blue-50 border-b border-blue-100 px-4 py-1.5 text-center">
              <p className="text-xs sm:text-sm font-medium text-slate-900">
                <span className="inline-block font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider bg-blue-600 text-white px-2 py-0.5 rounded mr-2">
                  Student Sale
                </span>
                Save <span className="font-semibold text-blue-700">15%</span> on campus backpacks with code{' '}
                <span className="font-mono font-semibold bg-white border border-blue-200 px-1.5 py-0.5 rounded text-slate-950">
                  STUDENT15
                </span>{' '}
                <span className="text-slate-500 text-xs">(Demo)</span>
              </p>
            </div>
          </div>

          <nav
            aria-label="Mobile page navigation"
            className="md:hidden w-full bg-white border-b border-slate-200 px-4 py-2 flex items-center gap-2 overflow-x-auto"
          >
            {MOBILE_PAGE_LINKS.map((item) => {
              const active = currentPage === item.page;
              return (
                <motion.a
                  key={item.page}
                  href={getHashForPage(item.page)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.page);
                  }}
                  aria-current={active ? 'page' : undefined}
                  whileTap={{ scale: 0.96 }}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-slate-950 text-white border-slate-950'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="mobile-nav-pill"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 bg-blue-500 rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </motion.a>
              );
            })}
          </nav>

          <main className="flex-1 w-full max-w-full min-w-0 overflow-x-hidden">
            <motion.div
              key={currentPage}
              custom={pageDirection}
              variants={pageTransitionVariants}
              initial="enter"
              animate="center"
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              data-testid={`page-view-${currentPage}`}
              className="w-full max-w-full min-w-0"
            >
              {plasmicPageName && (
                <PlasmicComponent
                  component={plasmicPageName}
                  componentProps={{
                    featuredProduct: BACKPACK_PRODUCTS[1],
                    products: BACKPACK_PRODUCTS,
                    onAddToCart: handleAddToCart,
                    onInspectProduct: handleInspectProduct,
                    onShopBackpacks: handleShopBackpacks,
                    onBackToCatalog: () => handleNavigate('store'),
                    onNavigate: handleNavigate,
                  }}
                />
              )}

              {currentPage === 'store' && (
                <ProductGrid
                  products={visibleProducts}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  categoryCounts={categoryCounts}
                  sortBy={sortBy}
                  onChangeSort={setSortBy}
                  onAddToCart={handleAddToCart}
                  onInspectProduct={handleInspectProduct}
                />
              )}

              {currentPage === 'terms' && (
                <>
                  <TermsPage
                    onBackToCatalog={() => handleNavigate('store')}
                    onOpenCustomerService={() => handleNavigate('customer-service')}
                  />
                  <Footer onNavigate={handleNavigate} />
                </>
              )}

              {currentPage === 'customer-service' && (
                <>
                  <CustomerServicePage
                    onBackToCatalog={() => handleNavigate('store')}
                    onOpenTerms={() => handleNavigate('terms')}
                  />
                  <Footer onNavigate={handleNavigate} />
                </>
              )}
            </motion.div>
          </main>

          <SpecsModal
            product={inspectedState?.product ?? null}
            initialColor={inspectedState?.color}
            onClose={() => setInspectedState(null)}
            onAddToCart={handleAddToCart}
          />

          <CartDrawer
            isOpen={isCartOpen}
            items={cartItems}
            onClose={() => setIsCartOpen(false)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onProceedToCheckout={handleProceedToCheckout}
          />

          <CheckoutModal
            isOpen={isCheckoutOpen}
            items={cartItems}
            onClose={() => setIsCheckoutOpen(false)}
            onOrderComplete={handleOrderComplete}
          />
        </div>
      </MotionConfig>
    </PlasmicRootProvider>
  );
}
