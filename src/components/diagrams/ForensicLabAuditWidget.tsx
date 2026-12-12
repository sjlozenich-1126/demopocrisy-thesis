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

  return (
    <section className={`${embedded ? '' : 'max-w-[1200px] mx-auto'} text-[#141414]`}>
      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#141414] pb-2 mb-3 font-sans text-[10.5px] uppercase tracking-[0.12em] text-[#5E5B55]">
          <span>FIG 06.1 · HMC-LAB-2021-0329 BIOLOGICAL DISSOCIATION AUDIT</span>
          <span>CHAPTER VI · LABORATORY VS. DIAGNOSTIC FRAMING</span>
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-normal tracking-tight text-[#141414] mb-2">
          CSF Cytology Comparator &amp; 22-Day Hold Timeline
        </h3>
        <p className="text-sm text-[#5E5B55] max-w-3xl leading-relaxed">
          Contrast the empirical cerebrospinal fluid panel recorded at Harborview Medical Center (87 WBC/µL, 95% neutrophils) against clinical expectations for neurosyphilis, inspect four diagnostic-inflation mechanisms, and trace the 10-day post-Medicaid over-detention.
        </p>
      </div>

      {/* Upper 2-Col: CSF Visual Comparator + 4-Item Diagnostic Inflation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start mb-5">
        {/* CSF Cytology Visual Gauge */}
        <div className="lg:col-span-6 min-w-0 bg-[#FAF8F4] border border-[#141414] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9D4C7] pb-2.5">
            <span className="font-sans text-[10.5px] uppercase tracking-[0.1em] font-semibold text-[#141414]">
              CSF Differential Comparator
            </span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setLabView('recorded')}
                className={`px-2.5 py-1 border font-sans text-[10px] uppercase tracking-[0.06em] cursor-pointer transition-colors ${
                  labView === 'recorded'
                    ? 'bg-[#7A1F1F] border-[#141414] text-[#F4F1EA] font-semibold'
                    : 'bg-[#F4F1EA] border-[#D9D4C7] text-[#141414]'
                }`}
              >
                Recorded Panel (95% PMN)
              </button>
              <button
                type="button"
                onClick={() => setLabView('baseline')}
                className={`px-2.5 py-1 border font-sans text-[10px] uppercase tracking-[0.06em] cursor-pointer transition-colors ${
                  labView === 'baseline'
                    ? 'bg-[#141414] border-[#141414] text-[#F4F1EA] font-semibold'
                    : 'bg-[#F4F1EA] border-[#D9D4C7] text-[#141414]'
                }`}
              >
                Textbook Neurosyphilis
              </button>
            </div>
          </div>

          <svg viewBox="0 0 500 130" className="w-full h-auto block" role="img" aria-label="Cerebrospinal fluid white blood cell differential bar">
            <text x="8" y="20" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="600" fill="#141414">
              {labView === 'recorded'
                ? 'HMC-LAB-2021-0329 ACTUAL · 87 NUCLEATED WBCs / µL'
                : 'CLINICAL EXPECTATION (NEUROSYPHILIS) · 50–500 WBCs / µL'}
            </text>

            {/* Stacked Proportion Bar */}
            <rect x="8" y="34" width={(neutrophilsPct / 100) * 484} height="34" fill="#7A1F1F" stroke="#141414" strokeWidth="1" />
            <rect
              x={8 + (neutrophilsPct / 100) * 484}
              y="34"
              width={(lymphocytesPct / 100) * 484}
              height="34"
              fill="#141414"
              stroke="#141414"
              strokeWidth="1"
            />

            <text x="18" y="55" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#FAF8F4">
              {neutrophilsPct}% Neutrophils
            </text>
            <text
              x={labView === 'recorded' ? 405 : 220}
              y={labView === 'recorded' ? 86 : 55}
              fontFamily="IBM Plex Mono, monospace"
              fontSize="11"
              fontWeight="600"
              fill={labView === 'recorded' ? '#141414' : '#FAF8F4'}
            >
              {lymphocytesPct}% Lymphocytes
            </text>

            <text x="8" y="108" fontFamily="Newsreader, Georgia, serif" fontSize="12.5" fill="#5E5B55">
              {labView === 'recorded'
                ? 'Anomalous: 95% neutrophils + negative HSV/Varicella/TB PCR + blood-contamination warning.'
                : 'Expected: Lymphocytic pleocytosis (>80% mononuclear cells) without traumatic blood tap.'}
            </text>
          </svg>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
            <div className="p-2.5 bg-[#F4F1EA] border border-[#D9D4C7]">
              <span className="text-[9.5px] font-sans uppercase tracking-[0.06em] text-[#5E5B55] block">CSF Glucose</span>
              <span className="font-semibold text-[#141414] tabular-nums">62 mg/dL (Normal)</span>
            </div>
            <div className="p-2.5 bg-[#F4F1EA] border border-[#D9D4C7]">
              <span className="text-[9.5px] font-sans uppercase tracking-[0.06em] text-[#5E5B55] block">CSF Protein</span>
              <span className="font-semibold text-[#5E5B55] tabular-nums">47 mg/dL (Mild)</span>
            </div>
            <div className="p-2.5 bg-[#F4F1EA] border border-[#D9D4C7] col-span-2 sm:col-span-1">
              <span className="text-[9.5px] font-sans uppercase tracking-[0.06em] text-[#5E5B55] block">Viral / TB / AFB</span>
              <span className="font-semibold text-[#141414]">All Negative</span>
            </div>
          </div>
        </div>

        {/* 4-Item Diagnostic Inflation Audit */}
        <div className="lg:col-span-6 min-w-0 bg-[#FAF8F4] border border-[#141414] p-4 sm:p-5 space-y-4">
          <div className="border-b border-[#D9D4C7] pb-2">
            <span className="font-sans text-[10.5px] uppercase tracking-[0.1em] font-semibold text-[#7A1F1F] block">
              Diagnostic Inflation Pattern (4 Clinical Vectors)
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {DIAGNOSTIC_INFLATION.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedInflation(item.id)}
                className={`p-2 text-left border font-mono text-[10.5px] cursor-pointer transition-colors ${
                  selectedInflation === item.id
                    ? 'bg-[#141414] border-[#141414] text-[#F4F1EA] font-semibold'
                    : 'bg-[#F4F1EA] border-[#D9D4C7] text-[#141414] hover:border-[#141414]'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="bg-[#F4F1EA] border border-[#D9D4C7] border-l-2 border-l-[#7A1F1F] p-4 space-y-2.5 text-xs">
            <h4 className="font-display text-lg font-normal text-[#141414]">
              {activeInflation.title}
            </h4>
            <div>
              <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#5E5B55] font-semibold block">
                Clinical Claim Entered on Chart
              </span>
              <p className="text-[#141414] leading-relaxed">{activeInflation.clinicalClaim}</p>
            </div>
            <div>
              <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#141414] font-semibold block">
                Contradictory Laboratory / Physical Record
              </span>
              <p className="text-[#141414] leading-relaxed">{activeInflation.objectiveRecord}</p>
            </div>
            <div className="pt-2 border-t border-[#D9D4C7]">
              <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#7A1F1F] font-semibold block">
                Judicial Epistemic Impact
              </span>
              <p className="text-[#5E5B55] leading-relaxed">{activeInflation.legalEffect}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Full-Width 22-Day Over-Detention Interactive Timeline */}
      <div className="bg-[#FAF8F4] border border-[#141414] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9D4C7] pb-2 mb-4">
          <span className="font-sans text-[10.5px] uppercase tracking-[0.1em] text-[#141414] font-semibold">
            22-Day Harborview Hold vs. Day 12 Apple Health Clearance (Mar 24 – Apr 15, 2021)
          </span>
          <span className="font-mono text-[11px] font-semibold text-[#7A1F1F] tabular-nums">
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
                  ? 'border-[#141414] bg-[#EFE3DF] border-t-2 border-t-[#7A1F1F]'
                  : idx >= 2
                  ? 'border-[#D9D4C7] bg-[#F4F1EA] hover:border-[#141414]'
                  : 'border-[#D9D4C7] bg-[#FAF8F4] hover:border-[#141414]'
              }`}
            >
              <div className="font-mono text-[10px] text-[#7A1F1F] font-semibold tabular-nums">
                {h.day}
              </div>
              <div className="font-serif font-semibold text-xs text-[#141414] mt-0.5 leading-snug">
                {h.title}
              </div>
            </button>
          ))}
        </div>

        <div className="p-3.5 bg-[#F4F1EA] border border-[#D9D4C7] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#7A1F1F] font-semibold mr-2">
              [{activeHold.status}]
            </span>
            <span className="text-[#141414]">{activeHold.detail}</span>
          </div>
          <span className="font-mono text-[10.5px] text-[#141414] shrink-0 font-semibold">
            {activeHold.day}
          </span>
        </div>
      </div>
    </section>
  );
};
