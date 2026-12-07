import { FormEvent, useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import { CartItem, ColorName } from '../types/store';
import {
  calculateCartTotals,
  formatCurrency,
  FREE_SHIPPING_THRESHOLD,
  getProductImageForColor,
} from '../utils/storeLogic';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, color: ColorName, delta: number) => void;
  onRemoveItem: (productId: string, color: ColorName) => void;
  onProceedToCheckout: () => void;
}

const VALID_STUDENT_CODES = ['STUDENT15', 'CAMPUS15'];

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  const {
    itemCount,
    subtotal,
    shippingFee,
    freeShippingProgress,
    amountToFreeShipping,
    qualifiesForFreeShipping,
  } = calculateCartTotals(items);

  const discountAmount = appliedPromo ? Number((subtotal * 0.15).toFixed(2)) : 0;
  const discountedSubtotal = Math.max(0, Number((subtotal - discountAmount).toFixed(2)));
  const adjustedTax = Number((discountedSubtotal * 0.08).toFixed(2));
  const adjustedTotal = Number((discountedSubtotal + shippingFee + adjustedTax).toFixed(2));

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  function handleApplyPromo(e: FormEvent) {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) return;
    if (VALID_STUDENT_CODES.includes(cleaned)) {
      setAppliedPromo(cleaned);
      setPromoError(null);
      setPromoInput('');
    } else {
      setPromoError('Try code STUDENT15 for 15% simulated student discount');
    }
  }

  function handleRemovePromo() {
    setAppliedPromo(null);
    setPromoError(null);
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
        data-testid="cart-drawer"
        className="w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-lg font-bold text-slate-950">Your Cart</h2>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              ({itemCount} {itemCount === 1 ? 'item' : 'items'})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-lg text-slate-500 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-3.5 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5 font-medium text-slate-800">
              <Truck className="w-3.5 h-3.5 text-blue-600 shrink-0" aria-hidden="true" />
              <span>
                {qualifiesForFreeShipping
                  ? 'Unlocked: Simulated Free Campus Delivery over $75'
                  : `${formatCurrency(amountToFreeShipping)} away from Simulated Free Campus Delivery over $${FREE_SHIPPING_THRESHOLD}`}
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0">
              {freeShippingProgress}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={freeShippingProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Simulated Free Campus Delivery over $75 progress"
            className="mt-2 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden"
          >
            <div
              className="h-full bg-blue-600 rounded-full transition-transform duration-200 origin-left"
              style={{ transform: `scaleX(${freeShippingProgress / 100})` }}
            />
          </div>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
              <ShoppingBag className="w-6 h-6 stroke-[1.5]" aria-hidden="true" />
            </div>
            <p className="mt-4 font-display text-base font-semibold text-slate-950">
              Your cart is empty
            </p>
            <p className="mt-1.5 text-sm text-slate-500 max-w-xs">
              Add a student backpack or study accessory to test the simulated checkout flow.
            </p>
            <a
              href="#catalog"
              onClick={onClose}
              className="mt-6 inline-flex items-center justify-center bg-slate-950 hover:bg-blue-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors min-h-[42px]"
            >
              Browse Backpacks
            </a>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto divide-y divide-slate-200 px-6">
              {items.map(({ product, selectedColor, quantity }) => (
                <li key={`${product.id}-${selectedColor}`} className="py-5 flex gap-4">
                  <div className="w-24 h-[72px] rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                    <ProductImage
                      src={getProductImageForColor(product, selectedColor)}
                      alt={`${product.name} (${selectedColor})`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-slate-950 truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {selectedColor} · {product.capacityL}L · Fits {product.maxLaptopFit}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-semibold text-slate-950 tabular-nums shrink-0">
                        {formatCurrency(product.price * quantity)}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-slate-200 rounded-lg bg-slate-50">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, selectedColor, -1)}
                          aria-label={`Decrease quantity of ${product.name} (${selectedColor})`}
                          className="w-9 h-9 inline-flex items-center justify-center text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-l-lg transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span
                          data-testid={`cart-qty-${product.id}`}
                          className="w-9 text-center font-mono text-xs font-semibold text-slate-950 tabular-nums"
                        >
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, selectedColor, 1)}
                          aria-label={`Increase quantity of ${product.name} (${selectedColor})`}
                          className="w-9 h-9 inline-flex items-center justify-center text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-r-lg transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id, selectedColor)}
                        aria-label={`Remove ${product.name} (${selectedColor}) from cart`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-600 px-2 py-2 rounded-md transition-colors cursor-pointer min-h-[36px]"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-slate-200 bg-slate-50 px-6 py-5 space-y-4">
              {appliedPromo ? (
                <div className="flex items-center justify-between gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 text-xs">
                  <div className="flex items-center gap-1.5 font-medium text-emerald-900">
                    <Tag className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>
                      Code <span className="font-mono font-bold">{appliedPromo}</span> applied (15% off)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemovePromo}
                    className="text-emerald-700 hover:text-emerald-950 font-medium cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="space-y-1.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        if (promoError) setPromoError(null);
                      }}
                      placeholder="Student promo code (e.g. STUDENT15)"
                      aria-label="Student promo code"
                      className="flex-1 min-w-0 bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-950 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-2 text-xs font-semibold bg-slate-950 hover:bg-blue-600 text-white rounded-lg transition-colors cursor-pointer shrink-0"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-[11px] text-amber-700">{promoError}</p>
                  )}
                </form>
              )}

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Mock Subtotal</span>
                  <span
                    data-testid="cart-subtotal"
                    className="font-mono tabular-nums font-medium text-slate-950"
                  >
                    {formatCurrency(subtotal)}
                  </span>
                </div>
                {appliedPromo && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Student Discount (15%)</span>
                    <span className="font-mono tabular-nums font-medium">
                      -{formatCurrency(discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>Simulated Campus Delivery</span>
                  <span className="font-mono tabular-nums text-slate-800">
                    {shippingFee === 0 ? 'Free ($0.00)' : formatCurrency(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Estimated Mock Tax (8%)</span>
                  <span
                    data-testid="cart-tax"
                    className="font-mono tabular-nums text-slate-800"
                  >
                    {formatCurrency(adjustedTax)}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between text-base font-semibold text-slate-950">
                  <span>Mock Total</span>
                  <span data-testid="cart-total" className="font-mono tabular-nums">
                    {formatCurrency(adjustedTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onProceedToCheckout}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-3 px-5 rounded-lg transition-colors min-h-[46px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Proceed to Demo Checkout
              </button>
              <p className="text-[11px] text-slate-500 text-center">
                Saved in browser storage · Simulation only — no real charge
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
