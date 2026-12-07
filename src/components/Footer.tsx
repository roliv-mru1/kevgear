import { StorePage } from '../types/store';
import { getHashForPage } from '../utils/storeLogic';

interface FooterProps {
  onNavigate: (page: StorePage) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, page: StorePage) {
    e.preventDefault();
    onNavigate(page);
  }

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <span className="font-display text-lg font-bold text-slate-950">kevgear</span>
          <p className="mt-1 text-xs text-slate-500">
            DEMO SIMULATION STORE — For portfolio &amp; testing purposes only. No real payments are charged and no backpacks will be shipped.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600"
        >
          <a
            href={getHashForPage('store')}
            onClick={(e) => handleNavClick(e, 'store')}
            className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            Collection
          </a>
          <a
            href={getHashForPage('materials')}
            onClick={(e) => handleNavClick(e, 'materials')}
            className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            Materials
          </a>
          <a
            href={getHashForPage('engineering')}
            onClick={(e) => handleNavClick(e, 'engineering')}
            className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            Engineering
          </a>
          <a
            href={getHashForPage('simulation')}
            onClick={(e) => handleNavClick(e, 'simulation')}
            className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            Simulation
          </a>
          <a
            href={getHashForPage('terms')}
            onClick={(e) => handleNavClick(e, 'terms')}
            className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            Terms and Conditions
          </a>
          <a
            href={getHashForPage('customer-service')}
            onClick={(e) => handleNavClick(e, 'customer-service')}
            className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            Customer Service
          </a>
          <span className="text-slate-400 whitespace-nowrap">© 2026 kevgear</span>
        </nav>
      </div>
    </footer>
  );
}
