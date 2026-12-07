import { Info } from 'lucide-react';

export function DemoBanner() {
  return (
    <div
      role="region"
      aria-label="Demo simulation store notice"
      className="bg-slate-950 text-white border-b border-slate-800 px-3 py-2"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center text-center">
        <p className="text-[11px] sm:text-xs font-medium leading-snug tracking-normal">
          <Info
            className="w-3.5 h-3.5 text-blue-400 inline-block align-[-2px] mr-1.5"
            aria-hidden="true"
          />
          DEMO SIMULATION STORE — For portfolio &amp; testing purposes only. No real payments are
          charged and no backpacks will be shipped.
        </p>
      </div>
    </div>
  );
}
