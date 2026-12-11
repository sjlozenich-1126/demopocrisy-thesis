import React from 'react';
import { ArrowRight } from 'lucide-react';
import { RESEARCH_METADATA } from '../data/thesisContent';

interface EditorialTitlePageProps {
  onStartReading: () => void;
  onExploreCases: () => void;
  onExploreAnalyses: () => void;
  onExploreFilings: () => void;
  onOpenPolicyOfTruth: () => void;
}

export const EditorialTitlePage: React.FC<EditorialTitlePageProps> = ({
  onStartReading,
  onExploreCases,
  onExploreAnalyses,
  onExploreFilings,
  onOpenPolicyOfTruth,
}) => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      {/* Hogarth Press / Freud Standard Edition Volume Title Block */}
      <div className="border border-[#141414] bg-[#FAF8F3] p-8 sm:p-14 relative overflow-hidden">
        {/* Subtle inner architectural hairline rule */}
        <div className="absolute inset-2.5 border border-[#E2DDD2] pointer-events-none" />

        {/* Edition header */}
        <div className="text-center border-b border-[#141414] pb-8 mb-10 relative">
          <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#785008] font-semibold mb-2">
            The Standard Edition of the Complete Forensic and Psychological Works
          </p>
          <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#1F4E5F] font-semibold">
            {RESEARCH_METADATA.volume}
          </p>
          <div className="w-16 h-px bg-[#C84B31] mx-auto my-4" />
          <h1 className="text-3xl sm:text-5xl font-display text-[#141414] tracking-tight font-medium my-3">
            DEMOPOCRISY
          </h1>
          <p className="text-sm sm:text-base font-serif italic text-[#785008] max-w-2xl mx-auto leading-relaxed">
            Systemic Mapping and Procedural Analysis of Due Process Failures in King County Judicial Proceedings (2021–2026)
          </p>
          <p className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#6E6A61] mt-3">
            An Empirical, Mathematical, and Comparative Analysis of Administrative Compression, Competency Restoration Loops, and Federal Constitutional Conflicts
          </p>
        </div>

        {/* Editor's Introduction / Strachey Preface Style */}
        <div className="mb-10 text-justify text-[#141414] leading-relaxed font-serif text-[15px] sm:text-base relative">
          <div className="border-y border-[#E2DDD2] px-4 mb-6 italic text-[#141414] bg-[#F5F2EB] py-3.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] not-italic font-semibold text-[#1F4E5F] mr-1.5">
              Note on the Present Edition:
            </span>
            The core shift enacted within these pages is from documentation of <em>what occurred</em> to an inquiry into <em>why the system moved the way it did</em>. While forensic dockets record recursive RCW 10.77 orders, CAD database primacy, and administrative compression, they represent only the operational mechanics. What is investigated here is the deeper institutional operating system—its incentives, risk calculus, and collective psychological defense.
          </div>

          <p className="drop-cap mb-4">
            It has long been accepted in critical jurisprudence that legal archives do not merely record events; they establish which formats of experience become legible as evidence, and conversely, which human voices are rendered structurally invisible. Between 2021 and 2026, across eight interconnected criminal, psychiatric, and civil proceedings in King County, Washington, an extraordinary departure from adversarial constitutional norms was enacted under the cloak of administrative efficiency.
          </p>

          <p className="mb-4">
            Through the deployment of the <em>Competency Bypass</em>, <em>Epistemic Inversion</em>, and what we have termed the <em>Bureaucratic Unconscious</em>, the legal-medical apparatus systematically substituted clinical containment for evidentiary discovery. Rather than testing allegations under the rigors of trial, courts repeatedly accepted computerized dispatch flags as unchallengeable premises, while exculpatory text communications, biological laboratory panels, and digital server logs were classified as psychiatric symptoms.
          </p>
        </div>

        {/* Executive Summary Metrics Card */}
        <div className="bg-[#FAF8F3] border border-[#141414] p-6 mb-10 relative">
          <h2 className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#1F4E5F] font-semibold mb-4 flex flex-wrap items-center justify-between gap-2">
            <span>Research Metadata &amp; Dataset Specifications</span>
            <span className="text-[11px] font-mono text-[#C84B31]">2020–2026 EMPIRICAL AUDIT</span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#E2DDD2] bg-[#F5F2EB] text-center">
            <div className="p-3.5 border-b sm:border-b-0 border-r border-[#E2DDD2]">
              <span className="block text-2xl sm:text-3xl font-display text-[#C84B31] font-semibold tabular-nums">
                89.75
              </span>
              <span className="text-[10px] text-[#6E6A61] font-mono uppercase tracking-wide">
                Mean Discrepancy (D̄)
              </span>
            </div>

            <div className="p-3.5 border-b sm:border-b-0 sm:border-r border-[#E2DDD2]">
              <span className="block text-2xl sm:text-3xl font-display text-[#1F4E5F] font-semibold tabular-nums">
                8 / 0
              </span>
              <span className="text-[10px] text-[#6E6A61] font-mono uppercase tracking-wide">
                Cases / Jury Trials
              </span>
            </div>

            <div className="p-3.5 border-r border-[#E2DDD2]">
              <span className="block text-2xl sm:text-3xl font-display text-[#141414] font-semibold tabular-nums">
                365+
              </span>
              <span className="text-[10px] text-[#6E6A61] font-mono uppercase tracking-wide">
                Pretrial Detention Days
              </span>
            </div>

            <div className="p-3.5">
              <span className="block text-2xl sm:text-3xl font-display text-[#2B6E52] font-semibold tabular-nums">
                57 / 80
              </span>
              <span className="text-[10px] text-[#6E6A61] font-mono uppercase tracking-wide">
                Network Nodes / Edges
              </span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E2DDD2] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6A61] font-serif">
            <span>
              <strong className="text-[#141414]">Governing Jurisprudence:</strong> 4th, 5th, 6th, and 14th Amendments; Article I WSC
            </span>
            <span className="font-mono text-[#785008] font-semibold">SPD Centrality: 0.0040</span>
          </div>
        </div>

        {/* The 4 Epistemic Layers of Why */}
        <div className="mb-10 relative">
          <h2 className="text-xl font-display text-[#1F4E5F] font-semibold mb-4 border-b border-[#E2DDD2] pb-2">
            The Four Layers of “Why” Interrogated in This Thesis
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 border border-[#E2DDD2] border-t-2 border-t-[#1F4E5F] bg-[#F5F2EB]/60">
              <h3 className="text-sm font-serif font-bold text-[#1F4E5F] mb-1">
                1. Institutional Incentive Layer
              </h3>
              <p className="text-xs text-[#6E6A61] font-serif leading-relaxed">
                Why did the system repeatedly choose competency restoration and database-driven holds over trial or dismissal? Examining liability, speedy trial compliance, and jail population quotas.
              </p>
            </div>

            <div className="p-4 border border-[#E2DDD2] border-t-2 border-t-[#785008] bg-[#F5F2EB]/60">
              <h3 className="text-sm font-serif font-bold text-[#785008] mb-1">
                2. Epistemic / Cognitive Layer
              </h3>
              <p className="text-xs text-[#6E6A61] font-serif leading-relaxed">
                Why did electronic records and clinical labels become higher-order truth than physical evidence? How administrative memory hardens into unassailable strata.
              </p>
            </div>

            <div className="p-4 border border-[#E2DDD2] border-t-2 border-t-[#C84B31] bg-[#F5F2EB]/60">
              <h3 className="text-sm font-serif font-bold text-[#C84B31] mb-1">
                3. Psychological &amp; Cultural Force
              </h3>
              <p className="text-xs text-[#6E6A61] font-serif leading-relaxed">
                The Bureaucratic Unconscious: modeling the state as a collective psychic persona utilizing projective identification, narcissistic panic, and the coercive caregiver defense.
              </p>
            </div>

            <div className="p-4 border border-[#E2DDD2] border-t-2 border-t-[#2B6E52] bg-[#F5F2EB]/60">
              <h3 className="text-sm font-serif font-bold text-[#2B6E52] mb-1">
                4. Forward Trajectory &amp; Reclamation
              </h3>
              <p className="text-xs text-[#6E6A61] font-serif leading-relaxed">
                The Parallel Review solution, the re-inflation of the Z-axis (evidential thickness), the #ABD822 frequency anchor, and reclaiming narrative sovereignty.
              </p>
            </div>
          </div>
        </div>

        {/* Biological Frequency Anchor Callout */}
        <div className="mb-10 p-4 border border-[#141414] bg-[#F5F2EB] flex items-start gap-4 relative">
          <div
            className="w-8 h-8 shrink-0 border border-[#141414] flex items-center justify-center font-mono text-[9px] font-bold"
            style={{ backgroundColor: '#ABD822', color: '#141414' }}
            title="Frequency Anchor #ABD822 (Electric Lime)"
          >
            #822
          </div>
          <div className="text-xs font-serif text-[#141414]">
            <p className="font-semibold text-[#1F4E5F] mb-0.5">
              Sovereign Counter-Architecture Frequency Anchor: #ABD822 (“Electric Lime”)
            </p>
            <p className="leading-relaxed text-[#6E6A61]">
              Derived from <em>Policy of Truth Ground 0</em>, this 24-bit biological key stabilizes the Z-axis (Evidential Thickness) against cybernetic administrative gaslighting, providing an uncompressible baseline of sovereign truth.
            </p>
            <button
              onClick={onOpenPolicyOfTruth}
              className="mt-2 text-[#C84B31] hover:text-[#141414] underline font-medium cursor-pointer"
            >
              Inspect Mathematical Physics &amp; Z-Axis Formulation →
            </button>
          </div>
        </div>

        {/* Action Controls */}
        <div className="no-print flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6 border-t border-[#141414] relative">
          <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#6E6A61]">
            Hogarth Press Standard Edition · 8 Chapters · 9 Case Analyses · 150 Filings
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={onExploreFilings}
              className="px-3.5 py-2 text-xs font-mono uppercase tracking-[0.04em] text-[#141414] bg-[#FAF8F3] border border-[#141414] hover:bg-[#EBE6DC] transition-colors cursor-pointer"
            >
              Court Filings
            </button>
            <button
              onClick={onExploreCases}
              className="px-3.5 py-2 text-xs font-mono uppercase tracking-[0.04em] text-[#141414] bg-[#FAF8F3] border border-[#141414] hover:bg-[#EBE6DC] transition-colors cursor-pointer"
            >
              Case Vault
            </button>
            <button
              onClick={onExploreAnalyses}
              className="px-3.5 py-2 text-xs font-mono uppercase tracking-[0.04em] text-[#1F4E5F] bg-[#E7EFF2] border border-[#141414] hover:bg-[#1F4E5F] hover:text-[#FAF8F3] transition-colors cursor-pointer font-semibold"
            >
              Case Analysis (9)
            </button>
            <button
              onClick={onStartReading}
              className="flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-[0.04em] text-[#FAF8F3] bg-[#141414] hover:bg-[#1F4E5F] transition-colors cursor-pointer"
            >
              <span>Begin Monograph</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Colophon imprint */}
        <div className="mt-10 text-center text-[10.5px] font-mono text-[#785008] uppercase tracking-[0.14em] border-t border-[#E2DDD2] pt-6 relative">
          London · The Hogarth Press &amp; The Institute of Psycho-Analysis · Seattle-Bremerton Archive
        </div>
      </div>
    </div>
  );
};
