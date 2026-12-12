import React, { useState } from 'react';
import {
  Grid3X3,
  GitBranch,
  Layers,
  BarChart3,
  Scale,
  FlaskConical,
  Network,
  Compass,
} from 'lucide-react';
import { FailureMotifsWidget } from './diagrams/FailureMotifsWidget';
import { CompetencyBypassWidget } from './diagrams/CompetencyBypassWidget';
import { StratigraphicExcavationWidget } from './diagrams/StratigraphicExcavationWidget';
import { DiscrepancyTelemetryWidget } from './diagrams/DiscrepancyTelemetryWidget';
import { ConstitutionalRuptureWidget } from './diagrams/ConstitutionalRuptureWidget';
import { ForensicLabAuditWidget } from './diagrams/ForensicLabAuditWidget';
import { ProceduralNetworkWidget } from './diagrams/ProceduralNetworkWidget';
import { SovereignReclamationWidget } from './diagrams/SovereignReclamationWidget';

type AtlasTab =
  | 'motifs'
  | 'bypass'
  | 'stratigraphy'
  | 'telemetry'
  | 'jurisprudence'
  | 'labAudit'
  | 'network'
  | 'reclamation';

const ATLAS_TABS: { id: AtlasTab; label: string; icon: React.ReactNode }[] = [
  { id: 'motifs', label: 'Plate I · Failure Motifs (Ch. I)', icon: <Grid3X3 className="w-3.5 h-3.5" /> },
  { id: 'bypass', label: 'Plate II · Competency Bypass (Ch. II)', icon: <GitBranch className="w-3.5 h-3.5" /> },
  { id: 'stratigraphy', label: 'Plate III · Stratigraphy (Ch. III)', icon: <Layers className="w-3.5 h-3.5" /> },
  { id: 'telemetry', label: 'Plate IV · Telemetry (Ch. IV)', icon: <BarChart3 className="w-3.5 h-3.5" /> },
  { id: 'jurisprudence', label: 'Plate V · Jurisprudence (Ch. V)', icon: <Scale className="w-3.5 h-3.5" /> },
  { id: 'labAudit', label: 'Plate VI · CSF Lab Audit (Ch. VI)', icon: <FlaskConical className="w-3.5 h-3.5" /> },
  { id: 'network', label: 'Plate VII · 57-Node Graph (Ch. VII)', icon: <Network className="w-3.5 h-3.5" /> },
  { id: 'reclamation', label: 'Plate VIII · Z-Axis Volume (Ch. VIII)', icon: <Compass className="w-3.5 h-3.5" /> },
];

export const StratigraphyDiagram: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AtlasTab>('stratigraphy');

  return (
    <div className="max-w-7xl mx-auto py-6 sm:py-10 px-4 sm:px-6 font-serif text-[#222a36]">
      {/* Title */}
      <div className="border-b border-[#222a36] pb-6 mb-6 sm:mb-8">
        <p className="text-[11px] font-sans uppercase tracking-[0.12em] text-[#fa3636] font-semibold mb-2">
          Interactive Analytical Atlas · Eight Empirical Plates (2020–2026)
        </p>
        <h1 className="text-[28px] sm:text-[36px] lg:text-[42px] font-display text-[#222a36] font-normal tracking-[-0.015em] leading-[1.12] mb-3">
          Stratigraphy, Competency Bypass, Jurisprudence, Lab Audit &amp; Telemetry
        </h1>
        <p className="text-sm sm:text-base italic text-[#222a36]/70 max-w-3xl leading-relaxed">
          All eight forensic visualization instruments embedded across Chapters I–VIII of the Comprehensive and Coherent Edition Volume I—accessible together here for cross-docket inspection, topological filtering, and quantitative auditing.
        </p>
      </div>

      {/* Plate Switcher */}
      <div className="no-print flex flex-wrap items-center gap-2 mb-6 sm:mb-8 border-b border-[#222a36]/25 pb-4">
        {ATLAS_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-3 sm:px-3.5 py-2 border font-sans text-[11px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#222a36] border-[#222a36] text-[#edece8] font-medium'
                : 'bg-[#edece8] border-[#222a36]/25 text-[#222a36]/75 hover:text-[#222a36] hover:border-[#222a36]'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Active Plate Content */}
      <div className="bg-[#edece8] border border-[#222a36]/30 border-t-[2px] border-t-[#222a36] p-4 sm:p-7">
        {activeTab === 'motifs' && <FailureMotifsWidget embedded />}
        {activeTab === 'bypass' && <CompetencyBypassWidget embedded />}
        {activeTab === 'stratigraphy' && <StratigraphicExcavationWidget embedded />}
        {activeTab === 'telemetry' && <DiscrepancyTelemetryWidget embedded />}
        {activeTab === 'jurisprudence' && <ConstitutionalRuptureWidget embedded />}
        {activeTab === 'labAudit' && <ForensicLabAuditWidget embedded />}
        {activeTab === 'network' && <ProceduralNetworkWidget embedded />}
        {activeTab === 'reclamation' && <SovereignReclamationWidget embedded />}
      </div>
    </div>
  );
};
