import React from 'react';
import { Search } from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onOpenSearch: () => void;
  marginaliaCount: number;
}

const NAV_ITEMS = [
  { id: 'frontispiece', label: 'Frontispiece', folio: 'p. 1 — Front page' },
  { id: 'chapters', label: 'Monograph', folio: '§ 01 — The monograph' },
  { id: 'analysis', label: 'Case Analysis', folio: '§ 02 — Case dossiers' },
  { id: 'filings', label: 'Court Filings', folio: '§ 03 — Filed records' },
  { id: 'stratigraphy', label: 'Atlas', folio: '§ 04 — Plate atlas' },
  { id: 'concordance', label: 'Concordance', folio: '§ 05 — Apparatus' },
];

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  onOpenSearch,
}) => {
  const activeFolio =
    NAV_ITEMS.find((n) => n.id === currentTab)?.folio || 'p. 1 — Front page';

  return (
    <header className="no-print sticky top-0 z-40 bg-[#ecece7]/95 backdrop-blur-md transition-colors text-[#010101]">
      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Left: Twin-stroke brand mark + Rhymes Medium & Medium Italic wordmark + Burgundy edition numeral */}
        <div className="flex items-center gap-6 lg:gap-9 min-w-0">
          <button
            type="button"
            onClick={() => onSelectTab('frontispiece')}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none min-w-0 shrink-0"
            title="The Comprehensive and Coherent Edition of the Forensic, Systemic, and Psychoanalytic Works Volume I"
          >
            {/* Slanted parallel twin strokes */}
            <span className="flex items-center gap-[3.5px] shrink-0" aria-hidden="true">
              <span className="block w-[2px] h-4 bg-[#010101] rotate-[13.3deg] origin-center" />
              <span className="block w-[2px] h-4 bg-[#010101] rotate-[13.3deg] origin-center" />
            </span>

            <span className="flex items-start gap-1">
              <span className="font-display font-medium text-[21px] sm:text-[23px] tracking-[-0.03em] text-[#010101] leading-none">
                Demo<em className="italic font-medium">pocrisy</em>
              </span>
              <span className="font-sans text-[10.5px] font-semibold tracking-[0.09em] uppercase text-[#4f1117] leading-none mt-0.5">
                I
              </span>
            </span>
          </button>

          {/* Center-Left Inline Nav Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 font-sans text-[13px] font-medium">
            {NAV_ITEMS.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#010101]'
                      : 'text-[#010101]/65 hover:text-[#010101]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 right-0 -bottom-[1px] h-[2px] transition-opacity ${
                      isActive ? 'bg-[#4f1117] opacity-100' : 'bg-[#010101] opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Active Folio indicator + Sharp Ink Search Action */}
        <div className="flex items-center gap-4 shrink-0">
          <span className="hidden xl:inline-block font-serif italic text-[13px] text-[#010101]/70 whitespace-nowrap">
            {activeFolio}
          </span>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 sm:px-4 h-9 sm:h-10 text-[12px] sm:text-[12.5px] font-sans font-medium text-[#fbfbf9] bg-[#010101] hover:bg-[#4f1117] border border-[#010101] hover:border-[#4f1117] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label="Open Scholarly Concordance Search"
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Search archive</span>
            <span className="sm:hidden">Search</span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-[#fbfbf9]/15 text-[#fbfbf9] border border-[#fbfbf9]/30 leading-none">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>

      {/* Responsive Tablet / Mobile Navigation Strip */}
      <div className="lg:hidden border-t border-[#010101]/25 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-5 overflow-x-auto py-2 text-[12.5px] font-sans font-medium">
          {NAV_ITEMS.map((tab) => {
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`whitespace-nowrap shrink-0 pb-1 border-b-[2px] transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#4f1117] text-[#010101] font-semibold'
                    : 'border-transparent text-[#010101]/65 hover:text-[#010101]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Signature Broadsheet Double Hairline Rule */}
      <div className="w-full pointer-events-none" aria-hidden="true">
        <div className="border-t-[2px] border-[#010101]" />
        <div className="h-[2px] bg-transparent" />
        <div className="border-b border-[#010101]" />
      </div>
    </header>
  );
};
