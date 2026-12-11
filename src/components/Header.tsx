import React from 'react';
import { Search } from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onOpenSearch: () => void;
  marginaliaCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  onOpenSearch,
}) => {
  return (
    <header className="no-print sticky top-0 z-40 bg-[#FAF8F3]/95 backdrop-blur-sm border-b border-[#141414] px-6 py-3 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
        {/* Zone 1: Brand wordmark / Volume Title */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onSelectTab('frontispiece')}
            className="text-left group cursor-pointer focus:outline-none"
            title="Return to Standard Edition Frontispiece"
          >
            <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-[#C84B31] font-semibold">
              The Standard Edition · Vol. XXIV
            </span>
            <span className="font-display text-xl tracking-tight text-[#141414] group-hover:text-[#1F4E5F] transition-colors font-semibold">
              DEMOPOCRISY
            </span>
          </button>
        </div>

        {/* Zone 2: Navigation Links (Single line, 7 items, clean editorial rules) */}
        <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[13px] font-serif">
          <button
            onClick={() => onSelectTab('frontispiece')}
            className={`whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 cursor-pointer ${
              currentTab === 'frontispiece'
                ? 'border-[#C84B31] text-[#141414] font-semibold'
                : 'border-transparent text-[#6E6A61] hover:text-[#141414]'
            }`}
          >
            Frontispiece
          </button>

          <button
            onClick={() => onSelectTab('chapters')}
            className={`whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 cursor-pointer ${
              currentTab === 'chapters'
                ? 'border-[#C84B31] text-[#141414] font-semibold'
                : 'border-transparent text-[#6E6A61] hover:text-[#141414]'
            }`}
          >
            Monograph
          </button>

          <button
            onClick={() => onSelectTab('analysis')}
            className={`whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 cursor-pointer ${
              currentTab === 'analysis'
                ? 'border-[#C84B31] text-[#141414] font-semibold'
                : 'border-transparent text-[#6E6A61] hover:text-[#141414]'
            }`}
          >
            Case Analysis
          </button>

          <button
            onClick={() => onSelectTab('filings')}
            className={`whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 cursor-pointer ${
              currentTab === 'filings'
                ? 'border-[#C84B31] text-[#141414] font-semibold'
                : 'border-transparent text-[#6E6A61] hover:text-[#141414]'
            }`}
          >
            Court Filings
          </button>

          <button
            onClick={() => onSelectTab('cases')}
            className={`whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 cursor-pointer ${
              currentTab === 'cases'
                ? 'border-[#C84B31] text-[#141414] font-semibold'
                : 'border-transparent text-[#6E6A61] hover:text-[#141414]'
            }`}
          >
            Case Vault
          </button>

          <button
            onClick={() => onSelectTab('stratigraphy')}
            className={`whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 cursor-pointer ${
              currentTab === 'stratigraphy'
                ? 'border-[#C84B31] text-[#141414] font-semibold'
                : 'border-transparent text-[#6E6A61] hover:text-[#141414]'
            }`}
          >
            Atlas
          </button>

          <button
            onClick={() => onSelectTab('concordance')}
            className={`whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 cursor-pointer ${
              currentTab === 'concordance'
                ? 'border-[#C84B31] text-[#141414] font-semibold'
                : 'border-transparent text-[#6E6A61] hover:text-[#141414]'
            }`}
          >
            Concordance
          </button>
        </nav>

        {/* Zone 3: Primary Action / Research Search */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono text-[#141414] bg-[#F5F2EB] hover:bg-[#EBE6DC] border border-[#141414] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label="Open Scholarly Concordance Search"
          >
            <Search className="w-3.5 h-3.5 text-[#C84B31]" />
            <span className="hidden sm:inline font-medium uppercase tracking-[0.04em]">
              Concordance
            </span>
            <span className="sm:hidden font-medium uppercase">Search</span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-[#FAF8F3] text-[#6E6A61] border border-[#E2DDD2]">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>

      {/* Responsive mobile nav bar */}
      <div className="lg:hidden flex items-center gap-4 overflow-x-auto pt-2.5 mt-2.5 border-t border-[#E2DDD2] text-xs font-serif">
        {[
          { id: 'frontispiece', label: 'Frontispiece' },
          { id: 'chapters', label: 'Monograph' },
          { id: 'analysis', label: 'Case Analysis' },
          { id: 'filings', label: 'Court Filings' },
          { id: 'cases', label: 'Case Vault' },
          { id: 'stratigraphy', label: 'Atlas' },
          { id: 'concordance', label: 'Concordance' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => onSelectTab(tab.id)}
            className={`whitespace-nowrap shrink-0 pb-1 border-b-2 cursor-pointer ${
              currentTab === tab.id
                ? 'border-[#C84B31] text-[#141414] font-semibold'
                : 'border-transparent text-[#6E6A61]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </header>
  );
};
