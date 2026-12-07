import { useMemo } from 'react';
import { motion } from 'motion/react';
import { BACKPACK_PRODUCTS, CATEGORIES } from '../data/products';
import { BackpackCategory, ColorName, Product, SortOption } from '../types/store';
import { getCategoryCounts } from '../utils/storeLogic';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products?: Product[];
  selectedCategory?: BackpackCategory;
  onSelectCategory?: (category: BackpackCategory) => void;
  categoryCounts?: Partial<Record<BackpackCategory, number>>;
  sortBy?: SortOption;
  onChangeSort?: (sort: SortOption) => void;
  onAddToCart?: (product: Product, color: ColorName) => void;
  onInspectProduct?: (product: Product, color?: ColorName) => void;
}

export function ProductGrid({
  products = BACKPACK_PRODUCTS,
  selectedCategory = 'All',
  onSelectCategory = () => {},
  categoryCounts,
  sortBy = 'featured',
  onChangeSort = () => {},
  onAddToCart = () => {},
  onInspectProduct = () => {},
}: ProductGridProps) {
  const resolvedCounts = useMemo(() => {
    const fallback = getCategoryCounts(BACKPACK_PRODUCTS);
    return {
      All: categoryCounts?.All ?? fallback.All,
      'Everyday Commute':
        categoryCounts?.['Everyday Commute'] ?? fallback['Everyday Commute'],
      'Tech & Heavy Load':
        categoryCounts?.['Tech & Heavy Load'] ?? fallback['Tech & Heavy Load'],
      Accessories: categoryCounts?.Accessories ?? fallback.Accessories,
    };
  }, [categoryCounts]);

  return (
    <section
      id="catalog"
      aria-labelledby="catalog-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 border-t border-slate-200"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div>
          <h2
            id="catalog-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight"
          >
            Student Packs &amp; Accessories
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 tabular-nums">
            Showing {products.length} {products.length === 1 ? 'item' : 'items'}
            {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ' across all categories'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 min-w-0">
          <div
            role="group"
            aria-label="Filter products by category"
            className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-lg overflow-x-auto max-w-full"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <motion.button
                  key={category}
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onSelectCategory(category)}
                  aria-pressed={isActive}
                  className={`relative px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                    isActive
                      ? 'text-slate-950'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="catalog-category-tab"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      className="absolute inset-0 bg-white rounded-md shadow-sm"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {category}{' '}
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums ml-0.5">
                      {resolvedCounts[category] ?? 0}
                    </span>
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label
              htmlFor="sort-select"
              className="text-xs font-medium text-slate-500 whitespace-nowrap"
            >
              Sort
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onChangeSort(e.target.value as SortOption)}
              className="bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-800 px-3 py-2 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="capacity-desc">Capacity: Largest</option>
            </select>
          </div>
        </div>
      </div>

      <motion.div
        key={`${selectedCategory}-${sortBy}`}
        initial={{ opacity: 0.45, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        data-testid="product-grid"
        className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onInspect={onInspectProduct}
          />
        ))}
      </motion.div>
    </section>
  );
}