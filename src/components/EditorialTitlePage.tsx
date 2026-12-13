import React from 'react';
import { ArrowRight, Bookmark, ChevronRight, Printer } from 'lucide-react';
import { RESEARCH_METADATA } from '../data/thesisContent';

interface EditorialTitlePageProps {
  onStartReading: () => void;
  onExploreAnalyses: () => void;
  onExploreFilings: () => void;
  onOpenPolicyOfTruth: () => void;
  marginaliaVisible: boolean;
  onToggleMarginalia: () => void;
  onPrint: () => void;
}

export const EditorialTitlePage: React.FC<EditorialTitlePageProps> = ({
  onStartReading,
  onExploreAnalyses,
  onExploreFilings,
  onOpenPolicyOfTruth,
  marginaliaVisible,
  onToggleMarginalia,
  onPrint,
}) => {
  return (
    <div className="bg-[#f6f6f4] text-[#222a36]">
      {/* FRONTISPIECE HERO: Centered Monograph Title Plate + Utility Rule + Two-Column Broadsheet */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 sm:pt-12 pb-10 sm:pb-14 border-b border-[#222a36]">
        {/* Centered Title Block (matches attached layout in current #f6f6f4 / #222a36 / #fa3636 palette) */}
        <div className="text-center pb-8 sm:pb-10">
          <p className="font-sans text-[11.5px] sm:text-[13px] md:text-[14px] font-semibold uppercase tracking-[0.22em] text-[#222a36] mb-4 sm:mb-5">
            The Comprehensive &amp; Coherent Edition
          </p>

          <h1 className="font-display font-normal text-[28px] sm:text-[32px] md:text-[34px] lg:text-[46px] xl:text-[52px] leading-[1.12] tracking-[-0.015em] text-[#222a36] w-full mx-auto">
            Systemic Mapping and Procedural Analysis of{' '}
            <br className="hidden md:inline" />
            Due Process Failures in King County Judicial{' '}
            <br className="hidden md:inline" />
            Proceedings (2021–2026)
          </h1>

          <div
            className="w-56 sm:w-96 md:w-[460px] lg:w-[520px] h-[1px] bg-[#222a36]/40 mx-auto mt-5 mb-4"
            aria-hidden="true"
          />

          <p className="font-sans text-[11.5px] sm:text-[13px] md:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#222a36]">
            Volume I
          </p>
        </div>

        {/* Double Hairline Broadsheet Rule */}
        <div className="w-full pointer-events-none" aria-hidden="true">
          <div className="border-t-[1.5px] border-[#222a36]" />
          <div className="h-[2px] bg-transparent" />
          <div className="border-b border-[#222a36]" />
        </div>

        {/* Attribution & Reading Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2.5 border-b border-[#222a36]">
          <span className="font-sans text-[10px] sm:text-[10.5px] uppercase tracking-[0.09em] text-[#222a36]/75">
            <strong className="font-semibold text-[#222a36]">Shane J. Lozenich</strong>{' '}
            <em className="font-serif italic normal-case tracking-normal text-[12.5px] text-[#222a36]/70 ml-1">
              author &amp; primary litigant
            </em>
          </span>

          <div className="no-print flex items-center gap-3.5 sm:gap-4 font-sans text-[11px] font-medium text-[#222a36]/80">
            <button
              type="button"
              onClick={onToggleMarginalia}
              className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                marginaliaVisible
                  ? 'text-[#222a36]'
                  : 'text-[#222a36]/60 hover:text-[#222a36]'
              }`}
            >
              <Bookmark
                className={`w-3 h-3 shrink-0 ${
                  marginaliaVisible ? 'text-[#fa3636]' : 'text-[#222a36]/60'
                }`}
              />
              <span>
                {marginaliaVisible ? 'Marginalia Visible' : 'Marginalia Hidden'}
              </span>
            </button>

            <span className="text-[#222a36]/30" aria-hidden="true">·</span>

            <button
              type="button"
              onClick={onPrint}
              className="inline-flex items-center gap-1.5 text-[#222a36] hover:text-[#fa3636] transition-colors cursor-pointer whitespace-nowrap"
              title="Print or export archival edition"
            >
              <Printer className="w-3 h-3 text-[#fa3636] shrink-0" />
              <span>Print / Export</span>
            </button>
          </div>
        </div>

        {/* 12-Column Broadsheet Standfirst + Table of Contents Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-7 sm:pt-9 items-start">
          {/* Left 7 Columns: Editorial Standfirst & Action Row */}
          <div className="lg:col-span-7 space-y-6 min-w-0">
            <p className="font-serif text-lg sm:text-[21px] leading-[1.5] text-[#222a36]">
              An empirical, mathematical, and psychoanalytic inquiry into administrative compression, competency restoration loops, and federal constitutional conflicts across nine proceedings with zero jury trials.
            </p>

            <div className="border-y border-[#222a36] bg-[#f6f6f4] px-4 sm:px-5 py-4 text-sm sm:text-[15.5px] font-serif leading-relaxed text-[#222a36]">
              <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#fa3636] mr-2">
                Note on the Present Edition
              </span>
              The core shift enacted within these pages is from documentation of <em>what occurred</em> to an inquiry into <em>why the system moved the way it did</em>. Recursive RCW 10.77 orders, CAD database primacy, and in absentia transfers represent only the surface mechanics; what is audited here is the deeper institutional operating system.
            </div>

            <div className="no-print flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onStartReading}
                className="inline-flex items-center gap-2.5 px-5 h-11 bg-[#222a36] hover:bg-[#fa3636] text-[#f6f6f4] font-sans text-[13px] font-medium transition-colors cursor-pointer"
              >
                <span>Begin the Monograph</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={onExploreAnalyses}
                className="py-2 font-serif italic text-[15px] text-[#222a36] hover:text-[#fa3636] border-b border-[#222a36] hover:border-[#fa3636] transition-colors cursor-pointer"
              >
                Inspect 9 Case Analyses →
              </button>

              <button
                type="button"
                onClick={onExploreFilings}
                className="py-2 font-serif italic text-[15px] text-[#222a36]/70 hover:text-[#222a36] border-b border-transparent hover:border-[#222a36] transition-colors cursor-pointer"
              >
                150 Court Filings
              </button>
            </div>
          </div>

          {/* Right 5 Columns: Broadsheet Table of Contents + At a Glance */}
          <div className="lg:col-span-5 space-y-7 lg:border-l lg:border-[#222a36] lg:pl-8 min-w-0">
            {/* In This Issue */}
            <div>
              <div className="flex items-center justify-between border-b border-[#222a36] pb-1.5 mb-3">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.09em] text-[#222a36]">
                  In this edition
                </span>
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.09em] text-[#222a36]/65">
                  Sec.
                </span>
              </div>

              <ul className="space-y-2.5 text-[14.5px] font-serif">
                <li>
                  <button
                    type="button"
                    onClick={onStartReading}
                    className="w-full flex items-baseline gap-2 text-left hover:text-[#fa3636] transition-colors cursor-pointer min-w-0"
                  >
                    <span className="truncate">The Monograph (Ch. I–VIII)</span>
                    <span className="flex-1 toc-leader h-3 min-w-[16px]" />
                    <span className="shrink-0 font-mono text-xs text-[#222a36]/75 tabular-nums">
                      01
                    </span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onExploreAnalyses}
                    className="w-full flex items-baseline gap-2 text-left hover:text-[#fa3636] transition-colors cursor-pointer min-w-0"
                  >
                    <span className="truncate">Case Analyses (2021–2026)</span>
                    <span className="flex-1 toc-leader h-3 min-w-[16px]" />
                    <span className="shrink-0 font-mono text-xs text-[#222a36]/75 tabular-nums">
                      02
                    </span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onExploreFilings}
                    className="w-full flex items-baseline gap-2 text-left hover:text-[#fa3636] transition-colors cursor-pointer min-w-0"
                  >
                    <span className="truncate">Court Docs &amp; Filings (150 PDFs)</span>
                    <span className="flex-1 toc-leader h-3 min-w-[16px]" />
                    <span className="shrink-0 font-mono text-xs text-[#222a36]/75 tabular-nums">
                      03
                    </span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPolicyOfTruth}
                    className="w-full flex items-baseline gap-2 text-left hover:text-[#fa3636] transition-colors cursor-pointer min-w-0"
                  >
                    <span className="truncate">Policy of Truth (Ground 0)</span>
                    <span className="flex-1 toc-leader h-3 min-w-[16px]" />
                    <span className="shrink-0 font-mono text-xs text-[#fa3636] font-semibold tabular-nums">
                      04
                    </span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Corpus At a Glance */}
            <div>
              <div className="border-b border-[#222a36] pb-1.5 mb-2.5">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.09em] text-[#222a36]">
                  Volume I, at a glance
                </span>
              </div>

              <dl className="divide-y divide-[#222a36]/20 text-[13.5px]">
                <div className="py-1.5 flex items-baseline justify-between gap-4">
                  <dt className="font-sans text-[11px] uppercase tracking-[0.06em] text-[#222a36]/70">
                    Mean discrepancy (D̄)
                  </dt>
                  <dd className="font-serif text-[16px] font-medium text-[#fa3636] tabular-nums">
                    89.75 / 100
                  </dd>
                </div>
                <div className="py-1.5 flex items-baseline justify-between gap-4">
                  <dt className="font-sans text-[11px] uppercase tracking-[0.06em] text-[#222a36]/70">
                    Cases / jury trials
                  </dt>
                  <dd className="font-serif text-[15px] text-[#222a36] tabular-nums">
                    9 audited / 0 held
                  </dd>
                </div>
                <div className="py-1.5 flex items-baseline justify-between gap-4">
                  <dt className="font-sans text-[11px] uppercase tracking-[0.06em] text-[#222a36]/70">
                    Pretrial detention
                  </dt>
                  <dd className="font-serif text-[15px] text-[#222a36] tabular-nums">
                    365+ cumulative days
                  </dd>
                </div>
                <div className="py-1.5 flex items-baseline justify-between gap-4">
                  <dt className="font-sans text-[11px] uppercase tracking-[0.06em] text-[#222a36]/70">
                    Network topology
                  </dt>
                  <dd className="font-serif text-[15px] text-[#222a36] tabular-nums">
                    57 nodes · 80 edges
                  </dd>
                </div>
                <div className="py-1.5 flex items-baseline justify-between gap-4">
                  <dt className="font-sans text-[11px] uppercase tracking-[0.06em] text-[#222a36]/70">
                    SPD betweenness
                  </dt>
                  <dd className="font-mono text-xs text-[#222a36] tabular-nums">
                    0.0040 (Primary bridge)
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* § 01 — THESIS ESSAY & THE FOUR LAYERS OF WHY */}
      <section id="thesis" className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
        {/* Running Head */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36] pb-2 mb-8 font-sans text-[11px] font-semibold uppercase tracking-[0.09em]">
          <span className="text-[#222a36]">§ 01 — Editorial Preface &amp; Analytical Matrix</span>
          <span className="font-serif italic font-normal normal-case tracking-normal text-[13px] text-[#222a36]/70">
            Comprehensive &amp; Coherent Edition · p. 1
          </span>
        </div>

        {/* Essay Prose + Editorial Preface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-10 border-b border-[#222a36]">
          <div className="lg:col-span-4 min-w-0">
            <h2 className="font-display font-normal text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.08] tracking-[-0.015em] text-[#222a36]">
              When{' '}
              <em className="italic font-normal text-[#fa3636]">procedure</em>{' '}
              replaces proof.
            </h2>
            <p className="mt-3 font-sans text-[11px] uppercase tracking-[0.09em] text-[#222a36]/70">
              By {RESEARCH_METADATA.author}
              <br />
              {RESEARCH_METADATA.date}
            </p>
          </div>

          <div className="lg:col-span-8 min-w-0 font-serif text-[16.5px] sm:text-[18px] leading-[1.68] text-[#222a36] space-y-5 text-left sm:text-justify">
            <p className="drop-cap">
              It has long been accepted in critical jurisprudence that legal archives do not merely record events; they establish which formats of experience become legible as evidence, and conversely, which human voices are rendered structurally invisible. Between 2021 and 2026, across nine interconnected criminal, psychiatric, and civil proceedings in King County and Western Washington, an extraordinary departure from adversarial constitutional norms was enacted under the cloak of administrative efficiency.
            </p>
            <p>
              Through the deployment of the <em>Competency Bypass</em>, <em>Epistemic Inversion</em>, and what we have termed the <em>Bureaucratic Unconscious</em>, the legal-medical apparatus systematically substituted clinical containment for evidentiary discovery. Rather than testing allegations under the rigors of trial, courts repeatedly accepted computerized dispatch flags as unchallengeable premises, while exculpatory text communications, biological laboratory panels, and digital server logs were classified as psychiatric symptoms.
            </p>
          </div>
        </div>

        {/* The Four Layers of Why */}
        <div className="pt-10 pb-10 border-b border-[#222a36]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <h2 className="font-display font-normal text-[26px] sm:text-[32px] lg:text-[36px] leading-[1.12] tracking-[-0.015em] text-[#222a36]">
              The Four Layers of “Why” Interrogated in This Thesis
            </h2>
            <span className="font-sans text-[11px] uppercase tracking-[0.09em] text-[#222a36]/70">
              Strachey Critical Framework
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#222a36] divide-y sm:divide-y-0 sm:divide-x divide-[#222a36]">
            <div className="p-4 sm:p-5 bg-[#f6f6f4] sm:border-b lg:border-b-0 border-[#222a36]">
              <span className="inline-block font-sans text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#fa3636] mb-1.5">
                01 · Institutional
              </span>
              <h3 className="font-display font-medium text-[19px] sm:text-[21px] text-[#222a36] mb-1.5 leading-[1.18]">
                Institutional Incentive Layer
              </h3>
              <p className="text-[13.5px] text-[#222a36]/75 font-serif leading-relaxed">
                Why did the system repeatedly choose competency restoration and database-driven holds over trial or dismissal? Examining liability, speedy trial compliance, and jail population quotas.
              </p>
            </div>

            <div className="p-4 sm:p-5 bg-[#f6f6f4] sm:border-b lg:border-b-0 border-[#222a36]">
              <span className="inline-block px-1.5 py-0.5 bg-[#9cc4ff]/45 font-sans text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#222a36] mb-1.5">
                02 · Epistemic
              </span>
              <h3 className="font-display font-medium text-[19px] sm:text-[21px] text-[#222a36] mb-1.5 leading-[1.18]">
                Epistemic / Cognitive Layer
              </h3>
              <p className="text-[13.5px] text-[#222a36]/75 font-serif leading-relaxed">
                Why did electronic records and clinical labels become higher-order truth than physical evidence? How administrative memory hardens into unassailable strata.
              </p>
            </div>

            <div className="p-4 sm:p-5 bg-[#f6f6f4]">
              <span className="inline-block font-sans text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#fa3636] mb-1.5">
                03 · Psychological
              </span>
              <h3 className="font-display font-medium text-[19px] sm:text-[21px] text-[#222a36] mb-1.5 leading-[1.18]">
                Psychological &amp; Cultural Force
              </h3>
              <p className="text-[13.5px] text-[#222a36]/75 font-serif leading-relaxed">
                The Bureaucratic Unconscious: modeling the state as a collective psychic persona utilizing projective identification, narcissistic panic, and the coercive caregiver defense.
              </p>
            </div>

            <div className="p-4 sm:p-5 bg-[#f6f6f4]">
              <span className="inline-block px-1.5 py-0.5 bg-[#9cc4ff] font-sans text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#222a36] mb-1.5">
                04 · Trajectory
              </span>
              <h3 className="font-display font-medium text-[19px] sm:text-[21px] text-[#222a36] mb-1.5 leading-[1.18]">
                Forward Trajectory &amp; Reclamation
              </h3>
              <p className="text-[13.5px] text-[#222a36]/75 font-serif leading-relaxed">
                The Parallel Review solution, the re-inflation of the Z-axis (evidential depth), the Ground-0 archival anchor, and reclaiming narrative sovereignty.
              </p>
            </div>
          </div>
        </div>

        {/* Sovereign Ground-0 Z-Axis Callout */}
        <div className="mt-8 p-4 sm:p-5 border border-[#222a36] bg-[#f6f6f4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4 min-w-0">
            <div
              className="w-9 h-9 shrink-0 border border-[#222a36] bg-[#9cc4ff] text-[#222a36] flex items-center justify-center font-mono text-[10px] font-semibold"
              title="Ground-0 Z-Axis Archival Anchor"
            >
              Z≫0
            </div>
            <div className="min-w-0">
              <p className="font-sans text-[11px] uppercase tracking-[0.08em] font-semibold text-[#222a36] mb-0.5">
                Sovereign Counter-Architecture · Ground-0 Z-Axis Anchor
              </p>
              <p className="text-sm font-serif text-[#222a36]/75 leading-relaxed">
                Derived from <em>Policy of Truth Ground 0</em>, this forensic anchor locks the Z-axis (Evidential Depth) against cybernetic administrative compression.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenPolicyOfTruth}
            className="no-print shrink-0 font-sans text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#fa3636] hover:text-[#222a36] border-b border-[#fa3636] hover:border-[#222a36] pb-0.5 transition-colors cursor-pointer self-start sm:self-center"
          >
            Inspect Physics &amp; Z-Axis →
          </button>
        </div>

        {/* Bottom Monograph Description & Chapter I Action */}
        <div className="mt-10 pt-6 border-t border-[#222a36] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.1em] text-[#222a36]/75 leading-relaxed">
            A Forensic Systems Monograph on Due Process Displacement in King County Judicial Proceedings (2021–2026)
          </p>

          <button
            type="button"
            onClick={onStartReading}
            className="no-print self-end sm:self-auto flex items-center gap-1.5 text-[11px] font-sans uppercase tracking-[0.07em] px-3 sm:px-4 py-2 border border-[#222a36] text-[#222a36] bg-[#f6f6f4] hover:bg-[#9cc4ff]/35 transition-colors cursor-pointer font-medium shrink-0 whitespace-nowrap"
          >
            <span>Chapter I</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
