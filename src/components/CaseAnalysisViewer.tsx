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
  marginaliaVisible: boolean;
}

export const CaseAnalysisViewer: React.FC<CaseAnalysisViewerProps> = ({
  activeAnalysisIndex,
  onSelectAnalysis,
  onOpenFilingsForDocket,
  onNavigateToChapter,
  marginaliaVisible,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const dossier: CaseAnalysisDossier =
    CASE_ANALYSES[activeAnalysisIndex] || CASE_ANALYSES[0];

  const matchingFilings = COURT_FILINGS.filter(
    (f) => f.caseKey === dossier.caseKey
  );

  const handleCopyCitation = (d: CaseAnalysisDossier) => {
    const citation = `IMnexus Legal Journal, Case Dossier No. ${d.caseNumber}: "${d.title}" (${d.jurisdiction}; D = ${d.discrepancyScore}/100; Disposition: ${d.finalDisposition}).`;
    navigator.clipboard.writeText(citation);
    setCopiedId(d.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleChangeDossier = (nextIndex: number) => {
    onSelectAnalysis(nextIndex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pipelineStages = dossier.operationalPipeline
    .split(/\s*[→➔]\s*/)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto py-6 sm:py-8 px-4 sm:px-6 text-[#141414]">
      {/* Space 2 Top Horizontal Docket Index Strip (Single-Case-Per-Page Selector) */}
      <div className="no-print border-b border-[#D9D4C7] pb-3.5 mb-7 sm:mb-9 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 min-w-0 flex-1">
          {CASE_ANALYSES.map((item, idx) => {
            const isActive = activeAnalysisIndex === idx;
            return (
              <button
                key={item.id}
                onClick={() => handleChangeDossier(idx)}
                className={`px-2.5 sm:px-3 py-1.5 text-[11px] font-sans uppercase tracking-[0.06em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#141414] border-[#141414] text-[#FAF8F4] font-medium'
                    : 'bg-[#FAF8F4] border-[#D9D4C7] text-[#5E5B55] hover:text-[#141414] hover:border-[#141414]'
                }`}
                title={`${item.caseNumber} — ${item.title}`}
              >
                <span className="font-mono opacity-75 mr-1">{item.orderLabel} ·</span>
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => handleCopyCitation(dossier)}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-[11px] font-sans uppercase tracking-[0.07em] font-medium text-[#141414] bg-[#FAF8F4] hover:bg-[#ECE8DD] border border-[#141414] transition-colors shrink-0 cursor-pointer"
          title="Copy formal dossier citation"
        >
          {copiedId === dossier.id ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#141414]" />
              <span className="text-[#141414] hidden sm:inline">Citation Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#7A1F1F]" />
              <span className="hidden sm:inline">Cite Dossier</span>
            </>
          )}
        </button>
      </div>

      {/* Main Two-Column Reading Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Single Case Dossier Canvas */}
        <article
          className={`${
            marginaliaVisible ? 'lg:col-span-8' : 'lg:col-span-12'
          } min-w-0 bg-[#FAF8F4] border border-[#D9D4C7] border-t-[2px] border-t-[#141414] p-5 sm:p-10 md:p-12 transition-all`}
        >
          {/* Running Folio Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-sans text-[#5E5B55] uppercase tracking-[0.09em] border-b border-[#D9D4C7] pb-3 mb-7 sm:mb-9">
            <span className="font-medium break-words">
              IMnexus Legal Journal · Case Dossier No. {dossier.caseNumber}
            </span>
            <span className="font-mono text-[10.5px] tabular-nums text-[#5E5B55] shrink-0">
              Dossier {activeAnalysisIndex + 1} of {CASE_ANALYSES.length}
            </span>
          </div>

          {/* Case Header */}
          <header className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="text-[11px] font-sans uppercase tracking-[0.11em] text-[#5E5B55] font-medium">
                {dossier.jurisdiction} · <span className="text-[#141414]">{dossier.statusBadge}</span>
              </div>
              <span className="px-2.5 py-0.5 text-[11px] font-mono font-semibold text-[#7A1F1F] bg-[#EFE3DF] border border-[#7A1F1F]/35 tabular-nums">
                D = {dossier.discrepancyScore}/100
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display text-[#141414] font-light tracking-[-0.015em] mb-2 leading-[1.12] break-words">
              {dossier.title}
            </h1>
            <p className="text-sm sm:text-[15px] font-serif italic text-[#5E5B55]">
              {dossier.statusLine}
            </p>
          </header>

          {/* Structured Case Metadata Table */}
          <section className="mb-10">
            <h2 className="text-[11px] font-sans uppercase tracking-[0.11em] text-[#141414] font-semibold mb-3">
              Case Metadata
            </h2>
            <div className="border border-[#141414] bg-[#F4F1EA] divide-y divide-[#D9D4C7] text-sm font-serif">
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#5E5B55] font-medium">
                  Case Number
                </span>
                <span className="sm:col-span-8 font-mono font-semibold text-[#141414] tabular-nums break-words">
                  {dossier.caseNumber}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#5E5B55] font-medium">
                  Discrepancy Score
                </span>
                <span className="sm:col-span-8 font-mono font-semibold text-[#7A1F1F] tabular-nums">
                  D = {dossier.discrepancyScore} / 100
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#5E5B55] font-medium">
                  Jurisdiction / Court
                </span>
                <span className="sm:col-span-8 text-[#141414]">
                  {dossier.jurisdiction}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#5E5B55] font-medium">
                  Presiding Judge
                </span>
                <span className="sm:col-span-8 text-[#141414]">
                  {dossier.presidingJudge}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#5E5B55] font-medium">
                  Alleged Cause / Charge
                </span>
                <span className="sm:col-span-8 text-[#141414]">
                  {dossier.allegedCause}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#5E5B55] font-medium">
                  Arrest / Custody Dates
                </span>
                <span className="sm:col-span-8 font-mono text-xs text-[#141414] tabular-nums">
                  {dossier.custodyDates}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#5E5B55] font-medium">
                  Official Closure Date
                </span>
                <span className="sm:col-span-8 font-mono text-xs text-[#141414] tabular-nums">
                  {dossier.closureDate}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#5E5B55] font-medium">
                  Final Disposition
                </span>
                <span className="sm:col-span-8 font-medium text-[#7A1F1F]">
                  {dossier.finalDisposition}
                </span>
              </div>
            </div>
          </section>

          {/* Executive Case Summary */}
          <section className="mb-10">
            <h2 className="text-xl sm:text-2xl font-display text-[#141414] font-normal tracking-tight border-b border-[#D9D4C7] pb-2 mb-5">
              Executive Case Summary
            </h2>
            <div className="space-y-4 text-left sm:text-justify font-serif text-[#141414] text-[16px] sm:text-[17.5px] leading-[1.82]">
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

          {/* Operational Pipeline, Governing Federal Precedents & Prescribed Statutory Reforms */}
          <section className="mb-10 border border-[#141414] bg-[#ECE8DD]/55 p-4 sm:p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9D4C7] pb-3">
              <h2 className="text-lg sm:text-xl font-display text-[#141414] font-normal tracking-tight">
                Systemic Audit: Pipeline, Governing Federal Precedents &amp; Statutory Reforms
              </h2>
              <span className="font-mono text-[11px] font-semibold text-[#7A1F1F] tabular-nums">
                D = {dossier.discrepancyScore}/100
              </span>
            </div>

            {/* Operational Pipeline */}
            <div>
              <span className="block font-sans text-[10.5px] uppercase tracking-[0.09em] text-[#5E5B55] font-semibold mb-2">
                Operational Pipeline
              </span>
              <div className="bg-[#FAF8F4] border border-[#141414] p-3 sm:p-3.5">
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] sm:text-xs text-[#141414]">
                  {pipelineStages.map((stage, idx) => (
                    <React.Fragment key={idx}>
                      <span className="px-2 py-1 bg-[#F4F1EA] border border-[#D9D4C7]">
                        {stage}
                      </span>
                      {idx < pipelineStages.length - 1 && (
                        <span className="text-[#7A1F1F] font-bold">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Governing Federal Precedents */}
              <div className="bg-[#FAF8F4] border border-[#D9D4C7] border-t-2 border-t-[#7A1F1F] p-4">
                <span className="block font-sans text-[10.5px] uppercase tracking-[0.09em] text-[#7A1F1F] font-semibold mb-2.5">
                  Governing Federal Precedents
                </span>
                <ul className="space-y-2 text-xs sm:text-sm font-serif text-[#141414]">
                  {dossier.governingFederalPrecedents.map((prec, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="font-mono text-[10.5px] text-[#7A1F1F] font-semibold mt-0.5 shrink-0 tabular-nums">
                        [{idx + 1}]
                      </span>
                      <span>{prec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prescribed Statutory Reforms */}
              <div className="bg-[#FAF8F4] border border-[#D9D4C7] border-t-2 border-t-[#141414] p-4">
                <span className="block font-sans text-[10.5px] uppercase tracking-[0.09em] text-[#141414] font-semibold mb-2.5">
                  Prescribed Statutory Reforms
                </span>
                <ul className="space-y-2 text-xs sm:text-sm font-serif text-[#141414]">
                  {dossier.prescribedStatutoryReforms.map((reform, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="font-mono text-[10.5px] text-[#5E5B55] font-semibold mt-0.5 shrink-0 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{reform}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Chronological Timeline of Events */}
          {dossier.timeline.length > 0 && (
            <section className="mb-10">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9D4C7] pb-2 mb-5">
                <h2 className="text-xl sm:text-2xl font-display text-[#141414] font-normal tracking-tight">
                  Chronological Timeline of Events
                </h2>
                <span className="font-mono text-[11px] uppercase text-[#5E5B55] font-medium tabular-nums">
                  {dossier.timeline.length} Events
                </span>
              </div>

              <div className="space-y-3">
                {dossier.timeline.map((evt, eIdx) => (
                  <div
                    key={eIdx}
                    className="border border-[#D9D4C7] border-l-[3px] border-l-[#141414] bg-[#F4F1EA]/70 p-3.5 sm:p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-xs font-semibold text-[#7A1F1F] tabular-nums">
                        [{evt.timestamp}]
                      </span>
                      <span className="font-sans text-[10.5px] uppercase tracking-[0.08em] text-[#5E5B55] font-medium">
                        {evt.category}
                      </span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-medium text-[#141414] mb-1.5 leading-snug">
                      {evt.title}
                    </h3>
                    <p className="text-sm font-serif text-[#141414] leading-relaxed text-left sm:text-justify">
                      {evt.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Narrative Analysis Sections */}
          {dossier.narrativeSections.length > 0 && (
            <section className="mb-10">
              <div className="space-y-8 text-left sm:text-justify font-serif text-[#141414] text-[16px] sm:text-[17.5px] leading-[1.82]">
                {dossier.narrativeSections.map((sec, sIdx) => (
                  <div key={sIdx} className="space-y-4">
                    <h3 className="text-lg sm:text-xl font-display text-[#141414] font-normal border-b border-[#D9D4C7] pb-1.5">
                      <span className="font-mono text-xs text-[#7A1F1F] mr-2">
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
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9D4C7] pb-2 mb-5">
                <h2 className="text-xl sm:text-2xl font-display text-[#141414] font-normal tracking-tight">
                  Citations &amp; Legal Authorities
                </h2>
                <span className="font-mono text-[11px] uppercase text-[#5E5B55] font-medium tabular-nums">
                  {dossier.citations.length} Authorities
                </span>
              </div>

              <div className="space-y-3">
                {dossier.citations.map((cit) => (
                  <div
                    key={cit.index}
                    className="p-3.5 border border-[#D9D4C7] bg-[#F4F1EA]/70 text-sm font-serif"
                  >
                    <div className="font-semibold text-[#141414] mb-1 break-words">
                      <span className="font-mono text-xs text-[#7A1F1F] mr-2 tabular-nums">
                        [{cit.index}]
                      </span>
                      {cit.authority}
                    </div>
                    <p className="text-xs sm:text-sm text-[#5E5B55] leading-relaxed pl-4 sm:pl-6">
                      {cit.notes}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Cross-Link to Dedicated Court Filings Page */}
          <div className="no-print mt-10 p-4 sm:p-5 border border-[#D9D4C7] border-l-[3px] border-l-[#7A1F1F] bg-[#ECE8DD]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <span className="block font-sans text-[10.5px] uppercase tracking-[0.09em] text-[#7A1F1F] font-semibold">
                Primary Documentary Record
              </span>
              <div className="font-display text-lg font-normal text-[#141414]">
                Court Docs &amp; Filings Repository ({matchingFilings.length} PDFs)
              </div>
              <p className="text-xs font-serif text-[#5E5B55]">
                Inspect the complete scanned pleadings, court orders, evaluations, and case filings indexed for Case No. {dossier.caseNumber}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenFilingsForDocket(dossier.caseKey)}
              className="px-4 py-2 bg-[#141414] hover:bg-[#7A1F1F] text-[#FAF8F4] font-sans text-[11px] uppercase tracking-[0.08em] font-medium flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>View Docket Filings</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bottom Case Pagination */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-8 sm:pt-10 mt-8 sm:mt-10 border-t border-[#D9D4C7]">
            <button
              onClick={() =>
                handleChangeDossier(Math.max(0, activeAnalysisIndex - 1))
              }
              disabled={activeAnalysisIndex === 0}
              className={`flex items-center gap-1.5 sm:gap-2 text-[11px] font-sans uppercase tracking-[0.07em] px-3 sm:px-4 py-2 border transition-colors ${
                activeAnalysisIndex === 0
                  ? 'opacity-40 cursor-not-allowed border-[#D9D4C7] text-[#5E5B55]'
                  : 'border-[#141414] text-[#141414] bg-[#FAF8F4] hover:bg-[#ECE8DD] cursor-pointer font-medium'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Previous Case</span>
              <span className="sm:hidden">Prev</span>
            </button>

            <span className="text-xs font-mono text-[#5E5B55] tabular-nums">
              Case {activeAnalysisIndex + 1} of {CASE_ANALYSES.length}
            </span>

            <button
              onClick={() =>
                handleChangeDossier(
                  Math.min(CASE_ANALYSES.length - 1, activeAnalysisIndex + 1)
                )
              }
              disabled={activeAnalysisIndex === CASE_ANALYSES.length - 1}
              className={`flex items-center gap-1.5 sm:gap-2 text-[11px] font-sans uppercase tracking-[0.07em] px-3 sm:px-4 py-2 border transition-colors ${
                activeAnalysisIndex === CASE_ANALYSES.length - 1
                  ? 'opacity-40 cursor-not-allowed border-[#D9D4C7] text-[#5E5B55]'
                  : 'border-[#141414] text-[#141414] bg-[#FAF8F4] hover:bg-[#ECE8DD] cursor-pointer font-medium'
              }`}
            >
              <span className="hidden sm:inline">Next Case</span>
              <span className="sm:hidden">Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </article>

        {/* Right Sticky Editorial Apparatus & Filings Quick Access */}
        {marginaliaVisible && (
          <aside className="no-print lg:col-span-4 min-w-0 space-y-5 lg:sticky lg:top-20">
            {/* Dossier Apparatus Card */}
            <div className="border border-[#D9D4C7] border-t-[2px] border-t-[#141414] bg-[#FAF8F4] p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-[#D9D4C7] pb-2.5 mb-4">
                <h3 className="text-[11px] uppercase tracking-[0.11em] font-sans font-semibold text-[#141414] flex items-center gap-2">
                  <Scale className="w-3.5 h-3.5 text-[#7A1F1F]" />
                  <span>Dossier Apparatus</span>
                </h3>
                <span className="text-[11px] font-mono text-[#7A1F1F] font-semibold tabular-nums">
                  D = {dossier.discrepancyScore}/100
                </span>
              </div>

              <div className="grid grid-cols-3 border border-[#D9D4C7] bg-[#F4F1EA] text-center mb-4">
                <div className="p-2.5 border-r border-[#D9D4C7]">
                  <span className="block text-lg font-display font-medium text-[#141414] tabular-nums">
                    {dossier.timeline.length}
                  </span>
                  <span className="text-[9.5px] font-sans uppercase tracking-[0.07em] text-[#5E5B55]">
                    Events
                  </span>
                </div>
                <div className="p-2.5 border-r border-[#D9D4C7]">
                  <span className="block text-lg font-display font-medium text-[#141414] tabular-nums">
                    {dossier.citations.length}
                  </span>
                  <span className="text-[9.5px] font-sans uppercase tracking-[0.07em] text-[#5E5B55]">
                    Citations
                  </span>
                </div>
                <div className="p-2.5">
                  <span className="block text-lg font-display font-medium text-[#7A1F1F] tabular-nums">
                    {matchingFilings.length}
                  </span>
                  <span className="text-[9.5px] font-sans uppercase tracking-[0.07em] text-[#5E5B55]">
                    Filings
                  </span>
                </div>
              </div>

              {/* Companion Thesis Chapters */}
              <div className="mb-4">
                <span className="block text-[10.5px] font-sans uppercase tracking-[0.09em] text-[#5E5B55] font-semibold mb-2">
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
                        className="w-full text-left p-2.5 border border-[#D9D4C7] bg-[#F4F1EA]/70 hover:border-[#141414] text-xs font-serif transition-colors cursor-pointer flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#7A1F1F] font-semibold block">
                            Ch. {chap.romanNumeral}
                          </span>
                          <span className="text-[#141414] font-medium">
                            {chap.title}
                          </span>
                        </div>
                        <BookOpen className="w-3.5 h-3.5 text-[#5E5B55] shrink-0 mt-0.5" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Preview of Filed Documents */}
              <div className="pt-3 border-t border-[#D9D4C7]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10.5px] font-sans uppercase tracking-[0.08em] text-[#141414] font-semibold">
                    Sample Court Filings ({matchingFilings.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenFilingsForDocket(dossier.caseKey)}
                    className="text-[11px] font-sans font-medium text-[#7A1F1F] hover:underline cursor-pointer"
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
                      className="flex items-start justify-between gap-2 p-2 border border-[#D9D4C7] bg-[#F4F1EA]/60 hover:border-[#141414] text-xs font-serif text-[#141414] hover:text-[#7A1F1F] transition-colors"
                    >
                      <span className="line-clamp-2 leading-snug">
                        {doc.documentName}
                      </span>
                      <ExternalLink className="w-3 h-3 text-[#5E5B55] shrink-0 mt-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Chronological Context Box */}
            <div className="border border-[#D9D4C7] bg-[#FAF8F4] p-4 text-xs font-serif text-[#5E5B55]">
              <div className="flex items-center gap-1.5 font-sans text-[10.5px] uppercase tracking-[0.08em] font-semibold text-[#141414] mb-1">
                <Clock className="w-3.5 h-3.5 text-[#7A1F1F]" />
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
