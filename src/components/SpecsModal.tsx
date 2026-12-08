import { PointerEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Plus, RotateCw, Star, X } from 'lucide-react';
import { ColorName, Product } from '../types/store';
import { formatCurrency, getProductImageForColor } from '../utils/storeLogic';
import { ProductImage } from './ProductImage';

interface SpecsModalProps {
  product: Product | null;
  initialColor?: ColorName;
  onClose: () => void;
  onAddToCart: (product: Product, color: ColorName) => void;
}

export function SpecsModal({
  product,
  initialColor,
  onClose,
  onAddToCart,
}: SpecsModalProps) {
  const [selectedColor, setSelectedColor] = useState<ColorName>(
    initialColor ?? product?.colors[0].name ?? 'Matte Black'
  );
  const [angleDeg, setAngleDeg] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartXRef = useRef<number | null>(null);
  const startAngleRef = useRef<number>(0);

  useEffect(() => {
    if (product) {
      setSelectedColor(initialColor ?? product.colors[0].name);
      setAngleDeg(0);
    }
  }, [product, initialColor]);

  useEffect(() => {
    setAngleDeg(0);
  }, [selectedColor]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  const activeImageSrc = product
    ? getProductImageForColor(product, selectedColor)
    : '';
  const activeColorOption = product
    ? product.colors.find((c) => c.name === selectedColor) ?? product.colors[0]
    : undefined;

  const positiveAngle = ((angleDeg % 360) + 360) % 360;
  const normalizedAngle = ((((angleDeg + 180) % 360) + 360) % 360) - 180;
  const tiltY = (normalizedAngle / 180) * 18;
  const shiftX = (normalizedAngle / 180) * 8;

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartXRef.current = e.clientX;
    startAngleRef.current = angleDeg;
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!isDragging || dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    setAngleDeg(startAngleRef.current + deltaX * 1.2);
  }

  function handlePointerUp(e: PointerEvent<HTMLDivElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    dragStartXRef.current = null;
  }

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="specs-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            key={`specs-modal-panel-${product.id}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="specs-modal-title"
            data-testid="product-detail-modal"
            initial={{ opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="relative w-full max-w-3xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <p className="text-xs font-medium text-slate-500">
                {product.category} · {product.capacityL}L · Fits {product.maxLaptopFit}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${product.name} details`}
                className="inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-lg text-slate-500 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-5">
                  <div className="space-y-2.5 select-none">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, rotate: -1.5 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.05 }}
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerCancel={handlePointerUp}
                      role="group"
                      aria-label={`Interactive 360 view for ${product.name} in ${selectedColor}. Drag horizontally or use the angle slider below.`}
                      style={{
                        touchAction: 'pan-y',
                        perspective: '900px',
                      }}
                      className={`relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200 ${
                        isDragging ? 'cursor-grabbing' : 'cursor-grab'
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={`${product.id}-${selectedColor}`}
                          initial={{ opacity: 0.45, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0.45, scale: 1.02 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="w-full h-full"
                        >
                          <div
                            style={{
                              transform: `rotateY(${tiltY}deg) translateX(${shiftX}%) scale(${isDragging ? 1.03 : 1})`,
                              transition: isDragging ? 'none' : 'transform 160ms ease-out',
                            }}
                            className="w-full h-full"
                          >
                            <ProductImage
                              src={activeImageSrc}
                              alt={`${product.name} in ${selectedColor} — ${Math.round(positiveAngle)}° view`}
                              className="w-full h-full object-cover pointer-events-none"
                            />
                          </div>
                        </motion.div>
                      </AnimatePresence>

                      <div className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-slate-950/75 text-white px-2.5 py-1 text-[11px] font-mono backdrop-blur-xs">
                        <RotateCw className="w-3 h-3 text-blue-400" aria-hidden="true" />
                        <span>
                          {isDragging ? 'Dragging' : 'Drag or slide'} · {Math.round(positiveAngle)}°
                        </span>
                      </div>
                    </motion.div>

                    <div className="flex items-center gap-2.5 px-1">
                      <span className="text-[11px] font-mono text-slate-500 shrink-0">0°</span>
                      <input
                        type="range"
                        min={0}
                        max={360}
                        step={1}
                        value={Math.round(positiveAngle)}
                        onChange={(e) => setAngleDeg(Number(e.target.value))}
                        aria-label={`Rotate ${product.name} angle`}
                        className="w-full accent-blue-600 cursor-pointer"
                      />
                      <span className="text-[11px] font-mono text-slate-500 shrink-0">360°</span>
                    </div>
                  </div>

                  {activeColorOption && (
                    <div className="mt-3 px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between gap-2 text-xs">
                      <span className="text-slate-500">Selected Finish</span>
                      <span
                        data-testid="modal-color-reference"
                        className="inline-flex items-center gap-2 font-medium text-slate-950"
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-slate-300 shrink-0"
                          style={{ backgroundColor: activeColorOption.hex }}
                          aria-hidden="true"
                        />
                        <span>{selectedColor}</span>
                      </span>
                    </div>
                  )}

                  <dl className="mt-3 divide-y divide-slate-200/80 text-xs sm:text-sm border border-slate-200 rounded-xl px-4 bg-slate-50">
                    <div className="py-2.5 flex justify-between gap-3">
                      <dt className="text-slate-500 shrink-0">Capacity / Weight</dt>
                      <dd className="font-mono tabular-nums font-medium text-slate-900 text-right">
                        {product.capacityL}L · {product.weightGrams}g
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-3">
                      <dt className="text-slate-500 shrink-0">Water Resistance</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {product.weatherRating}
                      </dd>
                    </div>
                    <div className="py-2.5">
                      <dt className="text-slate-500">Laptop Sleeve Dimensions</dt>
                      <dd className="mt-0.5 font-mono text-xs font-medium text-slate-900 tabular-nums">
                        {product.laptopSleeveDimensions}
                      </dd>
                    </div>
                    <div className="py-2.5">
                      <dt className="text-slate-500">Ergonomic Straps</dt>
                      <dd className="mt-0.5 text-xs font-medium text-slate-900 leading-relaxed">
                        {product.ergonomicStraps}
                      </dd>
                    </div>
                  </dl>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: 0.08 }}
                  className="md:col-span-7 flex flex-col"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h2
                      id="specs-modal-title"
                      className="font-display text-2xl font-bold text-slate-950"
                    >
                      {product.name}
                    </h2>
                    <span className="font-mono text-xl font-semibold text-slate-950 tabular-nums shrink-0">
                      {formatCurrency(product.price)}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {product.shortDesc}
                  </p>

                  <div className="mt-5">
                    <p className="text-xs font-semibold text-slate-900">
                      Colorway: <span className="font-normal text-slate-600">{selectedColor}</span>
                    </p>
                    <div className="mt-2.5 flex items-center gap-2.5">
                      {product.colors.map((color) => {
                        const isSelected = selectedColor === color.name;
                        return (
                          <motion.button
                            key={color.name}
                            type="button"
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setSelectedColor(color.name)}
                            aria-label={`Select ${color.name} color`}
                            aria-pressed={isSelected}
                            className={`w-8 h-8 rounded-full transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                              isSelected
                                ? 'ring-2 ring-blue-600 ring-offset-2 scale-105'
                                : 'ring-1 ring-slate-300 hover:scale-105'
                            }`}
                            style={{ backgroundColor: color.hex }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  <h3 className="mt-6 text-xs font-semibold text-slate-900 tracking-wide">
                    Campus Carry Highlights
                  </h3>
                  <ul className="mt-2.5 space-y-2 flex-1">
                    {product.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check
                          className="w-4 h-4 text-blue-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart(product, selectedColor);
                        onClose();
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-3 px-5 rounded-lg transition-colors min-h-[44px] cursor-pointer"
                    >
                      <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        Add {selectedColor} to Cart — {formatCurrency(product.price)}
                      </span>
                    </button>
                  </div>
                </motion.div>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-slate-950">
                    Simulated Student Reviews
                  </h3>
                  <span className="text-xs text-slate-500">
                    Demo feedback for testing purposes
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.reviews.map((review) => (
                    <div
                      key={review.id}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-slate-950">{review.author}</p>
                          <p className="text-xs text-slate-500">{review.program}</p>
                        </div>
                        <div
                          aria-label={`${review.rating} out of 5 stars`}
                          className="inline-flex items-center gap-0.5 text-amber-500 shrink-0"
                        >
                          <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          <span className="font-mono text-xs font-semibold text-slate-800 tabular-nums ml-0.5">
                            {review.rating}.0
                          </span>
                        </div>
                      </div>
                      <p className="mt-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                        &ldquo;{review.comment}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
