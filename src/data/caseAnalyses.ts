export interface CaseTimelineEvent {
  timestamp: string;
  title: string;
  category: string;
  description: string;
}

export interface CaseNarrativeSection {
  number: string;
  title: string;
  paragraphs: string[];
}

export interface CaseLegalCitation {
  index: number;
  authority: string;
  notes: string;
}

export interface CaseAnalysisDossier {
  id: string;
  caseKey: string; // Matches COURT_FILINGS caseKey
  orderLabel: string;
  caseNumber: string;
  shortLabel: string;
  title: string;
  statusLine: string;
  statusBadge: 'Dismissed' | 'Active' | 'Closed';
  jurisdiction: string;
  presidingJudge: string;
  allegedCause: string;
  custodyDates: string;
  closureDate: string;
  finalDisposition: string;
  executiveSummary: string[];
  timeline: CaseTimelineEvent[];
  narrativeSections: CaseNarrativeSection[];
  citations: CaseLegalCitation[];
  relatedChapterIndices: number[];
  discrepancyScore?: number;
}

export const CASE_ANALYSES: CaseAnalysisDossier[] = [
  {
    id: 'analysis-658931',
    caseKey: '658931',
    orderLabel: '01',
    caseNumber: '658931',
    shortLabel: '658931',
    title: 'The City of Seattle vs Shane Lozenich',
    statusLine: 'Seattle Municipal Court · Dismissed · Public',
    statusBadge: 'Dismissed',
    jurisdiction: 'Seattle Municipal Court',
    presidingJudge: 'Catherine McDowall',
    allegedCause: 'Violation of No Contact Order',
    custodyDates: '3/7/2021–3/8/2021',
    closureDate: '6/12/2021',
    finalDisposition: 'Case Dismissed, No Complaint Filed',
    discrepancyScore: 88,
    relatedChapterIndices: [0, 1, 2],
    executiveSummary: [
      'In March 2021, Shane Jonathan Lozenich was arrested in Seattle for an alleged violation of a domestic-violence no-contact order, held overnight in King County Jail, and brought before Judge Catherine McDowall for an in-custody arraignment. The Seattle City Attorney’s Office never filed a formal criminal complaint. The case was dismissed without prejudice, and the matter was closed on the docket on June 12, 2021. What remains is an arrest record without an underlying charging instrument.',
      'The episode occurred at the intersection of pandemic-era administrative constraints, a major state data breach that exposed personal information, and a rapidly deteriorating roommate relationship that had already generated multiple unanswered 911 calls. The result was a short period of custodial detention unsupported by a filed complaint—an outcome that raises persistent questions about due-process timing, documentation practices, and the practical limits of emergency judicial operations.'
    ],
    timeline: [
      {
        timestamp: '2021-03-07 7:00AM',
        title: 'Warrantless Arrest',
        category: 'Custodial Arrest',
        description:
          'Two SPD officers enter defendant’s bedroom, pull him from bed, handcuff him, seize devices without a warrant, omit Miranda warnings, and arrest him for alleged violation of the no-contact order. Booked into King County Jail.'
      },
      {
        timestamp: '2021-03-08 5:00PM',
        title: 'Arraignment & Dismissal',
        category: 'Release',
        description:
          'In-custody arraignment before Judge Catherine McDowall. Seattle City Attorney’s Office fails to file a formal criminal complaint. Case dismissed without prejudice; defendant released after ~24 hours, though arrest record persists.'
      },
      {
        timestamp: '2021-06-12 12:00AM',
        title: 'Administrative Closure',
        category: 'Docket Closure',
        description:
          'Case officially closed on court docket with no criminal charges ever formally documented.'
      }
    ],
    narrativeSections: [
      {
        number: '01',
        title: 'Background & Contextual Origins',
        paragraphs: [
          'Between 2020 and early 2021, COVID-19 lockdowns compressed living arrangements across Seattle. Lozenich had resided for nearly three years in a shared rental with a high-school orchestra teacher who shifted to remote instruction. Domestic proximity intensified. Concurrently, the Washington State Auditor’s Office disclosed a significant third-party file-transfer breach (Accellion) that exposed the personally identifiable information of more than 1.6 million unemployment claimants, including Lozenich. Account lockouts, spoofed messages, and communications reflecting real-time knowledge of private location and attire followed.',
          'Against this backdrop, Lozenich reported physical altercations—including a bathroom dispute in which he was bitten and a separate incident involving a knife brandished at the front door—and escalating digital harassment. Seattle Police Department officers responding to those 911 calls cited precinct closures and pandemic protocols as reasons for declining to generate formal incident reports. The combination of institutional non-response to the defendant’s reports and the later enforcement of a low-threshold protective order obtained by the roommate set the stage for the March 2021 arrest.'
        ]
      },
      {
        number: '02',
        title: 'Chronology of Events',
        paragraphs: [
          'In late February 2021, the roommate obtained an ex parte domestic-violence protection and no-contact order that incorporated an email attributed to a neighbor. King County Sheriff’s deputies served the order and directed immediate departure. After approximately one week in a hotel, Lozenich returned to the residence, relying on residual rights under a multi-year rental agreement.',
          'On the morning of March 7, 2021, two Seattle Police officers entered the bedroom, removed Lozenich from bed, handcuffed him, seized electronic devices without a warrant, and transported him to King County Jail. Miranda warnings were not administered. The following day, at the in-custody hearing, Judge McDowall dismissed the matter without prejudice because no formal complaint had been filed. Lozenich was released after roughly twenty-four hours. The arrest record remained. The case was administratively closed on June 12, 2021.'
        ]
      },
      {
        number: '03',
        title: 'Procedural Trajectory and Due-Process Considerations',
        paragraphs: [
          'The sequence—from non-documented 911 calls to overnight detention to dismissal for lack of a charging instrument—illustrates a narrow but consequential procedural failure. Washington court rules governing warrantless arrests and preliminary appearances require timely presentation of a complaint. Here the prosecuting authority did not meet that requirement, yet the administrative machinery of booking, detention, and record retention operated without interruption.',
          'Representation was fragmented under pandemic conditions, with no consistent counsel available to challenge the absence of a charging document before the hearing. Device seizure occurred without a warrant or apparent forensic inventory returned to the court record. The protective order that precipitated the arrest rested in part on an unauthenticated third-party email. These elements combined to produce a period of physical custody whose legal foundation was never formalized in a complaint.'
        ]
      },
      {
        number: '04',
        title: 'Evidentiary Asymmetry and Documentation Gaps',
        paragraphs: [
          'A defining feature of the record is selective inscription. The petitioner’s ex parte filing was processed and enforced. Multiple prior emergency calls reporting physical abuse and digital compromise generated no corresponding police incident reports. Specialized audiovisual and frequency equipment observed in the residence was never examined or logged. Devices seized at the time of arrest left no clear chain-of-custody documentation in the available court materials.',
          'Additional anomalies surrounding an adjacent residence—reports of auditory distress masked by household appliances, the unexplained departure of prior occupants, and the subsequent presence of unfamiliar individuals claiming the same identity—were noted by the defendant but never investigated or reconciled in any official record. The protection-order packet itself included an email whose authenticity and authorship were never verified. The cumulative effect is an evidentiary landscape marked more by absence than by affirmative proof.'
        ]
      },
      {
        number: '05',
        title: 'Constitutional and Statutory Dimensions',
        paragraphs: [
          'The facts engage several core protections. The overnight detention without a filed complaint implicates the Fourth Amendment’s requirement of a prompt judicial determination of probable cause following a warrantless arrest, as well as the practical operation of Washington’s rules on preliminary appearances. Warrantless seizure of personal electronic devices raises the concerns addressed in Riley v. California. The failure to administer Miranda warnings and the absence of continuous counsel touch Fifth and Sixth Amendment safeguards. The broader pattern of selective documentation—prior abuse reports left unrecorded while a low-threshold order was enforced—raises equal-protection and administrative-integrity questions under the Fourteenth Amendment and state public-records and evidence rules.',
          'None of these issues was litigated to a contested hearing because the case never advanced beyond the threshold of a filed complaint.'
        ]
      },
      {
        number: '06',
        title: 'Systemic Observations and Remedial Pathways',
        paragraphs: [
          'Case No. 658931 occupies a narrow but revealing position in the pandemic-era justice system: emergency protocols that reduced documentation of one party’s reports, low evidentiary thresholds for protective orders, fragmented public-defense capacity, and the absence of real-time linkage between booking and prosecutorial filing queues. The outcome left an arrest record without a corresponding charge—an administrative footprint that outlasted the brief custody itself.',
          'Practical remedial steps available under Washington law include non-conviction data deletion or expungement under RCW 10.97.060, Public Records Act requests for CAD logs, body-worn camera footage, booking materials, and service records, and verification of the status of any seized property. Broader structural considerations include clearer statutory standards for protective-order evidence, non-waivable requirements for documenting abuse and harassment claims even during declared emergencies, and synchronized booking-to-filing workflows that trigger automatic release when no complaint is filed within a defined window.'
        ]
      },
      {
        number: '07',
        title: 'Conclusion',
        paragraphs: [
          'The City of Seattle v. Shane Lozenich is a case study in procedural incompleteness rather than contested adjudication. An individual was taken into custody, processed, and held overnight on an alleged violation of a no-contact order; the prosecuting authority never filed the instrument that would have given that custody a formal legal foundation; the court dismissed the matter; and an arrest record remained. The surrounding context of pandemic constraints, a major data breach, and prior undocumented reports of harm supplies the conditions under which such an outcome became possible. The record that exists is defined as much by what was never written down as by what was.',
          'This analysis is drawn from the available court docket information, contemporaneous accounts, and the procedural posture of the case as closed on June 12, 2021. It is offered for public examination of the institutional and due-process questions the episode continues to raise.'
        ]
      },
      {
        number: '08',
        title: 'Controlling Case Law & Statutory Authorities',
        paragraphs: [
          'Payton v. New York, 445 U.S. 573 (1980): Establishes that the Fourth Amendment prohibits police from making a warrantless and nonconsensual entry into a suspect’s home or private bedroom to make a routine felony or misdemeanor arrest absent exigent circumstances.',
          'Riley v. California, 573 U.S. 373 (2014): Holds that law enforcement officers generally may not search or retain digital information on a cell phone or electronic communications device seized incident to an arrest without first obtaining a valid search warrant supported by probable cause.',
          'State v. Ferrier, 136 Wn.2d 103, 960 P.2d 927 (1998): Under Article I, Section 7 of the Washington Constitution (which provides broader privacy protections than the Fourth Amendment), officers entering a private residence without a warrant must inform the resident of the right to refuse, revoke, or limit consent.',
          'Gerstein v. Pugh, 420 U.S. 103 (1975) & County of Riverside v. McLaughlin, 500 U.S. 44 (1991): Requires a prompt judicial determination of probable cause as a prerequisite to extended restraint of liberty following a warrantless arrest.',
          'Miranda v. Arizona, 384 U.S. 436 (1966): Prohibits the admission of statements stemming from custodial interrogation unless law enforcement first administers procedural safeguards advising the suspect of the right to remain silent and the right to counsel.',
          'Gideon v. Wainwright, 372 U.S. 335 (1963) & Rothgery v. Gillespie County, 554 U.S. 191 (2008): Guarantees the right to effective assistance of counsel at critical stages of criminal proceedings, including initial in-custody appearances and arraignments.',
          'Mathews v. Eldridge, 424 U.S. 319 (1976): Governs procedural due process balancing, requiring meaningful notice and an opportunity to be heard before the state permanently or substantially deprives an individual of liberty or property interests (including residential tenancy).',
          'Yick Wo v. Hopkins, 118 U.S. 356 (1886): Establishes that facially neutral laws administered with an “unequal hand” or selective enforcement violate the Equal Protection Clause.'
        ]
      }
    ],
    citations: [
      {
        index: 1,
        authority: 'Payton v. New York, 445 U.S. 573 (1980)',
        notes:
          'Establishes that the Fourth Amendment prohibits police from making a warrantless and nonconsensual entry into a suspect’s home or private bedroom to make a routine felony or misdemeanor arrest absent exigent circumstances.'
      },
      {
        index: 2,
        authority: 'Riley v. California, 573 U.S. 373 (2014)',
        notes:
          'Holds that law enforcement officers generally may not search or retain digital information on a cell phone or electronic communications device seized incident to an arrest without first obtaining a valid search warrant supported by probable cause.'
      },
      {
        index: 3,
        authority: 'State v. Ferrier, 136 Wn.2d 103, 960 P.2d 927 (1998)',
        notes:
          'Under Article I, Section 7 of the Washington Constitution (which provides broader privacy protections than the Fourth Amendment), officers entering a private residence without a warrant must inform the resident of the right to refuse, revoke, or limit consent.'
      },
      {
        index: 4,
        authority: 'Gerstein v. Pugh, 420 U.S. 103 (1975) & County of Riverside v. McLaughlin, 500 U.S. 44 (1991)',
        notes:
          'Requires a prompt judicial determination of probable cause as a prerequisite to extended restraint of liberty following a warrantless arrest.'
      },
      {
        index: 5,
        authority: 'Miranda v. Arizona, 384 U.S. 436 (1966)',
        notes:
          'Prohibits the admission of statements stemming from custodial interrogation unless law enforcement first administers procedural safeguards advising the suspect of the right to remain silent and the right to counsel.'
      },
      {
        index: 6,
        authority: 'Gideon v. Wainwright, 372 U.S. 335 (1963) & Rothgery v. Gillespie County, 554 U.S. 191 (2008)',
        notes:
          'Guarantees the right to effective assistance of counsel at critical stages of criminal proceedings, including initial in-custody appearances and arraignments.'
      },
      {
        index: 7,
        authority: 'Mathews v. Eldridge, 424 U.S. 319 (1976)',
        notes:
          'Governs procedural due process balancing, requiring meaningful notice and an opportunity to be heard before the state permanently or substantially deprives an individual of liberty or property interests (including residential tenancy).'
      },
      {
        index: 8,
        authority: 'Yick Wo v. Hopkins, 118 U.S. 356 (1886)',
        notes:
          'Establishes that facially neutral laws administered with an “unequal hand” or selective enforcement violate the Equal Protection Clause.'
      }
    ]
  },
  {
    id: 'analysis-658959',
    caseKey: '658959',
    orderLabel: '02',
    caseNumber: '658959',
    shortLabel: '658959',
    title: 'The City of Seattle vs Shane Lozenich',
    statusLine: 'Seattle Municipal Court · Dismissed · Public',
    statusBadge: 'Dismissed',
    jurisdiction: 'Seattle Municipal Court',
    presidingJudge: 'Damon Shadid',
    allegedCause: 'Violation of Court Order',
    custodyDates: '3/10/2021–3/24/2021',
    closureDate: '6/26/2021',
    finalDisposition: 'Case Dismissed w/o Prejudice',
    discrepancyScore: 95,
    relatedChapterIndices: [0, 1, 2, 3, 5],
    executiveSummary: [
      'In March 2021, Shane Jonathan Lozenich was arrested near his former residence in Seattle for an alleged violation of a domestic-violence no-contact order and theft. The arrest was marked by the presence of an unidentified individual in full military camouflage, officers on scene who did not match those listed on the police report, and an unexplained one-hour detention in a fenced police vehicle lot before booking at King County Jail. The underlying facts, as described in the record and related accounts, involved a text message from a former roommate asking when belongings would be retrieved and a consensual $40 loan.',
      'A stand-in public defender immediately raised competency rather than investigating the status of the protective order or the consensual nature of the transaction. The case was dismissed without prejudice on March 24, 2021, while the defendant was absent, and referred for evaluation under RCW 71.05. What followed was an undocumented transfer from jail to Harborview Medical Center without a clear court order in the release papers, resulting in a 22-day involuntary psychiatric confinement that included forced medication, an unconsented chest X-ray, a lumbar puncture, and retention beyond the date on which Apple Health (Washington Medicaid) determined inpatient care was medically unnecessary. The episode marks an early and clear shift in this series of matters from ordinary criminal process into medicalized detention, in which competency framing substituted for factual investigation and bureaucratic slippage allowed involuntary treatment to proceed without documented judicial authorization or informed consent.'
    ],
    timeline: [
      {
        timestamp: '2021-03-10 12:00PM',
        title: 'Warrantless Arrest & Detention at Former Residence',
        category: 'Warrantless Arrest',
        description:
          'After receiving a text from his former roommate asking when he will pick up his belongings, Lozenich walks to the former residence. Checks on missing next-door neighbors; encounters an unfamiliar woman who claims to be the neighbor (“gained weight and changed her hair”). Speaks with roommate at unlocked back door and borrows $40 with consent. One block away, arrested by three officers (Williams, Harris, and another) plus an individual in full military camouflage (“Heiffer”). Officers ignore paperwork showing order was amended/lifted, detain him ~1 hour in a single cell at a fenced police vehicle lot north of the area, then book him into King County Jail.'
      },
      {
        timestamp: '2021-03-11 12:00',
        title: 'Charges Filed & RCW 10.77 Competency Evaluation Ordered',
        category: 'Arraignment & Filing',
        description:
          'Formal charges filed: violation of no-contact order and theft. Stand-in public defender Elizabeth Mustin immediately raises competency rather than investigating order status or consensual $40 loan. Court orders RCW 10.77 competency evaluation.'
      },
      {
        timestamp: '2021-03-19 12:00',
        title: 'Defendant Declines Competency Evaluation Prior to Counsel Consultation',
        category: 'Evaluation',
        description:
          'Defendant declines to participate in competency evaluation because he has not yet had an opportunity to speak with defense counsel.'
      },
      {
        timestamp: '2021-03-22 12:00',
        title: 'Scheduled Competency Hearing Cancelled',
        category: 'Hearing Cancelled',
        description: 'Scheduled competency hearing is cancelled.'
      },
      {
        timestamp: '2021-03-24 12:00',
        title: 'In Absentia Dismissal Without Prejudice & Involuntary ER Transport',
        category: 'Dismissal & Transfer',
        description:
          'Without defendant present, charges are dismissed without prejudice by reason of incompetency and referred for an RCW 71.05 evaluation. Officially released from King County Jail in street clothes, but immediately handcuffed by two officers and driven across the street to Harborview Medical Center ER in a windowless transport vehicle. No court order appears in release paperwork. Forcibly injected in ER, strapped in leather restraints, rolled publicly through main floor, and subjected to unconsented chest X-ray.'
      },
      {
        timestamp: '2021-04-15 12:00',
        title: '22-Day Psychiatric Confinement & Forced Medical Interventions',
        category: 'Involuntary Confinement',
        description:
          'Confined 22 days on Harborview psychiatric unit. Subjected to forced Haloperidol, Risperdal (triggering severe acute dystonic reaction—twisting limbs, locked neck, violent abdominal spasms lasting hours), speculative TB workup (later ruled out), lumbar spinal tap, and 2-week IV penicillin regimen for neurosyphilis (based on CSF lab results flagged as potentially reflecting blood contamination).'
      },
      {
        timestamp: '2021-06-26 12:00',
        title: 'Case No. 658959 Officially Closed on Court Docket',
        category: 'Docket Closed',
        description: 'Case No. 658959 officially closed on court docket.'
      }
    ],
    narrativeSections: [
      {
        number: '01',
        title: 'Background & Contextual Origins',
        paragraphs: [
          'The events of Case No. 658959 unfolded just three days after Lozenich’s release from Case No. 658931 (itself dismissed for lack of a filed complaint). The broader setting included ongoing COVID-19 court dilation, the 2021 Washington State Auditor’s Office Accellion data breach that exposed the personally identifiable information of approximately 1.6 million unemployment claimants (including Lozenich), and related Computer Sciences Corporation data-breach vectors. Concurrent public-health pressures in King County were significant: a high percentage of tuberculosis cases required hospitalization, and untreated syphilis and neurosyphilis cases were rising sharply after disrupted routine screening. These epidemiological concerns later shaped clinical decisions at Harborview, including an unconsented chest X-ray framed as a speculative tuberculosis protocol and a subsequent pivot to neurosyphilis testing and treatment. Federally and at the state level, the same two-week window saw passage and signing of the American Rescue Plan Act and an upward revision of Washington’s revenue forecast. The immediate domestic context involved a former roommate relationship already strained by pandemic proximity, prior unanswered 911 calls reporting physical altercations and digital harassment, and an earlier protective order whose service and ongoing status remained contested.'
        ]
      },
      {
        number: '02',
        title: 'Chronology of Events',
        paragraphs: [
          'On March 10, 2021, Lozenich was arrested a short distance from his former residence. Accounts describe mixed police and military-style attire among those present, including an individual identified only as “Heiffer” (approximate spelling) in full camouflage whose affiliation was never documented. Officers glanced at paperwork the defendant produced indicating the protective order had been amended or lifted, then transported him to a fenced police vehicle lot for approximately one hour before booking at King County Jail. The police report listed different officers than those who appeared at the scene.',
          'On March 11, 2021, at the initial appearance, stand-in public defender Elizabeth Mustin immediately raised competency under RCW 10.77 rather than examining the protective-order status or the consensual character of the $40 transaction. A competency hearing scheduled for March 22 was cancelled. On March 24, 2021, the court dismissed the charges without prejudice in the defendant’s absence and referred the matter for evaluation under RCW 71.05. Official jail release occurred without a clear court transfer order appearing in the release documentation. Lozenich was transported in a windowless vehicle to Harborview Emergency Department.',
          'From March 24 to April 15, 2021, he remained at Harborview under involuntary psychiatric hold. Clinical interventions included an unidentified initial injection, administration of Haloperidol and Risperdal (producing a severe acute dystonic reaction with muscle locking, jaw fixation, and prolonged spasms), intravenous penicillin, an unconsented chest X-ray, MRI, and lumbar puncture. When staff were asked under what legal authority the hold and forced medication were proceeding, answers were described as non-responsive or circular. Apple Health reviewed the hospitalization and determined that continued inpatient confinement was medically unnecessary, recommending release effective April 5, 2021. The facility retained the patient until April 15. The municipal case was administratively closed on June 26, 2021.'
        ]
      },
      {
        number: '03',
        title: 'Procedural Trajectory and Due-Process Considerations',
        paragraphs: [
          'The trajectory exhibits multiple points of procedural discontinuity. Washington rules governing warrantless arrests and preliminary appearances contemplate timely presentation of a charging instrument. Here the Seattle City Attorney’s Office never filed a formal complaint. Competency was raised at the first appearance by stand-in counsel before factual investigation of the order’s validity or the consensual nature of the alleged theft could occur. The subsequent dismissal without prejudice and RCW 71.05 referral took place in the defendant’s absence. The transfer from jail to Harborview lacked a transparent court order in the release paperwork; hospital staff later referenced an unidentified contact (“Marianna”) when attempting to determine who had authorized the psychiatric hold.',
          'Once inside the hospital system, the statutory architecture of RCW 71.05—particularly the 72-hour evaluation window, petition requirements, and involuntary-medication standards under RCW 71.05.217—was not clearly observed. Forced medication proceeded without an emergency justification documented in the available record or a formal involuntary-medication petition. The hold continued ten days past the Medicaid determination that inpatient care was unnecessary. Representation remained fragmented; no consistent advocate appears to have challenged the inter-agency transfer or the conditions of the hospital confinement in real time. The cumulative effect was a period of physical and pharmacological restraint whose legal foundation rested on an incomplete handoff between criminal and civil-commitment systems rather than on a fully articulated judicial order.'
        ]
      },
      {
        number: '04',
        title: 'Evidentiary Asymmetry and Documentation Gaps',
        paragraphs: [
          'Selective inscription characterizes the available record. The protective-order apparatus and the arrest itself generated formal paperwork. Prior 911 calls reporting physical abuse and digital harassment, by contrast, produced no corresponding incident reports; officers cited pandemic precinct closures. The defendant’s production of paperwork indicating the order had been lifted or amended was noted but did not alter the custody decision. Chain-of-custody documentation for any seized property is incomplete in the materials reviewed. The identity and authority of the camouflage-clad individual present at the arrest remain undocumented. The precise legal instrument authorizing the jail-to-hospital transfer is absent from the release papers. Clinical notes and medication administration records exist, yet the absence of a contemporaneous RCW 71.05.217 petition or emergency justification for forced antipsychotics leaves a gap between statutory requirements and operational practice. Apple Health’s determination of medical non-necessity is part of the record; the decision to override it is not accompanied by transparent judicial or administrative explanation in the materials examined. Neighbor-related anomalies and reports of technological harassment raised by the defendant were reframed clinically and not investigated as external phenomena.'
        ]
      },
      {
        number: '05',
        title: 'Systemic Positioning',
        paragraphs: [
          'Case No. 658959 occupies a hybrid institutional nexus linking Seattle Police Department field operations, King County Jail, Seattle Municipal Court, Harborview Medical Center / UW Medicine, and state Medicaid oversight. It demonstrates the practical consequences of incomplete documentation at the boundary between criminal process and involuntary psychiatric confinement. The episode occurred against the backdrop of pandemic administrative compression, a major state data breach affecting the defendant, and heightened public-health anxiety. The result was a short criminal detention unsupported by a filed complaint, followed by a longer medical detention whose statutory and constitutional underpinnings remain incompletely documented in the public record.'
        ]
      },
      {
        number: '06',
        title: 'Controlling Case Law & Statutory Authorities',
        paragraphs: [
          'Mullane v. Central Hanover Bank & Trust Co., 339 U.S. 306 (1950): Due process requires notice reasonably calculated to apprise interested parties.',
          'Cole v. Arkansas, 333 U.S. 196 (1948): Notice of specific charges is a fundamental due process guarantee.',
          'Dusky v. United States, 362 U.S. 402 (1960): Standard for mental competency to stand trial.',
          'Drope v. Missouri, 420 U.S. 162 (1975): Procedural safeguards required when competency is in doubt.',
          'Pate v. Robinson, 383 U.S. 375 (1966): Failure to hold competency hearing violates due process.',
          'Washington v. Harper, 494 U.S. 210 (1990): Significant liberty interest in avoiding unwanted psychotropic medication.',
          'Riggins v. Nevada, 504 U.S. 127 (1992): Forced medication during trial violates Fourteenth Amendment rights absent extraordinary showing.',
          'Sell v. United States, 539 U.S. 166 (2003): Strict limits on involuntary medication solely to render a defendant competent.',
          'West v. Atkins, 487 U.S. 42 (1988): State-action threshold under 42 U.S.C. § 1983 for medical providers.',
          'Monell v. Department of Social Services, 436 U.S. 658 (1978): Municipal liability for unconstitutional customs or practices.',
          'Forrester v. White, 484 U.S. 219 (1988): Limits of judicial immunity for administrative acts.',
          'Harlow v. Fitzgerald, 457 U.S. 800 (1982): Qualified immunity standard for state actors.',
          'United States v. Strong, 489 F.3d 1055 (9th Cir. 2007): Competency evaluation procedural standards.',
          'State v. Noah, 103 Wn. App. 29, 9 P.3d 858 (2000): Service and notice requirements for protective orders.',
          'In re Detention of Swanson, 115 Wn.2d 21, 793 P.2d 962 (1990): Strict compliance required for involuntary commitment time limits under RCW 71.05.',
          'Huggins v. Ward, 40 Wn. App. 161, 697 P.2d 572 (1985): False imprisonment and unlawful detention under Washington law.',
          '42 U.S.C. § 1983 · RCW 10.77.050 · RCW 71.05.150 · RCW 71.05.170–.240 · RCW 71.05.210 · RCW 71.05.217.'
        ]
      }
    ],
    citations: [
      { index: 1, authority: 'Mullane v. Central Hanover Bank & Trust Co., 339 U.S. 306 (1950)', notes: 'Due process requires notice reasonably calculated to apprise interested parties.' },
      { index: 2, authority: 'Cole v. Arkansas, 333 U.S. 196 (1948)', notes: 'Notice of specific charges is a fundamental due process guarantee.' },
      { index: 3, authority: 'Dusky v. United States, 362 U.S. 402 (1960)', notes: 'Standard for mental competency to stand trial.' },
      { index: 4, authority: 'Drope v. Missouri, 420 U.S. 162 (1975)', notes: 'Procedural safeguards required when competency is in doubt.' },
      { index: 5, authority: 'Pate v. Robinson, 383 U.S. 375 (1966)', notes: 'Failure to hold competency hearing violates due process.' },
      { index: 6, authority: 'Washington v. Harper, 494 U.S. 210 (1990)', notes: 'Significant liberty interest in avoiding unwanted psychotropic medication.' },
      { index: 7, authority: 'Riggins v. Nevada, 504 U.S. 127 (1992)', notes: 'Forced medication during trial violates Fourteenth Amendment rights absent extraordinary showing.' },
      { index: 8, authority: 'Sell v. United States, 539 U.S. 166 (2003)', notes: 'Strict limits on involuntary medication solely to render a defendant competent.' },
      { index: 9, authority: 'West v. Atkins, 487 U.S. 42 (1988)', notes: 'State-action threshold under 42 U.S.C. § 1983 for medical providers.' },
      { index: 10, authority: 'Monell v. Department of Social Services, 436 U.S. 658 (1978)', notes: 'Municipal liability for unconstitutional customs or practices.' },
      { index: 11, authority: 'Forrester v. White, 484 U.S. 219 (1988)', notes: 'Limits of judicial immunity for administrative acts.' },
      { index: 12, authority: 'Harlow v. Fitzgerald, 457 U.S. 800 (1982)', notes: 'Qualified immunity standard for state actors.' },
      { index: 13, authority: 'United States v. Strong, 489 F.3d 1055 (9th Cir. 2007)', notes: 'Competency evaluation procedural standards.' },
      { index: 14, authority: 'State v. Noah, 103 Wn. App. 29, 9 P.3d 858 (2000)', notes: 'Service and notice requirements for protective orders.' },
      { index: 15, authority: 'In re Detention of Swanson, 115 Wn.2d 21, 793 P.2d 962 (1990)', notes: 'Strict compliance required for involuntary commitment time limits under RCW 71.05.' },
      { index: 16, authority: 'Huggins v. Ward, 40 Wn. App. 161, 697 P.2d 572 (1985)', notes: 'False imprisonment and unlawful detention under Washington law.' },
      { index: 17, authority: '42 U.S.C. § 1983', notes: 'Civil action for deprivation of rights.' },
      { index: 18, authority: 'RCW 10.77.050', notes: 'Incompetency as bar to trial or conviction.' },
      { index: 19, authority: 'RCW 71.05.150', notes: 'Detention of persons with mental disorders; initial procedures.' },
      { index: 20, authority: 'RCW 71.05.170–.240', notes: 'Judicial evaluation, 72-hour holds, and commitment hearing procedures.' },
      { index: 21, authority: 'RCW 71.05.210 & RCW 71.05.217', notes: 'Right to medical treatment, refusal of psychotropic medication, and involuntary medication petition standards.' }
    ]
  },
  {
    id: 'analysis-660121',
    caseKey: '660121',
    orderLabel: '03',
    caseNumber: '660121',
    shortLabel: '660121',
    title: 'The City of Seattle vs Shane Lozenich',
    statusLine: 'Seattle Municipal Court · Dismissed · Public',
    statusBadge: 'Dismissed',
    jurisdiction: 'Seattle Municipal Court',
    presidingJudge: 'Faye Chess',
    allegedCause: 'Violation of a Court Order',
    custodyDates: '5/15/2021–5/17/2021',
    closureDate: '6/18/2021',
    finalDisposition: 'Case Dismissed Without Prejudice',
    discrepancyScore: 92,
    relatedChapterIndices: [0, 1, 2, 3, 6],
    executiveSummary: [
      'On May 15, 2021, Shane Jonathan Lozenich was arrested in Seattle for an alleged violation of a domestic-violence no-contact order after attempting to retrieve important mail from his former residence. The encounter began with a contemporaneous text message from the homeowner—his former roommate—confirming that mail had arrived and would be left in the mailbox. Upon finding the mailbox empty, Lozenich began walking toward a bus stop. He was approached by a police vehicle; still carrying the acute trauma of two prior March 2021 arrests and a 22-day involuntary Harborview confinement, he walked away quickly and fled on foot through a hotel parking lot. Multiple police vehicles then executed a tactical containment, and he was handcuffed. He was held for two days.',
      'At a remote video arraignment on May 17, 2021, Judge Faye Chess dismissed the case without prejudice, relying on a prior redacted March 2021 competency evaluation rather than examining the exculpatory text message or verifying that the protective-order database flag was expired or misclassified. The court also issued a “Dismiss and Refer” order to Mental Health Court that was never functionally executed. What remains is an arrest record, an unexecuted diversion order, and a persistent administrative trace in state databases for a detention that produced no filed complaint and rested on a lagged system flag and an unverified 911 caller.'
    ],
    timeline: [
      {
        timestamp: '2021-05-15 12:00',
        title: 'Text Invitation to Retrieve Mail at Former Residence',
        category: 'Incident',
        description:
          'Former roommate texts Lozenich that important mail has arrived and will be left in the mailbox. Lozenich walks to the former residence, finds the mailbox empty, knocks with no answer, and walks toward a public transit bus stop.'
      },
      {
        timestamp: '2021-05-15 05:00PM',
        title: 'SPD Stop, Pursuit & Arrest on Lagged Database Alert',
        category: 'Warrantless Arrest',
        description:
          'An SPD patrol vehicle pulls alongside and asks if he is all right. Triggered by trauma from prior wrongful arrests, Lozenich walks away briskly and runs when the vehicle pulls ahead. Enters a hotel parking lot, asks for a back exit (none exists), exits, and is surrounded by multiple police vehicles with lights activated. Handcuffed for alleged court order violation based on a lagged/expired database alert and a 911 call attributed to a misidentified “neighbor.”'
      },
      {
        timestamp: '2021-05-17 08:00AM',
        title: 'Remote Video Arraignment Without Prosecutorial Filing',
        category: 'Arraignment',
        description:
          'Detained in custody for two days; arraigned via remote COVID-19 video link without prosecutorial filing. Lozenich explains that the protected party invited him via text to retrieve mail and contests the 911 caller’s identity.'
      },
      {
        timestamp: '2021-05-17 12:00PM',
        title: 'Dismissal & Unexecuted Mental Health Court Referral',
        category: 'Dismissal & Referral',
        description:
          'Judge Faye Chess dismisses Case No. 660121 based on the prior redacted March 2021 competency evaluation (Jennifer Savion, PsyD) and issues a “Dismiss and Refer” order to Mental Health Court. The referral is never executed or processed, leaving the defendant in administrative limbo.'
      },
      {
        timestamp: '2021-06-18 12:00',
        title: 'Municipal Docket Closed; Inaccurate Arrest Record Persists',
        category: 'Docket Closure',
        description:
          'Case officially closed on municipal docket; inaccurate arrest record persists in state databases without formal charge or correction.'
      }
    ],
    narrativeSections: [
      {
        number: '01',
        title: 'Background & Contextual Origins',
        paragraphs: [
          'Case No. 660121 occurred two months after the events of Cases 658931 and 658959, in the immediate aftermath of Lozenich’s 22-day involuntary psychiatric confinement at Harborview Medical Center. The broader environment included Seattle’s post-pandemic judicial compression, in which remote video arraignments frequently substituted for in-person factual verification, and Seattle Police Department staffing shortages and operational turnover were acute. Municipal and county database systems during this period exhibited synchronization failures that routinely flagged expired or superseded protective orders as active. The 2021 Washington State Auditor’s Office Accellion breach and related Computer Sciences Corporation data exposures had already compromised Lozenich’s personal information; prior safety reports he submitted regarding missing neighbors and digital surveillance were excluded from CAD dispatch intelligence. During the exact days of his arrest and detention (May 15–17, 2021), Governor Jay Inslee signed the state’s $59.2 billion 2021–2023 operating budget, an $11.8 billion transportation package, and the Climate Commitment Act—underscoring a contrast between expansive state-level policy activity and municipal-level operational friction.'
        ]
      },
      {
        number: '02',
        title: 'Chronology of Events',
        paragraphs: [
          'On the afternoon of May 15, 2021, Lozenich’s former roommate sent a text message stating that important mail had arrived and would be left in the mailbox. Lozenich walked to the former residence, found the mailbox empty, and began walking toward a bus stop to leave. A police vehicle approached. Triggered by residual trauma from the March arrests and the Harborview confinement, he walked away quickly and fled on foot through a hotel parking lot. Multiple police vehicles surrounded and contained him; he was handcuffed and taken into custody.',
          'He was held for approximately two days. On May 17, 2021, he appeared before Judge Faye Chess via remote video arraignment. No formal criminal complaint had been substantiated by the Seattle City Attorney’s Office. The court dismissed the matter without prejudice, relying on the redacted March 2021 competency evaluation prepared in connection with the earlier cases, and issued a “Dismiss and Refer” order directing the matter to Mental Health Court. That referral was never executed or followed up. The case was administratively closed on June 18, 2021. A false-arrest trace remained in state databases.'
        ]
      },
      {
        number: '03',
        title: 'Procedural Trajectory and Due-Process Considerations',
        paragraphs: [
          'The sequence illustrates how an automated or lagged database flag, combined with an unverified 911 report and residual trauma from prior detentions, produced a custodial event without ultimate charges. Washington rules governing warrantless arrests and preliminary appearances contemplate independent verification of probable cause and timely presentation of a charging instrument. Here the triggering information was an expired or misclassified protective-order flag and a 911 caller identified on the police report as a “neighbor”—despite Lozenich having previously alerted police that the original occupants of the adjacent residence had disappeared. The contemporaneous text message from the protected party inviting him to collect mail was excluded from the operational picture presented at arraignment.',
          'Representation remained fragmented. The court did not conduct a fresh evidentiary inquiry into the May 15 facts; instead it recycled the earlier competency evaluation. The “Dismiss and Refer” order created an administrative pathway that was never completed, leaving the defendant in a form of legal limbo while the arrest record persisted. Body-worn-camera footage, CAD dispatch logs, and booking forms were withheld or delayed. The net result was a short detention whose legal foundation was never formalized in a complaint and whose diversion mechanism was never activated.'
        ]
      },
      {
        number: '04',
        title: 'Evidentiary Asymmetry and Documentation Gaps',
        paragraphs: [
          'Selective documentation defines the available record. The police report and database flag generated formal paperwork. The roommate’s text invitation—contemporaneous, specific, and exculpatory—does not appear to have been incorporated into CAD intelligence or evaluated at the remote arraignment. Prior reports Lozenich had made concerning missing neighbors and digital surveillance were likewise excluded. The identity and physical presence of the 911 caller listed as a “neighbor” were never independently confirmed.',
          'Body-worn-camera footage, full CAD logs, and booking documentation were not promptly produced. The March 2021 competency evaluation, already redacted, was reused without a new factual inquiry. The unexecuted “Dismiss and Refer” order left an administrative residue without corresponding Mental Health Court activity. The cumulative evidentiary landscape is marked by the presence of a system flag and an arrest record, and by the absence of verified probable cause, authenticated third-party reporting, and completed diversion process.'
        ]
      },
      {
        number: '05',
        title: 'Trauma Response, Database Lag, and Automated Policing',
        paragraphs: [
          'This case sits at the intersection of automated policing and residual trauma. The defendant’s flight response was shaped by two prior March arrests and a prolonged involuntary hospital confinement only weeks earlier. The institutional response treated that flight as confirmation of a violation rather than as a predictable reaction to recent custodial harm. At the same time, municipal and county database systems continued to surface an expired or superseded protective order as an active warrant-level flag. The combination produced a multi-vehicle tactical containment for a non-violent pedestrian attempting to leave the area after an empty mailbox. The subsequent reliance on a prior competency evaluation rather than a fresh examination of the May 15 facts further displaced ordinary probable-cause analysis.'
        ]
      },
      {
        number: '06',
        title: 'Systemic Positioning',
        paragraphs: [
          'Case No. 660121 occupies a position at the intersection of automated database enforcement, post-pandemic remote adjudication, behavioral-health diversion mechanisms, and incomplete record-keeping. It demonstrates how a lagged system flag and an unverified 911 report can generate a custodial event, how a recycled competency evaluation can substitute for factual review, and how an unexecuted “Dismiss and Refer” order can leave a permanent administrative trace even after formal dismissal. The episode occurred against the backdrop of severe SPD staffing pressure, ongoing consequences of the 2021 state data breaches, and the defendant’s recent release from an involuntary psychiatric hold. The result is an arrest record without a filed complaint, an incomplete diversion pathway, and a documented illustration of how database synchronization failures and institutional inertia can convert administrative residue into renewed custodial contact.'
        ]
      },
      {
        number: '07',
        title: 'Controlling Case Law & Statutory Authorities',
        paragraphs: [
          'Graham v. Connor, 490 U.S. 386 (1989): Objective reasonableness and proportionality of police force.',
          'State v. Noah, 103 Wn. App. 29 (2000): Actual notice and validity requirements for no-contact order enforcement.',
          'John Does 1–6 v. Seattle Police Dep’t, 563 P.3d 1037 (Wash. 2025): Public disclosure and accountability under Washington’s Public Records Act.',
          'RCW 10.97.060: Deletion of non-conviction criminal history record information.',
          'RCW 42.56: Washington Public Records Act.',
          '42 U.S.C. § 1983: Civil action for deprivation of constitutional rights.'
        ]
      }
    ],
    citations: [
      { index: 1, authority: 'Graham v. Connor, 490 U.S. 386 (1989)', notes: 'Objective reasonableness and proportionality of police force.' },
      { index: 2, authority: 'State v. Noah, 103 Wn. App. 29 (2000)', notes: 'Actual notice and validity requirements for no-contact order enforcement.' },
      { index: 3, authority: 'John Does 1–6 v. Seattle Police Dep’t, 563 P.3d 1037 (Wash. 2025)', notes: 'Public disclosure and accountability under Washington’s Public Records Act.' },
      { index: 4, authority: 'RCW 10.97.060', notes: 'Deletion of non-conviction criminal history record information.' },
      { index: 5, authority: 'RCW 42.56', notes: 'Washington Public Records Act.' },
      { index: 6, authority: '42 U.S.C. § 1983', notes: 'Civil action for deprivation of constitutional rights.' }
    ]
  },
  {
    id: 'analysis-21-1-04347-2',
    caseKey: '21-1-04347-2',
    orderLabel: '04',
    caseNumber: '21-1-04347-2 SEA',
    shortLabel: '21-1-04347-2',
    title: 'The State of Washington vs Shane Lozenich',
    statusLine: 'King County Superior Court · Active · Public',
    statusBadge: 'Active',
    jurisdiction: 'King County Superior Court',
    presidingJudge: 'Karen Donohue',
    allegedCause:
      'Felony Harassment; Felony Telephone Harassment / Cyberstalking (DV); Felony Threats to Bomb or Injure Property (UW & Harborview Medical Center); Misdemeanor Violation of No-Contact Order',
    custodyDates: '7/23/2021–1/18/2022',
    closureDate: 'Case Pending',
    finalDisposition: 'Case Pending',
    discrepancyScore: 98,
    relatedChapterIndices: [0, 2, 3, 4, 6],
    executiveSummary: [
      'Case No. 21-1-04347-2 SEA occupies a central position in a multi-year sequence of proceedings involving Shane Jonathan Lozenich. On the evening of July 23, 2021, he was arrested near Columbia Street and 4th Avenue in downtown Seattle by personnel who arrived in unmarked vehicles, wore non-standard uniforms without visible agency insignia, and inquired about “Jonathan Nelson.” No Miranda warnings were administered. His iPhone 11 Pro was seized without a warrant. In subsequent proceedings a photocopy of an older man’s passport and Social Security card—documents the defendant maintains he never possessed—was introduced. On September 13, 2021, Judge Melinda Young signed a 45-day inpatient restoration order that referenced a competency evaluation that had not occurred, was entered without defense counsel present, and was approved “on the record” without a hearing. After a nearly two-month delay Lozenich was transferred to Western State Hospital, where he received a mandatory COVID booster and 20 mg of olanzapine justified by reference to a 2017 DSHS food-assistance visit; he was released early as restored on January 5, 2022.',
      'Despite regaining competency in mid-2022, the State did not bring the case to trial within the applicable speedy-trial window. The matter entered a multi-year competency loop marked by repeated restoration orders and DSHS bed-wait delays. In February 2026, forensic evaluator Dr. Jamie Leavey determined that competency had been restored following adherent outpatient treatment, reversing the clinical narrative that had sustained the case since 2021. The core evidence of the alleged digital threats has not been produced in authenticated form, and the proceedings have remained pending for more than four years.'
    ],
    timeline: [
      {
        timestamp: '2021-07-23 08:00PM',
        title: 'Unmarked Vehicle Stop, Arrest Without Miranda & Warrantless Phone Seizure',
        category: 'Warrantless Arrest',
        description:
          'Walking near Columbia St. and 4th Ave. in downtown Seattle, Lozenich is approached by two unmarked vehicles. Unidentified personnel in non-standard uniforms without agency insignia ask if he is “Jonathan Nelson,” grab his arms, remove his backpack, handcuff him without explanation or Miranda warnings, and seize his iPhone 11 Pro without a warrant.'
      },
      {
        timestamp: '2021-07-23 08:30PM',
        title: 'Felony Booking & Disputed ID Photocopy Production',
        category: 'Booking & Filing',
        description:
          'Photocopy of an older man’s passport and Social Security card produced as alleged bag contents (never possessed by Lozenich). Booked on felony charges: harassment, telephone harassment/cyberstalking, threats against Mayor Durkan and Det. Ryan Ellis, threats to bomb/injure property at UW and Harborview, and misdemeanor NCO violation.'
      },
      {
        timestamp: '2021-09-13 08:00AM',
        title: 'Ex Parte 45-Day Inpatient Restoration Order Signed Without Hearing',
        category: 'Court Order',
        description:
          'Found incompetent in Aug 2021. On September 13, 2021, Judge Melinda Young signs a 45-day inpatient restoration order referencing an evaluation that never occurred, without defense counsel present (“approved on record”) and without a hearing.'
      },
      {
        timestamp: '2021-11-22 12:00',
        title: 'Transfer to Western State Hospital & Forced 20 mg Olanzapine Order',
        category: 'Transfer & Treatment',
        description:
          'After nearly two months of jail wait, transferred to Western State Hospital. Required to receive COVID booster and ordered 20 mg olanzapine; psychiatrist cites the 2017 DSHS food-assistance appointment as justification.'
      },
      {
        timestamp: '2022-01-05 12:00',
        title: 'Early Competency Restoration & Discharge from Western State Hospital',
        category: 'Restoration & Release',
        description:
          'Completes WSH program early, declared restored, and released from WSH on Jan 5, 2022. Returns to jail expecting trial; counsel steers toward mental-health court; released late Jan 2022 without a clear program order.'
      },
      {
        timestamp: '2022-01-18 12:00',
        title: 'Jail Release Without Clear Mental Health Court Program Order',
        category: 'Release',
        description: 'Released late Jan 2022 without a clear program order.'
      },
      {
        timestamp: '2022-08-10 12:00',
        title: 'Subsequent Incompetency Finding & Motion to Dismiss (State v. Hand)',
        category: 'Evaluation & Motion',
        description:
          'Arrested in Aug 2022 on intersecting matter (Case No. 22-1-04242-3 SEA); found incompetent again Sept 13, 2022 following Dr. Claire S. Ashbaugh evaluation; defense moves to dismiss in Nov 2022 after 58-day DSHS bed wait (200-day projected wait, exceeding 14-day statutory limit under State v. Hand).'
      },
      {
        timestamp: '2023-05-05 12:00',
        title: 'Second Amended 45-Day Restoration Order & Release from Custody',
        category: 'Amended Order',
        description:
          'Judge Catherine Shaffer issues Second Amended Order for 45 days inpatient restoration on May 5, 2023 and defendant is released from jail; trial remains tolled pending June 27, 2023 review hearing.'
      },
      {
        timestamp: '2026-02-11 12:00',
        title: 'Formal Competency Restoration Evaluation by Dr. Jamie Leavey',
        category: 'Competency Evaluation',
        description:
          'Case cycles through repeated continuances and competency reviews. After completing a 30-day inpatient SUD program and adherent outpatient treatment (citalopram and naltrexone), forensic evaluator Dr. Jamie Leavey formally determines in February 2026 that Lozenich’s competency is restored with no active psychotic symptoms.'
      }
    ],
    narrativeSections: [
      {
        number: '01',
        title: 'Background & Contextual Origins',
        paragraphs: [
          'The case arose against a 2021 backdrop of elevated national reporting of bomb threats and suspicious packages, a sharp rise in cyberattacks, and the Washington State Auditor’s Office Accellion data breach that exposed the personally identifiable information of approximately 1.6 million unemployment claimants, including Lozenich. In the same months, Seattle municipal leadership faced intense scrutiny over ten months of auto-deleted text messages from the Mayor’s Office, the Police Chief, and the Fire Chief—conduct that produced public-records litigation, federal spoliation sanctions, and substantial settlements, yet no criminal charges against the officials involved. While city executives destroyed records on government devices, Lozenich’s personal iPhone was seized without a warrant and held indefinitely. Concurrently, SPD officers who had attended the January 6 Capitol events sought anonymity protections through state and federal courts, even as the arresting personnel in this matter operated without visible identification or agency insignia. The protected parties named in the probable-cause materials included the Seattle Mayor’s Office and Detective Ryan Ellis, placing the prosecution in close proximity to the same institutional actors whose own record-keeping practices were under simultaneous challenge.'
        ]
      },
      {
        number: '02',
        title: 'Chronology of Events',
        paragraphs: [
          'On the evening of July 23, 2021, Lozenich was approached near Columbia Street and 4th Avenue by individuals in unmarked vehicles wearing non-standard uniforms without badges or agency markings. They inquired about “Jonathan Nelson,” handcuffed him without explanation or Miranda warnings, and seized his iPhone 11 Pro without a warrant. Booking and initial detention followed. In the ensuing weeks a photocopy of an older man’s passport and Social Security card—items the defendant states were never in his possession—appeared in the case materials.',
          'In August 2021 he was found incompetent. On September 13, 2021, Judge Melinda Young signed a 45-day inpatient restoration order that referenced a competency evaluation that had not taken place, was entered without defense counsel present, and was approved without a formal hearing. Transfer to Western State Hospital did not occur until November 22, 2021. At the hospital he received a mandatory COVID booster and 20 mg of olanzapine, the latter justified by reference to a 2017 DSHS food-assistance visit. He completed the program early and was released as restored on January 5, 2022.',
          'Competency was again at issue in subsequent cycles. Despite a mid-2022 window in which restoration had been achieved, the State did not proceed to trial. Additional 45-day restoration orders followed, including a Second Amended order signed by Judge Catherine Shaffer on May 5, 2023. DSHS bed-wait delays ranging from 58 to 200 days repeatedly exceeded statutory limits. Public defense rotated; successive counsel raised CrR 3.3 speedy-trial and State v. Hand due-process challenges. In February 2026, Dr. Jamie Leavey conducted a forensic evaluation and concluded that Lozenich was competent, highly engaged, and possessed the capacity to understand the proceedings and assist in his defense after adherent outpatient treatment. The case remained pending.'
        ]
      },
      {
        number: '03',
        title: 'Procedural Trajectory and Due-Process Considerations',
        paragraphs: [
          'The procedural history is defined by the substitution of clinical process for adversarial adjudication. The September 13, 2021 restoration order stands as the clearest single anomaly: it was signed without a completed evaluation, without defense counsel, and without a hearing. Subsequent delays in transferring the defendant to Western State Hospital and the multi-year pattern of restoration orders and bed-wait periods converted what should have been discrete competency determinations into an open-ended supervisory regime. Once competency was restored in mid-2022, the failure to bring the case to trial within the CrR 3.3 window implicated both speedy-trial rules and the due-process limits articulated in State v. Hand and the federal Trueblood litigation. Rotating public defense further eroded continuity of advocacy. The cumulative effect has been a felony prosecution that has remained unresolved for more than four years while the defendant cycled through inpatient and outpatient restoration programs, without the core digital evidence ever being authenticated or produced in discovery.'
        ]
      },
      {
        number: '04',
        title: 'Evidentiary Asymmetry and Documentation Gaps',
        paragraphs: [
          'Several categories of material remain unresolved or absent from the record. The alleged electronic threats that form the factual core of the felony counts have not been produced in authenticated form. The photocopy of a third-party passport and Social Security card entered the case without a clear chain of custody or explanation of how the documents came into the possession of law enforcement. The identity, agency affiliation, and authority of the unmarked arresting personnel have never been established on the record. Body-worn-camera or other contemporaneous recordings of the July 23 arrest, if they exist, have not been made available in the materials reviewed. The September 13, 2021 order references an evaluation that the available record indicates never occurred. Clinical justification for the olanzapine order at Western State Hospital rested on a 2017 public-benefits visit rather than a contemporaneous psychiatric assessment tied to the charged conduct. Protected-party designations shielded institutional actors while parallel litigation over destroyed mayoral text messages proceeded without criminal consequence. The result is an evidentiary landscape in which the prosecution’s theory rests on materials that have not been fully disclosed or authenticated, while potentially exculpatory or impeaching materials concerning the arrest itself and the third-party identity documents remain undeveloped.'
        ]
      },
      {
        number: '05',
        title: 'Clinical Framing and the Competency Loop',
        paragraphs: [
          'From the first competency finding in August 2021 through the February 2026 evaluation by Dr. Jamie Leavey, clinical language has structured the life of the case. Early evaluations provisionally framed the defendant’s archival research interests and reports of technological harassment within a schizophrenia-spectrum narrative. The Western State Hospital admission converted that framing into coercive medication and inpatient confinement. Successive restoration orders, often entered with limited adversarial testing, kept the defendant inside a cycle of evaluation, treatment, and re-evaluation. The mid-2022 restoration window was not used to proceed to trial. Only in February 2026 did an independent forensic evaluation formally reverse the earlier clinical trajectory, finding restored competency, high engagement, and intact capacity to assist counsel. The longevity of the competency loop, rather than any single clinical finding, has been the dominant procedural feature of the case.'
        ]
      },
      {
        number: '06',
        title: 'Systemic Positioning',
        paragraphs: [
          'Case No. 21-1-04347-2 SEA sits at the intersection of unmarked law-enforcement operations, warrantless digital-device seizure, defective competency orders, multi-year restoration delays, and evidentiary non-production. It is the first of the superior-court felony matters and remains the longest-running. Its procedural architecture—arrest by unidentified personnel, introduction of unexplained third-party identity documents, a restoration order entered without hearing or counsel, coercive inpatient treatment justified by remote administrative history, and prolonged failure to try the case after restoration—has shaped the subsequent companion prosecution (22-1-04242-3 SEA) and the civil eviction that followed. The case illustrates how clinical framing can substitute for adversarial testing, how statutory time limits on competency detention can be repeatedly exceeded, and how the absence of core digital evidence can coexist with years of pretrial supervision. As of the February 2026 Leavey evaluation the defendant stands restored to competency; the underlying felony charges have not been tried.'
        ]
      }
    ],
    citations: [
      { index: 1, authority: 'State v. Hand, 192 Wn.2d 289 (2018)', notes: 'Substantive due process limits on pre-restoration detention and statutory admission deadlines' },
      { index: 2, authority: 'Trueblood v. Washington State Dep’t of Soc. & Health Servs., 822 F.3d 1037 (9th Cir. 2016)', notes: 'Constitutional timelines for competency evaluation and inpatient restoration services' },
      { index: 3, authority: 'Jackson v. Indiana, 406 U.S. 715 (1972)', notes: 'Due process prohibition against indefinite commitment based solely on incompetency to stand trial' },
      { index: 4, authority: 'Riley v. California, 573 U.S. 373 (2014)', notes: 'Fourth Amendment warrant requirement for search and seizure of digital cell phones' },
      { index: 5, authority: 'Miranda v. Arizona, 384 U.S. 436 (1966)', notes: 'Fifth Amendment custodial interrogation warnings' },
      { index: 6, authority: 'Washington CrR 3.3 & CrR 2.3(e)', notes: 'Time for trial rules and motion for return of unlawfully seized property' },
      { index: 7, authority: 'RCW 10.77', notes: 'Procedures governing competency to stand trial and inpatient restoration' },
      { index: 8, authority: 'RCW 4.22.060 & RCW 42.56', notes: 'Settlement agreement enforceability and Washington Public Records Act' },
      { index: 9, authority: '42 U.S.C. § 1983', notes: 'Civil action for deprivation of constitutional rights' }
    ]
  },
  {
    id: 'analysis-664676',
    caseKey: '664676',
    orderLabel: '05',
    caseNumber: '664676',
    shortLabel: '664676',
    title: 'The City of Seattle vs Shane Lozenich',
    statusLine: 'Seattle Municipal Court · Dismissed · Public',
    statusBadge: 'Dismissed',
    jurisdiction: 'Seattle Municipal Court',
    presidingJudge: 'Damon Shadid',
    allegedCause: 'Violation of Court Order',
    custodyDates: '3/30/2022–3/31/2022',
    closureDate: 'July 2022',
    finalDisposition: 'Case Dismissed, No Complaint Filed',
    discrepancyScore: 86,
    relatedChapterIndices: [0, 1, 2, 4],
    executiveSummary: [
      'On the afternoon of March 30, 2022, Shane Jonathan Lozenich and his former roommate, Brian, left their former residence through the back door to purchase groceries. Two Seattle Police officers waiting in the front yard immediately handcuffed Lozenich for violating a standing no-contact order. Brian, the protected party under that order, explicitly told the officers that he had consented to Lozenich’s temporary presence. The officers dismissed the contemporaneous consent as irrelevant, asserting that the court order alone controlled. Lozenich was transported to King County Jail and held overnight without appointed counsel, without a probable-cause determination, and without the Seattle City Attorney’s Office ever filing a formal criminal complaint.',
      'The following day the scheduled 10:05 a.m. arraignment was stricken and replaced by a 1:30 p.m. hearing at which the court recorded “No Complaint Filed.” Rather than conducting a substantive review of the detention, the court entered an administrative referral to Mental Health Court despite the absence of charges. That referral was later removed in July 2022, and the matter closed through administrative attrition. The arrest coincided precisely with the finalization of high-value King County Police Officers’ Guild recruitment-bonus negotiations ($7,500–$15,000), illustrating how short-term, uncharged bookings can generate operational metrics during labor-bargaining windows. The episode left an arrest record, an overnight deprivation of liberty, and no charging instrument.'
    ],
    timeline: [
      {
        timestamp: '2022-03-30 05:00PM',
        title: 'Warrantless Arrest Despite Resident Consent & Overnight Detention',
        category: 'Warrantless Arrest',
        description:
          'Lozenich and roommate Brian exit the back door of their residence to walk to the grocery store. Two SPD officers waiting in the front yard immediately handcuff Lozenich for violating the court order. Brian tells officers he consented to Lozenich staying; officers dismiss consent as irrelevant (“the court order, not personal consent, governed”). Transported to King County Jail and held overnight without counsel.'
      },
      {
        timestamp: '2022-03-31 10:00AM',
        title: 'Arraignment Stricken, “No Complaint Filed” Recorded & Release',
        category: 'Hearing & Release',
        description:
          'Scheduled 10:05 AM arraignment is stricken/cancelled. At a later 1:30 PM hearing, the court records “No Complaint Filed” as the prosecution declines to file charges. Lozenich is released and does not return to the residence, staying with a friend until securing stable housing.'
      },
      {
        timestamp: '2022-07-02 12:00',
        title: 'Mental Health Court Referral Withdrawn & Case Closed by Attrition',
        category: 'Administrative Closure',
        description:
          'Despite no complaint being filed, an administrative Mental Health Court referral is entered and subsequently withdrawn/removed in July 2022. Case closes through administrative attrition without any judicial review of the overnight detention’s legality.'
      }
    ],
    narrativeSections: [
      {
        number: '01',
        title: 'Background & Contextual Origins',
        paragraphs: [
          'The arrest occurred against a backdrop of acute post-release housing instability. Lozenich had been released from prior detention in January 2022 and lacked stable alternative shelter. He returned temporarily to the former residence with the explicit consent of Brian, the same individual protected by the standing no-contact order. This created a structural dual-authority conflict: private, contemporaneous consent from the protected party versus the mechanical enforceability of a low-threshold protective order.',
          'At the institutional level, the March 30–31, 2022 window aligned with active collective-bargaining activity between King County and the King County Police Officers’ Guild. Recruitment bonuses in the $7,500–$15,000 range (alongside earlier $4,000 retention bonuses) were being finalized. Within the analytical frame of the source dossier, short-term bookings and overnight detentions during such windows generate the operational data used to support staffing and compensation demands. Concurrently, Governor Jay Inslee signed a $64.1 billion supplemental operating budget and related transportation measures, while the White House released its FY2023 budget proposal—highlighting a contrast between large-scale fiscal activity and the micro-level processing of an uncharged overnight detention. Throughout early 2022 Lozenich also reported ongoing Voice-to-Skull (V2K) technological interference; those claims were marginalized in police and court interactions.'
        ]
      },
      {
        number: '02',
        title: 'Chronology of Events',
        paragraphs: [
          'In January 2022 Lozenich was released from prior custody into housing instability and, with Brian’s consent, stayed temporarily at the former residence.',
          'On the afternoon of March 30, 2022, the two men left through the back door to buy groceries. Two SPD officers who had been waiting in the front yard immediately handcuffed Lozenich. Brian verbally confirmed to the officers that Lozenich had permission to be present; the officers stated that the court order superseded any personal consent and proceeded with the arrest.',
          'Lozenich was booked into King County Jail and held overnight. No defense attorney was appointed. No probable-cause hearing occurred. No formal complaint was filed.',
          'On March 31, 2022, the 10:05 a.m. arraignment was cancelled and replaced by a 1:30 p.m. hearing before Judge Damon Shadid. The court noted “No Complaint Filed.” An administrative referral to Mental Health Court was entered despite the absence of charges.',
          'In July 2022 the Mental Health Court referral was removed. The case was closed through administrative attrition. Lozenich did not return to the residence after the March 31 release.'
        ]
      },
      {
        number: '03',
        title: 'Procedural Trajectory and Due-Process Considerations',
        paragraphs: [
          'The trajectory is defined by the absence of the ordinary legal infrastructure that is supposed to accompany custodial detention. Washington and federal law require prompt judicial determination of probable cause for warrantless arrests (Gerstein v. Pugh) and appointment of counsel once adversary judicial proceedings begin (Rothgery v. Gillespie County; Gideon v. Wainwright). Here an overnight jail stay occurred without appointed counsel, without a probable-cause determination, and without a charging instrument.',
          'The protected party’s explicit, contemporaneous consent was treated as legally irrelevant by field officers. The subsequent court appearance recorded the absence of a complaint rather than examining the lawfulness of the detention or the disregard of petitioner consent. The entry—and later removal—of an uncharged Mental Health Court referral converted a no-complaint arrest into an administrative loop without adversarial testing or remedy. The net result was a completed custodial event whose only lasting formal products were an arrest record and booking data.'
        ]
      },
      {
        number: '04',
        title: 'Evidentiary Asymmetry and Documentation Gaps',
        paragraphs: [
          'The record contains the arrest itself and the docket notation “No Complaint Filed.” It does not contain a charging document, a probable-cause affidavit tested in court, or any contemporaneous recording of Brian’s consent statement being evaluated and rejected. Body-worn-camera footage, if it exists, has not been produced in the materials reviewed. The precise legal basis for treating petitioner consent as irrelevant under the specific terms of the protective order was never litigated. The Mental Health Court referral appears and disappears from the docket without accompanying clinical or legal findings that would normally justify such a referral in a charged case. A clerical discrepancy in the docket abstract (listing 2023 dates alongside the 2022 events) further illustrates the administrative residual character of the file. The evidentiary landscape is therefore defined more by what was never formalized—complaint, counsel, probable-cause review, evaluation of consent—than by affirmative proof of a violation.'
        ]
      },
      {
        number: '05',
        title: 'Consent, Mechanical Enforcement, and Labor-Data Alignment',
        paragraphs: [
          'Two features distinguish this episode. First, the protected party was physically present, verbally consented, and was disregarded in real time. Protective orders are designed to safeguard the petitioner; when the petitioner affirmatively authorizes contact, rigid field enforcement that ignores that authorization converts a protective mechanism into an instrument of independent state control. Second, the timing coincides with the finalization of substantial law-enforcement recruitment bonuses. Even if no individual officer consciously generated a booking to influence bargaining metrics, the systemic effect is that uncharged overnight detentions contribute quantifiable operational data during periods when such data carry financial and political weight. The combination produces a closed loop: low-threshold order enforcement generates short-term custody; short-term custody generates metrics; metrics support institutional resource claims; resource claims reinforce the enforcement posture that produced the original custody.'
        ]
      },
      {
        number: '06',
        title: 'Systemic Positioning',
        paragraphs: [
          'Case No. 664676 occupies a narrow but revealing position in the municipal-court sequence. It is a pure process case: no complaint, no counsel, no probable-cause hearing, no trial, no plea, and no substantive judicial review of the detention itself. It demonstrates how a standing protective order, officer discretion, and administrative routing can produce a completed deprivation of liberty that leaves almost no adversarial record. It also illustrates the conversion of an uncharged booking into a Mental Health Court referral and, ultimately, into operational data contemporaneous with labor negotiations. Positioned after the longer 2021 competency-driven detentions and before the 2022 superior-court felony arrest, it functions as a brief, high-clarity example of mechanical order enforcement operating independently of both petitioner intent and prosecutorial charging decisions. The case closed without remedy for the overnight custody and without clarification of the legal status of contemporaneous petitioner consent.'
        ]
      }
    ],
    citations: [
      { index: 1, authority: 'Gerstein v. Pugh, 420 U.S. 103 (1975)', notes: 'Fourth Amendment requirement for prompt judicial determination of probable cause following warrantless arrest' },
      { index: 2, authority: 'Gideon v. Wainwright, 372 U.S. 335 (1963) & Rothgery v. Gillespie County, 554 U.S. 191 (2008)', notes: 'Sixth Amendment right to appointed counsel at initial appearance/custodial proceedings' },
      { index: 3, authority: 'Washington CrRLJ 3.2.1 & CrRLJ 2.1', notes: 'Procedures following warrantless arrest, preliminary appearance, and filing of criminal complaints in courts of limited jurisdiction' },
      { index: 4, authority: 'Washington CrRLJ 7.8(a)', notes: 'Correction of clerical mistakes in court judgments, orders, and docket records' },
      { index: 5, authority: 'RCW 10.97.060', notes: 'Deletion/expungement of non-conviction criminal history record information' },
      { index: 6, authority: 'RCW 7.105 / Former RCW 26.50', notes: 'Civil protection order enforcement standards and statutory modification/termination procedures' },
      { index: 7, authority: 'RCW 42.56', notes: 'Washington Public Records Act' },
      { index: 8, authority: '42 U.S.C. § 1983', notes: 'Civil action for deprivation of constitutional rights' }
    ]
  },
  {
    id: 'analysis-22-1-04242-3',
    caseKey: '22-1-04242-3',
    orderLabel: '06',
    caseNumber: '22-1-04242-3 SEA',
    shortLabel: '22-1-04242-3',
    title: 'The State of Washington vs Shane Lozenich',
    statusLine: 'King County Superior Court · Active · Public',
    statusBadge: 'Active',
    jurisdiction: 'King County Superior Court',
    presidingJudge: 'Michael Scott',
    allegedCause: 'Felony Threats Against the Governor',
    custodyDates: '8/10/2022–5/5/2023',
    closureDate: 'Case Pending',
    finalDisposition: 'Case Pending',
    discrepancyScore: 96,
    relatedChapterIndices: [0, 3, 4, 6],
    executiveSummary: [
      'Case No. 22-1-04242-3 SEA is a politically sensitive felony prosecution that has remained unresolved for years without trial, conviction, or plea. On August 10, 2022, Shane Jonathan Lozenich was arrested at his SCIDpda apartment in Seattle’s Chinatown-International District. Accounts describe an individual identifying himself as a King County social worker knocking persistently at the door while men in mixed Seattle police and military-style attire concealed themselves nearby, then executed a warrantless “ambush” arrest without Miranda warnings. Lozenich was interrogated in a public hallway without counsel, transported to King County Jail, and held in pretrial detention for nearly ten months under conditions that included illness from contaminated jail water, a violent assault by a former-Marine cellmate who fractured his nose and choked him, and placement in solitary confinement without a mattress or sheets. Medical staff documented the injuries; no charges were filed against the attacker and defense counsel was not notified.',
      'The foundational evidence—an alleged threatening voicemail left on the Governor’s office line—has never been produced in discovery as a recording or verified transcription. Early clinical evaluations framed the defendant’s reports of Voice-to-Skull (V2K) technological harassment and concerns about missing family members and neighbors as “delusional themes.” A 45-day restoration order was reportedly signed one day before the scheduled hearing. On May 5, 2023, Lozenich was released with credit for time served, without dismissal, conviction, or plea, and placed into an outpatient competency restoration pathway. In February 2026, Dr. Jamie Leavey concluded that competency had been restored, that the defendant was highly engaged, and that he possessed the capacity to understand the proceedings and assist in his defense. The case remains pending.'
    ],
    timeline: [
      {
        timestamp: '2022-08-10 12:00',
        title: 'Ruse-Based Doorway Arrest Without Warrant or Miranda Warnings',
        category: 'Warrantless Arrest',
        description:
          'Preparing for work at his key-fob/hard-key controlled SCIDpda apartment in Chinatown-International District, Lozenich hears persistent knocking by a man identifying himself as a King County social worker. Upon opening the door, men in mixed Seattle police and military-style attire concealed around the corner surround and handcuff him without a warrant or Miranda warnings, interrogate him in the public hallway without counsel, and transport him five blocks to King County Jail.'
      },
      {
        timestamp: '2022-09-08 12:00',
        title: '45-Day Restoration Order Signed Pre-Hearing & Competency Evaluation',
        category: 'Order & Evaluation',
        description:
          'Competency issues raised despite prior finding of competence; a 45-day competency restoration order is reportedly signed one day before the scheduled judicial hearing. Dr. Claire Ashbaugh evaluates Lozenich, characterizing V2K harassment reports and concerns regarding missing family members and neighbors as “delusional themes.”'
      },
      {
        timestamp: '2023-05-05 12:00',
        title: 'Custodial Release with Time Served & Transition to OCRP Monitoring',
        category: 'Release & Referral',
        description:
          'Released from custody with credit for time served—the equivalent of a full sentence—yet without dismissal, conviction, or plea deal. Case remains pending and transitions into Outpatient Competency Restoration Program (OCRP) monitoring and continuous hearings into 2026.'
      },
      {
        timestamp: '2026-02-11 12:00',
        title: 'Forensic Evaluation by Dr. Jamie Leavey Finding Full Competency',
        category: 'Competency Evaluation',
        description:
          'Forensic evaluator Dr. Jamie Leavey completes competency assessment, finding Lozenich competent, highly engaged, able to retain complex legal information, and capable of assisting in his own defense.'
      }
    ],
    narrativeSections: [
      {
        number: '01',
        title: 'Background & Contextual Origins',
        paragraphs: [
          'The prosecution unfolded against a backdrop of sharp enforcement asymmetry involving the same elected official named as the protected party. On January 6, 2021—the day of the U.S. Capitol events—approximately 100 to 125 protesters breached the perimeter fence and occupied the grounds of the Governor’s Mansion in Olympia. The Washington State Patrol made zero on-scene arrests, later explaining that arrests might have “agitated the crowd,” and ultimately charged only a small number of individuals with comparatively minor offenses. By contrast, an alleged voicemail on the Governor’s office line produced a covert, militarized arrest and ten months of pretrial detention for Lozenich.',
          'The detention period itself coincided with well-documented crises inside King County Jail: staffing shortages, water outages, and contaminated water supplies corroborated by ACLU-WA and local investigative reporting, as well as severe DSHS competency-bed backlogs that prompted King County to sue the state in September 2022. The arrest and detention window also overlapped with active collective-bargaining cycles for King County corrections staff, during which high detention metrics carry institutional weight. The case therefore sits at the intersection of political proximity, custodial infrastructure failure, and labor-system incentives.'
        ]
      },
      {
        number: '02',
        title: 'Chronology of Events',
        paragraphs: [
          'On August 10, 2022, an individual identifying as a King County social worker knocked persistently at Lozenich’s key-fob- and hard-key-controlled SCIDpda apartment. Men in mixed Seattle police and military-style attire who had concealed themselves nearby then executed the arrest without a warrant and without Miranda warnings. Lozenich was interrogated in the public hallway without counsel, driven a short distance to King County Jail, and booked.',
          'He remained in pretrial detention from August 10, 2022, until May 5, 2023. During that period he became ill from contaminated jail water, was assaulted by a former-Marine cellmate (fractured nose, facial blows, choking), and was placed in solitary confinement without mattress or sheets. Medical staff documented the injuries; no charges were filed against the attacker and defense counsel received no timely notification.',
          'In September 2022 a 45-day restoration order was entered, reportedly signed one day before the scheduled hearing. Competency proceedings continued. Public defense rotated repeatedly (“revolving door”), limiting continuity of advocacy on the unproduced voicemail and speedy-trial issues.',
          'On May 5, 2023, Lozenich was released with credit for time served, without dismissal, conviction, or plea, and entered outpatient competency monitoring. The case remained in a multi-year OCRP posture. In February 2026, Dr. Jamie Leavey conducted a forensic evaluation and found competency restored, high engagement, and intact capacity to assist counsel. The felony charge has not been tried.'
        ]
      },
      {
        number: '03',
        title: 'Procedural Trajectory and Due-Process Considerations',
        paragraphs: [
          'The trajectory is defined by the prolonged substitution of competency process for evidentiary adjudication. A warrantless arrest inside a controlled residential building, followed by uncounseled hallway interrogation, produced a ten-month pretrial detention whose severity approached or exceeded the likely sentence range for the charged offense. The core piece of evidence—the alleged voicemail—has never been produced.',
          'A restoration order signed one day before the hearing further compressed adversarial testing. Once released with credit for time served, the defendant remained under outpatient supervision for years while the State neither dismissed nor tried the case. Speedy-trial (CrR 3.3) and due-process limits (State v. Hand; Trueblood) are directly implicated by the length of the pretrial and post-restoration periods. Rotating public defense compounded the difficulty of litigating the missing evidence and the conditions-of-confinement claims. The net effect has been a politically charged felony that has consumed years of liberty and institutional resources without ever reaching a factual determination on the underlying allegation.'
        ]
      },
      {
        number: '04',
        title: 'Evidentiary Asymmetry and Documentation Gaps',
        paragraphs: [
          'The single most significant gap is the non-production of the alleged voicemail recording or any verified transcription. Without that evidence, the factual core of the felony threat charge remains untested. The circumstances of the arrest—unauthorized entry into a key-fob-controlled building, the role of the individual identifying as a social worker, the presence of military-style attire, and the absence of Miranda warnings—lack contemporaneous documentation that has been made available for adversarial scrutiny.',
          'Body-worn-camera footage, if it exists, has not been produced in the materials reviewed. Medical records documenting the jail assault and the contaminated-water illness exist, yet no corresponding criminal investigation of the cellmate or institutional accountability process appears in the case file. Early clinical evaluations treated the defendant’s reports of technological harassment and missing-person concerns as delusional; the 2026 Leavey evaluation reversed the functional competency conclusion while still noting a provisional diagnostic history. The cumulative evidentiary picture is therefore one of institutional assertion without production of the primary evidence and without transparent accounting for the conditions under which the defendant was held for ten months.'
        ]
      },
      {
        number: '05',
        title: 'Political Proximity, Speech, and Enforcement Asymmetry',
        paragraphs: [
          'The case is structured around an alleged verbal threat directed at the state’s chief executive. That framing invites comparison with the January 6, 2021 Governor’s Mansion perimeter breach, in which a large group of physical trespassers encountered minimal immediate enforcement. The contrast—zero on-scene arrests for a mass physical intrusion versus militarized arrest and prolonged detention for an unproduced voicemail—raises equal-protection and selective-enforcement questions that have never been litigated on a full record. The decision to treat the alleged communication as a felony threat, rather than as lower-level speech or a mental-health matter to be addressed outside the criminal system, has driven every subsequent procedural choice, from the manner of arrest to the length of detention to the multi-year competency supervision that followed.'
        ]
      },
      {
        number: '06',
        title: 'Systemic Positioning',
        paragraphs: [
          'Case No. 22-1-04242-3 SEA is the second superior-court felony matter and the one most directly tied to statewide political authority. It demonstrates how an unproduced piece of evidence, combined with competency looping and revolving-door defense, can sustain a serious felony prosecution for years without ever reaching trial. It also illustrates the human cost of prolonged pretrial detention inside a jail system experiencing documented infrastructure and staffing failures. The February 2026 Leavey evaluation restored the defendant’s formal competency; the underlying charge remains untried. Positioned between the earlier municipal-court sequence and the later civil eviction from the same SCIDpda building, the case functions as the central link connecting criminal process, clinical framing, custodial harm, and housing instability in the larger dossier.'
        ]
      }
    ],
    citations: [
      { index: 1, authority: 'Payton v. New York, 445 U.S. 573 (1980)', notes: 'Fourth Amendment prohibition on warrantless, non-consensual entry into a private residence to make a routine felony arrest' },
      { index: 2, authority: 'Miranda v. Arizona, 384 U.S. 436 (1966)', notes: 'Fifth Amendment custodial interrogation warnings' },
      { index: 3, authority: 'Barker v. Wingo, 407 U.S. 514 (1972)', notes: 'Sixth Amendment speedy trial balancing framework' },
      { index: 4, authority: 'Farmer v. Brennan, 511 U.S. 825 (1994) & Kingsley v. Hendrickson, 576 U.S. 389 (2015)', notes: 'Eighth and Fourteenth Amendment protection against unsafe confinement conditions and deliberate indifference to inmate assault' },
      { index: 5, authority: 'Jackson v. Indiana, 406 U.S. 715 (1972) & State v. Hand, 192 Wn.2d 289 (2018)', notes: 'Substantive due process limits on competency detention and pre-restoration confinement' },
      { index: 6, authority: 'Brady v. Maryland, 373 U.S. 83 (1963) & Washington CrR 4.7', notes: 'Mandatory prosecutorial disclosure of material and exculpatory evidence' },
      { index: 7, authority: 'Washington CrR 3.3, CrR 3.5, CrR 3.6 & CrR 8.3(b)', notes: 'Time for trial, custodial statement admissibility, suppression of unlawfully obtained evidence, and dismissal for arbitrary governmental misconduct' },
      { index: 8, authority: 'RCW 10.77 & RCW 42.56', notes: 'Competency to stand trial procedures and Washington Public Records Act' },
      { index: 9, authority: '42 U.S.C. § 1983', notes: 'Civil action for deprivation of constitutional rights' }
    ]
  },
  {
    id: 'analysis-25-2-17456-5',
    caseKey: '25-2-17456-5',
    orderLabel: '07',
    caseNumber: '25-2-17456-5 SEA',
    shortLabel: '25-2-17456-5',
    title: 'SCIDpda Bush Hotel Residential vs Shane Lozenich',
    statusLine: 'King County Superior Court · Closed · Public',
    statusBadge: 'Closed',
    jurisdiction: 'King County Superior Court',
    presidingJudge: 'Jennifer Petersen',
    allegedCause: 'Unlawful Detainer',
    custodyDates: 'Civil Case',
    closureDate: '1/07/2026',
    finalDisposition: 'Full Satisfaction of Judgement',
    discrepancyScore: 84,
    relatedChapterIndices: [0, 3, 6, 7],
    executiveSummary: [
      'Case No. 25-2-17456-5 SEA is the civil counterpart to the preceding criminal sequence and the mechanism that ended Lozenich’s tenancy in a SCIDpda-managed mixed-income building in Seattle’s Chinatown-International District. After signing a lease in 2022 while employed at a nearby art studio and paying rent on time, Lozenich was subjected to a warrantless arrest inside the secure building in August 2022 and detained for ten months. The resulting loss of employment produced rent arrears. While he remained incarcerated, Telecare Corp. offered to pay the back rent in full and assigned a case manager; SCIDpda management refused to issue an invoice or accept the third-party funds, forcing Telecare to close its assistance file and converting a curable default into an apparently uncurable one.',
      'After release in May 2023, Lozenich resumed monthly rent payments from gig work and added $250 per month under a structured repayment plan, retaining money-order receipts. When management later claimed months remained unpaid, he submitted matching receipts and received no substantive response. A rent-increase letter (the standard form used for lease renewals) was slipped under his door; he treated it as a renewal, and management continued accepting post-breach payments while returning a validated money order tendered to satisfy the remaining balance.',
      'On June 3, 2024, Lozenich appeared in a KIRO News street interview advocating increased nighttime security in the Chinatown-International District; his full name and comments were published in both English and Chinese. Eight days later, on June 11, 2024, he was served with unlawful-detainer papers after receiving only a single prior notice. He contested the action pro se while simultaneously attending near-weekly criminal competency hearings. The matter proceeded to default judgment, an August 29, 2025 Writ of Restitution, pro se motions under CR 60(b) and for temporary restraining order / permanent injunction that asserted recorded Seattle-Bremerton Majorat Covenant authority, physical eviction in December 2025, and formal closure by Full Satisfaction of Judgment on January 7, 2026.'
    ],
    timeline: [
      {
        timestamp: '2022-08-10 12:00',
        title: 'Warrantless In-Building Arrest & SCIDpda Refusal of Telecare Rent Assistance',
        category: 'Arrest & Refusal',
        description:
          'Arrested without warrant inside his secure building and incarcerated for ten months; loses employment and accumulates rent arrears. Telecare Corp. assigns a case manager and offers to pay back rent in full, but SCIDpda management refuses to issue an invoice or accept third-party funds, closing the assistance case.'
      },
      {
        timestamp: '2023-05-05 12:00',
        title: 'Post-Release Repayment Plan, Unacknowledged Receipts & Rent-Increase Notice',
        category: 'Payment & Notice',
        description:
          'Following release, Lozenich resumes monthly rent payments from gig work plus an extra $250/month under a repayment plan and retains money-order receipts. Management claims months remain unpaid; Lozenich submits matching receipts with no response, and receives a rent-increase notice (lease-renewal form) under his door, which he interprets as a lease renewal.'
      },
      {
        timestamp: '2024-06-03 12:00',
        title: 'KIRO News Street Interview Regarding Chinatown-International District Nighttime Security',
        category: 'Public Statement',
        description:
          'Interviewed on the street by KIRO News about neighborhood safety in the Chinatown-International District, stating nighttime security would be beneficial; his full name and comments are published in English and Chinese.'
      },
      {
        timestamp: '2024-06-11 12:00',
        title: 'Unlawful-Detainer Service Eight Days After KIRO News Broadcast',
        category: 'Service of Process',
        description:
          'Served with unlawful-detainer paperwork just eight days after the KIRO News interview, preceded by only a single statutory notice.'
      },
      {
        timestamp: '2025-07-15 12:00',
        title: 'Unlawful Detainer Docketed, Default Judgment & Writ of Restitution Issued',
        category: 'Docket & Judgment',
        description:
          'Unlawful detainer docketed (07/15/2025); default judgment entered while Lozenich contests proceedings pro se alongside near-weekly criminal competency hearings; Writ of Restitution issued on August 29, 2025.'
      },
      {
        timestamp: '2025-09-22 12:00',
        title: 'Pro Se CR 60(b) Motion for Relief from Default & Motion for TRO / Stay',
        category: 'Defense Motions',
        description:
          'Lozenich files pro se Motion for Relief from Default Judgment under CR 60(b) (09/22/2025) citing incarceration-induced excusable neglect, defective notice, accounting discrepancies, and retaliatory motive, followed by a Motion to Stay, TRO, and Permanent Injunction (09/25/2025) asserting recorded Seattle-Bremerton Majorat Covenant authority.'
      },
      {
        timestamp: '2026-01-07 12:00',
        title: 'Eviction Concluded & Full Satisfaction of Judgment Entered',
        category: 'Case Closure',
        description:
          'Physical eviction processing concludes in December 2025; Full Satisfaction of Judgment is entered on January 7, 2026, formally closing Case No. 25-2-17456-5 SEA.'
      }
    ],
    narrativeSections: [
      {
        number: '01',
        title: 'Background & Contextual Origins',
        paragraphs: [
          'The eviction cannot be separated from the criminal detention that created the arrears. Prior to August 2022 Lozenich maintained stable employment and timely rent payments. The warrantless arrest inside the SCIDpda building and the subsequent ten-month pretrial detention directly severed his income and generated the financial default that later became the predicate for unlawful detainer.',
          'The case also unfolded inside a politically charged neighborhood-safety environment. The City of Seattle, together with community and private partners, had launched a $1 million Chinatown-International District Safety Boost and Ambassador Program, expanded license-plate-reader deployment, and intensified media attention on local violence. Within that climate, a publicly named resident advocating for nighttime security became a visible figure. The temporal proximity between the bilingual KIRO News coverage and the service of eviction papers is the central chronological fact of the civil proceeding.',
          'Finally, the ten-month criminal detention overlapped with active King County corrections collective-bargaining cycles, linking the housing loss to the same labor-and-detention dynamics visible in the companion criminal matters.'
        ]
      },
      {
        number: '02',
        title: 'Chronology of Events',
        paragraphs: [
          '2022 (pre-August): Lozenich signs a residential lease at the SCIDpda-managed Bush Hotel / Residential property, works at a nearby art studio, and pays rent on time.',
          'August 2022 – May 2023: Warrantless arrest inside the secure building; ten-month pretrial detention; immediate job loss and accrual of rent arrears. While incarcerated, Telecare Corp. offers to pay the full back rent and assigns a case manager; SCIDpda declines to provide an invoice or accept the funds; Telecare closes the assistance case.',
          'May 2023 onward: Release from detention; resumption of monthly rent plus an additional $250 per month under a repayment plan; retention of money-order receipts. Management later asserts unpaid months; matching receipts are submitted and receive no response. A rent-increase letter is placed under the door and interpreted as a lease renewal; post-breach payments continue to be accepted while a validated final money order is returned.',
          'June 3, 2024: KIRO News street interview on Chinatown-International District nighttime security; full name and comments published in English and Chinese.',
          'June 11, 2024: Service of unlawful-detainer papers (eight days after the interview) following only a single prior notice.',
          '2025: Default judgment entered; Writ of Restitution issued August 29, 2025. Pro se CR 60(b) motion for relief from default (filed September 22, 2025) and motion for stay / TRO / permanent injunction asserting Seattle-Bremerton Majorat Covenant authority (filed September 25, 2025).',
          'December 2025: Physical eviction completed. January 7, 2026: Full Satisfaction of Judgment filed; case closed.'
        ]
      },
      {
        number: '03',
        title: 'Procedural Trajectory and Due-Process Considerations',
        paragraphs: [
          'Unlawful detainer is a summary statutory process designed for rapid resolution of possession. That design, however, presupposes a clean factual predicate and compliance with notice and mitigation obligations. Here the arrears originated in state-imposed incarceration rather than voluntary non-payment. A certified third-party offer to cure the entire default was refused. Verified payment records were ignored. A final tender was returned while later payments were accepted. Notice was minimal. The tenant was simultaneously navigating near-weekly criminal competency hearings and therefore litigated the eviction pro se under extreme procedural pressure.',
          'Default judgment and the subsequent writ followed. Post-judgment motions invoking CR 60(b) (excusable neglect tied to incarceration, defective notice, payment evidence, and retaliatory timing) and asserting recorded majorat / right-of-first-refusal claims were filed but did not prevent physical eviction. The case terminated with formal satisfaction of the judgment rather than with any adjudication on the merits of the retaliation, mitigation, or covenant defenses. The summary nature of the unlawful-detainer calendar effectively compressed complex questions of causation, mitigation, and protected speech into a possession-focused track that reached finality without plenary factual development.'
        ]
      },
      {
        number: '04',
        title: 'Evidentiary Asymmetry and Documentation Gaps',
        paragraphs: [
          'The landlord’s ledger claims of unpaid months stand in tension with the tenant’s retained money-order receipts and the returned final money order. The refusal to issue an invoice or accept Telecare’s full-payment offer is documented in the third-party agency’s closure of its assistance file, yet that refusal never became the subject of a fully developed mitigation defense on a contested record. The June 3, 2024 KIRO News interview and the June 11 service date are publicly verifiable; the causal inference of retaliation is chronological and circumstantial rather than proven by direct admission.',
          'The Seattle-Bremerton Majorat Covenant, right-of-first-refusal, and related ancestral-estate claims were asserted in post-judgment motion practice but were not the subject of a quiet-title or declaratory proceeding within this unlawful-detainer file. Updated ledgers appearing in August 2025 and the January 2026 satisfaction of judgment closed the monetary aspect of the case without resolving the underlying disputes over how the arrears were generated, whether they were properly mitigated, or whether the timing of enforcement constituted retaliatory use of the summary process.'
        ]
      },
      {
        number: '05',
        title: 'Incarceration-Induced Default, Mitigation Refusal, and Speech Timing',
        paragraphs: [
          'Three features define the civil theory of the case as presented in the source materials. First, the financial default was not voluntary; it was the direct economic consequence of a ten-month pretrial detention that began with a warrantless arrest inside the same building. Second, a ready, certified third-party cure was available and was refused, converting a solvable arrears problem into a predicate for eviction. Third, formal unlawful-detainer service followed within eight days of a named, bilingual media appearance in which the tenant advocated for increased neighborhood security—the precise public-safety issue that municipal and private actors were simultaneously funding and publicizing.',
          'Whether these facts establish a legally cognizable retaliation claim under RCW 59.18.240, Seattle’s just-cause ordinance, or related protections was never fully tried. The summary character of the proceeding and the simultaneous criminal competency calendar effectively prevented that litigation from maturing before possession was restored to the landlord.'
        ]
      },
      {
        number: '06',
        title: 'Systemic Positioning',
        paragraphs: [
          'Case No. 25-2-17456-5 SEA is the housing terminus of the multi-year sequence. It converts the liberty deprivations of the criminal matters into permanent loss of a subsidized or mixed-income tenancy. It illustrates how incarceration-generated arrears, landlord refusal of third-party mitigation, ignored payment records, and temporal proximity to protected public speech can combine inside a summary civil process that reaches finality without plenary examination of causation or motive. The assertion of recorded majorat and right-of-first-refusal claims, whether ultimately meritorious or not, underscores the tenant’s attempt to interpose a higher-order property and jurisdictional theory against ordinary unlawful-detainer machinery.',
          'Closed by satisfaction of judgment on January 7, 2026, the case leaves behind a completed eviction, an unresolved set of questions about mitigation and retaliation, and a clear structural link between the earlier criminal detentions and the final loss of housing.'
        ]
      }
    ],
    citations: [
      { index: 1, authority: 'RCW 59.18.240 & RCW 59.18.250', notes: 'Washington Residential Landlord-Tenant Act prohibition and rebuttable presumption against retaliatory eviction' },
      { index: 2, authority: 'Seattle Municipal Code (SMC) 22.206.160', notes: 'Seattle Just Cause Eviction Ordinance' },
      { index: 3, authority: 'RCW 59.12.030 & RCW 59.18.295', notes: 'Unlawful detainer statutory notice prerequisites and landlord duty to mitigate / accept third-party rental assistance' },
      { index: 4, authority: 'Housing Resource Group v. Price, 92 Wn. App. 394 (1998)', notes: 'Waiver of breach and tenant protections in subsidized/mixed-income housing' },
      { index: 5, authority: 'White v. Holm, 73 Wn.2d 348 (1968) & Washington CR 60(b)', notes: 'Standards for vacating default judgments based on excusable neglect and prima facie defenses' },
      { index: 6, authority: 'In Re Chappell’s Estate, 124 Wash. 128, 213 P. 684 (1923) & RCW 65.08', notes: 'Recorded covenants, testamentary trusts, and Washington recording statutes' }
    ]
  },
  {
    id: 'analysis-26-2-01443-4',
    caseKey: '26-2-01443-4',
    orderLabel: '08',
    caseNumber: '26-2-01443-4 SEA',
    shortLabel: '26-2-01443-4',
    title: 'Shane Lozenich vs The State of Washington',
    statusLine: 'King County Superior Court · Active · Public',
    statusBadge: 'Active',
    jurisdiction: 'King County Superior Court',
    presidingJudge: 'Karen Matson Donohue',
    allegedCause: 'Quiet Title',
    custodyDates: 'Civil Case',
    closureDate: 'Case Open',
    finalDisposition: 'Trial January 11, 2027',
    discrepancyScore: 81,
    relatedChapterIndices: [6, 7],
    executiveSummary: [
      'The legal matter of Shane Lozenich vs. The City of Seattle (Case No. 26-2-01443-4 SEA) is a Quiet Title action filed on January 8, 2026, and serves as a primary petition for the recognition of the Seattle-Bremerton Majorat, a hereditary estate and sovereign security corridor. Presided over in King County Superior Court, the case originated from a Petition for Declaratory Judgment and to Quiet Title filed on January 8, 2026. The petitioner seeks a judicial determination of his rights as legal heir to the Majorat and the enforcement of restrictive covenants that purportedly limit external governmental jurisdiction within the designated area. The petition positions this legal action as a “corrective instrument” intended to resolve systemic failures, including due process breakdowns and the inability of domestic institutions to address technologically facilitated harm. Ultimately, the action serves as a challenge to the legitimacy of the judicial system, requiring the court to establish its lawful foundation regarding the administration of the designated territory.'
    ],
    timeline: [],
    narrativeSections: [],
    citations: []
  },
  {
    id: 'analysis-2-26-cv-0026-tl',
    caseKey: '2:26-cv-0026-TL',
    orderLabel: '09',
    caseNumber: '2:26-cv-0026-TL',
    shortLabel: '2:26-cv-0026-TL',
    title: 'Shane Lozenich vs The United States of America et al',
    statusLine: 'United States District Court for the Western District of Washington · Closed · Public',
    statusBadge: 'Closed',
    jurisdiction: 'United States District Court for the Western District of Washington',
    presidingJudge: 'Tana Lin',
    allegedCause: 'Breach of Contract',
    custodyDates: 'Civil Case',
    closureDate: '2/09/2026',
    finalDisposition: 'Case Closed w/ Prejudice',
    discrepancyScore: 88,
    relatedChapterIndices: [6, 7],
    executiveSummary: [
      'The legal matter of Shane Jonathan Lozenich v. The United States of America et al (Case No. 2:26-cv-00261-TL) involves a civil action filed in the United States District Court for the Western District of Washington. The case, initiated on January 14, 2026, sought to enforce a high-value settlement agreement and protect hereditary land rights. However, the court ultimately dismissed the action on February 9, 2026, without leave to refile, determining that the plaintiff failed to state a claim upon which relief could be granted. Specifically, the presiding judge, Hon. Tana Lin, ruled that the documents presented did not constitute a valid, binding contract with the United States.'
    ],
    timeline: [],
    narrativeSections: [],
    citations: []
  }
];
