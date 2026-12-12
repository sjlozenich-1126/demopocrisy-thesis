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
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#222a36]/55 backdrop-blur-xs font-serif">
      <div className="bg-[#f6f6f4] border border-[#222a36] w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl p-5 sm:p-8 relative text-[#222a36]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-[#222a36]/70 hover:text-[#222a36] border border-[#222a36] bg-[#f6f6f4] cursor-pointer"
          aria-label="Close Print and Export Dialog"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="border-b border-[#222a36] pb-4 mb-6 pr-8">
          <div className="flex items-center gap-2 text-[10.5px] font-sans uppercase tracking-[0.14em] text-[#fa3636] font-semibold mb-1">
            <Printer className="w-3.5 h-3.5 text-[#fa3636]" />
            <span>Archival Press &amp; Export</span>
          </div>
          <h2 className="text-[24px] sm:text-[28px] font-display text-[#222a36] font-medium leading-[1.16] tracking-[-0.015em]">
            Print &amp; Export Comprehensive Edition
          </h2>
          <p className="text-xs italic text-[#222a36]/70 mt-1">
            Download a self-contained printable folio for PDF conversion, export a Markdown manuscript, or print the active page.
          </p>
        </div>

        {/* Scope Selector */}
        <div className="mb-6">
          <label className="block text-[10.5px] font-sans uppercase tracking-[0.12em] font-semibold text-[#222a36] mb-2">
            1. Select Manuscript Scope
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <button
              type="button"
              onClick={() => setScope('current-chapter')}
              className={`p-3 border text-left transition-colors cursor-pointer ${
                scope === 'current-chapter'
                  ? 'border-[#222a36] bg-[#9cc4ff]/30 text-[#222a36] border-l-2 border-l-[#fa3636]'
                  : 'border-[#222a36]/25 bg-[#f6f6f4] text-[#222a36]/75 hover:border-[#222a36]'
              }`}
            >
              <span className="block font-semibold text-[#222a36] font-sans text-[11px] uppercase tracking-[0.06em]">
                Active Chapter Only (Ch. {activeChapter.number})
              </span>
              <span className="block truncate text-xs mt-0.5">{activeChapter.title}</span>
            </button>

            <button
              type="button"
              onClick={() => setScope('all-chapters')}
              className={`p-3 border text-left transition-colors cursor-pointer ${
                scope === 'all-chapters'
                  ? 'border-[#222a36] bg-[#9cc4ff]/30 text-[#222a36] border-l-2 border-l-[#fa3636]'
                  : 'border-[#222a36]/25 bg-[#f6f6f4] text-[#222a36]/75 hover:border-[#222a36]'
              }`}
            >
              <span className="block font-semibold text-[#222a36] font-sans text-[11px] uppercase tracking-[0.06em]">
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
                  ? 'border-[#222a36] bg-[#9cc4ff]/30 text-[#222a36] border-l-2 border-l-[#fa3636]'
                  : 'border-[#222a36]/25 bg-[#f6f6f4] text-[#222a36]/75 hover:border-[#222a36]'
              }`}
            >
              <span className="block font-semibold text-[#222a36] font-sans text-[11px] uppercase tracking-[0.06em]">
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
                  ? 'border-[#222a36] bg-[#9cc4ff]/30 text-[#222a36] border-l-2 border-l-[#fa3636]'
                  : 'border-[#222a36]/25 bg-[#f6f6f4] text-[#222a36]/75 hover:border-[#222a36]'
              }`}
            >
              <span className="block font-semibold text-[#222a36] font-sans text-[11px] uppercase tracking-[0.06em]">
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
          <span className="block text-[10.5px] font-sans uppercase tracking-[0.12em] font-semibold text-[#222a36] mb-2">
            2. Download Archival Edition
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <button
              type="button"
              onClick={() => handleExport('html')}
              className="p-3.5 border border-[#222a36] bg-[#222a36] hover:bg-[#fa3636] text-[#f6f6f4] transition-colors text-left cursor-pointer"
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
              className="p-3.5 border border-[#222a36] bg-[#f6f6f4] hover:bg-[#9cc4ff]/35 text-[#222a36] transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center justify-between mb-1 text-[#222a36]/70">
                <FileCode className="w-4 h-4" />
                <Download className="w-3.5 h-3.5" />
              </div>
              <div className="font-sans font-semibold text-[11px] uppercase tracking-[0.06em] text-[#222a36]">Manuscript (.md)</div>
              <div className="text-[11px] text-[#222a36]/70 mt-0.5">Clean academic Markdown</div>
            </button>

            <button
              type="button"
              onClick={() => handleExport('json')}
              className="p-3.5 border border-[#222a36] bg-[#f6f6f4] hover:bg-[#9cc4ff]/35 text-[#222a36] transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center justify-between mb-1 text-[#222a36]/70">
                <FileJson className="w-4 h-4" />
                <Download className="w-3.5 h-3.5" />
              </div>
              <div className="font-sans font-semibold text-[11px] uppercase tracking-[0.06em] text-[#222a36]">Archive Data (.json)</div>
              <div className="text-[11px] text-[#222a36]/70 mt-0.5">Structured corpus JSON</div>
            </button>
          </div>
        </div>

        {downloadedMessage && (
          <div className="mb-5 p-3 bg-[#9cc4ff]/35 border border-[#222a36] text-xs text-[#222a36] flex items-center gap-2">
            <Check className="w-4 h-4 text-[#fa3636] shrink-0" />
            <span>
              <strong>{downloadedMessage}</strong> — Open the downloaded HTML file in your browser and choose Print → Save as PDF for an exact Comprehensive &amp; Coherent Edition Volume I printout.
            </span>
          </div>
        )}

        {/* Direct Print Section */}
        <div className="p-4 bg-[#f6f6f4] border border-[#222a36]/25 text-xs text-[#222a36]/75 space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <strong className="text-[#222a36] block">Browser Direct Print</strong>
              <span>
                Print the current active page directly (note: embedded preview frames may restrict browser print dialogs—use <em>Printable Folio (.html)</em> above if suppressed).
              </span>
            </div>
            <button
              type="button"
              onClick={handleBrowserPrint}
              className="flex items-center gap-1.5 px-4 py-2 border border-[#222a36] bg-[#f6f6f4] hover:bg-[#9cc4ff]/35 text-[#222a36] font-sans text-[11px] uppercase tracking-[0.08em] transition-colors shrink-0 cursor-pointer font-medium"
            >
              <Printer className="w-3.5 h-3.5 text-[#fa3636]" />
              <span>Print Page Now</span>
            </button>
          </div>

          {printAttempted && (
            <p className="text-[11px] text-[#fa3636] pt-1 border-t border-[#222a36]/20">
              Print dialog invoked. If no system print dialog appeared inside this preview frame, download the <strong>Printable Folio (.html)</strong> above and print from a standalone tab.
            </p>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-[#222a36] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 font-sans text-[11px] uppercase tracking-[0.1em] text-[#222a36] hover:bg-[#9cc4ff]/35 border border-[#222a36] bg-[#f6f6f4] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
