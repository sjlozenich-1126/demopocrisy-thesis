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
import { CHAPTERS, Annotation, RESEARCH_METADATA } from './data/thesisContent';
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
      <footer className="no-print border-t-[2px] border-[#222a36] bg-[#f6f6f4] py-8 sm:py-10 px-4 sm:px-8 text-xs font-serif text-[#222a36]/75">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 text-left w-full md:w-auto">
            <p className="font-sans font-semibold text-[9.5px] sm:text-[10px] tracking-[0.06em] uppercase text-[#222a36] leading-snug">
              {RESEARCH_METADATA.editionTitle} Volume I
            </p>
            <p className="text-[12px] italic text-[#222a36]/70">
              Published in the format of the Hogarth Press / James Strachey Critical Apparatus
            </p>
            <p className="text-[11px] font-mono text-[#222a36]/75 tabular-nums">
              Dataset Mean Discrepancy Score: <span className="text-[#fa3636] font-semibold">D̄ = {RESEARCH_METADATA.meanDiscrepancy}</span>/100 · 9 Case Analyses · 150 Court Filings (2021–2026)
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-start md:justify-end gap-x-4 gap-y-2.5 font-sans text-[12px] font-medium text-[#222a36]/75 w-full md:w-auto">
            <button
              onClick={() => setCurrentTab('frontispiece')}
              className="hover:text-[#fa3636] border-b border-transparent hover:border-[#fa3636] transition-colors cursor-pointer"
            >
              Frontispiece
            </button>
            <button
              onClick={() => setCurrentTab('chapters')}
              className="hover:text-[#fa3636] border-b border-transparent hover:border-[#fa3636] transition-colors cursor-pointer"
            >
              The Monograph
            </button>
            <button
              onClick={() => setCurrentTab('analysis')}
              className="hover:text-[#fa3636] border-b border-transparent hover:border-[#fa3636] transition-colors cursor-pointer"
            >
              Case Analysis
            </button>
            <button
              onClick={() => setCurrentTab('filings')}
              className="hover:text-[#fa3636] border-b border-transparent hover:border-[#fa3636] transition-colors cursor-pointer"
            >
              Court Filings
            </button>
            <button
              onClick={() => setCurrentTab('stratigraphy')}
              className="hover:text-[#fa3636] border-b border-transparent hover:border-[#fa3636] transition-colors cursor-pointer"
            >
              Atlas
            </button>
            <button
              onClick={() => setIsPolicyOfTruthOpen(true)}
              className="hover:text-[#fa3636] border-b border-transparent hover:border-[#fa3636] transition-colors cursor-pointer"
            >
              Policy of Truth (Ground 0)
            </button>
            <button
              onClick={() => setIsPrintModalOpen(true)}
              className="hover:text-[#fa3636] border-b border-transparent hover:border-[#fa3636] transition-colors cursor-pointer"
            >
              Print / Export
            </button>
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
