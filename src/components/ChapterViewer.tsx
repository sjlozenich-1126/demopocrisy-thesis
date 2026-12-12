import React, { useState } from 'react';
import { Chapter, Annotation } from '../data/thesisContent';
import { Bookmark, ChevronLeft, ChevronRight, Copy, Check, ArrowDown } from 'lucide-react';
import { FailureMotifsWidget } from './diagrams/FailureMotifsWidget';
import { CompetencyBypassWidget } from './diagrams/CompetencyBypassWidget';
import { StratigraphicExcavationWidget } from './diagrams/StratigraphicExcavationWidget';
import { DiscrepancyTelemetryWidget } from './diagrams/DiscrepancyTelemetryWidget';
import { ConstitutionalRuptureWidget } from './diagrams/ConstitutionalRuptureWidget';
import { ForensicLabAuditWidget } from './diagrams/ForensicLabAuditWidget';
import { ProceduralNetworkWidget } from './diagrams/ProceduralNetworkWidget';
import { SovereignReclamationWidget } from './diagrams/SovereignReclamationWidget';

interface ChapterViewerProps {
  chapters: Chapter[];
  activeChapterIndex: number;
  onSelectChapter: (index: number) => void;
  onOpenAnnotation: (annotation: Annotation) => void;
  selectedAnnotation: Annotation | null;
  marginaliaVisible: boolean;
}

const DIAGRAM_META: Record<
  NonNullable<Chapter['interactiveDiagram']>,
  { plateLabel: string; title: string; subtitle: string }
> = {
  motifs: {
    plateLabel: 'Plate I · Interactive Analytical Exhibit',
    title: 'Institutional Failure Motifs & Six-Phase Defense Sequence',
    subtitle:
      'Cross-reference the 6-phase institutional defense mechanism discussed above across all 9 audited dockets.',
  },
  bypass: {
    plateLabel: 'Plate II · Interactive Analytical Exhibit',
    title: 'The RCW 10.77 Competency Bypass & Dusky Functional Paradox',
    subtitle:
      'Compare CrR 3.3 / Brady suspension against constitutional trial standards and inspect Dr. Leavey’s Feb 2026 competence audit.',
  },
  stratigraphy: {
    plateLabel: 'Plate III · Interactive Analytical Exhibit',
    title: 'Three-Layer Stratigraphic Excavation Model',
    subtitle:
      'Inspect the Surface, Intermediate, and Bedrock strata and compare public portal memory against clerk registers.',
  },
  telemetry: {
    plateLabel: 'Plate IV · Interactive Analytical Exhibit',
    title: 'Discrepancy Telemetry & 2020–2026 Temporal Overlap Matrix',
    subtitle:
      'Explore empirical discrepancy index scores (D), discovery lag, and synchronized custodial timelines.',
  },
  jurisprudence: {
    plateLabel: 'Plate V · Interactive Analytical Exhibit',
    title: 'Six-Axis Constitutional Matrix & Sell v. United States Audit',
    subtitle:
      'Filter King County dockets by federal constitutional amendment and audit the 4 Sell prongs on Case #658959.',
  },
  labAudit: {
    plateLabel: 'Plate VI · Interactive Analytical Exhibit',
    title: 'HMC-LAB-2021-0329 CSF Dissociation & 22-Day Hold Audit',
    subtitle:
      'Contrast 95% neutrophilic CSF findings against clinical labels and trace the 10-day post-Medicaid over-detention.',
  },
  network: {
    plateLabel: 'Plate VII · Interactive Analytical Exhibit',
    title: '57-Node Procedural Justice Network Topology',
    subtitle:
      'Isolate 1-hop neighborhoods, filter diagnostic pathways, and trace the SPD betweenness bridge (0.0040).',
  },
  reclamation: {
    plateLabel: 'Plate VIII · Interactive Analytical Exhibit',
    title: 'Z-Axis Sovereign Re-Inflation & Dual-Track Parallel Review',
    subtitle:
      'Simulate V_case = W × D × Z volume collapse vs. #ABD822 re-inflation and step through the 7 stages of reclamation.',
  },
};

export const ChapterViewer: React.FC<ChapterViewerProps> = ({
  chapters,
  activeChapterIndex,
  onSelectChapter,
  onOpenAnnotation,
  selectedAnnotation,
  marginaliaVisible,
}) => {
  const [copiedCitation, setCopiedCitation] = useState<string | null>(null);
  const chapter = chapters[activeChapterIndex];

  const handleCopyCitation = (chap: Chapter) => {
    const citation = `Lozenich, Shane J. "Chapter ${chap.number}: ${chap.title}." In The Comprehensive and Coherent Edition of the Forensic, Systemic, and Psychoanalytic Works Volume I (2021–2026), edited by James Strachey and Demopocrisy Research Collective. Seattle & London: Hogarth Press, 2026.`;
    navigator.clipboard.writeText(citation);
    setCopiedCitation(chap.id);
    setTimeout(() => setCopiedCitation(null), 2500);
  };

  const diagramMeta = chapter.interactiveDiagram ? DIAGRAM_META[chapter.interactiveDiagram] : null;

  const scrollToPlate = () => {
    const el = document.getElementById(`chapter-plate-${chapter.id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-6 sm:py-8 px-4 sm:px-6 text-[#141414]">
      {/* Space 2 Top Index Strip: Broadsheet Chapter Navigator */}
      <div className="no-print border-b border-[#D9D4C7] pb-3.5 mb-7 sm:mb-9 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 min-w-0 flex-1">
          {chapters.map((chap, idx) => (
            <button
              key={chap.id}
              onClick={() => onSelectChapter(idx)}
              className={`px-2.5 sm:px-3 py-1.5 text-[11px] font-sans uppercase tracking-[0.07em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeChapterIndex === idx
                  ? 'bg-[#141414] border-[#141414] text-[#FAF8F4] font-medium'
                  : 'bg-[#FAF8F4] border-[#D9D4C7] text-[#5E5B55] hover:text-[#141414] hover:border-[#141414]'
              }`}
              title={chap.title}
            >
              <span>Ch. {chap.romanNumeral}</span>
              <span className="hidden md:inline ml-1.5 opacity-75">· §{chap.number}</span>
              {chap.interactiveDiagram && (
                <span
                  className={`ml-1.5 font-mono text-[9px] px-1 py-0.5 ${
                    activeChapterIndex === idx
                      ? 'bg-[#7A1F1F] text-[#FAF8F4]'
                      : 'bg-[#ECE8DD] text-[#7A1F1F]'
                  }`}
                >
                  FIG
                </span>
              )}
            </button>
          ))}
        </div>

        <button
          onClick={() => handleCopyCitation(chapter)}
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-[11px] font-sans uppercase tracking-[0.07em] font-medium text-[#141414] bg-[#FAF8F4] hover:bg-[#ECE8DD] border border-[#141414] transition-colors shrink-0 cursor-pointer"
          title="Copy scholarly bibliographic citation"
        >
          {copiedCitation === chapter.id ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#141414]" />
              <span className="text-[#141414] hidden sm:inline">Citation Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#7A1F1F]" />
              <span className="hidden sm:inline">Cite Chapter</span>
            </>
          )}
        </button>
      </div>

      {/* Main Grid: Reading Canvas (Center) + Marginalia Rails (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Essay Content Column */}
        <div
          className={`${
            marginaliaVisible ? 'lg:col-span-8' : 'lg:col-span-12'
          } min-w-0 bg-[#FAF8F4] border border-[#D9D4C7] border-t-[2px] border-t-[#141414] p-5 sm:p-10 md:p-12 transition-all`}
        >
          {/* Running folio header */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-sans text-[#5E5B55] uppercase tracking-[0.09em] border-b border-[#D9D4C7] pb-3 mb-7 sm:mb-9">
            <span className="font-medium">
              Comprehensive &amp; Coherent Edition · Vol. I
            </span>
            <span className="font-mono text-[10.5px] tabular-nums text-[#5E5B55]">
              Chapter {chapter.number} (pp. {parseInt(chapter.number, 10) * 12 + 1}–
              {parseInt(chapter.number, 10) * 12 + 14})
            </span>
          </div>

          {/* Chapter Heading Banner */}
          <div className="mb-8 sm:mb-10">
            <div className="text-[11px] font-sans uppercase tracking-[0.14em] text-[#7A1F1F] font-semibold mb-2">
              CHAPTER {chapter.romanNumeral}
            </div>

            <h1 className="text-3xl sm:text-4xl font-display text-[#141414] font-light tracking-[-0.015em] mb-2 leading-[1.12] break-words">
              {chapter.title}
            </h1>

            {chapter.germanSubtitle && (
              <p className="text-sm font-serif italic text-[#5E5B55] mb-4">
                [{chapter.germanSubtitle}]
              </p>
            )}

            {/* Epistemic Layer Kicker */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-[#5E5B55] font-sans border-y border-[#D9D4C7] py-2.5 my-4">
              <span className="text-[11px] uppercase tracking-[0.08em] font-medium text-[#141414]">
                Epistemic Layer:
              </span>
              <span className="font-serif text-[13px] text-[#141414]">{chapter.epistemicLayer}</span>
              <span className="text-[#BDB7A9]">·</span>
              <span className="text-[11px] uppercase tracking-[0.08em] font-medium text-[#141414]">
                Annotations:
              </span>
              <span className="font-mono text-[11px] text-[#141414] tabular-nums">
                {chapter.marginalia.length} recorded
              </span>
              {diagramMeta && (
                <>
                  <span className="text-[#BDB7A9]">·</span>
                  <button
                    type="button"
                    onClick={scrollToPlate}
                    className="no-print inline-flex items-center gap-1 font-sans text-[11px] uppercase tracking-[0.07em] font-medium text-[#7A1F1F] hover:text-[#141414] underline underline-offset-4 cursor-pointer"
                  >
                    <span>{diagramMeta.plateLabel.split('·')[0].trim()}</span>
                    <ArrowDown className="w-3 h-3" />
                  </button>
                </>
              )}
            </div>

            <p className="text-base sm:text-[17px] font-serif italic text-[#141414] leading-relaxed bg-[#ECE8DD]/65 p-4 border-y border-[#D9D4C7] my-6">
              {chapter.summaryDeck}
            </p>
          </div>

          {/* Essay Body Prose */}
          <div className="space-y-8 text-left sm:text-justify font-serif text-[#141414] text-[16px] sm:text-[17.5px] leading-[1.82]">
            {chapter.sections.map((section, sIdx) => (
              <section key={sIdx} className="space-y-5">
                <h2 className="text-xl sm:text-2xl font-display text-[#141414] font-normal tracking-tight pt-4 border-b border-[#D9D4C7] pb-2">
                  {section.title}
                </h2>

                {section.paragraphs.map((p, pIdx) => {
                  const isFirstOfChapter = sIdx === 0 && pIdx === 0;

                  return (
                    <p
                      key={pIdx}
                      className={`${isFirstOfChapter ? 'drop-cap' : ''} leading-relaxed`}
                    >
                      {renderAnnotatedText(p, chapter.marginalia, onOpenAnnotation, selectedAnnotation)}
                    </p>
                  );
                })}

                {/* Optional Callout / Formula Box */}
                {section.callout && (
                  <div className="my-6 p-4 sm:p-5 border border-[#D9D4C7] border-l-[3px] border-l-[#7A1F1F] bg-[#ECE8DD]/60 font-serif text-sm sm:text-[15.5px]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-sans uppercase tracking-[0.09em] font-semibold text-[#141414]">
                        {section.callout.title}
                      </span>
                      {section.callout.citation && (
                        <span className="text-[11px] font-mono text-[#7A1F1F] font-medium">
                          {section.callout.citation}
                        </span>
                      )}
                    </div>
                    <p className="text-[#141414] italic font-serif leading-relaxed text-left">
                      {section.callout.text}
                    </p>
                  </div>
                )}

                {/* Optional Academic Table */}
                {section.table && (
                  <div className="my-8 overflow-x-auto">
                    <p className="text-[11px] font-sans uppercase tracking-[0.09em] text-[#5E5B55] font-semibold mb-2">
                      {section.table.caption}
                    </p>
                    <table className="w-full min-w-[540px] border-collapse border border-[#141414] text-xs sm:text-sm font-serif text-left">
                      <thead>
                        <tr className="bg-[#ECE8DD] border-b-[1.5px] border-[#141414]">
                          {section.table.headers.map((h, hIdx) => (
                            <th
                              key={hIdx}
                              className="p-2.5 font-sans text-[11px] uppercase tracking-[0.07em] font-semibold text-[#141414] border-r border-[#D9D4C7] last:border-r-0"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#D9D4C7]">
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={rIdx % 2 === 0 ? 'bg-[#FAF8F4]' : 'bg-[#F4F1EA]'}
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="p-2.5 text-[#141414] border-r border-[#D9D4C7] last:border-r-0 align-top"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Inline Plate Pointer inside Prose Column */}
          {diagramMeta && (
            <div className="no-print mt-10 p-4 sm:p-5 border border-[#D9D4C7] border-l-[3px] border-l-[#7A1F1F] bg-[#ECE8DD]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-sans text-[10.5px] uppercase tracking-[0.09em] text-[#7A1F1F] font-semibold">
                  {diagramMeta.plateLabel}
                </div>
                <div className="font-display text-lg font-normal text-[#141414]">
                  {diagramMeta.title}
                </div>
                <p className="text-xs font-serif text-[#5E5B55]">{diagramMeta.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={scrollToPlate}
                className="px-4 py-2 bg-[#141414] hover:bg-[#7A1F1F] text-[#FAF8F4] font-sans text-[11px] uppercase tracking-[0.08em] font-medium flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors"
              >
                <span>Inspect Plate</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Pagination Controls (if no diagram below) */}
          {!chapter.interactiveDiagram && (
            <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-8 sm:pt-10 mt-10 border-t border-[#D9D4C7]">
              <button
                onClick={() => onSelectChapter(Math.max(0, activeChapterIndex - 1))}
                disabled={activeChapterIndex === 0}
                className={`flex items-center gap-1.5 text-[11px] font-sans uppercase tracking-[0.07em] px-3 sm:px-4 py-2 border transition-colors ${
                  activeChapterIndex === 0
                    ? 'opacity-40 cursor-not-allowed border-[#D9D4C7] text-[#5E5B55]'
                    : 'border-[#141414] text-[#141414] bg-[#FAF8F4] hover:bg-[#ECE8DD] cursor-pointer font-medium'
                }`}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Previous Chapter</span>
                <span className="sm:hidden">Prev</span>
              </button>

              <span className="text-xs font-mono text-[#5E5B55] tabular-nums">
                Chapter {activeChapterIndex + 1} of {chapters.length}
              </span>

              <button
                onClick={() => onSelectChapter(Math.min(chapters.length - 1, activeChapterIndex + 1))}
                disabled={activeChapterIndex === chapters.length - 1}
                className={`flex items-center gap-1.5 text-[11px] font-sans uppercase tracking-[0.07em] px-3 sm:px-4 py-2 border transition-colors ${
                  activeChapterIndex === chapters.length - 1
                    ? 'opacity-40 cursor-not-allowed border-[#D9D4C7] text-[#5E5B55]'
                    : 'border-[#141414] text-[#141414] bg-[#FAF8F4] hover:bg-[#ECE8DD] cursor-pointer font-medium'
                }`}
              >
                <span className="hidden sm:inline">Next Chapter</span>
                <span className="sm:hidden">Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Marginalia & Critical Notes Sidebar Column */}
        {marginaliaVisible && (
          <aside className="lg:col-span-4 min-w-0 space-y-5 lg:sticky lg:top-20">
            <div className="border border-[#D9D4C7] border-t-[2px] border-t-[#141414] bg-[#FAF8F4] p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-[#D9D4C7] pb-2.5 mb-4">
                <h3 className="text-[11px] uppercase tracking-[0.11em] font-sans font-semibold text-[#141414] flex items-center gap-2">
                  <Bookmark className="w-3.5 h-3.5 text-[#7A1F1F]" />
                  <span>Marginalia &amp; Apparat</span>
                </h3>
                <span className="text-[10.5px] font-mono text-[#7A1F1F] font-semibold tabular-nums">
                  {chapter.marginalia.length} NOTES
                </span>
              </div>

              <p className="no-print text-xs font-serif italic text-[#5E5B55] mb-4">
                Click any highlighted phrase in the essay or select a note below to inspect scholarly commentary, case citations, and Strachey editorial annotations.
              </p>

              <div className="space-y-3 max-h-[75vh] overflow-y-auto pr-1">
                {chapter.marginalia.map((m) => {
                  const isSelected = selectedAnnotation?.id === m.id;
                  return (
                    <div
                      key={m.id}
                      onClick={() => onOpenAnnotation(m)}
                      className={`p-3.5 border text-xs font-serif cursor-pointer transition-all ${
                        isSelected
                          ? 'border-[#7A1F1F] bg-[#EFE3DF]/65'
                          : 'border-[#D9D4C7] bg-[#F4F1EA]/70 hover:border-[#141414]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-sans text-[#7A1F1F] mb-1 font-semibold">
                        <span className="uppercase tracking-[0.08em]">{m.author}</span>
                        {m.pageRef && <span className="font-mono text-[#5E5B55]">{m.pageRef}</span>}
                      </div>

                      <div className="font-serif font-medium text-[#141414] mb-1">
                        “{m.anchorText}”
                      </div>

                      <p className="text-[#5E5B55] leading-relaxed">{m.note}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Context Card */}
            <div className="no-print border border-[#D9D4C7] bg-[#FAF8F4] p-4 text-xs font-serif text-[#141414]">
              <span className="font-sans text-[10.5px] uppercase tracking-[0.08em] font-semibold text-[#141414] block mb-1">
                Reading Method
              </span>
              <span className="text-[#5E5B55]">
                Annotations follow classical Strachey collation: substantive variations, legal docket citations, and psychoanalytic interpretations sit beside the narrative.
              </span>
            </div>
          </aside>
        )}
      </div>

      {/* Embedded Interactive Diagram Plate at Bottom of Chapter */}
      {chapter.interactiveDiagram && (
        <div
          id={`chapter-plate-${chapter.id}`}
          className="mt-8 sm:mt-10 border border-[#D9D4C7] border-t-[2px] border-t-[#141414] bg-[#ECE8DD]/55 p-4 sm:p-8 scroll-mt-20"
        >
          {chapter.interactiveDiagram === 'motifs' && <FailureMotifsWidget embedded />}
          {chapter.interactiveDiagram === 'bypass' && <CompetencyBypassWidget embedded />}
          {chapter.interactiveDiagram === 'stratigraphy' && <StratigraphicExcavationWidget embedded />}
          {chapter.interactiveDiagram === 'telemetry' && <DiscrepancyTelemetryWidget embedded />}
          {chapter.interactiveDiagram === 'jurisprudence' && <ConstitutionalRuptureWidget embedded />}
          {chapter.interactiveDiagram === 'labAudit' && <ForensicLabAuditWidget embedded />}
          {chapter.interactiveDiagram === 'network' && <ProceduralNetworkWidget embedded />}
          {chapter.interactiveDiagram === 'reclamation' && <SovereignReclamationWidget embedded />}

          {/* Chapter Pagination Footer after the Plate */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-[#D9D4C7]">
            <button
              onClick={() => {
                onSelectChapter(Math.max(0, activeChapterIndex - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={activeChapterIndex === 0}
              className={`flex items-center gap-1.5 text-[11px] font-sans uppercase tracking-[0.07em] px-3 sm:px-4 py-2 border transition-colors ${
                activeChapterIndex === 0
                  ? 'opacity-40 cursor-not-allowed border-[#D9D4C7] text-[#5E5B55]'
                  : 'border-[#141414] text-[#141414] bg-[#FAF8F4] hover:bg-[#ECE8DD] cursor-pointer font-medium'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Previous Chapter</span>
              <span className="sm:hidden">Prev</span>
            </button>

            <span className="text-xs font-mono text-[#5E5B55] tabular-nums">
              Chapter {activeChapterIndex + 1} of {chapters.length}
            </span>

            <button
              onClick={() => {
                onSelectChapter(Math.min(chapters.length - 1, activeChapterIndex + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={activeChapterIndex === chapters.length - 1}
              className={`flex items-center gap-1.5 text-[11px] font-sans uppercase tracking-[0.07em] px-3 sm:px-4 py-2 border transition-colors ${
                activeChapterIndex === chapters.length - 1
                  ? 'opacity-40 cursor-not-allowed border-[#D9D4C7] text-[#5E5B55]'
                  : 'border-[#141414] text-[#141414] bg-[#FAF8F4] hover:bg-[#ECE8DD] cursor-pointer font-medium'
              }`}
            >
              <span className="hidden sm:inline">Next Chapter</span>
              <span className="sm:hidden">Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper function to scan paragraph text for annotation anchors and wrap them with clickable interactive marks
function renderAnnotatedText(
  text: string,
  annotations: Annotation[],
  onOpenAnnotation: (a: Annotation) => void,
  selectedAnnotation: Annotation | null
): React.ReactNode {
  if (!annotations || annotations.length === 0) return text;

  const matches: { index: number; length: number; annotation: Annotation }[] = [];

  annotations.forEach((anno) => {
    let searchIndex = 0;
    while (searchIndex < text.length) {
      const foundIdx = text.toLowerCase().indexOf(anno.anchorText.toLowerCase(), searchIndex);
      if (foundIdx !== -1) {
        matches.push({
          index: foundIdx,
          length: anno.anchorText.length,
          annotation: anno,
        });
        searchIndex = foundIdx + anno.anchorText.length;
      } else {
        break;
      }
    }
  });

  if (matches.length === 0) return text;

  matches.sort((a, b) => a.index - b.index);

  const nonOverlapping: typeof matches = [];
  let lastEnd = 0;
  for (const m of matches) {
    if (m.index >= lastEnd) {
      nonOverlapping.push(m);
      lastEnd = m.index + m.length;
    }
  }

  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  nonOverlapping.forEach((match, idx) => {
    if (match.index > cursor) {
      nodes.push(text.substring(cursor, match.index));
    }

    const matchedText = text.substring(match.index, match.index + match.length);
    const isSelected = selectedAnnotation?.id === match.annotation.id;

    nodes.push(
      <span
        key={`anno-${match.annotation.id}-${idx}`}
        onClick={(e) => {
          e.stopPropagation();
          onOpenAnnotation(match.annotation);
        }}
        className={`cursor-pointer px-1 py-0.5 transition-colors border-b ${
          isSelected
            ? 'bg-[#EFE3DF] border-[#7A1F1F] text-[#141414] font-semibold'
            : 'bg-[#ECE8DD]/80 hover:bg-[#EFE3DF]/80 border-[#7A1F1F]/40 text-[#141414]'
        }`}
        title={`Click to read marginal note from ${match.annotation.author}`}
      >
        {matchedText}
        <sup className="ml-0.5 text-[10px] font-mono font-bold text-[#7A1F1F]">[n]</sup>
      </span>
    );

    cursor = match.index + match.length;
  });

  if (cursor < text.length) {
    nodes.push(text.substring(cursor));
  }

  return <>{nodes}</>;
}
