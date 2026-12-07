import { ArrowLeft } from 'lucide-react';

interface TermsPageProps {
  onBackToCatalog: () => void;
  onOpenCustomerService: () => void;
}

const TERMS_SECTIONS = [
  {
    title: '1. Simulation Storefront Scope',
    body: 'kevgear operates strictly as a front-end e-commerce demonstration for portfolio and UX testing purposes. No real financial transactions are processed, no credit cards are charged, and no physical backpacks or accessories will be manufactured, fulfilled, or shipped.',
  },
  {
    title: '2. Mock Pricing, Tax & Campus Delivery',
    body: 'All prices ($18.00–$95.00), simulated 8% tax calculations, and free campus delivery thresholds over $75.00 are computed client-side to demonstrate shopping cart behavior. Submitted orders generate mock #QP-XXXXX confirmation numbers for UI review only.',
  },
  {
    title: '3. Test Checkout Credentials & Privacy',
    body: 'Pre-filled dummy student recipient fields (Jordan Patel) and simulated test card numbers (4242 •••• •••• 4242) exist solely to test checkout validation. Cart contents persist locally in your browser via localStorage and are never transmitted to any external payment gateway.',
  },
  {
    title: '4. Simulated Student Pack Warranty Terms',
    body: 'Product specifications—including 600D to 1000D nylon denier weights, IPX4/IPX5 weather-resistance ratings, suspended 14"–17" laptop clearances, and lifetime seam guarantees—illustrate product merchandising standards for the kevgear student lineup.',
  },
];

export function TermsPage({
  onBackToCatalog,
  onOpenCustomerService,
}: TermsPageProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-10">
      <section className="border-b border-slate-200 pb-8">
        <button
          type="button"
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors cursor-pointer mb-4"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Backpacks</span>
        </button>

        <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          Storefront Policies &amp; Demo Guardrails
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
          Terms and Conditions
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          Effective Date: December 2026 · Applicable to the kevgear Campus Carry simulation store.
        </p>
      </section>

      <div className="space-y-6">
        {TERMS_SECTIONS.map((section) => (
          <section
            key={section.title}
            className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7"
          >
            <h2 className="font-display text-lg font-semibold text-slate-950">
              {section.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {section.body}
            </p>
          </section>
        ))}
      </div>

      <section className="bg-slate-100 border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-950">
            Questions about sizing or simulated orders?
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Visit Student Customer Service for laptop fit checks and order testing details.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCustomerService}
          className="px-4 py-2.5 bg-slate-950 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
        >
          Open Customer Service
        </button>
      </section>
    </div>
  );
}
