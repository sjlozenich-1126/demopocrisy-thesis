import React from 'react';
import { Bookmark, Printer } from 'lucide-react';

interface ReadingSettingsBarProps {
  marginaliaVisible: boolean;
  onToggleMarginalia: () => void;
  onPrint: () => void;
}

/* Space 1 directly under the Header double rule: Broadsheet Edition Kicker & Utility Strip */
export const ReadingSettingsBar: React.FC<ReadingSettingsBarProps> = ({
  marginaliaVisible,
  onToggleMarginalia,
  onPrint,
}) => {
  return (
    <div className="no-print bg-[#edece8] text-[#222a36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="border-b border-[#222a36] py-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          {/* Left & Center Kickers */}
          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-1 font-sans text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.08em] text-[#222a36]/70">
            <span className="text-[#222a36]">
              The Comprehensive &amp; Coherent Edition — Vol. I
            </span>
            <span className="hidden md:inline text-[#222a36]/40">·</span>
            <span className="hidden md:inline tabular-nums">
              D̄ = 89.75 · 9 Dockets · 150 Filings
            </span>
            <span className="hidden xl:inline text-[#222a36]/40">·</span>
            <span className="hidden xl:inline">
              Filed from King County &amp; W.D. Wash.
            </span>
          </div>

          {/* Right: Editorial utility controls */}
          <div className="flex items-center gap-4 sm:gap-5 ml-auto font-sans text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.08em]">
            <button
              type="button"
              onClick={onToggleMarginalia}
              className={`inline-flex items-center gap-1.5 py-1 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                marginaliaVisible
                  ? 'border-[#c3715f] text-[#222a36]'
                  : 'border-transparent text-[#222a36]/65 hover:text-[#222a36] hover:border-[#222a36]'
              }`}
            >
              <Bookmark
                className={`w-3 h-3 shrink-0 ${
                  marginaliaVisible ? 'text-[#c3715f]' : 'text-[#222a36]/65'
                }`}
              />
              <span>
                {marginaliaVisible ? 'Marginalia Visible' : 'Marginalia Collapsed'}
              </span>
            </button>

            <button
              type="button"
              onClick={onPrint}
              className="inline-flex items-center gap-1.5 py-1 border-b-2 border-transparent hover:border-[#c3715f] text-[#222a36] transition-colors cursor-pointer whitespace-nowrap"
              title="Print or export archival edition"
            >
              <Printer className="w-3 h-3 text-[#c3715f] shrink-0" />
              <span>Print / Export</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
