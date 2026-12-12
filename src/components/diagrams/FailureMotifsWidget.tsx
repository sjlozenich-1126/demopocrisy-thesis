import React, { useState } from 'react';

type MotifColId = 'competency' | 'db_lag' | 'hospital' | 'diagnostic' | 'tech';

interface MotifCell {
  level: 'strong' | 'moderate' | 'none';
  tag: string;
  text: string;
  agencies: string;
  reform: string;
  psycho: string;
}

interface MotifRow {
  docket: string;
  date: string;
  forum: string;
  cells: Record<MotifColId, MotifCell>;
}

const MOTIF_COLS: { id: MotifColId; shortLabel: string; label: string }[] = [
  { id: 'competency', shortLabel: 'RCW 10.77 / 71.05', label: 'RCW 10.77 / 71.05 Competency' },
  { id: 'db_lag', shortLabel: 'Database lag', label: 'Database Lag & Portal Split' },
  { id: 'hospital', shortLabel: 'Hospital transfer', label: 'Undocumented Hospital Transfer' },
  { id: 'diagnostic', shortLabel: 'Diagnostic (CSF)', label: 'Diagnostic Substitution (CSF)' },
  { id: 'tech', shortLabel: 'Tech / discovery', label: 'Tech Harassment & Discovery Void' },
];

const MATRIX_DATA: MotifRow[] = [
  {
    docket: '658931',
    date: 'Mar 7–8, 2021',
    forum: 'SMC',
    cells: {
      competency: {
        level: 'none',
        tag: 'Not Invoked',
        text: 'Dismissed within 24 hours via prosecutor "No Complaint Filed" notice prior to competency track initiation.',
        agencies: 'SMC, KC Jail',
        reform: 'Cross-Database Purge',
        psycho: 'Phase 4 (Disposal / Splitting): rapid 24-hr arrest/release cycle.',
      },
      db_lag: {
        level: 'strong',
        tag: 'Strong · Trace',
        text: 'Non-conviction arrest footprint permanently retained in WSP/SPD systems despite zero formal charges; ex parte NCO enforced without Miranda.',
        agencies: 'SPD, WSP, SMC',
        reform: 'RCW 10.97.060 Purge',
        psycho: 'Phase 3 (Exploitative Normalization): unfiled booking enters Extraction Bridge.',
      },
      hospital: {
        level: 'none',
        tag: 'None',
        text: 'Detained ~24 hours in King County Jail without medical facility transfer.',
        agencies: 'King County Jail',
        reform: 'Real-Time Digital Tracking',
        psycho: 'Phase 4 (Disposal): overnight custodial intake.',
      },
      diagnostic: {
        level: 'none',
        tag: 'None',
        text: 'No clinical CSF or competency evaluation entered on this 24-hour docket.',
        agencies: 'SMC',
        reform: 'Transparency Safeguards',
        psycho: 'Pre-clinical intake baseline.',
      },
      tech: {
        level: 'strong',
        tag: 'Strong · Breach',
        text: 'Followed Jan 2021 SAO Accellion breach (1.6M+ claimants); SPD refused 911 assault/stalking logs citing pandemic closures and seized personal devices without warrant.',
        agencies: 'SPD, SAO/ESD',
        reform: 'Digital Evidence Protocols',
        psycho: 'Phase 1 (Narcissistic Panic): technical breach trauma sidelined at intake.',
      },
    },
  },
  {
    docket: '658959',
    date: 'Mar 10–Apr 15, 2021',
    forum: 'SMC / HMC',
    cells: {
      competency: {
        level: 'strong',
        tag: 'Strong · Bypass',
        text: 'March 22 review cancelled after refusal of unrepresented eval; March 24 hearing held in absentia dismissing criminal charges while triggering RCW 71.05 hold.',
        agencies: 'SMC, Pub. Defender',
        reform: 'Competency Oversight',
        psycho: 'Phase 5 (Intellectualized Deflection): competency substituted for factual inquiry.',
      },
      db_lag: {
        level: 'moderate',
        tag: 'Moderate',
        text: 'Modified NCO papers and exculpatory text/loan context ignored across SPD-SMC intake; missing dispatch and transfer records.',
        agencies: 'SPD, SMC',
        reform: 'Human-in-the-Loop',
        psycho: 'Phase 1 (Narcissistic Panic): context bypassed at booking.',
      },
      hospital: {
        level: 'strong',
        tag: 'Strong · 22 Days',
        text: 'Orderless windowless-van transfer from jail to Harborview ER; leather restraints; forced Haloperidol/Risperdal; held 10 extra days past April 5 Apple Health discharge recommendation.',
        agencies: 'KC Jail, Harborview',
        reform: 'Judicial Signature Req.',
        psycho: 'Phase 2 (Aggressive Over-Control): physical restraints behind "mask of compassion."',
      },
      diagnostic: {
        level: 'strong',
        tag: 'Strong · 95% CSF',
        text: 'Lumbar puncture HMC-LAB-2021-0329 showed 87 nucleated WBCs/µL with 95% neutrophils + negative viral/TB panels, yet assigned speculative "neurosyphilis" label.',
        agencies: 'Harborview Medical',
        reform: 'Competency Oversight',
        psycho: 'Phase 2 (Over-Control): neutrophilic trauma overridden by clinical label.',
      },
      tech: {
        level: 'strong',
        tag: 'Strong · V2K',
        text: 'Reports of V2K, threatening messages, and breach spillover relabeled as "delusional themes" / "grandiosity" to justify psychiatric confinement.',
        agencies: 'Harborview, DPD',
        reform: 'Tech-Harm Forensic Intake',
        psycho: 'Phase 1 (Narcissistic Panic): technological disclosures coded as pathology.',
      },
    },
  },
  {
    docket: '660121',
    date: 'May 15–17, 2021',
    forum: 'SMC',
    cells: {
      competency: {
        level: 'strong',
        tag: 'Strong · Limbo',
        text: 'Dismissed via redacted March 2021 Dr. Jennifer Savion, PsyD eval; Judge Chess entered an unexecuted "Dismiss and Refer" to Mental Health Court.',
        agencies: 'SMC, MHC',
        reform: 'Competency Oversight',
        psycho: 'Phase 4 (Disposal): unexecuted diversion creates residual administrative tether.',
      },
      db_lag: {
        level: 'strong',
        tag: 'Strong · 48h Lag',
        text: 'Confirmed 48-hour municipal-county sync lag left an expired protective order active in CAD systems, triggering a multi-vehicle tactical arrest despite homeowner text invite.',
        agencies: 'SPD, WSP, KC Jail',
        reform: 'Real-Time Tracking + HITL',
        psycho: 'Phase 3 (Normalization): automated database fossilization executes arrest.',
      },
      hospital: {
        level: 'none',
        tag: 'None',
        text: '2-day King County Jail custody without inpatient hospital transfer.',
        agencies: 'King County Jail',
        reform: 'Cross-Database Purge',
        psycho: 'Custodial loop only.',
      },
      diagnostic: {
        level: 'moderate',
        tag: 'Moderate',
        text: 'Relied on redacted prior-case Savion PsyD evaluation rather than evaluating homeowner text invitation or misidentified neighbor 911 call.',
        agencies: 'SMC, MHC',
        reform: 'Competency Oversight',
        psycho: 'Phase 5 (Deflection): recycled clinical report replaces fact-finding.',
      },
      tech: {
        level: 'strong',
        tag: 'Strong · PRA Void',
        text: 'PRA requests to SPD and King County Jail for BWC footage, CAD dispatch logs, and booking forms were delayed, unanswered, or returned blank.',
        agencies: 'SPD, KC Jail',
        reform: 'Digital Evidence Protocols',
        psycho: 'Phase 1 (Opacity): evidentiary logs withheld post-dismissal.',
      },
    },
  },
  {
    docket: '21-1-04347-2',
    date: 'Jul 2021–Feb 2026',
    forum: 'KCSC',
    cells: {
      competency: {
        level: 'strong',
        tag: 'Strong · 60+ Hrg',
        text: 'Judge Young entered ex parte Sept 13, 2021 45-day restoration order without counsel/eval; 60+ hearings over 4+ years until Dr. Leavey restored competency in Feb 2026.',
        agencies: 'KCSC, OCRP, DSHS',
        reform: 'Competency Oversight',
        psycho: 'Phase 6 (Paranoia & Retained Control): multi-year tolling bypasses speedy trial.',
      },
      db_lag: {
        level: 'strong',
        tag: 'Strong · Portal',
        text: 'Washington State public portal displayed "Archived — No Docket Info" while County Clerk dockets logged 60+ active hearings and Aug 4, 2026 trial date.',
        agencies: 'KCSC',
        reform: 'Transparency Safeguards',
        psycho: 'Phase 5 (Theatre of Fairness): public invisibility vs. internal control.',
      },
      hospital: {
        level: 'strong',
        tag: 'Strong · WSH',
        text: '45-day inpatient confinement at Western State Hospital (Nov 2021–Jan 2022) preceded by 58–200 day DSHS bed-wait delays triggering Show Cause & sanctions threats.',
        agencies: 'WSH, DSHS, KCSC',
        reform: 'Competency Oversight',
        psycho: 'Phase 2 (Over-Control): prolonged inpatient/bed-wait custody.',
      },
      diagnostic: {
        level: 'moderate',
        tag: 'Moderate',
        text: 'Successive 2021–2025 competency labels sustained pretrial hold until Feb 2026 Leavey evaluation confirmed intact legal capacity.',
        agencies: 'DSHS, Comm. House',
        reform: 'Competency Oversight',
        psycho: 'Phase 6 (Retained Control): provisional qualifiers persist post-restoration.',
      },
      tech: {
        level: 'strong',
        tag: 'Strong · Seizure',
        text: 'Covert July 23 arrest by unidentified agents; warrantless seizure of iPhone 11 Pro; digital evidence unauthenticated across 4.5 years.',
        agencies: 'SPD, Mayor Office',
        reform: 'Digital Evidence Protocols',
        psycho: 'Phase 1 (Panic): digital artifacts seized without warrant or trial testing.',
      },
    },
  },
  {
    docket: '664676',
    date: 'Mar 30–31, 2022',
    forum: 'SMC',
    cells: {
      competency: {
        level: 'moderate',
        tag: 'Moderate · MHC',
        text: 'Attempted routing of uncharged, housing-unstable defendant into Mental Health Court without a filed criminal complaint.',
        agencies: 'SMC, MHC',
        reform: 'Tech-Harm Forensic Intake',
        psycho: 'Phase 4 (Disposal): diversion used without probable cause.',
      },
      db_lag: {
        level: 'strong',
        tag: 'Strong · Abstract',
        text: 'Clerical docket abstract erroneously listed 2023 incarceration dates; overnight hold converted into KCPOG bonus-negotiation bed-line metrics.',
        agencies: 'KC Jail, SPD',
        reform: 'Cross-Database Purge',
        psycho: 'Phase 3 (Exploitative Normalization): bookings monetized as CBA bed-line assets.',
      },
      hospital: {
        level: 'none',
        tag: 'None',
        text: 'Overnight jail custody; dismissed unrepresented without inpatient transfer.',
        agencies: 'King County Jail',
        reform: 'Transparency Safeguards',
        psycho: 'Short-cycle detention extraction.',
      },
      diagnostic: {
        level: 'moderate',
        tag: 'Moderate',
        text: 'V2K and housing-instability disclosures sidelined without formal forensic review.',
        agencies: 'SMC, MHC',
        reform: 'Tech-Harm Forensic Intake',
        psycho: 'Phase 1 (Panic): technical reports ignored.',
      },
      tech: {
        level: 'strong',
        tag: 'Strong · V2K/CBA',
        text: 'Reported electronic/V2K harassment claims lacked any forensic intake protocol; detention overlapped KCPOG recruitment bonus metrics.',
        agencies: 'SPD, KC Jail',
        reform: 'Tech-Harm Forensic Intake',
        psycho: 'Phase 3 (Normalization): Economic Incentivization root cause.',
      },
    },
  },
  {
    docket: '22-1-04242-3',
    date: 'Aug 2022–Feb 2026',
    forum: 'KCSC',
    cells: {
      competency: {
        level: 'strong',
        tag: 'Strong · 4-Yr',
        text: 'Sept 2022 45-day restoration order pre-signed 1 day before hearing; 283-day loop on companion 22-1-05705-7; 10+ mo hold until Feb 2026 Dr. Leavey restoration.',
        agencies: 'KCSC, DSHS, OCRP',
        reform: 'Competency Oversight',
        psycho: 'Phase 5 (Deflection): pre-signed template orders replace evidentiary hearing.',
      },
      db_lag: {
        level: 'strong',
        tag: 'Strong · Cause n/a',
        text: 'Public portal listed "Cause: n/a" while operational docket held "Threats to Governor" charge across 1,300+ days.',
        agencies: 'KCSC, Governor',
        reform: 'Transparency Safeguards',
        psycho: 'Phase 5 (Narrative Suppression): charge masked on public layer.',
      },
      hospital: {
        level: 'moderate',
        tag: 'Moderate · Wait',
        text: 'Consecutive inpatient restoration orders issued despite Nov 2022 court sanctions threat against DSHS for systemic bed-wait failures.',
        agencies: 'DSHS, WSH',
        reform: 'Competency Oversight',
        psycho: 'Phase 2 (Over-Control): accelerated pipeline despite self-documented collapse.',
      },
      diagnostic: {
        level: 'strong',
        tag: 'Strong · Delusion',
        text: '2022 evaluation declared incompetency due to "delusions" when defendant presented 911/real-estate correlation evidence; overturned by Feb 2026 98-min Leavey interview.',
        agencies: 'DSHS, KCSC',
        reform: 'Competency Oversight',
        psycho: 'Phase 6 (Retained Control): factual correlation pathologized as delusion.',
      },
      tech: {
        level: 'strong',
        tag: 'Strong · 1,300d',
        text: 'Initiating voicemail recording, transcript, and metadata never produced across ~4 years; decoy social-worker knock bypassed electronic key-fob locks.',
        agencies: 'KC Prosecutor, SCIDpda',
        reform: 'Digital Evidence Protocols',
        psycho: 'Phase 1 & 5: core digital evidence withheld while uncounseled hallway interrogation used.',
      },
    },
  },
  {
    docket: '25-2-17456-5',
    date: '2025–2026',
    forum: 'KCSC Civil',
    cells: {
      competency: {
        level: 'none',
        tag: 'Civil Track',
        text: 'Civil unlawful detainer proceeding; downstream Telecare Corp referral noted in SNA topology.',
        agencies: 'SCIDpda, Telecare',
        reform: 'PDA Oversight',
        psycho: 'Secondary containment island post-pretrial isolation.',
      },
      db_lag: {
        level: 'strong',
        tag: 'Strong · Ledger',
        text: 'Physical money orders accepted by housing management and subsequently claimed unpaid in eviction filing.',
        agencies: 'SCIDpda, KCSC',
        reform: 'PDA Oversight',
        psycho: 'Phase 3 (Normalization): physical payment receipts treated as invalid.',
      },
      hospital: {
        level: 'none',
        tag: 'Downstream',
        text: 'No direct hospital transfer, though SCIDpda topology links to Telecare Corp behavioral entity.',
        agencies: 'SCIDpda, Telecare',
        reform: 'PDA Oversight',
        psycho: 'Housing-clinical intersection.',
      },
      diagnostic: {
        level: 'moderate',
        tag: 'Moderate',
        text: 'Prior competency stigma carried over into civil housing posture despite 2026 restoration.',
        agencies: 'SCIDpda',
        reform: 'Transparency Safeguards',
        psycho: 'Phase 6 (Retained Stigma): residual clinical framing affects housing.',
      },
      tech: {
        level: 'strong',
        tag: 'Strong · Timing',
        text: 'Eviction papers served within days of public KIRO News safety interview (retaliatory timing pattern).',
        agencies: 'SCIDpda',
        reform: 'PDA Oversight',
        psycho: 'Retaliatory escalation against public advocacy.',
      },
    },
  },
  {
    docket: '26-2-01443-4',
    date: 'Jan 2026–2027',
    forum: 'KCSC Civil',
    cells: {
      competency: {
        level: 'none',
        tag: 'Restored',
        text: 'Proactive civil sovereign counter-claim filed Jan 8, 2026; competency confirmed intact in Feb 2026.',
        agencies: 'KCSC (Judge Darvas)',
        reform: 'Transparency Safeguards',
        psycho: 'Exit vector contesting bureaucratic unconscious.',
      },
      db_lag: {
        level: 'moderate',
        tag: 'Moderate',
        text: 'Challenges historical parcel, covenant, and jurisdictional records across State, Port of Seattle, King County, and KCRHA.',
        agencies: 'State, Port, KCRHA',
        reform: 'Protected-Party Accountability',
        psycho: 'Counter-archival reclamation of public record.',
      },
      hospital: {
        level: 'none',
        tag: 'None',
        text: 'Civil quiet title action; no clinical hold.',
        agencies: 'KCSC',
        reform: 'PDA Oversight',
        psycho: 'Sovereign exit.',
      },
      diagnostic: {
        level: 'none',
        tag: 'None',
        text: 'Asserts legal standing and hereditary covenants directly.',
        agencies: 'KCSC',
        reform: 'Protected-Party Accountability',
        psycho: 'Rejection of diagnostic deflection.',
      },
      tech: {
        level: 'moderate',
        tag: 'Moderate',
        text: 'Synthesizes forensic repository audit (75+ exhibits) into formal civil evidentiary posture for Jan 11, 2027 trial.',
        agencies: 'State, King County',
        reform: 'Digital Evidence Protocols',
        psycho: 'Counter-memory operationalization.',
      },
    },
  },
  {
    docket: '2:26-cv-0026-TL',
    date: '2026',
    forum: 'Federal',
    cells: {
      competency: {
        level: 'strong',
        tag: 'Strong · Habeas',
        text: 'Challenges multi-year RCW 10.77 restoration tolling, ex parte Sept 2021 order, and pre-signed Sept 2022 orders under federal due process.',
        agencies: 'W.D. Wash.',
        reform: 'Competency Oversight',
        psycho: 'Federal constitutional review of Theatre of Fairness.',
      },
      db_lag: {
        level: 'strong',
        tag: 'Strong · § 1983',
        text: 'Consolidates 48-hr CAD sync lag, unpurged WSP arrest footprints, and Public Portal vs. Clerk Docket divergence.',
        agencies: 'W.D. Wash., WSP',
        reform: 'Cross-Database Purge',
        psycho: 'Exposes concealed operational decision layer.',
      },
      hospital: {
        level: 'strong',
        tag: 'Strong · § 1983',
        text: 'Advances 42 U.S.C. § 1983 claims for 22-day orderless Harborview confinement, forced Haloperidol/Risperdal, and 10-day Medicaid over-detention.',
        agencies: 'W.D. Wash., HMC',
        reform: 'Judicial Signature Req.',
        psycho: 'Federal scrutiny of coerced treatment.',
      },
      diagnostic: {
        level: 'strong',
        tag: 'Strong · CSF',
        text: 'Presents HMC-LAB-2021-0329 (95% neutrophils) and Feb 2026 Leavey restoration as objective proof of diagnostic substitution.',
        agencies: 'W.D. Wash., DSHS',
        reform: 'Competency Oversight',
        psycho: 'Evidentiary reversal of clinical labeling.',
      },
      tech: {
        level: 'strong',
        tag: 'Strong · 4th Am.',
        text: 'Challenges warrantless iPhone 11 Pro seizure, 1,300+ days of unproduced voicemail discovery, and tech-harm intake refusal.',
        agencies: 'W.D. Wash., SPD',
        reform: 'Digital Evidence Protocols',
        psycho: 'Asserts Cognitive Liberty in federal forum.',
      },
    },
  },
];

const SIX_PHASES = [
  {
    num: 'PHASE 01',
    title: 'Narcissistic Panic',
    body: 'Converting citizen reports of data breaches and technical anomalies into psychiatric intake categories (“delusional themes, paranoia”).',
  },
  {
    num: 'PHASE 02',
    title: 'Aggressive Over-Control',
    body: 'Deploying leather restraints and involuntary RCW 71.05 holds at Harborview behind a clinical “mask of compassion.”',
  },
  {
    num: 'PHASE 03',
    title: 'Exploitative Normalization',
    body: 'Metabolizing pretrial detentions into “bed-line data” to satisfy jail staffing metrics and union CBA bonus agreements.',
  },
  {
    num: 'PHASE 04',
    title: 'Disposal / Splitting',
    body: 'Executing rapid 24-hour arrest/release/no-complaint cycles (#658931, #664676) to extract transactional metrics without adjudication.',
  },
  {
    num: 'PHASE 05',
    title: 'Intellectualized Deflection',
    body: 'Channeling substantive legal challenges into perpetual RCW 10.77 restoration loops, substituting a “Theatre of Fairness” for trial.',
  },
  {
    num: 'PHASE 06',
    title: 'Paranoia & Retained Control',
    body: 'Retaining provisional diagnostic qualifiers (“in early remission”) after Dr. Leavey’s Feb 2026 restoration to keep an administrative tether.',
  },
];

export const FailureMotifsWidget: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const [selectedCell, setSelectedCell] = useState<{ rowIdx: number; colId: MotifColId }>({
    rowIdx: 1,
    colId: 'hospital',
  });

  const activeRow = MATRIX_DATA[selectedCell.rowIdx];
  const activeCol = MOTIF_COLS.find((c) => c.id === selectedCell.colId) || MOTIF_COLS[2];
  const activeCell = activeRow.cells[activeCol.id];

  const badgeStyle =
    activeCell.level === 'strong'
      ? 'bg-[#fa3636] text-[#f6f6f4] border-[#222a36]'
      : activeCell.level === 'moderate'
      ? 'bg-[#9cc4ff]/40 text-[#222a36] border-[#222a36]/35'
      : 'bg-[#f6f6f4] text-[#222a36]/70 border-[#222a36]/25';

  return (
    <section className={`${embedded ? '' : 'max-w-[1180px] mx-auto'} text-[#222a36]`}>
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36] pb-2 mb-3 font-sans text-[10.5px] uppercase tracking-[0.12em] text-[#222a36]/70">
          <span>FIG 02.1 · INSTITUTIONAL FAILURE MOTIFS</span>
          <span>9 CHRONOLOGICAL DOCKETS × 5 FAILURE AXES</span>
        </div>
        <h3 className="font-display text-[26px] sm:text-[32px] leading-[1.12] font-normal tracking-[-0.015em] text-[#222a36] mb-2">
          Institutional failure <em className="italic font-normal text-[#fa3636]">motifs</em>.
        </h3>
        <p className="text-sm text-[#222a36]/75 max-w-2xl leading-relaxed">
          Cross-reference RCW 10.77/71.05 competency loops, database lag, undocumented hospital transfers, diagnostic substitution, and tech-facilitated harassment across all audited dockets.
        </p>
      </div>

      {/* Matrix + Inspector Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-7 min-w-0 overflow-x-auto border border-[#222a36] bg-[#f6f6f4]">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr>
                <th className="bg-[#f6f6f4] border-b-[1.5px] border-b-[#222a36] border-r border-r-[#222a36]/25 px-2.5 py-2 font-sans text-[10px] uppercase tracking-[0.08em] text-left text-[#222a36] min-w-[140px]">
                  Chronological docket
                </th>
                {MOTIF_COLS.map((col) => (
                  <th
                    key={col.id}
                    className="bg-[#f6f6f4] border-b-[1.5px] border-b-[#222a36] border-r border-r-[#222a36]/25 last:border-r-0 px-2 py-2 font-sans text-[10px] uppercase tracking-[0.08em] text-left text-[#222a36]"
                  >
                    {col.shortLabel}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MATRIX_DATA.map((row, rIdx) => (
                <tr key={row.docket}>
                  <td className="border-b border-b-[#222a36]/20 border-r border-r-[#222a36]/20 px-2.5 py-1.5 align-middle">
                    <div className="font-mono text-[11px] font-semibold text-[#222a36] tabular-nums">
                      {row.docket}
                    </div>
                    <div className="text-[11px] text-[#222a36]/70">
                      {row.date} · {row.forum}
                    </div>
                  </td>
                  {MOTIF_COLS.map((col) => {
                    const cell = row.cells[col.id];
                    const isActive = selectedCell.rowIdx === rIdx && selectedCell.colId === col.id;
                    const cellColors =
                      cell.level === 'strong'
                        ? 'bg-[#f6f6f4] text-[#fa3636] font-semibold'
                        : cell.level === 'moderate'
                        ? 'bg-[#9cc4ff]/35 text-[#222a36]'
                        : 'bg-transparent text-[#222a36]/65';
                    return (
                      <td
                        key={col.id}
                        className="border-b border-b-[#222a36]/20 border-r border-r-[#222a36]/20 last:border-r-0 p-1 align-middle"
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedCell({ rowIdx: rIdx, colId: col.id })}
                          className={`w-full min-h-[42px] px-1.5 py-1 font-mono text-[10px] font-medium flex items-center justify-center text-center border transition-colors cursor-pointer ${cellColors} ${
                            isActive
                              ? 'border-[#222a36] shadow-[inset_0_0_0_1px_#222a36] font-semibold'
                              : 'border-transparent hover:border-[#222a36]'
                          }`}
                        >
                          <span>{cell.tag}</span>
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Cell Inspector */}
        <aside className="xl:col-span-5 min-w-0 bg-[#f6f6f4] border border-[#222a36] p-4 sm:p-5 flex flex-col gap-3.5" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`inline-block font-sans text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 border font-semibold ${badgeStyle}`}>
              {activeCell.level === 'strong'
                ? 'Strong Empirical Signal'
                : activeCell.level === 'moderate'
                ? 'Moderate / Contributing'
                : 'Not Triggered'}
            </span>
            <span className="font-mono text-[11px] text-[#222a36]/70">
              {activeRow.date} · {activeRow.forum}
            </span>
          </div>

          <h4 className="font-display text-[22px] sm:text-[24px] font-medium text-[#222a36] leading-[1.18]">
            Case #{activeRow.docket} × {activeCol.label}
          </h4>

          <p className="text-sm text-[#222a36]/75 leading-relaxed">
            {activeCell.text}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="bg-[#f6f6f4] border border-[#222a36]/25 p-2.5">
              <span className="block font-sans text-[9.5px] uppercase tracking-[0.08em] text-[#222a36]/70">
                Involved agencies
              </span>
              <span className="text-xs font-medium text-[#222a36]">{activeCell.agencies}</span>
            </div>
            <div className="bg-[#f6f6f4] border border-[#222a36]/25 p-2.5">
              <span className="block font-sans text-[9.5px] uppercase tracking-[0.08em] text-[#222a36]/70">
                Prescribed reform
              </span>
              <span className="text-xs font-medium text-[#222a36]">{activeCell.reform}</span>
            </div>
          </div>

          <div className="bg-[#f6f6f4] border border-[#222a36]/25 border-l-2 border-l-[#fa3636] p-3.5">
            <div className="font-sans text-[9.5px] uppercase tracking-[0.08em] text-[#fa3636] font-semibold mb-1">
              Institutional psychoanalysis
            </div>
            <p className="text-xs text-[#222a36] leading-relaxed">{activeCell.psycho}</p>
          </div>
        </aside>
      </div>

      {/* Six-Phase Institutional Defense Sequence */}
      <div className="mt-7">
        <div className="font-sans text-[10.5px] uppercase tracking-[0.12em] text-[#222a36]/70 mb-3">
          Six-phase institutional defense sequence
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SIX_PHASES.map((p) => (
            <div
              key={p.num}
              className="bg-[#f6f6f4] border border-[#222a36]/25 border-t-2 border-t-[#222a36] p-4"
            >
              <div className="font-mono text-[10px] tracking-[0.06em] text-[#fa3636] font-semibold">
                {p.num}
              </div>
              <h5 className="font-display text-[20px] font-medium text-[#222a36] mt-0.5 mb-1.5 leading-[1.2]">
                {p.title}
              </h5>
              <p className="text-xs text-[#222a36]/75 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
