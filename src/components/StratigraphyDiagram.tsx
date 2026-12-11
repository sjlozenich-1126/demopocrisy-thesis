import React, { useState } from 'react';
import { Layers, Network, Grid3X3, BarChart3 } from 'lucide-react';
import { StratigraphicExcavationWidget } from './diagrams/StratigraphicExcavationWidget';
import { ProceduralNetworkWidget } from './diagrams/ProceduralNetworkWidget';
import { FailureMotifsWidget } from './diagrams/FailureMotifsWidget';
import { DiscrepancyTelemetryWidget } from './diagrams/DiscrepancyTelemetryWidget';

type AtlasTab = 'stratigraphy' | 'network' | 'motifs' | 'telemetry';

export const StratigraphyDiagram: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AtlasTab>('stratigraphy');

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 font-serif text-[#141414]">
      {/* Title */}
      <div className="border-b border-[#141414] pb-6 mb-8">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C84B31] font-semibold mb-2">
          Interactive Analytical Atlas · Four Empirical Plates (2020–2026)
        </p>
        <h1 className="text-2xl sm:text-4xl font-display text-[#1F4E5F] font-medium tracking-tight mb-3">
          Stratigraphy, Network Topology, Failure Motifs &amp; Telemetry
        </h1>
        <p className="text-sm italic text-[#6E6A61] max-w-3xl leading-relaxed">
          All four forensic visualization instruments embedded in the Standard Edition monograph—accessible together here for cross-docket inspection, topological filtering, and quantitative latency auditing.
        </p>
      </div>

      {/* Plate Switcher */}
      <div className="no-print flex flex-wrap items-center gap-2 mb-8 border-b border-[#E2DDD2] pb-4">
        <button
          type="button"
          onClick={() => setActiveTab('stratigraphy')}
          className={`flex items-center gap-2 px-4 py-2.5 border font-mono text-[11px] uppercase tracking-[0.04em] transition-colors cursor-pointer ${
            activeTab === 'stratigraphy'
              ? 'bg-[#141414] border-[#141414] text-[#FAF8F3] font-semibold'
              : 'bg-[#FAF8F3] border-[#141414] text-[#141414] hover:bg-[#EBE6DC]'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Plate I · Stratigraphic Excavation (Ch. III)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('network')}
          className={`flex items-center gap-2 px-4 py-2.5 border font-mono text-[11px] uppercase tracking-[0.04em] transition-colors cursor-pointer ${
            activeTab === 'network'
              ? 'bg-[#141414] border-[#141414] text-[#FAF8F3] font-semibold'
              : 'bg-[#FAF8F3] border-[#141414] text-[#141414] hover:bg-[#EBE6DC]'
          }`}
        >
          <Network className="w-3.5 h-3.5" />
          <span>Plate II · 57-Node Justice Network (Ch. VII)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('motifs')}
          className={`flex items-center gap-2 px-4 py-2.5 border font-mono text-[11px] uppercase tracking-[0.04em] transition-colors cursor-pointer ${
            activeTab === 'motifs'
              ? 'bg-[#141414] border-[#141414] text-[#FAF8F3] font-semibold'
              : 'bg-[#FAF8F3] border-[#141414] text-[#141414] hover:bg-[#EBE6DC]'
          }`}
        >
          <Grid3X3 className="w-3.5 h-3.5" />
          <span>Plate III · Failure Motifs Matrix (Ch. I)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('telemetry')}
          className={`flex items-center gap-2 px-4 py-2.5 border font-mono text-[11px] uppercase tracking-[0.04em] transition-colors cursor-pointer ${
            activeTab === 'telemetry'
              ? 'bg-[#141414] border-[#141414] text-[#FAF8F3] font-semibold'
              : 'bg-[#FAF8F3] border-[#141414] text-[#141414] hover:bg-[#EBE6DC]'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Plate IV · Discrepancy Telemetry (Ch. IV)</span>
        </button>
      </div>

      {/* Active Plate Content */}
      <div className="bg-[#F5F2EB]">
        {activeTab === 'stratigraphy' && <StratigraphicExcavationWidget embedded />}
        {activeTab === 'network' && <ProceduralNetworkWidget embedded />}
        {activeTab === 'motifs' && <FailureMotifsWidget embedded />}
        {activeTab === 'telemetry' && <DiscrepancyTelemetryWidget embedded />}
      </div>
    </div>
  );
};
