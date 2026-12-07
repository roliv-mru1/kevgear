import { ArrowRight } from 'lucide-react';
import { HERO_CAMPUS_IMAGE } from '../data/products';
import { Product } from '../types/store';
import { ProductImage } from './ProductImage';

interface HeroProps {
  featuredProduct?: Product;
  onInspectProduct?: (product: Product) => void;
  onShopBackpacks?: () => void;
}

export function Hero({
  featuredProduct,
  onInspectProduct,
  onShopBackpacks,
}: HeroProps) {
  return (
    <section
      id="top"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-12 lg:pb-14"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs sm:text-sm font-medium text-slate-500 tracking-wide">
            kevgear Campus Carry · Student Lineup ($18–$95)
          </p>

          <h1
            className="mt-3 font-display font-bold text-slate-950 tracking-tight leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.35rem)' }}
          >
            Engineered for Every Lecture, Lab, and Late-Night Study Session
          </h1>

          <p className="mt-4 text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-xl">
            Weather-sealed campus backpacks and modular study accessories designed around suspended
            14&quot;–17&quot; laptop protection, ergonomic load balance, and all-day quad commutes.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#catalog"
              onClick={(e) => {
                if (onShopBackpacks) {
                  e.preventDefault();
                  onShopBackpacks();
                }
              }}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors duration-150 whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>Shop Backpacks</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            {featuredProduct && (
              <button
                type="button"
                onClick={() => onInspectProduct?.(featuredProduct)}
                className="inline-flex items-center text-sm font-medium text-slate-800 hover:text-blue-600 px-4 py-3 rounded-lg border border-slate-200 hover:border-slate-300 bg-white transition-colors duration-150 whitespace-nowrap min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Inspect {featuredProduct.name}
              </button>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500">
            <span>14&quot;–17&quot; Padded Laptop Fit</span>
            <span aria-hidden="true">·</span>
            <span>IPX4–IPX5 Weatherproof</span>
            <span aria-hidden="true">·</span>
            <span>Free Campus Delivery Over $75 (Sim)</span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
            <ProductImage
              src={HERO_CAMPUS_IMAGE}
              alt="kevgear student backpack resting beside a laptop and notebook on a sunlit university campus quad"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-5 sm:p-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-300">
                  University Carry Collection · 22L to 32L
                </p>
                <p className="mt-0.5 font-display text-lg font-semibold text-white">
                  Built for Quad, Lab &amp; Library
                </p>
              </div>
              <span className="font-mono tabular-nums text-sm font-semibold text-white shrink-0">
                From $18.00
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}