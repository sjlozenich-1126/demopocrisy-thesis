import React, { useState, useEffect } from 'react';
import { X, Printer, FileText, FileCode, FileJson, Check, Download } from 'lucide-react';
import { CHAPTERS } from '../data/thesisContent';
import { ExportScope, ExportFormat, exportThesisFile } from '../utils/exportThesis';

interface PrintExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTab: string;
  activeChapterIndex: number;
}

export const PrintExportModal: React.FC<PrintExportModalProps> = ({
  isOpen,
  onClose,
  currentTab,
  activeChapterIndex,
}) => {
  const defaultScope: ExportScope =
    currentTab === 'chapters'
      ? 'current-chapter'
      : currentTab === 'analysis'
      ? 'dockets'
      : 'complete-edition';

  const [scope, setScope] = useState<ExportScope>(defaultScope);
  const [downloadedMessage, setDownloadedMessage] = useState<string | null>(null);
  const [printAttempted, setPrintAttempted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setScope(
        currentTab === 'chapters'
          ? 'current-chapter'
          : currentTab === 'analysis'
          ? 'dockets'
          : 'complete-edition'
      );
      setDownloadedMessage(null);
      setPrintAttempted(false);
    }
  }, [isOpen, currentTab]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeChapter = CHAPTERS[activeChapterIndex] || CHAPTERS[0];

  const handleExport = (format: ExportFormat) => {
    const filename = exportThesisFile(scope, format, activeChapterIndex);
    setDownloadedMessage(`Exported ${filename}`);
    setTimeout(() => setDownloadedMessage(null), 4000);
  };

  const handleBrowserPrint = () => {
    setPrintAttempted(true);
    try {
      window.print();
    } catch {
      // Sandboxed iframe may block window.print()
    }
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#141414]/55 backdrop-blur-xs font-serif">
      <div className="bg-[#FAF8F4] border border-[#141414] w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl p-5 sm:p-8 relative text-[#141414]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-[#5E5B55] hover:text-[#141414] border border-[#141414] bg-[#F4F1EA] cursor-pointer"
          aria-label="Close Print and Export Dialog"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="border-b border-[#141414] pb-4 mb-6 pr-8">
          <div className="flex items-center gap-2 text-[10.5px] font-sans uppercase tracking-[0.14em] text-[#7A1F1F] font-semibold mb-1">
            <Printer className="w-3.5 h-3.5 text-[#7A1F1F]" />
            <span>Archival Press &amp; Export</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-display text-[#141414] font-normal">
            Print &amp; Export Comprehensive Edition
          </h2>
          <p className="text-xs italic text-[#5E5B55] mt-1">
            Download a self-contained printable folio for PDF conversion, export a Markdown manuscript, or print the active page.
          </p>
        </div>

        {/* Scope Selector */}
        <div className="mb-6">
          <label className="block text-[10.5px] font-sans uppercase tracking-[0.12em] font-semibold text-[#141414] mb-2">
            1. Select Manuscript Scope
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <button
              type="button"
              onClick={() => setScope('current-chapter')}
              className={`p-3 border text-left transition-colors cursor-pointer ${
                scope === 'current-chapter'
                  ? 'border-[#141414] bg-[#ECE8DD] text-[#141414] border-l-2 border-l-[#7A1F1F]'
                  : 'border-[#D9D4C7] bg-[#F4F1EA] text-[#5E5B55] hover:border-[#141414]'
              }`}
            >
              <span className="block font-semibold text-[#141414] font-sans text-[11px] uppercase tracking-[0.06em]">
                Active Chapter Only (Ch. {activeChapter.number})
              </span>
              <span className="block truncate text-xs mt-0.5">{activeChapter.title}</span>
            </button>

            <button
              type="button"
              onClick={() => setScope('all-chapters')}
              className={`p-3 border text-left transition-colors cursor-pointer ${
                scope === 'all-chapters'
                  ? 'border-[#141414] bg-[#ECE8DD] text-[#141414] border-l-2 border-l-[#7A1F1F]'
                  : 'border-[#D9D4C7] bg-[#F4F1EA] text-[#5E5B55] hover:border-[#141414]'
              }`}
            >
              <span className="block font-semibold text-[#141414] font-sans text-[11px] uppercase tracking-[0.06em]">
                All Monograph Essays (Ch. I–VIII)
              </span>
              <span className="block text-xs mt-0.5">
                Full 8-chapter thesis &amp; marginalia notes
              </span>
            </button>

            <button
              type="button"
              onClick={() => setScope('dockets')}
              className={`p-3 border text-left transition-colors cursor-pointer ${
                scope === 'dockets'
                  ? 'border-[#141414] bg-[#ECE8DD] text-[#141414] border-l-2 border-l-[#7A1F1F]'
                  : 'border-[#D9D4C7] bg-[#F4F1EA] text-[#5E5B55] hover:border-[#141414]'
              }`}
            >
              <span className="block font-semibold text-[#141414] font-sans text-[11px] uppercase tracking-[0.06em]">
                Nine-Dossier Case Analyses
              </span>
              <span className="block text-xs mt-0.5">
                Narratives, timelines, D-scores &amp; precedents
              </span>
            </button>

            <button
              type="button"
              onClick={() => setScope('complete-edition')}
              className={`p-3 border text-left transition-colors cursor-pointer ${
                scope === 'complete-edition'
                  ? 'border-[#141414] bg-[#ECE8DD] text-[#141414] border-l-2 border-l-[#7A1F1F]'
                  : 'border-[#D9D4C7] bg-[#F4F1EA] text-[#5E5B55] hover:border-[#141414]'
              }`}
            >
              <span className="block font-semibold text-[#141414] font-sans text-[11px] uppercase tracking-[0.06em]">
                Complete Comprehensive Edition (Vol. I)
              </span>
              <span className="block text-xs mt-0.5">
                Chapters, Case Analyses, Concordance &amp; Precedents
              </span>
            </button>
          </div>
        </div>

        {/* Export Formats */}
        <div className="mb-6">
          <span className="block text-[10.5px] font-sans uppercase tracking-[0.12em] font-semibold text-[#141414] mb-2">
            2. Download Archival Edition
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <button
              type="button"
              onClick={() => handleExport('html')}
              className="p-3.5 border border-[#141414] bg-[#141414] hover:bg-[#7A1F1F] text-[#F4F1EA] transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center justify-between mb-1">
                <FileText className="w-4 h-4" />
                <Download className="w-3.5 h-3.5 opacity-80" />
              </div>
              <div className="font-sans font-semibold text-[11px] uppercase tracking-[0.06em]">Printable Folio (.html)</div>
              <div className="text-[11px] opacity-85 mt-0.5">Typeset for PDF printing</div>
            </button>

            <button
              type="button"
              onClick={() => handleExport('markdown')}
              className="p-3.5 border border-[#141414] bg-[#F4F1EA] hover:bg-[#ECE8DD] text-[#141414] transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center justify-between mb-1 text-[#5E5B55]">
                <FileCode className="w-4 h-4" />
                <Download className="w-3.5 h-3.5" />
              </div>
              <div className="font-sans font-semibold text-[11px] uppercase tracking-[0.06em] text-[#141414]">Manuscript (.md)</div>
              <div className="text-[11px] text-[#5E5B55] mt-0.5">Clean academic Markdown</div>
            </button>

            <button
              type="button"
              onClick={() => handleExport('json')}
              className="p-3.5 border border-[#141414] bg-[#F4F1EA] hover:bg-[#ECE8DD] text-[#141414] transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center justify-between mb-1 text-[#5E5B55]">
                <FileJson className="w-4 h-4" />
                <Download className="w-3.5 h-3.5" />
              </div>
              <div className="font-sans font-semibold text-[11px] uppercase tracking-[0.06em] text-[#141414]">Archive Data (.json)</div>
              <div className="text-[11px] text-[#5E5B55] mt-0.5">Structured corpus JSON</div>
            </button>
          </div>
        </div>

        {downloadedMessage && (
          <div className="mb-5 p-3 bg-[#ECE8DD] border border-[#141414] text-xs text-[#141414] flex items-center gap-2">
            <Check className="w-4 h-4 text-[#7A1F1F] shrink-0" />
            <span>
              <strong>{downloadedMessage}</strong> — Open the downloaded HTML file in your browser and choose Print → Save as PDF for an exact Comprehensive &amp; Coherent Edition Volume I printout.
            </span>
          </div>
        )}

        {/* Direct Print Section */}
        <div className="p-4 bg-[#F4F1EA] border border-[#D9D4C7] text-xs text-[#5E5B55] space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <strong className="text-[#141414] block">Browser Direct Print</strong>
              <span>
                Print the current active page directly (note: embedded preview frames may restrict browser print dialogs—use <em>Printable Folio (.html)</em> above if suppressed).
              </span>
            </div>
            <button
              type="button"
              onClick={handleBrowserPrint}
              className="flex items-center gap-1.5 px-4 py-2 border border-[#141414] bg-[#FAF8F4] hover:bg-[#ECE8DD] text-[#141414] font-sans text-[11px] uppercase tracking-[0.08em] transition-colors shrink-0 cursor-pointer font-medium"
            >
              <Printer className="w-3.5 h-3.5 text-[#7A1F1F]" />
              <span>Print Page Now</span>
            </button>
          </div>

          {printAttempted && (
            <p className="text-[11px] text-[#7A1F1F] pt-1 border-t border-[#D9D4C7]">
              Print dialog invoked. If no system print dialog appeared inside this preview frame, download the <strong>Printable Folio (.html)</strong> above and print from a standalone tab.
            </p>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-[#141414] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 font-sans text-[11px] uppercase tracking-[0.1em] text-[#141414] hover:bg-[#ECE8DD] border border-[#141414] bg-[#F4F1EA] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
