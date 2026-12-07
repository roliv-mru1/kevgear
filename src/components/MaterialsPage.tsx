import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Droplets, Layers, ShieldCheck } from 'lucide-react';
import { Product } from '../types/store';
import { formatCurrency } from '../utils/storeLogic';
import { ProductImage } from './ProductImage';

interface MaterialsPageProps {
  products: Product[];
  onInspectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBackToCatalog: () => void;
}

interface TextileSpec {
  id: '600d' | '840d' | '1000d';
  label: string;
  title: string;
  denier: string;
  abrasionCycles: string;
  hydrostaticHead: string;
  coating: string;
  summary: string;
  bestFor: string;
  matchingProductIds: string[];
}

const TEXTILE_SPECS: TextileSpec[] = [
  {
    id: '600d',
    label: '600D Carbonate Nylon',
    title: '600D Recycled Carbonate Nylon',
    denier: '600D filament yarn · 310 gsm',
    abrasionCycles: '45,000+ Martindale cycles',
    hydrostaticHead: '1,500 mm waterproof PU backing',
    coating: 'C0 PFC-free Storm-Shield DWR + Carbonate Matte Coat',
    summary:
      'Engineered to keep everyday packs light without sacrificing tear resistance against rough lecture-hall concrete and daily commuter wear.',
    bestFor: 'Lightweight daily classes, 14" ultrabooks, and quick across-quad walks.',
    matchingProductIds: ['kg-quad-22', 'kg-folio-16'],
  },
  {
    id: '840d',
    label: '840D Ballistic Nylon',
    title: '840D High-Density Ballistic Nylon',
    denier: '840D 2×2 basketweave · 385 gsm',
    abrasionCycles: '72,000+ Martindale cycles',
    hydrostaticHead: '2,000 mm dual-pass PU lamination',
    coating: 'Hydrophobic DWR face + wipe-clean carbonate base coat',
    summary:
      'Originally developed for high-friction transit gear, this tightly woven basketweave resists scuffed lab floors, bike-basket edges, and packed library cubbies.',
    bestFor: 'Full-day engineering & bio majors carrying a 16" laptop plus textbooks.',
    matchingProductIds: ['kg-seminar-28', 'kg-cordvault'],
  },
  {
    id: '1000d',
    label: '1000D High-Tenacity',
    title: '1000D High-Tenacity Cordura-Grade Nylon',
    denier: '1000D air-textured yarn · 440 gsm',
    abrasionCycles: '100,000+ Martindale cycles',
    hydrostaticHead: '3,000 mm seam-taped IPX5 barrier',
    coating: 'Dual TPU internal laminate + heavy storm-shedding face finish',
    summary:
      'Our heaviest structural shell locks bag geometry upright when loaded with robotics hardware, 17" workstations, and steel-frame components.',
    bestFor: 'Heavy tech loads, exposed campus rain walks, and weekend hackathons.',
    matchingProductIds: ['kg-labpro-32'],
  },
];

export function MaterialsPage({
  products,
  onInspectProduct,
  onAddToCart,
  onBackToCatalog,
}: MaterialsPageProps) {
  const [selectedTextileId, setSelectedTextileId] = useState<TextileSpec['id']>('840d');
  const activeTextile =
    TEXTILE_SPECS.find((item) => item.id === selectedTextileId) ?? TEXTILE_SPECS[1];

  const matchingProducts = products.filter((p) =>
    activeTextile.matchingProductIds.includes(p.id)
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-14 min-w-0">
      <section className="border-b border-slate-200 pb-10 min-w-0">
        <div className="max-w-3xl min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            kevgear Material Science
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 tracking-tight leading-tight break-words">
            Weather-Sealed Textiles Built for Four Years of Campus Wear
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed break-words">
            Every kevgear shell, zipper track, and microfleece laptop liner is selected using
            standardized abrasion, hydrostatic pressure, and cold-weather flex benchmarks.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBackToCatalog}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-950 hover:text-blue-600 transition-colors cursor-pointer"
            >
              <span>Browse All 5 Products</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section aria-labelledby="textile-selector-heading" className="space-y-6 min-w-0">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 min-w-0">
          <div className="min-w-0">
            <h2
              id="textile-selector-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight break-words"
            >
              Shell Fabric Spec Explorer
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 break-words">
              Select a nylon weave below to inspect laboratory resistance ratings and matching packs.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Shell textile weave selector"
            className="flex flex-wrap sm:flex-nowrap items-center gap-2 overflow-x-auto pb-1 min-w-0"
          >
            {TEXTILE_SPECS.map((spec) => {
              const active = spec.id === activeTextile.id;
              return (
                <motion.button
                  key={spec.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedTextileId(spec.id)}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                    active
                      ? 'bg-slate-950 text-white border-slate-950'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:text-slate-950'
                  }`}
                >
                  <span>{spec.label}</span>
                  {active && (
                    <motion.span
                      layoutId="materials-textile-tab"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 bg-blue-500 rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={activeTextile.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start min-w-0"
        >
          <div className="lg:col-span-7 w-full bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6 min-w-0">
            <div className="min-w-0">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 break-words">
                {activeTextile.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed break-words">
                {activeTextile.summary}
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 min-w-0">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Weave &amp; Mass
                </dt>
                <dd className="mt-1 font-mono tabular-nums text-sm font-semibold text-slate-950 break-words">
                  {activeTextile.denier}
                </dd>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 min-w-0">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Abrasion Resistance
                </dt>
                <dd className="mt-1 font-mono tabular-nums text-sm font-semibold text-slate-950 break-words">
                  {activeTextile.abrasionCycles}
                </dd>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 min-w-0">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Hydrostatic Head
                </dt>
                <dd className="mt-1 font-mono tabular-nums text-sm font-semibold text-slate-950 break-words">
                  {activeTextile.hydrostaticHead}
                </dd>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 min-w-0">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Surface Finish
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-900 break-words">
                  {activeTextile.coating}
                </dd>
              </div>
            </dl>

            <div className="pt-4 border-t border-slate-100 min-w-0">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Recommended Use Case
              </span>
              <p className="mt-1 text-sm text-slate-700 break-words">{activeTextile.bestFor}</p>
            </div>
          </div>

          <div className="lg:col-span-5 w-full space-y-4 min-w-0">
            <h3 className="font-display text-lg font-semibold text-slate-950 break-words">
              Built With {activeTextile.label}
            </h3>
            {matchingProducts.map((product) => (
              <div
                key={product.id}
                className="w-full bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4 min-w-0"
              >
                <div className="w-20 h-24 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                  <ProductImage
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-slate-950 truncate">
                      {product.name}
                    </h4>
                    <span className="font-mono tabular-nums text-sm font-bold text-slate-950 shrink-0">
                      {formatCurrency(product.price)}
                    </span>
                  </div>
                  <p className="mt-1 font-mono tabular-nums text-xs text-slate-500 truncate">
                    {product.capacityL}L · {product.weatherRating}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="px-3 py-1.5 text-xs font-medium text-slate-900 border border-slate-300 hover:border-slate-950 rounded-md transition-colors cursor-pointer"
                    >
                      Inspect Specs
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="px-3 py-1.5 text-xs font-medium bg-slate-950 hover:bg-blue-600 text-white rounded-md transition-colors cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-slate-200 min-w-0">
        <div className="bg-white border border-slate-200 rounded-xl p-6 min-w-0">
          <Droplets className="w-5 h-5 text-blue-600" aria-hidden="true" />
          <h3 className="mt-4 font-display text-lg font-semibold text-slate-950 break-words">
            Reverse-Coil AquaGuard Tracks
          </h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed break-words">
            Polyurethane-laminated YKK #8 zippers seal main laptop openings against sideways quad
            rain without snagging around tight upper bag corners.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 min-w-0">
          <ShieldCheck className="w-5 h-5 text-blue-600" aria-hidden="true" />
          <h3 className="mt-4 font-display text-lg font-semibold text-slate-950 break-words">
            Brushed Microfleece Sleeve Liner
          </h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed break-words">
            Non-abrasive 210gsm fleece interior protects anodized laptop lids from grit, paired with
            closed-cell EVA foam along all four perimeter rails.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 min-w-0">
          <Layers className="w-5 h-5 text-blue-600" aria-hidden="true" />
          <h3 className="mt-4 font-display text-lg font-semibold text-slate-950 break-words">
            Bar-Tacked Load Anchors
          </h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed break-words">
            Shoulder straps, haul handles, and compression webbing receive 42-stitch box-X bar-tack
            reinforcement tested to <span className="font-mono tabular-nums">35 kg</span> static
            pull force.
          </p>
        </div>
      </section>
    </div>
  );
}
