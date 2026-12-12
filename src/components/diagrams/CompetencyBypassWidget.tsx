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

  const toggleDusky = (id: string) => {
    setCheckedDusky((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className={`${embedded ? '' : 'max-w-[1200px] mx-auto'} text-[#141414]`}>
      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#141414] pb-2 mb-3 font-sans text-[10.5px] uppercase tracking-[0.12em] text-[#5E5B55]">
          <span>FIG 02.2 · THE RCW 10.77 COMPETENCY BYPASS &amp; DUSKY PARADOX</span>
          <span>CHAPTER II · PROCEDURAL SUBSTITUTION MODEL</span>
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-normal tracking-tight text-[#141414] mb-2">
          Competency Bypass vs. Constitutional Trial Flow
        </h3>
        <p className="text-sm text-[#5E5B55] max-w-3xl leading-relaxed">
          Compare how invoking RCW 10.77 suspends CrR 3.3 speedy-trial clocks and freezes Brady discovery across three King County dockets—and inspect how Dr. Jamie Leavey’s February 2026 evaluation resolves the “functional delusional” paradox.
        </p>
      </div>

      {/* Mode & Docket Controls */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSeqMode('bypass')}
            className={`px-3.5 py-2 border border-[#141414] font-sans text-[11px] uppercase tracking-[0.08em] cursor-pointer transition-colors ${
              seqMode === 'bypass'
                ? 'bg-[#7A1F1F] text-[#F4F1EA] font-semibold'
                : 'bg-[#FAF8F4] text-[#141414] hover:bg-[#ECE8DD]'
            }`}
          >
            Bypass Track (RCW 10.77 Loop)
          </button>
          <button
            type="button"
            onClick={() => setSeqMode('constitutional')}
            className={`px-3.5 py-2 border border-[#141414] font-sans text-[11px] uppercase tracking-[0.08em] cursor-pointer transition-colors ${
              seqMode === 'constitutional'
                ? 'bg-[#141414] text-[#F4F1EA] font-semibold'
                : 'bg-[#FAF8F4] text-[#141414] hover:bg-[#ECE8DD]'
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
                  ? 'bg-[#141414] border-[#141414] text-[#F4F1EA] font-semibold'
                  : 'bg-[#FAF8F4] border-[#D9D4C7] text-[#5E5B55] hover:border-[#141414] hover:text-[#141414]'
              }`}
            >
              #{id}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Pipeline Diagram */}
      <div className="bg-[#FAF8F4] border border-[#141414] p-4 sm:p-5 mb-5 overflow-x-auto">
        <div className="font-sans text-[10px] uppercase tracking-[0.1em] text-[#5E5B55] mb-3 flex flex-wrap justify-between gap-2">
          <span>
            {seqMode === 'bypass'
              ? 'Active Operational Loop: Trial Clocks & Discovery Frozen Indefinitely'
              : 'Constitutional Baseline: Prompt Probable Cause, Mandatory Discovery & Jury Trial'}
          </span>
          <span className={`font-semibold ${seqMode === 'bypass' ? 'text-[#7A1F1F]' : 'text-[#141414]'}`}>
            {seqMode === 'bypass' ? 'STATUS: DUE PROCESS BYPASSED' : 'STATUS: 6TH / 14TH AMEND. COMPLIANT'}
          </span>
        </div>

        <svg
          viewBox="0 0 920 150"
          className="w-full min-w-[660px] h-auto block"
          role="img"
          aria-label="Competency bypass workflow versus constitutional adjudication"
        >
          {(seqMode === 'bypass'
            ? [
                { n: '01', t: 'Unverified Entry', s: 'No warrant / decoy', c: '#5E5B55' },
                { n: '02', t: 'RCW 10.77 Invoked', s: 'Before counsel check', c: '#7A1F1F' },
                { n: '03', t: 'CrR 3.3 Clock Tolled', s: 'Speedy trial paused', c: '#7A1F1F' },
                { n: '04', t: 'Brady Frozen', s: 'Audio / logs withheld', c: '#35332F' },
                { n: '05', t: 'Ex Parte / Pre-Sign', s: '45d order template', c: '#7A1F1F' },
                { n: '06', t: 'Multi-Year Limbo', s: '1,300+ d / 0 trials', c: '#141414' },
              ]
            : [
                { n: '01', t: 'Warrant & Probable Cause', s: 'Gerstein 48-hr check', c: '#141414' },
                { n: '02', t: 'Attached Counsel', s: 'Rothgery / Gideon', c: '#141414' },
                { n: '03', t: 'CrR 4.7 Production', s: 'Voicemail & logs @ 30d', c: '#35332F' },
                { n: '04', t: 'Evidentiary Motions', s: 'CrR 3.5 / 3.6 testing', c: '#35332F' },
                { n: '05', t: 'Jackson Time Cap', s: 'No indefinite holds', c: '#5E5B55' },
                { n: '06', t: 'Merits Resolution', s: 'Trial or CrR 8.3(b)', c: '#141414' },
              ]
          ).map((step, i) => {
            const x = 10 + i * 152;
            return (
              <g key={step.n}>
                {i < 5 && (
                  <path
                    d={`M ${x + 136} 68 L ${x + 150} 68 M ${x + 145} 63 L ${x + 151} 68 L ${x + 145} 73`}
                    stroke={seqMode === 'bypass' ? '#7A1F1F' : '#141414'}
                    strokeWidth="1.6"
                    fill="none"
                  />
                )}
                <rect
                  x={x}
                  y={22}
                  width="136"
                  height="92"
                  fill="#F4F1EA"
                  stroke="#141414"
                  strokeWidth="1.2"
                />
                <rect x={x} y={22} width="136" height="5" fill={step.c} />
                <text
                  x={x + 10}
                  y={44}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="10"
                  fontWeight="600"
                  fill={step.c}
                >
                  STEP {step.n}
                </text>
                <text
                  x={x + 10}
                  y={66}
                  fontFamily="Newsreader, Georgia, serif"
                  fontSize="14.5"
                  fontWeight="600"
                  fill="#141414"
                >
                  {step.t}
                </text>
                <text
                  x={x + 10}
                  y={90}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="9.5"
                  fill="#5E5B55"
                >
                  {step.s}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* 2-Column Interactive Deep Dive */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Selected Docket Bypass Record + Barker 4-Prong Failure */}
        <div className="lg:col-span-7 min-w-0 bg-[#FAF8F4] border border-[#141414] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9D4C7] pb-2.5">
            <div>
              <span className="font-sans text-[10px] uppercase tracking-[0.1em] text-[#7A1F1F] font-semibold block">
                {caseData.court}
              </span>
              <h4 className="font-display text-xl font-normal text-[#141414]">
                {caseData.label}
              </h4>
            </div>
            <span className="px-2.5 py-1 bg-[#EFE3DF] border border-[#7A1F1F]/35 font-mono text-[10.5px] font-semibold text-[#7A1F1F]">
              {caseData.tollDays}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-[#F4F1EA] border border-[#D9D4C7] p-3">
              <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#5E5B55] font-semibold block mb-1">
                Bypass Trigger
              </span>
              <p className="text-[#141414] leading-relaxed">{caseData.trigger}</p>
            </div>
            <div className="bg-[#F4F1EA] border border-[#D9D4C7] p-3">
              <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#7A1F1F] font-semibold block mb-1">
                Procedural Order Anomaly
              </span>
              <p className="text-[#141414] leading-relaxed">{caseData.orderAnomaly}</p>
            </div>
          </div>

          <div className="bg-[#F4F1EA] border border-[#D9D4C7] border-l-2 border-l-[#7A1F1F] p-3.5 text-xs">
            <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#7A1F1F] font-semibold block mb-1">
              CrR 4.7 / Brady Discovery Freeze
            </span>
            <p className="text-[#141414] leading-relaxed">{caseData.discoveryVoid}</p>
          </div>

          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.1em] text-[#5E5B55] block mb-2">
              Barker v. Wingo (407 U.S. 514) · 4-Prong Speedy Trial Breakdown
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {caseData.barkerBreaches.map((b) => (
                <div key={b.prong} className="p-2.5 border border-[#D9D4C7] bg-[#F4F1EA]/75 text-xs">
                  <div className="font-mono text-[10px] font-semibold text-[#7A1F1F] mb-0.5">
                    {b.prong}
                  </div>
                  <div className="text-[#141414] leading-snug">{b.finding}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Dr. Jamie Leavey Feb 2026 Dusky Checklist */}
        <aside className="lg:col-span-5 min-w-0 bg-[#FAF8F4] border border-[#141414] p-5 space-y-3.5">
          <div className="flex items-center justify-between border-b border-[#D9D4C7] pb-2">
            <span className="font-sans text-[10.5px] uppercase tracking-[0.1em] font-semibold text-[#141414]">
              Feb 2026 Forensic Benchmark
            </span>
            <span className="font-mono text-[11px] font-semibold text-[#7A1F1F] tabular-nums">
              {checkedDusky.length}/4 Verified
            </span>
          </div>

          <h4 className="font-display text-xl font-normal text-[#141414] leading-snug">
            Dr. Jamie Leavey (Psy.D.) <em>Dusky</em> Competence Audit
          </h4>
          <p className="text-xs text-[#5E5B55] leading-relaxed">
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
                      ? 'border-[#141414] bg-[#ECE8DD] border-l-2 border-l-[#141414]'
                      : 'border-[#D9D4C7] bg-[#F4F1EA] opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-serif font-semibold text-xs text-[#141414]">
                      {item.domain}
                    </span>
                    <span className="font-mono text-[9.5px] uppercase text-[#141414] font-semibold shrink-0">
                      {item.finding}
                    </span>
                  </div>
                  <p className="text-xs text-[#5E5B55] leading-relaxed">{item.evidence}</p>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
};
