import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { BACKPACK_PRODUCTS } from '../data/products';
import { LoadProfile, Product } from '../types/store';
import { formatCurrency, recommendPackEngineering } from '../utils/storeLogic';

interface EngineeringPageProps {
  products?: Product[];
  onInspectProduct?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

const LAPTOP_SIZES: Array<'14"' | '16"' | '17"'> = ['14"', '16"', '17"'];
const LOAD_PROFILES: Array<{ id: LoadProfile; label: string; desc: string }> = [
  { id: 'light', label: 'Light Daily (3–5 kg)', desc: 'Ultrabook, tablet, notebook' },
  { id: 'balanced', label: 'Balanced (5–7 kg)', desc: '16" laptop, 2 texts, flask' },
  { id: 'heavy', label: 'Heavy Lab (7+ kg)', desc: 'Workstation, robotics / studio kit' },
];

export function EngineeringPage({
  products,
  onInspectProduct,
  onAddToCart,
}: EngineeringPageProps) {
  const [laptopSize, setLaptopSize] = useState<'14"' | '16"' | '17"'>('16"');
  const [loadProfile, setLoadProfile] = useState<LoadProfile>('balanced');

  const safeProducts: Product[] = useMemo(
    () =>
      Array.isArray(products) && products.length > 0
        ? products
        : BACKPACK_PRODUCTS,
    [products]
  );

  const recommendation = useMemo(
    () => recommendPackEngineering(safeProducts, laptopSize, loadProfile),
    [safeProducts, laptopSize, loadProfile]
  );

  const recommendedProduct: Product | undefined = useMemo(
    () =>
      safeProducts.find((p: Product) => p.id === recommendation?.recommendedId) ??
      safeProducts[0],
    [safeProducts, recommendation]
  );

  const backpackLineup: Product[] = useMemo(
    () => safeProducts.filter((p: Product) => p.category !== 'Accessories'),
    [safeProducts]
  );

  const handleInspect = (product: Product): void => {
    console.log('EngineeringPage inspect:', product?.id);
    onInspectProduct?.(product);
  };

  const handleAdd = (product: Product): void => {
    console.log('EngineeringPage addToCart:', product?.id);
    onAddToCart?.(product);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-14 min-w-0">
      <section className="border-b border-slate-200 pb-10 min-w-0">
        <div className="max-w-3xl min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            kevgear Structural Engineering
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 tracking-tight leading-tight break-words">
            Suspended Drop Zones &amp; Load-Balanced Campus Ergonomics
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed break-words">
            Backpack failure happens at two points: crushed laptop corners from lecture-row floor
            drops, and shoulder fatigue from center-of-gravity drift. Explore how each kevgear frame
            solves both.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="fit-calculator-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start min-w-0"
      >
        <div className="lg:col-span-6 w-full bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6 min-w-0">
          <div className="min-w-0">
            <h2
              id="fit-calculator-heading"
              className="font-display text-2xl font-bold text-slate-950 break-words"
            >
              Pack Fit &amp; Load Calculator
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 break-words">
              Match your laptop footprint and semester carry weight to the ideal harness frame.
            </p>
          </div>

          <div className="space-y-3 min-w-0">
            <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              1. Maximum Laptop Size
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {LAPTOP_SIZES.map((size) => {
                const active = laptopSize === size;
                return (
                  <motion.button
                    key={size}
                    type="button"
                    aria-pressed={active}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setLaptopSize(size)}
                    className={`relative py-2.5 px-3 rounded-lg border text-sm font-mono tabular-nums font-semibold transition-colors cursor-pointer min-h-[42px] min-w-0 ${
                      active
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <span>{size} Laptop</span>
                    {active && (
                      <motion.span
                        layoutId="engineering-laptop-tab"
                        transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                        className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-blue-500 rounded-full"
                        aria-hidden="true"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 min-w-0">
            <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              2. Typical Daily Load Profile
            </span>
            <div className="space-y-2.5">
              {LOAD_PROFILES.map((profile) => {
                const active = loadProfile === profile.id;
                return (
                  <motion.button
                    key={profile.id}
                    type="button"
                    aria-pressed={active}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => setLoadProfile(profile.id)}
                    className={`relative w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-4 min-w-0 ${
                      active
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="engineering-load-tab"
                        transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                        className="absolute left-0 top-2 bottom-2 w-1 bg-blue-500 rounded-r-full"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="text-sm font-semibold break-words">{profile.label}</div>
                      <div
                        className={`text-xs mt-0.5 break-words ${
                          active ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {profile.desc}
                      </div>
                    </div>
                    {active && <Check className="w-4 h-4 text-blue-400 shrink-0" />}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {recommendedProduct && recommendation && (
            <motion.div
              key={recommendedProduct.id}
              initial={{ opacity: 0.7, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              data-testid="engineering-recommendation"
              className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3 min-w-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4 min-w-0">
                <div className="min-w-0">
                  <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                    Recommended Frame
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-950 mt-0.5 break-words">
                    {recommendedProduct.name}
                  </h3>
                </div>
                <span className="font-mono tabular-nums text-lg font-bold text-slate-950">
                  {formatCurrency(recommendedProduct.price)}
                </span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed break-words">
                {recommendation.reason}
              </p>

              <div className="text-xs font-mono text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-2 break-words">
                Bay Clearance: {recommendation.clearanceNote}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleInspect(recommendedProduct)}
                  className="px-4 py-2 text-sm font-medium border border-slate-300 hover:border-slate-950 text-slate-950 bg-white rounded-lg transition-colors cursor-pointer min-h-[40px]"
                >
                  Inspect Full Specs
                </button>
                <button
                  type="button"
                  onClick={() => handleAdd(recommendedProduct)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-slate-950 hover:bg-blue-600 text-white rounded-lg transition-colors cursor-pointer min-h-[40px]"
                >
                  <span>Add Recommended Pack</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}
        </div>

        <div className="lg:col-span-6 w-full bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5 min-w-0">
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-bold text-slate-950 break-words">
              Cross-Section Architecture
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 break-words">
              Side cutaway showing the <span className="font-mono tabular-nums">2.5 cm</span>{' '}
              suspended false-bottom floor and dual-density EVA spine channel.
            </p>
          </div>

          <div className="w-full max-w-full overflow-hidden bg-slate-50 border border-slate-200 rounded-xl p-3 sm:p-6 min-w-0">
            <svg
              viewBox="0 0 540 300"
              width="100%"
              height="auto"
              style={{ width: '100%', maxWidth: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="Cutaway engineering diagram showing suspended laptop sleeve and contoured EVA spine support"
            >
              <rect x="0" y="0" width="540" height="300" rx="8" fill="#F8FAFC" />

              {/* Ground floor baseline */}
              <line
                x1="24"
                y1="264"
                x2="516"
                y2="264"
                stroke="#94A3B8"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <text x="140" y="282" fontSize="11" fill="#475569" fontFamily="monospace">
                LECTURE FLOOR CONTACT PLANE
              </text>

              {/* Outer Nylon Shell */}
              <path
                d="M148,44 C148,30 160,24 178,24 L293,24 C326,24 344,52 350,94 L362,242 C363,254 354,262 342,262 L148,262 Z"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="3"
              />

              {/* Suspended Laptop Sleeve Compartment */}
              <rect
                x="158"
                y="40"
                width="44"
                height="194"
                rx="4"
                fill="#DBEAFE"
                stroke="#2563EB"
                strokeWidth="2"
              />
              <text
                x="180"
                y="142"
                fontSize="11"
                fill="#1E40AF"
                fontFamily="monospace"
                textAnchor="middle"
                transform="rotate(-90 180 142)"
              >
                SUSPENDED LAPTOP VAULT
              </text>

              {/* False-bottom 2.5cm Cushion Zone */}
              <rect
                x="158"
                y="238"
                width="44"
                height="20"
                rx="2"
                fill="#FEF3C7"
                stroke="#D97706"
                strokeWidth="1.5"
              />
              <line x1="92" y1="238" x2="154" y2="238" stroke="#D97706" strokeWidth="1.5" />
              <line x1="92" y1="258" x2="154" y2="258" stroke="#D97706" strokeWidth="1.5" />
              <text x="24" y="251" fontSize="11" fill="#92400E" fontFamily="monospace" fontWeight="bold">
                2.5cm GAP
              </text>

              {/* Main Cargo Cavity */}
              <rect
                x="212"
                y="44"
                width="124"
                height="210"
                rx="4"
                fill="#F1F5F9"
                stroke="#64748B"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text
                x="274"
                y="138"
                fontSize="12"
                fill="#334155"
                fontFamily="sans-serif"
                textAnchor="middle"
                fontWeight="600"
              >
                Main Cargo Bay
              </text>
              <text
                x="274"
                y="156"
                fontSize="11"
                fill="#64748B"
                fontFamily="monospace"
                textAnchor="middle"
              >
                22L – 32L
              </text>

              {/* EVA Back Panel & S-Curve Strap */}
              <rect x="132" y="40" width="12" height="214" rx="4" fill="#334155" />
              <path
                d="M132,48 C106,72 108,152 132,218"
                fill="none"
                stroke="#0F172A"
                strokeWidth="7"
                strokeLinecap="round"
              />

              {/* Callouts right */}
              <line x1="350" y1="74" x2="388" y2="74" stroke="#0F172A" strokeWidth="1.5" />
              <text x="395" y="70" fontSize="11" fill="#0F172A" fontFamily="sans-serif" fontWeight="600">
                AquaGuard Front Zip
              </text>
              <text x="395" y="85" fontSize="10" fill="#64748B" fontFamily="monospace">
                PU-Sealed #8 Track
              </text>

              <line x1="358" y1="185" x2="388" y2="185" stroke="#0F172A" strokeWidth="1.5" />
              <text x="395" y="181" fontSize="11" fill="#0F172A" fontFamily="sans-serif" fontWeight="600">
                High-Tenacity Shell
              </text>
              <text x="395" y="196" fontSize="10" fill="#64748B" fontFamily="monospace">
                600D / 840D / 1000D
              </text>

              {/* Callout left */}
              <line x1="94" y1="115" x2="112" y2="115" stroke="#0F172A" strokeWidth="1.5" />
              <text
                x="88"
                y="110"
                fontSize="11"
                fill="#0F172A"
                fontFamily="sans-serif"
                fontWeight="600"
                textAnchor="end"
              >
                EVA S-Curve
              </text>
              <text
                x="88"
                y="126"
                fontSize="10"
                fill="#64748B"
                fontFamily="monospace"
                textAnchor="end"
              >
                Spine Airflow
              </text>
            </svg>
          </div>
        </div>
      </section>

      <section aria-labelledby="matrix-heading" className="space-y-4 min-w-0">
        <div className="min-w-0">
          <h2 id="matrix-heading" className="font-display text-2xl font-bold text-slate-950 break-words">
            Chassis Specification Comparison
          </h2>
          <p className="mt-1 text-sm text-slate-600 break-words">
            Side-by-side structural specifications across the three primary student backpack frames.
          </p>
        </div>

        <div className="w-full bg-white border border-slate-200 rounded-xl overflow-x-auto min-w-0">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                <th className="py-3.5 px-5">Model</th>
                <th className="py-3.5 px-5">Volume</th>
                <th className="py-3.5 px-5">Empty Mass</th>
                <th className="py-3.5 px-5">Laptop Bay</th>
                <th className="py-3.5 px-5">Shell Fabric</th>
                <th className="py-3.5 px-5">Weather Rating</th>
                <th className="py-3.5 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {backpackLineup.map((pack: Product) => (
                <tr key={pack.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-5 font-display font-semibold text-slate-950 whitespace-nowrap">
                    {pack.name}
                  </td>
                  <td className="py-4 px-5 font-mono tabular-nums text-slate-700 whitespace-nowrap">
                    {pack.capacityL}L
                  </td>
                  <td className="py-4 px-5 font-mono tabular-nums text-slate-700 whitespace-nowrap">
                    {(pack.weightGrams / 1000).toFixed(2)} kg
                  </td>
                  <td className="py-4 px-5 font-mono tabular-nums text-slate-700 whitespace-nowrap">
                    Up to {pack.maxLaptopFit}
                  </td>
                  <td className="py-4 px-5 text-slate-700 whitespace-nowrap">
                    {pack.material}
                  </td>
                  <td className="py-4 px-5 font-mono text-xs text-slate-700 whitespace-nowrap">
                    {pack.weatherRating}
                  </td>
                  <td className="py-4 px-5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleInspect(pack)}
                        className="px-3 py-1.5 text-xs font-medium text-slate-900 border border-slate-300 hover:border-slate-950 rounded-md transition-colors cursor-pointer"
                      >
                        Inspect
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAdd(pack)}
                        className="px-3 py-1.5 text-xs font-medium bg-slate-950 hover:bg-blue-600 text-white rounded-md transition-colors cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
