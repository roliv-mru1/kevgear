import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import { StorePage } from '../types/store';
import { getHashForPage } from '../utils/storeLogic';

interface HeaderProps {
  cartCount: number;
  currentPage: StorePage;
  onNavigate: (page: StorePage) => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: Array<{ page: StorePage; label: string }> = [
  { page: 'store', label: 'Backpacks' },
  { page: 'materials', label: 'Materials' },
  { page: 'engineering', label: 'Engineering' },
  { page: 'simulation', label: 'Simulation' },
];

export function Header({
  cartCount,
  currentPage,
  onNavigate,
  onOpenCart,
}: HeaderProps) {
  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, page: StorePage) {
    e.preventDefault();
    onNavigate(page);
  }

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">
        <a
          href={getHashForPage('store')}
          onClick={(e) => handleNavClick(e, 'store')}
          className="font-display text-xl font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-sm"
        >
          kevgear
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.page;
            return (
              <motion.a
                key={item.page}
                href={getHashForPage(item.page)}
                onClick={(e) => handleNavClick(e, item.page)}
                aria-current={active ? 'page' : undefined}
                whileTap={{ scale: 0.96 }}
                className={`relative transition-colors whitespace-nowrap shrink-0 py-1.5 ${
                  active
                    ? 'text-slate-950 font-semibold'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="primary-nav-indicator"
                    data-testid="primary-nav-indicator"
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-blue-600 rounded-full"
                    aria-hidden="true"
                  />
                )}
              </motion.a>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onOpenCart}
            aria-label={`Open shopping cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            className="inline-flex items-center gap-2 bg-slate-950 hover:bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Cart</span>
            <span
              data-testid="header-cart-count"
              className="font-mono tabular-nums text-xs bg-white/15 px-1.5 py-0.5 rounded"
            >
              {cartCount}
            </span>
          </motion.button>
        </div>
      </div>
    </header>
  );
}
