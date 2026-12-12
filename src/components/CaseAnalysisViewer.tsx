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
import { renderDemopocrisy } from '../utils/formatDemopocrisy';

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
    <div className="max-w-7xl mx-auto py-6 sm:py-8 px-4 sm:px-6 text-[#222a36]">
      {/* Top Horizontal Docket Index Strip (Single-Case-Per-Page Selector) */}
      <div className="no-print border-b border-[#222a36]/25 pb-3.5 mb-7 sm:mb-9 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 min-w-0 flex-1">
          {CASE_ANALYSES.map((item, idx) => {
            const isActive = activeAnalysisIndex === idx;
            return (
              <button
                key={item.id}
                onClick={() => handleChangeDossier(idx)}
                className={`px-2.5 sm:px-3 py-1.5 text-[11px] font-sans uppercase tracking-[0.06em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#222a36] border-[#222a36] text-[#edece8] font-medium'
                    : 'bg-[#edece8] border-[#222a36]/25 text-[#222a36]/70 hover:text-[#222a36] hover:border-[#222a36]'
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
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-[11px] font-sans uppercase tracking-[0.07em] font-medium text-[#222a36] bg-[#edece8] hover:bg-[#9cc4ff]/35 border border-[#222a36] transition-colors shrink-0 cursor-pointer"
          title="Copy formal dossier citation"
        >
          {copiedId === dossier.id ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#222a36]" />
              <span className="text-[#222a36] hidden sm:inline">Citation Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#fa3636]" />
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
          } min-w-0 bg-[#edece8] border border-[#222a36]/25 border-t-[2px] border-t-[#222a36] p-4 sm:p-10 md:p-12 transition-all`}
        >
          {/* Running Folio Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-sans text-[#222a36]/70 uppercase tracking-[0.09em] border-b border-[#222a36]/25 pb-3 mb-7 sm:mb-9">
            <span className="font-medium break-words">
              IMnexus Legal Journal · Case Dossier No. {dossier.caseNumber}
            </span>
            <span className="font-mono text-[10.5px] tabular-nums text-[#222a36]/70 shrink-0">
              Dossier {activeAnalysisIndex + 1} of {CASE_ANALYSES.length}
            </span>
          </div>

          {/* Case Header */}
          <header className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="text-[11px] font-sans uppercase tracking-[0.11em] text-[#222a36]/70 font-medium">
                {dossier.jurisdiction} · <span className="text-[#222a36]">{dossier.statusBadge}</span>
              </div>
              <span className="px-2.5 py-0.5 text-[11px] font-mono font-semibold text-[#fa3636] bg-[#9cc4ff]/35 border border-[#222a36]/40 tabular-nums">
                D = {dossier.discrepancyScore}/100
              </span>
            </div>
            <h1 className="text-[28px] sm:text-[36px] lg:text-[42px] font-display text-[#222a36] font-normal tracking-[-0.015em] mb-2 leading-[1.12] break-words">
              {renderDemopocrisy(dossier.title)}
            </h1>
            <p className="text-sm sm:text-[15px] font-serif italic text-[#222a36]/70">
              {dossier.statusLine}
            </p>
          </header>

          {/* Structured Case Metadata Table */}
          <section className="mb-10">
            <h2 className="text-[11px] font-sans uppercase tracking-[0.11em] text-[#222a36] font-semibold mb-3">
              Case Metadata
            </h2>
            <div className="border border-[#222a36] bg-[#edece8] divide-y divide-[#222a36]/20 text-sm font-serif">
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#222a36]/70 font-medium">
                  Case Number
                </span>
                <span className="sm:col-span-8 font-mono font-semibold text-[#222a36] tabular-nums break-words">
                  {dossier.caseNumber}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#222a36]/70 font-medium">
                  Discrepancy Score
                </span>
                <span className="sm:col-span-8 font-mono font-semibold text-[#fa3636] tabular-nums">
                  D = {dossier.discrepancyScore} / 100
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#222a36]/70 font-medium">
                  Jurisdiction / Court
                </span>
                <span className="sm:col-span-8 text-[#222a36]">
                  {dossier.jurisdiction}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#222a36]/70 font-medium">
                  Presiding Judge
                </span>
                <span className="sm:col-span-8 text-[#222a36]">
                  {dossier.presidingJudge}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#222a36]/70 font-medium">
                  Alleged Cause / Charge
                </span>
                <span className="sm:col-span-8 text-[#222a36]">
                  {dossier.allegedCause}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#222a36]/70 font-medium">
                  Arrest / Custody Dates
                </span>
                <span className="sm:col-span-8 font-mono text-xs text-[#222a36] tabular-nums">
                  {dossier.custodyDates}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#222a36]/70 font-medium">
                  Official Closure Date
                </span>
                <span className="sm:col-span-8 font-mono text-xs text-[#222a36] tabular-nums">
                  {dossier.closureDate}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 sm:px-4 py-2.5 gap-0.5">
                <span className="sm:col-span-4 font-sans text-[11px] uppercase tracking-[0.07em] text-[#222a36]/70 font-medium">
                  Final Disposition
                </span>
                <span className="sm:col-span-8 font-medium text-[#fa3636]">
                  {dossier.finalDisposition}
                </span>
              </div>
            </div>
          </section>

          {/* Executive Case Summary */}
          <section className="mb-10">
            <h2 className="text-[21px] sm:text-[26px] font-display text-[#222a36] font-normal tracking-[-0.015em] leading-[1.18] border-b border-[#222a36]/25 pb-2 mb-5">
              Executive Case Summary
            </h2>
            <div className="space-y-4 text-left sm:text-justify font-serif text-[#222a36] text-[16px] sm:text-[17.5px] leading-[1.82]">
              {dossier.executiveSummary.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className={`${pIdx === 0 ? 'drop-cap' : ''} leading-relaxed`}
                >
                  {renderDemopocrisy(para)}
                </p>
              ))}
            </div>
          </section>

          {/* Operational Pipeline, Governing Federal Precedents & Prescribed Statutory Reforms */}
          <section className="mb-10 border border-[#222a36] bg-[#edece8] p-4 sm:p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36]/25 pb-3">
              <h2 className="text-[19px] sm:text-[23px] font-display text-[#222a36] font-normal tracking-[-0.01em] leading-[1.2]">
                Systemic Audit: Pipeline, Governing Federal Precedents &amp; Statutory Reforms
              </h2>
              <span className="font-mono text-[11px] font-semibold text-[#fa3636] tabular-nums">
                D = {dossier.discrepancyScore}/100
              </span>
            </div>

            {/* Operational Pipeline */}
            <div>
              <span className="block font-sans text-[10.5px] uppercase tracking-[0.09em] text-[#222a36]/70 font-semibold mb-2">
                Operational Pipeline
              </span>
              <div className="bg-[#edece8] border border-[#222a36] p-3 sm:p-3.5">
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] sm:text-xs text-[#222a36]">
                  {pipelineStages.map((stage, idx) => (
                    <React.Fragment key={idx}>
                      <span className="px-2 py-1 bg-[#edece8] border border-[#222a36]/25">
                        {stage}
                      </span>
                      {idx < pipelineStages.length - 1 && (
                        <span className="text-[#fa3636] font-bold">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Governing Federal Precedents */}
              <div className="bg-[#edece8] border border-[#222a36]/25 border-t-2 border-t-[#fa3636] p-4">
                <span className="block font-sans text-[10.5px] uppercase tracking-[0.09em] text-[#fa3636] font-semibold mb-2.5">
                  Governing Federal Precedents
                </span>
                <ul className="space-y-2 text-xs sm:text-sm font-serif text-[#222a36]">
                  {dossier.governingFederalPrecedents.map((prec, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="font-mono text-[10.5px] text-[#fa3636] font-semibold mt-0.5 shrink-0 tabular-nums">
                        [{idx + 1}]
                      </span>
                      <span>{prec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prescribed Statutory Reforms */}
              <div className="bg-[#edece8] border border-[#222a36]/25 border-t-2 border-t-[#222a36] p-4">
                <span className="block font-sans text-[10.5px] uppercase tracking-[0.09em] text-[#222a36] font-semibold mb-2.5">
                  Prescribed Statutory Reforms
                </span>
                <ul className="space-y-2 text-xs sm:text-sm font-serif text-[#222a36]">
                  {dossier.prescribedStatutoryReforms.map((reform, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="font-mono text-[10.5px] text-[#222a36]/70 font-semibold mt-0.5 shrink-0 tabular-nums">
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
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36]/25 pb-2 mb-5">
                <h2 className="text-[21px] sm:text-[26px] font-display text-[#222a36] font-normal tracking-[-0.015em] leading-[1.18]">
                  Chronological Timeline of Events
                </h2>
                <span className="font-mono text-[11px] uppercase text-[#222a36]/70 font-medium tabular-nums">
                  {dossier.timeline.length} Events
                </span>
              </div>

              <div className="space-y-3">
                {dossier.timeline.map((evt, eIdx) => (
                  <div
                    key={eIdx}
                    className="border border-[#222a36]/25 border-l-[3px] border-l-[#222a36] bg-[#edece8]/70 p-3.5 sm:p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-xs font-semibold text-[#fa3636] tabular-nums">
                        [{evt.timestamp}]
                      </span>
                      <span className="font-sans text-[10.5px] uppercase tracking-[0.08em] text-[#222a36]/70 font-medium">
                        {evt.category}
                      </span>
                    </div>
                    <h3 className="font-display text-lg sm:text-[20px] font-normal text-[#222a36] mb-1.5 leading-[1.22]">
                      {evt.title}
                    </h3>
                    <p className="text-sm font-serif text-[#222a36] leading-relaxed text-left sm:text-justify">
                      {renderDemopocrisy(evt.description)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Narrative Analysis Sections */}
          {dossier.narrativeSections.length > 0 && (
            <section className="mb-10">
              <div className="space-y-8 text-left sm:text-justify font-serif text-[#222a36] text-[16px] sm:text-[17.5px] leading-[1.82]">
                {dossier.narrativeSections.map((sec, sIdx) => (
                  <div key={sIdx} className="space-y-4">
                    <h3 className="text-[20px] sm:text-[24px] font-display text-[#222a36] font-normal border-b border-[#222a36]/25 pb-1.5 leading-[1.2]">
                      <span className="font-mono text-xs text-[#fa3636] mr-2">
                        {sec.number}.
                      </span>
                      {sec.title}
                    </h3>
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="leading-relaxed">
                        {renderDemopocrisy(p)}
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
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36]/25 pb-2 mb-5">
                <h2 className="text-[21px] sm:text-[26px] font-display text-[#222a36] font-normal tracking-[-0.015em] leading-[1.18]">
                  Citations &amp; Legal Authorities
                </h2>
                <span className="font-mono text-[11px] uppercase text-[#222a36]/70 font-medium tabular-nums">
                  {dossier.citations.length} Authorities
                </span>
              </div>

              <div className="space-y-3">
                {dossier.citations.map((cit) => (
                  <div
                    key={cit.index}
                    className="p-3.5 border border-[#222a36]/25 bg-[#edece8]/70 text-sm font-serif"
                  >
                    <div className="font-semibold text-[#222a36] mb-1 break-words">
                      <span className="font-mono text-xs text-[#fa3636] mr-2 tabular-nums">
                        [{cit.index}]
                      </span>
                      {cit.authority}
                    </div>
                    <p className="text-xs sm:text-sm text-[#222a36]/75 leading-relaxed pl-4 sm:pl-6">
                      {cit.notes}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Cross-Link to Dedicated Court Filings Page */}
          <div className="no-print mt-10 p-4 sm:p-5 border border-[#222a36]/30 border-l-[3px] border-l-[#fa3636] bg-[#edece8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <span className="block font-sans text-[10.5px] uppercase tracking-[0.09em] text-[#fa3636] font-semibold">
                Primary Documentary Record
              </span>
              <div className="font-display text-lg sm:text-xl font-normal leading-[1.2] text-[#222a36]">
                Court Docs &amp; Filings Repository ({matchingFilings.length} PDFs)
              </div>
              <p className="text-xs font-serif text-[#222a36]/75">
                Inspect the complete scanned pleadings, court orders, evaluations, and case filings indexed for Case No. {dossier.caseNumber}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenFilingsForDocket(dossier.caseKey)}
              className="px-4 py-2 bg-[#222a36] hover:bg-[#fa3636] text-[#edece8] font-sans text-[11px] uppercase tracking-[0.08em] font-medium flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>View Docket Filings</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bottom Case Pagination */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-8 sm:pt-10 mt-8 sm:mt-10 border-t border-[#222a36]/25">
            <button
              onClick={() =>
                handleChangeDossier(Math.max(0, activeAnalysisIndex - 1))
              }
              disabled={activeAnalysisIndex === 0}
              className={`flex items-center gap-1.5 sm:gap-2 text-[11px] font-sans uppercase tracking-[0.07em] px-3 sm:px-4 py-2 border transition-colors ${
                activeAnalysisIndex === 0
                  ? 'opacity-40 cursor-not-allowed border-[#222a36]/25 text-[#222a36]/60'
                  : 'border-[#222a36] text-[#222a36] bg-[#edece8] hover:bg-[#9cc4ff]/35 cursor-pointer font-medium'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Previous Case</span>
              <span className="sm:hidden">Prev</span>
            </button>

            <span className="text-xs font-mono text-[#222a36]/75 tabular-nums">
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
                  ? 'opacity-40 cursor-not-allowed border-[#222a36]/25 text-[#222a36]/60'
                  : 'border-[#222a36] text-[#222a36] bg-[#edece8] hover:bg-[#9cc4ff]/35 cursor-pointer font-medium'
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
            <div className="border border-[#222a36]/25 border-t-[2px] border-t-[#222a36] bg-[#edece8] p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-[#222a36]/25 pb-2.5 mb-4">
                <h3 className="text-[11px] uppercase tracking-[0.11em] font-sans font-semibold text-[#222a36] flex items-center gap-2">
                  <Scale className="w-3.5 h-3.5 text-[#fa3636]" />
                  <span>Dossier Apparatus</span>
                </h3>
                <span className="text-[11px] font-mono text-[#fa3636] font-semibold tabular-nums">
                  D = {dossier.discrepancyScore}/100
                </span>
              </div>

              <div className="grid grid-cols-3 border border-[#222a36]/25 bg-[#edece8] text-center mb-4">
                <div className="p-2.5 border-r border-[#222a36]/25">
                  <span className="block text-xl font-display font-normal text-[#222a36] tabular-nums">
                    {dossier.timeline.length}
                  </span>
                  <span className="text-[9.5px] font-sans uppercase tracking-[0.07em] text-[#222a36]/70">
                    Events
                  </span>
                </div>
                <div className="p-2.5 border-r border-[#222a36]/25">
                  <span className="block text-xl font-display font-normal text-[#222a36] tabular-nums">
                    {dossier.citations.length}
                  </span>
                  <span className="text-[9.5px] font-sans uppercase tracking-[0.07em] text-[#222a36]/70">
                    Citations
                  </span>
                </div>
                <div className="p-2.5">
                  <span className="block text-xl font-display font-normal text-[#fa3636] tabular-nums">
                    {matchingFilings.length}
                  </span>
                  <span className="text-[9.5px] font-sans uppercase tracking-[0.07em] text-[#222a36]/70">
                    Filings
                  </span>
                </div>
              </div>

              {/* Companion Thesis Chapters */}
              <div className="mb-4">
                <span className="block text-[10.5px] font-sans uppercase tracking-[0.09em] text-[#222a36]/70 font-semibold mb-2">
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
                        className="w-full text-left p-2.5 border border-[#222a36]/25 bg-[#edece8]/70 hover:border-[#222a36] text-xs font-serif transition-colors cursor-pointer flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#fa3636] font-semibold block">
                            Ch. {chap.romanNumeral}
                          </span>
                          <span className="text-[#222a36] font-medium">
                            {renderDemopocrisy(chap.title)}
                          </span>
                        </div>
                        <BookOpen className="w-3.5 h-3.5 text-[#222a36]/70 shrink-0 mt-0.5" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Preview of Filed Documents */}
              <div className="pt-3 border-t border-[#222a36]/25">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10.5px] font-sans uppercase tracking-[0.08em] text-[#222a36] font-semibold">
                    Sample Court Filings ({matchingFilings.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenFilingsForDocket(dossier.caseKey)}
                    className="text-[11px] font-sans font-medium text-[#fa3636] hover:underline cursor-pointer"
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
                      className="flex items-start justify-between gap-2 p-2 border border-[#222a36]/25 bg-[#edece8]/60 hover:border-[#222a36] text-xs font-serif text-[#222a36] hover:text-[#fa3636] transition-colors"
                    >
                      <span className="line-clamp-2 leading-snug">
                        {doc.documentName}
                      </span>
                      <ExternalLink className="w-3 h-3 text-[#222a36]/65 shrink-0 mt-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Chronological Context Box */}
            <div className="border border-[#222a36]/25 bg-[#edece8] p-4 text-xs font-serif text-[#222a36]/75">
              <div className="flex items-center gap-1.5 font-sans text-[10.5px] uppercase tracking-[0.08em] font-semibold text-[#222a36] mb-1">
                <Clock className="w-3.5 h-3.5 text-[#fa3636]" />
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
