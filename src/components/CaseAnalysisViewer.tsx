import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Scale,
  Clock,
  FolderOpen,
  BookOpen,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';
import { CASE_ANALYSES, CaseAnalysisDossier } from '../data/caseAnalyses';
import { COURT_FILINGS } from '../data/courtFilings';
import { CHAPTERS } from '../data/thesisContent';

interface CaseAnalysisViewerProps {
  activeAnalysisIndex: number;
  onSelectAnalysis: (index: number) => void;
  onOpenFilingsForDocket: (caseKey: string) => void;
  onNavigateToChapter: (chapterIndex: number) => void;
  fontSize: 'standard' | 'scholarly' | 'archival';
  marginaliaVisible: boolean;
}

export const CaseAnalysisViewer: React.FC<CaseAnalysisViewerProps> = ({
  activeAnalysisIndex,
  onSelectAnalysis,
  onOpenFilingsForDocket,
  onNavigateToChapter,
  fontSize,
  marginaliaVisible,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const dossier: CaseAnalysisDossier =
    CASE_ANALYSES[activeAnalysisIndex] || CASE_ANALYSES[0];

  const matchingFilings = COURT_FILINGS.filter(
    (f) => f.caseKey === dossier.caseKey
  );

  const handleCopyCitation = (d: CaseAnalysisDossier) => {
    const citation = `IMnexus Legal Journal, Case Dossier No. ${d.caseNumber}: "${d.title}" (${d.jurisdiction}; Disposition: ${d.finalDisposition}).`;
    navigator.clipboard.writeText(citation);
    setCopiedId(d.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'scholarly':
        return 'text-lg leading-[1.85]';
      case 'archival':
        return 'text-xl leading-[1.95]';
      case 'standard':
      default:
        return 'text-[16.5px] leading-[1.8]';
    }
  };

  const handleChangeDossier = (nextIndex: number) => {
    onSelectAnalysis(nextIndex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 text-[#141414]">
      {/* Top Horizontal Docket Index Strip (Single-Case-Per-Page Selector) */}
      <div className="no-print border-b border-[#E2DDD2] pb-4 mb-8 flex items-center justify-between overflow-x-auto gap-4">
        <div className="flex items-center gap-1.5">
          {CASE_ANALYSES.map((item, idx) => {
            const isActive = activeAnalysisIndex === idx;
            return (
              <button
                key={item.id}
                onClick={() => handleChangeDossier(idx)}
                className={`px-3 py-1.5 text-xs font-mono uppercase tracking-[0.04em] border transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#141414] border-[#141414] text-[#FAF8F3] font-semibold'
                    : 'bg-[#FAF8F3] border-[#E2DDD2] text-[#6E6A61] hover:text-[#141414] hover:border-[#141414]'
                }`}
                title={`${item.caseNumber} — ${item.title}`}
              >
                <span className="opacity-75 mr-1.5">{item.orderLabel} ·</span>
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => handleCopyCitation(dossier)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-[0.04em] text-[#141414] bg-[#FAF8F3] hover:bg-[#EBE6DC] border border-[#141414] transition-colors shrink-0 cursor-pointer"
          title="Copy formal dossier citation"
        >
          {copiedId === dossier.id ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#2B6E52]" />
              <span className="text-[#2B6E52] font-medium">Citation Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#785008]" />
              <span className="hidden sm:inline">Cite Dossier</span>
            </>
          )}
        </button>
      </div>

      {/* Main Two-Column Reading Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Single Case Dossier Canvas */}
        <article
          className={`${
            marginaliaVisible ? 'lg:col-span-8' : 'lg:col-span-12'
          } bg-[#FAF8F3] border border-[#141414] p-6 sm:p-12 transition-all`}
        >
          {/* Running Folio Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#785008] uppercase tracking-[0.12em] border-b border-[#E2DDD2] pb-3 mb-8">
            <span className="font-semibold">
              IMnexus Legal Journal · Case Dossier No. {dossier.caseNumber}
            </span>
            <span className="tabular-nums text-[#6E6A61]">
              Dossier {activeAnalysisIndex + 1} of {CASE_ANALYSES.length}
            </span>
          </div>

          {/* Case Header */}
          <header className="mb-8">
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#C84B31] font-semibold mb-2">
              {dossier.jurisdiction} · {dossier.statusBadge}
            </div>
            <h1 className="text-2xl sm:text-4xl font-display text-[#1F4E5F] font-medium tracking-tight mb-2 leading-tight">
              {dossier.title}
            </h1>
            <p className="text-sm font-serif italic text-[#785008]">
              {dossier.statusLine}
            </p>
          </header>

          {/* Structured Case Metadata Table */}
          <section className="mb-10">
            <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[#1F4E5F] font-semibold mb-3">
              Case Metadata
            </h2>
            <div className="border border-[#141414] bg-[#F5F2EB] divide-y divide-[#E2DDD2] text-sm font-serif">
              <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5">
                <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-[#6E6A61] font-semibold">
                  Case Number
                </span>
                <span className="sm:col-span-8 font-mono font-semibold text-[#141414] tabular-nums">
                  {dossier.caseNumber}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5">
                <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-[#6E6A61] font-semibold">
                  Jurisdiction / Court
                </span>
                <span className="sm:col-span-8 text-[#141414]">
                  {dossier.jurisdiction}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5">
                <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-[#6E6A61] font-semibold">
                  Presiding Judge
                </span>
                <span className="sm:col-span-8 text-[#141414]">
                  {dossier.presidingJudge}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5">
                <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-[#6E6A61] font-semibold">
                  Alleged Cause / Charge
                </span>
                <span className="sm:col-span-8 text-[#141414]">
                  {dossier.allegedCause}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5">
                <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-[#6E6A61] font-semibold">
                  Arrest / Custody Dates
                </span>
                <span className="sm:col-span-8 font-mono text-xs text-[#141414] tabular-nums">
                  {dossier.custodyDates}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5">
                <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-[#6E6A61] font-semibold">
                  Official Closure Date
                </span>
                <span className="sm:col-span-8 font-mono text-xs text-[#141414] tabular-nums">
                  {dossier.closureDate}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5">
                <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-[#6E6A61] font-semibold">
                  Final Disposition
                </span>
                <span className="sm:col-span-8 font-medium text-[#C84B31]">
                  {dossier.finalDisposition}
                </span>
              </div>
            </div>
          </section>

          {/* Executive Case Summary */}
          <section className="mb-10">
            <h2 className="text-xl sm:text-2xl font-display text-[#1F4E5F] font-semibold tracking-tight border-b border-[#E2DDD2] pb-2 mb-5">
              Executive Case Summary
            </h2>
            <div
              className={`space-y-4 text-justify font-serif text-[#141414] ${getFontSizeClass()}`}
            >
              {dossier.executiveSummary.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className={`${pIdx === 0 ? 'drop-cap' : ''} leading-relaxed`}
                >
                  {para}
                </p>
              ))}
            </div>
          </section>

          {/* Chronological Timeline of Events */}
          {dossier.timeline.length > 0 && (
            <section className="mb-10">
              <div className="flex items-center justify-between border-b border-[#E2DDD2] pb-2 mb-5">
                <h2 className="text-xl sm:text-2xl font-display text-[#1F4E5F] font-semibold tracking-tight">
                  Chronological Timeline of Events
                </h2>
                <span className="font-mono text-[11px] uppercase text-[#785008] font-semibold tabular-nums">
                  {dossier.timeline.length} Events
                </span>
              </div>

              <div className="space-y-3">
                {dossier.timeline.map((evt, eIdx) => (
                  <div
                    key={eIdx}
                    className="border border-[#E2DDD2] border-t-2 border-t-[#1F4E5F] bg-[#F5F2EB]/60 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-xs font-semibold text-[#C84B31] tabular-nums">
                        [{evt.timestamp}]
                      </span>
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#785008] font-medium">
                        {evt.category}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#141414] mb-1.5 leading-snug">
                      {evt.title}
                    </h3>
                    <p className="text-sm font-serif text-[#141414] leading-relaxed text-justify">
                      {evt.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Editorial & Procedural Narrative Sections */}
          {dossier.narrativeSections.length > 0 && (
            <section className="mb-10">
              <div className="border-b border-[#141414] pb-2 mb-6">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#785008] font-semibold block mb-1">
                  Forensic Exposition
                </span>
                <h2 className="text-xl sm:text-2xl font-display text-[#1F4E5F] font-semibold tracking-tight">
                  Editorial &amp; Procedural Narrative Sections
                </h2>
              </div>

              <div
                className={`space-y-8 text-justify font-serif text-[#141414] ${getFontSizeClass()}`}
              >
                {dossier.narrativeSections.map((sec, sIdx) => (
                  <div key={sIdx} className="space-y-4">
                    <h3 className="text-lg sm:text-xl font-display text-[#1F4E5F] font-semibold border-b border-[#E2DDD2] pb-1.5">
                      <span className="font-mono text-xs text-[#C84B31] mr-2">
                        {sec.number}.
                      </span>
                      {sec.title}
                    </h3>
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Citations & Legal Authorities */}
          {dossier.citations.length > 0 && (
            <section className="mb-10">
              <div className="flex items-center justify-between border-b border-[#E2DDD2] pb-2 mb-5">
                <h2 className="text-xl sm:text-2xl font-display text-[#1F4E5F] font-semibold tracking-tight">
                  Citations &amp; Legal Authorities
                </h2>
                <span className="font-mono text-[11px] uppercase text-[#785008] font-semibold tabular-nums">
                  {dossier.citations.length} Authorities
                </span>
              </div>

              <div className="space-y-3">
                {dossier.citations.map((cit) => (
                  <div
                    key={cit.index}
                    className="p-3.5 border border-[#E2DDD2] bg-[#F5F2EB]/60 text-sm font-serif"
                  >
                    <div className="font-semibold text-[#141414] mb-1">
                      <span className="font-mono text-xs text-[#C84B31] mr-2 tabular-nums">
                        [{cit.index}]
                      </span>
                      {cit.authority}
                    </div>
                    <p className="text-xs sm:text-sm text-[#6E6A61] leading-relaxed pl-6">
                      {cit.notes}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Cross-Link to Dedicated Court Filings Page (Not Linked Document Vault Index) */}
          <div className="no-print mt-10 p-5 border border-[#141414] bg-[#E7EFF2]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="block font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#1F4E5F] font-semibold">
                Primary Documentary Record
              </span>
              <div className="font-display text-lg font-medium text-[#141414]">
                Court Docs &amp; Filings Repository ({matchingFilings.length} PDFs)
              </div>
              <p className="text-xs font-serif text-[#6E6A61]">
                Inspect the complete scanned pleadings, court orders, evaluations, and case filings indexed for Case No. {dossier.caseNumber}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenFilingsForDocket(dossier.caseKey)}
              className="px-4 py-2 bg-[#141414] hover:bg-[#1F4E5F] text-[#FAF8F3] font-mono text-[11px] uppercase tracking-[0.04em] flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>View Docket Filings</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bottom Case Pagination */}
          <div className="no-print flex items-center justify-between pt-10 mt-10 border-t border-[#E2DDD2]">
            <button
              onClick={() =>
                handleChangeDossier(Math.max(0, activeAnalysisIndex - 1))
              }
              disabled={activeAnalysisIndex === 0}
              className={`flex items-center gap-2 text-xs font-mono uppercase tracking-[0.04em] px-4 py-2 border transition-colors ${
                activeAnalysisIndex === 0
                  ? 'opacity-40 cursor-not-allowed border-[#E2DDD2] text-[#6E6A61]'
                  : 'border-[#141414] text-[#141414] bg-[#FAF8F3] hover:bg-[#EBE6DC] cursor-pointer font-medium'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous Case</span>
            </button>

            <span className="text-xs font-mono text-[#6E6A61] tabular-nums">
              Case {activeAnalysisIndex + 1} of {CASE_ANALYSES.length}
            </span>

            <button
              onClick={() =>
                handleChangeDossier(
                  Math.min(CASE_ANALYSES.length - 1, activeAnalysisIndex + 1)
                )
              }
              disabled={activeAnalysisIndex === CASE_ANALYSES.length - 1}
              className={`flex items-center gap-2 text-xs font-mono uppercase tracking-[0.04em] px-4 py-2 border transition-colors ${
                activeAnalysisIndex === CASE_ANALYSES.length - 1
                  ? 'opacity-40 cursor-not-allowed border-[#E2DDD2] text-[#6E6A61]'
                  : 'border-[#141414] text-[#141414] bg-[#FAF8F3] hover:bg-[#EBE6DC] cursor-pointer font-medium'
              }`}
            >
              <span>Next Case</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </article>

        {/* Right Sticky Editorial Apparatus & Filings Quick Access */}
        {marginaliaVisible && (
          <aside className="no-print lg:col-span-4 space-y-5 sticky top-20">
            {/* Dossier Apparatus Card */}
            <div className="border border-[#141414] bg-[#FAF8F3] p-5">
              <div className="flex items-center justify-between border-b border-[#E2DDD2] pb-2 mb-4">
                <h3 className="text-xs uppercase tracking-[0.14em] font-mono font-semibold text-[#1F4E5F] flex items-center gap-2">
                  <Scale className="w-3.5 h-3.5 text-[#C84B31]" />
                  <span>Dossier Apparatus</span>
                </h3>
                {dossier.discrepancyScore && (
                  <span className="text-[11px] font-mono text-[#C84B31] font-semibold tabular-nums">
                    D = {dossier.discrepancyScore}/100
                  </span>
                )}
              </div>

              <div className="grid grid-cols-3 border border-[#E2DDD2] bg-[#F5F2EB] text-center mb-4">
                <div className="p-2.5 border-r border-[#E2DDD2]">
                  <span className="block text-lg font-display font-semibold text-[#141414] tabular-nums">
                    {dossier.timeline.length}
                  </span>
                  <span className="text-[9.5px] font-mono uppercase text-[#6E6A61]">
                    Events
                  </span>
                </div>
                <div className="p-2.5 border-r border-[#E2DDD2]">
                  <span className="block text-lg font-display font-semibold text-[#1F4E5F] tabular-nums">
                    {dossier.citations.length}
                  </span>
                  <span className="text-[9.5px] font-mono uppercase text-[#6E6A61]">
                    Citations
                  </span>
                </div>
                <div className="p-2.5">
                  <span className="block text-lg font-display font-semibold text-[#2B6E52] tabular-nums">
                    {matchingFilings.length}
                  </span>
                  <span className="text-[9.5px] font-mono uppercase text-[#6E6A61]">
                    Filings
                  </span>
                </div>
              </div>

              {/* Companion Thesis Chapters */}
              <div className="mb-4">
                <span className="block text-[10.5px] font-mono uppercase tracking-wider text-[#785008] font-semibold mb-2">
                  Companion Monograph Chapters
                </span>
                <div className="space-y-1.5">
                  {dossier.relatedChapterIndices.map((chIdx) => {
                    const chap = CHAPTERS[chIdx];
                    if (!chap) return null;
                    return (
                      <button
                        key={chap.id}
                        type="button"
                        onClick={() => onNavigateToChapter(chIdx)}
                        className="w-full text-left p-2.5 border border-[#E2DDD2] bg-[#F5F2EB]/70 hover:border-[#141414] text-xs font-serif transition-colors cursor-pointer flex items-start justify-between gap-2"
                      >
                        <div>
                          <span className="font-mono text-[10px] uppercase text-[#C84B31] font-semibold block">
                            Ch. {chap.romanNumeral}
                          </span>
                          <span className="text-[#141414] font-medium">
                            {chap.title}
                          </span>
                        </div>
                        <BookOpen className="w-3.5 h-3.5 text-[#1F4E5F] shrink-0 mt-0.5" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Preview of Filed Documents */}
              <div className="pt-3 border-t border-[#E2DDD2]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#1F4E5F] font-semibold">
                    Sample Court Filings ({matchingFilings.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenFilingsForDocket(dossier.caseKey)}
                    className="text-[11px] font-mono text-[#C84B31] hover:underline cursor-pointer"
                  >
                    See All →
                  </button>
                </div>

                <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                  {matchingFilings.slice(0, 6).map((doc) => (
                    <a
                      key={doc.id}
                      href={doc.directUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-2 p-2 border border-[#E2DDD2] bg-[#F5F2EB]/50 hover:border-[#141414] text-xs font-serif text-[#141414] hover:text-[#1F4E5F] transition-colors"
                    >
                      <span className="line-clamp-2 leading-snug">
                        {doc.documentName}
                      </span>
                      <ExternalLink className="w-3 h-3 text-[#785008] shrink-0 mt-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Chronological Context Box */}
            <div className="border border-[#E2DDD2] bg-[#FAF8F3] p-4 text-xs font-serif text-[#6E6A61]">
              <div className="flex items-center gap-1.5 font-semibold text-[#1F4E5F] mb-1">
                <Clock className="w-3.5 h-3.5 text-[#785008]" />
                <span>Chronological Case Sequence</span>
              </div>
              <p className="leading-relaxed">
                Dossiers 01–09 are arranged chronologically from the March 7, 2021 Municipal arrest through the January 2026 Quiet Title and Federal filings. Use the index strip above to step directly between proceedings.
              </p>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
