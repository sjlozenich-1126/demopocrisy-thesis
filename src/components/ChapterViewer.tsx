import React, { useState } from 'react';
import { Chapter, Annotation } from '../data/thesisContent';
import { Bookmark, ChevronLeft, ChevronRight, Copy, Check, ArrowDown } from 'lucide-react';
import { FailureMotifsWidget } from './diagrams/FailureMotifsWidget';
import { StratigraphicExcavationWidget } from './diagrams/StratigraphicExcavationWidget';
import { DiscrepancyTelemetryWidget } from './diagrams/DiscrepancyTelemetryWidget';
import { ProceduralNetworkWidget } from './diagrams/ProceduralNetworkWidget';

interface ChapterViewerProps {
  chapters: Chapter[];
  activeChapterIndex: number;
  onSelectChapter: (index: number) => void;
  onOpenAnnotation: (annotation: Annotation) => void;
  selectedAnnotation: Annotation | null;
  fontSize: 'standard' | 'scholarly' | 'archival';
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
  stratigraphy: {
    plateLabel: 'Plate II · Interactive Analytical Exhibit',
    title: 'Three-Layer Stratigraphic Excavation Model',
    subtitle:
      'Inspect the Surface, Intermediate, and Bedrock strata and compare public portal memory against clerk registers.',
  },
  telemetry: {
    plateLabel: 'Plate III · Interactive Analytical Exhibit',
    title: 'Discrepancy Telemetry & 2020–2026 Temporal Overlap Matrix',
    subtitle:
      'Explore empirical discrepancy index scores (D), discovery lag, and synchronized custodial timelines.',
  },
  network: {
    plateLabel: 'Plate IV · Interactive Analytical Exhibit',
    title: '57-Node Procedural Justice Network Topology',
    subtitle:
      'Isolate 1-hop neighborhoods, filter diagnostic pathways, and trace the SPD betweenness bridge (0.0040).',
  },
};

export const ChapterViewer: React.FC<ChapterViewerProps> = ({
  chapters,
  activeChapterIndex,
  onSelectChapter,
  onOpenAnnotation,
  selectedAnnotation,
  fontSize,
  marginaliaVisible,
}) => {
  const [copiedCitation, setCopiedCitation] = useState<string | null>(null);
  const chapter = chapters[activeChapterIndex];

  const handleCopyCitation = (chap: Chapter) => {
    const citation = `Lozenich, Shane J. "Chapter ${chap.number}: ${chap.title}." In The Standard Edition of the Complete Forensic and Psychological Works: Demopocrisy, Vol. XXIV (2021–2026), edited by James Strachey and Demopocrisy Research Collective. Seattle & London: Hogarth Press, 2026.`;
    navigator.clipboard.writeText(citation);
    setCopiedCitation(chap.id);
    setTimeout(() => setCopiedCitation(null), 2500);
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

  const diagramMeta = chapter.interactiveDiagram ? DIAGRAM_META[chapter.interactiveDiagram] : null;

  const scrollToPlate = () => {
    const el = document.getElementById(`chapter-plate-${chapter.id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6">
      {/* Chapter Index Strip (Book Navigator) */}
      <div className="no-print border-b border-[#E2DDD2] pb-4 mb-8 flex items-center justify-between overflow-x-auto gap-4">
        <div className="flex items-center gap-1 sm:gap-2">
          {chapters.map((chap, idx) => (
            <button
              key={chap.id}
              onClick={() => onSelectChapter(idx)}
              className={`px-3 py-1.5 text-xs font-mono uppercase tracking-[0.04em] border transition-colors whitespace-nowrap cursor-pointer ${
                activeChapterIndex === idx
                  ? 'bg-[#141414] border-[#141414] text-[#FAF8F3] font-semibold'
                  : 'bg-[#FAF8F3] border-[#E2DDD2] text-[#6E6A61] hover:text-[#141414] hover:border-[#141414]'
              }`}
              title={chap.title}
            >
              <span>Vol. {chap.romanNumeral}</span>
              <span className="hidden md:inline ml-1.5 opacity-80">· Ch. {chap.number}</span>
              {chap.interactiveDiagram && (
                <span
                  className={`ml-1.5 text-[9px] px-1 py-0.5 ${
                    activeChapterIndex === idx
                      ? 'bg-[#C84B31] text-[#FAF8F3]'
                      : 'bg-[#FBEAE6] text-[#C84B31]'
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
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono uppercase tracking-[0.04em] text-[#141414] bg-[#FAF8F3] hover:bg-[#EBE6DC] border border-[#141414] transition-colors shrink-0 cursor-pointer"
          title="Copy scholarly bibliographic citation"
        >
          {copiedCitation === chapter.id ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#2B6E52]" />
              <span className="text-[#2B6E52] font-medium">Citation Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#785008]" />
              <span className="hidden sm:inline">Cite Chapter</span>
            </>
          )}
        </button>
      </div>

      {/* Main Grid: Reading Canvas (Center) + Marginalia Rails (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Essay Content Column */}
        <div
          className={`${
            marginaliaVisible ? 'lg:col-span-8' : 'lg:col-span-12'
          } bg-[#FAF8F3] border border-[#141414] p-6 sm:p-12 transition-all`}
        >
          {/* Running folio header */}
          <div className="flex items-center justify-between text-[11px] font-mono text-[#785008] uppercase tracking-[0.14em] border-b border-[#E2DDD2] pb-3 mb-8">
            <span className="font-semibold">The Standard Edition · Vol. XXIV</span>
            <span className="tabular-nums">
              Chapter {chapter.number} (pp. {parseInt(chapter.number, 10) * 12 + 1}–
              {parseInt(chapter.number, 10) * 12 + 14})
            </span>
          </div>

          {/* Chapter Heading Banner */}
          <div className="mb-10">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#C84B31] font-semibold mb-2">
              CHAPTER {chapter.romanNumeral}
            </div>

            <h1 className="text-2xl sm:text-4xl font-display text-[#1F4E5F] font-medium tracking-tight mb-2 leading-tight">
              {chapter.title}
            </h1>

            {chapter.germanSubtitle && (
              <p className="text-sm font-serif italic text-[#785008] mb-4">
                [{chapter.germanSubtitle}]
              </p>
            )}

            {/* Epistemic Layer Kicker (Zero-pill inline telemetry strip) */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#6E6A61] font-serif border-y border-[#E2DDD2] py-2.5 my-4">
              <span className="font-semibold text-[#1F4E5F]">Epistemic Layer:</span>
              <span className="text-[#141414]">{chapter.epistemicLayer}</span>
              <span className="text-[#785008]">·</span>
              <span className="font-semibold text-[#1F4E5F]">Annotations:</span>
              <span className="text-[#141414] tabular-nums">{chapter.marginalia.length} items recorded</span>
              {diagramMeta && (
                <>
                  <span className="text-[#785008]">·</span>
                  <button
                    type="button"
                    onClick={scrollToPlate}
                    className="no-print inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.04em] text-[#C84B31] hover:text-[#141414] underline cursor-pointer"
                  >
                    <span>{diagramMeta.plateLabel.split('·')[0].trim()}</span>
                    <ArrowDown className="w-3 h-3" />
                  </button>
                </>
              )}
            </div>

            <p className="text-base font-serif italic text-[#141414] leading-relaxed bg-[#F5F2EB] p-4 border-y border-[#E2DDD2] my-6">
              {chapter.summaryDeck}
            </p>
          </div>

          {/* Essay Body Prose */}
          <div className={`space-y-8 text-justify font-serif text-[#141414] ${getFontSizeClass()}`}>
            {chapter.sections.map((section, sIdx) => (
              <section key={sIdx} className="space-y-5">
                <h2 className="text-xl sm:text-2xl font-display text-[#1F4E5F] font-semibold tracking-tight pt-4 border-b border-[#E2DDD2] pb-2">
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
                  <div className="my-6 p-5 border border-[#141414] border-t-2 border-t-[#1F4E5F] bg-[#F5F2EB] font-serif text-[15px]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono uppercase tracking-wider font-semibold text-[#1F4E5F]">
                        {section.callout.title}
                      </span>
                      {section.callout.citation && (
                        <span className="text-xs font-mono text-[#785008] font-medium">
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
                    <p className="text-xs font-mono uppercase tracking-widest text-[#1F4E5F] font-semibold mb-2">
                      {section.table.caption}
                    </p>
                    <table className="w-full border-collapse border border-[#141414] text-xs sm:text-sm font-serif text-left">
                      <thead>
                        <tr className="bg-[#F5F2EB] border-b-[1.5px] border-[#141414]">
                          {section.table.headers.map((h, hIdx) => (
                            <th
                              key={hIdx}
                              className="p-2.5 font-semibold text-[#141414] border-r border-[#E2DDD2] last:border-r-0"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2DDD2]">
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={rIdx % 2 === 0 ? 'bg-[#FAF8F3]' : 'bg-[#F5F2EB]/70'}
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="p-2.5 text-[#141414] border-r border-[#E2DDD2] last:border-r-0 align-top"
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
            <div className="no-print mt-10 p-4 border border-[#141414] bg-[#E7EFF2]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#1F4E5F] font-semibold">
                  {diagramMeta.plateLabel}
                </div>
                <div className="font-display text-lg font-medium text-[#141414]">
                  {diagramMeta.title}
                </div>
                <p className="text-xs text-[#6E6A61]">{diagramMeta.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={scrollToPlate}
                className="px-3.5 py-2 bg-[#141414] hover:bg-[#1F4E5F] text-[#FAF8F3] font-mono text-[11px] uppercase tracking-[0.04em] flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
              >
                <span>Inspect Interactive Plate</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Pagination Controls (if no diagram below, keep inside column; if diagram below, also provide convenient nav) */}
          {!chapter.interactiveDiagram && (
            <div className="no-print flex items-center justify-between pt-10 mt-12 border-t border-[#E2DDD2]">
              <button
                onClick={() => onSelectChapter(Math.max(0, activeChapterIndex - 1))}
                disabled={activeChapterIndex === 0}
                className={`flex items-center gap-2 text-xs font-mono uppercase tracking-[0.04em] px-4 py-2 border transition-colors ${
                  activeChapterIndex === 0
                    ? 'opacity-40 cursor-not-allowed border-[#E2DDD2] text-[#6E6A61]'
                    : 'border-[#141414] text-[#141414] bg-[#FAF8F3] hover:bg-[#EBE6DC] cursor-pointer font-medium'
                }`}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Previous Chapter</span>
              </button>

              <span className="text-xs font-mono text-[#6E6A61] tabular-nums">
                Chapter {activeChapterIndex + 1} of {chapters.length}
              </span>

              <button
                onClick={() => onSelectChapter(Math.min(chapters.length - 1, activeChapterIndex + 1))}
                disabled={activeChapterIndex === chapters.length - 1}
                className={`flex items-center gap-2 text-xs font-mono uppercase tracking-[0.04em] px-4 py-2 border transition-colors ${
                  activeChapterIndex === chapters.length - 1
                    ? 'opacity-40 cursor-not-allowed border-[#E2DDD2] text-[#6E6A61]'
                    : 'border-[#141414] text-[#141414] bg-[#FAF8F3] hover:bg-[#EBE6DC] cursor-pointer font-medium'
                }`}
              >
                <span>Next Chapter</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Marginalia & Critical Notes Sidebar Column */}
        {marginaliaVisible && (
          <aside className="lg:col-span-4 space-y-5 sticky top-20">
            <div className="border border-[#141414] bg-[#FAF8F3] p-5">
              <div className="flex items-center justify-between border-b border-[#E2DDD2] pb-2 mb-4">
                <h3 className="text-xs uppercase tracking-[0.16em] font-mono font-semibold text-[#1F4E5F] flex items-center gap-2">
                  <Bookmark className="w-3.5 h-3.5 text-[#C84B31]" />
                  <span>Marginalia &amp; Apparat</span>
                </h3>
                <span className="text-[11px] font-mono text-[#785008] font-semibold tabular-nums">
                  {chapter.marginalia.length} NOTES
                </span>
              </div>

              <p className="no-print text-xs font-serif italic text-[#6E6A61] mb-4">
                Click any highlighted text in the essay or select below to inspect scholarly commentary, case citations, and Strachey editorial annotations.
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
                          ? 'border-[#1F4E5F] bg-[#E7EFF2]'
                          : 'border-[#E2DDD2] bg-[#F5F2EB]/60 hover:border-[#141414]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10.5px] font-mono text-[#785008] mb-1 font-semibold">
                        <span className="uppercase tracking-wider">{m.author}</span>
                        {m.pageRef && <span className="text-[#6E6A61]">{m.pageRef}</span>}
                      </div>

                      <div className="font-serif font-medium text-[#141414] mb-1">
                        “{m.anchorText}”
                      </div>

                      <p className="text-[#6E6A61] leading-relaxed">{m.note}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Context Card */}
            <div className="no-print border border-[#E2DDD2] bg-[#FAF8F3] p-4 text-xs font-serif text-[#141414]">
              <span className="font-semibold text-[#1F4E5F] block mb-1">Reading Method:</span>
              <span className="text-[#6E6A61]">
                Annotations in this edition follow James Strachey’s classical collation schema for Freud’s works: substantive variations, legal docket citations, and psychoanalytic interpretations are footnoted in the margins alongside the primary narrative.
              </span>
            </div>
          </aside>
        )}
      </div>

      {/* Embedded Interactive Diagram Plate inside Thesis Chapter */}
      {chapter.interactiveDiagram && (
        <div
          id={`chapter-plate-${chapter.id}`}
          className="mt-10 border border-[#141414] bg-[#F5F2EB] p-6 sm:p-8 scroll-mt-20"
        >
          {chapter.interactiveDiagram === 'motifs' && <FailureMotifsWidget embedded />}
          {chapter.interactiveDiagram === 'stratigraphy' && <StratigraphicExcavationWidget embedded />}
          {chapter.interactiveDiagram === 'telemetry' && <DiscrepancyTelemetryWidget embedded />}
          {chapter.interactiveDiagram === 'network' && <ProceduralNetworkWidget embedded />}

          {/* Chapter Pagination Footer after the Plate */}
          <div className="no-print flex items-center justify-between pt-8 mt-8 border-t border-[#141414]">
            <button
              onClick={() => {
                onSelectChapter(Math.max(0, activeChapterIndex - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={activeChapterIndex === 0}
              className={`flex items-center gap-2 text-xs font-mono uppercase tracking-[0.04em] px-4 py-2 border transition-colors ${
                activeChapterIndex === 0
                  ? 'opacity-40 cursor-not-allowed border-[#E2DDD2] text-[#6E6A61]'
                  : 'border-[#141414] text-[#141414] bg-[#FAF8F3] hover:bg-[#EBE6DC] cursor-pointer font-medium'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous Chapter</span>
            </button>

            <span className="text-xs font-mono text-[#6E6A61] tabular-nums">
              Chapter {activeChapterIndex + 1} of {chapters.length}
            </span>

            <button
              onClick={() => {
                onSelectChapter(Math.min(chapters.length - 1, activeChapterIndex + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={activeChapterIndex === chapters.length - 1}
              className={`flex items-center gap-2 text-xs font-mono uppercase tracking-[0.04em] px-4 py-2 border transition-colors ${
                activeChapterIndex === chapters.length - 1
                  ? 'opacity-40 cursor-not-allowed border-[#E2DDD2] text-[#6E6A61]'
                  : 'border-[#141414] text-[#141414] bg-[#FAF8F3] hover:bg-[#EBE6DC] cursor-pointer font-medium'
              }`}
            >
              <span>Next Chapter</span>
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
            ? 'bg-[#E7EFF2] border-[#1F4E5F] text-[#141414] font-semibold'
            : 'bg-[#E7EFF2]/60 hover:bg-[#E7EFF2] border-[#1F4E5F]/40 text-[#141414]'
        }`}
        title={`Click to read marginal note from ${match.annotation.author}`}
      >
        {matchedText}
        <sup className="ml-0.5 text-[10px] font-mono font-bold text-[#C84B31]">[n]</sup>
      </span>
    );

    cursor = match.index + match.length;
  });

  if (cursor < text.length) {
    nodes.push(text.substring(cursor));
  }

  return <>{nodes}</>;
}
