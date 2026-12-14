export interface Annotation {
  id: string;
  anchorText: string;
  type: 'editorial' | 'forensic' | 'precedent' | 'psychoanalytic' | 'frequency';
  note: string;
  author: string; // e.g., 'James Strachey [Ed.]', 'Forensic Audit Team', 'Legal Doctrine'
  pageRef?: string;
  caseRef?: string;
}

export interface CaseStudy {
  id: string;
  caseNumber: string;
  title: string;
  court: string;
  year: string;
  dates: string;
  judge: string;
  cause: string;
  disposition: string;
  discrepancyScore: number; // 0-100
  layer: 'Epistemic' | 'Institutional' | 'Psychological' | 'Psychological & Cultural Force' | 'Forward Trajectory';
  primaryMechanism: string;
  constitutionalViolations: string[];
  governingPrecedents: string[];
  summary: string;
  proceduralCollapse: string;
  evidentiaryLandscape: string;
  proposedReforms: string[];
  sourceClassification: 'Certified Record' | 'Official Docket' | 'Civil Filing' | 'Audit Finding';
}

export interface Chapter {
  id: string;
  number: string;
  romanNumeral: string;
  title: string;
  germanSubtitle?: string; // Freud SE tradition: e.g. "Das Unbewußte des Amtsapparats"
  epistemicLayer: 'Epistemic/Cognitive' | 'Institutional Incentive' | 'Psychological & Cultural Force' | 'Forward Trajectory' | 'Cross-Cutting';
  summaryDeck: string;
  sections: {
    title: string;
    paragraphs: string[];
    callout?: {
      title: string;
      text: string;
      citation?: string;
    };
    table?: {
      headers: string[];
      rows: string[][];
      caption: string;
    };
  }[];
  interactiveDiagram?: 'motifs' | 'bypass' | 'stratigraphy' | 'telemetry' | 'jurisprudence' | 'labAudit' | 'network' | 'reclamation';
  marginalia: Annotation[];
}

export const RESEARCH_METADATA = {
  editionTitle: "The Comprehensive and Coherent Edition of the Forensic, Systemic, and Psychoanalytic Works",
  volume: "Volume I (2021–2026)",
  monographTitle: "DEMOPOCRISY: Systemic Mapping and Procedural Analysis of Due Process Failures in King County Judicial Proceedings",
  subtitle: "An Empirical, Mathematical, and Comparative Analysis of Administrative Compression, Competency Restoration Loops, and Federal Constitutional Conflicts",
  author: "Shane Jonathan Lozenich",
  collective: "Demopocrisy Research Collective / Legal Systemic Mapping Group",
  date: "Revised & Expanded Edition — October 2026",
  meanDiscrepancy: 89.75,
  casesAudited: 9,
  juryTrialsHeld: 0,
  cumulativeDetentionDays: "365+",
  noComplaintDismissals: 4,
  involuntaryPsychHolds: 2,
  networkNodes: 57,
  networkEdges: 80,
  spdCentrality: "0.0040 (Highest Betweenness)",
  colorFrequencyAnchor: "#9cc4ff", // Archival Slate Blue
  headerAccentColor: "#fa3636", // Vivid red accent
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-658931",
    caseNumber: "Case No. 658931",
    title: "The City of Seattle vs. Shane Lozenich",
    court: "Seattle Municipal Court",
    year: "2021",
    dates: "March 7–8, 2021 (24-hour detention)",
    judge: "Catherine McDowall",
    cause: "Alleged Violation of Domestic Violence No-Contact Order",
    disposition: "Dismissed Without Prejudice — No Complaint Filed",
    discrepancyScore: 88,
    layer: "Institutional",
    primaryMechanism: "Pre-charge custodial arrest and overnight hold executed without a formal criminal complaint ever being filed.",
    constitutionalViolations: [
      "Fourth Amendment: Unreasonable seizure and detention without active criminal charge",
      "Fourteenth Amendment: Deprivation of liberty without due process",
      "Prosecutorial Duty Breach: Failure to file formal complaint under Wash. CrRLJ 3.2.1"
    ],
    governingPrecedents: ["Gerstein v. Pugh, 420 U.S. 103 (1975)", "County of Riverside v. McLaughlin, 500 U.S. 44 (1991)"],
    summary: "On March 7, 2021, officers pulled the defendant from his bed and arrested him for an alleged order violation during pandemic lockdowns and following the 1.6M-record State Auditor's Office breach. The prosecution failed to file a formal complaint; the case was dismissed the next morning, yet created a permanent unconstitutional law enforcement arrest footprint in state databases.",
    proceduralCollapse: "Arrest → In-custody booking → Arraignment → No complaint filed → Dismissal without prejudice → Permanent uncorrected database arrest trace.",
    evidentiaryLandscape: "The record was characterized by total absence of prosecutorial complaint and non-documentation of the subject's prior abuse reports. Police had refused to file reports citing pandemic precinct closures.",
    proposedReforms: ["Real-time digital booking-to-prosecutor tracking", "48-hour mandatory automatic release triggers", "Automatic database purge following no-complaint dismissals"],
    sourceClassification: "Certified Record"
  },
  {
    id: "case-658959",
    caseNumber: "Case No. 658959",
    title: "The City of Seattle vs. Shane Lozenich",
    court: "Seattle Municipal Court",
    year: "2021",
    dates: "March 10–24, 2021 (14 days jail) + 22-day Harborview Hold",
    judge: "Catherine McDowall & Damon Shadid",
    cause: "Violation of No-Contact Order, Theft ($40 consensual food loan)",
    disposition: "Dismissed Without Prejudice; Referred to Involuntary Psychiatric Care",
    discrepancyScore: 92,
    layer: "Epistemic",
    primaryMechanism: "'Dismiss and defer' criminal-to-medical pipeline without judicial order, Sell findings, or informed consent.",
    constitutionalViolations: [
      "Fourteenth Amendment: Involuntary medical transfer and psychotropic battery without Sell-compliant inquiry",
      "Sixth Amendment: Complete lack of counsel during transfer and emergency medication phases",
      "Fourth Amendment: Transport and detention without documented court authorization"
    ],
    governingPrecedents: ["Sell v. United States, 539 U.S. 166 (2003)", "Washington v. Harper, 494 U.S. 210 (1990)", "Riggins v. Nevada, 504 U.S. 127 (1992)"],
    summary: "Following an arrest where the defendant retrieved belongings and accepted a consensual $40 loan, a stand-in defender immediately invoked competency at arraignment. After case dismissal, the defendant was subjected to an undocumented inter-agency transfer in street clothes to Harborview Hospital, physically restrained in leather straps, and injected with Haloperidol and Risperdal, triggering severe acute dystonia.",
    proceduralCollapse: "Custodial arrest with unidentified personnel in camouflage → Competency invoked as procedural shortcut → Criminal dismissal → Undocumented inter-agency hospital transfer → 22-day involuntary hold exceeding insurer release recommendations.",
    evidentiaryLandscape: "Lumbar puncture CSF panel (HMC-LAB-2021-0329) showed 87 nucleated WBCs with 95% neutrophils—clinically indicating acute inflammation, directly contradicting the lymphocytic profile required for neurosyphilis. Yet clinicians assigned neurosyphilis and psychosis without confirmatory labs.",
    proposedReforms: ["Mandatory written judicial authorization for medical transfers", "Independent forensic audit of clinical overrides of biological data", "Enforceable informed-consent thresholds"],
    sourceClassification: "Official Docket"
  },
  {
    id: "case-660121",
    caseNumber: "Case No. 660121",
    title: "The City of Seattle vs. Shane Lozenich",
    court: "Seattle Municipal Court",
    year: "2021",
    dates: "May 15–17, 2021 (2 days detention)",
    judge: "Faye Chess",
    cause: "Violation of No-Contact Order",
    disposition: "Dismissed — Unexecuted 'Dismiss and Refer' to Mental Health Court",
    discrepancyScore: 85,
    layer: "Epistemic",
    primaryMechanism: "Automated police CAD database synchronization error flagging an expired protective order as active.",
    constitutionalViolations: [
      "Fourth Amendment: Exclusionary rule violation; arrest based on systemic administrative database lag",
      "Fourteenth Amendment: Denial of equal protection via automatic psychiatric redirection of valid factual defenses",
      "Record Integrity: Active criminal trace persisting in state registries post-dismissal"
    ],
    governingPrecedents: ["Arizona v. Evans, 514 U.S. 1 (1995)", "Herring v. United States, 555 U.S. 135 (2009)", "Graham v. Connor, 490 U.S. 386 (1989)"],
    summary: "The defendant went to retrieve mail after the homeowner explicitly texted permission. An automated dispatch sync delay displayed an expired DVPO as active. Responding officers executed a multi-vehicle tactical containment and ignored exculpatory text messages. At arraignment, the prior evaluation from Case 658959 was reused, and a Mental Health Court referral was ordered but never executed.",
    proceduralCollapse: "Database sync lag → Tactical arrest on expired order → Exculpatory text evidence disregarded → Re-use of prior competency evaluation → Unexecuted administrative referral.",
    evidentiaryLandscape: "Text messages showing homeowner consent were ignored. Concurrently, Seattle Police Officers Guild (SPOG) filed grievances seeking anonymity for officers attending the Jan. 6 rally, creating an institutional asymmetry where officers remained shielded while the defendant faced hyper-visibility.",
    proposedReforms: ["Mandatory human-in-the-loop verification before executing automated CAD flags", "Automated cross-database purge upon dismissal", "Public registry of dismissed database errors"],
    sourceClassification: "Certified Record"
  },
  {
    id: "case-664676",
    caseNumber: "Case No. 664676",
    title: "The City of Seattle vs. Shane Lozenich",
    court: "Seattle Municipal Court",
    year: "2022",
    dates: "March 30–31, 2022 (Overnight detention)",
    judge: "Damon Shadid",
    cause: "Violation of a Court Order",
    disposition: "No Complaint Filed; Case Dismissed",
    discrepancyScore: 89,
    layer: "Institutional",
    primaryMechanism: "Mechanical protective order enforcement overriding contextual in-person consent; unrepresented dismissal.",
    constitutionalViolations: [
      "Fourth Amendment: Custodial detention without active judicial authorization or filed complaint",
      "Sixth Amendment: Absolute deprivation of defense counsel at custody and arraignment",
      "Fourteenth Amendment: Stricken arraignments and unreviewed administrative referrals"
    ],
    governingPrecedents: ["Rothgery v. Gillespie County, 554 U.S. 191 (2008)", "Gideon v. Wainwright, 372 U.S. 335 (1963)"],
    summary: "While leaving to buy groceries with his former roommate—who explicitly told officers on scene that the defendant was staying with his consent—officers asserted the court order superseded personal consent. The 10:05 AM arraignment was cancelled and stricken without explanation; the defendant was held without counsel and dismissed without a complaint.",
    proceduralCollapse: "Arrest despite victim's in-person consent → Stricken hearing → Overnight detention without counsel → Administrative Mental Health Court churn → Dismissal without complaint.",
    evidentiaryLandscape: "The arrest aligned temporally with King County Council bonus approvals ($7,500–$15,000 SPOG/KCSO recruitment incentives), raising critical questions regarding administrative churn and detention metrics as labor currency.",
    proposedReforms: ["Mandatory counsel attachment upon booking for order violations", "Contextual consent verification protocols", "Transparency disclosures for union negotiations during incarceration surges"],
    sourceClassification: "Official Docket"
  },
  {
    id: "case-21-1-04347-2",
    caseNumber: "Case No. 21-1-04347-2 SEA",
    title: "State of Washington vs. Shane Lozenich",
    court: "King County Superior Court",
    year: "2021–2026",
    dates: "July 20, 2021 – January 5, 2022 (and ongoing)",
    judge: "Karen Donohue (primary); Melinda Young (restoration order)",
    cause: "Felony Harassment, Felony Telephone Harassment (Cyberstalking), Threats to Bomb/Injure Property",
    disposition: "Case Pending — Competency Restored February 2026",
    discrepancyScore: 90,
    layer: "Psychological & Cultural Force",
    primaryMechanism: "Anonymous arrest, warrantless device seizure, and ex parte 45-day restoration order issued without prior evaluation or defense counsel.",
    constitutionalViolations: [
      "Fourth Amendment: Arrest by unidentified agents in unmarked vehicles; warrantless mobile device seizure",
      "Fifth Amendment: Interrogation without Miranda warnings",
      "Sixth Amendment: Denial of counsel during entry of 45-day inpatient restoration order",
      "Fourteenth Amendment: Restoration order entered in absentia referencing an evaluation that never took place"
    ],
    governingPrecedents: ["Riley v. California, 573 U.S. 373 (2014)", "Mapp v. Ohio, 367 U.S. 643 (1961)", "Miranda v. Arizona, 384 U.S. 436 (1966)"],
    summary: "Arrested on the street by unidentified agents in military camouflage with no badges or credentials. His mobile phone was seized without a warrant, and photocopy documents of another individual were attributed to him. Judge Melinda Young issued a 45-day restoration order to Western State Hospital without a hearing, without counsel, and without an evaluation. By February 2026, evaluator Dr. Jamie Leavey formally restored competency.",
    proceduralCollapse: "Unidentified ambush arrest → Warrantless device extraction → Ex parte pre-signed restoration order → Inpatient Western State transfer → 4-year competency stasis → Competency restored February 2026.",
    evidentiaryLandscape: "The state introduced documents the defendant never possessed. Digital research regarding the State Auditor's Office breach was reframed by evaluators as 'grandiosity' and 'cyberstalking.'",
    proposedReforms: ["Prohibition of pre-signed or ex parte restoration orders", "Mandatory warrants for digital device forensic extractions", "Public disclosure when non-uniformed agents execute arrests"],
    sourceClassification: "Official Docket"
  },
  {
    id: "case-22-1-04242-3",
    caseNumber: "Case No. 22-1-04242-3 SEA",
    title: "State of Washington vs. Shane Lozenich",
    court: "King County Superior Court",
    year: "2022–2026",
    dates: "August 10, 2022 – May 5, 2023 (10 months pretrial detention; case pending 2026)",
    judge: "Multiple Superior Court Judges",
    cause: "Felony Threats Against the Governor (Jay Inslee)",
    disposition: "Conditional Release / OCRP; Competency Restored February 2026; Trial Pending",
    discrepancyScore: 94,
    layer: "Institutional",
    primaryMechanism: "Four-year competency restoration loop as administrative substitute for trial and discovery; 10 months continuous detention without production of corpus delicti.",
    constitutionalViolations: [
      "Sixth Amendment: Terminal violation of speedy trial; 1,300+ days in prosecution limbo",
      "Fourteenth Amendment: Jackson v. Indiana violation; indefinite commitment without foreseeable trial",
      "Brady v. Maryland & Wash. CrR 4.7: Withholding the foundational alleged voicemail recording and transcript for over four years",
      "Eighth Amendment: Contaminated jail water exposure and fractured nose from cellmate assault in solitary"
    ],
    governingPrecedents: ["Jackson v. Indiana, 406 U.S. 715 (1972)", "Barker v. Wingo, 407 U.S. 514 (1972)", "Brady v. Maryland, 373 U.S. 83 (1963)"],
    summary: "The defendant was ambushed at his apartment by mixed uniformed and military-style personnel, questioned in a hallway without Miranda rights, and held for 10 months in pretrial detention. The state never produced the alleged voicemail audio or transcript. A competency restoration order was signed a full day before the scheduled hearing. Continuous continuances were granted until Dr. Jamie Leavey evaluated him as competent in February 2026.",
    proceduralCollapse: "Ambush hallway interrogation → 10-month pretrial holding without trial → Pre-signed restoration order → Unproduced voicemail discovery → Repeated omnibus continuances → Restored competency February 2026.",
    evidentiaryLandscape: "The central alleged evidence—a voicemail to Governor Inslee—has never been disclosed. Meanwhile, the Governor's Mansion perimeter breach of January 6, 2021 (100–125 physical breaches) resulted in zero on-scene arrests, highlighting stark selective enforcement against remote speech.",
    proposedReforms: ["Mandatory CrR 8.3(b) dismissal with prejudice if corpus delicti is withheld past 30 days", "Absolute 180-day hard cap on pretrial competency evaluations", "Special counsel review for prosecutions involving executive officials"],
    sourceClassification: "Official Docket"
  },
  {
    id: "case-25-2-17456-5",
    caseNumber: "Case No. 25-2-17456-5 SEA",
    title: "SCIDpda Bush Residential, LLC vs. Shane Lozenich",
    court: "King County Superior Court (Civil Housing)",
    year: "2025–2026",
    dates: "June 2025 – January 7, 2026",
    judge: "Jennifer Petersen",
    cause: "Unlawful Detainer / Summary Eviction",
    disposition: "Full Satisfaction of Judgment Filed January 7, 2026",
    discrepancyScore: 87,
    layer: "Forward Trajectory",
    primaryMechanism: "Retaliatory civil eviction by a Public Development Authority (PDA) following protected news commentary on neighborhood security.",
    constitutionalViolations: [
      "First Amendment: Retaliatory eviction for participating in an on-camera KIRO News broadcast on neighborhood safety",
      "Fair Housing / HUD Mandates: Building management refusal to accept verified third-party rent relief from Telecare Corp",
      "Duty to Mitigate: Refusal of rent cure funds and manufacturing artificial default status"
    ],
    governingPrecedents: ["Robinson v. Diamond Housing Corp., 463 F.2d 137 (D.C. Cir. 1972)", "Barela v. Superior Court, 30 Cal. 3d 244 (1981)"],
    summary: "Following his 10-month incarceration, arrears accumulated. Telecare Corp. attempted to pay back-rent in full, but SCIDpda refused to issue an invoice or accept funds. After the defendant gave an on-camera interview to KIRO News regarding security, his full name was published; eight days later, expedited eviction papers were served. The defendant fought pro se under CR 60(b) and ancestral covenant claims, forcing a Full Satisfaction of Judgment.",
    proceduralCollapse: "Incarceration gap → Third-party rental aid blocked → Protected speech in media → Eviction served in 8 days → Pro se CR 60(b) motion & covenant assertion → Full satisfaction of judgment.",
    evidentiaryLandscape: "The defendant possessed money-order receipts and Telecare correspondence confirming management's refusal to accept funds. The civil eviction court operated as a structural island, ignoring the parallel criminal competency proceedings that incapacitated the tenant.",
    proposedReforms: ["Statutory ban on summary eviction process for PDAs without prior administrative fact-finding", "Mandatory acceptance of certified third-party emergency rental relief", "Cross-linking civil housing and criminal proceedings for unified defense"],
    sourceClassification: "Civil Filing"
  },
  {
    id: "case-26-2-01443-4",
    caseNumber: "Case No. 26-2-01443-4 SEA",
    title: "Shane Lozenich vs. The State of Washington",
    court: "King County Superior Court",
    year: "2026",
    dates: "Filed January 8, 2026",
    judge: "Superior Court Presiding Department",
    cause: "Quiet Title Action / Declaratory Judgment — Seattle-Bremerton Majorat",
    disposition: "Active Sovereign Action Challenging Quasi-Governmental Immunity",
    discrepancyScore: 95,
    layer: "Forward Trajectory",
    primaryMechanism: "Sovereign quiet title action and jurisdictional challenge reversing polarity from defendant to petitioner.",
    constitutionalViolations: [
      "Subversion of Sovereign Immunity: Quasi-governmental entities (Port of Seattle, 4Culture, KCRHA) hiding behind interlocal agreements to evade constitutional liability",
      "Epistemic Invalidation: Systemic exclusion of recorded historical land covenants and ancestral title from administrative proceedings"
    ],
    governingPrecedents: ["Johnson v. M'Intosh, 21 U.S. (8 Wheat.) 543 (1823)", "United States v. Lee, 106 U.S. 196 (1882)"],
    summary: "Reversing five years of defensive criminal positioning, the litigant filed a Quiet Title action asserting recorded ancestral land covenants across the Seattle-Bremerton corridor. The filing challenges the immunity shields of quasi-governmental municipal corporations, contemporaneous with a devastating state audit revealing $13 million unaccounted for and a -$44.7M cash deficit at KCRHA.",
    proceduralCollapse: "Polarity reversal: Instead of responding to endless municipal citations, the petitioner forces the state to demonstrate its foundational title and jurisdictional authority under constitutional law.",
    evidentiaryLandscape: "Historical land grants, registered Majorat covenants, and inter-agency indemnity shields created under RCW 39.34 are brought to bear against the hollow administrative surfaces of the corporate state.",
    proposedReforms: ["Hereditary title verification probate pathways under RCW 11.02", "Prohibition of immunity shields in special-purpose public corporations", "Strict adherence to the Policy of Truth sovereign counter-architecture"],
    sourceClassification: "Audit Finding"
  }
];

export const CHAPTERS: Chapter[] = [
  {
    id: "chapter-1",
    number: "1",
    romanNumeral: "I",
    title: "The Bureaucratic Unconscious: Institutional Memory, Competency, and the Management of Dissent",
    germanSubtitle: "Das Unbewußte der Bürokratie: Institutionelles Gedächtnis und die Abwehr des Subjekts",
    epistemicLayer: "Psychological & Cultural Force",
    summaryDeck: "An inquiry into the collective psychic apparatus of the legal-medical state, modeling administrative self-preservation through the mechanics of institutional projective identification and the clash between Operational and Experiential Truth.",
    sections: [
      {
        title: "I. The Problem of Narrative Authority",
        paragraphs: [
          "When an individual's lived experience is forced into contact with courts, psychiatric hospitals, law enforcement agencies, and administrative files, a profound question of political epistemology emerges: Who has the authority to decide what counts as reality? Under standard democratic theory, public institutions are assumed to be passive, objective recorders of facts—neutral arbiters designed to administer justice, evaluate clinical conditions, and maintain public records. Yet, a forensic examination of case-level interactions reveals a far more complex reality. Legal-medical archives do not merely record events; they establish which formats of experience become legible as evidence, and conversely, which voices are rendered structurally invisible.",
          "This investigation introduces a critical tension running through the six-year legal narrative (2020–2026) of the defendant: the clash between Operational Truth and Experiential Truth. Operational Truth refers to the institution's official memory system—the dockets, timestamps, incident reports, and clinical diagnostic labels that are treated by the state as the sole authoritative reality. Experiential Truth, on the other hand, represents the lived, coherent, and historically grounded memory of the individual subject, encompassing documented personal trauma, structural breakdowns, and firsthand observations. When these two modes of truth collide, the administrative apparatus ceases to operate as a neutral processor. Instead, it shifts into an active defensive posture, utilizing its bureaucratic routines to protect its own moral self-image and operational continuity by systematically dismantling the individual's narrative authority."
        ],
        callout: {
          title: "The Epistemic Inversion Thesis",
          text: "When operational truth conflicts with experiential truth—such as when public state court portals show active cases as 'Archived — No Docket Info' while internal clerk files maintain dozens of active competency hearings—the administrative state resolves this dissonance not by investigating its own records, but by deploying defensive mechanisms designed to neutralize the speaker.",
          citation: "Monograph §1.2 & §4.1"
        }
      },
      {
        title: "II. The Symmetrical Collective Person: The Unconscious of 'We the People'",
        paragraphs: [
          "To analyze the behavior of an institution, we must first correctly identify what kind of subject it is. Since the writing of the Declaration of Independence—a document drafted by the 'then-institution' that assumed a deeply personal, highly emotional, and relational first-person collective voice ('We') in opposition to a tyrannical ruler ('He')—modern governance has operated under the legal fiction of collective personhood. If a polity can be constitutionally constituted as a collective subject—'We the People'—then its constituted administrative systems (courts, police, hospitals, and custodial facilities) must also be understood not as sterile machines, but as a collective persona with an active psychic apparatus.",
          "Just as an individual possesses memory, boundaries, ego defenses, anxieties, and a superego, the collective institution possesses functional analogues distributed across its professional roles, administrative codes, and database registries. The institution's Ego is its official public image of absolute competence, neutrality, and benevolent care. Its Memory System is the database archive. Its Anxieties are localized around legal liability, systemic failure, loss of authority, and reputational exposure. Most importantly, when confronted with a direct challenge that exposes its underlying contradictions, the institution does not merely process data; it reacts defensively to resolve the resulting shame and vulnerability. The 'Bureaucratic Unconscious' refers to the coordinated, systemic replication of these self-preserving, defensive routines, operating beneath the surface of ordinary procedures to ensure the survival of the organization at the cost of human coherence."
        ]
      },
      {
        title: "III. The Epistemological Lens-Flip: Diagnosing the State",
        paragraphs: [
          "A central contribution of this work is a radical methodological inversion: the diagnostic and evaluative labels applied by the institution to the defendant are not objective clinical findings, but are the outward, symptomatic projections of the institution's own defensive psyche. When an individual documents and reports a systemic failure—such as the 2020 Washington State Auditor's Office (SAO) data breach that compromised 1.6 million state unemployment accounts—the collective system experiences an acute 'narcissistic injury' that shatters its fragile self-image of absolute digital and administrative security.",
          "Rather than absorbing the shame of its own technical vulnerabilities, the institution's defensive apparatus immediately projects its internal incoherence onto the reporter. By labeling the individual's technologically complex reports of subsequent exploitation as 'paranoid' or 'delusional,' the system effectively flips the lens. The question of whether the state's security apparatus has failed is displaced; it is replaced by an evaluation of the reporter's sanity. By systematic mapping of these actions over six years, the defendant reverse-engineered the state's psychic operations, demonstrating that the diagnostic archive is actually a map of the institution's defensive maneuvers."
        ],
        table: {
          caption: "Table 1.1: Symmetrical Mapping of Projective Labeling and Institutional Psyche",
          headers: ["Case Phase / Timeline", "Documented Event", "Applied Label (Tdiag)", "Institutional Psyche & Defense", "Psychoanalytic Interpretation"],
          rows: [
            ["Phase 1: Inception (2020)", "SAO Data Breach (1.6M accounts); Shane reports digital exploitation.", "Unclear psychiatric diagnosis; auditory hallucinations; delusional themes; paranoia.", "Institutional Legitimacy Vulnerability & Ego Preservation.", "Projection: Facing structural technical failure, the collective system projects its internal panic, labeling the observer as 'delusional' to preserve its illusion of order."],
            ["Phase 2: Escalation (Mar–Apr 2021)", "Arrest #1 (Case 658931); involuntary hold at Harborview; physical restraints.", "Other Specified Schizophrenia; impulsive judgment; combative; argumentative.", "Reaction Formation & Narrative Invalidation.", "Coercive Caregiver Persona: To resolve collective guilt over using raw physical force and chemical restraints, the system frames self-defense as clinical pathology."],
            ["Phase 3: Reform Gridlock (July 2021–Jan 2022)", "Longest incarceration (10 months); tracks WA police reform & CBA cycles.", "Fixed delusional beliefs; tangential, loose thought process; lacks legal capacity.", "Repetition Compulsion & Group Self-Preservation.", "Instrumental Exploitation: Faced with staffing crises, the system converts pretrial detention into bed-capacity data to secure lucrative premium overtime and Guild funding."],
            ["Phase 4: Incentive Window (March 2022)", "Arrest on Mar 30, released Mar 31 (Case dismissed); coincides with $15k bonuses.", "Bipolar manic with psychosis; delusional disorder; PTSD.", "Dependency-plus-Disavowal & Splitting.", "Rapid Extraction: The system swallows the subject to generate transaction metrics for bonus approval, and then immediately dismisses the case to disavow ongoing care."],
            ["Phase 5: Trial Substitution (Aug 2022–May 2023)", "Felony cases delayed by WSH competency holds and restoration orders.", "Perseveration on unusual beliefs; inability to assist in reality-based defense.", "Intellectualization, Displacement, & Procedural Grandiosity.", "The Frame-Shift: Facing pro se civil rights and evidentiary challenges, the judiciary avoids the merits by shifting focus entirely to the speaker's state of mind."],
            ["Phase 6: Sovereignty Dispute (Early 2026)", "Shane files Quiet Title (#26-2-01443-4); evaluated competent in Feb 2026.", "Schizophrenia spectrum (provisional / early remission); odd statements.", "Counter-Dependency & Retained Control.", "Hyper-vigilant Safety Tether: Forced to recognize the subject's legal standing, the system retains provisional labels to ensure it can re-pathologize him if claims escalate."]
          ]
        }
      },
      {
        title: "IV. The Psychological Engine: Institutional Projective Identification",
        paragraphs: [
          "This 6-phase trajectory is powered by a highly structured psychological engine: Institutional Projective Identification. In interpersonal psychoanalysis, projective identification describes an unconscious process where an individual projects intolerable aspects of their own psyche onto another, actively manipulating the other into experiencing and acting out those exact projected states. When scaled to an organizational level, this mechanism allows a system to metabolize its procedural rot, resource constraints, and constitutional violations without experiencing the anxiety of self-dissolution.",
          "The institutional projective identification loop operates in four distinct, recurring stages: (1) Projection: Faced with internal operational breakdown (such as technical vulnerability or administrative gridlock), the collective system projects its internal instability onto the witness/defendant. (2) Provocation: To manage the threat, the system inflicts active, highly coercive boundary violations—including warrantless, low-threshold arrests, involuntary medical transport, prolonged solitary pretrial confinement, and chemical restraints. This severe trauma naturally provokes intense distress, anger, and self-preservational legal resistance from the individual. (3) Identification & Labeling: The system then isolates the individual's natural, traumatized reaction and enters it into the official archive as diagnostic evidence of severe, intrinsic clinical pathology ('combativeness,' 'paranoia,' 'impulsive judgment'). (4) Stabilization: The collective successfully reassures itself: 'They are irrational, not us. Our coercive intervention is purely therapeutic.' The system's moral self-image as a benevolent caregiver is saved, and its operational authority remains unchallenged."
        ]
      }
    ],
    interactiveDiagram: "motifs",
    marginalia: [
      {
        id: "m-1",
        anchorText: "collective persona",
        type: "editorial",
        note: "Editor's Note [Strachey]: Compare Freud's formulation in 'Group Psychology and the Analysis of the Ego' (1921), S.E., 18:67, wherein the collective subject reconstitutes its ego-ideal through an externalized object.",
        author: "James Strachey [Ed.]",
        pageRef: "Vol. I, p. 3"
      },
      {
        id: "m-2",
        anchorText: "Operational Truth and Experiential Truth",
        type: "psychoanalytic",
        note: "Operational Truth denotes the bureaucratic simulation of legality (timestamps, check-boxes), whereas Experiential Truth denotes the unassailable baseline of somatic and procedural experience.",
        author: "Forensic Systems Group",
        pageRef: "Monograph §1.1"
      },
      {
        id: "m-3",
        anchorText: "narcissistic injury",
        type: "psychoanalytic",
        note: "The 2020 SAO / Accellion 1.6-million-account breach functioned as an unendurable trauma to municipal administrative infallibility, immediately externalized as civilian paranoia.",
        author: "Institutional Analysis",
        pageRef: "Thesis p. 78"
      },
      {
        id: "m-4",
        anchorText: "Table 1.1",
        type: "forensic",
        note: "Verified cross-referenced against King County Superior Court Cause Nos. #658931, #658959, #21-1-04347-2, #22-1-04242-3, and #26-2-01443-4.",
        author: "Clerk Docket Register",
        pageRef: "Table 1"
      }
    ]
  },
  {
    id: "chapter-2",
    number: "2",
    romanNumeral: "II",
    title: "The Competency Bypass & The Diagnostic Loop",
    germanSubtitle: "Die prozedurale Umgehung: Klinische Einkapselung als Justizersatz",
    epistemicLayer: "Institutional Incentive",
    summaryDeck: "How lower courts systematically weaponize state mental health statutes (RCW 10.77) to suspend adversarial trial clocks under CrR 3.3 and toll state discovery duties under Brady v. Maryland.",
    sections: [
      {
        title: "I. The Anatomy of Administrative Substitution",
        paragraphs: [
          "When legal systems encounter complex technical claims, data vulnerabilities, or institutional embarrassment, lower courts can weaponize state mental health statutes (such as Washington's RCW 10.77) as administrative shortcuts. This mechanism, termed the Competency Bypass, instantly halts the criminal trial process. By raising competency, the court triggers a Speedy Trial Toll Loop under Superior Court Criminal Rule (CrR) 3.3 and freezes state discovery obligations under Brady v. Maryland. Consequently, the state avoids its constitutional burden of proving guilt beyond a reasonable doubt.",
          "The human mechanics of this shortcut are striking. In March 2021 (Case No. 658959), following an arrest where defendant Shane J. Lozenich retrieved personal belongings and accepted a consensual $40 food loan from a cash location, a stand-in public defender instantly invoked competency at arraignment without consulting the defendant or investigating the consensual transaction. In Case No. 22-1-04242-3 SEA (the Governor Jay Inslee threat docket), Lozenich spent over 10 months in continuous pretrial detention—and over 1,300 days in prosecution limbo—without the state ever producing the foundational alleged evidence: the recorded voicemail audio or its transcript."
        ],
        callout: {
          title: "The Operational Loop of the Bypass",
          text: "Allegation / Unverified Entry ➔ Tactical Arrest ➔ Competency Invoked (RCW 10.77) ➔ CrR 3.3 Clock Tolled & Discovery Suspended ➔ Indefinite Pretrial Limbo.",
          citation: "Takeaway 1 (PDF p. 13)"
        }
      },
      {
        title: "II. The Paradox of the Functional Delusional",
        paragraphs: [
          "To maintain this containment loop, courts routinely bypass basic procedural safeguards. In Case No. 21-1-04347-2 SEA, Judge Melinda Young signed a 45-day inpatient restoration order in absentia without defense counsel present, an open hearing, or a prior clinical evaluation. In Case No. 22-1-04242-3 SEA, court records show a competency restoration order was pre-signed a full day prior to its scheduled judicial hearing.",
          "This administrative machinery breaks down when subjected to rigorous clinical examination. A February 2026 forensic evaluation by DSHS evaluator Dr. Jamie Leavey (Psy.D.) demonstrated the 'paradox of the functional delusional.' Following a 98-minute clinical interview, Dr. Leavey observed linear, goal-directed speech and intact functional legal reasoning—such as understanding attorney roles, the adversarial posture of prosecution, and jury unanimity requirements. Dr. Leavey formally evaluated the subject as legally competent, proving that unusual beliefs do not equate to legal incompetence."
        ]
      },
      {
        title: "III. Doctrinal Rupture: Jackson v. Indiana and Barker v. Wingo",
        paragraphs: [
          "Under Jackson v. Indiana, 406 U.S. 715 (1972), the Fourteenth Amendment prohibits state courts from committing a criminal defendant for competency restoration for more than a reasonable period necessary to determine whether competency will be attained in the foreseeable future. In State v. Lozenich (Case No. 22-1-04242-3 SEA), maintaining continuous RCW 10.77 restoration cycles over a 4-year period—including 10 months of continuous pretrial incarceration without ever producing the foundational audio recording in discovery—violates Jackson and fails all four prongs of the Barker v. Wingo speedy trial test (length of delay, reason for delay, assertion of right, and prejudice to the defense).",
          "When institutions prioritize administrative equilibrium over constitutional adjudication, the competency process ceases to be a diagnostic safeguard and becomes an extrajudicial instrument of indefinite containment."
        ]
      }
    ],
    interactiveDiagram: "bypass",
    marginalia: [
      {
        id: "m-5",
        anchorText: "RCW 10.77",
        type: "precedent",
        note: "Revised Code of Washington Chapter 10.77: Criminally Insane — Competency to Stand Trial. Frequently paired with Superior Court Criminal Rule 3.3 to toll speedy-trial obligations.",
        author: "Statutory Annotation",
        pageRef: "RCW § 10.77.086"
      },
      {
        id: "m-6",
        anchorText: "pre-signed restoration order",
        type: "forensic",
        note: "Docket entry reveals the restoration order signed on September 13th predated the official September 14th hearing date, indicating administrative predetermination.",
        author: "Clerk Forensic Audit",
        pageRef: "Case 22-1-04242-3"
      },
      {
        id: "m-7",
        anchorText: "Dr. Jamie Leavey",
        type: "forensic",
        note: "DSHS Forensic Evaluation (Feb 2026): 'Defendant exhibits linear, organized thought process and demonstrates intact legal competence under the Dusky standard.'",
        author: "Medical/Legal Record",
        pageRef: "DSHS Eval 2026"
      }
    ]
  },
  {
    id: "chapter-3",
    number: "3",
    romanNumeral: "III",
    title: "The Stratigraphic Model of Procedural Hardening & Epistemic Inversion",
    germanSubtitle: "Das stratigraphische Modell: Die Versteinerung bürokratischer Fiktionen",
    epistemicLayer: "Epistemic/Cognitive",
    summaryDeck: "Deconstructing multi-year court dockets as vertical geological strata where initial database errors solidify into unassailable institutional dogma that later actors treat as verified fact.",
    sections: [
      {
        title: "I. The Stratigraphic Analytical Model",
        paragraphs: [
          "To analyze multi-year case dockets, this research deploys a Stratigraphic Analytical Model. Rather than viewing legal outcomes as isolated, transactional events, this model treats the case file as a vertical, layered column—a 'stratified analytical monolith.' In this framework, procedural defects are not accidental 'glitches'; they are structural features designed to maintain institutional equilibrium through administrative friction, narrative inversion, and information burial.",
          "Early administrative errors or database discrepancies do not dissipate over time; they deposit themselves as baseline strata. Subsequent institutional actors (judges, clinicians, jail staff, housing authorities) treat prior entries as settled, objective facts without re-investigating the foundational layer. Over time, an initial clerical error or unfiled charge fossilizes into permanent administrative dogma."
        ],
        table: {
          caption: "The 6 Stratigraphic Layers of Procedural Hardening",
          headers: ["Layer", "Stratigraphic Name", "Systemic Manifestation in the Case Network"],
          rows: [
            ["Layer 6", "Public Counter-Archive", "Demopocrisy & Clarion Sentinel: independent provenance-anchored counter-memory weaponizing official state records."],
            ["Layer 5", "Hardened Administrative Dogma", "Consecutive RCW 10.77 restoration orders treated as permanent status; unreviewed legal stasis across 2021–2026."],
            ["Layer 4", "Institutional Amplification", "The Extraction Bridge: unfiled municipal bookings imported to justify elevated bail; pre-signed templates; 18:1 network asymmetry."],
            ["Layer 3", "Diagnostic Substitution", "Harborview CSF discordance (87 cells, 95% neutrophils) overridden to justify 22-day involuntary hold and forced neuroleptic drugging."],
            ["Layer 2", "Database Fossilization", "Computer-Aided Dispatch (CAD) system lag; expired Domestic Violence Protection Orders remain active in police terminals."],
            ["Layer 1", "Foundational Fracture", "1.6M-record Accellion/SAO state data breach; initial no-complaint detention (Case No. 658931); unfiled police reports."]
          ]
        }
      },
      {
        title: "II. Epistemic Inversion & The Due Process Gap",
        paragraphs: [
          "This stratigraphic examination reveals an operational mechanism termed Epistemic Inversion: institutional memory (e.g., electronic police databases, automated warrants, clerk check-boxes, administrative timestamps) is granted absolute epistemic authority over human experiential truth and real-time physical evidence.",
          "Under Epistemic Inversion, two devastating conversions occur: (1) Operational Truth vs. Experiential Truth: Standardized form logs and database timestamps are treated as unimpeachable, while the subject's physical evidence, carrier logs, and exculpatory text messages are treated as nonexistent. (2) Clinical Reclassification: Rather than initiating a cyber-forensics or signal investigation when a citizen reports complex technical vulnerabilities, the apparatus reflexively reclassifies reported technical anomalies as psychiatric symptoms ('delusional themes' or 'grandiosity').",
          "This structural breakdown stems from a total vacuum in judicial procedure: lower courts lack any intermediate investigative protocol between a citizen's tech-harassment report and clinical containment."
        ]
      }
    ],
    interactiveDiagram: "stratigraphy",
    marginalia: [
      {
        id: "m-8",
        anchorText: "stratified analytical monolith",
        type: "editorial",
        note: "Editor's Note [Strachey]: Note the archaeological metaphor, conscious of Freud's famous comparison of psychoanalytic reconstruction to the excavation of buried Troy in 'Studies on Hysteria' (1895).",
        author: "James Strachey [Ed.]",
        pageRef: "Vol. I, p. 19"
      },
      {
        id: "m-9",
        anchorText: "Epistemic Inversion",
        type: "psychoanalytic",
        note: "The radical inversion wherein paper and database entries possess life, while living somatic testimony is rendered inanimate and clinically void.",
        author: "Critical Legal Studies",
        pageRef: "Monograph §1.2"
      }
    ]
  },
  {
    id: "chapter-4",
    number: "4",
    romanNumeral: "IV",
    title: "The Mathematical Physics of Demopocrisy & The Extraction Bridge",
    germanSubtitle: "Die Extraktionsbrücke: Mathematische und ökonomische Mechanik der Entropie",
    epistemicLayer: "Institutional Incentive",
    summaryDeck: "Formalizing Sovereign Case Volume, the Z-axis evidential collapse, the Pathologizing Tensor (Tdiag), and the conversion operator (Ψbridge) that monetizes human detention into union overtime and recruitment bonuses.",
    sections: [
      {
        title: "I. Sovereign Legal Volume Collapse & The Compute-Volume Equation",
        paragraphs: [
          "A sovereign legal case is a three-dimensional information construct. We define the Sovereign Case Volume (Vcase) as the product of its three systemic axes: Vcase = Width (W) × Depth (D) × Thickness (Z), evaluated continuously across legal space as Vlegal = ∫∫∫ dz dy dx.",
          "Where: Width (W) represents Adversarial Process (procedural friction, contested motions, oral arguments); Depth (D) represents Temporal Severity (statutory code depth, constitutional precedent, duration of restraint); and Thickness (Z) represents Evidential Substance (hard forensic bedrock: DNA, primary server logs, unedited transcripts, authenticated digital metadata).",
          "The primary method used by un-emoting corporate shells and administrative bodies to control and process a subject is 'flattening,' which forces the Z-axis (Evidential Thickness) to approach zero: lim(Z→0) Vcase = 0. By stripping a case of its raw, uncompressible forensic bedrock, the system converts a robust 3D legal challenge into a flat, 2D administrative surface that can be easily swept into automated procedures."
        ]
      },
      {
        title: "II. The Pathologizing Tensor & The Conversion Operator (Ψbridge)",
        paragraphs: [
          "When the Z-axis is flattened, the institutional psyche (the Dark Triad) replaces forensic evidence with a vector of qualitative clinical labels, defined as the Pathologizing Tensor (Tdiag): [Phase 1: Delusional Themes / Paranoia; Phase 2: Combative / Impaired Insight; Phase 3: Unfit to Stand Trial; Phase 4: Bipolar / Psychotic Features; Phase 5: Reality-Deficient; Phase 6: Provisional Remission].",
          "The Extraction Bridge functions as a mathematical conversion operator, Ψbridge, transforming the qualitative entries of Tdiag into quantitative, objective administrative metrics (Mmetric): Ψbridge(Tdiag) = Mmetric. Mmetric consists of Custody Detention Units (Days), Forensic Evaluation Slots (Units), and Bed-Line Occupancy Counts (Capacity %).",
          "Downstream corporate shells and labor guilds metabolize these administrative units to generate capital, secure funding leverage, and sustain operational budgets: FDark = Mmetric × v_ent, where C = ∮ Ψbridge(Tdiag) dt ∝ Guild Allocations & Staffing Bonuses. This establishes the empirical proof of Dependency-plus-Disavowal: the un-emoting system depends on qualitative diagnostic labels to extract bed-line data for $7,500–$15,000 SPOG recruitment bonuses and Corrections Guild CBA overtime allocations, while simultaneously disavowing long-term responsibility for the subject."
        ],
        callout: {
          title: "The Mathematical Proof of Demopocrisy",
          text: "Systemic Discrepancy Score (D): Dk = ∑ (ω1 Pk,i + ω2 Ck,i + ω3 Dk,i + ω4 Rk,i) × 100. Evaluated across the 8 King County dockets, D ranges from 85 to 95, with dataset mean D̄ = 89.75 / 100.",
          citation: "Monograph Eq. 1"
        }
      }
    ],
    interactiveDiagram: "telemetry",
    marginalia: [
      {
        id: "m-10",
        anchorText: "Compute-Volume Equation",
        type: "editorial",
        note: "V = W × D × Z. The reduction of Z (thickness) represents the transformation of a constitutional subject into an administrative card-index file.",
        author: "Information Architecture of Justice",
        pageRef: "Thesis p. 60"
      },
      {
        id: "m-11",
        anchorText: "Conversion Operator",
        type: "forensic",
        note: "Ψbridge converts human confinement time into state funding allocations (King County Corrections Guild CBA 295C0122, Art. 13 minimum staffing and Art. 6 mandatory overtime).",
        author: "Labor-Detention Audit",
        pageRef: "Monograph §4.3"
      }
    ]
  },
  {
    id: "chapter-5",
    number: "5",
    romanNumeral: "V",
    title: "Comparative Legal Analysis & Governing Federal Jurisprudence",
    germanSubtitle: "Vergleichende Rechtsprechungsanalyse: Verfassungsbruch in den Akten",
    epistemicLayer: "Institutional Incentive",
    summaryDeck: "Contrasting King County procedural practices against governing Supreme Court precedents on prompt probable cause, forced psychotropic medication, digital warrants, and indefinite competency commitments.",
    sections: [
      {
        title: "I. The Constitutional Rupture Matrix",
        paragraphs: [
          "To evaluate whether the King County dockets represent isolated local anomalies or reflect structural departures from constitutional law, this monograph constructs a comparative legal matrix contrasting local judicial workflows against governing federal Supreme Court and Circuit Court precedents.",
          "The findings establish that across six distinct constitutional axes (Fourth, Fifth, Sixth, Eighth, Fourteenth Amendments, and Article I of the Washington State Constitution), King County practice has systematically substituted administrative workarounds for established doctrines."
        ],
        table: {
          caption: "Comparative Matrix: King County Dockets vs. Federal Precedents",
          headers: ["King County Docket", "Operational Mechanism", "Governing Precedents", "Constitutional Axis & Doctrine"],
          rows: [
            ["Case No. 658931 (SMC 2021)", "Pre-charge hold; unfiled criminal complaint", "Gerstein v. Pugh, 420 U.S. 103; Riverside v. McLaughlin, 500 U.S. 44", "4th & 14th Amend.: Mandatory prompt charging; prohibition of arbitrary restraint."],
            ["Case No. 658959 (SMC 2021)", "'Dismiss & defer' forced psychotropic medical hold", "Sell v. United States, 539 U.S. 166; Washington v. Harper, 494 U.S. 210", "14th Amend. Due Process: Strict 4-prong bar for unconsented psychotropic drugging."],
            ["Case No. 660121 (SMC 2021)", "Automated database sync error; stale DVPO execution", "Arizona v. Evans, 514 U.S. 1; Herring v. United States, 555 U.S. 135", "4th Amend. Exclusionary Rule: Systemic administrative errors void good-faith reliance."],
            ["Case No. 664676 (SMC 2022)", "Mechanized order enforcement; unrepresented dismissal", "Rothgery v. Gillespie County, 554 U.S. 191; Gideon v. Wainwright, 372 U.S. 335", "6th Amend. Counsel: Attachment at initial appearance; mandatory defense presence."],
            ["Case No. 21-1-04347-2 (KCSC 2021)", "Anonymous arrest; warrantless digital device extraction", "Riley v. California, 573 U.S. 373; Mapp v. Ohio, 367 U.S. 643", "4th Amend. Privacy: Bright-line warrant requirement for digital cell phone searches."],
            ["Case No. 22-1-04242-3 (KCSC 2022–26)", "Competency loop as trial substitute; zero audio discovery", "Jackson v. Indiana, 406 U.S. 715; Barker v. Wingo, 407 U.S. 514; Brady v. Maryland", "6th & 14th Amend.: Prohibits indefinite commitments; enforces speedy trial boundaries."],
            ["Case No. 25-2-17456-5 (KCSC 2025)", "Retaliatory PDA eviction post-KIRO News interview", "Robinson v. Diamond Housing Corp., 463 F.2d 137; Barela v. Superior Court, 30 Cal. 3d 244", "1st Amend. Retaliation: Summary civil process cannot punish protected news commentary."],
            ["National Circuit Trend (Federal)", "Pleading barriers on technological harassment claims", "Targeted Justice v. Garland, No. 23-20342 (5th Cir. 2024); Nguyen v. DHS", "Rule 12(b)(6) Standing: High evidentiary hurdles for non-conventional tech claims."]
          ]
        }
      },
      {
        title: "II. Substantive Due Process Limits: Sell v. United States",
        paragraphs: [
          "In Sell v. United States, 539 U.S. 166 (2003), the Supreme Court established strict substantive due process limits on involuntary psychotropic medication of criminal defendants. The state must prove that: (1) important governmental interests are at stake; (2) forced medication will significantly further those interests; (3) forced medication is necessary to achieve those interests; and (4) administration of the drugs is medically appropriate.",
          "Bypassing these judicial findings via 'dismiss and defer' transfers to medical centers (as seen in Case No. 658959) constitutes a major violation of substantive due process. When criminal charges are dismissed without prejudice, the state's interest in restoring trial competency is extinguished, leaving zero constitutional justification for subsequent forced neuroleptic administration."
        ]
      }
    ],
    interactiveDiagram: "jurisprudence",
    marginalia: [
      {
        id: "m-12",
        anchorText: "Sell v. United States",
        type: "precedent",
        note: "539 U.S. 166 (2003). Requires written judicial findings on four mandatory prongs before any non-consensual psychotropic medication can be administered.",
        author: "U.S. Supreme Court Doctrine",
        pageRef: "Monograph §3.1.2"
      },
      {
        id: "m-13",
        anchorText: "Riley v. California",
        type: "precedent",
        note: "573 U.S. 373 (2014). Unanimous Supreme Court ruling holding that cell phones cannot be searched incident to arrest without an independent search warrant.",
        author: "Fourth Amendment Jurisprudence",
        pageRef: "Monograph §3.1.3"
      }
    ]
  },
  {
    id: "chapter-6",
    number: "6",
    romanNumeral: "VI",
    title: "The 7-Step Cycle of Dissonance: Operational Sequence of Due-Process Displacement",
    germanSubtitle: "Der 7-Schritte-Zyklus der Dissonanz: Operative Sequenz der Verdrängung des rechtsstaatlichen Verfahrens",
    epistemicLayer: "Epistemic/Cognitive",
    summaryDeck: "A behavioral sequence derived from the 19 structural failure modes identified across the Lozenich case network—modeling how the justice system processes friction, neutralizes constitutional safeguards, and preserves institutional authority from initial contact to procedural termination.",
    sections: [
      {
        title: "Operational Sequence: Reverse-Engineering the 19 Failure Modes",
        paragraphs: [
          "The preceding chapters established the four explanatory layers through which due-process displacement can be read: institutional incentive, epistemic inversion, the bureaucratic unconscious, and the trajectory of reclamation. What remains is the operational sequence itself—the repeatable behavioral pattern by which the system converts constitutional friction into administrative continuity. That sequence is the 7-Step Cycle of Dissonance.",
          "The cycle was not imposed a priori. It was reverse-engineered from the 19 structural failure modes documented in the Network Analysis Report and then tested against the seven primary dockets that form the empirical core of this thesis. Each step names a discrete defensive maneuver. Together they describe a closed loop that begins with the introduction of dissonant material (evidence, testimony, or constitutional claim) and ends, when successful, with the reclamation of institutional narrative authority and the burial of the original claim beneath precedent and process."
        ],
        callout: {
          title: "Key Metrics · Systemic Architecture",
          text: "7 Cycle Phases · 19 Failure Modes · 7 Mapped Cases · Sole Bridge (SPD) 0.0040 · Root Cause / Reform 1 / 0",
          citation: "Network Analysis Report · Oct 2026"
        }
      },
      {
        title: "I. From Friction to Sequence",
        paragraphs: [
          "Every constitutional claim that enters the King County judicial-medical apparatus arrives as dissonance. The apparatus does not treat dissonance as a prompt for adjudication; it treats it as a threat to continuity. The 7-Step Cycle is the set of maneuvers by which continuity is preserved.",
          "The cycle is not conspiratorial. It is emergent. Each step is locally rational for the actors who execute it—prosecutors managing dockets, evaluators managing liability, clerks managing databases, judges managing calendars. The cumulative effect, however, is the systematic displacement of the adversarial trial and the conversion of liberty into process. This is the phenomenon we have termed as due-process displacement."
        ],
        callout: {
          title: "The Continuity Axiom",
          text: "The system does not fail when it loops. It succeeds at remaining the system.",
          citation: "Operational Model §1"
        }
      },
      {
        title: "II. The Steps in Operational Detail",
        paragraphs: [
          "STEP 01 — Dissonance (Element): The cycle begins the moment material appears that cannot be smoothly absorbed. In the audited cases this material took multiple forms: physical evidence contradicting SPD CAD narratives, a defendant who insisted on trial rather than restoration, a federal filing that pierced the state procedural envelope. The system’s first registration is not 'claim to be adjudicated' but 'anomaly to be managed.'",
          "STEP 02 — Legitimation: Within hours or days the anomaly is converted into an official object—most frequently an RCW 10.77 competency order. The order simultaneously (a) pauses the speedy-trial clock, (b) relocates the subject into a clinical rather than adversarial frame, and (c) generates a paper trail that subsequent actors will treat as authoritative. Legitimation is the first and most decisive transfer of epistemic power from the subject to the institution.",
          "STEP 03 — Disqualification: Once the clinical or administrative frame is in place, the subject’s capacity to generate further dissonance is actively reduced. Appearances are limited, testimony is discounted as symptomatic, and physical presence can be replaced by remote or in-absentia proceedings. The claimant is transformed from rights-bearer into management problem.",
          "STEP 04 — Mediation (Reactive): What follows is a dense sequence of status hearings, progress reports, and stipulated continuances. These activities consume calendar time and create the optical impression of process while systematically avoiding the original claim. Mediation in this sense is not bridge-building; it is temporal absorption.",
          "STEP 05 — Dissonance (Collapse): Under the cumulative weight of detention, clinical reframing, and procedural delay, the original claim either expires or is abandoned. The friction that entered at Step 01 has been metabolized. No trial has occurred; the system has nevertheless moved the matter to a terminal state.",
          "STEP 06 — Precedent: The sequence is now available as institutional memory. Future cases presenting similar dissonance can be routed more efficiently through the same pathway. What began as an emergency response hardens into operational default. This is how local failure modes become systemic architecture.",
          "STEP 07 — Reclamation: Finally the institution reclaims narrative sovereignty. The official record—database entries, evaluation reports, minute entries—stands as the authoritative account. The subject’s version is preserved, if at all, as a pathological or non-compliant counter-narrative. Coherence is restored; the loop is closed."
        ],
        table: {
          caption: "Table 6.1: Structural Findings Across the 7-Step Cycle of Dissonance",
          headers: ["Category / Subject Area", "Findings"],
          rows: [
            ["Nature of the Model", "The Cycle is descriptive, not moral. Each individual step is locally rational. The pathology is systemic and cumulative."],
            ["Origin of Friction", "Step 01 (Dissonance – Element) is the only step that originates outside the institution. Everything that follows is an internal defensive response."],
            ["Critical Power Transfer", "The most critical transfer of power occurs at Step 02 (Legitimation). Once the anomaly has been converted into an official administrative object (especially an RCW 10.77 order), epistemic authority has already shifted. Interruption is far more difficult after this point."],
            ["Character of Precedent", "“Precedent” in Step 06 is operational precedent, not doctrinal precedent. It does not require appellate ratification; it only requires repetition until it becomes the default pathway."],
            ["Empirical Explanation", "The Cycle explains the monograph’s core empirical findings (zero jury trials, 365+ cumulative pretrial days, high discrepancy scores, SPD as sole bridge) as the measurable outputs of a repeatable sequence rather than as isolated anomalies."],
            ["Point of Intervention", "Parallel Review and the Ground-0 archival anchor are designed to strike the Cycle between Steps 01 and 03—before legitimation and disqualification have fully transferred the power to define what counts as real."]
          ]
        }
      },
      {
        title: "III. Why the Cycle Matters",
        paragraphs: [
          "Every subsequent case analysis in this volume can be read as a traversal of the cycle. The discrepancy scores, the network betweenness of the Seattle Police Department as sole bridge, the 365+ cumulative detention days, and the zero jury trials are not isolated anomalies; they are the measurable outputs of a repeatable sequence.",
          "The cycle also supplies the diagnostic criterion for intervention. Parallel Review, the Ground-0 archival anchor, and the re-inflation of the evidential Z-axis are designed precisely to interrupt the loop at its most vulnerable points—primarily between Steps 01–03, before legitimation and disqualification have fully transferred epistemic power.",
          "What the 7-Step Cycle ultimately reveals is that the system under examination does not malfunction when it fails to produce trials. It functions according to a different success criterion: the preservation of institutional continuity under conditions of constitutional friction. Understanding that criterion is the necessary precondition for any coherent theory of reform or reclamation."
        ]
      }
    ],
    marginalia: [
      {
        id: "m-20",
        anchorText: "due-process displacement",
        type: "precedent",
        note: "The systemic substitution of adversarial adjudication and evidentiary testing with administrative, clinical, and database-driven procedures. It occurs when the formal guarantees of due process (speedy trial, confrontation, jury, presentation of evidence) remain nominally intact on paper yet are functionally displaced by recursive competency loops, template orders, jurisdictional fragmentation, and the elevation of institutional records over physical evidence. The result is that liberty is converted into process while the appearance of legality is preserved.",
        author: "Critical Apparatus",
        pageRef: "Ch. VI · §I"
      },
      {
        id: "m-21",
        anchorText: "constitutional friction",
        type: "forensic",
        note: "Any material, claim, or action that cannot be smoothly absorbed by the existing administrative narrative and therefore generates resistance within the system. Typical forms include physical evidence that contradicts CAD or clinical entries, a defendant’s insistence on trial rather than restoration, a federal filing that pierces state procedural envelopes, or any assertion of rights that forces the speedy-trial clock to run. Constitutional friction is the originating stimulus of the 7-Step Cycle of Dissonance.",
        author: "Critical Apparatus",
        pageRef: "Ch. VI · Intro"
      },
      {
        id: "m-22",
        anchorText: "administrative continuity",
        type: "psychoanalytic",
        note: "The institutional priority of preserving the uninterrupted operation, internal coherence, and narrative authority of the justice-medical apparatus. Continuity is maintained by converting dissonant claims into manageable administrative objects, absorbing time through procedural activity, and ultimately reclaiming the official record. Under this criterion, the system 'succeeds' when it remains the system—even if no trial occurs and the original constitutional claim is never adjudicated.",
        author: "Critical Apparatus",
        pageRef: "Ch. VI · Intro"
      }
    ]
  },
  {
    id: "chapter-7",
    number: "7",
    romanNumeral: "VII",
    title: "Forensic Medical Audit: Laboratory Overrides & Biological Data Discordance",
    germanSubtitle: "Forensisch-medizinische Analyse: Der Widerspruch des Labors",
    epistemicLayer: "Epistemic/Cognitive",
    summaryDeck: "A clinical and laboratory audit of the March–April 2021 Harborview episode, analyzing cerebrospinal fluid discordant cytology (95% neutrophils vs. required lymphocytic pleocytosis) and diagnostic inflation.",
    sections: [
      {
        title: "I. The Harborview Lumbar Puncture Analysis",
        paragraphs: [
          "A striking clinical audit from March 2021 (Case No. 658959) illustrates how medical institutions can override biological diagnostic data to sustain administrative holds. Following an undocumented inter-agency transfer from jail to Harborview Medical Center after criminal case dismissal, a released citizen in street clothes was placed in physical leather restraints and subjected to unconsented psychotropic injections (Haloperidol and Risperdal) that induced acute medication-induced dystonia.",
          "Clinicians performed an invasive lumbar puncture. The objective cerebrospinal fluid (CSF) lab panel (HMC-LAB-2021-0329) revealed 87 nucleated WBCs/μL with a 95% neutrophilic differential, reactive FTA-ABS, positive VDRL 1:4 with explicit warnings of blood-brain barrier disruption, and negative TB/viral PCRs.",
          "In clinical neurology, a 95% neutrophilic differential indicates acute bacterial or traumatic inflammation. However, clinicians overrode this biological reality, framing the panel as a speculative 'neurosyphilis' profile—which medically requires a classic lymphocytic pleocytosis. This diagnostic substitution was used to legitimize a 22-day involuntary hold under RCW 71.05. Furthermore, clinical logs document that the patient was subjected to 10 additional days of confinement post-stabilization due entirely to administrative and discharge coordination delays."
        ],
        table: {
          caption: "Objective Laboratory Findings vs. Clinical Diagnostic Framing",
          headers: ["Diagnostic Parameter", "Recorded Laboratory Value", "Standard Clinical Expectation", "Diagnostic Implication"],
          rows: [
            ["CSF Cell Count & Differential", "87 nucleated cells/μL, 95% Neutrophils", "Lymphocytic predominance (< 5 WBCs normal)", "Contradicts neurosyphilis; indicates acute bacterial inflammation or traumatic tap."],
            ["CSF Glucose & Protein", "Glucose 62 mg/dL (Normal); Protein 47 mg/dL", "Low glucose in bacterial meningitis; elevated protein in neurosyphilis", "Normal glucose argues against bacterial meningitis; mild protein is non-specific."],
            ["CSF Serology / VDRL", "Positive 1:4; FTA-ABS Reactive", "Specific treponemal reaction", "Lab note explicitly warns: antibodies may reflect blood contamination or blood-brain barrier breakdown."],
            ["Infectious PCR Panels", "Varicella, HSV-1/2, TB, AFB: All Negative", "Negative baseline", "Ruled out systemic active viral/mycobacterial central nervous system infection."]
          ]
        }
      },
      {
        title: "II. Diagnostic Inflation and Legal Incompetency",
        paragraphs: [
          "The medical record shows a clear pattern of diagnostic inflation: (1) A neurosyphilis diagnosis based on tests that the lab itself warned were subject to false-positive interpretation; (2) A sepsis diagnosis without evidence of infection or organ dysfunction; (3) A psychosis diagnosis without documented psychiatric evaluation or toxicology; and (4) Aggressive treatment (penicillin, antipsychotics) based on incomplete or contradictory data.",
          "Crucially, these unsubstantiated clinical diagnoses were immediately fed back into municipal and superior court files. Under the doctrine of Epistemic Inversion, the court accepted the clinical narrative of severe neuropsychiatric disorder without examining the contradictory underlying laboratory data, cementing the subject's legal incompetency."
        ]
      }
    ],
    interactiveDiagram: "labAudit",
    marginalia: [
      {
        id: "m-14",
        anchorText: "neutrophilic differential",
        type: "forensic",
        note: "Harrison's Principles of Internal Medicine §374: Neurosyphilis classically presents with lymphocytic pleocytosis (50–500 cells/μL). A 95% neutrophil differential is clinically anomalous for tertiary neurosyphilis.",
        author: "Neurology Audit",
        pageRef: "HMC-LAB-2021-0329"
      },
      {
        id: "m-15",
        anchorText: "acute medication-induced dystonia",
        type: "forensic",
        note: "Clinical record notes benztropine (Cogentin) ordered alongside haloperidol to manage extrapyramidal ocular and muscular spasms.",
        author: "Pharmacology Review",
        pageRef: "Harborview Medical Log"
      }
    ]
  },
  {
    id: "chapter-8",
    number: "8",
    romanNumeral: "VIII",
    title: "Network Topology & The 57-Node Institutional Chokepoint Analysis",
    germanSubtitle: "Die Netzwerkanalyse: Chokepoints und das Schweigen der Behörden",
    epistemicLayer: "Institutional Incentive",
    summaryDeck: "Mapping the 57-node, 80-edge social network of the case series, identifying the Seattle Police Department as the sole betweenness bridge (0.0040) and revealing complete outdegree asymmetry.",
    sections: [
      {
        title: "I. The Kumu Social Network Analysis Topology",
        paragraphs: [
          "Social Network Analysis (SNA) across the case series maps 57 nodes (7 cases, 18 agencies, 19 failure modes, 10 reforms) interconnected by 80 directional edges. The network metrics—betweenness centrality, closeness centrality, degree, indegree, and reach efficiency—reveal that the justice system is structured around a small number of highly loaded institutional chokepoints operating in coordination failure.",
          "Cases, not agencies, function as the primary connective tissue of the network, aggregating failure modes and reform requirements in a way that makes the case-level events the most diagnostically informative nodes."
        ],
        table: {
          caption: "Key Network Centrality Metrics & Chokepoint Ranking",
          headers: ["Rank", "Node Identifier", "Node Type", "Metric / Score", "Systemic Significance"],
          rows: [
            ["#1", "Seattle Police Department (SPD)", "Agency", "Betweenness: 0.0040 (Highest)", "Sole structural bridge connecting case intake to prosecution and court systems."],
            ["#2", "King County Jail", "Agency", "Betweenness: 0.0007", "Secondary bridge; detention gateway between arrest and judicial processing."],
            ["#3", "King County Superior Court", "Agency", "Betweenness: 0.0004", "Tertiary bridge; connects felony-level case flow to competency and OCRP systems."],
            ["#1", "Case No. 21-1-04347-2 SEA", "Case", "Closeness: 0.311 (Degree 15)", "Diagnostic epicenter; touches 6 agencies, 5 failure modes, and 3 reform nodes."],
            ["#1", "Case No. 658959", "Case", "Reach Efficiency: 0.025 (29.6%)", "Most economical harm propagator; single undocumented transfer cascades across 29.6% of network."],
            ["#1", "Institutional Opacity (FM)", "Failure Mode", "In-Degree: 3", "Most cross-cutting pathology, linking cyberstalking, political threat, and eviction tracks."],
            ["#1", "Competency Oversight Reform (RF)", "Reform", "In-Degree: 3", "Most demanded reform node, required by three distinct case tracks."]
          ]
        }
      },
      {
        title: "II. The Outdegree Asymmetry: Institutions as Passive Sinks",
        paragraphs: [
          "The outdegree asymmetry is the most structurally telling finding in the entire dataset. Every agency except SPD, King County Jail, Superior Court, and SCIDpda has zero outdegree. This means institutional actors in this system function exclusively as passive recipients of case-generated connections—they do not point outward to downstream nodes, do not initiate reform relationships, and do not generate inter-agency accountability pathways.",
          "Only cases identify failure modes; only cases demand reforms; and only three agencies acknowledge downstream coordination failures. This proves that accountability bottlenecks at the law enforcement intake point before reaching the institutions responsible for due process review."
        ]
      }
    ],
    interactiveDiagram: "network",
    marginalia: [
      {
        id: "m-16",
        anchorText: "Betweenness: 0.0040",
        type: "forensic",
        note: "SPD holds a betweenness centrality score of 0.0040 while all prosecutorial and judicial bodies hold zero, proving that information bottlenecks at police intake.",
        author: "Kumu SNA Audit",
        pageRef: "Report p. 99"
      },
      {
        id: "m-17",
        anchorText: "Outdegree = 0",
        type: "psychoanalytic",
        note: "Outdegree zero corresponds psychoanalytically to the psychic defense of refusal to acknowledge feedback—institutions absorb trauma without self-correcting.",
        author: "Systems Theory",
        pageRef: "Monograph §4.2"
      }
    ]
  },
  {
    id: "chapter-9",
    number: "9",
    romanNumeral: "IX",
    title: "Sovereign Counter-Architecture: The Policy of Truth & The Parallel Review Framework",
    germanSubtitle: "Die Gegenarchitektur: Das Wahrheitsgebot und die Parallele Revision",
    epistemicLayer: "Forward Trajectory",
    summaryDeck: "Re-inflating the Z-axis of evidential depth, deploying Ground-0 archival anchoring, establishing the Demopocrisy Counter-Archive, and codifying the five statutory reform directives.",
    sections: [
      {
        title: "I. The Parallel Review Framework: Decoupling Clinical Care from Evidentiary Investigation",
        paragraphs: [
          "To dismantle administrative substitution, public-interest architects propose the Parallel Review Framework. This policy mandates that clinical evaluations and technical/evidentiary investigations must operate on separate, decoupled tracks.",
          "Under the Dual-Track Framework: (1) Clinical Track: Focuses exclusively on medical triage, immediate safety, capacity review, and voluntary care. Clinical notes cannot be used to suspend evidentiary discovery or invalidate technical claims. (2) Evidentiary Track: Focuses on technical audits, network log analysis, witness interviews, chain-of-custody preservation, and formal trial adjudication."
        ],
        callout: {
          title: "The Core Reform Directives",
          text: "1. Real-Time Digital Tracking: Linking jail bookings directly to prosecutorial intake queues with automatic release triggers. 2. Human-in-the-Loop Verification: Mandating manual verification of CAD dispatch alerts prior to tactical arrests. 3. Statutory Limits on Competency: Prohibiting competency evaluations from indefinitely tolling CrR 3.3 or suspending Brady discovery. 4. Digital Forensics Protocols: Establishing independent technical verification protocols for breach and network reports prior to psychiatric referral. 5. Prohibition of Economic Incentivization of Detention: Banning detention volume data from being harvested in police-union and corrections CBAs.",
          citation: "Parallel Review Framework §5"
        }
      },
      {
        title: "II. Re-Inflating the Z-Axis: The Policy of Truth",
        paragraphs: [
          "To break free from administrative containment, the subject must transition from 'Reactive Mediation' to 'Endogenous Generation,' acting as the active Charioteer-Administrator of their own record.",
          "Re-inflation requires forcing the Z-axis (Evidential Thickness) to remain strictly locked above zero (Z ≫ 0) by replacing 'thin' administrative paperwork with 'thick' forensic bedrock: injecting raw digital metadata, IP server logs, DNA evidence, and chronological discovery logs directly into the public record.",
          "Ground-0 Archival Key Locking: Utilizing an independent primary-record verification key as a stabilizing anchor to align the subject's empirical record with structural legal architecture, resisting cognitive fragmentation. By assembling an uncompressible, independent counter-archive that juxtaposes public state court portal screens ('Archived — No Docket Info') against certified active county dockets (60+ hearings), the subject reclaims narrative sovereignty."
        ]
      }
    ],
    interactiveDiagram: "reclamation",
    marginalia: [
      {
        id: "m-18",
        anchorText: "Ground-0 Archival Key",
        type: "frequency",
        note: "Forensic stabilizing anchor established in Policy of Truth Ground 0 as an evidentiary root of trust against cybernetic administrative gaslighting.",
        author: "Sovereign Narrative Architecture",
        pageRef: "Policy of Truth §5.1"
      },
      {
        id: "m-19",
        anchorText: "Charioteer-Administrator",
        type: "editorial",
        note: "Editor's Note [Strachey]: Evoking Plato's Phaedrus dialogue (the charioteer steering the two horses of the soul), here translated into the subject governing their own legal record rather than submitting to bureaucratic processing.",
        author: "James Strachey [Ed.]",
        pageRef: "Vol. I, p. 81"
      }
    ]
  }
];

export const CONCORDANCE_TERMS = [
  { term: "Due Process Gap", count: 48, category: "Core Concept", definition: "The functional space between formal constitutional rhetoric and operational administrative reality under systemic stress." },
  { term: "Competency Bypass", count: 42, category: "Mechanism", definition: "Weaponizing state mental health statutes (RCW 10.77) to halt criminal trials, toll speedy trial clocks (CrR 3.3), and freeze Brady discovery." },
  { term: "Epistemic Inversion", count: 35, category: "Epistemology", definition: "Granting absolute epistemic authority to electronic databases and forms over human experiential truth and physical evidence." },
  { term: "Stratigraphic Model", count: 29, category: "Methodology", definition: "Analyzing multi-year legal case records as vertical geological strata where early flaws harden into unassailable dogma." },
  { term: "Bureaucratic Unconscious", count: 26, category: "Psychoanalysis", definition: "The coordinated, systemic replication of self-preserving defensive routines operating beneath the surface of ordinary procedures." },
  { term: "Extraction Bridge", count: 31, category: "Political Economy", definition: "The functional interface converting qualitative psychiatric labels into quantitative administrative metrics metabolized for union bonuses and budgets." },
  { term: "Z-Axis / Evidential Thickness", count: 38, category: "Information Architecture", definition: "The third dimension of legal volume (forensic substance: DNA, server logs, metadata) that institutions flatten toward zero (Z → 0)." },
  { term: "Parallel Review", count: 27, category: "Reform", definition: "Mandatory dual-track framework decoupling clinical medical triage from independent technical and evidentiary investigation." },
  { term: "Systemic Discrepancy Index (D)", count: 24, category: "Metric", definition: "Mathematical formulation Dk = ∑ (w1 P + w2 C + w3 D + w4 R) measuring institutional deviation from constitutional baselines (Mean D̄ = 89.75)." },
  { term: "Ground-0 Z-Axis Key", count: 18, category: "Frequency Anchor", definition: "Independent forensic anchor used to lock the Z-axis (Z ≫ 0) and resist cognitive fragmentation." }
];

export const PRECEDENT_AUTHORITIES = [
  { caseName: "Jackson v. Indiana", citation: "406 U.S. 715 (1972)", axis: "14th Amend. Due Process", rule: "Prohibits indefinite pretrial commitment of a criminal defendant based solely on incompetence to stand trial without a substantial probability of restoration." },
  { caseName: "Sell v. United States", citation: "539 U.S. 166 (2003)", axis: "14th Amend. Bodily Integrity", rule: "Establishes a strict 4-prong constitutional test before the state may involuntarily administer antipsychotic drugs to render a defendant competent." },
  { caseName: "Riley v. California", citation: "573 U.S. 373 (2014)", axis: "4th Amend. Digital Privacy", rule: "Unanimously holds that police must obtain a judicial search warrant before examining digital information on a cell phone seized upon arrest." },
  { caseName: "Barker v. Wingo", citation: "407 U.S. 514 (1972)", axis: "6th Amend. Speedy Trial", rule: "Four-factor balancing test (length of delay, reason for delay, assertion of right, prejudice) to determine Sixth Amendment speedy trial violations." },
  { caseName: "Gerstein v. Pugh", citation: "420 U.S. 103 (1975)", axis: "4th Amend. Seizure", rule: "Mandates a prompt judicial determination of probable cause as a prerequisite to extended restraint of liberty following warrantless arrest." },
  { caseName: "County of Riverside v. McLaughlin", citation: "500 U.S. 44 (1991)", axis: "4th Amend. Prompt Review", rule: "Requires judicial determination of probable cause within 48 hours of warrantless arrest, forbidding delays for administrative convenience." },
  { caseName: "Rothgery v. Gillespie County", citation: "554 U.S. 191 (2008)", axis: "6th Amend. Right to Counsel", rule: "The right to counsel attaches at an initial court appearance where the defendant is informed of formal charges and liberty is restricted." },
  { caseName: "Gideon v. Wainwright", citation: "372 U.S. 335 (1963)", axis: "6th Amend. Assistance of Counsel", rule: "Guarantees the assistance of appointed defense counsel in all critical stages of criminal prosecution." },
  { caseName: "Arizona v. Evans", citation: "514 U.S. 1 (1995)", axis: "4th Amend. Exclusionary Rule", rule: "Exclusionary rule applies when law enforcement relies on database records corrupted by systemic, reckless, or deliberate administrative failures." },
  { caseName: "Robinson v. Diamond Housing Corp.", citation: "463 F.2d 137 (D.C. Cir. 1972)", axis: "1st Amend. Anti-Retaliation", rule: "Prohibits using summary civil eviction procedures as a pretextual weapon to punish tenants for exercising protected rights or speech." }
];
