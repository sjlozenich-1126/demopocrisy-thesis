import React, { useState, useMemo, useEffect } from 'react';
import { Search, X, Filter, Copy, Check, ArrowRight } from 'lucide-react';
import { CHAPTERS, CONCORDANCE_TERMS, PRECEDENT_AUTHORITIES } from '../data/thesisContent';
import { CASE_ANALYSES } from '../data/caseAnalyses';
import { COURT_FILINGS } from '../data/courtFilings';
import { renderDemopocrisy } from '../utils/formatDemopocrisy';

interface ResearchSearchModalProps {
  isOpen: boolean;
  initialQuery?: string;
  onClose: () => void;
  onNavigateToChapter: (chapterIndex: number) => void;
  onNavigateToAnalysis: (analysisIndex: number) => void;
  onNavigateToFilings: (caseKey: string) => void;
}

export const ResearchSearchModal: React.FC<ResearchSearchModalProps> = ({
  isOpen,
  initialQuery = '',
  onClose,
  onNavigateToChapter,
  onNavigateToAnalysis,
  onNavigateToFilings,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedLayer, setSelectedLayer] = useState<string>('all');
  const [selectedForum, setSelectedForum] = useState<string>('all');
  const [copiedCitationIndex, setCopiedCitationIndex] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && initialQuery) {
      setSearchQuery(initialQuery);
    }
  }, [isOpen, initialQuery]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const items: Array<{
      id: string;
      title: string;
      source: string;
      type: 'Chapter' | 'Case Analysis' | 'Court Filing' | 'Precedent' | 'Marginalia' | 'Term';
      excerpt: string;
      layer?: string;
      score: number;
      action: () => void;
    }> = [];

    if (selectedForum === 'all') {
      CONCORDANCE_TERMS.forEach((term) => {
        if (!q || term.term.toLowerCase().includes(q) || term.definition.toLowerCase().includes(q)) {
          items.push({
            id: `term-${term.term}`,
            title: `${term.term} (${term.count} occurrences in corpus)`,
            source: `Concordance Term · ${term.category}`,
            type: 'Term',
            excerpt: term.definition,
            score: q && term.term.toLowerCase().includes(q) ? 100 : 10,
            action: () => setSearchQuery(term.term),
          });
        }
      });

      CHAPTERS.forEach((chap, cIdx) => {
        if (selectedLayer !== 'all' && !chap.epistemicLayer.toLowerCase().includes(selectedLayer.toLowerCase())) {
          return;
        }

        const matchInTitle = chap.title.toLowerCase().includes(q);
        const matchInDeck = chap.summaryDeck.toLowerCase().includes(q);

        let paragraphExcerpt = '';
        let matchInSections = false;

        for (const sec of chap.sections) {
          for (const p of sec.paragraphs) {
            if (p.toLowerCase().includes(q)) {
              matchInSections = true;
              const idx = p.toLowerCase().indexOf(q);
              const start = Math.max(0, idx - 60);
              const end = Math.min(p.length, idx + q.length + 90);
              paragraphExcerpt = (start > 0 ? '...' : '') + p.substring(start, end) + (end < p.length ? '...' : '');
              break;
            }
          }
          if (matchInSections) break;
        }

        if (!q || matchInTitle || matchInDeck || matchInSections) {
          items.push({
            id: `chap-${chap.id}`,
            title: `Chapter ${chap.number}: ${chap.title}`,
            source: `Comprehensive & Coherent Edition · Vol. I · ${chap.epistemicLayer}`,
            type: 'Chapter',
            excerpt: paragraphExcerpt || chap.summaryDeck,
            layer: chap.epistemicLayer,
            score: matchInTitle ? 90 : matchInDeck ? 70 : 40,
            action: () => {
              onNavigateToChapter(cIdx);
              onClose();
            },
          });
        }

        chap.marginalia.forEach((m) => {
          if (!q || m.anchorText.toLowerCase().includes(q) || m.note.toLowerCase().includes(q) || m.author.toLowerCase().includes(q)) {
            items.push({
              id: `m-${m.id}`,
              title: `Marginal Note: “${m.anchorText}”`,
              source: `${m.author} (${m.pageRef || 'Apparat'})`,
              type: 'Marginalia',
              excerpt: m.note,
              score: 50,
              action: () => {
                onNavigateToChapter(cIdx);
                onClose();
              },
            });
          }
        });
      });
    }

    CASE_ANALYSES.forEach((ca, idx) => {
      if (selectedLayer !== 'all') {
        const matchesLayer = ca.relatedChapterIndices.some((cIdx) =>
          CHAPTERS[cIdx]?.epistemicLayer.toLowerCase().includes(selectedLayer.toLowerCase())
        );
        if (!matchesLayer) return;
      }

      if (selectedForum !== 'all' && !ca.jurisdiction.toLowerCase().includes(selectedForum.toLowerCase())) {
        return;
      }

      const inNumber = ca.caseNumber.toLowerCase().includes(q) || ca.caseKey.toLowerCase().includes(q);
      const inTitle = ca.title.toLowerCase().includes(q);
      const inSummary = ca.executiveSummary.some((s) => s.toLowerCase().includes(q));
      const inPipeline =
        ca.operationalPipeline.toLowerCase().includes(q) ||
        ca.governingFederalPrecedents.some((p) => p.toLowerCase().includes(q)) ||
        ca.prescribedStatutoryReforms.some((r) => r.toLowerCase().includes(q));
      const inNarrative = ca.narrativeSections.some(
        (sec) =>
          sec.title.toLowerCase().includes(q) ||
          sec.paragraphs.some((p) => p.toLowerCase().includes(q))
      );
      const inTimeline = ca.timeline.some(
        (t) => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
      );

      if (!q || inNumber || inTitle || inSummary || inPipeline || inNarrative || inTimeline) {
        items.push({
          id: `analysis-${ca.id}`,
          title: `Case Analysis ${ca.caseNumber}: ${ca.title} (D = ${ca.discrepancyScore}/100)`,
          source: `${ca.jurisdiction} · ${ca.finalDisposition}`,
          type: 'Case Analysis',
          excerpt: ca.executiveSummary[0] || ca.operationalPipeline || ca.statusLine,
          score: inNumber ? 96 : inTitle ? 82 : inPipeline ? 68 : 48,
          action: () => {
            onNavigateToAnalysis(idx);
            onClose();
          },
        });
      }
    });

    if (q && selectedLayer === 'all') {
      COURT_FILINGS.forEach((doc) => {
        if (selectedForum !== 'all' && !doc.docketLabel.toLowerCase().includes(selectedForum.toLowerCase())) {
          return;
        }
        const match =
          doc.documentName.toLowerCase().includes(q) ||
          doc.caseKey.toLowerCase().includes(q) ||
          doc.docketLabel.toLowerCase().includes(q);
        if (match) {
          items.push({
            id: `filing-${doc.id}`,
            title: doc.documentName,
            source: `Court Filing · ${doc.docketLabel} (${doc.lastModified})`,
            type: 'Court Filing',
            excerpt: `Indexed PDF filing stored under ${doc.folderLabel}. Click to view inside the Court Filings repository.`,
            score: doc.documentName.toLowerCase().includes(q) ? 65 : 35,
            action: () => {
              onNavigateToFilings(doc.caseKey);
              onClose();
            },
          });
        }
      });
    }

    if (selectedForum === 'all') {
      PRECEDENT_AUTHORITIES.forEach((pr) => {
        if (!q || pr.caseName.toLowerCase().includes(q) || pr.rule.toLowerCase().includes(q) || pr.axis.toLowerCase().includes(q)) {
          items.push({
            id: `prec-${pr.caseName}`,
            title: `${pr.caseName}, ${pr.citation}`,
            source: `Constitutional Precedent · ${pr.axis}`,
            type: 'Precedent',
            excerpt: pr.rule,
            score: pr.caseName.toLowerCase().includes(q) ? 85 : 30,
            action: () => setSearchQuery(pr.caseName),
          });
        }
      });
    }

    return items.sort((a, b) => b.score - a.score);
  }, [searchQuery, selectedLayer, selectedForum, onNavigateToChapter, onNavigateToAnalysis, onNavigateToFilings, onClose]);

  const handleCopyCitation = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCitationIndex(id);
    setTimeout(() => setCopiedCitationIndex(null), 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex items-start justify-center pt-4 sm:pt-14 p-3 sm:p-4 bg-[#222a36]/55 backdrop-blur-xs">
      <div className="bg-[#f6f6f4] border border-[#222a36] w-full max-w-4xl max-h-[88vh] flex flex-col shadow-2xl overflow-hidden font-serif text-[#222a36]">
        {/* Search Header Bar */}
        <div className="p-3.5 sm:p-5 border-b border-[#222a36] bg-[#f6f6f4] flex items-center gap-2.5 sm:gap-3 min-w-0">
          <Search className="w-5 h-5 text-[#fa3636] shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search concordance, dockets, precedents, psychological mechanisms, or citations..."
            className="w-full min-w-0 bg-transparent text-sm sm:text-lg text-[#222a36] placeholder-[#222a36]/45 focus:outline-none font-serif"
            autoFocus
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="p-1 text-[#222a36]/70 hover:text-[#222a36] cursor-pointer shrink-0"
              aria-label="Clear search query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 text-[#222a36]/75 hover:text-[#222a36] ml-1 border border-[#222a36] bg-[#f6f6f4] px-2 font-mono text-[11px] cursor-pointer shrink-0"
          >
            ESC
          </button>
        </div>

        {/* Filter Controls Bar */}
        <div className="px-4 sm:px-5 py-3 border-b border-[#222a36]/25 bg-[#f6f6f4] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="text-[#222a36] font-sans text-[10.5px] uppercase tracking-[0.1em] font-semibold flex items-center gap-1 shrink-0">
              <Filter className="w-3.5 h-3.5 text-[#222a36]/70" /> Layer:
            </span>
            <select
              value={selectedLayer}
              onChange={(e) => setSelectedLayer(e.target.value)}
              className="w-full sm:w-auto max-w-full bg-[#f6f6f4] border border-[#222a36] px-2.5 py-1 text-xs font-sans text-[#222a36] focus:outline-none"
            >
              <option value="all">All 4 Epistemic Layers</option>
              <option value="Institutional">Institutional Incentive Layer</option>
              <option value="Epistemic">Epistemic / Cognitive Layer</option>
              <option value="Psychological">Psychological &amp; Cultural Force Layer</option>
              <option value="Forward">Forward Trajectory Layer</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="text-[#222a36] font-sans text-[10.5px] uppercase tracking-[0.1em] font-semibold shrink-0">Forum:</span>
            <select
              value={selectedForum}
              onChange={(e) => setSelectedForum(e.target.value)}
              className="w-full sm:w-auto max-w-full bg-[#f6f6f4] border border-[#222a36] px-2.5 py-1 text-xs font-sans text-[#222a36] focus:outline-none"
            >
              <option value="all">All Forums &amp; Apparatus</option>
              <option value="Municipal">Seattle Municipal Court</option>
              <option value="Superior">King County Superior Court</option>
              <option value="District">U.S. District Court (W.D. Wash.)</option>
            </select>
          </div>
        </div>

        {/* Suggested Quick Concordance Tags */}
        <div className="px-4 sm:px-5 py-2.5 border-b border-[#222a36]/25 bg-[#f6f6f4] overflow-x-auto whitespace-nowrap text-xs text-[#222a36]/75 flex items-center gap-2">
          <span className="font-sans font-semibold text-[10px] uppercase tracking-[0.12em] text-[#fa3636]">
            Concordance Index:
          </span>
          {CONCORDANCE_TERMS.slice(0, 6).map((term) => (
            <button
              key={term.term}
              onClick={() => setSearchQuery(term.term)}
              className="px-2 py-0.5 bg-[#f6f6f4] hover:bg-[#9cc4ff]/40 text-[#222a36] border border-[#222a36]/25 hover:border-[#222a36] font-sans text-[11px] transition-colors cursor-pointer"
            >
              {term.term}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-6 space-y-4">
          <div className="text-[10.5px] font-sans text-[#222a36]/70 uppercase tracking-[0.12em] font-semibold flex flex-wrap items-center justify-between gap-2">
            <span>{results.length} Research Entries Located</span>
            {searchQuery && <span className="break-all font-mono">Keyword: “{searchQuery}”</span>}
          </div>

          {results.length === 0 ? (
            <div className="text-center py-12 text-[#222a36]/70 font-serif">
              <p className="text-base italic">No archival entries matched your research parameters.</p>
              <p className="text-xs mt-1 text-[#fa3636]">
                Try searching for &quot;Competency&quot;, &quot;Harborview&quot;, &quot;CAD&quot;, &quot;Sell&quot;, or &quot;Discrepancy&quot;.
              </p>
            </div>
          ) : (
            results.map((item) => (
              <div
                key={item.id}
                onClick={item.action}
                className="p-3.5 sm:p-4 border border-[#222a36]/25 bg-[#f6f6f4] hover:border-[#222a36] hover:bg-[#9cc4ff]/15 transition-all cursor-pointer group"
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs font-serif mb-1">
                  <span className="px-1.5 py-0.5 text-[10px] uppercase font-sans tracking-[0.1em] bg-[#9cc4ff]/35 border border-[#222a36]/30 text-[#222a36] font-semibold">
                    {item.type}
                  </span>
                  <span className="text-[11px] font-sans text-[#222a36]/70">{item.source}</span>
                </div>

                <h4 className="font-display text-[20px] sm:text-[21px] font-medium text-[#222a36] group-hover:text-[#fa3636] transition-colors mb-1.5 leading-[1.18]">
                  {renderDemopocrisy(item.title)}
                </h4>

                <p className="text-xs sm:text-sm text-[#222a36] leading-relaxed line-clamp-2 text-left sm:text-justify">
                  {renderDemopocrisy(item.excerpt)}
                </p>

                <div className="mt-3 pt-2 border-t border-[#222a36]/20 flex items-center justify-between text-xs text-[#222a36]/70">
                  <span className="group-hover:text-[#222a36] flex items-center gap-1 font-sans text-[11px] uppercase tracking-[0.08em] font-medium">
                    <span>Inspect Entry in Text</span>
                    <ArrowRight className="w-3 h-3 text-[#fa3636]" />
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyCitation(
                        item.id,
                        `Shane J. Lozenich, "${item.title}", in Demopocrisy: The Comprehensive and Coherent Edition of the Forensic, Systemic, and Psychoanalytic Works Volume I (2026).`
                      );
                    }}
                    className="p-1 text-[#222a36] hover:text-[#fa3636] flex items-center gap-1 font-mono text-[11px] cursor-pointer"
                    title="Copy Bluebook/Chicago Citation"
                  >
                    {copiedCitationIndex === item.id ? (
                      <>
                        <Check className="w-3 h-3 text-[#222a36]" />
                        <span className="text-[#222a36] font-medium">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-[#222a36]/65" />
                        <span>Cite</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3.5 sm:p-4 bg-[#f6f6f4] border-t border-[#222a36] text-xs text-[#222a36]/75 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <strong className="text-[#222a36]">Recommended Research Query Axes:</strong> Filter by{' '}
            <em>Sell / Jackson / Riley</em> doctrines or inspect the <em>Laboratory Overrides</em> dataset.
          </div>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-1.5 bg-[#222a36] text-[#f6f6f4] font-sans text-[11px] uppercase tracking-[0.1em] hover:bg-[#fa3636] transition-colors shrink-0 cursor-pointer"
          >
            Close Search
          </button>
        </div>
      </div>
    </div>
  );
};
