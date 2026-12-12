import React, { useState } from 'react';

type SequenceMode = 'bypass' | 'constitutional';
type BypassDocketId = '658959' | '21-1-04347-2' | '22-1-04242-3';

interface BypassCaseData {
  id: BypassDocketId;
  label: string;
  court: string;
  trigger: string;
  orderAnomaly: string;
  tollDays: string;
  discoveryVoid: string;
  barkerBreaches: { prong: string; finding: string }[];
}

interface PipelineStep {
  n: string;
  t1: string;
  t2: string;
  s1: string;
  s2: string;
  barColor: string;
  labelColor: string;
}

const BYPASS_CASES: Record<BypassDocketId, BypassCaseData> = {
  '658959': {
    id: '658959',
    label: 'Case #658959 · Mar–Apr 2021',
    court: 'Seattle Municipal Court',
    trigger: 'Stand-in public defender Elizabeth Mustin raised RCW 10.77 competency at initial appearance prior to counsel consultation or verifying consensual $40 loan / amended NCO.',
    orderAnomaly: 'March 22 hearing cancelled; charges dismissed in absentia March 24 while defendant was absent and deferred into an orderless windowless-van transfer to Harborview ER.',
    tollDays: '22-day inpatient psychiatric confinement (10 days past Medicaid discharge)',
    discoveryVoid: 'No criminal complaint filed; officer dispatch anomalies & jail transfer authorization missing.',
    barkerBreaches: [
      { prong: '1. Length & Threshold', finding: 'Misdemeanor held 22 days inpatient post-dismissal without trial.' },
      { prong: '2. Reason for Shift', finding: 'Charges dismissed in absentia to bypass evidentiary review of text & loan receipts.' },
      { prong: '3. Assertion of Rights', finding: 'Declined unrepresented Mar 19 eval explicitly demanding counsel consultation first.' },
      { prong: '4. Prejudice', finding: 'Leather restraints, involuntary neuroleptics, acute dystonic spasms, and lumbar puncture.' },
    ],
  },
  '21-1-04347-2': {
    id: '21-1-04347-2',
    label: 'Case #21-1-04347-2 · 2021–2026',
    court: 'King County Superior Court',
    trigger: 'Anonymous street arrest by unbadged/camouflaged personnel (Jul 2021) followed by warrantless iPhone 11 Pro seizure.',
    orderAnomaly: 'Judge Melinda Young entered an ex parte 45-day Western State Hospital restoration order (Sept 13, 2021) with no counsel present, no open hearing, and referencing an evaluation never completed.',
    tollDays: '1,675+ days across 60+ active clerk hearings (58–200 day bed waits)',
    discoveryVoid: 'Unauthenticated digital screenshots and 3rd-party photocopy documents left untested for 4.5 years.',
    barkerBreaches: [
      { prong: '1. Length of Delay', finding: 'Over 4.5 years (July 2021 – February 2026) without a single jury trial.' },
      { prong: '2. Reason for Delay', finding: 'Ex parte restoration order & DSHS bed-wait backlogs triggering Show Cause sanctions.' },
      { prong: '3. Assertion of Rights', finding: 'Repeated pro se objections to speedy-trial tolling and rotating defense counsel.' },
      { prong: '4. Prejudice', finding: 'Years of OCRP monitoring, housing loss, and suppression of warrantless-search challenges.' },
    ],
  },
  '22-1-04242-3': {
    id: '22-1-04242-3',
    label: 'Case #22-1-04242-3 · 2022–2026',
    court: 'King County Superior Court',
    trigger: 'Decoy social-worker door knock inside key-fob SCIDpda building; uncounseled hallway interrogation; alleged threat to Governor.',
    orderAnomaly: 'September 2022 competency restoration order signed a full calendar day prior to the scheduled judicial hearing.',
    tollDays: '10 months continuous jail custody + 1,340+ days on outpatient OCRP loop',
    discoveryVoid: 'Foundational alleged voicemail audio recording, verified transcript, and call metadata NEVER produced in CrR 4.7 discovery.',
    barkerBreaches: [
      { prong: '1. Length of Delay', finding: '10 months jailed without trial + 4 years total pending felony status.' },
      { prong: '2. Reason for Delay', finding: 'Pre-signed restoration order + CrR 3.3 tolling substituting for missing corpus delicti audio.' },
      { prong: '3. Assertion of Rights', finding: 'Explicit discovery demands & CrR 8.3(b) motion to dismiss for missing voicemail evidence.' },
      { prong: '4. Prejudice', finding: 'Solitary confinement without mattress, contaminated water illness, fractured nose from cellmate assault.' },
    ],
  },
};

const BYPASS_STEPS: PipelineStep[] = [
  { n: '01', t1: 'Unverified', t2: 'Entry', s1: 'No warrant /', s2: 'decoy knock', barColor: '#222a36', labelColor: '#222a36' },
  { n: '02', t1: 'RCW 10.77', t2: 'Invoked', s1: 'Before counsel', s2: 'verification', barColor: '#fa3636', labelColor: '#fa3636' },
  { n: '03', t1: 'CrR 3.3', t2: 'Clock Tolled', s1: 'Speedy trial', s2: 'suspended', barColor: '#fa3636', labelColor: '#fa3636' },
  { n: '04', t1: 'Brady / 4.7', t2: 'Frozen', s1: 'Audio & logs', s2: 'withheld', barColor: '#fa3636', labelColor: '#fa3636' },
  { n: '05', t1: 'Ex Parte /', t2: 'Pre-Signed', s1: '45-day order', s2: 'template', barColor: '#fa3636', labelColor: '#fa3636' },
  { n: '06', t1: 'Multi-Year', t2: 'Limbo', s1: '1,300+ days /', s2: 'zero trials', barColor: '#222a36', labelColor: '#222a36' },
];

const CONSTITUTIONAL_STEPS: PipelineStep[] = [
  { n: '01', t1: 'Warrant &', t2: 'Probable Cause', s1: 'Gerstein 48-hr', s2: 'judicial review', barColor: '#9cc4ff', labelColor: '#222a36' },
  { n: '02', t1: 'Attached', t2: 'Counsel', s1: 'Rothgery /', s2: 'Gideon standard', barColor: '#9cc4ff', labelColor: '#222a36' },
  { n: '03', t1: 'CrR 4.7', t2: 'Production', s1: 'Voicemail & logs', s2: 'within 30 days', barColor: '#222a36', labelColor: '#222a36' },
  { n: '04', t1: 'Evidentiary', t2: 'Motions', s1: 'CrR 3.5 / 3.6', s2: 'suppression test', barColor: '#222a36', labelColor: '#222a36' },
  { n: '05', t1: 'Jackson', t2: 'Time Cap', s1: 'No indefinite', s2: 'custodial hold', barColor: '#9cc4ff', labelColor: '#222a36' },
  { n: '06', t1: 'Merits', t2: 'Resolution', s1: 'Jury trial or', s2: 'CrR 8.3(b)', barColor: '#222a36', labelColor: '#222a36' },
];

const DUSKY_CHECKLIST = [
  {
    id: 'speech',
    domain: 'Linear Thought & Communication',
    finding: 'Intact · Goal-Directed',
    evidence: '98-minute clinical interview demonstrated organized, coherent syntax, high engagement, and accurate memory recall.',
  },
  {
    id: 'roles',
    domain: 'Understanding of Courtroom Roles',
    finding: 'Intact · Fully Oriented',
    evidence: 'Accurately identified adversarial functions of prosecutor, defense counsel, neutral judge, and jury fact-finders.',
  },
  {
    id: 'charges',
    domain: 'Appreciation of Charges & Remedies',
    finding: 'Intact · Strategic Comprehension',
    evidence: 'Demonstrated mastery of CrR 3.3 speedy-trial mechanics, Brady/CrR 4.7 discovery defects, and plea vs. trial risks.',
  },
  {
    id: 'assist',
    domain: 'Capacity to Assist Counsel',
    finding: 'Restored · Legal Competence Met',
    evidence: 'Dr. Jamie Leavey (Feb 2026) concluded that unconventional beliefs do not impair functional capacity to mount a rational defense.',
  },
];

export const CompetencyBypassWidget: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const [seqMode, setSeqMode] = useState<SequenceMode>('bypass');
  const [selectedDocket, setSelectedDocket] = useState<BypassDocketId>('22-1-04242-3');
  const [checkedDusky, setCheckedDusky] = useState<string[]>(['speech', 'roles', 'charges', 'assist']);

  const caseData = BYPASS_CASES[selectedDocket];
  const steps = seqMode === 'bypass' ? BYPASS_STEPS : CONSTITUTIONAL_STEPS;

  const toggleDusky = (id: string) => {
    setCheckedDusky((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className={`${embedded ? '' : 'max-w-[1200px] mx-auto'} text-[#222a36]`}>
      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36] pb-2 mb-3 font-sans text-[10.5px] uppercase tracking-[0.12em] text-[#222a36]/70">
          <span>FIG 02.2 · THE RCW 10.77 COMPETENCY BYPASS &amp; DUSKY PARADOX</span>
          <span>CHAPTER II · PROCEDURAL SUBSTITUTION MODEL</span>
        </div>
        <h3 className="font-display text-[24px] sm:text-[30px] leading-[1.14] font-normal tracking-[-0.015em] text-[#222a36] mb-2">
          Competency Bypass vs. Constitutional Trial Flow
        </h3>
        <p className="text-sm text-[#222a36]/75 max-w-3xl leading-relaxed">
          Compare how invoking RCW 10.77 suspends CrR 3.3 speedy-trial clocks and freezes Brady discovery across three King County dockets—and inspect how Dr. Jamie Leavey’s February 2026 evaluation resolves the “functional delusional” paradox.
        </p>
      </div>

      {/* Mode & Docket Controls */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSeqMode('bypass')}
            className={`px-3.5 py-2 border border-[#222a36] font-sans text-[11px] uppercase tracking-[0.08em] cursor-pointer transition-colors ${
              seqMode === 'bypass'
                ? 'bg-[#fa3636] text-[#edece8] font-semibold'
                : 'bg-[#edece8] text-[#222a36] hover:bg-[#9cc4ff]/35'
            }`}
          >
            Bypass Track (RCW 10.77 Loop)
          </button>
          <button
            type="button"
            onClick={() => setSeqMode('constitutional')}
            className={`px-3.5 py-2 border border-[#222a36] font-sans text-[11px] uppercase tracking-[0.08em] cursor-pointer transition-colors ${
              seqMode === 'constitutional'
                ? 'bg-[#9cc4ff] text-[#222a36] font-semibold'
                : 'bg-[#edece8] text-[#222a36] hover:bg-[#9cc4ff]/35'
            }`}
          >
            Constitutional Baseline (CrR 3.3 / Brady)
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(BYPASS_CASES) as BypassDocketId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedDocket(id)}
              className={`px-3 py-1.5 border font-mono text-[11px] cursor-pointer transition-colors ${
                selectedDocket === id
                  ? 'bg-[#222a36] border-[#222a36] text-[#edece8] font-semibold'
                  : 'bg-[#edece8] border-[#222a36]/25 text-[#222a36]/70 hover:border-[#222a36] hover:text-[#222a36]'
              }`}
            >
              #{id}
            </button>
          ))}
        </div>
      </div>

      {/* Pipeline Diagram Container */}
      <div className="bg-[#edece8] border border-[#222a36] p-4 sm:p-5 mb-5">
        <div className="font-sans text-[10px] uppercase tracking-[0.1em] text-[#222a36]/70 mb-4 flex flex-wrap justify-between gap-2 border-b border-[#222a36]/20 pb-2.5">
          <span>
            {seqMode === 'bypass'
              ? 'Active Operational Loop: Trial Clocks & Discovery Frozen Indefinitely'
              : 'Constitutional Baseline: Prompt Probable Cause, Mandatory Discovery & Jury Trial'}
          </span>
          <span className={`font-semibold ${seqMode === 'bypass' ? 'text-[#fa3636]' : 'text-[#222a36]'}`}>
            {seqMode === 'bypass' ? 'STATUS: DUE PROCESS BYPASSED' : 'STATUS: 6TH / 14TH AMEND. COMPLIANT'}
          </span>
        </div>

        {/* Mobile Responsive Grid (< 640px) — prevents tiny zoomed text */}
        <div className="grid grid-cols-1 min-[440px]:grid-cols-2 gap-3 sm:hidden">
          {steps.map((step) => (
            <div
              key={step.n}
              className="bg-[#edece8] border border-[#222a36] flex flex-col"
            >
              <div className="h-1.5 w-full" style={{ backgroundColor: step.barColor }} />
              <div className="p-3">
                <span
                  className="block font-mono text-[10px] font-semibold mb-1"
                  style={{ color: step.labelColor }}
                >
                  STEP {step.n}
                </span>
                <div className="font-display font-normal text-base text-[#222a36] leading-snug mb-1">
                  {step.t1} {step.t2}
                </div>
                <div className="font-mono text-[10.5px] text-[#222a36]/70 leading-snug">
                  {step.s1} {step.s2}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Precision SVG (>= 640px) — 2-line wrapped text inside 144px wide cards */}
        <div className="hidden sm:block overflow-x-auto">
          <svg
            viewBox="0 0 960 156"
            className="w-full h-auto block"
            role="img"
            aria-label="Competency bypass workflow versus constitutional adjudication"
          >
            {steps.map((step, i) => {
              const x = 6 + i * 160;
              const boxW = 144;
              const arrowColor = seqMode === 'bypass' ? '#fa3636' : '#222a36';
              return (
                <g key={step.n}>
                  {i < 5 && (
                    <path
                      d={`M ${x + boxW} 76 L ${x + 157} 76 M ${x + 152} 71 L ${x + 158} 76 L ${x + 152} 81`}
                      stroke={arrowColor}
                      strokeWidth="1.6"
                      fill="none"
                    />
                  )}
                  <rect
                    x={x}
                    y={10}
                    width={boxW}
                    height="132"
                    fill="#edece8"
                    stroke="#222a36"
                    strokeWidth="1.25"
                  />
                  <rect x={x} y={10} width={boxW} height="6" fill={step.barColor} />
                  <text
                    x={x + 12}
                    y={34}
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="10"
                    fontWeight="600"
                    fill={step.labelColor}
                  >
                    STEP {step.n}
                  </text>
                  <text
                    x={x + 12}
                    y={58}
                    fontFamily="'Hedvig Letters Serif', Georgia, serif"
                    fontSize="13.5"
                    fontWeight="400"
                    fill="#222a36"
                  >
                    <tspan x={x + 12} dy="0">{step.t1}</tspan>
                    <tspan x={x + 12} dy="17">{step.t2}</tspan>
                  </text>
                  <text
                    x={x + 12}
                    y={104}
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="9.5"
                    fill="#222a36"
                    fillOpacity="0.72"
                  >
                    <tspan x={x + 12} dy="0">{step.s1}</tspan>
                    <tspan x={x + 12} dy="13">{step.s2}</tspan>
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* 2-Column Interactive Deep Dive */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Selected Docket Bypass Record + Barker 4-Prong Failure */}
        <div className="lg:col-span-7 min-w-0 bg-[#edece8] border border-[#222a36] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36]/25 pb-2.5">
            <div>
              <span className="font-sans text-[10px] uppercase tracking-[0.1em] text-[#fa3636] font-semibold block">
                {caseData.court}
              </span>
              <h4 className="font-display text-[20px] sm:text-[22px] font-normal text-[#222a36] leading-[1.2]">
                {caseData.label}
              </h4>
            </div>
            <span className="px-2.5 py-1 bg-[#9cc4ff]/35 border border-[#222a36]/35 font-mono text-[10.5px] font-semibold text-[#222a36]">
              {caseData.tollDays}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-[#edece8] border border-[#222a36]/25 p-3">
              <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#222a36]/70 font-semibold block mb-1">
                Bypass Trigger
              </span>
              <p className="text-[#222a36] leading-relaxed">{caseData.trigger}</p>
            </div>
            <div className="bg-[#edece8] border border-[#222a36]/25 p-3">
              <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#fa3636] font-semibold block mb-1">
                Procedural Order Anomaly
              </span>
              <p className="text-[#222a36] leading-relaxed">{caseData.orderAnomaly}</p>
            </div>
          </div>

          <div className="bg-[#edece8] border border-[#222a36]/25 border-l-2 border-l-[#fa3636] p-3.5 text-xs">
            <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#fa3636] font-semibold block mb-1">
              CrR 4.7 / Brady Discovery Freeze
            </span>
            <p className="text-[#222a36] leading-relaxed">{caseData.discoveryVoid}</p>
          </div>

          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.1em] text-[#222a36]/70 block mb-2">
              Barker v. Wingo (407 U.S. 514) · 4-Prong Speedy Trial Breakdown
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {caseData.barkerBreaches.map((b) => (
                <div key={b.prong} className="p-2.5 border border-[#222a36]/25 bg-[#edece8]/75 text-xs">
                  <div className="font-mono text-[10px] font-semibold text-[#fa3636] mb-0.5">
                    {b.prong}
                  </div>
                  <div className="text-[#222a36] leading-snug">{b.finding}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Dr. Jamie Leavey Feb 2026 Dusky Checklist */}
        <aside className="lg:col-span-5 min-w-0 bg-[#edece8] border border-[#222a36] p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between border-b border-[#222a36]/25 pb-2">
            <span className="font-sans text-[10.5px] uppercase tracking-[0.1em] font-semibold text-[#222a36]">
              Feb 2026 Forensic Benchmark
            </span>
            <span className="font-mono text-[11px] font-semibold text-[#fa3636] tabular-nums">
              {checkedDusky.length}/4 Verified
            </span>
          </div>

          <h4 className="font-display text-[20px] sm:text-[22px] font-normal text-[#222a36] leading-[1.2]">
            Dr. Jamie Leavey (Psy.D.) <em>Dusky</em> Competence Audit
          </h4>
          <p className="text-xs text-[#222a36]/75 leading-relaxed">
            Toggle any clinical benchmark from the 98-minute Feb 2026 DSHS evaluation demonstrating that unusual beliefs do not strip constitutional competence under <em>Dusky v. United States</em>.
          </p>

          <div className="space-y-2">
            {DUSKY_CHECKLIST.map((item) => {
              const active = checkedDusky.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleDusky(item.id)}
                  className={`w-full text-left p-3 border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#222a36] bg-[#9cc4ff]/25 border-l-2 border-l-[#222a36]'
                      : 'border-[#222a36]/25 bg-[#edece8] opacity-70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-serif font-semibold text-xs text-[#222a36]">
                      {item.domain}
                    </span>
                    <span className="font-mono text-[9.5px] uppercase text-[#222a36] font-semibold shrink-0">
                      {item.finding}
                    </span>
                  </div>
                  <p className="text-xs text-[#222a36]/75 leading-relaxed">{item.evidence}</p>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
};
