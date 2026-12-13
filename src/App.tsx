/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { EditorialTitlePage } from './components/EditorialTitlePage';
import { ChapterViewer } from './components/ChapterViewer';
import { CaseAnalysisViewer } from './components/CaseAnalysisViewer';
import { CourtFilingsPage } from './components/CourtFilingsPage';
import { StratigraphyDiagram } from './components/StratigraphyDiagram';
import { ConcordancePrecedents } from './components/ConcordancePrecedents';
import { ResearchSearchModal } from './components/ResearchSearchModal';
import { PolicyOfTruthModal } from './components/PolicyOfTruthModal';
import { AnnotationModal } from './components/AnnotationModal';
import { PrintExportModal } from './components/PrintExportModal';
import { ReadingSettingsBar } from './components/ReadingSettingsBar';
import { CHAPTERS, Annotation } from './data/thesisContent';
import { CASE_ANALYSES } from './data/caseAnalyses';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('frontispiece');
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const [activeAnalysisIndex, setActiveAnalysisIndex] = useState<number>(0);
  const [selectedFilingsDocket, setSelectedFilingsDocket] = useState<string>('all');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [initialSearchQuery, setInitialSearchQuery] = useState<string>('');
  const [isPolicyOfTruthOpen, setIsPolicyOfTruthOpen] = useState<boolean>(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState<boolean>(false);
  const [selectedAnnotation, setSelectedAnnotation] = useState<Annotation | null>(null);
  const [marginaliaVisible, setMarginaliaVisible] = useState<boolean>(true);

  // Keyboard shortcut Cmd/Ctrl + K for Research Concordance
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const handleOpenAnnotation = (anno: Annotation) => {
    setSelectedAnnotation(anno);
  };

  const handleNavigateToChapter = (chapterIndex: number) => {
    setActiveChapterIndex(chapterIndex);
    setCurrentTab('chapters');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToAnalysisByIndex = (analysisIndex: number) => {
    setActiveAnalysisIndex(analysisIndex);
    setCurrentTab('analysis');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToAnalysisByKey = (caseNumberOrKey: string) => {
    const normalized = caseNumberOrKey.replace(/\s*SEA$/i, '').trim();
    const idx = CASE_ANALYSES.findIndex(
      (a) =>
        a.caseKey === caseNumberOrKey ||
        a.caseKey === normalized ||
        a.caseNumber === caseNumberOrKey
    );
    setActiveAnalysisIndex(idx >= 0 ? idx : 0);
    setCurrentTab('analysis');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenFilingsForDocket = (caseNumberOrKey: string) => {
    const normalized =
      caseNumberOrKey === '2:26-cv-00261-TL'
        ? '2:26-cv-0026-TL'
        : caseNumberOrKey.replace(/\s*SEA$/i, '').trim();
    setSelectedFilingsDocket(normalized || 'all');
    setCurrentTab('filings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTermQuery = (term: string) => {
    setInitialSearchQuery(term);
    setIsSearchOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col font-serif bg-[#f6f6f4] text-[#222a36] transition-colors selection:bg-[#9cc4ff]/45">
      {/* Top Navigation Bar */}
      <Header
        currentTab={currentTab}
        onSelectTab={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSearch={() => {
          setInitialSearchQuery('');
          setIsSearchOpen(true);
        }}
        marginaliaCount={CHAPTERS[activeChapterIndex].marginalia.length}
      />

      {/* Reading Control Ribbon on sub-pages */}
      {currentTab !== 'frontispiece' && (
        <ReadingSettingsBar
          marginaliaVisible={marginaliaVisible}
          onToggleMarginalia={() => setMarginaliaVisible(!marginaliaVisible)}
          onPrint={() => setIsPrintModalOpen(true)}
        />
      )}

      {/* Main View Area */}
      <main className="flex-1 pb-16 min-w-0">
        {currentTab === 'frontispiece' && (
          <EditorialTitlePage
            onStartReading={() => handleNavigateToChapter(0)}
            onExploreAnalyses={() => handleNavigateToAnalysisByIndex(0)}
            onExploreFilings={() => {
              setSelectedFilingsDocket('all');
              setCurrentTab('filings');
            }}
            onOpenPolicyOfTruth={() => setIsPolicyOfTruthOpen(true)}
            marginaliaVisible={marginaliaVisible}
            onToggleMarginalia={() => setMarginaliaVisible(!marginaliaVisible)}
            onPrint={() => setIsPrintModalOpen(true)}
          />
        )}

        {currentTab === 'chapters' && (
          <ChapterViewer
            chapters={CHAPTERS}
            activeChapterIndex={activeChapterIndex}
            onSelectChapter={setActiveChapterIndex}
            onOpenAnnotation={handleOpenAnnotation}
            selectedAnnotation={selectedAnnotation}
            marginaliaVisible={marginaliaVisible}
          />
        )}

        {currentTab === 'analysis' && (
          <CaseAnalysisViewer
            activeAnalysisIndex={activeAnalysisIndex}
            onSelectAnalysis={setActiveAnalysisIndex}
            onOpenFilingsForDocket={handleOpenFilingsForDocket}
            onNavigateToChapter={handleNavigateToChapter}
            marginaliaVisible={marginaliaVisible}
          />
        )}

        {currentTab === 'filings' && (
          <CourtFilingsPage
            selectedDocket={selectedFilingsDocket}
            onSelectDocket={setSelectedFilingsDocket}
            onOpenCaseAnalysis={handleNavigateToAnalysisByKey}
          />
        )}

        {currentTab === 'stratigraphy' && <StratigraphyDiagram />}

        {currentTab === 'concordance' && (
          <ConcordancePrecedents onSelectTermQuery={handleSelectTermQuery} />
        )}
      </main>

      {/* Archival Broadsheet Footer */}
      <footer className="no-print border-t-[2px] border-[#222a36] bg-[#f6f6f4] py-9 sm:py-11 px-4 sm:px-8 text-[#222a36]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 items-start">
          {/* Column 1: Edition */}
          <div className="text-left space-y-2 min-w-0">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.12em] text-[#222a36]/60">
              Edition
            </p>
            <div className="font-sans font-semibold text-[10.5px] sm:text-[11px] tracking-[0.04em] uppercase text-[#222a36] leading-[1.45] max-w-sm">
              <p>
                THE COMPREHENSIVE AND COHERENT EDITION OF THE FORENSIC, SYSTEMIC, AND PSYCHOANALYTIC WORKS
              </p>
              <p className="mt-0.5">VOLUME I</p>
            </div>
            <p className="font-serif italic text-[12.5px] text-[#222a36]/75 pt-0.5">
              Published in the format of the Hogarth Press / James Strachey Critical Apparatus
            </p>
          </div>

          {/* Column 2: Author & Contributor */}
          <div className="text-left space-y-2 min-w-0">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.12em] text-[#222a36]/60">
              Author &amp; Contributor
            </p>
            <div className="font-sans text-[12.5px] text-[#222a36] leading-[1.55]">
              <p>Shane J. Lozenich, Author &amp; Litigant</p>
              <p>Seattle Municipal Courts &amp; King County Superior Courts</p>
            </div>
            <div className="pt-1">
              <a
                href="mailto:demopocrisyrepository@gmail.com"
                className="inline-flex items-center gap-1.5 font-sans text-[12.5px] font-medium text-[#222a36] hover:text-[#fa3636] transition-colors"
              >
                <span aria-hidden="true">→</span>
                <span className="border-b border-[#222a36] hover:border-[#fa3636] pb-[1px]">
                  Email Me
                </span>
              </a>
            </div>
          </div>

          {/* Column 3: Navigation */}
          <div className="text-left space-y-2 min-w-0">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.12em] text-[#222a36]/60">
              Navigation
            </p>
            <div className="space-y-1 font-sans text-[12.5px] text-[#222a36]">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentTab('frontispiece');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#fa3636] transition-colors cursor-pointer"
                >
                  Frontispiece
                </button>
                <span className="text-[#222a36]/55" aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentTab('chapters');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#fa3636] transition-colors cursor-pointer"
                >
                  The Monograph
                </button>
                <span className="text-[#222a36]/55" aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentTab('analysis');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#fa3636] transition-colors cursor-pointer"
                >
                  Case Analysis
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentTab('filings');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#fa3636] transition-colors cursor-pointer"
                >
                  Court Filings
                </button>
                <span className="text-[#222a36]/55" aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentTab('stratigraphy');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#fa3636] transition-colors cursor-pointer"
                >
                  Atlas
                </button>
                <span className="text-[#222a36]/55" aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => setIsPolicyOfTruthOpen(true)}
                  className="hover:text-[#fa3636] transition-colors cursor-pointer"
                >
                  Policy of Truth (Ground 0)
                </button>
              </div>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => setIsPrintModalOpen(true)}
                className="inline-flex items-center gap-1.5 font-sans text-[12.5px] font-medium text-[#222a36] hover:text-[#fa3636] transition-colors cursor-pointer"
              >
                <span aria-hidden="true">→</span>
                <span className="border-b border-[#222a36] hover:border-[#fa3636] pb-[1px]">
                  Print / Export
                </span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Search Modal */}
      <ResearchSearchModal
        isOpen={isSearchOpen}
        initialQuery={initialSearchQuery}
        onClose={() => setIsSearchOpen(false)}
        onNavigateToChapter={handleNavigateToChapter}
        onNavigateToAnalysis={handleNavigateToAnalysisByIndex}
        onNavigateToFilings={handleOpenFilingsForDocket}
      />

      {/* Policy of Truth (Ground 0) Modal */}
      <PolicyOfTruthModal
        isOpen={isPolicyOfTruthOpen}
        onClose={() => setIsPolicyOfTruthOpen(false)}
      />

      {/* Print & Export Modal */}
      <PrintExportModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        currentTab={currentTab}
        activeChapterIndex={activeChapterIndex}
      />

      {/* Individual Annotation Detail Modal */}
      <AnnotationModal
        annotation={selectedAnnotation}
        onClose={() => setSelectedAnnotation(null)}
      />
    </div>
  );
}
