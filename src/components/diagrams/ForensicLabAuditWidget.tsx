import React, { useState } from 'react';

type LabViewMode = 'recorded' | 'baseline';
type InflationId = 'neurosyphilis' | 'sepsis' | 'psychosis' | 'medication';

interface InflationItem {
  id: InflationId;
  title: string;
  clinicalClaim: string;
  objectiveRecord: string;
  legalEffect: string;
}

const DIAGNOSTIC_INFLATION: InflationItem[] = [
  {
    id: 'neurosyphilis',
    title: '1. Neurosyphilis Diagnostic Claim',
    clinicalClaim: 'Positive CSF VDRL 1:4 & reactive FTA-ABS used to justify a 2-week IV penicillin regimen.',
    objectiveRecord: 'HMC-LAB-2021-0329 shows 87 WBC/µL with 95% neutrophils + normal glucose (62 mg/dL); lab explicitly warned antibodies may reflect blood contamination.',
    legalEffect: 'Contradicts classical lymphocytic neurosyphilis (>80% lymphocytes); medical crisis framed as grave systemic deterioration.',
  },
  {
    id: 'sepsis',
    title: '2. Sepsis Diagnostic Label',
    clinicalClaim: 'Sepsis code assigned during inpatient psychiatric/medical evaluation to escalate acuity.',
    objectiveRecord: 'Zero evidence of multi-organ dysfunction, blood cultures negative, and Varicella, HSV-1/2, TB, and AFB PCR panels all tested negative.',
    legalEffect: 'Inflated hospital billing acuity while keeping the dismissed municipal defendant confined past Medicaid discharge authorization.',
  },
  {
    id: 'psychosis',
    title: '3. Psychosis Diagnostic Framing',
    clinicalClaim: 'Unspecified psychosis / delusional framing applied despite defendant presenting valid legal/loan explanations.',
    objectiveRecord: 'Assigned without an independent structured psychiatric evaluation, toxicology screen, or verification of the consensual $40 food loan.',
    legalEffect: 'Immediately relayed back into court files under Epistemic Inversion to sustain incompetency assumptions across subsequent dockets.',
  },
  {
    id: 'medication',
    title: '4. Forced Antipsychotics & Dystonia',
    clinicalClaim: 'Coercive Haloperidol and Risperdal injections framed as therapeutic stabilization inside Harborview.',
    objectiveRecord: 'Zero emergency dangerousness documented and zero RCW 71.05.217 petition; triggered acute dystonic jaw/neck spasms requiring Cogentin rescue.',
    legalEffect: 'Violated Fourteenth Amendment bodily integrity baselines (Washington v. Harper / Sell) without judicial authorization.',
  },
];

const HOLD_DAYS = [
  {
    day: 'Day 01 · Mar 24, 2021',
    title: 'Orderless Jail-to-ER Transfer & Leather Restraints',
    status: 'Unauthorized Hold',
    detail: 'Charges dismissed in absentia in SMC Case #658959; released in street clothes then handcuffed into a windowless van without judicial order.',
  },
  {
    day: 'Day 05 · Mar 29, 2021',
    title: 'Lumbar Puncture HMC-LAB-2021-0329 & Dystonic Spasms',
    status: 'Lab / Pharm Crisis',
    detail: '95% neutrophilic CSF tap performed alongside coerced Haloperidol/Risperdal, provoking violent muscular/jaw dystonia requiring Cogentin.',
  },
  {
    day: 'Day 12 · Apr 5, 2021',
    title: 'Apple Health (Medicaid) Medical Non-Necessity Determination',
    status: 'Clearance Issued',
    detail: 'Washington Medicaid formal utilization review determined ongoing inpatient psychiatric hospitalization was medically unnecessary.',
  },
  {
    day: 'Days 13–22 · Apr 6–15, 2021',
    title: '10-Day Post-Clearance Over-Detention',
    status: 'Custodial Excess',
    detail: 'Facility retained the patient ten extra days after formal Medicaid discharge clearance without judicial review, closing total hold at 22 days.',
  },
];

export const ForensicLabAuditWidget: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const [labView, setLabView] = useState<LabViewMode>('recorded');
  const [selectedInflation, setSelectedInflation] = useState<InflationId>('neurosyphilis');
  const [selectedHoldIdx, setSelectedHoldIdx] = useState<number>(2);

  const activeInflation =
    DIAGNOSTIC_INFLATION.find((i) => i.id === selectedInflation) || DIAGNOSTIC_INFLATION[0];
  const activeHold = HOLD_DAYS[selectedHoldIdx];

  const neutrophilsPct = labView === 'recorded' ? 95 : 15;
  const lymphocytesPct = labView === 'recorded' ? 5 : 85;
  const totalBarWidth = 504;

  return (
    <section className={`${embedded ? '' : 'max-w-[1200px] mx-auto'} text-[#222a36]`}>
      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36] pb-2 mb-3 font-sans text-[10.5px] uppercase tracking-[0.12em] text-[#222a36]/70">
          <span>FIG 06.1 · HMC-LAB-2021-0329 BIOLOGICAL DISSOCIATION AUDIT</span>
          <span>CHAPTER VI · LABORATORY VS. DIAGNOSTIC FRAMING</span>
        </div>
        <h3 className="font-display text-[24px] sm:text-[30px] leading-[1.14] font-normal tracking-[-0.015em] text-[#222a36] mb-2">
          CSF Cytology Comparator &amp; 22-Day Hold Timeline
        </h3>
        <p className="text-sm text-[#222a36]/75 max-w-3xl leading-relaxed">
          Contrast the empirical cerebrospinal fluid panel recorded at Harborview Medical Center (87 WBC/µL, 95% neutrophils) against clinical expectations for neurosyphilis, inspect four diagnostic-inflation mechanisms, and trace the 10-day post-Medicaid over-detention.
        </p>
      </div>

      {/* Upper 2-Col: CSF Visual Comparator + 4-Item Diagnostic Inflation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start mb-5">
        {/* CSF Cytology Visual Gauge */}
        <div className="lg:col-span-6 min-w-0 bg-[#edece8] border border-[#222a36] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36]/25 pb-2.5">
            <span className="font-sans text-[10.5px] uppercase tracking-[0.1em] font-semibold text-[#222a36]">
              CSF Differential Comparator
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setLabView('recorded')}
                className={`px-2.5 py-1 border font-sans text-[10px] uppercase tracking-[0.06em] cursor-pointer transition-colors ${
                  labView === 'recorded'
                    ? 'bg-[#fa3636] border-[#222a36] text-[#edece8] font-semibold'
                    : 'bg-[#edece8] border-[#222a36]/25 text-[#222a36]'
                }`}
              >
                Recorded Panel (95% PMN)
              </button>
              <button
                type="button"
                onClick={() => setLabView('baseline')}
                className={`px-2.5 py-1 border font-sans text-[10px] uppercase tracking-[0.06em] cursor-pointer transition-colors ${
                  labView === 'baseline'
                    ? 'bg-[#9cc4ff] border-[#222a36] text-[#222a36] font-semibold'
                    : 'bg-[#edece8] border-[#222a36]/25 text-[#222a36]'
                }`}
              >
                Textbook Neurosyphilis
              </button>
            </div>
          </div>

          <svg viewBox="0 0 520 146" className="w-full h-auto block" role="img" aria-label="Cerebrospinal fluid white blood cell differential bar">
            <text x="8" y="20" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="600" fill="#222a36">
              {labView === 'recorded'
                ? 'HMC-LAB-2021-0329 ACTUAL · 87 NUCLEATED WBCs / µL'
                : 'CLINICAL EXPECTATION (NEUROSYPHILIS) · 50–500 WBCs / µL'}
            </text>

            {/* Stacked Proportion Bar */}
            <rect
              x="8"
              y="34"
              width={(neutrophilsPct / 100) * totalBarWidth}
              height="34"
              fill="#fa3636"
              stroke="#222a36"
              strokeWidth="1"
            />
            <rect
              x={8 + (neutrophilsPct / 100) * totalBarWidth}
              y="34"
              width={(lymphocytesPct / 100) * totalBarWidth}
              height="34"
              fill="#222a36"
              stroke="#222a36"
              strokeWidth="1"
            />

            {labView === 'recorded' ? (
              <text x="18" y="55" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#edece8">
                95% Neutrophils
              </text>
            ) : (
              <text x="12" y="86" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="600" fill="#fa3636">
                15% Neutrophils
              </text>
            )}

            <text
              x={labView === 'recorded' ? 512 : 240}
              y={labView === 'recorded' ? 86 : 55}
              textAnchor={labView === 'recorded' ? 'end' : 'start'}
              fontFamily="IBM Plex Mono, monospace"
              fontSize="11"
              fontWeight="600"
              fill={labView === 'recorded' ? '#222a36' : '#edece8'}
            >
              {lymphocytesPct}% Lymphocytes
            </text>

            <text x="8" y="112" fontFamily="Rhymes, 'STIX Two Text', Georgia, serif" fontSize="12" fill="#222a36" fillOpacity="0.78">
              {labView === 'recorded' ? (
                <>
                  <tspan x="8" dy="0">Anomalous: 95% neutrophils + negative HSV/Varicella/TB PCR</tspan>
                  <tspan x="8" dy="16">plus blood-contamination lab warning.</tspan>
                </>
              ) : (
                <>
                  <tspan x="8" dy="0">Expected: Lymphocytic pleocytosis (&gt;80% mononuclear cells)</tspan>
                  <tspan x="8" dy="16">without traumatic blood tap.</tspan>
                </>
              )}
            </text>
          </svg>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
            <div className="p-2.5 bg-[#edece8] border border-[#222a36]/25">
              <span className="text-[9.5px] font-sans uppercase tracking-[0.06em] text-[#222a36]/70 block">CSF Glucose</span>
              <span className="font-semibold text-[#222a36] tabular-nums">62 mg/dL (Normal)</span>
            </div>
            <div className="p-2.5 bg-[#edece8] border border-[#222a36]/25">
              <span className="text-[9.5px] font-sans uppercase tracking-[0.06em] text-[#222a36]/70 block">CSF Protein</span>
              <span className="font-semibold text-[#222a36]/80 tabular-nums">47 mg/dL (Mild)</span>
            </div>
            <div className="p-2.5 bg-[#edece8] border border-[#222a36]/25 col-span-2 sm:col-span-1">
              <span className="text-[9.5px] font-sans uppercase tracking-[0.06em] text-[#222a36]/70 block">Viral / TB / AFB</span>
              <span className="font-semibold text-[#222a36]">All Negative</span>
            </div>
          </div>
        </div>

        {/* 4-Item Diagnostic Inflation Audit */}
        <div className="lg:col-span-6 min-w-0 bg-[#edece8] border border-[#222a36] p-4 sm:p-5 space-y-4">
          <div className="border-b border-[#222a36]/25 pb-2">
            <span className="font-sans text-[10.5px] uppercase tracking-[0.1em] font-semibold text-[#fa3636] block">
              Diagnostic Inflation Pattern (4 Clinical Vectors)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {DIAGNOSTIC_INFLATION.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedInflation(item.id)}
                className={`p-2 text-left border font-mono text-[10.5px] cursor-pointer transition-colors ${
                  selectedInflation === item.id
                    ? 'bg-[#222a36] border-[#222a36] text-[#edece8] font-semibold'
                    : 'bg-[#edece8] border-[#222a36]/25 text-[#222a36] hover:border-[#222a36]'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="bg-[#edece8] border border-[#222a36]/25 border-l-2 border-l-[#fa3636] p-4 space-y-2.5 text-xs">
            <h4 className="font-display text-[19px] sm:text-[20px] font-normal text-[#222a36] leading-[1.22]">
              {activeInflation.title}
            </h4>
            <div>
              <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#222a36]/70 font-semibold block">
                Clinical Claim Entered on Chart
              </span>
              <p className="text-[#222a36] leading-relaxed">{activeInflation.clinicalClaim}</p>
            </div>
            <div>
              <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#222a36] font-semibold block">
                Contradictory Laboratory / Physical Record
              </span>
              <p className="text-[#222a36] leading-relaxed">{activeInflation.objectiveRecord}</p>
            </div>
            <div className="pt-2 border-t border-[#222a36]/25">
              <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#fa3636] font-semibold block">
                Judicial Epistemic Impact
              </span>
              <p className="text-[#222a36]/75 leading-relaxed">{activeInflation.legalEffect}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Full-Width 22-Day Over-Detention Interactive Timeline */}
      <div className="bg-[#edece8] border border-[#222a36] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36]/25 pb-2 mb-4">
          <span className="font-sans text-[10.5px] uppercase tracking-[0.1em] text-[#222a36] font-semibold">
            22-Day Harborview Hold vs. Day 12 Apple Health Clearance (Mar 24 – Apr 15, 2021)
          </span>
          <span className="font-mono text-[11px] font-semibold text-[#fa3636] tabular-nums">
            10 Days Retained Past Medical Clearance
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
          {HOLD_DAYS.map((h, idx) => (
            <button
              key={h.day}
              type="button"
              onClick={() => setSelectedHoldIdx(idx)}
              className={`p-3 border text-left transition-colors cursor-pointer ${
                selectedHoldIdx === idx
                  ? 'border-[#222a36] bg-[#9cc4ff]/35 border-t-2 border-t-[#fa3636]'
                  : idx >= 2
                  ? 'border-[#222a36]/25 bg-[#edece8] hover:border-[#222a36]'
                  : 'border-[#222a36]/25 bg-[#edece8] hover:border-[#222a36]'
              }`}
            >
              <div className="font-mono text-[10px] text-[#fa3636] font-semibold tabular-nums">
                {h.day}
              </div>
              <div className="font-serif font-medium text-xs text-[#222a36] mt-0.5 leading-snug">
                {h.title}
              </div>
            </button>
          ))}
        </div>

        <div className="p-3.5 bg-[#edece8] border border-[#222a36]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#fa3636] font-semibold mr-2">
              [{activeHold.status}]
            </span>
            <span className="text-[#222a36]">{activeHold.detail}</span>
          </div>
          <span className="font-mono text-[10.5px] text-[#222a36] shrink-0 font-semibold">
            {activeHold.day}
          </span>
        </div>
      </div>
    </section>
  );
};
