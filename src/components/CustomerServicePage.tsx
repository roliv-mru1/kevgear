import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Mail, MessageSquare, ShieldCheck } from 'lucide-react';
import { generateOrderId } from '../utils/storeLogic';

interface CustomerServicePageProps {
  onBackToCatalog: () => void;
  onOpenTerms: () => void;
}

const SUPPORT_FAQS = [
  {
    question: 'Which kevgear backpack fits a 16" or 17" university workstation?',
    answer:
      'Kevgear Seminar 28L fits laptops up to 16" (38.5 × 26.5 × 2.8 cm), while Kevgear LabPro 32L fits 17" workstations up to 41.0 × 28.0 × 3.2 cm with TSA lay-flat access.',
  },
  {
    question: 'Will my simulated checkout order actually charge my card or ship?',
    answer:
      'No. This is a demo simulation storefront. Pre-filled card 4242 •••• •••• 4242 and dummy student shipping details only generate a mock #QP-XXXXX receipt for portfolio testing.',
  },
  {
    question: 'How do I care for 600D, 840D, and 1000D DWR-coated shells?',
    answer:
      'Spot clean with lukewarm water and mild soap using a soft brush, then air dry away from direct heat. Avoid machine washing so polyurethane seam seals and AquaGuard zippers stay intact.',
  },
];

export function CustomerServicePage({
  onBackToCatalog,
  onOpenTerms,
}: CustomerServicePageProps) {
  const [email, setEmail] = useState('jordan.patel@stateuniv.edu');
  const [topic, setTopic] = useState('Laptop Fit & Sizing');
  const [orderRef, setOrderRef] = useState('#QP-84920');
  const [message, setMessage] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid student email address.');
      return;
    }
    if (!message.trim()) {
      setFormError('Please enter a brief question or message before submitting.');
      return;
    }
    setFormError(null);
    const ticketId = generateOrderId().replace('#QP-', '#CS-');
    setSubmittedTicket(ticketId);
    setMessage('');
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-12">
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
          Student Carry Help Desk
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
          Customer Service
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
          Need help choosing the right liter capacity, testing the demo checkout, or verifying
          materials specs? Browse common answers or submit a simulated support request below.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-6 space-y-4" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-display text-xl font-bold text-slate-950">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {SUPPORT_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="bg-white border border-slate-200 rounded-xl p-5"
              >
                <h3 className="font-display text-base font-semibold text-slate-950">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="bg-slate-100 border border-slate-200 rounded-xl p-5 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm text-slate-700">
              <p className="font-semibold text-slate-950">Demo Store Support Channels</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Simulated desk hours: Mon–Fri, 9:00 AM – 6:00 PM EST ·{' '}
                <span className="font-mono">support@kevgear-demo.example</span>. Read our{' '}
                <button
                  type="button"
                  onClick={onOpenTerms}
                  className="text-blue-600 hover:underline font-medium cursor-pointer"
                >
                  Terms and Conditions
                </button>
                .
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="support-form-heading"
          className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
        >
          <div className="flex items-center gap-2.5">
            <MessageSquare className="w-5 h-5 text-blue-600 shrink-0" aria-hidden="true" />
            <h2 id="support-form-heading" className="font-display text-xl font-bold text-slate-950">
              Send a Simulated Support Inquiry
            </h2>
          </div>
          <p className="mt-1.5 text-sm text-slate-600">
            Test the customer service workflow safely—no real emails or tickets are transmitted.
          </p>

          {submittedTicket ? (
            <div
              data-testid="support-ticket-confirmation"
              className="mt-6 p-5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3"
            >
              <div className="flex items-center gap-2.5 text-emerald-900">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-display font-semibold text-base">
                  Simulated Ticket Logged ({submittedTicket})
                </span>
              </div>
              <p className="text-sm text-emerald-950 leading-relaxed">
                This confirmation is a demo simulation for <span className="font-mono">{email}</span>{' '}
                regarding <span className="font-medium">{topic}</span>. No external email was sent.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedTicket(null)}
                className="px-4 py-2 text-xs font-medium bg-slate-950 hover:bg-blue-600 text-white rounded-lg transition-colors cursor-pointer"
              >
                Send Another Test Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="support-email"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Student Email (Demo)
                </label>
                <div className="relative">
                  <Mail
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="support-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-950 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="support-topic"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Topic
                  </label>
                  <select
                    id="support-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-950 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                  >
                    <option value="Laptop Fit & Sizing">Laptop Fit &amp; Sizing</option>
                    <option value="Simulated Order Receipt">Simulated Order Receipt</option>
                    <option value="Materials & Weatherproofing">Materials &amp; Weatherproofing</option>
                    <option value="Warranty & Care">Warranty &amp; Care</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="support-order"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Mock Order ID (Optional)
                  </label>
                  <input
                    id="support-order"
                    type="text"
                    value={orderRef}
                    onChange={(e) => setOrderRef(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300 bg-white text-slate-950 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="support-message"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Question or Note
                </label>
                <textarea
                  id="support-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about 16-inch laptop sleeves, strap adjustments, or simulated checkout testing..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-950 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-red-600">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-slate-950 hover:bg-blue-600 text-white text-sm font-semibold py-3 px-5 rounded-lg transition-colors min-h-[44px] cursor-pointer"
              >
                Submit Simulated Inquiry
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
