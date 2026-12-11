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
import { CaseVault } from './components/CaseVault';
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
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [initialSearchQuery, setInitialSearchQuery] = useState<string>('');
  const [isPolicyOfTruthOpen, setIsPolicyOfTruthOpen] = useState<boolean>(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState<boolean>(false);
  const [selectedAnnotation, setSelectedAnnotation] = useState<Annotation | null>(null);
  const [fontSize, setFontSize] = useState<'standard' | 'scholarly' | 'archival'>('standard');
  const [marginaliaVisible, setMarginaliaVisible] = useState<boolean>(true);
  const [theme, setTheme] = useState<'paper' | 'linen' | 'night'>('paper');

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

  const handleNavigateToCase = (caseId: string) => {
    setSelectedCaseId(caseId);
    setCurrentTab('cases');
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

  const getThemeClass = () => {
    switch (theme) {
      case 'linen':
        return 'bg-[#FAF8F3] text-[#141414]';
      case 'night':
        return 'theme-night bg-[#141414] text-[#F5F2EB]';
      case 'paper':
      default:
        return 'bg-[#F5F2EB] text-[#141414]';
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-serif ${getThemeClass()} transition-colors selection:bg-[#1F4E5F]/20`}>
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

      {/* Reading Control Ribbon */}
      <ReadingSettingsBar
        fontSize={fontSize}
        onChangeFontSize={setFontSize}
        marginaliaVisible={marginaliaVisible}
        onToggleMarginalia={() => setMarginaliaVisible(!marginaliaVisible)}
        theme={theme}
        onChangeTheme={setTheme}
        onPrint={() => setIsPrintModalOpen(true)}
      />

      {/* Main View Area */}
      <main className="flex-1 pb-16">
        {currentTab === 'frontispiece' && (
          <EditorialTitlePage
            onStartReading={() => handleNavigateToChapter(0)}
            onExploreCases={() => setCurrentTab('cases')}
            onExploreAnalyses={() => handleNavigateToAnalysisByIndex(0)}
            onExploreFilings={() => {
              setSelectedFilingsDocket('all');
              setCurrentTab('filings');
            }}
            onOpenPolicyOfTruth={() => setIsPolicyOfTruthOpen(true)}
          />
        )}

        {currentTab === 'chapters' && (
          <ChapterViewer
            chapters={CHAPTERS}
            activeChapterIndex={activeChapterIndex}
            onSelectChapter={setActiveChapterIndex}
            onOpenAnnotation={handleOpenAnnotation}
            selectedAnnotation={selectedAnnotation}
            fontSize={fontSize}
            marginaliaVisible={marginaliaVisible}
          />
        )}

        {currentTab === 'analysis' && (
          <CaseAnalysisViewer
            activeAnalysisIndex={activeAnalysisIndex}
            onSelectAnalysis={setActiveAnalysisIndex}
            onOpenFilingsForDocket={handleOpenFilingsForDocket}
            onNavigateToChapter={handleNavigateToChapter}
            fontSize={fontSize}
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

        {currentTab === 'cases' && (
          <CaseVault
            selectedCaseId={selectedCaseId}
            onOpenCaseAnalysis={handleNavigateToAnalysisByKey}
            onOpenFilingsForDocket={handleOpenFilingsForDocket}
          />
        )}

        {currentTab === 'stratigraphy' && <StratigraphyDiagram />}

        {currentTab === 'concordance' && (
          <ConcordancePrecedents onSelectTermQuery={handleSelectTermQuery} />
        )}
      </main>

      {/* Archival Scholarly Footer */}
      <footer className="no-print border-t border-[#141414] bg-[#FAF8F3] py-10 px-6 text-xs font-serif text-[#6E6A61]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <p className="font-mono font-semibold text-[11px] tracking-[0.08em] uppercase text-[#1F4E5F]">
              {RESEARCH_METADATA.editionTitle}
            </p>
            <p className="text-[11px] text-[#785008]">
              Published in the format of Freud’s Standard Edition · Edited by the Demopocrisy Collective &amp; James Strachey Apparatus
            </p>
            <p className="text-[11px] font-mono text-[#6E6A61] tabular-nums">
              Dataset Mean Discrepancy Score: D̄ = {RESEARCH_METADATA.meanDiscrepancy}/100 · 9 Case Analyses · 150 Court Filings (2021–2026)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#6E6A61]">
            <button
              onClick={() => setCurrentTab('frontispiece')}
              className="hover:text-[#C84B31] underline cursor-pointer"
            >
              Frontispiece
            </button>
            <button
              onClick={() => setCurrentTab('chapters')}
              className="hover:text-[#C84B31] underline cursor-pointer"
            >
              The Monograph
            </button>
            <button
              onClick={() => setCurrentTab('analysis')}
              className="hover:text-[#C84B31] underline cursor-pointer"
            >
              Case Analysis
            </button>
            <button
              onClick={() => setCurrentTab('filings')}
              className="hover:text-[#C84B31] underline cursor-pointer"
            >
              Court Filings
            </button>
            <button
              onClick={() => setCurrentTab('cases')}
              className="hover:text-[#C84B31] underline cursor-pointer"
            >
              Case Vault
            </button>
            <button
              onClick={() => setCurrentTab('stratigraphy')}
              className="hover:text-[#C84B31] underline cursor-pointer"
            >
              Atlas
            </button>
            <button
              onClick={() => setIsPolicyOfTruthOpen(true)}
              className="hover:text-[#C84B31] underline cursor-pointer"
            >
              Policy of Truth (#ABD822)
            </button>
            <button
              onClick={() => setIsPrintModalOpen(true)}
              className="hover:text-[#C84B31] underline cursor-pointer"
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
        onNavigateToCase={handleNavigateToCase}
        onNavigateToAnalysis={handleNavigateToAnalysisByIndex}
        onNavigateToFilings={handleOpenFilingsForDocket}
      />

      {/* Policy of Truth (#ABD822) Modal */}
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
