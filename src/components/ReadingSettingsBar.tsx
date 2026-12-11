import React from 'react';
import { Type, Bookmark, Printer } from 'lucide-react';

interface ReadingSettingsBarProps {
  fontSize: 'standard' | 'scholarly' | 'archival';
  onChangeFontSize: (size: 'standard' | 'scholarly' | 'archival') => void;
  marginaliaVisible: boolean;
  onToggleMarginalia: () => void;
  theme: 'paper' | 'linen' | 'night';
  onChangeTheme: (theme: 'paper' | 'linen' | 'night') => void;
  onPrint: () => void;
}

export const ReadingSettingsBar: React.FC<ReadingSettingsBarProps> = ({
  fontSize,
  onChangeFontSize,
  marginaliaVisible,
  onToggleMarginalia,
  theme,
  onChangeTheme,
  onPrint,
}) => {
  return (
    <div className="no-print bg-[#F5F2EB] border-b border-[#E2DDD2] px-6 py-2 text-xs font-serif text-[#6E6A61]">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Font size selectors */}
        <div className="flex items-center gap-2">
          <Type className="w-3.5 h-3.5 text-[#1F4E5F]" />
          <span className="font-mono text-[10.5px] uppercase tracking-[0.04em]">Scale:</span>
          <div className="inline-flex border border-[#141414] bg-[#FAF8F3]">
            <button
              onClick={() => onChangeFontSize('standard')}
              className={`px-2.5 py-1 font-mono text-[10.5px] transition-colors cursor-pointer whitespace-nowrap ${
                fontSize === 'standard'
                  ? 'bg-[#141414] text-[#FAF8F3] font-medium'
                  : 'text-[#141414] hover:bg-[#EBE6DC]'
              }`}
            >
              16px
            </button>
            <button
              onClick={() => onChangeFontSize('scholarly')}
              className={`px-2.5 py-1 font-mono text-[10.5px] border-l border-[#141414] transition-colors cursor-pointer whitespace-nowrap ${
                fontSize === 'scholarly'
                  ? 'bg-[#141414] text-[#FAF8F3] font-medium'
                  : 'text-[#141414] hover:bg-[#EBE6DC]'
              }`}
            >
              18px
            </button>
            <button
              onClick={() => onChangeFontSize('archival')}
              className={`px-2.5 py-1 font-mono text-[10.5px] border-l border-[#141414] transition-colors cursor-pointer whitespace-nowrap ${
                fontSize === 'archival'
                  ? 'bg-[#141414] text-[#FAF8F3] font-medium'
                  : 'text-[#141414] hover:bg-[#EBE6DC]'
              }`}
            >
              20px
            </button>
          </div>
        </div>

        {/* Marginalia Display Toggle & Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleMarginalia}
            className={`flex items-center gap-1.5 px-3 py-1 border font-mono text-[10.5px] uppercase tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap ${
              marginaliaVisible
                ? 'bg-[#E7EFF2] border-[#1F4E5F] text-[#1F4E5F] font-medium'
                : 'bg-[#FAF8F3] border-[#E2DDD2] text-[#6E6A61] hover:text-[#141414] hover:border-[#141414]'
            }`}
          >
            <Bookmark className="w-3 h-3" />
            <span>{marginaliaVisible ? 'Marginalia Visible' : 'Marginalia Collapsed'}</span>
          </button>

          {/* Paper theme */}
          <div className="hidden sm:flex items-center gap-1.5 border-l border-[#E2DDD2] pl-3">
            <button
              onClick={() => onChangeTheme('paper')}
              className={`w-5 h-5 border cursor-pointer ${
                theme === 'paper' ? 'border-[#C84B31] ring-1 ring-[#C84B31]' : 'border-[#141414]'
              }`}
              style={{ backgroundColor: '#F5F2EB' }}
              title="Archival Stone (#F5F2EB)"
            />
            <button
              onClick={() => onChangeTheme('linen')}
              className={`w-5 h-5 border cursor-pointer ${
                theme === 'linen' ? 'border-[#C84B31] ring-1 ring-[#C84B31]' : 'border-[#141414]'
              }`}
              style={{ backgroundColor: '#FAF8F3' }}
              title="Paper Cream (#FAF8F3)"
            />
            <button
              onClick={() => onChangeTheme('night')}
              className={`w-5 h-5 border cursor-pointer ${
                theme === 'night' ? 'border-[#C84B31] ring-1 ring-[#C84B31]' : 'border-[#141414]'
              }`}
              style={{ backgroundColor: '#141414' }}
              title="Night Study (#141414)"
            />
          </div>

          <button
            onClick={onPrint}
            className="flex items-center gap-1.5 px-3 py-1 border border-[#141414] bg-[#FAF8F3] hover:bg-[#EBE6DC] text-[#141414] font-mono text-[10.5px] uppercase tracking-[0.04em] transition-colors cursor-pointer font-medium whitespace-nowrap"
            title="Print or export archival edition"
          >
            <Printer className="w-3 h-3 text-[#C84B31]" />
            <span className="hidden md:inline">Print / Export</span>
          </button>
        </div>
      </div>
    </div>
  );
};
