import React, { useState } from 'react';
import { CONCORDANCE_TERMS, PRECEDENT_AUTHORITIES } from '../data/thesisContent';
import { BookMarked, Scale, ShieldCheck, Copy, Check } from 'lucide-react';

interface ConcordancePrecedentsProps {
  onSelectTermQuery: (term: string) => void;
}

export const ConcordancePrecedents: React.FC<ConcordancePrecedentsProps> = ({ onSelectTermQuery }) => {
  const [activeTab, setActiveTab] = useState<'concordance' | 'precedents' | 'reforms'>('concordance');
  const [copiedCite, setCopiedCite] = useState<string | null>(null);

  const handleCopyCitation = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCite(id);
    setTimeout(() => setCopiedCite(null), 2500);
  };

  const statutoryReforms = [
    {
      num: 1,
      title: 'Prohibition of Pre-Signed Competency Restoration Orders',
      statute: 'Statutory Amendment to RCW Chapter 10.77',
      description:
        'Explicitly ban pre-signed, ex parte, or in absentia competency restoration orders. Mandate physical defense counsel presence and an on-the-record judicial hearing for all RCW 10.77 commitments.',
      addressedFailure:
        'Case No. 21-1-04347-2 (45-day order issued without prior evaluation or defense counsel) & Case No. 22-1-04242-3 (order signed a day before scheduled hearing).',
    },
    {
      num: 2,
      title: 'Mandatory Human-in-the-Loop Database Verification',
      statute: 'Washington State Law Enforcement Information Integrity Act',
      description:
        'Require law enforcement officers to perform real-time, manual human verification of protection order expiration dates and active terms prior to executing tactical custodial arrests based on automated electronic flags.',
      addressedFailure:
        'Case No. 660121 (Multi-vehicle tactical arrest triggered by CAD database sync error displaying an expired protective order as active).',
    },
    {
      num: 3,
      title: 'Mandatory CrR 8.3(b) Dismissal for Discovery Withholding',
      statute: 'Washington Superior Court Criminal Rule (CrR) 8.3(b) Amendment',
      description:
        'Mandatory statutory dismissal with prejudice of all criminal charges if prosecutorial agencies fail to produce foundational corpus delicti evidence (e.g., voicemail audio recordings, device forensic logs) within 30 days prior to tolling speedy trial for competency evaluations.',
      addressedFailure:
        'Case No. 22-1-04242-3 SEA (10 months continuous pretrial detention and 4-year legal limbo without the state ever producing the alleged voicemail audio in discovery).',
    },
    {
      num: 4,
      title: 'Independent Oversight & Anti-Retaliation Protections for PDAs',
      statute: 'Public Development Authority Charter Reform',
      description:
        'Statutory restriction prohibiting state-adjacent corporate shells and Public Development Authorities (PDAs) from refusing verified third-party emergency rental relief funds (e.g., Telecare Corp.) or executing summary evictions against tenants participating in public news commentary.',
      addressedFailure:
        'Case No. 25-2-17456-5 (SCIDpda Bush Hotel eviction served 8 days after tenant appeared in on-camera KIRO News interview regarding neighborhood safety).',
    },
    {
      num: 5,
      title: 'Prohibition of Economic Incentivization of Detention',
      statute: 'Corrections Labor & Public Budget Transparency Act',
      description:
        'Statutorily prohibit detention volume, booking churn, and bed-occupancy data from being harvested as operational metrics in police-union collective bargaining (CBA) negotiations, SPOG recruitment bonuses ($7,500–$15,000), and mandatory overtime provisions.',
      addressedFailure:
        'Case No. 664676 & Case No. 22-1-04242-3 (Temporal synchronization between detention windows and King County Council recruitment bonus ratifications).',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 font-serif text-[#141414]">
      {/* Title */}
      <div className="border-b border-[#141414] pb-6 mb-8">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C84B31] font-semibold mb-2">
          Critical Apparatus · Vol. XXIV Reference Section
        </p>
        <h1 className="text-2xl sm:text-4xl font-display text-[#1F4E5F] font-medium tracking-tight mb-3">
          Concordance, Legal Precedents &amp; Reform Directives
        </h1>
        <p className="text-sm italic text-[#6E6A61] max-w-3xl leading-relaxed">
          The scholarly collation apparatus of the Demopocrisy thesis, documenting key epistemological terms, federal Supreme Court constitutional baselines, and five statutory reform directives designed to dismantle administrative substitution.
        </p>
      </div>

      {/* Tabs */}
      <div className="no-print flex flex-wrap items-center gap-2 mb-8 border-b border-[#E2DDD2] pb-4 text-xs">
        <button
          onClick={() => setActiveTab('concordance')}
          className={`flex items-center gap-2 px-4 py-2 border font-mono text-[11px] uppercase tracking-[0.04em] transition-colors cursor-pointer ${
            activeTab === 'concordance'
              ? 'bg-[#141414] border-[#141414] text-[#FAF8F3] font-semibold'
              : 'bg-[#FAF8F3] border-[#141414] text-[#141414] hover:bg-[#EBE6DC]'
          }`}
        >
          <BookMarked className="w-3.5 h-3.5" />
          <span>Concordance Glossary ({CONCORDANCE_TERMS.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('precedents')}
          className={`flex items-center gap-2 px-4 py-2 border font-mono text-[11px] uppercase tracking-[0.04em] transition-colors cursor-pointer ${
            activeTab === 'precedents'
              ? 'bg-[#141414] border-[#141414] text-[#FAF8F3] font-semibold'
              : 'bg-[#FAF8F3] border-[#141414] text-[#141414] hover:bg-[#EBE6DC]'
          }`}
        >
          <Scale className="w-3.5 h-3.5" />
          <span>Governing Precedent Citator ({PRECEDENT_AUTHORITIES.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('reforms')}
          className={`flex items-center gap-2 px-4 py-2 border font-mono text-[11px] uppercase tracking-[0.04em] transition-colors cursor-pointer ${
            activeTab === 'reforms'
              ? 'bg-[#141414] border-[#141414] text-[#FAF8F3] font-semibold'
              : 'bg-[#FAF8F3] border-[#141414] text-[#141414] hover:bg-[#EBE6DC]'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>5 Statutory Policy Directives</span>
        </button>
      </div>

      {/* TAB 1: CONCORDANCE GLOSSARY */}
      {activeTab === 'concordance' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CONCORDANCE_TERMS.map((item) => (
            <div
              key={item.term}
              className="p-5 border border-[#141414] bg-[#FAF8F3] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#6E6A61] mb-1.5">
                  <span className="font-mono text-[10.5px] uppercase tracking-wider font-semibold text-[#785008]">
                    {item.category}
                  </span>
                  <span className="font-mono text-[10.5px] bg-[#E7EFF2] px-2 py-0.5 border border-[#1F4E5F]/25 text-[#1F4E5F] font-medium tabular-nums">
                    {item.count} occurrences
                  </span>
                </div>

                <h3 className="text-xl font-display font-semibold text-[#1F4E5F] mb-2">
                  {item.term}
                </h3>

                <p className="text-xs sm:text-sm text-[#141414] leading-relaxed text-justify mb-4">
                  {item.definition}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2DDD2] flex items-center justify-between text-xs">
                <button
                  onClick={() => onSelectTermQuery(item.term)}
                  className="text-[#C84B31] hover:text-[#141414] underline font-medium cursor-pointer"
                >
                  Locate all passages in text →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: PRECEDENTS CITATOR */}
      {activeTab === 'precedents' && (
        <div className="space-y-4">
          {PRECEDENT_AUTHORITIES.map((pr) => (
            <div
              key={pr.caseName}
              className="p-5 border border-[#141414] bg-[#FAF8F3] space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2DDD2] pb-2">
                <div>
                  <h3 className="text-lg font-display font-bold text-[#1F4E5F]">
                    {pr.caseName}
                  </h3>
                  <span className="text-xs font-mono text-[#785008] font-medium">{pr.citation}</span>
                </div>

                <span className="px-2.5 py-1 text-[11px] font-mono bg-[#FBEAE6] border border-[#C84B31]/30 text-[#C84B31] font-semibold self-start sm:self-center">
                  {pr.axis}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#141414] leading-relaxed text-justify">
                <strong className="text-[#1F4E5F]">Controlling Constitutional Doctrine:</strong> {pr.rule}
              </p>

              <div className="pt-2 flex items-center justify-between text-xs text-[#6E6A61]">
                <span>
                  King County conflict: <em>Bypassed through clinical substitution or administrative backlog</em>
                </span>
                <button
                  onClick={() => handleCopyCitation(pr.caseName, `${pr.caseName}, ${pr.citation}`)}
                  className="flex items-center gap-1 font-mono text-[11px] text-[#141414] hover:text-[#C84B31] cursor-pointer font-medium"
                >
                  {copiedCite === pr.caseName ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2B6E52]" />
                      <span className="text-[#2B6E52]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#785008]" />
                      <span>Copy Citation</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: STATUTORY REFORMS */}
      {activeTab === 'reforms' && (
        <div className="space-y-6">
          <div className="bg-[#FAF8F3] border border-[#141414] border-t-2 border-t-[#2B6E52] p-5">
            <h2 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#2B6E52] mb-1">
              Legislative &amp; Policy Reform Directives
            </h2>
            <p className="text-xs sm:text-sm text-[#6E6A61] leading-relaxed">
              These five concrete legislative proposals are directly derived from the failure modes mapped across the King County case network. They establish statutory boundaries to eliminate administrative shortcuts and ensure constitutional compliance.
            </p>
          </div>

          <div className="space-y-4">
            {statutoryReforms.map((ref) => (
              <div
                key={ref.num}
                className="p-6 border border-[#141414] bg-[#FAF8F3] space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DDD2] pb-2">
                  <span className="text-xs font-mono font-bold text-[#C84B31]">
                    DIRECTIVE {ref.num} OF 5
                  </span>
                  <span className="text-xs font-serif italic text-[#6E6A61]">
                    {ref.statute}
                  </span>
                </div>

                <h3 className="text-xl font-display font-semibold text-[#1F4E5F]">
                  {ref.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#141414] leading-relaxed text-justify">
                  {ref.description}
                </p>

                <div className="p-3 bg-[#F5F2EB] border border-[#E2DDD2] text-xs text-[#141414]">
                  <strong className="text-[#1F4E5F]">Targeted Case Breakdown:</strong> {ref.addressedFailure}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
