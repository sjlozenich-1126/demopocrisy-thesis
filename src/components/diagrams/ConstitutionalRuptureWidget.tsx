import React, { useState } from 'react';

type AxisFilter = 'all' | '1st' | '4th' | '5th' | '6th' | '14th' | 'wsc';
type SellScenario = 'actual' | 'trial';

interface MatrixEntry {
  docket: string;
  forum: string;
  axis: Exclude<AxisFilter, 'all'>;
  axisLabel: string;
  mechanism: string;
  precedent: string;
  holding: string;
}

const CONSTITUTIONAL_MATRIX: MatrixEntry[] = [
  {
    docket: 'Case #658931',
    forum: 'SMC · 2021',
    axis: '4th',
    axisLabel: '4th Amend. & Art. I § 7',
    mechanism: 'Warrantless bedroom arrest, device seizure, and 24-hr jail detention with No Complaint Filed.',
    precedent: 'Payton v. New York, 445 U.S. 573; Gerstein v. Pugh, 420 U.S. 103; State v. Ferrier',
    holding: 'Requires judicial probable-cause review within 48 hrs and informed consent advisement prior to warrantless residential entry.',
  },
  {
    docket: 'Case #658959',
    forum: 'SMC / HMC · 2021',
    axis: '14th',
    axisLabel: '14th Amend. Substantive Due Process',
    mechanism: 'In absentia dismissal paired with orderless jail-to-ER van transfer, leather restraints, and forced neuroleptics.',
    precedent: 'Sell v. United States, 539 U.S. 166; Washington v. Harper, 494 U.S. 210',
    holding: 'Prohibits unconsented psychotropic drugging absent documented emergency dangerousness or strict 4-prong judicial trial-restoration findings.',
  },
  {
    docket: 'Case #660121',
    forum: 'SMC · 2021',
    axis: '4th',
    axisLabel: '4th Amend. Database Integrity',
    mechanism: 'Multi-vehicle tactical street arrest triggered by 48-hr municipal-county sync lag displaying an expired DVPO.',
    precedent: 'Arizona v. Evans, 514 U.S. 1; Herring v. United States, 555 U.S. 135',
    holding: 'Systemic, recurring negligence in automated law enforcement databases strips officers of good-faith reliance.',
  },
  {
    docket: 'Case #664676',
    forum: 'SMC · 2022',
    axis: '6th',
    axisLabel: '6th Amend. Right to Counsel',
    mechanism: 'Overnight custody despite protected party consent; arraignment stricken; unrepresented Mental Health Court referral.',
    precedent: 'Rothgery v. Gillespie County, 554 U.S. 191; Gideon v. Wainwright, 372 U.S. 335',
    holding: 'Right to counsel attaches at initial judicial appearance whenever liberty is restrained on criminal accusations.',
  },
  {
    docket: 'Case #21-1-04347-2',
    forum: 'KCSC · 2021–26',
    axis: '5th',
    axisLabel: '4th / 5th Amend. Devices & Miranda',
    mechanism: 'Covert street seizure by unbadged personnel, un-Mirandized questioning, and warrantless iPhone 11 Pro search.',
    precedent: 'Riley v. California, 573 U.S. 373; Miranda v. Arizona, 384 U.S. 436; Mapp v. Ohio',
    holding: 'Digital devices seized incident to arrest require a judicial search warrant supported by probable cause prior to extraction.',
  },
  {
    docket: 'Case #22-1-04242-3',
    forum: 'KCSC · 2022–26',
    axis: '6th',
    axisLabel: '6th & 14th Amend. Trial & Brady',
    mechanism: '10 months jail custody + 4 years on pre-signed restoration loop while withholding alleged threat voicemail recording.',
    precedent: 'Jackson v. Indiana, 406 U.S. 715; Barker v. Wingo, 407 U.S. 514; Brady v. Maryland',
    holding: 'Forbids indefinite competency detention and mandates timely disclosure of foundational exculpatory/corpus delicti evidence.',
  },
  {
    docket: 'Case #25-2-17456-5',
    forum: 'KCSC Civil · 2025–26',
    axis: '1st',
    axisLabel: '1st Amend. Speech & Retaliation',
    mechanism: 'Refusal of third-party Telecare rent cure followed by eviction papers 8 days after televised KIRO News safety interview.',
    precedent: 'Robinson v. Diamond Housing Corp., 463 F.2d 137; Barela v. Superior Court',
    holding: 'Summary unlawful-detainer procedures cannot be deployed in retaliation for protected public advocacy or safety speech.',
  },
  {
    docket: 'Case #26-2-01443-4 & Federal',
    forum: 'KCSC / W.D. Wash. · 2026',
    axis: 'wsc',
    axisLabel: 'Wash. Const. Art. I & 42 U.S.C. § 1983',
    mechanism: 'Sovereign quiet title action and federal civil-rights consolidation contesting municipal PDA immunities and docket suppression.',
    precedent: 'United States v. Lee, 106 U.S. 196; Monell v. Dep’t of Social Services, 436 U.S. 658',
    holding: 'Municipalities and state-contracted actors remain accountable when administrative customs inflict constitutional deprivation.',
  },
];

const SELL_PRONGS = [
  {
    num: 'Prong 01',
    title: 'Important Governmental Trial Interest',
    actualFinding: 'FAIL · Interest Extinguished — Criminal charges in #658959 were dismissed without prejudice on March 24, 2021 prior to Harborview transport.',
    trialFinding: 'POTENTIALLY MET — Only when a serious pending felony prosecution remains active and un-dismissed on the docket.',
  },
  {
    num: 'Prong 02',
    title: 'Significantly Furthers State Prosecution Interest',
    actualFinding: 'FAIL · No Adjudication Pending — Administering Haloperidol and Risperdal post-dismissal could not advance a trial that had already been closed.',
    trialFinding: 'REQUIRES PROOF — Medical evidence must show the specific drug substantially increases trial capacity without trial-prejudicial side effects.',
  },
  {
    num: 'Prong 03',
    title: 'Involuntary Medication Strictly Necessary',
    actualFinding: 'FAIL · Less Intrusive Means Ignored — No RCW 71.05.217 petition filed, counsel absent, and Defendant had only requested attorney consultation first.',
    trialFinding: 'REQUIRES PROOF — Court must rule out all non-pharmacological accommodations or lesser interventions on the record.',
  },
  {
    num: 'Prong 04',
    title: 'Medically Appropriate & Patient Best Interest',
    actualFinding: 'FAIL · Acute Harm Inflicted — Triggered severe dystonic spasms (jaw/neck locking), plus 10 days detention after Apple Health ruled care medically unnecessary.',
    trialFinding: 'REQUIRES PROOF — Clinician must weigh side-effect profiles and objective medical necessity before judicial authorization.',
  },
];

export const ConstitutionalRuptureWidget: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const [axisFilter, setAxisFilter] = useState<AxisFilter>('all');
  const [sellMode, setSellMode] = useState<SellScenario>('actual');

  const visibleEntries =
    axisFilter === 'all'
      ? CONSTITUTIONAL_MATRIX
      : CONSTITUTIONAL_MATRIX.filter((e) => e.axis === axisFilter);

  return (
    <section className={`${embedded ? '' : 'max-w-[1200px] mx-auto'} text-[#222a36]`}>
      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36] pb-2 mb-3 font-sans text-[10.5px] uppercase tracking-[0.12em] text-[#222a36]/70">
          <span>FIG 05.1 · CONSTITUTIONAL RUPTURE MATRIX &amp; SELL 4-PRONG AUDIT</span>
          <span>CHAPTER V · FEDERAL &amp; STATE PRECEDENTS</span>
        </div>
        <h3 className="font-display text-[26px] sm:text-[32px] leading-[1.12] font-normal tracking-[-0.015em] text-[#222a36] mb-2">
          Six-Axis Constitutional Matrix &amp; Forced Medication Audit
        </h3>
        <p className="text-sm text-[#222a36]/75 max-w-3xl leading-relaxed">
          Filter King County dockets across federal constitutional amendments and inspect why involuntary neuroleptic administration following an in absentia dismissal in Case #658959 fails every prong of <em>Sell v. United States</em>.
        </p>
      </div>

      {/* Axis Filter Buttons */}
      <div className="no-print flex flex-wrap gap-1.5 mb-5">
        {([
          { id: 'all', label: 'All 6 Axes (8 Records)' },
          { id: '1st', label: '1st Amend.' },
          { id: '4th', label: '4th Amend.' },
          { id: '5th', label: '5th Amend.' },
          { id: '6th', label: '6th Amend.' },
          { id: '14th', label: '14th Amend.' },
          { id: 'wsc', label: 'Wash. Art. I / § 1983' },
        ] as { id: AxisFilter; label: string }[]).map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setAxisFilter(btn.id)}
            className={`px-3 py-1.5 border font-sans text-[11px] uppercase tracking-[0.08em] cursor-pointer transition-colors ${
              axisFilter === btn.id
                ? 'bg-[#222a36] border-[#222a36] text-[#f6f6f4] font-semibold'
                : 'bg-[#f6f6f4] border-[#222a36]/25 text-[#222a36]/75 hover:border-[#222a36] hover:text-[#222a36]'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Matrix Cards */}
        <div className="lg:col-span-7 min-w-0 space-y-3">
          {visibleEntries.map((item) => (
            <div
              key={item.docket}
              className="bg-[#f6f6f4] border border-[#222a36] border-t-2 border-t-[#222a36] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-xs font-semibold text-[#222a36]">
                  {item.docket} · {item.forum}
                </span>
                <span className="px-2 py-0.5 bg-[#9cc4ff]/35 border border-[#222a36]/35 font-sans text-[10px] uppercase tracking-[0.06em] font-semibold text-[#222a36]">
                  {item.axisLabel}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#222a36] font-medium mb-1.5 leading-snug">
                {item.mechanism}
              </p>
              <div className="text-xs font-mono text-[#fa3636] mb-1">
                {item.precedent}
              </div>
              <p className="text-xs text-[#222a36]/75 leading-relaxed">{item.holding}</p>
            </div>
          ))}
        </div>

        {/* Right: Sell v. United States 4-Prong Simulator */}
        <aside className="lg:col-span-5 min-w-0 bg-[#f6f6f4] border border-[#222a36] p-4 sm:p-5 space-y-4">
          <div className="border-b border-[#222a36]/25 pb-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#fa3636] font-semibold block mb-1">
              Sell v. United States, 539 U.S. 166 (2003)
            </span>
            <h4 className="font-display text-[22px] sm:text-[24px] font-medium text-[#222a36] leading-[1.18]">
              4-Prong Substantive Due Process Test
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSellMode('actual')}
              className={`flex-1 min-w-[140px] px-2.5 py-2 border font-sans text-[10px] uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                sellMode === 'actual'
                  ? 'bg-[#fa3636] border-[#222a36] text-[#f6f6f4] font-semibold'
                  : 'bg-[#f6f6f4] border-[#222a36]/25 text-[#222a36] hover:border-[#222a36]'
              }`}
            >
              Case #658959 Actual (Post-Dismissal)
            </button>
            <button
              type="button"
              onClick={() => setSellMode('trial')}
              className={`flex-1 min-w-[140px] px-2.5 py-2 border font-sans text-[10px] uppercase tracking-[0.08em] cursor-pointer transition-colors ${
                sellMode === 'trial'
                  ? 'bg-[#9cc4ff] border-[#222a36] text-[#222a36] font-semibold'
                  : 'bg-[#f6f6f4] border-[#222a36]/25 text-[#222a36] hover:border-[#222a36]'
              }`}
            >
              Constitutional Standard (Pending Trial)
            </button>
          </div>

          <div className="space-y-2.5">
            {SELL_PRONGS.map((p) => (
              <div
                key={p.num}
                className={`p-3 border text-xs ${
                  sellMode === 'actual'
                    ? 'border-[#fa3636] bg-[#f6f6f4]'
                    : 'border-[#222a36] bg-[#9cc4ff]/20'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-[10px] uppercase font-semibold text-[#222a36]/70">
                    {p.num}
                  </span>
                  <span
                    className={`font-sans text-[10px] uppercase tracking-[0.08em] font-bold ${
                      sellMode === 'actual' ? 'text-[#fa3636]' : 'text-[#222a36]'
                    }`}
                  >
                    {sellMode === 'actual' ? 'VIOLATED' : 'MANDATORY FINDING'}
                  </span>
                </div>
                <div className="font-serif font-medium text-[#222a36] mb-1">
                  {p.title}
                </div>
                <p className="text-[#222a36]/75 leading-relaxed">
                  {sellMode === 'actual' ? p.actualFinding : p.trialFinding}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
};
