import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, SlidersHorizontal } from 'lucide-react';
import { ColorName, Product } from '../types/store';
import { formatCurrency, getProductImageForColor } from '../utils/storeLogic';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, color: ColorName) => void;
  onInspect: (product: Product, color: ColorName) => void;
}

export function ProductCard({
  product,
  onAddToCart,
  onInspect,
}: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState<ColorName>(product.colors[0].name);
  const [isClicking, setIsClicking] = useState(false);

  const activeImageSrc = getProductImageForColor(product, selectedColor);
  const activeColorOption =
    product.colors.find((c) => c.name === selectedColor) ?? product.colors[0];

  function handleInspectWithAnimation() {
    setIsClicking(true);
    setTimeout(() => setIsClicking(false), 180);
    onInspect(product, selectedColor);
  }

  return (
    <motion.article
      data-testid={`product-card-${product.id}`}
      animate={isClicking ? { scale: 0.985 } : { scale: 1 }}
      transition={{ type: 'spring', stiffness: 450, damping: 30 }}
      className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-shadow duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md"
    >
      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={handleInspectWithAnimation}
        aria-label={`View details for ${product.name}`}
        className="relative block w-full aspect-[4/3] bg-slate-100 overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${product.id}-${selectedColor}`}
            initial={{ opacity: 0.55, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.45, scale: 1.01 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full"
          >
            <ProductImage
              src={activeImageSrc}
              alt={`${product.name} in ${selectedColor}`}
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        </AnimatePresence>
      </motion.button>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
          <span className="font-medium text-slate-700">{product.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{product.capacityL}L</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">Fits {product.maxLaptopFit}</span>
          {product.featuredTag && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-blue-700 font-medium">{product.featuredTag}</span>
            </>
          )}
        </div>

        <div className="mt-2 flex items-baseline justify-between gap-3">
          <h3 className="font-display text-base font-semibold text-slate-950 leading-snug">
            <button
              type="button"
              onClick={handleInspectWithAnimation}
              className="text-left hover:text-blue-600 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-sm"
            >
              {product.name}
            </button>
          </h3>
          <span className="font-mono text-[15px] font-semibold text-slate-950 tabular-nums shrink-0">
            {formatCurrency(product.price)}
          </span>
        </div>

        <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
          {product.shortDesc}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div
            role="group"
            aria-label={`Color options for ${product.name}`}
            className="flex items-center gap-2"
          >
            {product.colors.map((color) => {
              const isSelected = selectedColor === color.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color.name)}
                  aria-label={`${color.name} colorway for ${product.name}`}
                  aria-pressed={isSelected}
                  title={color.name}
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isSelected
                      ? 'ring-2 ring-blue-600 ring-offset-2 scale-105'
                      : 'ring-1 ring-slate-300 hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>
          <span
            data-testid={`card-color-label-${product.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 truncate"
          >
            <span
              className="w-2.5 h-2.5 rounded-full border border-slate-300 shrink-0"
              style={{ backgroundColor: activeColorOption.hex }}
              aria-hidden="true"
            />
            <span>{selectedColor}</span>
          </span>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onAddToCart(product, selectedColor)}
            aria-label={`Add ${product.name} (${selectedColor}) to cart`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-slate-950 hover:bg-blue-600 text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-colors duration-150 whitespace-nowrap min-h-[42px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Add to Cart</span>
          </button>

          <button
            type="button"
            onClick={handleInspectWithAnimation}
            aria-label={`View specs and reviews for ${product.name}`}
            className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-950 border border-slate-200 hover:border-slate-300 bg-white py-2.5 px-3.5 rounded-lg transition-colors duration-150 whitespace-nowrap min-h-[42px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Details</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
