import React, { useState } from 'react';

type MetricMode = 'composite' | 'discovery' | 'custody';

interface TelemetryRecord {
  id: string;
  short: string;
  title: string;
  span: string;
  composite: number;
  portalFidelity: number;
  discovery: number;
  custody: number;
  latencyLabel: string;
  startYear: number;
  endYear: number;
  phaseType: 'custody' | 'tolling' | 'portal';
  summary: string;
  proof: string;
  pub: string;
  clerk: string;
}

const TELEMETRY_DATA: TelemetryRecord[] = [
  {
    id: '658931',
    short: '#658931 · Ghost Detention',
    title: 'Warrantless Bedroom Arrest & Permanent Non-Conviction Footprint',
    span: 'Mar 7–8, 2021 (Database Persistence: 2021–2026)',
    composite: 89,
    portalFidelity: 18,
    discovery: 92,
    custody: 76,
    latencyLabel: '1,820+ d',
    startYear: 2021.18,
    endYear: 2026.15,
    phaseType: 'portal',
    summary:
      'Dismissed "No Complaint Filed" within 24 hours of warrantless entry and device seizure, yet retained as an active law-enforcement intelligence predicate across 5 years.',
    proof:
      'Zero charging instrument or search warrant inventory exists in municipal clerk files, while SPD/WSP incident logs continue feeding downstream risk-scoring queries.',
    pub: 'Listed as closed/dismissed non-conviction event with zero active supervision.',
    clerk: 'Unpurged arrest record and unreturned personal electronics retained outside RCW 10.97.060 timelines.',
  },
  {
    id: '658959',
    short: '#658959 · Harborview CSF',
    title: 'In Absentia Dismissal & Orderless Psychiatric Transfer',
    span: 'Mar 11 – Apr 2, 2021',
    composite: 96,
    portalFidelity: 10,
    discovery: 95,
    custody: 88,
    latencyLabel: '10 d Over-Det.',
    startYear: 2021.19,
    endYear: 2021.26,
    phaseType: 'custody',
    summary:
      'Review hearing abruptly cancelled March 22; docket dismissed in absentia March 24 while subject was transported without judicial signature to Harborview ER.',
    proof:
      'Lumbar puncture panel HMC-LAB-2021-0329 (87 WBCs/µL, 95% neutrophils) contradicted speculative neurosyphilis labeling and 10-day post-discharge hold.',
    pub: 'Dismissed municipal misdemeanor; clinical admission framed as voluntary/routine care.',
    clerk: 'No transport order in King County Jail log; 10 days held past Apple Health medical discharge clearance.',
  },
  {
    id: '21-1-04347-2',
    short: '#21-1-04347-2 · Ex Parte Felony',
    title: 'Ex Parte Inpatient Restoration Order & 60+ Hearing Tolling Loop',
    span: 'Jul 23, 2021 – Feb 2026',
    composite: 94,
    portalFidelity: 12,
    discovery: 90,
    custody: 98,
    latencyLabel: '1,675 d',
    startYear: 2021.56,
    endYear: 2026.15,
    phaseType: 'tolling',
    summary:
      '45-day inpatient competency restoration signed ex parte on Sept 13, 2021 without defense counsel or completed evaluation, initiating a 4.5-year RCW 10.77 tolling cycle.',
    proof:
      'Public state lookup suppresses the docket as "Archived — No Docket Info" while Superior Court Clerk registers log 60+ active hearings and DSHS Show Cause orders.',
    pub: 'Displays "Archived — No Docket Info" on public state court portal.',
    clerk: '60+ hearings recorded; 58–200 day inpatient bed-wait delays; restored Feb 2026 by Dr. Jamie Leavey.',
  },
  {
    id: '22-1-04242-3',
    short: '#22-1-04242-3 · Voicemail Void',
    title: 'Unproduced Initiating Audio & Pre-Signed Restoration Order',
    span: 'Aug 2022 – Feb 2026',
    composite: 95,
    portalFidelity: 8,
    discovery: 99,
    custody: 94,
    latencyLabel: '1,340+ d',
    startYear: 2022.62,
    endYear: 2026.15,
    phaseType: 'tolling',
    summary:
      'Prosecution predicated on an alleged voicemail recording, transcript, and call-detail metadata never produced in discovery across more than 1,300 days.',
    proof:
      'September 2022 competency restoration order bears a judicial signature dated one full calendar day prior to the scheduled hearing on the court calendar.',
    pub: 'Public portal renders cause of action as "Cause: n/a" with stripped event descriptions.',
    clerk: 'Pre-signed order timestamped T-24h before hearing; 10-month custody window overlaps Corrections Guild CBA MOAs.',
  },
  {
    id: 'KC-IT-2020',
    short: '#KC-IT-2020 · Credential Anomaly',
    title: 'Enterprise Infrastructure & Accellion Breach Temporal Collision',
    span: 'Oct 2020 – Mar 2021',
    composite: 82,
    portalFidelity: 24,
    discovery: 84,
    custody: 65,
    latencyLabel: '155 d',
    startYear: 2020.75,
    endYear: 2021.22,
    phaseType: 'portal',
    summary:
      'Documents anomalous administrative account access, municipal 911 intake refusals, and immediate proximity to the Jan 2021 WA State Auditor Accellion data breach.',
    proof:
      'Internal IT audit headers and external claimant breach notifications align within 38 days of the first warrantless residential seizure.',
    pub: 'Treated as isolated user-reported technical complaints without forensic preservation.',
    clerk: 'Server-side authentication logs omitted from subsequent criminal discovery disclosures.',
  },
  {
    id: 'SCID-2022',
    short: '#SCID-2022 · Residential & CBA',
    title: 'SCIDpda Tenancy Disruption & Corrections Guild MOA Overlap',
    span: 'May 2022 – Jun 2023',
    composite: 84,
    portalFidelity: 22,
    discovery: 81,
    custody: 86,
    latencyLabel: '395 d',
    startYear: 2022.35,
    endYear: 2023.48,
    phaseType: 'custody',
    summary:
      'Maps housing instability and property loss in Seattle Chinatown-International District directly alongside custodial detention intervals and county labor retention agreements.',
    proof:
      'Custody bed-days between Aug 2022 and Jun 2023 coincide with emergency detention staffing bonuses and DSHS forensic bed-line allocations.',
    pub: 'Civil housing ledger separated entirely from criminal competency dockets.',
    clerk: 'Cross-referenced timestamps prove custodial holds directly triggered residential lockouts.',
  },
  {
    id: 'DSHS-WSH-23',
    short: '#DSHS-WSH-23 · Bed-Wait Contempt',
    title: 'Western State Hospital Bed-Wait & Show Cause Sanctions Chain',
    span: 'Sep 2021 – Jan 2026',
    composite: 91,
    portalFidelity: 15,
    discovery: 86,
    custody: 97,
    latencyLabel: '200 d Peak',
    startYear: 2021.7,
    endYear: 2026.05,
    phaseType: 'tolling',
    summary:
      'Quantifies cumulative jail detention spent awaiting court-ordered competency beds in violation of Trueblood v. DSHS constitutional timelines.',
    proof:
      'Superior Court issued repeated Show Cause orders threatening daily contempt fines while simultaneously tolling speedy-trial clocks against the defendant.',
    pub: 'Continuances logged neutrally as "Competency Evaluation / Restoration Pending."',
    clerk: 'Up to 200 consecutive days of pre-trial jail stasis per restoration cycle.',
  },
  {
    id: 'PRA-4256-24',
    short: '#PRA-4256-24 · PRA Silent Redaction',
    title: 'Public Records Act Installment Rolling Delays & Exemption Gaps',
    span: 'Apr 2021 – Feb 2026',
    composite: 86,
    portalFidelity: 19,
    discovery: 94,
    custody: 60,
    latencyLabel: '1,490 d',
    startYear: 2021.28,
    endYear: 2026.15,
    phaseType: 'portal',
    summary:
      'Tracks multi-year RCW 42.56 public records requests across SPD, King County DA, and DSHS marked by rolling 60-day extensions and missing exemption logs.',
    proof:
      'Over 40% of responsive CAD audio, body-worn video, and jail transfer logs were either omitted without statutory citation or closed as "no responsive records."',
    pub: 'Agency portals mark requests "Fulfilled / Closed" upon partial release.',
    clerk: 'Cross-agency Bates numbering reveals unproduced intermediate attachments.',
  },
  {
    id: 'WSP-WATCH-25',
    short: '#WSP-WATCH-25 · Extraction Bridge',
    title: 'Cross-Database Non-Conviction Predicate Propagation',
    span: 'Mar 2021 – Feb 2026',
    composite: 88,
    portalFidelity: 14,
    discovery: 89,
    custody: 82,
    latencyLabel: '1,790 d',
    startYear: 2021.18,
    endYear: 2026.15,
    phaseType: 'portal',
    summary:
      'Demonstrates how dismissed 2021 arrests propagate across municipal, county, and state databases as high-risk behavioral flags during subsequent encounters.',
    proof:
      '18:1 network outdegree asymmetry confirms dismissed arrest narratives are cited verbatim in later probable-cause affidavits.',
    pub: 'Individual dockets appear isolated and independently adjudicated.',
    clerk: 'Shared narrative blocks copied across four separate agency reporting systems.',
  },
];

export const DiscrepancyTelemetryWidget: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const [currentMetric, setCurrentMetric] = useState<MetricMode>('composite');
  const [selectedDocketId, setSelectedDocketId] = useState<string>('21-1-04347-2');

  const selected = TELEMETRY_DATA.find((d) => d.id === selectedDocketId) || TELEMETRY_DATA[2];

  const chartTitle =
    currentMetric === 'composite'
      ? 'Docket Divergence Scoring — Composite Index (0–100)'
      : currentMetric === 'discovery'
      ? 'Discovery & Primary Record Withholding Index (0–100)'
      : 'Speedy-Trial Tolling & Custodial Latency Index (0–100)';

  const badgeClass =
    selected.phaseType === 'custody'
      ? 'bg-[#222a36] text-[#f6f6f4] border-[#222a36]'
      : selected.phaseType === 'portal'
      ? 'bg-[#9cc4ff]/45 text-[#222a36] border-[#222a36]'
      : 'bg-[#fa3636] text-[#f6f6f4] border-[#222a36]';

  const rowH = 36;
  const leftPad = 195;
  const chartW = 395;

  const swimLeft = 215;
  const swimRight = 30;
  const plotW = 1120 - swimLeft - swimRight;
  const minYear = 2020.5;
  const maxYear = 2026.35;
  const yearToX = (yr: number) => swimLeft + ((yr - minYear) / (maxYear - minYear)) * plotW;

  const phaseColors: Record<TelemetryRecord['phaseType'], string> = {
    custody: '#222a36',
    tolling: '#fa3636',
    portal: '#9cc4ff',
  };

  return (
    <section className={`${embedded ? '' : 'max-w-[1200px] mx-auto'} text-[#222a36]`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36] pb-2 mb-4 font-sans text-[10.5px] uppercase tracking-[0.12em] text-[#222a36]/70">
        <span>FIG 03.1 · QUANTITATIVE &amp; TEMPORAL TELEMETRY</span>
        <span>AUDIT WINDOW: 2020–2026 · 9 DOCKETS</span>
      </div>

      <h3 className="font-display text-[26px] sm:text-[32px] leading-[1.12] font-normal tracking-[-0.015em] text-[#222a36] mb-2">
        Discrepancy Telemetry &amp; Temporal Overlap Matrix
      </h3>
      <p className="text-sm text-[#222a36]/75 max-w-2xl leading-relaxed mb-5">
        Select any docket row, metric axis, or chronological swimlane bar to quantify record-vs.-reality divergence, unproduced discovery latency, and database desynchronization windows across the 2020–2026 audit corpus.
      </p>

      {/* Controls */}
      <div className="no-print flex flex-wrap items-end justify-between gap-3 mb-5">
        <div className="flex flex-wrap gap-1.5">
          {([
            { id: 'composite', label: 'Composite Discrepancy' },
            { id: 'discovery', label: 'Discovery & Record Gap' },
            { id: 'custody', label: 'Tolling & Custody Lag' },
          ] as { id: MetricMode; label: string }[]).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setCurrentMetric(m.id)}
              className={`h-9 px-3.5 border border-[#222a36] font-sans text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                currentMetric === m.id
                  ? 'bg-[#222a36] text-[#f6f6f4]'
                  : 'bg-[#f6f6f4] text-[#222a36] hover:bg-[#9cc4ff]/35'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-1 w-full sm:w-auto min-w-0">
          <label htmlFor="telemetry-docket-select" className="font-sans text-[10px] uppercase tracking-[0.1em] text-[#222a36]/70">
            Inspected Docket Telemetry
          </label>
          <select
            id="telemetry-docket-select"
            value={selectedDocketId}
            onChange={(e) => setSelectedDocketId(e.target.value)}
            className="w-full max-w-full sm:w-auto h-9 px-3 bg-[#f6f6f4] border border-[#222a36] text-xs font-serif text-[#222a36] focus:outline-none"
          >
            {TELEMETRY_DATA.map((d) => (
              <option key={d.id} value={d.id}>
                {d.short} ({d.span.split('(')[0].trim()})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#222a36] bg-[#f6f6f4] mb-5">
        <div className="p-3 sm:p-4 border-b lg:border-b-0 border-r border-[#222a36]/25">
          <span className="block font-sans text-[10px] uppercase tracking-[0.1em] text-[#222a36]/70 mb-1">
            Mean Discrepancy Index
          </span>
          <span className="block font-display font-normal text-2xl sm:text-[32px] text-[#222a36] leading-none tabular-nums">
            88.4 / 100
          </span>
          <span className="block font-mono text-[10px] sm:text-[10.5px] text-[#fa3636] mt-1">
            ↑ +61.2 pts vs. baseline clerk norm
          </span>
        </div>
        <div className="p-3 sm:p-4 border-b lg:border-b-0 lg:border-r border-[#222a36]/25">
          <span className="block font-sans text-[10px] uppercase tracking-[0.1em] text-[#222a36]/70 mb-1">
            Unproduced Primary Evidence
          </span>
          <span className="block font-display font-normal text-2xl sm:text-[32px] text-[#222a36] leading-none tabular-nums">
            1,340+ Days
          </span>
          <span className="block font-mono text-[10px] sm:text-[10.5px] text-[#fa3636] mt-1">
            Initiating audio &amp; warrants withheld
          </span>
        </div>
        <div className="p-3 sm:p-4 border-r border-[#222a36]/25">
          <span className="block font-sans text-[10px] uppercase tracking-[0.1em] text-[#222a36]/70 mb-1">
            Dual-Memory Split Rate
          </span>
          <span className="block font-display font-normal text-2xl sm:text-[32px] text-[#222a36] leading-none tabular-nums">
            7 of 9 Dockets
          </span>
          <span className="block font-mono text-[10px] sm:text-[10.5px] text-[#fa3636] mt-1">
            Public portal vs. Clerk operational log
          </span>
        </div>
        <div className="p-3 sm:p-4">
          <span className="block font-sans text-[10px] uppercase tracking-[0.1em] text-[#222a36]/70 mb-1">
            Max Tolling / Bed-Wait Lag
          </span>
          <span className="block font-display font-normal text-2xl sm:text-[32px] text-[#222a36] leading-none tabular-nums">
            200 Days
          </span>
          <span className="block font-mono text-[10px] sm:text-[10.5px] text-[#fa3636] mt-1">
            RCW 10.77 statutory window breach
          </span>
        </div>
      </div>

      {/* Upper Split: Bar Telemetry + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start mb-5">
        <div className="lg:col-span-7 min-w-0 overflow-x-auto bg-[#f6f6f4] border border-[#222a36] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-3 border-b border-[#222a36]/25">
            <span className="font-sans text-[10.5px] uppercase tracking-[0.08em] text-[#222a36]/70">
              {chartTitle}
            </span>
            <div className="flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.06em] text-[#222a36]/70">
              <span className="flex items-center gap-1.5">
                <i className="inline-block w-2.5 h-2.5 bg-[#fa3636]" />
                Operational Audit
              </span>
              <span className="flex items-center gap-1.5">
                <i className="inline-block w-2.5 h-2.5 bg-[#9cc4ff] border border-[#222a36]" />
                Public Portal Claim
              </span>
            </div>
          </div>

          <svg viewBox="0 0 640 370" className="w-full min-w-[480px] sm:min-w-0 h-auto block" role="img" aria-label="Docket discrepancy telemetry bar comparison">
            {[0, 25, 50, 75, 100].map((tick) => {
              const x = leftPad + (tick / 100) * chartW;
              return (
                <g key={tick}>
                  <line x1={x} y1={10} x2={x} y2={338} stroke="#222a36" strokeOpacity="0.2" strokeWidth={1} />
                  <text
                    x={x}
                    y={356}
                    textAnchor="middle"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize={10}
                    fill="#222a36"
                    fillOpacity="0.7"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {TELEMETRY_DATA.map((d, idx) => {
              const y = 16 + idx * rowH;
              const isSelected = d.id === selectedDocketId;
              const auditVal = d[currentMetric];
              const portalVal = d.portalFidelity;
              const auditW = (auditVal / 100) * chartW;
              const portalW = (portalVal / 100) * chartW;

              return (
                <g
                  key={d.id}
                  onClick={() => setSelectedDocketId(d.id)}
                  className="cursor-pointer hover:opacity-90 transition-opacity"
                >
                  {isSelected && (
                    <rect
                      x={4}
                      y={y - 4}
                      width={630}
                      height={rowH - 4}
                      fill="#9cc4ff"
                      fillOpacity="0.22"
                      stroke="#fa3636"
                      strokeWidth={1.1}
                    />
                  )}
                  <text
                    x={12}
                    y={y + 15}
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize={10.5}
                    fontWeight={isSelected ? '600' : '400'}
                    fill={isSelected ? '#fa3636' : '#222a36'}
                  >
                    {d.short}
                  </text>
                  <rect x={leftPad} y={y + 2} width={auditW} height={11} fill="#fa3636" />
                  <text
                    x={leftPad + auditW + 6}
                    y={y + 11}
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize={9.5}
                    fontWeight="600"
                    fill="#222a36"
                  >
                    {auditVal}
                  </text>
                  <rect x={leftPad} y={y + 15} width={portalW} height={8} fill="#9cc4ff" stroke="#222a36" strokeWidth="0.6" />
                  <text
                    x={leftPad + portalW + 6}
                    y={y + 22}
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize={8.5}
                    fill="#222a36"
                    fillOpacity="0.7"
                  >
                    {portalVal}%
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Inspector */}
        <aside className="lg:col-span-5 min-w-0 bg-[#f6f6f4] border border-[#222a36] p-4 sm:p-5 flex flex-col gap-3.5" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`inline-block font-mono text-[10px] uppercase tracking-[0.06em] px-2 py-0.5 border font-semibold ${badgeClass}`}>
              Docket #{selected.id}
            </span>
            <span className="font-mono text-[11px] text-[#222a36]/70">{selected.span}</span>
          </div>

          <h4 className="font-display text-[22px] sm:text-[24px] font-medium text-[#222a36] leading-[1.18]">
            {selected.title}
          </h4>

          <p className="text-sm text-[#222a36]/75 leading-relaxed">
            {selected.summary}
          </p>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-[#f6f6f4] border border-[#222a36]/25 p-2.5">
              <span className="block font-sans text-[9px] uppercase tracking-[0.08em] text-[#222a36]/70">Audit Score</span>
              <strong className="block font-mono text-sm font-semibold text-[#fa3636] mt-0.5 tabular-nums">
                {selected[currentMetric]} / 100
              </strong>
            </div>
            <div className="bg-[#f6f6f4] border border-[#222a36]/25 p-2.5">
              <span className="block font-sans text-[9px] uppercase tracking-[0.08em] text-[#222a36]/70">Portal Fidelity</span>
              <strong className="block font-mono text-sm font-semibold text-[#222a36] mt-0.5 tabular-nums">
                {selected.portalFidelity}%
              </strong>
            </div>
            <div className="bg-[#f6f6f4] border border-[#222a36]/25 p-2.5">
              <span className="block font-sans text-[9px] uppercase tracking-[0.08em] text-[#222a36]/70">Latency / Lag</span>
              <strong className="block font-mono text-sm font-semibold text-[#222a36] mt-0.5 tabular-nums">
                {selected.latencyLabel}
              </strong>
            </div>
          </div>

          <div className="bg-[#f6f6f4] border border-[#222a36]/25 border-l-2 border-l-[#fa3636] p-3.5">
            <div className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#fa3636] font-semibold mb-1">
              Forensic Divergence Proof
            </div>
            <p className="text-xs sm:text-sm text-[#222a36] leading-relaxed">{selected.proof}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="bg-[#f6f6f4] border border-[#222a36]/25 p-2.5">
              <span className="block font-sans text-[9px] uppercase tracking-[0.08em] text-[#222a36]/70 mb-1">
                Public Portal Status
              </span>
              <span className="text-xs font-medium text-[#222a36]">{selected.pub}</span>
            </div>
            <div className="bg-[#f6f6f4] border border-[#222a36]/25 p-2.5">
              <span className="block font-sans text-[9px] uppercase tracking-[0.08em] text-[#222a36]/70 mb-1">
                Clerk / Lab Substrate
              </span>
              <span className="text-xs font-medium text-[#222a36]">{selected.clerk}</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Lower Full-Width Temporal Overlap Swimlane */}
      <div className="bg-[#f6f6f4] border border-[#222a36] p-4 sm:p-5 overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-3 border-b border-[#222a36]/25">
          <span className="font-sans text-[10.5px] uppercase tracking-[0.08em] text-[#222a36]/70">
            Synchronized Chronological Overlap Swimlane (2020–2026) — Click Any Docket Bar to Inspect
          </span>
          <div className="flex flex-wrap items-center gap-3 font-sans text-[10px] uppercase tracking-[0.06em] text-[#222a36]/70">
            <span className="flex items-center gap-1.5">
              <i className="inline-block w-2.5 h-2.5 bg-[#222a36]" />
              Active Custody / Enforcement
            </span>
            <span className="flex items-center gap-1.5">
              <i className="inline-block w-2.5 h-2.5 bg-[#fa3636]" />
              Tolling / Unproduced Discovery
            </span>
            <span className="flex items-center gap-1.5">
              <i className="inline-block w-2.5 h-2.5 bg-[#9cc4ff] border border-[#222a36]" />
              Portal Concealment / Archive Split
            </span>
          </div>
        </div>

        <svg
          viewBox="0 0 1120 330"
          className="w-full min-w-[680px] h-auto block"
          role="img"
          aria-label="2020 to 2026 temporal overlap swimlane"
        >
          {[2021, 2022, 2023, 2024, 2025, 2026].map((yr) => {
            const x = yearToX(yr);
            return (
              <g key={yr}>
                <line
                  x1={x}
                  y1={14}
                  x2={x}
                  y2={296}
                  stroke="#222a36"
                  strokeOpacity="0.2"
                  strokeWidth={1}
                  strokeDasharray="3,3"
                />
                <text
                  x={x}
                  y={316}
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize={10.5}
                  fill="#222a36"
                  fillOpacity="0.7"
                >
                  JAN {yr}
                </text>
              </g>
            );
          })}

          {TELEMETRY_DATA.map((d, idx) => {
            const y = 18 + idx * 30;
            const isSelected = d.id === selectedDocketId;
            const x1 = yearToX(d.startYear);
            const x2 = yearToX(d.endYear);
            const barW = Math.max(12, x2 - x1);
            const fillCol = phaseColors[d.phaseType] || '#fa3636';

            return (
              <g
                key={d.id}
                onClick={() => setSelectedDocketId(d.id)}
                className="cursor-pointer hover:opacity-90 transition-opacity"
              >
                {isSelected ? (
                  <rect
                    x={4}
                    y={y - 3}
                    width={1110}
                    height={26}
                    fill="#9cc4ff"
                    fillOpacity="0.22"
                    stroke="#fa3636"
                    strokeWidth={1}
                  />
                ) : (
                  <line x1={8} y1={y + 23} x2={1110} y2={y + 23} stroke="#222a36" strokeOpacity="0.18" strokeWidth={1} />
                )}
                <text
                  x={12}
                  y={y + 14}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize={10.5}
                  fontWeight={isSelected ? '600' : '400'}
                  fill={isSelected ? '#fa3636' : '#222a36'}
                >
                  {d.short}
                </text>
                <rect
                  x={x1}
                  y={y + 3}
                  width={barW}
                  height={14}
                  fill={fillCol}
                  stroke={d.phaseType === 'portal' ? '#222a36' : 'none'}
                  strokeWidth={d.phaseType === 'portal' ? 0.75 : 0}
                />
                <text
                  x={Math.min(x2 + 8, 1020)}
                  y={y + 13}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize={9.5}
                  fill="#222a36"
                >
                  {d.latencyLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
};
