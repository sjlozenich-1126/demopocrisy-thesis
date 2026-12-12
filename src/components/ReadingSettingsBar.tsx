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
    <div className="no-print bg-[#F4F1EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="border-b border-[#D9D4C7] py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Left & Center Kickers matching Framer's 3-part broadsheet kicker strip */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 font-sans text-[11px] font-medium uppercase tracking-[0.09em] text-[#5E5B55]">
            <span className="text-[#141414]">
              The Comprehensive &amp; Coherent Edition — Vol. I
            </span>
            <span className="hidden md:inline text-[#8F8A7E]">·</span>
            <span className="hidden md:inline tabular-nums">
              D̄ = 89.75 · 9 Dockets · 150 Filings
            </span>
            <span className="hidden xl:inline text-[#8F8A7E]">·</span>
            <span className="hidden xl:inline">
              Filed from King County &amp; W.D. Wash.
            </span>
          </div>

          {/* Right: Clean editorial utility controls */}
          <div className="flex items-center gap-4 sm:gap-5 ml-auto font-sans text-[11px] font-medium uppercase tracking-[0.09em]">
            <button
              type="button"
              onClick={onToggleMarginalia}
              className={`inline-flex items-center gap-1.5 py-0.5 border-b transition-colors cursor-pointer whitespace-nowrap ${
                marginaliaVisible
                  ? 'border-[#7A1F1F] text-[#141414]'
                  : 'border-transparent text-[#5E5B55] hover:text-[#141414] hover:border-[#141414]'
              }`}
            >
              <Bookmark
                className={`w-3 h-3 shrink-0 ${
                  marginaliaVisible ? 'text-[#7A1F1F]' : 'text-[#5E5B55]'
                }`}
              />
              <span>
                {marginaliaVisible ? 'Marginalia Visible' : 'Marginalia Collapsed'}
              </span>
            </button>

            <button
              type="button"
              onClick={onPrint}
              className="inline-flex items-center gap-1.5 py-0.5 border-b border-transparent hover:border-[#141414] text-[#141414] transition-colors cursor-pointer whitespace-nowrap"
              title="Print or export archival edition"
            >
              <Printer className="w-3 h-3 text-[#7A1F1F] shrink-0" />
              <span>Print / Export</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
