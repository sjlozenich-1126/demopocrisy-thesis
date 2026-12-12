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
        <div className="border-b border-[#222a36]/25 py-2.5 flex flex-wrap lg:grid lg:grid-cols-12 items-center justify-between gap-x-4 gap-y-2 font-sans text-[10.5px] font-medium uppercase tracking-[0.09em] text-[#222a36]/70">
          {/* Left Zone: Edition Identifier */}
          <div className="lg:col-span-5 text-[#222a36] truncate">
            The Comprehensive &amp; Coherent Edition — Vol. I
          </div>

          {/* Center Zone: Corpus Metrics */}
          <div className="hidden lg:block lg:col-span-4 text-center tabular-nums">
            D̄ = 89.75 · 9 Dockets · 150 Filings
          </div>

          {/* Right Zone: Editorial Utility Controls */}
          <div className="lg:col-span-3 flex items-center justify-end gap-4 sm:gap-5 ml-auto lg:ml-0">
            <button
              type="button"
              onClick={onToggleMarginalia}
              className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                marginaliaVisible
                  ? 'text-[#222a36]'
                  : 'text-[#222a36]/60 hover:text-[#222a36]'
              }`}
            >
              <Bookmark
                className={`w-3 h-3 shrink-0 ${
                  marginaliaVisible ? 'text-[#fa3636]' : 'text-[#222a36]/60'
                }`}
              />
              <span>
                {marginaliaVisible ? 'Marginalia Visible' : 'Marginalia Hidden'}
              </span>
            </button>

            <span className="text-[#222a36]/30" aria-hidden="true">·</span>

            <button
              type="button"
              onClick={onPrint}
              className="inline-flex items-center gap-1.5 text-[#222a36] hover:text-[#fa3636] transition-colors cursor-pointer whitespace-nowrap"
              title="Print or export archival edition"
            >
              <Printer className="w-3 h-3 text-[#fa3636] shrink-0" />
              <span>Print / Export</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
