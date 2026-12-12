import React, { useState, useMemo, useEffect } from 'react';
import {
  FileText,
  ExternalLink,
  Search,
  Copy,
  Check,
  ArrowRight,
  X,
} from 'lucide-react';
import {
  COURT_FILINGS,
  FILING_DOCKETS,
  CourtFilingRecord,
} from '../data/courtFilings';
import { CASE_ANALYSES } from '../data/caseAnalyses';

interface CourtFilingsPageProps {
  selectedDocket: string;
  onSelectDocket: (caseKey: string) => void;
  onOpenCaseAnalysis: (caseKey: string) => void;
}

export const CourtFilingsPage: React.FC<CourtFilingsPageProps> = ({
  selectedDocket,
  onSelectDocket,
  onOpenCaseAnalysis,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setSearchQuery('');
  }, [selectedDocket]);

  const filteredFilings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURT_FILINGS.filter((doc) => {
      if (selectedDocket !== 'all' && doc.caseKey !== selectedDocket) {
        return false;
      }
      if (!q) return true;
      return (
        doc.documentName.toLowerCase().includes(q) ||
        doc.docketLabel.toLowerCase().includes(q) ||
        doc.caseKey.toLowerCase().includes(q) ||
        doc.lastModified.toLowerCase().includes(q)
      );
    });
  }, [selectedDocket, searchQuery]);

  const groupedByDocket = useMemo(() => {
    const groups: Array<{
      caseKey: string;
      docketLabel: string;
      court: string;
      title: string;
      docs: CourtFilingRecord[];
    }> = [];

    for (const docket of FILING_DOCKETS) {
      const docs = filteredFilings.filter((f) => f.caseKey === docket.caseKey);
      if (docs.length > 0) {
        groups.push({
          caseKey: docket.caseKey,
          docketLabel: docket.docketLabel,
          court: docket.court,
          title: docket.title,
          docs,
        });
      }
    }
    return groups;
  }, [filteredFilings]);

  const handleCopyUrl = (doc: CourtFilingRecord) => {
    navigator.clipboard.writeText(doc.directUrl);
    setCopiedId(doc.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const activeDocketMeta =
    selectedDocket === 'all'
      ? null
      : FILING_DOCKETS.find((d) => d.caseKey === selectedDocket) || null;

  const hasMatchingAnalysis = (caseKey: string) =>
    CASE_ANALYSES.some((a) => a.caseKey === caseKey);

  return (
    <div className="max-w-7xl mx-auto py-6 sm:py-10 px-4 sm:px-6 text-[#222a36]">
      {/* Archival Title Block */}
      <div className="border-b border-[#222a36] pb-6 mb-8">
        <p className="text-[11px] font-sans uppercase tracking-[0.12em] text-[#fa3636] font-semibold mb-2">
          Primary Source Documentary Repository · 2021–2026
        </p>
        <h1 className="text-[30px] sm:text-[38px] lg:text-[46px] font-display text-[#222a36] font-normal tracking-[-0.015em] leading-[1.08] mb-3">
          Court Documents &amp; Official Filings Index
        </h1>
        <p className="text-sm sm:text-base font-serif italic text-[#222a36]/70 max-w-3xl leading-relaxed">
          Complete register of {COURT_FILINGS.length} filed motions, probable-cause statements, competency evaluations, judicial orders, and case reports indexed across all nine King County Municipal, Superior, and Federal court proceedings.
        </p>
      </div>

      {/* Aggregate Telemetry Strip */}
      <div className="bg-[#f6f6f4] border border-[#222a36] mb-8 grid grid-cols-2 sm:grid-cols-4 text-center font-serif">
        <div className="p-4 border-b sm:border-b-0 border-r border-[#222a36]/25">
          <div className="text-2xl sm:text-[28px] font-display font-normal text-[#222a36] tabular-nums">
            {COURT_FILINGS.length}
          </div>
          <div className="text-[10.5px] font-sans text-[#222a36]/70 uppercase tracking-[0.09em]">
            Total Filed PDFs
          </div>
        </div>
        <div className="p-4 border-b sm:border-b-0 sm:border-r border-[#222a36]/25">
          <div className="text-2xl sm:text-[28px] font-display font-normal text-[#fa3636] tabular-nums">
            {FILING_DOCKETS.length}
          </div>
          <div className="text-[10.5px] font-sans text-[#222a36]/70 uppercase tracking-[0.09em]">
            Case Dockets
          </div>
        </div>
        <div className="p-4 border-r border-[#222a36]/25">
          <div className="text-2xl sm:text-[28px] font-display font-normal text-[#222a36] tabular-nums">
            2021–2026
          </div>
          <div className="text-[10.5px] font-sans text-[#222a36]/70 uppercase tracking-[0.09em]">
            Filing Span
          </div>
        </div>
        <div className="p-4">
          <div className="text-2xl sm:text-[28px] font-display font-normal text-[#222a36] tabular-nums">
            {filteredFilings.length}
          </div>
          <div className="text-[10.5px] font-sans text-[#222a36]/70 uppercase tracking-[0.09em]">
            Visible Records
          </div>
        </div>
      </div>

      {/* Search & Docket Filter Ribbon */}
      <div className="no-print bg-[#f6f6f4] border border-[#222a36]/25 border-t-[2px] border-t-[#222a36] p-4 sm:p-5 mb-8 space-y-4">
        {/* Search Input */}
        <div className="flex items-center gap-3 border border-[#222a36]/25 bg-[#f6f6f4] px-3 py-2 focus-within:border-[#222a36]">
          <Search className="w-4 h-4 text-[#fa3636] shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter filings by document title, docket number, order type, or date..."
            className="w-full bg-transparent text-sm text-[#222a36] placeholder-[#222a36]/45 font-serif focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-[#222a36]/70 hover:text-[#222a36] cursor-pointer"
              aria-label="Clear filing filter"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Docket Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectDocket('all')}
            className={`px-3 py-1.5 text-[11px] font-sans uppercase tracking-[0.07em] border transition-colors cursor-pointer ${
              selectedDocket === 'all'
                ? 'bg-[#222a36] border-[#222a36] text-[#f6f6f4] font-medium'
                : 'bg-[#f6f6f4] border-[#222a36]/25 text-[#222a36]/75 hover:border-[#222a36] hover:text-[#222a36]'
            }`}
          >
            All Dockets ({COURT_FILINGS.length})
          </button>

          {FILING_DOCKETS.map((d) => {
            const isActive = selectedDocket === d.caseKey;
            return (
              <button
                key={d.caseKey}
                type="button"
                onClick={() => onSelectDocket(d.caseKey)}
                className={`px-2.5 py-1.5 text-xs font-mono tracking-[0.02em] border transition-colors cursor-pointer tabular-nums ${
                  isActive
                    ? 'bg-[#222a36] border-[#222a36] text-[#f6f6f4] font-semibold'
                    : 'bg-[#f6f6f4] border-[#222a36]/25 text-[#222a36]/75 hover:border-[#222a36] hover:text-[#222a36]'
                }`}
                title={`${d.docketLabel} — ${d.title}`}
              >
                {d.caseKey} ({d.count})
              </button>
            );
          })}
        </div>

        {/* Single-Docket Analysis Cross-Link Strip */}
        {activeDocketMeta && hasMatchingAnalysis(activeDocketMeta.caseKey) && (
          <div className="pt-3 border-t border-[#222a36]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="font-sans uppercase text-[10.5px] tracking-[0.08em] text-[#fa3636] font-semibold mr-2">
                Selected Docket:
              </span>
              <span className="font-serif font-medium text-[#222a36]">
                {activeDocketMeta.docketLabel} — {activeDocketMeta.title}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onOpenCaseAnalysis(activeDocketMeta.caseKey)}
              className="w-full sm:w-auto justify-center px-3.5 py-1.5 bg-[#222a36] hover:bg-[#fa3636] text-[#f6f6f4] font-sans text-[11px] uppercase tracking-[0.07em] font-medium flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
            >
              <span>Read Full Case Analysis</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Grouped Docket Tables */}
      {groupedByDocket.length === 0 ? (
        <div className="border border-[#222a36]/25 bg-[#f6f6f4] p-12 text-center font-serif text-[#222a36]/70">
          <p className="text-base italic mb-2">
            No court documents matched your filter criteria.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onSelectDocket('all');
            }}
            className="text-xs font-sans uppercase tracking-[0.08em] text-[#fa3636] underline cursor-pointer"
          >
            Reset Docket &amp; Search Filters
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedByDocket.map((group) => (
            <section
              key={group.caseKey}
              className="border border-[#222a36] bg-[#f6f6f4]"
            >
              {/* Docket Folder Header */}
              <div className="bg-[#f6f6f4] border-b border-[#222a36] px-4 sm:px-5 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-sans uppercase tracking-[0.08em] text-[#fa3636] font-semibold">
                    <span className="font-mono">{group.docketLabel}</span>
                    <span className="text-[#222a36]/40">·</span>
                    <span className="text-[#222a36]/70">{group.court}</span>
                    <span className="text-[#222a36]/40">·</span>
                    <span className="font-mono text-[#222a36] tabular-nums">
                      {group.docs.length} Documents
                    </span>
                  </div>
                  <h2 className="text-[21px] sm:text-[24px] font-display font-medium text-[#222a36] mt-0.5 leading-[1.18]">
                    {group.title}
                  </h2>
                </div>

                {hasMatchingAnalysis(group.caseKey) && (
                  <button
                    type="button"
                    onClick={() => onOpenCaseAnalysis(group.caseKey)}
                    className="no-print w-full sm:w-auto justify-center px-3.5 py-1.5 border border-[#222a36] bg-[#f6f6f4] hover:bg-[#222a36] hover:text-[#f6f6f4] text-[#222a36] font-sans text-[11px] uppercase tracking-[0.07em] font-medium flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
                  >
                    <span>Case Analysis</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Archival Table */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs sm:text-sm font-serif">
                  <thead>
                    <tr className="border-b border-[#222a36]/25 bg-[#f6f6f4] text-[10.5px] font-sans uppercase tracking-[0.09em] text-[#222a36]/70">
                      <th className="py-2.5 px-3 sm:px-4 w-10 text-center">#</th>
                      <th className="py-2.5 px-3 sm:px-4">Document Name</th>
                      <th className="py-2.5 px-4 whitespace-nowrap hidden md:table-cell">
                        Format
                      </th>
                      <th className="py-2.5 px-4 whitespace-nowrap hidden sm:table-cell">
                        Archive Date
                      </th>
                      <th className="py-2.5 px-3 sm:px-4 text-right whitespace-nowrap">
                        Source Record
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#222a36]/20">
                    {group.docs.map((doc, idx) => (
                      <tr
                        key={doc.id}
                        className="hover:bg-[#9cc4ff]/20 transition-colors"
                      >
                        <td className="py-3 px-3 sm:px-4 text-center font-mono text-[11px] text-[#222a36]/65 tabular-nums">
                          {idx + 1}
                        </td>
                        <td className="py-3 px-3 sm:px-4 min-w-[160px]">
                          <a
                            href={doc.directUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-start gap-2 text-[#222a36] hover:text-[#fa3636] font-medium group"
                          >
                            <FileText className="w-4 h-4 text-[#fa3636] shrink-0 mt-0.5" />
                            <span className="group-hover:underline break-words">
                              {doc.documentName}
                            </span>
                          </a>
                        </td>
                        <td className="py-3 px-4 font-mono text-[11px] text-[#222a36]/65 hidden md:table-cell">
                          PDF
                        </td>
                        <td className="py-3 px-4 font-mono text-[11px] text-[#222a36]/65 tabular-nums whitespace-nowrap hidden sm:table-cell">
                          {doc.lastModified}
                        </td>
                        <td className="py-3 px-3 sm:px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleCopyUrl(doc)}
                              className="p-1.5 border border-[#222a36]/25 hover:border-[#222a36] bg-[#f6f6f4] text-[#222a36]/70 hover:text-[#222a36] cursor-pointer"
                              title="Copy Google Drive PDF URL"
                            >
                              {copiedId === doc.id ? (
                                <Check className="w-3.5 h-3.5 text-[#222a36]" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <a
                              href={doc.directUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#222a36] bg-[#f6f6f4] hover:bg-[#222a36] hover:text-[#f6f6f4] font-sans text-[10.5px] uppercase tracking-[0.07em] font-medium transition-colors"
                            >
                              <span>Open PDF</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
