import React, { useState } from 'react';

type StratumKey = 'surface' | 'intermediate' | 'core';
type DocketKey = '658931' | '658959' | '21-1-04347-2' | '22-1-04242-3';

interface StratumData {
  badge: string;
  badgeStyle: string;
  mods: string;
  title: string;
  desc: string;
  cases: Record<DocketKey, string>;
  pub: string;
  op: string;
}

const STRATA_CONTENT: Record<StratumKey, StratumData> = {
  surface: {
    badge: 'Tier 01 · Surface Layer (Crust)',
    badgeStyle: 'bg-[#E7EFF2] text-[#1F4E5F] border-[#1F4E5F]/30',
    mods: 'Modules 01, 02, 05, 06',
    title: 'The Headline, News Events & Environmental Context',
    desc: 'Anchors each legal docket to real-world news events, political triggers, and institutional culture at the exact moment of intervention. Employs Forensic Reconstruction and Contextual Motive Analysis to prevent viewing an arrest or eviction in a bureaucratic vacuum.',
    cases: {
      '658931':
        'Records the pandemic-era emergency posture in March 2021, SPD’s refusal to log 911 assault/stalking calls citing COVID closures, and the immediate wake of the January 2021 WA State Auditor Accellion breach exposing 1.6M+ unemployment claimants.',
      '658959':
        'Captures the March 2021 municipal policing climate three days after the 658931 no-complaint release, framing a consensual $40 loan and fenced-lot detour as a criminal theft and NCO enforcement crisis.',
      '21-1-04347-2':
        'Anchors the July 23, 2021 street arrest to post-2020 political sensitivity involving municipal executive security, UW, and Harborview Medical Center.',
      '22-1-04242-3':
        'Maps the August 2022–2026 political prosecution backdrop ("Threats to Governor") and SCIDpda residential context overlapping Corrections Guild CBA retention and wage negotiations.',
    },
    pub: 'Presents arrests, competency evaluations, and dismissals as neutral, routine public-safety administration.',
    op: 'Environmental shocks (Accellion breach, 2020 unrest, KIRO News safety interview) directly precede enforcement spikes.',
  },
  intermediate: {
    badge: 'Tier 02 · Intermediate Stratum (Mantle)',
    badgeStyle: 'bg-[#E6F2EC] text-[#2B6E52] border-[#2B6E52]/30',
    mods: 'Modules 03, 04, 07, 08',
    title: 'Anomalies, Procedural Silence & Due Process Bypass',
    desc: 'Isolates the collision zone where due process collapses—documenting missing complaints, cancelled hearings, in absentia orders, unproduced discovery, and the Dual-Memory divergence between public web portals and internal County Clerk dockets.',
    cases: {
      '658931':
        'Warrantless bedroom arrest and device seizure without Miranda warnings on March 7, followed by "No Complaint Filed" dismissal on March 8 while retaining a permanent law-enforcement arrest footprint.',
      '658959':
        'Abrupt cancellation of the March 22 review hearing, an in absentia dismissal on March 24, and an orderless windowless-van transfer from King County Jail to Harborview ER lacking any judicial signature.',
      '21-1-04347-2':
        'Ex parte 45-day inpatient restoration order signed by Judge Melinda Young on Sept 13, 2021 without counsel or completed evaluation, followed by 58–200 day DSHS bed-wait delays and Show Cause orders.',
      '22-1-04242-3':
        'Initiating voicemail recording, transcript, and call metadata never produced across 1,300+ days; Sept 2022 restoration order pre-signed one full day before the scheduled judicial hearing.',
    },
    pub: 'State lookup portal displays Case 21-1-04347-2 as "Archived — No Docket Info" and Case 22-1-04242-3 as "Cause: n/a".',
    op: 'County Clerk dockets record 60+ active hearings (Aug 2021–Feb 2026), absorbed trial dates, and DSHS Show Cause / sanctions threats.',
  },
  core: {
    badge: 'Tier 03 · Core Stratum (Bedrock)',
    badgeStyle: 'bg-[#FBEAE6] text-[#C84B31] border-[#C84B31]/30',
    mods: 'Modules 09, 10',
    title: 'Concealed Vulnerabilities, Diagnostic Loops & Reform',
    desc: 'Exposes concealed technical and structural drivers—including CSF laboratory discordance, V2K/electronic harassment pathologization, and CBA bed-line economic incentivization—and maps actionable statutory remedies yielding Cognitive Liberty and Sovereign Restitution.',
    cases: {
      '658931':
        'Exposes how non-conviction bookings persist across WSP/SPD databases as fuel for the Extraction Bridge; prescribes RCW 10.97.060 deletion, Evidence Unit property audits, and RCW 42.56 PRA enforcement.',
      '658959':
        'Exposes lumbar puncture panel HMC-LAB-2021-0329 (87 WBCs/µL, 95% neutrophils) overridden by a speculative "neurosyphilis" label and 10-day over-detention past Apple Health discharge; prescribes RCW 71.05.217 & § 1983.',
      '21-1-04347-2':
        'Exposes multi-year RCW 10.77 tolling collapsing upon Dr. Jamie Leavey’s Feb 2026 competency restoration; prescribes CrR 3.3 / State v. Hand dismissal and CrR 3.6 suppression of the iPhone 11 Pro.',
      '22-1-04242-3':
        'Exposes 10-month custody overlap with Corrections Guild CBA retention MOAs and diagnostic labeling of V2K/breach claims; prescribes CrR 4.7/Brady dismissal and Tech-Harm Forensic Intake protocols.',
    },
    pub: 'Clinical labels ("delusional themes", "in early remission") and competency continuances appear as therapeutic care.',
    op: '95% neutrophilic CSF discordance, 18:1 network outdegree asymmetry, and bed-line CBA incentives drive downward derivation.',
  },
};

export const StratigraphicExcavationWidget: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const [selectedStratum, setSelectedStratum] = useState<StratumKey>('surface');
  const [selectedCase, setSelectedCase] = useState<DocketKey>('658931');

  const data = STRATA_CONTENT[selectedStratum];

  return (
    <section className={`${embedded ? '' : 'max-w-[1200px] mx-auto'} text-[#141414]`}>
      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#141414] pb-2 mb-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6E6A61]">
          <span>FIG 01.1 · THREE-LAYER STRATIGRAPHIC MODEL</span>
          <span>FOUR AUDITED KING COUNTY DOCKETS</span>
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-normal tracking-tight text-[#141414] mb-2">
          Three-Layer Stratigraphic Excavation Model
        </h3>
        <p className="text-sm text-[#6E6A61] max-w-2xl leading-relaxed">
          Click any geological stratum or select an audited docket below to inspect how public headlines diverge from clerk registers and bedrock laboratory evidence.
        </p>
      </div>

      {/* Controls */}
      <div className="no-print flex flex-wrap items-end justify-between gap-3 mb-5">
        <div className="flex flex-wrap gap-1.5">
          {([
            { id: 'surface', label: '01 · Surface (Crust)' },
            { id: 'intermediate', label: '02 · Intermediate (Mantle)' },
            { id: 'core', label: '03 · Core (Bedrock)' },
          ] as { id: StratumKey; label: string }[]).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setSelectedStratum(btn.id)}
              className={`h-9 px-3.5 border border-[#141414] font-mono text-[11px] uppercase tracking-[0.04em] transition-colors cursor-pointer ${
                selectedStratum === btn.id
                  ? 'bg-[#141414] text-[#FAF8F3]'
                  : 'bg-[#FAF8F3] text-[#141414] hover:bg-[#EBE6DC]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="strata-case-select" className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#6E6A61]">
            Applied Docket Cross-Section
          </label>
          <select
            id="strata-case-select"
            value={selectedCase}
            onChange={(e) => setSelectedCase(e.target.value as DocketKey)}
            className="h-9 px-3 bg-[#FAF8F3] border border-[#141414] text-xs font-serif text-[#141414] focus:outline-none"
          >
            <option value="658931">Case #658931 (Mar 2021 — Ghost Detention)</option>
            <option value="658959">Case #658959 (Mar–Apr 2021 — Harborview CSF)</option>
            <option value="21-1-04347-2">Case #21-1-04347-2 (2021–2026 — Ex Parte Felony)</option>
            <option value="22-1-04242-3">Case #22-1-04242-3 (2022–2026 — Voicemail Void)</option>
          </select>
        </div>
      </div>

      {/* 2-Col Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-[#FAF8F3] border border-[#141414] p-4 sm:p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#6E6A61] mb-2.5">
            Interactive Geological Cross-Section — Click Any Layer
          </div>
          <svg
            viewBox="0 0 600 390"
            className="w-full h-auto block"
            role="img"
            aria-label="Three-layer stratigraphic excavation model"
          >
            <g
              className="cursor-pointer transition-opacity"
              style={{ opacity: selectedStratum === 'surface' ? 1 : 0.62 }}
              onClick={() => setSelectedStratum('surface')}
            >
              <rect
                x="14"
                y="14"
                width="572"
                height="104"
                fill="#E7EFF2"
                stroke="#1F4E5F"
                strokeWidth={selectedStratum === 'surface' ? 3 : 1.25}
              />
              <text x="32" y="42" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#1F4E5F">
                TIER 01 · SURFACE LAYER (CRUST)
              </text>
              <text x="32" y="68" fontFamily="Cormorant Garamond, EB Garamond, serif" fontSize="19" fontWeight="600" fill="#141414">
                The Headline, News Events &amp; Environmental Context
              </text>
              <text x="32" y="92" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill="#6E6A61">
                Modules 01, 02, 05, 06 · Forensic Reconstruction &amp; Motive Analysis
              </text>
              <rect x="466" y="30" width="102" height="24" fill="#C9A227" />
              <text x="517" y="46" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" fill="#141414">
                PUBLIC FACADE
              </text>
            </g>

            <path d="M300 122 L300 138 M294 133 L300 140 L306 133" stroke="#6E6A61" strokeWidth="1.5" fill="none" />

            <g
              className="cursor-pointer transition-opacity"
              style={{ opacity: selectedStratum === 'intermediate' ? 1 : 0.62 }}
              onClick={() => setSelectedStratum('intermediate')}
            >
              <rect
                x="14"
                y="144"
                width="572"
                height="104"
                fill="#F5E6C4"
                stroke="#785008"
                strokeWidth={selectedStratum === 'intermediate' ? 3 : 1.25}
              />
              <text x="32" y="172" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#785008">
                TIER 02 · INTERMEDIATE STRATUM (MANTLE)
              </text>
              <text x="32" y="198" fontFamily="Cormorant Garamond, EB Garamond, serif" fontSize="19" fontWeight="600" fill="#141414">
                Anomalies, Procedural Silence &amp; Due Process Bypass
              </text>
              <text x="32" y="222" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill="#6E6A61">
                Modules 03, 04, 07, 08 · Systemic Gap Analysis &amp; Dual-Memory Split
              </text>
              <rect x="458" y="160" width="110" height="24" fill="#FAF8F3" stroke="#785008" strokeWidth="1" />
              <text x="513" y="176" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" fill="#785008">
                COLLISION ZONE
              </text>
            </g>

            <path d="M300 252 L300 268 M294 263 L300 270 L306 263" stroke="#6E6A61" strokeWidth="1.5" fill="none" />

            <g
              className="cursor-pointer transition-opacity"
              style={{ opacity: selectedStratum === 'core' ? 1 : 0.62 }}
              onClick={() => setSelectedStratum('core')}
            >
              <rect
                x="14"
                y="274"
                width="572"
                height="104"
                fill="#FBEAE6"
                stroke="#C84B31"
                strokeWidth={selectedStratum === 'core' ? 3 : 1.25}
              />
              <text x="32" y="302" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#C84B31">
                TIER 03 · CORE STRATUM (BEDROCK)
              </text>
              <text x="32" y="328" fontFamily="Cormorant Garamond, EB Garamond, serif" fontSize="19" fontWeight="600" fill="#141414">
                Concealed Vulnerabilities, Diagnostic Loops &amp; Reform
              </text>
              <text x="32" y="352" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill="#6E6A61">
                Modules 09, 10 · Cognitive Liberty &amp; Sovereign Restitution
              </text>
              <rect x="458" y="290" width="110" height="24" fill="#C84B31" />
              <text x="513" y="306" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="600" fill="#FFFFFF">
                SUBSTRATE TRUTH
              </text>
            </g>
          </svg>
        </div>

        {/* Inspector */}
        <aside className="lg:col-span-5 bg-[#FAF8F3] border border-[#141414] p-5 sm:p-6 flex flex-col gap-4" aria-live="polite">
          <div className="flex items-center justify-between gap-2">
            <span className={`inline-block font-mono text-[10px] uppercase tracking-[0.06em] px-2 py-0.5 border ${data.badgeStyle}`}>
              {data.badge}
            </span>
            <span className="font-mono text-[11px] text-[#6E6A61]">{data.mods}</span>
          </div>

          <h4 className="font-display text-xl font-medium text-[#141414] leading-snug">
            {data.title}
          </h4>

          <p className="text-sm text-[#6E6A61] leading-relaxed">
            {data.desc}
          </p>

          <div className="bg-[#F5F2EB] border border-[#E2DDD2] border-t-2 border-t-[#C84B31] p-3.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#C84B31] mb-1">
              Applied Cross-Section · Case #{selectedCase}
            </div>
            <p className="text-xs sm:text-sm text-[#141414] leading-relaxed">
              {data.cases[selectedCase]}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="bg-[#F5F2EB] border border-[#E2DDD2] p-3">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.05em] text-[#6E6A61] mb-1">
                Public Portal Memory
              </span>
              <span className="text-xs font-medium text-[#141414] leading-snug block">
                {data.pub}
              </span>
            </div>
            <div className="bg-[#F5F2EB] border border-[#E2DDD2] p-3">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.05em] text-[#6E6A61] mb-1">
                Clerk Operational Memory
              </span>
              <span className="text-xs font-medium text-[#141414] leading-snug block">
                {data.op}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
