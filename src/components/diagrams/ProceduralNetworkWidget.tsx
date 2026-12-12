import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';

type NodeType = 'Case' | 'Agency' | 'Failure Mode' | 'Reform' | 'Anchor';
type PathwayFilter = 'all' | 'spd' | 'competency' | 'economic' | 'reforms';
type LayoutMode = 'clustered' | 'force';

interface NetworkNode extends d3.SimulationNodeDatum {
  id: string;
  label: string;
  short: string;
  type: NodeType;
  degree: number;
  betweenness: number;
  reach: string;
  role: string;
  cx?: number;
  cy?: number;
}

interface NetworkEdge {
  source: string;
  target: string;
  rel: string;
  pathway: Exclude<PathwayFilter, 'all'> | 'all';
}

const NETWORK_NODES: NetworkNode[] = [
  { id: 'C1', label: 'Case 658931 (Mar 2021)', short: '658931', type: 'Case', degree: 9, betweenness: 0.0, reach: '20.4%', role: 'Primary municipal operational collapse case. Warrantless bedroom arrest and 24-hr King County Jail detention with No Complaint Filed.' },
  { id: 'C2', label: 'Case 658959 (Mar 2021)', short: '658959', type: 'Case', degree: 11, betweenness: 0.0, reach: '29.6%', role: 'Medicalization pipeline case. Highest reach efficiency. In absentia dismissal and 22-day undocumented Harborview transfer.' },
  { id: 'C3', label: 'Case 660121 (May 2021)', short: '660121', type: 'Case', degree: 9, betweenness: 0.0, reach: '20.4%', role: 'Database automation failure. Confirmed 48-hr municipal-county sync lag on expired order triggered multi-vehicle tactical arrest.' },
  { id: 'C4', label: '21-1-04347-2 SEA (Jul 2021)', short: '21-1-04347-2', type: 'Case', degree: 15, betweenness: 0.0, reach: '35.2%', role: 'Most connected & highest-reach felony case. Covert street arrest, warrantless iPhone seizure, ex parte 45-day restoration order, Feb 2026 Leavey restoration.' },
  { id: 'C5', label: 'Case 664676 (Mar 2022)', short: '664676', type: 'Case', degree: 12, betweenness: 0.0, reach: '27.8%', role: 'Housing intersector collapse + Economic Incentivization root cause. Only root-cause coded case; overnight hold with No Complaint Filed.' },
  { id: 'C6', label: '22-1-04242-3 SEA (2022–2026)', short: '22-1-04242-3', type: 'Case', degree: 11, betweenness: 0.0, reach: '27.8%', role: 'Extended 10-month pretrial confinement & 4-year competency loop without voicemail discovery; pre-signed restoration order.' },
  { id: 'C7', label: 'SCIDpda-2026 / 25-2-17456-5', short: '25-2-17456-5', type: 'Case', degree: 7, betweenness: 0.0, reach: '14.8%', role: 'Civil retaliation / housing displacement post-KIRO News interview. Bad-faith refusal of money-order tender.' },
  { id: 'A1', label: 'Seattle Police Dept (SPD)', short: 'SPD', type: 'Agency', degree: 9, betweenness: 0.004, reach: '7.4%', role: 'Sole meaningful betweenness bridge. Involved in 6 of 7 core cases; primary inter-system chokepoint.' },
  { id: 'A2', label: 'King County Jail', short: 'KC Jail', type: 'Agency', degree: 6, betweenness: 0.0007, reach: '3.7%', role: 'Secondary bridge. Detention gateway converting unfiled bookings into CBA bed-line data metrics.' },
  { id: 'A3', label: 'Seattle Municipal Court', short: 'SMC', type: 'Agency', degree: 4, betweenness: 0.0, reach: '1.9%', role: 'Municipal adjudication node for misdemeanor-level cases.' },
  { id: 'A4', label: 'King County Prosecutor', short: 'KC Prosecutor', type: 'Agency', degree: 3, betweenness: 0.0, reach: '1.9%', role: 'Prosecutorial filing & discovery node; 1,300+ days without voicemail production.' },
  { id: 'A5', label: 'King County Superior Court', short: 'KCSC', type: 'Agency', degree: 4, betweenness: 0.0004, reach: '3.7%', role: 'Felony & civil forum connecting to OCRP, WSH, and competency restoration tracks.' },
  { id: 'A6', label: 'OCRP (Competency Restoration)', short: 'OCRP', type: 'Agency', degree: 3, betweenness: 0.0, reach: '1.9%', role: 'Outpatient Competency Restoration Program implicated across 3 cases.' },
  { id: 'A7', label: 'Harborview Medical Center', short: 'Harborview', type: 'Agency', degree: 2, betweenness: 0.0, reach: '1.9%', role: 'Medicalization transfer site in Case 658959; 22-day hold, forced Haldol/Risperdal, 95% neutrophil CSF audit.' },
  { id: 'A8', label: 'Western State Hospital', short: 'WSH', type: 'Agency', degree: 2, betweenness: 0.0, reach: '1.9%', role: 'Long-term inpatient competency confinement site with 58–200 day bed-wait delays.' },
  { id: 'A9', label: "Governor's Office", short: 'Governor', type: 'Agency', degree: 2, betweenness: 0.0, reach: '1.9%', role: 'Protected-party / political sensitivity node referenced in high-reach felony cases.' },
  { id: 'A10', label: 'SCIDpda', short: 'SCIDpda', type: 'Agency', degree: 2, betweenness: 0.0, reach: '3.7%', role: 'Housing management PDA node; decoy door-knock entry and post-interview eviction.' },
  { id: 'A11', label: 'Telecare Corp', short: 'Telecare', type: 'Agency', degree: 1, betweenness: 0.0, reach: '1.9%', role: 'Downstream behavioral/housing breakdown recipient connected from SCIDpda.' },
  { id: 'A12', label: 'Public Defender / DPD', short: 'Pub. Defender', type: 'Agency', degree: 1, betweenness: 0.0, reach: '1.9%', role: 'Peripheral institutional node; stand-in defenders raised RCW 10.77 competency without factual investigation.' },
  { id: 'A13', label: 'DSHS (WA Social & Health)', short: 'DSHS', type: 'Agency', degree: 3, betweenness: 0.0002, reach: '2.5%', role: 'State competency evaluation & restoration agency; subject of Show Cause & sanctions threat.' },
  { id: 'A14', label: 'Community House MH', short: 'Comm. House', type: 'Agency', degree: 2, betweenness: 0.0, reach: '1.9%', role: 'Outpatient clinical support entity linked to Case 21-1-04347-2.' },
  { id: 'A15', label: 'Mental Health Court (SMC)', short: 'MHC', type: 'Agency', degree: 2, betweenness: 0.0, reach: '1.9%', role: 'Diversion forum receiving unexecuted "Dismiss and Refer" orders.' },
  { id: 'A16', label: "Seattle Mayor's Office", short: 'Mayor Office', type: 'Agency', degree: 2, betweenness: 0.0, reach: '1.9%', role: 'Municipal executive & protected-party designation.' },
  { id: 'A17', label: 'WA State Patrol (WSP)', short: 'WSP', type: 'Agency', degree: 2, betweenness: 0.0, reach: '1.9%', role: 'State criminal history repository retaining non-conviction arrest footprints.' },
  { id: 'A18', label: 'State Auditor / WA ESD', short: 'SAO / ESD', type: 'Agency', degree: 2, betweenness: 0.0, reach: '1.9%', role: 'State oversight & unemployment agency linked to $647M fraud and Accellion breach.' },
  { id: 'F1', label: 'Institutional Opacity', short: 'Inst. Opacity', type: 'Failure Mode', degree: 3, betweenness: 0.0, reach: '0.0%', role: 'Highest institutional footprint failure mode. Cross-track endemic pathology obscuring clerk vs. portal truth.' },
  { id: 'F2', label: 'Admin. Substitution', short: 'Admin. Subst.', type: 'Failure Mode', degree: 3, betweenness: 0.0, reach: '0.0%', role: 'Endemic competency-track failure substituting RCW 10.77 clinical framing for factual adjudication.' },
  { id: 'F3', label: 'No Complaint Filed', short: 'No Complaint', type: 'Failure Mode', degree: 2, betweenness: 0.0, reach: '0.0%', role: 'Recurring filing failure: liberty deprivation followed by prosecutorial non-filing.' },
  { id: 'F4', label: 'Diagnostic Looping', short: 'Diag. Looping', type: 'Failure Mode', degree: 2, betweenness: 0.0, reach: '0.0%', role: 'Clinical capture pattern sustaining multi-year continuances (60+ hearings).' },
  { id: 'F5', label: 'Competency Bypass', short: 'Comp. Bypass', type: 'Failure Mode', degree: 1, betweenness: 0.0, reach: '0.0%', role: 'Case-specific clinical bypass routing Case 658959 out of criminal court via in absentia hearing.' },
  { id: 'F6', label: 'Warrantless Seizure', short: 'Warrantless', type: 'Failure Mode', degree: 1, betweenness: 0.0, reach: '0.0%', role: '4th Amendment failure involving warrantless seizure of iPhone 11 Pro.' },
  { id: 'F7', label: 'Database Sync Lag (48h)', short: 'DB Sync Lag', type: 'Failure Mode', degree: 1, betweenness: 0.0, reach: '0.0%', role: 'Technical substrate of wrongful tactical detention due to expired order lag.' },
  { id: 'F8', label: 'Economic Incentivization', short: 'Econ. Incent.', type: 'Failure Mode', degree: 1, betweenness: 0.0, reach: '0.0%', role: 'SOLE root-cause mechanism: converting detention windows into bed-line metrics for union bonus talks.' },
  { id: 'F9', label: 'Weaponized Protective Orders', short: 'Weapon. Orders', type: 'Failure Mode', degree: 2, betweenness: 0.0, reach: '0.0%', role: 'Ex parte no-contact order abuse across housing and municipal arrest tracks.' },
  { id: 'F10', label: 'Restoration Order No Counsel', short: 'No Counsel Ord.', type: 'Failure Mode', degree: 2, betweenness: 0.0, reach: '0.0%', role: 'Ex parte or pre-signed 45-day inpatient restoration orders entered without defense counsel.' },
  { id: 'F11', label: 'Unidentified Agent Arrest', short: 'Covert Arrest', type: 'Failure Mode', degree: 1, betweenness: 0.0, reach: '0.0%', role: 'Street arrest by unidentified personnel in unmarked vehicles.' },
  { id: 'F12', label: 'Absence of Counsel at Junctures', short: 'Counsel Gap', type: 'Failure Mode', degree: 2, betweenness: 0.0, reach: '0.0%', role: 'Uncounseled hallway interrogation and unrepresented preliminary appearances.' },
  { id: 'F13', label: 'Undocumented Med Transfer', short: 'Orderless Xfer', type: 'Failure Mode', degree: 2, betweenness: 0.0, reach: '0.0%', role: 'Windowless-van transfer from jail to Harborview ER without judicial order.' },
  { id: 'F14', label: 'CSF Diagnostic Override', short: '95% CSF Gap', type: 'Failure Mode', degree: 1, betweenness: 0.0, reach: '0.0%', role: '95% neutrophilic lumbar puncture overridden by speculative neurosyphilis diagnosis.' },
  { id: 'F15', label: 'Unproduced Voicemail / BWC', short: 'Discovery Void', type: 'Failure Mode', degree: 2, betweenness: 0.0, reach: '0.0%', role: '1,300+ days without initiating voicemail audio/transcript and blank BWC/CAD PRA returns.' },
  { id: 'F16', label: 'Narrative Inversion (V2K/Tech)', short: 'Tech Inversion', type: 'Failure Mode', degree: 2, betweenness: 0.0, reach: '0.0%', role: 'Data-breach, digital-stalking, and V2K disclosures relabeled as "delusional themes."' },
  { id: 'F17', label: 'Dual-Memory Portal Split', short: 'Dual Memory', type: 'Failure Mode', degree: 2, betweenness: 0.0, reach: '0.0%', role: 'Public portal displays "Archived / Cause: n/a" while County Clerk dockets track 60+ active hearings.' },
  { id: 'F18', label: 'Unexecuted Dismiss & Refer', short: 'Refer Limbo', type: 'Failure Mode', degree: 1, betweenness: 0.0, reach: '0.0%', role: 'Administrative limbo where MHC referral was never executed while arrest trace persisted.' },
  { id: 'F19', label: 'Retaliatory Eviction & Tender', short: 'Eviction Retal.', type: 'Failure Mode', degree: 1, betweenness: 0.0, reach: '0.0%', role: 'Eviction served days after KIRO News safety interview; money orders accepted then claimed unpaid.' },
  { id: 'R1', label: 'Competency Oversight Reform', short: 'Comp. Oversight', type: 'Reform', degree: 3, betweenness: 0.0, reach: '0.0%', role: 'Most demanded reform. Audits RCW 10.77 referrals, bans pre-signed orders, ends competency-as-bypass.' },
  { id: 'R2', label: 'Digital Evidence Protocols', short: 'Digital Evid.', type: 'Reform', degree: 2, betweenness: 0.0, reach: '0.0%', role: 'High-priority CrR 4.7 reform closing warrantless seizure and unproduced voicemail/BWC gaps.' },
  { id: 'R3', label: 'Transparency Safeguards', short: 'Transparency', type: 'Reform', degree: 2, betweenness: 0.0, reach: '0.0%', role: 'Addresses Institutional Opacity and eliminates Public Portal vs. Clerk Docket divergence.' },
  { id: 'R4', label: 'Real-Time Digital Tracking', short: 'Real-Time Track', type: 'Reform', degree: 2, betweenness: 0.0, reach: '0.0%', role: "Targets SPD's zero-feedback arrest loop — the network's sole primary betweenness chokepoint." },
  { id: 'R5', label: 'Human-in-the-Loop Review', short: 'Human-in-Loop', type: 'Reform', degree: 2, betweenness: 0.0, reach: '0.0%', role: 'Mandatory live verification before executing CAD/protective-order arrests.' },
  { id: 'R6', label: 'Cross-Database Purge', short: 'DB Purge', type: 'Reform', degree: 2, betweenness: 0.0, reach: '0.0%', role: 'RCW 10.97.060 automated expungement of non-conviction arrest traces.' },
  { id: 'R7', label: 'Judicial Signature Requirement', short: 'Judicial Sig.', type: 'Reform', degree: 1, betweenness: 0.0, reach: '1.9%', role: 'Prohibits jail-to-hospital psychiatric transfers without signed judicial order.' },
  { id: 'R8', label: 'PDA Oversight Reform', short: 'PDA Oversight', type: 'Reform', degree: 1, betweenness: 0.0, reach: '0.0%', role: 'Statutory accountability over quasi-governmental Public Development Authorities.' },
  { id: 'R9', label: 'Protected-Party Accountability', short: 'Prot. Party Ref.', type: 'Reform', degree: 1, betweenness: 0.0, reach: '0.0%', role: 'Conflict-of-interest screening when municipal officials appear as protected parties.' },
  { id: 'R10', label: 'Tech-Harm Forensic Intake', short: 'Tech-Harm Intake', type: 'Reform', degree: 1, betweenness: 0.0, reach: '0.0%', role: 'Establishes objective forensic review for breach/electronic harassment disclosures.' },
  { id: 'X1', label: '2020 Unrest & 1.6M Breach', short: '2020/Breach', type: 'Anchor', degree: 3, betweenness: 0.0001, reach: '10.0%', role: 'Bedrock environmental catalyst: 2020 Seattle civil disorder, $647M WA ESD fraud, and Jan 2021 Accellion breach.' },
  { id: 'X2', label: '26-2-01443-4 Quiet Title', short: '26-2-01443-4', type: 'Anchor', degree: 3, betweenness: 0.0, reach: '8.0%', role: 'Proactive Majorat / Quiet Title action vs. State, Port, King County & KCRHA.' },
  { id: 'X3', label: '2:26-cv-0026-TL Federal', short: '2:26-cv-0026-TL', type: 'Anchor', degree: 3, betweenness: 0.0, reach: '12.0%', role: 'Federal W.D. Wash. habeas & 42 U.S.C. § 1983 posture consolidating due-process claims.' },
];

const NETWORK_EDGES: NetworkEdge[] = [
  { source: 'C1', target: 'A1', rel: 'Involves entity', pathway: 'spd' },
  { source: 'C1', target: 'A2', rel: 'Involves entity', pathway: 'spd' },
  { source: 'C1', target: 'A3', rel: 'Involves entity', pathway: 'all' },
  { source: 'C1', target: 'A17', rel: 'Involves entity', pathway: 'all' },
  { source: 'C1', target: 'F3', rel: 'Exposes systemic flaw', pathway: 'all' },
  { source: 'C1', target: 'F9', rel: 'Suffers procedural breakdown', pathway: 'all' },
  { source: 'C1', target: 'F12', rel: 'Suffers procedural breakdown', pathway: 'all' },
  { source: 'C1', target: 'F16', rel: 'Exposes systemic flaw', pathway: 'all' },
  { source: 'X1', target: 'C1', rel: 'Catalyzes', pathway: 'all' },
  { source: 'C2', target: 'A1', rel: 'Involves entity', pathway: 'spd' },
  { source: 'C2', target: 'A2', rel: 'Involves entity', pathway: 'spd' },
  { source: 'C2', target: 'A3', rel: 'Involves entity', pathway: 'all' },
  { source: 'C2', target: 'A7', rel: 'Involves entity', pathway: 'competency' },
  { source: 'C2', target: 'A12', rel: 'Involves entity', pathway: 'competency' },
  { source: 'C2', target: 'F2', rel: 'Exposes systemic flaw', pathway: 'competency' },
  { source: 'C2', target: 'F5', rel: 'Suffers procedural breakdown', pathway: 'competency' },
  { source: 'C2', target: 'F13', rel: 'Suffers procedural breakdown', pathway: 'competency' },
  { source: 'C2', target: 'F14', rel: 'Exposes systemic flaw', pathway: 'competency' },
  { source: 'C3', target: 'A1', rel: 'Involves entity', pathway: 'spd' },
  { source: 'C3', target: 'A2', rel: 'Involves entity', pathway: 'spd' },
  { source: 'C3', target: 'A3', rel: 'Involves entity', pathway: 'all' },
  { source: 'C3', target: 'A15', rel: 'Involves entity', pathway: 'competency' },
  { source: 'C3', target: 'F7', rel: 'Exposes systemic flaw', pathway: 'spd' },
  { source: 'C3', target: 'F18', rel: 'Suffers procedural breakdown', pathway: 'competency' },
  { source: 'C3', target: 'F15', rel: 'Suffers procedural breakdown', pathway: 'all' },
  { source: 'C4', target: 'A1', rel: 'Involves entity', pathway: 'spd' },
  { source: 'C4', target: 'A2', rel: 'Involves entity', pathway: 'spd' },
  { source: 'C4', target: 'A5', rel: 'Involves entity', pathway: 'competency' },
  { source: 'C4', target: 'A6', rel: 'Involves entity', pathway: 'competency' },
  { source: 'C4', target: 'A8', rel: 'Involves entity', pathway: 'competency' },
  { source: 'C4', target: 'A13', rel: 'Involves entity', pathway: 'competency' },
  { source: 'C4', target: 'A14', rel: 'Involves entity', pathway: 'competency' },
  { source: 'C4', target: 'A16', rel: 'Involves entity', pathway: 'all' },
  { source: 'C4', target: 'F4', rel: 'Suffers procedural breakdown', pathway: 'competency' },
  { source: 'C4', target: 'F6', rel: 'Suffers procedural breakdown', pathway: 'spd' },
  { source: 'C4', target: 'F10', rel: 'Suffers procedural breakdown', pathway: 'competency' },
  { source: 'C4', target: 'F11', rel: 'Suffers procedural breakdown', pathway: 'spd' },
  { source: 'C5', target: 'A1', rel: 'Involves entity', pathway: 'spd' },
  { source: 'C5', target: 'A2', rel: 'Involves entity', pathway: 'economic' },
  { source: 'C5', target: 'A3', rel: 'Involves entity', pathway: 'all' },
  { source: 'C5', target: 'A15', rel: 'Involves entity', pathway: 'competency' },
  { source: 'C5', target: 'F3', rel: 'Exposes systemic flaw', pathway: 'economic' },
  { source: 'C5', target: 'F8', rel: 'Exposes systemic flaw', pathway: 'economic' },
  { source: 'C5', target: 'F9', rel: 'Suffers procedural breakdown', pathway: 'all' },
  { source: 'C6', target: 'A1', rel: 'Involves entity', pathway: 'spd' },
  { source: 'C6', target: 'A4', rel: 'Involves entity', pathway: 'all' },
  { source: 'C6', target: 'A5', rel: 'Involves entity', pathway: 'competency' },
  { source: 'C6', target: 'A6', rel: 'Involves entity', pathway: 'competency' },
  { source: 'C6', target: 'A9', rel: 'Involves entity', pathway: 'all' },
  { source: 'C6', target: 'A13', rel: 'Involves entity', pathway: 'competency' },
  { source: 'C6', target: 'F2', rel: 'Exposes systemic flaw', pathway: 'competency' },
  { source: 'C6', target: 'F4', rel: 'Suffers procedural breakdown', pathway: 'competency' },
  { source: 'C6', target: 'F15', rel: 'Suffers procedural breakdown', pathway: 'all' },
  { source: 'C7', target: 'A10', rel: 'Involves entity', pathway: 'all' },
  { source: 'C7', target: 'A5', rel: 'Involves entity', pathway: 'all' },
  { source: 'C7', target: 'F19', rel: 'Suffers procedural breakdown', pathway: 'all' },
  { source: 'C7', target: 'F1', rel: 'Exposes systemic flaw', pathway: 'all' },
  { source: 'A1', target: 'A2', rel: 'Sustains structural gap', pathway: 'spd' },
  { source: 'A2', target: 'A7', rel: 'Sustains structural gap', pathway: 'competency' },
  { source: 'A10', target: 'A11', rel: 'Points to', pathway: 'all' },
  { source: 'A18', target: 'X1', rel: 'Catalyzes', pathway: 'all' },
  { source: 'A17', target: 'F7', rel: 'Sustains structural gap', pathway: 'spd' },
  { source: 'A4', target: 'F17', rel: 'Sustains structural gap', pathway: 'all' },
  { source: 'F2', target: 'R1', rel: 'Remedied by', pathway: 'reforms' },
  { source: 'F4', target: 'R1', rel: 'Remedied by', pathway: 'reforms' },
  { source: 'F10', target: 'R1', rel: 'Remedied by', pathway: 'reforms' },
  { source: 'F6', target: 'R2', rel: 'Remedied by', pathway: 'reforms' },
  { source: 'F15', target: 'R2', rel: 'Remedied by', pathway: 'reforms' },
  { source: 'F1', target: 'R3', rel: 'Remedied by', pathway: 'reforms' },
  { source: 'F17', target: 'R3', rel: 'Remedied by', pathway: 'reforms' },
  { source: 'F11', target: 'R4', rel: 'Remedied by', pathway: 'reforms' },
  { source: 'F7', target: 'R5', rel: 'Remedied by', pathway: 'reforms' },
  { source: 'F3', target: 'R6', rel: 'Remedied by', pathway: 'reforms' },
  { source: 'F13', target: 'R7', rel: 'Remedied by', pathway: 'reforms' },
  { source: 'F19', target: 'R8', rel: 'Remedied by', pathway: 'reforms' },
  { source: 'F9', target: 'R9', rel: 'Remedied by', pathway: 'reforms' },
  { source: 'F16', target: 'R10', rel: 'Remedied by', pathway: 'reforms' },
  { source: 'C7', target: 'X2', rel: 'Escalates to', pathway: 'all' },
  { source: 'C4', target: 'X3', rel: 'Escalates to', pathway: 'all' },
  { source: 'C6', target: 'X3', rel: 'Escalates to', pathway: 'all' },
];

function getNodeColor(type: NodeType): string {
  if (type === 'Case') return '#222a36';
  if (type === 'Agency') return '#9cc4ff';
  if (type === 'Failure Mode') return '#fa3636';
  if (type === 'Reform') return '#4b5563';
  return '#7c8696';
}

function getNodeShape(type: NodeType, r: number): string {
  if (type === 'Case') return `M ${-r},0 A ${r},${r} 0 1,0 ${r},0 A ${r},${r} 0 1,0 ${-r},0`;
  if (type === 'Agency') {
    const s = r * 0.92;
    return `M ${-s},${-s} L ${s},${-s} L ${s},${s} L ${-s},${s} Z`;
  }
  if (type === 'Failure Mode') {
    const h = r * 1.15;
    return `M 0,${-h} L ${h * 0.95},${h * 0.78} L ${-h * 0.95},${h * 0.78} Z`;
  }
  if (type === 'Reform') {
    const pts: string[] = [];
    for (let i = 0; i < 6; i++) {
      const ang = (Math.PI / 3) * i - Math.PI / 6;
      pts.push(`${(r * 1.05 * Math.cos(ang)).toFixed(1)},${(r * 1.05 * Math.sin(ang)).toFixed(1)}`);
    }
    return `M ${pts.join(' L ')} Z`;
  }
  const d = r * 1.15;
  return `M 0,${-d} L ${d},0 L 0,${d} L ${-d},0 Z`;
}

export const ProceduralNetworkWidget: React.FC<{ embedded?: boolean }> = ({ embedded = false }) => {
  const [layout, setLayout] = useState<LayoutMode>('clustered');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('A1');
  const [search, setSearch] = useState<string>('');
  const [pathway, setPathway] = useState<PathwayFilter>('all');
  const [containerWidth, setContainerWidth] = useState<number>(720);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const simRef = useRef<d3.Simulation<NetworkNode, d3.SimulationLinkDatum<NetworkNode>> | null>(null);
  const zoomTransformRef = useRef<d3.ZoomTransform>(d3.zoomIdentity);
  const forceCacheRef = useRef<Map<string, { x: number; y: number }>>(new Map());

  const nodeMap = useMemo(() => new Map(NETWORK_NODES.map((n) => [n.id, n])), []);

  const { visibleNodes, finalEdges } = useMemo(() => {
    const q = search.trim().toLowerCase();
    const visibleEdges = NETWORK_EDGES.filter((e) => pathway === 'all' || e.pathway === pathway);
    const pathwayNodeIds = new Set<string>();
    if (pathway !== 'all') {
      visibleEdges.forEach((e) => {
        pathwayNodeIds.add(e.source);
        pathwayNodeIds.add(e.target);
      });
    }
    const vNodes = NETWORK_NODES.filter((n) => {
      const searchMatch =
        !q ||
        n.label.toLowerCase().includes(q) ||
        n.role.toLowerCase().includes(q) ||
        n.id.toLowerCase().includes(q);
      const pathMatch = pathway === 'all' || pathwayNodeIds.has(n.id);
      return searchMatch && pathMatch;
    });
    const vSet = new Set(vNodes.map((n) => n.id));
    const fEdges = visibleEdges.filter((e) => vSet.has(e.source) && vSet.has(e.target));
    return { visibleNodes: vNodes, finalEdges: fEdges };
  }, [search, pathway]);

  // Measure container cleanly for D3 layout
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const updateWidth = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 100) {
        setContainerWidth(Math.max(rect.width, 560));
      }
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Render D3 Graph
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const width = containerWidth;
    const height = 490;
    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();
    svg.attr('viewBox', `0 0 ${width} ${height}`);

    const neighborIds = new Set<string>();
    if (selectedNodeId) {
      neighborIds.add(selectedNodeId);
      finalEdges.forEach((e) => {
        if (e.source === selectedNodeId) neighborIds.add(e.target);
        if (e.target === selectedNodeId) neighborIds.add(e.source);
      });
    }

    // Compute 5-column cluster coordinates
    const cols: Record<NodeType, { x: number; list: NetworkNode[] }> = {
      Anchor: { x: width * 0.1, list: [] },
      Case: { x: width * 0.27, list: [] },
      Agency: { x: width * 0.49, list: [] },
      'Failure Mode': { x: width * 0.71, list: [] },
      Reform: { x: width * 0.9, list: [] },
    };

    const clusterCoords = new Map<string, { cx: number; cy: number }>();
    NETWORK_NODES.forEach((n) => {
      if (cols[n.type]) cols[n.type].list.push(n);
    });
    (Object.keys(cols) as NodeType[]).forEach((type) => {
      const group = cols[type];
      const len = group.list.length;
      const padY = 40;
      const avail = height - padY * 2;
      group.list.forEach((n, idx) => {
        const stagger = type === 'Agency' || type === 'Failure Mode' ? (idx % 2 === 0 ? -1 : 1) * 24 : 0;
        const cx = group.x + stagger;
        const cy = len === 1 ? height / 2 : padY + (idx / (len - 1)) * avail;
        clusterCoords.set(n.id, { cx, cy });
      });
    });

    const gRoot = svg.append('g').attr('transform', zoomTransformRef.current.toString());

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.55, 2.8])
      .on('zoom', (event) => {
        zoomTransformRef.current = event.transform;
        gRoot.attr('transform', event.transform.toString());
      });

    svg.call(zoom).call(zoom.transform, zoomTransformRef.current);

    if (layout === 'clustered') {
      const headers = [
        { x: width * 0.1, t: 'ANCHORS' },
        { x: width * 0.27, t: 'CASES (7)' },
        { x: width * 0.49, t: 'AGENCIES (18)' },
        { x: width * 0.71, t: 'FAILURE MODES' },
        { x: width * 0.9, t: 'REFORMS (10)' },
      ];
      gRoot
        .selectAll('.col-hdr')
        .data(headers)
        .enter()
        .append('text')
        .attr('x', (d) => d.x)
        .attr('y', 18)
        .attr('text-anchor', 'middle')
        .attr('font-family', 'IBM Plex Mono, monospace')
        .attr('font-size', '9px')
        .attr('font-weight', '600')
        .attr('fill', '#222a36')
        .attr('fill-opacity', 0.7)
        .text((d) => d.t);
    }

    const simNodes: NetworkNode[] = visibleNodes.map((n) => {
      const c = clusterCoords.get(n.id) || { cx: width / 2, cy: height / 2 };
      const cached = forceCacheRef.current.get(n.id);
      return {
        ...n,
        cx: c.cx,
        cy: c.cy,
        x: layout === 'clustered' ? c.cx : cached ? cached.x : c.cx,
        y: layout === 'clustered' ? c.cy : cached ? cached.y : c.cy,
      };
    });

    const simNodeById = new Map(simNodes.map((n) => [n.id, n]));
    const simLinks = finalEdges
      .map((e) => ({
        source: simNodeById.get(e.source)!,
        target: simNodeById.get(e.target)!,
        rel: e.rel,
      }))
      .filter((l) => l.source && l.target);

    const linkG = gRoot
      .append('g')
      .selectAll('path')
      .data(simLinks)
      .enter()
      .append('path')
      .attr('fill', 'none')
      .attr('stroke', (d) => {
        const active = selectedNodeId && (d.source.id === selectedNodeId || d.target.id === selectedNodeId);
        return active ? '#fa3636' : 'rgba(34, 42, 54, 0.22)';
      })
      .attr('stroke-width', (d) => {
        const active = selectedNodeId && (d.source.id === selectedNodeId || d.target.id === selectedNodeId);
        return active ? 1.8 : 0.9;
      })
      .attr('stroke-opacity', (d) => {
        if (!selectedNodeId) return 0.7;
        return d.source.id === selectedNodeId || d.target.id === selectedNodeId ? 0.95 : 0.2;
      });

    const nodeG = gRoot
      .append('g')
      .selectAll<SVGGElement, NetworkNode>('g')
      .data(simNodes)
      .enter()
      .append('g')
      .style('cursor', 'pointer')
      .on('click', (event, d) => {
        event.stopPropagation();
        setSelectedNodeId(d.id);
      });

    nodeG
      .append('path')
      .attr('d', (d) => {
        const baseR = d.id === 'A1' ? 11 : d.type === 'Case' ? 9.5 : 7.5;
        return getNodeShape(d.type, baseR);
      })
      .attr('fill', (d) => getNodeColor(d.type))
      .attr('stroke', (d) => {
        if (d.id === selectedNodeId) return '#fa3636';
        return d.type === 'Agency' ? '#222a36' : '#f6f6f4';
      })
      .attr('stroke-width', (d) => (d.id === selectedNodeId ? 3 : d.type === 'Agency' ? 1.25 : 1.5))
      .attr('opacity', (d) => (!selectedNodeId || neighborIds.has(d.id) ? 1 : 0.25));

    nodeG
      .append('text')
      .attr('x', 12)
      .attr('y', 3)
      .attr('font-family', 'IBM Plex Mono, monospace')
      .attr('font-size', (d) => (d.id === selectedNodeId || d.id === 'A1' ? '10px' : '9px'))
      .attr('font-weight', (d) => (d.id === selectedNodeId ? '600' : '500'))
      .attr('fill', '#222a36')
      .attr('opacity', (d) => {
        if (!selectedNodeId) return d.degree >= 3 || d.type === 'Case' || d.type === 'Anchor' ? 0.95 : 0.72;
        return neighborIds.has(d.id) ? 1 : 0.16;
      })
      .text((d) => d.short);

    const updatePositions = () => {
      linkG.attr('d', (d) => {
        const sx = d.source.x ?? 0;
        const sy = d.source.y ?? 0;
        const tx = d.target.x ?? 0;
        const ty = d.target.y ?? 0;
        if (layout === 'clustered') {
          const dx = (tx - sx) * 0.5;
          return `M${sx},${sy} C${sx + dx},${sy} ${tx - dx},${ty} ${tx},${ty}`;
        }
        return `M${sx},${sy} L${tx},${ty}`;
      });
      nodeG.attr('transform', (d) => `translate(${d.x ?? 0},${d.y ?? 0})`);
      if (layout === 'force') {
        simNodes.forEach((n) => {
          if (n.x !== undefined && n.y !== undefined) {
            forceCacheRef.current.set(n.id, { x: n.x, y: n.y });
          }
        });
      }
    };

    if (simRef.current) {
      simRef.current.stop();
      simRef.current = null;
    }

    if (layout === 'clustered') {
      updatePositions();
    } else {
      const hasCached = simNodes.every((n) => forceCacheRef.current.has(n.id));
      const simulation = d3
        .forceSimulation<NetworkNode>(simNodes)
        .force(
          'link',
          d3
            .forceLink<NetworkNode, (typeof simLinks)[number]>(simLinks)
            .id((d) => d.id)
            .distance(72)
            .strength(0.35)
        )
        .force('charge', d3.forceManyBody().strength(-135))
        .force('center', d3.forceCenter(width / 2, height / 2))
        .force('collide', d3.forceCollide(19))
        .alpha(hasCached ? 0.08 : 0.85)
        .on('tick', updatePositions);

      simRef.current = simulation;

      nodeG.call(
        d3
          .drag<SVGGElement, NetworkNode>()
          .on('start', (event, d) => {
            if (!event.active) simulation.alphaTarget(0.25).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on('drag', (event, d) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on('end', (event, d) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          })
      );
    }

    svg.on('click', () => {
      setSelectedNodeId(null);
    });

    return () => {
      if (simRef.current) {
        simRef.current.stop();
        simRef.current = null;
      }
    };
  }, [layout, selectedNodeId, visibleNodes, finalEdges, containerWidth]);

  const inspectedNode = nodeMap.get(selectedNodeId || 'A1') || NETWORK_NODES[7];
  const connectedEdges = NETWORK_EDGES.filter(
    (e) => e.source === inspectedNode.id || e.target === inspectedNode.id
  );

  const badgeStyle =
    inspectedNode.type === 'Failure Mode'
      ? 'bg-[#fa3636] text-[#f6f6f4] border-[#222a36]'
      : inspectedNode.type === 'Agency'
      ? 'bg-[#9cc4ff] text-[#222a36] border-[#222a36]'
      : inspectedNode.type === 'Reform'
      ? 'bg-[#4b5563] text-[#f6f6f4] border-[#222a36]'
      : inspectedNode.type === 'Case'
      ? 'bg-[#222a36] text-[#f6f6f4] border-[#222a36]'
      : 'bg-[#f6f6f4] text-[#222a36] border-[#222a36]/35';

  const handleReset = () => {
    setSearch('');
    setPathway('all');
    setSelectedNodeId('A1');
    setLayout('clustered');
    forceCacheRef.current.clear();
    zoomTransformRef.current = d3.zoomIdentity;
  };

  return (
    <section className={`${embedded ? '' : 'max-w-[1200px] mx-auto'} text-[#222a36]`}>
      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222a36] pb-2 mb-3 font-sans text-[10.5px] uppercase tracking-[0.12em] text-[#222a36]/70">
          <span>FIG 04.1 · CLARION SENTINEL RELATIONAL GRAPH</span>
          <span>57 NODES · 80 DIRECTIONAL EDGES</span>
        </div>
        <h3 className="font-display text-[26px] sm:text-[32px] leading-[1.12] font-normal tracking-[-0.015em] text-[#222a36] mb-2">
          57-node procedural justice network.
        </h3>
        <p className="text-sm text-[#222a36]/75 max-w-2xl leading-relaxed">
          Interactive relational graph mapping 7 core cases, 18 agencies, 19 failure modes, 10 statutory reforms, and 3 anchors across the Seattle Police Department betweenness bridge.
        </p>
      </div>

      {/* Controls */}
      <div className="no-print flex flex-wrap items-end gap-3 mb-5">
        <div className="flex flex-col gap-1 w-full sm:w-auto min-w-0">
          <label htmlFor="net-search" className="font-sans text-[10px] uppercase tracking-[0.1em] text-[#222a36]/70">
            Search Node or Agency
          </label>
          <input
            id="net-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="e.g. SPD, Harborview, 658959…"
            className="h-9 px-3 bg-[#f6f6f4] border border-[#222a36] text-xs font-serif text-[#222a36] placeholder-[#222a36]/45 focus:outline-none w-full sm:w-52"
          />
        </div>

        <div className="flex flex-col gap-1 w-full sm:w-auto min-w-0">
          <label htmlFor="net-pathway" className="font-sans text-[10px] uppercase tracking-[0.1em] text-[#222a36]/70">
            Diagnostic Pathway
          </label>
          <select
            id="net-pathway"
            value={pathway}
            onChange={(e) => setPathway(e.target.value as PathwayFilter)}
            className="w-full max-w-full sm:w-auto h-9 px-3 bg-[#f6f6f4] border border-[#222a36] text-xs font-serif text-[#222a36] focus:outline-none"
          >
            <option value="all">Full 80-Edge Topology</option>
            <option value="spd">SPD Chokepoint (6 of 7 Cases)</option>
            <option value="competency">RCW 10.77 / 71.05 Competency Loop</option>
            <option value="economic">Economic Incentivization Root Cause</option>
            <option value="reforms">Failure Modes → Statutory Reforms</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setLayout('clustered')}
            className={`h-9 px-3.5 border border-[#222a36] font-sans text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
              layout === 'clustered'
                ? 'bg-[#222a36] text-[#f6f6f4]'
                : 'bg-[#f6f6f4] text-[#222a36] hover:bg-[#9cc4ff]/35'
            }`}
          >
            Clustered
          </button>
          <button
            type="button"
            onClick={() => setLayout('force')}
            className={`h-9 px-3.5 border border-[#222a36] font-sans text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
              layout === 'force'
                ? 'bg-[#222a36] text-[#f6f6f4]'
                : 'bg-[#f6f6f4] text-[#222a36] hover:bg-[#9cc4ff]/35'
            }`}
          >
            Force-Directed
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="h-9 px-3.5 border border-[#222a36] bg-[#f6f6f4] hover:bg-[#f6f6f4] font-sans text-[11px] uppercase tracking-[0.08em] text-[#222a36] cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Canvas + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 min-w-0 bg-[#f6f6f4] border border-[#222a36]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-[#222a36]/25 bg-[#f6f6f4] font-sans text-[10.5px] text-[#222a36]/75">
            <span>Click any node to isolate its 1-hop neighborhood. Drag or scroll to pan/zoom.</span>
            <span className="font-mono font-semibold text-[#222a36] tabular-nums">
              {visibleNodes.length} Nodes / {finalEdges.length} Edges
            </span>
          </div>

          <svg
            ref={svgRef}
            className="w-full h-[340px] sm:h-[490px] block cursor-grab active:cursor-grabbing bg-[#f6f6f4]"
            role="img"
            aria-label="Interactive 57-node relational network"
          />

          <div className="flex flex-wrap gap-3 sm:gap-4 px-3.5 py-2.5 border-t border-[#222a36]/25 bg-[#f6f6f4] font-mono text-[10.5px] text-[#222a36]">
            <span><strong style={{ color: '#222a36' }}>●</strong> Cases (7)</span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block w-2.5 h-2.5 bg-[#9cc4ff] border border-[#222a36]" />
              Agencies (18)
            </span>
            <span><strong style={{ color: '#fa3636' }}>▲</strong> Failure Modes (19)</span>
            <span><strong style={{ color: '#4b5563' }}>⬢</strong> Reforms (10)</span>
            <span><strong style={{ color: '#7c8696' }}>◆</strong> Anchors (3)</span>
          </div>
        </div>

        {/* Inspector */}
        <aside className="lg:col-span-5 min-w-0 bg-[#f6f6f4] border border-[#222a36] p-4 sm:p-5 flex flex-col gap-3.5" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`inline-block font-sans text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 border font-semibold ${badgeStyle}`}>
              {inspectedNode.type}
            </span>
            <span className="font-mono text-[11px] text-[#222a36]/70">NODE {inspectedNode.id}</span>
          </div>

          <h4 className="font-display text-[22px] sm:text-[24px] font-medium text-[#222a36] leading-[1.18]">
            {inspectedNode.label}
          </h4>

          <p className="text-sm text-[#222a36]/75 leading-relaxed">
            {inspectedNode.role}
          </p>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-[#f6f6f4] border border-[#222a36]/25 p-2.5">
              <span className="block font-sans text-[9.5px] tracking-[0.06em] text-[#222a36]/70">DEGREE</span>
              <span className="font-display font-normal text-2xl text-[#222a36] tabular-nums">{inspectedNode.degree}</span>
            </div>
            <div className="bg-[#f6f6f4] border border-[#222a36]/25 p-2.5">
              <span className="block font-sans text-[9.5px] tracking-[0.06em] text-[#222a36]/70">BETWEENNESS</span>
              <span className="font-display font-normal text-2xl text-[#222a36] tabular-nums">
                {inspectedNode.betweenness.toFixed(4)}
              </span>
            </div>
            <div className="bg-[#f6f6f4] border border-[#222a36]/25 p-2.5">
              <span className="block font-sans text-[9.5px] tracking-[0.06em] text-[#222a36]/70">REACH</span>
              <span className="font-display font-normal text-2xl text-[#222a36] tabular-nums">{inspectedNode.reach}</span>
            </div>
          </div>

          <div>
            <div className="font-sans text-[10px] uppercase tracking-[0.08em] text-[#222a36]/70 mb-1.5">
              Connected Edges ({connectedEdges.length})
            </div>
            <ul className="max-h-[210px] overflow-y-auto flex flex-col gap-1.5 pr-1">
              {connectedEdges.map((e, idx) => {
                const isOut = e.source === inspectedNode.id;
                const otherId = isOut ? e.target : e.source;
                const other = nodeMap.get(otherId);
                if (!other) return null;
                return (
                  <li key={`${e.source}-${e.target}-${idx}`}>
                    <button
                      type="button"
                      onClick={() => setSelectedNodeId(other.id)}
                      className="w-full text-left flex items-center justify-between gap-2 px-2.5 py-1.5 bg-[#f6f6f4] border border-[#222a36]/25 hover:border-[#222a36] hover:bg-[#9cc4ff]/25 text-xs text-[#222a36] cursor-pointer transition-colors"
                    >
                      <span>
                        <strong>{isOut ? '→' : '←'} {other.short}</strong>{' '}
                        <span className="text-[#222a36]/70">({other.type})</span>
                      </span>
                      <span className="font-mono text-[9.5px] uppercase px-1.5 py-0.5 bg-[#f6f6f4] text-[#fa3636] border border-[#fa3636] shrink-0 font-semibold">
                        {e.rel}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
};
