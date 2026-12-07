export function MaterialsSection() {
  return (
    <section
      id="materials"
      aria-labelledby="materials-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14 border-t border-slate-200"
    >
      <div id="specs-overview" className="max-w-2xl">
        <h2
          id="materials-heading"
          className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight"
        >
          Campus-Tested Construction &amp; Demo Details
        </h2>
        <p className="mt-2 text-base text-slate-600 leading-relaxed">
          Built to protect laptops, lab notebooks, and chargers across rainy quad crossings and
          crowded lecture halls.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        <div className="pt-5 border-t border-slate-300">
          <h3 className="font-display text-lg font-semibold text-slate-950">
            01. Suspended Laptop Vaults
          </h3>
          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
            Every student pack suspends your 14&quot;, 16&quot;, or 17&quot; laptop{' '}
            <span className="font-mono tabular-nums font-medium text-slate-900">2.5cm</span> above
            the bottom panel so dropping your bag in a lecture row never jars corners.
          </p>
        </div>

        <div className="pt-5 border-t border-slate-300">
          <h3 className="font-display text-lg font-semibold text-slate-950">
            02. Ergonomic Load Balance
          </h3>
          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
            Contoured dual-density EVA straps, breathable spine airflow channels, and magnetic
            sternum buckles distribute heavy textbook and lab loads comfortably.
          </p>
        </div>

        <div id="demo-info" className="pt-5 border-t border-slate-300">
          <h3 className="font-display text-lg font-semibold text-slate-950">
            03. Portfolio &amp; Testing Simulation
          </h3>
          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
            Cart items save to localStorage with simulated campus delivery progress over $75.
            Checkout uses dummy student details and test card{' '}
            <span className="font-mono">4242 •••• •••• 4242</span> with zero real charges.
          </p>
        </div>
      </div>
    </section>
  );
}
