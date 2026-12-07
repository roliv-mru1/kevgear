import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  Info,
  PackageX,
  X,
} from 'lucide-react';
import {
  CartItem,
  OrderConfirmation,
  PaymentDetails,
  ShippingDetails,
} from '../types/store';
import {
  calculateCartTotals,
  createMockOrder,
  DEFAULT_TEST_PAYMENT,
  DUMMY_STUDENT_SHIPPING,
  formatCurrency,
  validatePaymentDetails,
  validateShippingDetails,
} from '../utils/storeLogic';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onOrderComplete: () => void;
}

export function CheckoutModal({
  isOpen,
  items,
  onClose,
  onOrderComplete,
}: CheckoutModalProps) {
  const [shipping, setShipping] = useState<ShippingDetails>(DUMMY_STUDENT_SHIPPING);
  const [shippingErrors, setShippingErrors] = useState<
    Partial<Record<keyof ShippingDetails, string>>
  >({});
  const [payment, setPayment] = useState<PaymentDetails>(DEFAULT_TEST_PAYMENT);
  const [paymentErrors, setPaymentErrors] = useState<
    Partial<Record<keyof PaymentDetails, string>>
  >({});
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  if (!isOpen) return null;

  const { subtotal, shippingFee, tax, total } = calculateCartTotals(items);

  function handleClose() {
    if (confirmation) {
      setShipping(DUMMY_STUDENT_SHIPPING);
      setShippingErrors({});
      setPayment(DEFAULT_TEST_PAYMENT);
      setPaymentErrors({});
      setConfirmation(null);
    }
    onClose();
  }

  function handleSubmitDemoOrder(e: React.FormEvent) {
    e.preventDefault();
    const sErrors = validateShippingDetails(shipping);
    const pErrors = validatePaymentDetails(payment);
    setShippingErrors(sErrors);
    setPaymentErrors(pErrors);

    if (Object.keys(sErrors).length === 0 && Object.keys(pErrors).length === 0) {
      const order = createMockOrder(items, shipping, payment);
      setConfirmation(order);
      onOrderComplete();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-[2px]"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-modal-title"
        data-testid="checkout-modal"
        className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2
              id="checkout-modal-title"
              className="font-display text-lg font-bold text-slate-950"
            >
              {confirmation ? 'Mock Order Confirmation' : 'Demo Checkout'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {confirmation
                ? 'Simulation receipt — no payment charged & no shipment created'
                : 'Pre-filled dummy student details & simulated test card'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close demo checkout"
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-lg text-slate-500 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          {!confirmation ? (
            <form onSubmit={handleSubmitDemoOrder} noValidate className="space-y-6">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-xs text-slate-700">
                <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Dummy student campus shipping info and test card{' '}
                  <span className="font-mono font-semibold text-slate-950">
                    4242 •••• •••• 4242
                  </span>{' '}
                  are pre-filled for testing. No real payments are charged.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-slate-950 mb-3">
                  Student Campus Shipping (Simulated)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="checkout-fullName"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Student Name
                    </label>
                    <input
                      id="checkout-fullName"
                      type="text"
                      value={shipping.fullName}
                      onChange={(e) =>
                        setShipping({ ...shipping, fullName: e.target.value })
                      }
                      aria-invalid={Boolean(shippingErrors.fullName)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-950 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                    {shippingErrors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {shippingErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      University Email
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      value={shipping.email}
                      onChange={(e) =>
                        setShipping({ ...shipping, email: e.target.value })
                      }
                      aria-invalid={Boolean(shippingErrors.email)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-950 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                    {shippingErrors.email && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {shippingErrors.email}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Campus Hall / Street Address
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      value={shipping.address}
                      onChange={(e) =>
                        setShipping({ ...shipping, address: e.target.value })
                      }
                      aria-invalid={Boolean(shippingErrors.address)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-950 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                    {shippingErrors.address && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {shippingErrors.address}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      City &amp; State
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      value={shipping.city}
                      onChange={(e) =>
                        setShipping({ ...shipping, city: e.target.value })
                      }
                      aria-invalid={Boolean(shippingErrors.city)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-950 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                    {shippingErrors.city && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {shippingErrors.city}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-postalCode"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      ZIP / Postal Code
                    </label>
                    <input
                      id="checkout-postalCode"
                      type="text"
                      value={shipping.postalCode}
                      onChange={(e) =>
                        setShipping({ ...shipping, postalCode: e.target.value })
                      }
                      aria-invalid={Boolean(shippingErrors.postalCode)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white text-slate-950 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                    {shippingErrors.postalCode && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {shippingErrors.postalCode}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="font-display text-sm font-semibold text-slate-950 flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-blue-600" aria-hidden="true" />
                    <span>Simulated Test Payment</span>
                  </h3>
                  <span className="text-xs text-slate-500">Test card pre-filled</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="checkout-cardholder"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Cardholder Name
                    </label>
                    <input
                      id="checkout-cardholder"
                      type="text"
                      value={payment.cardholderName}
                      onChange={(e) =>
                        setPayment({ ...payment, cardholderName: e.target.value })
                      }
                      aria-invalid={Boolean(paymentErrors.cardholderName)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-950 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                    {paymentErrors.cardholderName && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {paymentErrors.cardholderName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-cardNumber"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Test Card Number
                    </label>
                    <input
                      id="checkout-cardNumber"
                      type="text"
                      value={payment.cardNumber}
                      onChange={(e) =>
                        setPayment({ ...payment, cardNumber: e.target.value })
                      }
                      aria-invalid={Boolean(paymentErrors.cardNumber)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white text-slate-950 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                    {paymentErrors.cardNumber && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {paymentErrors.cardNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-expiry"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Expiry (MM/YY)
                    </label>
                    <input
                      id="checkout-expiry"
                      type="text"
                      value={payment.expiry}
                      onChange={(e) =>
                        setPayment({ ...payment, expiry: e.target.value })
                      }
                      aria-invalid={Boolean(paymentErrors.expiry)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white text-slate-950 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                    {paymentErrors.expiry && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {paymentErrors.expiry}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-cvc"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Test CVC
                    </label>
                    <input
                      id="checkout-cvc"
                      type="text"
                      value={payment.cvc}
                      onChange={(e) =>
                        setPayment({ ...payment, cvc: e.target.value })
                      }
                      aria-invalid={Boolean(paymentErrors.cvc)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-slate-300 bg-white text-slate-950 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                    {paymentErrors.cvc && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {paymentErrors.cvc}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl bg-slate-50 p-4 space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Mock Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                  <span className="font-mono tabular-nums">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Simulated Campus Delivery</span>
                  <span className="font-mono tabular-nums">
                    {shippingFee === 0 ? 'Free ($0.00)' : formatCurrency(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Estimated Mock Tax (8%)</span>
                  <span className="font-mono tabular-nums">{formatCurrency(tax)}</span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between font-semibold text-slate-950">
                  <span>Mock Order Total</span>
                  <span className="font-mono tabular-nums">{formatCurrency(total)}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-lg border border-amber-200 bg-amber-50 flex items-start gap-2.5 text-xs text-amber-950">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Portfolio &amp; testing simulation only: submitting generates a mock order receipt
                  and will not process a payment or ship any items.
                </p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-950 border border-slate-200 rounded-lg min-h-[44px] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors min-h-[44px] cursor-pointer"
                >
                  Place Simulated Order
                </button>
              </div>
            </form>
          ) : (
            <div data-testid="order-confirmation" className="space-y-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    Simulated Order Confirmed
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Order Number:{' '}
                    <span
                      data-testid="confirmed-order-id"
                      className="font-mono font-semibold text-slate-950 tabular-nums"
                    >
                      {confirmation.orderId}
                    </span>
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-amber-300 bg-amber-50 flex items-start gap-3">
                <PackageX className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm text-amber-950">
                  <p className="font-semibold">
                    Simulation Disclaimer: Order Will Not Be Fulfilled or Shipped
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-amber-900">
                    This kevgear order is strictly a portfolio &amp; testing simulation. No real
                    payment was charged on test card{' '}
                    <span className="font-mono">{confirmation.maskedCard}</span>, and no backpack
                    or accessory will be fulfilled or shipped to {confirmation.shipping.address}.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-semibold text-slate-500">Student Recipient (Demo)</p>
                  <p className="mt-1 font-medium text-slate-950">
                    {confirmation.shipping.fullName}
                  </p>
                  <p className="text-slate-600">{confirmation.shipping.address}</p>
                  <p className="text-slate-600">
                    {confirmation.shipping.city} {confirmation.shipping.postalCode}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-semibold text-slate-500">Simulated Payment</p>
                  <p className="mt-1 font-mono text-slate-950 tabular-nums">
                    {confirmation.maskedCard}
                  </p>
                  <p className="text-slate-600 mt-0.5">{confirmation.shipping.email}</p>
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 text-sm">
                {confirmation.items.map(({ product, selectedColor, quantity }) => (
                  <div
                    key={`${product.id}-${selectedColor}`}
                    className="px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="font-medium text-slate-950">{product.name}</span>
                      <span className="block text-xs text-slate-500">
                        {selectedColor} · Qty {quantity} × {formatCurrency(product.price)}
                      </span>
                    </div>
                    <span className="font-mono tabular-nums font-medium text-slate-950">
                      {formatCurrency(product.price * quantity)}
                    </span>
                  </div>
                ))}
                <div className="px-4 py-3 bg-slate-50 space-y-1.5 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums">
                      {formatCurrency(confirmation.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Simulated Campus Delivery</span>
                    <span className="font-mono tabular-nums">
                      {confirmation.shippingFee === 0
                        ? '$0.00 (Free)'
                        : formatCurrency(confirmation.shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Estimated Mock Tax (8%)</span>
                    <span className="font-mono tabular-nums">
                      {formatCurrency(confirmation.tax)}
                    </span>
                  </div>
                  <div className="pt-1.5 border-t border-slate-200 flex items-center justify-between font-semibold text-slate-950">
                    <span>Mock Total ($0.00 Real Charge)</span>
                    <span className="font-mono tabular-nums">
                      {formatCurrency(confirmation.total)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full sm:w-auto bg-slate-950 hover:bg-blue-600 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors min-h-[44px] cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
