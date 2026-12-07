import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { CloudRain, CloudSun, RotateCcw, ShoppingBag, Umbrella } from 'lucide-react';
import { CampusWeather, Product } from '../types/store';
import {
  formatCurrency,
  simulateBackpackLoadout,
  SIMULATION_GEAR_ITEMS,
} from '../utils/storeLogic';

interface SimulationPageProps {
  products?: Product[];
  onAddToCart?: (product: Product) => void;
  onInspectProduct?: (product: Product) => void;
}

const DEFAULT_GEAR_IDS = ['laptop', 'textbook', 'notebook', 'bottle', 'cordvault'];

const WEATHER_OPTIONS: Array<{
  id: CampusWeather;
  label: string;
  subtitle: string;
}> = [
  { id: 'clear', label: 'Clear Quad', subtitle: 'Dry commute conditions' },
  { id: 'drizzle', label: 'Light Drizzle', subtitle: '15-min walk between halls' },
  { id: 'storm', label: 'Heavy Rainstorm', subtitle: 'Sustained wind & downpour' },
];

export function SimulationPage({
  products,
  onAddToCart,
  onInspectProduct,
}: SimulationPageProps) {
  const safeProducts = useMemo(
    () => (Array.isArray(products) ? products : []),
    [products]
  );

  const backpackOptions = useMemo(
    () => safeProducts.filter((p) => p.category !== 'Accessories'),
    [safeProducts]
  );

  const defaultPackId =
    backpackOptions[1]?.id ?? backpackOptions[0]?.id ?? safeProducts[0]?.id ?? '';

  const [selectedPackId, setSelectedPackId] = useState<string>(defaultPackId);
  const [selectedGearIds, setSelectedGearIds] = useState<string[]>(DEFAULT_GEAR_IDS);
  const [weather, setWeather] = useState<CampusWeather>('drizzle');

  useEffect(() => {
    if (!selectedPackId && defaultPackId) {
      setSelectedPackId(defaultPackId);
    }
  }, [selectedPackId, defaultPackId]);

  const activePack =
    backpackOptions.find((p) => p.id === selectedPackId) ??
    backpackOptions[0] ??
    safeProducts[0];

  const sim = useMemo(
    () =>
      activePack
        ? simulateBackpackLoadout(activePack, selectedGearIds, weather)
        : null,
    [activePack, selectedGearIds, weather]
  );

  function toggleGearItem(id: string) {
    setSelectedGearIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleReset() {
    setSelectedPackId(defaultPackId);
    setSelectedGearIds(DEFAULT_GEAR_IDS);
    setWeather('drizzle');
  }

  const barWidth = sim ? Math.min(100, sim.volumePercent) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-12 overflow-x-hidden">
      <section className="border-b border-slate-200 pb-10 min-w-0">
        <div className="max-w-3xl min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Interactive Pack &amp; Store Simulation
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 tracking-tight leading-tight break-words">
            Campus Loadout &amp; Weather Capacity Simulator
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed break-words">
            Pack real semester items into any kevgear chassis, test heavy campus rain scenarios, and
            verify how carried mass and interior volume respond before adding to your demo cart.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="simulator-controls-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start min-w-0"
      >
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-7 min-w-0">
          <div className="flex items-center justify-between gap-4 min-w-0">
            <h2
              id="simulator-controls-heading"
              className="font-display text-xl sm:text-2xl font-bold text-slate-950 break-words"
            >
              1. Configure Pack &amp; Loadout
            </h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-950 transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Defaults</span>
            </button>
          </div>

          <div className="space-y-2.5 min-w-0">
            <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Select Backpack Chassis
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {backpackOptions.map((pack) => {
                const active = pack.id === activePack?.id;
                return (
                  <motion.button
                    key={pack.id}
                    type="button"
                    aria-pressed={active}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedPackId(pack.id)}
                    className={`relative p-3 rounded-lg border text-left transition-colors cursor-pointer min-w-0 ${
                      active
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="sim-chassis-tab"
                        transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                        className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-blue-500 rounded-full"
                        aria-hidden="true"
                      />
                    )}
                    <div className="font-display text-sm font-semibold break-words">
                      {pack.name}
                    </div>
                    <div
                      className={`mt-1 font-mono tabular-nums text-xs break-words ${
                        active ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {pack.capacityL}L · {pack.maxLaptopFit} Max
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5 min-w-0">
            <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Toggle Semester Gear ({selectedGearIds.length} packed)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SIMULATION_GEAR_ITEMS.map((item) => {
                const isSelected = selectedGearIds.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`flex items-center justify-between gap-2 p-2.5 rounded-lg border bg-white cursor-pointer transition-colors min-w-0 ${
                      isSelected
                        ? 'bg-blue-50/60 border-blue-600 text-slate-950'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0 flex-1">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleGearItem(item.id)}
                        className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                      />
                      <span className="text-xs sm:text-sm font-medium text-slate-800 break-words leading-snug">
                        {item.label}
                      </span>
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-slate-500 shrink-0 whitespace-nowrap">
                      {item.volumeL}L · {(item.weightGrams / 1000).toFixed(2)}kg
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5 min-w-0">
            <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Campus Weather Condition
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {WEATHER_OPTIONS.map((option) => {
                const active = weather === option.id;
                const Icon =
                  option.id === 'clear'
                    ? CloudSun
                    : option.id === 'drizzle'
                    ? Umbrella
                    : CloudRain;
                return (
                  <motion.button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setWeather(option.id)}
                    className={`relative p-3 rounded-lg border text-left transition-colors cursor-pointer min-w-0 ${
                      active
                        ? 'bg-slate-950 text-white border-slate-950'
                        : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="sim-weather-tab"
                        transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                        className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-blue-500 rounded-full"
                        aria-hidden="true"
                      />
                    )}
                    <div className="flex items-center gap-2 text-sm font-semibold min-w-0">
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="break-words">{option.label}</span>
                    </div>
                    <div
                      className={`mt-1 text-xs break-words ${
                        active ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {option.subtitle}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {activePack && sim && (
          <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6 min-w-0">
            <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-4 min-w-0">
              <div className="min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Live Output
                </span>
                <h2 className="font-display text-2xl font-bold text-slate-950 mt-0.5 break-words">
                  {activePack.name}
                </h2>
              </div>
              <span className="font-mono tabular-nums text-lg font-bold text-slate-950 shrink-0">
                {formatCurrency(activePack.price)}
              </span>
            </div>

            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-medium text-slate-700">Interior Volume Used</span>
                <span
                  data-testid="sim-volume-readout"
                  className={`font-mono tabular-nums font-semibold ${
                    sim.isOverCapacity ? 'text-amber-700' : 'text-slate-950'
                  }`}
                >
                  {sim.usedVolumeL}L / {activePack.capacityL}L ({sim.volumePercent}%)
                </span>
              </div>
              <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    sim.isOverCapacity ? 'bg-amber-600' : 'bg-blue-600'
                  }`}
                  style={{ width: `${barWidth}%` }}
                />
              </div>
              {sim.isOverCapacity && (
                <p className="text-xs font-medium text-amber-800 break-words">
                  Loadout exceeds {activePack.capacityL}L capacity — switch to Seminar 28L or LabPro
                  32L for comfortable zip closure.
                </p>
              )}
            </div>

            <dl className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 min-w-0">
                <dt className="text-xs font-medium text-slate-500">Total Carried Mass</dt>
                <dd
                  data-testid="sim-weight-readout"
                  className="mt-1 font-mono tabular-nums text-lg font-bold text-slate-950"
                >
                  {sim.totalWeightKg.toFixed(2)} kg
                </dd>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 min-w-0">
                <dt className="text-xs font-medium text-slate-500">Harness Load Rating</dt>
                <dd className="mt-1 font-display text-base font-semibold text-slate-950 break-words">
                  {sim.comfortRating}
                </dd>
              </div>
            </dl>

            <div
              data-testid="sim-weather-readout"
              className={`rounded-lg border p-4 text-sm leading-relaxed break-words ${
                sim.weatherSafe
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <div className="text-xs font-semibold uppercase tracking-wide mb-1">
                Weather Shell Outcome ({activePack.weatherRating})
              </div>
              <p>{sim.weatherStatus}</p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onInspectProduct?.(activePack)}
                className="flex-1 px-4 py-2.5 text-sm font-medium border border-slate-300 hover:border-slate-950 text-slate-950 rounded-lg transition-colors cursor-pointer min-h-[44px]"
              >
                Inspect Specs
              </button>
              <button
                type="button"
                onClick={() => onAddToCart?.(activePack)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-slate-950 hover:bg-blue-600 text-white rounded-lg transition-colors cursor-pointer min-h-[44px]"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Add Pack to Cart</span>
              </button>
            </div>
          </aside>
        )}
      </section>

      <section className="bg-slate-100 border border-slate-200 rounded-xl p-6 sm:p-8 min-w-0">
        <h2 className="font-display text-xl font-bold text-slate-950 break-words">
          Storefront Simulation Guardrails
        </h2>
        <p className="mt-2 text-sm text-slate-700 leading-relaxed max-w-3xl break-words">
          This entire storefront runs as a client-side portfolio and UX testing simulation. Cart
          selections persist locally in your browser&apos;s{' '}
          <span className="font-mono">localStorage</span>, checkout forms pre-fill student dummy
          shipping details with test card{' '}
          <span className="font-mono">4242 •••• •••• 4242</span>, and order confirmations issue
          mock <span className="font-mono">#QP-XXXXX</span> receipts with zero real payment processing
          or physical fulfillment.
        </p>
      </section>
    </div>
  );
}