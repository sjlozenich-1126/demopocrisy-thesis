import React, { useState, useEffect } from 'react';
import { CASE_STUDIES, CaseStudy } from '../data/thesisContent';
import { Scale, ChevronDown, ChevronUp, Copy, Check, ShieldCheck, AlertTriangle, ArrowRight } from 'lucide-react';

interface CaseVaultProps {
  selectedCaseId?: string | null;
  onOpenCaseAnalysis?: (caseNumber: string) => void;
  onOpenFilingsForDocket?: (caseNumber: string) => void;
}

export const CaseVault: React.FC<CaseVaultProps> = ({
  selectedCaseId,
  onOpenCaseAnalysis,
  onOpenFilingsForDocket,
}) => {
  const [selectedForum, setSelectedForum] = useState<string>('all');
  const [selectedLayer, setSelectedLayer] = useState<string>('all');
  const [expandedCaseId, setExpandedCaseId] = useState<string | null>(selectedCaseId || CASE_STUDIES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (selectedCaseId) {
      setExpandedCaseId(selectedCaseId);
    }
  }, [selectedCaseId]);

  const filteredCases = CASE_STUDIES.filter((cs) => {
    if (selectedForum !== 'all' && !cs.court.toLowerCase().includes(selectedForum.toLowerCase())) {
      return false;
    }
    if (selectedLayer !== 'all' && !cs.layer.toLowerCase().includes(selectedLayer.toLowerCase())) {
      return false;
    }
    return true;
  });

  const handleCopyCitation = (cs: CaseStudy) => {
    const text = `${cs.title}, ${cs.caseNumber} (${cs.court} ${cs.year}) (audited in Demopocrisy Monograph, Discrepancy Score D=${cs.discrepancyScore}/100).`;
    navigator.clipboard.writeText(text);
    setCopiedId(cs.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 text-[#141414]">
      {/* Title & Header */}
      <div className="border-b border-[#141414] pb-6 mb-8">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C84B31] font-semibold mb-2">
          Empirical Substrate · King County Judicial Proceedings (2021–2026)
        </p>
        <h1 className="text-2xl sm:text-4xl font-display text-[#1F4E5F] font-medium tracking-tight mb-3">
          The Eight-Docket Forensic Case Vault
        </h1>
        <p className="text-sm font-serif italic text-[#6E6A61] max-w-3xl leading-relaxed">
          An empirical analysis of eight interconnected legal, psychiatric, and civil housing proceedings involving litigant Shane Lozenich, mapping how administrative compression, computerized police databases, and RCW 10.77 competency loops functioned as operational substitutes for adversarial trials and mandatory discovery production.
        </p>
      </div>

      {/* Aggregate Metrics Bar */}
      <div className="bg-[#FAF8F3] border border-[#141414] mb-8 grid grid-cols-2 sm:grid-cols-4 text-center font-serif">
        <div className="p-4 border-b sm:border-b-0 border-r border-[#E2DDD2]">
          <div className="text-2xl font-display font-semibold text-[#C84B31] tabular-nums">89.75</div>
          <div className="text-[10.5px] font-mono text-[#6E6A61] uppercase tracking-wider">Mean Discrepancy (D̄)</div>
        </div>
        <div className="p-4 border-b sm:border-b-0 sm:border-r border-[#E2DDD2]">
          <div className="text-2xl font-display font-semibold text-[#1F4E5F] tabular-nums">0 / 8</div>
          <div className="text-[10.5px] font-mono text-[#6E6A61] uppercase tracking-wider">Jury Trials Held</div>
        </div>
        <div className="p-4 border-r border-[#E2DDD2]">
          <div className="text-2xl font-display font-semibold text-[#785008] tabular-nums">4 of 8</div>
          <div className="text-[10.5px] font-mono text-[#6E6A61] uppercase tracking-wider">No-Complaint Dismissals</div>
        </div>
        <div className="p-4">
          <div className="text-2xl font-display font-semibold text-[#141414] tabular-nums">365+</div>
          <div className="text-[10.5px] font-mono text-[#6E6A61] uppercase tracking-wider">Pretrial Detention Days</div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#E2DDD2] text-xs font-serif">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10.5px] uppercase text-[#6E6A61] font-semibold">Forum:</span>
          <button
            onClick={() => setSelectedForum('all')}
            className={`px-3 py-1.5 border font-mono text-[11px] uppercase tracking-[0.04em] transition-colors cursor-pointer ${
              selectedForum === 'all'
                ? 'bg-[#141414] border-[#141414] text-[#FAF8F3] font-semibold'
                : 'bg-[#FAF8F3] border-[#141414] text-[#141414] hover:bg-[#EBE6DC]'
            }`}
          >
            All Courts
          </button>
          <button
            onClick={() => setSelectedForum('municipal')}
            className={`px-3 py-1.5 border font-mono text-[11px] uppercase tracking-[0.04em] transition-colors cursor-pointer ${
              selectedForum === 'municipal'
                ? 'bg-[#141414] border-[#141414] text-[#FAF8F3] font-semibold'
                : 'bg-[#FAF8F3] border-[#141414] text-[#141414] hover:bg-[#EBE6DC]'
            }`}
          >
            Seattle Municipal (4)
          </button>
          <button
            onClick={() => setSelectedForum('superior')}
            className={`px-3 py-1.5 border font-mono text-[11px] uppercase tracking-[0.04em] transition-colors cursor-pointer ${
              selectedForum === 'superior'
                ? 'bg-[#141414] border-[#141414] text-[#FAF8F3] font-semibold'
                : 'bg-[#FAF8F3] border-[#141414] text-[#141414] hover:bg-[#EBE6DC]'
            }`}
          >
            King County Superior (4)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[10.5px] uppercase text-[#6E6A61] font-semibold">Layer:</span>
          <select
            value={selectedLayer}
            onChange={(e) => setSelectedLayer(e.target.value)}
            className="bg-[#FAF8F3] border border-[#141414] px-2.5 py-1.5 text-xs text-[#141414] font-serif focus:outline-none"
          >
            <option value="all">All Layers</option>
            <option value="Institutional">Institutional Incentive</option>
            <option value="Epistemic">Epistemic / Cognitive</option>
            <option value="Psychological">Psychological &amp; Cultural Force</option>
            <option value="Forward Trajectory">Forward Trajectory</option>
          </select>
        </div>
      </div>

      {/* Case Studies List */}
      <div className="space-y-4">
        {filteredCases.map((cs) => {
          const isExpanded = expandedCaseId === cs.id;

          return (
            <div
              key={cs.id}
              className={`border transition-all ${
                isExpanded
                  ? 'border-[#141414] bg-[#FAF8F3]'
                  : 'border-[#E2DDD2] bg-[#FAF8F3] hover:border-[#141414]'
              }`}
            >
              {/* Case Summary Strip (Always Visible) */}
              <div
                onClick={() => setExpandedCaseId(isExpanded ? null : cs.id)}
                className="p-5 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-serif text-[#6E6A61]">
                    <span className="font-mono font-semibold text-[#C84B31]">{cs.caseNumber}</span>
                    <span>·</span>
                    <span>{cs.court}</span>
                    <span>·</span>
                    <span>{cs.year}</span>
                    <span>·</span>
                    <span className="italic text-[#785008]">{cs.sourceClassification}</span>
                  </div>

                  <h3 className="text-lg font-display font-semibold text-[#1F4E5F]">
                    {cs.title}
                  </h3>

                  <p className="text-xs font-serif text-[#6E6A61] line-clamp-1">
                    <strong className="text-[#141414]">Primary Mechanism:</strong> {cs.primaryMechanism}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <div className="text-lg font-mono font-bold text-[#C84B31] tabular-nums">
                      D = {cs.discrepancyScore}
                      <span className="text-xs text-[#6E6A61]">/100</span>
                    </div>
                    <div className="text-[10px] uppercase font-mono text-[#785008] font-medium">
                      {cs.layer} Layer
                    </div>
                  </div>

                  <button
                    className="no-print p-1.5 text-[#141414] hover:text-[#C84B31] transition-colors focus:outline-none"
                    aria-label={isExpanded ? 'Collapse case' : 'Expand case'}
                  >
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Detailed Dossier Expansion */}
              {isExpanded && (
                <div className="border-t border-[#141414] p-6 sm:p-8 space-y-6 text-xs sm:text-sm font-serif text-[#141414]">
                  {/* Procedural Metadata Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-[#F5F2EB] border border-[#E2DDD2]">
                    <div>
                      <span className="block text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#1F4E5F]">
                        Dates / Duration
                      </span>
                      <span className="text-xs font-mono">{cs.dates}</span>
                    </div>

                    <div>
                      <span className="block text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#1F4E5F]">
                        Presiding Judge(s)
                      </span>
                      <span>{cs.judge}</span>
                    </div>

                    <div>
                      <span className="block text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#1F4E5F]">
                        Final Disposition
                      </span>
                      <span className="font-medium text-[#141414]">{cs.disposition}</span>
                    </div>
                  </div>

                  {/* Narrative Summary */}
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#1F4E5F] mb-1">
                      Case Narrative &amp; Procedural Breakdown
                    </h4>
                    <p className="leading-relaxed text-[#141414] mb-3 text-justify">
                      {cs.summary}
                    </p>
                    <div className="p-3 bg-[#F5F2EB] border border-[#E2DDD2] text-xs font-mono text-[#141414]">
                      <span className="font-semibold uppercase text-[#C84B31] mr-2">Operational Pipeline:</span>
                      {cs.proceduralCollapse}
                    </div>
                  </div>

                  {/* Constitutional Violations & Governing Precedents */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div className="space-y-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#C84B31] flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-[#C84B31]" />
                        <span>Constitutional &amp; Statutory Breaches</span>
                      </h4>
                      <ul className="space-y-1.5 list-disc list-inside text-xs text-[#141414]">
                        {cs.constitutionalViolations.map((v, vIdx) => (
                          <li key={vIdx}>{v}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#1F4E5F] flex items-center gap-1.5">
                        <Scale className="w-3.5 h-3.5 text-[#1F4E5F]" />
                        <span>Governing Federal &amp; State Precedents</span>
                      </h4>
                      <ul className="space-y-1.5 list-disc list-inside text-xs text-[#141414]">
                        {cs.governingPrecedents.map((gp, gIdx) => (
                          <li key={gIdx} className="font-mono text-[11px] text-[#2B6E52]">{gp}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Proposed Reform Directives */}
                  <div className="pt-3 border-t border-[#E2DDD2]">
                    <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#2B6E52] mb-2 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2B6E52]" />
                      <span>Prescribed Statutory Reforms</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {cs.proposedReforms.map((ref, rIdx) => (
                        <span
                          key={rIdx}
                          className="px-2.5 py-1 text-xs bg-[#E6F2EC] border border-[#2B6E52]/30 text-[#2B6E52] font-serif"
                        >
                          § {ref}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Bar inside Expanded Case */}
                  <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2DDD2]">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => handleCopyCitation(cs)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-[0.04em] text-[#141414] bg-[#F5F2EB] hover:bg-[#EBE6DC] border border-[#141414] transition-colors cursor-pointer"
                      >
                        {copiedId === cs.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#2B6E52]" />
                            <span className="text-[#2B6E52] font-medium">Citation Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#785008]" />
                            <span>Copy Formal Citation</span>
                          </>
                        )}
                      </button>

                      {onOpenCaseAnalysis && (
                        <button
                          onClick={() => onOpenCaseAnalysis(cs.caseNumber)}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-[0.04em] text-[#FAF8F3] bg-[#1F4E5F] hover:bg-[#141414] transition-colors cursor-pointer"
                        >
                          <span>Full Case Analysis</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {onOpenFilingsForDocket && (
                        <button
                          onClick={() => onOpenFilingsForDocket(cs.caseNumber)}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-[0.04em] text-[#141414] bg-[#FAF8F3] hover:bg-[#EBE6DC] border border-[#141414] transition-colors cursor-pointer"
                        >
                          <span>Court Filings</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C84B31]" />
                        </button>
                      )}
                    </div>

                    <span className="text-[11px] font-mono text-[#6E6A61]">
                      DOCKET ARCHIVE ID: {cs.caseNumber}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
