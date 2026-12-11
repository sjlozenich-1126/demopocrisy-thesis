export interface CourtFilingRecord {
  id: string;
  caseKey: string;
  folderLabel: string;
  docketLabel: string;
  documentName: string;
  fileType: string;
  lastModified: string;
  directUrl: string;
}

export interface FilingDocketGroup {
  caseKey: string;
  docketLabel: string;
  court: string;
  title: string;
  count: number;
}

export const FILING_DOCKETS: FilingDocketGroup[] = [
  {
    "caseKey": "658931",
    "docketLabel": "Case No. 658931",
    "court": "Seattle Municipal Court",
    "title": "The City of Seattle vs. Shane Lozenich (March 7, 2021)",
    "count": 10
  },
  {
    "caseKey": "658959",
    "docketLabel": "Case No. 658959",
    "court": "Seattle Municipal Court",
    "title": "The City of Seattle vs. Shane Lozenich (March 10, 2021)",
    "count": 23
  },
  {
    "caseKey": "660121",
    "docketLabel": "Case No. 660121",
    "court": "Seattle Municipal Court",
    "title": "The City of Seattle vs. Shane Lozenich (May 15, 2021)",
    "count": 10
  },
  {
    "caseKey": "21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "court": "King County Superior Court",
    "title": "The State of Washington vs. Shane Lozenich (2021)",
    "count": 18
  },
  {
    "caseKey": "664676",
    "docketLabel": "Case No. 664676",
    "court": "Seattle Municipal Court",
    "title": "The City of Seattle vs. Shane Lozenich (March 30, 2022)",
    "count": 7
  },
  {
    "caseKey": "22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "court": "King County Superior Court",
    "title": "The State of Washington vs. Shane Lozenich (2022)",
    "count": 28
  },
  {
    "caseKey": "25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "court": "King County Superior Court",
    "title": "SCIDpda Bush Hotel Residential vs. Shane Lozenich",
    "count": 27
  },
  {
    "caseKey": "26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "court": "King County Superior Court",
    "title": "Shane Lozenich vs. The State of Washington",
    "count": 22
  },
  {
    "caseKey": "2:26-cv-0026-TL",
    "docketLabel": "Case No. 2:26-cv-00261-TL",
    "court": "U.S. District Court (W.D. Wash.)",
    "title": "Shane Lozenich vs. The United States of America et al",
    "count": 5
  }
];

export const COURT_FILINGS: CourtFilingRecord[] = [
  {
    "id": "filing-001",
    "caseKey": "658931",
    "folderLabel": "Case 658931",
    "docketLabel": "Case No. 658931",
    "documentName": "658931 Procedural & Institutional Analysis Report.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1pWuSqvpDXcpJFr_758KbabgazZVpIr0V/view?usp=drivesdk"
  },
  {
    "id": "filing-002",
    "caseKey": "658931",
    "folderLabel": "Case 658931",
    "docketLabel": "Case No. 658931",
    "documentName": "Journal Entry for Case No 658931.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1yLCkTFPB0mlMCxA4CkcTNKl-iaWRjvas/view?usp=drivesdk"
  },
  {
    "id": "filing-003",
    "caseKey": "658931",
    "folderLabel": "Case 658931",
    "docketLabel": "Case No. 658931",
    "documentName": "Defendant's Narrative 658931.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1iDZiHlXnd7kDK_ShP63c5rZ5tBNXIB5T/view?usp=drivesdk"
  },
  {
    "id": "filing-004",
    "caseKey": "658931",
    "folderLabel": "Case 658931",
    "docketLabel": "Case No. 658931",
    "documentName": "Petition for Order for Protection 658931.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1NjZc8DY5OZsu6u93ZNeHUVUkX_-M0VEX/view?usp=drivesdk"
  },
  {
    "id": "filing-005",
    "caseKey": "658931",
    "folderLabel": "Case 658931",
    "docketLabel": "Case No. 658931",
    "documentName": "Notice of Charges Pending 658931.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1GzyPjSeABIHHmUZIHg68g_1nnp60ohyh/view?usp=drivesdk"
  },
  {
    "id": "filing-006",
    "caseKey": "658931",
    "folderLabel": "Case 658931",
    "docketLabel": "Case No. 658931",
    "documentName": "Case Report — Case No. 658931 (The City of Seattle vs Shane Lozenich) (2).pdf",
    "fileType": "application/pdf",
    "lastModified": "11/22/2026",
    "directUrl": "https://drive.google.com/file/d/1pbOhormlhvso-JapgjX3ANT_kKeKyt4V/view?usp=drivesdk"
  },
  {
    "id": "filing-007",
    "caseKey": "658931",
    "folderLabel": "Case 658931",
    "docketLabel": "Case No. 658931",
    "documentName": "Letter from WA State Auditor's Office.pdf",
    "fileType": "application/pdf",
    "lastModified": "5/15/2026",
    "directUrl": "https://drive.google.com/file/d/1pV9G4rNeJ7U-ZrrkDqOmhiO0AK2uOPWE/view?usp=drivesdk"
  },
  {
    "id": "filing-008",
    "caseKey": "658931",
    "folderLabel": "Case 658931",
    "docketLabel": "Case No. 658931",
    "documentName": "Original Release Form 658931 .pdf",
    "fileType": "application/pdf",
    "lastModified": "5/15/2026",
    "directUrl": "https://drive.google.com/file/d/1GGovmPmucPYKit6VYvtqV49ecZxymxfN/view?usp=drivesdk"
  },
  {
    "id": "filing-009",
    "caseKey": "658931",
    "folderLabel": "Case 658931",
    "docketLabel": "Case No. 658931",
    "documentName": "Case View - 658931.pdf",
    "fileType": "application/pdf",
    "lastModified": "5/15/2026",
    "directUrl": "https://drive.google.com/file/d/1Jvfa8nCjf50A-yTcYls5AWHIcifKOFrw/view?usp=drivesdk"
  },
  {
    "id": "filing-010",
    "caseKey": "658931",
    "folderLabel": "Case 658931",
    "docketLabel": "Case No. 658931",
    "documentName": "Commitment Release Order  658931.pdf",
    "fileType": "application/pdf",
    "lastModified": "5/15/2026",
    "directUrl": "https://drive.google.com/file/d/1VuSthuptLqhxhPETAOV_Rvu7Yo021glf/view?usp=drivesdk"
  },
  {
    "id": "filing-011",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Order for Protection-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1sm_bOK6DaoldOSJ5wrULChKqC_e6F2fD/view?usp=drivesdk"
  },
  {
    "id": "filing-012",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Commitment Release Order-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1elIit1VyOGlLosEJ39Rz879aNQPH7cwm/view?usp=drivesdk"
  },
  {
    "id": "filing-013",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Initial Complaint-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1AwOxMSpzqF-CHDAVAACeE0NdUPCzaMGi/view?usp=drivesdk"
  },
  {
    "id": "filing-014",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Conditions of Release-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1E-BFv7uT_pJWqSBjNmlzhM2qEMzFSWcp/view?usp=drivesdk"
  },
  {
    "id": "filing-015",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Notice of Court Date-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1CPVfWLVoP0ailLvNPQG_Gpu7o8cTk5ac/view?usp=drivesdk"
  },
  {
    "id": "filing-016",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Order on Criminal Motion-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1pvMyTfgHl4JW6cJLfeQ3NgSIG5IOjng-/view?usp=drivesdk"
  },
  {
    "id": "filing-017",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Order Dismissing Case-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1JuqNShMe8JLUCFbT9YREmIR69xRPdjPa/view?usp=drivesdk"
  },
  {
    "id": "filing-018",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Redacted Competency Evaluation-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/18J_cHdP1tv1f5MzYIWlW11W8LKWCVbg-/view?usp=drivesdk"
  },
  {
    "id": "filing-019",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Order to Redact Competency Evaluation-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1b_ncrN0YsLOrkn5NXhfKYHB7KWRyR_lH/view?usp=drivesdk"
  },
  {
    "id": "filing-020",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Request for Discovery-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1zM-GXBfZIfz_cIIA-N-nxH4EVFwa51zV/view?usp=drivesdk"
  },
  {
    "id": "filing-021",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Harborview Hospital Narrative-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1V_ljnFRUk3Aq625WSCY0aytOSolIJip_/view?usp=drivesdk"
  },
  {
    "id": "filing-022",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Defendant's Narrative -658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/19k-ZFgCTW1w8XL7PqnJ9tV8tJLZazibL/view?usp=drivesdk"
  },
  {
    "id": "filing-023",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Worksheet March 11-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1sz-Ai24SClc54FLhX-RjBMz9x8DNjKwX/view?usp=drivesdk"
  },
  {
    "id": "filing-024",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Procedural & Institutional Analysis Report 658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1INxQHH5wAQnT5f2TA7dNZKm3eSqiAIkX/view?usp=drivesdk"
  },
  {
    "id": "filing-025",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Email to Molly McNamera - Harborview Hospital-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1Mi5lMjYuqDg8OsXYkiDElL-UXari99a0/view?usp=drivesdk"
  },
  {
    "id": "filing-026",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Correspondence from Attorney-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/19MqgX5nycW-PfgZaZlR2GPW0pUlTjbmb/view?usp=drivesdk"
  },
  {
    "id": "filing-027",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Worksheet March 15-658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1cQ-R5VyUOrIEsiM1aQcw4-HRsPOQATNC/view?usp=drivesdk"
  },
  {
    "id": "filing-028",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Case Report — Case No. 658959 (The City of Seattle vs. Shane Lozenich).pdf",
    "fileType": "application/pdf",
    "lastModified": "11/16/2026",
    "directUrl": "https://drive.google.com/file/d/1Q9a824ZcUZTVrsvTdaOr4IIyGXSW7SgB/view?usp=drivesdk"
  },
  {
    "id": "filing-029",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Case View 658959.pdf",
    "fileType": "application/pdf",
    "lastModified": "5/16/2026",
    "directUrl": "https://drive.google.com/file/d/1pR5LLqKUG8n6-bCcGN8x86pBZ9vXHcbn/view?usp=drivesdk"
  },
  {
    "id": "filing-030",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Case Docket.pdf",
    "fileType": "application/pdf",
    "lastModified": "5/16/2026",
    "directUrl": "https://drive.google.com/file/d/1T5mEg8p850fSYKYfgpbkYZ9tnONHXvjO/view?usp=drivesdk"
  },
  {
    "id": "filing-031",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Order for Initial Eval.pdf",
    "fileType": "application/pdf",
    "lastModified": "5/16/2026",
    "directUrl": "https://drive.google.com/file/d/1yppSPewKdrCfVGM_dFBtB9jL7nenNtBA/view?usp=drivesdk"
  },
  {
    "id": "filing-032",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Case Face Sheet.pdf",
    "fileType": "application/pdf",
    "lastModified": "5/16/2026",
    "directUrl": "https://drive.google.com/file/d/1OgOZExtM2k6RDvX6MI75Qi52LDPhHddk/view?usp=drivesdk"
  },
  {
    "id": "filing-033",
    "caseKey": "658959",
    "folderLabel": "Case 658959",
    "docketLabel": "Case No. 658959",
    "documentName": "Order of Release.pdf",
    "fileType": "application/pdf",
    "lastModified": "5/16/2026",
    "directUrl": "https://drive.google.com/file/d/1H0oTsaIx_VBO8_ySutBslRiHAI3g1fTa/view?usp=drivesdk"
  },
  {
    "id": "filing-034",
    "caseKey": "660121",
    "folderLabel": "Case 660121",
    "docketLabel": "Case No. 660121",
    "documentName": "Case Face Sheet-660121.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1rCqkvuiZKhJDIYQtpboKgMLvu7B32b3K/view?usp=drivesdk"
  },
  {
    "id": "filing-035",
    "caseKey": "660121",
    "folderLabel": "Case 660121",
    "docketLabel": "Case No. 660121",
    "documentName": "Criminal Complaint-660121.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1Idr3ncFOh5WaIOVTprO3AiDKZWSQ7dLD/view?usp=drivesdk"
  },
  {
    "id": "filing-036",
    "caseKey": "660121",
    "folderLabel": "Case 660121",
    "docketLabel": "Case No. 660121",
    "documentName": "Case View-660121.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1fFRsAsf57o6wosbMAytabewALRYrP5fx/view?usp=drivesdk"
  },
  {
    "id": "filing-037",
    "caseKey": "660121",
    "folderLabel": "Case 660121",
    "docketLabel": "Case No. 660121",
    "documentName": "Redacted Competency Evaluation-660121.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1zjzWtJnMCx9QNJnU71yYOpevTKDsnhfF/view?usp=drivesdk"
  },
  {
    "id": "filing-038",
    "caseKey": "660121",
    "folderLabel": "Case 660121",
    "docketLabel": "Case No. 660121",
    "documentName": "Order Dismissing Case-660121.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1TJqA2peLcB2OjVIUmNRFBMmvCbOroWu3/view?usp=drivesdk"
  },
  {
    "id": "filing-039",
    "caseKey": "660121",
    "folderLabel": "Case 660121",
    "docketLabel": "Case No. 660121",
    "documentName": "Police Report-660121.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1XMelK2bMm6PlFAhh5GTrsSiXYEDB0Yhh/view?usp=drivesdk"
  },
  {
    "id": "filing-040",
    "caseKey": "660121",
    "folderLabel": "Case 660121",
    "docketLabel": "Case No. 660121",
    "documentName": "Request for Discovery-660121.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1LjHWsgJcL6w0x9bMz7-iH85WsKrq5QIz/view?usp=drivesdk"
  },
  {
    "id": "filing-041",
    "caseKey": "660121",
    "folderLabel": "Case 660121",
    "docketLabel": "Case No. 660121",
    "documentName": "Procedural & Institutional Analysis Report-660121.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1K6k_L1D1hJOCcB9cqBh04xByLZvZTqEr/view?usp=drivesdk"
  },
  {
    "id": "filing-042",
    "caseKey": "660121",
    "folderLabel": "Case 660121",
    "docketLabel": "Case No. 660121",
    "documentName": "Defendant's Narrative-660121.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1p3pO2_-Lkwlslp_tsvgVSwIUM9A6JMHu/view?usp=drivesdk"
  },
  {
    "id": "filing-043",
    "caseKey": "660121",
    "folderLabel": "Case 660121",
    "docketLabel": "Case No. 660121",
    "documentName": "Case Report — Case No. 660121 (The City of Seattle vs. Shane Lozenich).pdf",
    "fileType": "application/pdf",
    "lastModified": "11/16/2026",
    "directUrl": "https://drive.google.com/file/d/1iFQc2l5sc4kkEC2FS77jTkuiJHuJqy8Z/view?usp=drivesdk"
  },
  {
    "id": "filing-044",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "Case Data-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/11FOsV0AtVXyt_Q6ZBWs1BQVQpOlnNEjG/view?usp=drivesdk"
  },
  {
    "id": "filing-045",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "Appendix B-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/11b0espg7aagEcvI5Q17CfrkBwU_vljFd/view?usp=drivesdk"
  },
  {
    "id": "filing-046",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "Signed Continuance Next Hearing-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1GcteIY04ZCbpdzHOYO5z96sX52a7UYZT/view?usp=drivesdk"
  },
  {
    "id": "filing-047",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "2021 DSHS Competency Evaluation-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1LJXYoEBhr14g8wZQNPNFBYR00zYP0qmP/view?usp=drivesdk"
  },
  {
    "id": "filing-048",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "2022 Restoration Order Signed-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1dHHcbeWiZmJUJB2JrZFB22C1ynol3Lni/view?usp=drivesdk"
  },
  {
    "id": "filing-049",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "Court Case Information-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/18y7OBhaa9Tn4JMAi09IwaODzw8k9GPTe/view?usp=drivesdk"
  },
  {
    "id": "filing-050",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "2026 Competency Evaluation-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1jQmYIIbyYIe9erY9__39n-BFOaMKYBSs/view?usp=drivesdk"
  },
  {
    "id": "filing-051",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "Motion Finding of Probable Cause-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1w0wERb-zf0jNmbNudd6b2zkvodeuiJhY/view?usp=drivesdk"
  },
  {
    "id": "filing-052",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "Inmate PR Interview-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/12gixydQ6iP8LOMD7y4_HCLpB376PkEOZ/view?usp=drivesdk"
  },
  {
    "id": "filing-053",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "Case Information-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1M1xxsXx0xQttYnc3z4BpmktSqsqtVtA-/view?usp=drivesdk"
  },
  {
    "id": "filing-054",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "Procedural & Institutional Analysis report-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1Ar_E0TTkfC95UICVx78UEH1g0OXv4Ip_/view?usp=drivesdk"
  },
  {
    "id": "filing-055",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "Order Continuing Competency-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1Efc-WN_LCWnqBSGHlVZWt56pjV0V-xOM/view?usp=drivesdk"
  },
  {
    "id": "filing-056",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "States Response Oct 2021-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1Q7uNngO6OaBuunTyV6Su5sChgskTsiZt/view?usp=drivesdk"
  },
  {
    "id": "filing-057",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "State's Response April 2023-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1a_lmRCs8iKR9ES9_aexIm5ZC_U1l1o9W/view?usp=drivesdk"
  },
  {
    "id": "filing-058",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "Order Finding Defendant Competent to Stand Trial-21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/19UQ2a_ga5qDWp2s2MuraeQF9To1kaAHG/view?usp=drivesdk"
  },
  {
    "id": "filing-059",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "Defendants Narrative Case No. 21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1Rc7Bytx-h29dRft_tqWqIfWWdlKK7njd/view?usp=drivesdk"
  },
  {
    "id": "filing-060",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "Stipulation, Oath and Order Appointing Judge Pro Tempore 21-1-04347-2.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/11dDUe-yx8X8zIj0zqoxDrPULDJluYNoE/view?usp=drivesdk"
  },
  {
    "id": "filing-061",
    "caseKey": "21-1-04347-2",
    "folderLabel": "Case 21-1-04347-2",
    "docketLabel": "Case No. 21-1-04347-2 SEA",
    "documentName": "Case Report — Case No. 21-1-04347-2 SEA (The State of Washington vs. Shane Lozenich).pdf",
    "fileType": "application/pdf",
    "lastModified": "11/16/2026",
    "directUrl": "https://drive.google.com/file/d/1w6nAaNgjriHEEaX-IeMtjxK_gMxYngCq/view?usp=drivesdk"
  },
  {
    "id": "filing-062",
    "caseKey": "664676",
    "folderLabel": "Case 664676",
    "docketLabel": "Case No. 664676",
    "documentName": "Case View-664676.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1pP6SJHeGKTrEfLjiJjkGkC22mHBMTsc1/view?usp=drivesdk"
  },
  {
    "id": "filing-063",
    "caseKey": "664676",
    "folderLabel": "Case 664676",
    "docketLabel": "Case No. 664676",
    "documentName": "Commitment Release Order-664676.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/14qxTAgSlN4ORpO1M-GjSZKVFA7mTwz6v/view?usp=drivesdk"
  },
  {
    "id": "filing-064",
    "caseKey": "664676",
    "folderLabel": "Case 664676",
    "docketLabel": "Case No. 664676",
    "documentName": "Notice of Charges Pending-664676.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1_f7yUOpH1qhGtE4Vnh3053avqFeacE2O/view?usp=drivesdk"
  },
  {
    "id": "filing-065",
    "caseKey": "664676",
    "folderLabel": "Case 664676",
    "docketLabel": "Case No. 664676",
    "documentName": "Worksheet-664676.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1q1mu_4Va0fO3QtYDNjOyjPusRCxLYtvM/view?usp=drivesdk"
  },
  {
    "id": "filing-066",
    "caseKey": "664676",
    "folderLabel": "Case 664676",
    "docketLabel": "Case No. 664676",
    "documentName": "Procedural & Institutional Analysis Report-664676.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1PmIae5i6PjR2E5982JLbYU3SP7Onz7MD/view?usp=drivesdk"
  },
  {
    "id": "filing-067",
    "caseKey": "664676",
    "folderLabel": "Case 664676",
    "docketLabel": "Case No. 664676",
    "documentName": "Defendant's Narrative-664676.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1noatIME0VFsuIOKeTEjGIxn1PBtCo1Dp/view?usp=drivesdk"
  },
  {
    "id": "filing-068",
    "caseKey": "664676",
    "folderLabel": "Case 664676",
    "docketLabel": "Case No. 664676",
    "documentName": "Case Report — Case No. 664676 (The City of Seattle vs. Shane Lozenich).pdf",
    "fileType": "application/pdf",
    "lastModified": "11/16/2026",
    "directUrl": "https://drive.google.com/file/d/1HTX6PNvLL7o0_1_wGRmark4mn6wXvZnU/view?usp=drivesdk"
  },
  {
    "id": "filing-069",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "States Response-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/11oLdzbh98DeoEMBeXl8SoWn883lbWC5k/view?usp=drivesdk"
  },
  {
    "id": "filing-070",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "2022 Order for Restoration-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1KfRykiHSdVZkbHKtKOSwm7_zBSBs_1oI/view?usp=drivesdk"
  },
  {
    "id": "filing-071",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Filed Memorandum-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1zIjR5FeW3IktRzjG8lY7tVmZ3mwMmb1h/view?usp=drivesdk"
  },
  {
    "id": "filing-072",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Case Analysis filed-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1K3T1u56FAhXoIlJKtrbeedWnZrvu0q0d/view?usp=drivesdk"
  },
  {
    "id": "filing-073",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Seattle-Bremerton Majorat Related Docs Filed-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1iLunYJ86MHGAwSQjvRP7a3Mp_M2egEki/view?usp=drivesdk"
  },
  {
    "id": "filing-074",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Filed Petition for Declaratory Judgment and to Quit Title-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1nCyA91uK09zci7ZWGBP_ElIVAunajvdh/view?usp=drivesdk"
  },
  {
    "id": "filing-075",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "2022 Competency Evaluation-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1IrFLNnEZeLZ113hU8WWhdsu8mvIs67RO/view?usp=drivesdk"
  },
  {
    "id": "filing-076",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Motion to Dismiss from Tian-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1vKka37bpfyK0j0nFTf2231mgtCWsH6ui/view?usp=drivesdk"
  },
  {
    "id": "filing-077",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "2023 Order for Competency Restoration-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1b8L7fK0tb9UpGN7wS55_A2Y7f3MecqqP/view?usp=drivesdk"
  },
  {
    "id": "filing-078",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Case Document List-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1YLyzkuxGt_S5CqlPWO9NlQs8i-dtp_Ku/view?usp=drivesdk"
  },
  {
    "id": "filing-079",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Case Events-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1JdlAmHJiCjFrCcN6PnC3nORYCLPrI2UW/view?usp=drivesdk"
  },
  {
    "id": "filing-080",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Motion Finding of Probable Cause-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1cuQ44byQsGZSMBYqTd0LOVIvwg6gJ9bw/view?usp=drivesdk"
  },
  {
    "id": "filing-081",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Notice of Arraignment Hearing-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1XPRkn4Kwx8nNqIKbUvYhEj5Mh6EOo0dj/view?usp=drivesdk"
  },
  {
    "id": "filing-082",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Filed Notice for Restrictive Covenant-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1CGC-6zGxJP_NqBvNVwfb73Zz3_y9acJl/view?usp=drivesdk"
  },
  {
    "id": "filing-083",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Filed Security Briefing-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1WMzLWfX2-XelSKN4-Y81KIe87o_gYQt8/view?usp=drivesdk"
  },
  {
    "id": "filing-084",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Filed Procedural and Institutional Audit Report-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1NBukejKIANXrgiu8uQWGe1TIbkSjEY0M/view?usp=drivesdk"
  },
  {
    "id": "filing-085",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Lineage Certification Filed-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1INwmvI49F9Xf3Rel-ZMWfgv5u2vmmMrn/view?usp=drivesdk"
  },
  {
    "id": "filing-086",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Filed Majorat Boundaries-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1bG1qcBQ8CSAPzw9AE253SswKwaCT8qoH/view?usp=drivesdk"
  },
  {
    "id": "filing-087",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Filed Legal Journal Entry-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1VdekRSE10zEZ5dfkLy5gSIJxt8rh6wW0/view?usp=drivesdk"
  },
  {
    "id": "filing-088",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Filed Procedural and Institutional Audit Report-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1KSeg5oXnogXaQ48ltGduuYASKqG8vZZn/view?usp=drivesdk"
  },
  {
    "id": "filing-089",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Case Info From WA Court System-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1yjW5SZ_yajV4E1Kwnt9CYTfYvIzqkE_q/view?usp=drivesdk"
  },
  {
    "id": "filing-090",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Case Data-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1r7laM8NMQ9FZdOZ-BLrmp6VQjHyeIxb0/view?usp=drivesdk"
  },
  {
    "id": "filing-091",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Filed Case Analysis-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1gphmi6DIM_Rcbt-h8nA5IOFvfXx7vSyJ/view?usp=drivesdk"
  },
  {
    "id": "filing-092",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "2022 DSHS Competency Report-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1Z7sLwbOO68BXIZ7oC-Hza1_RNLifLhVN/view?usp=drivesdk"
  },
  {
    "id": "filing-093",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Procedural & Institutional Analysis Report-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1Yoz9-t0Qd8BRYzeJ4em0TgLLCX-fi9OI/view?usp=drivesdk"
  },
  {
    "id": "filing-094",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Arrest Warrant-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1QkVEXkzishATISvmARzv5HiEmRG7fDqd/view?usp=drivesdk"
  },
  {
    "id": "filing-095",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Defendants Narrative-22-1-04242-3.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1Jos4YaFGiyKGzTs8sbb3tDrDWM0iaBHY/view?usp=drivesdk"
  },
  {
    "id": "filing-096",
    "caseKey": "22-1-04242-3",
    "folderLabel": "Case 22-1-04242-3",
    "docketLabel": "Case No. 22-1-04242-3 SEA",
    "documentName": "Case Report — Case No. 22-1-04242-3 SEA (The State of Washington vs. Shane Lozenich).pdf",
    "fileType": "application/pdf",
    "lastModified": "11/22/2026",
    "directUrl": "https://drive.google.com/file/d/1Ti3QCEJB2ZLObHnj70fnqedDX90dgJry/view?usp=drivesdk"
  },
  {
    "id": "filing-097",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Notice of Rent Increase-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1VUbE6GrRxb7jz8NKnjspT5ujGuUZnabR/view?usp=drivesdk"
  },
  {
    "id": "filing-098",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Lozenich Order-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1z3JhpaP2xrRKmYf_S8fs3C3ohClUqQ5I/view?usp=drivesdk"
  },
  {
    "id": "filing-099",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Findings of Fact and Conclusions of Law-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1X603CHFWTLOex9jGjdBZ5VyiOplC75_d/view?usp=drivesdk"
  },
  {
    "id": "filing-100",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Majorat Analysis Filed-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1dj9JjAGCI30bvPFcFbQUG9CS8SUmlIQg/view?usp=drivesdk"
  },
  {
    "id": "filing-101",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Filed Labor Dossier Overlapping Incarceration-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/10WwQKrlgXAc25RBMYVbG9QthK_2_Hjyj/view?usp=drivesdk"
  },
  {
    "id": "filing-102",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Seattle-Bremerton Majorat Docs filed-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1mPs-i9B6Q8Ow87wt7S2_i3dLW8uxLGGT/view?usp=drivesdk"
  },
  {
    "id": "filing-103",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "The Burning Bush and the Majorat Story Filed-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1U26I_cFgeEENutQ3Q-4mdQ3blUaF71yR/view?usp=drivesdk"
  },
  {
    "id": "filing-104",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Seattle-Bremerton Majorat Boundaries Filed-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/18SZrhM5P_ys4Nt7RAhT7egDpDWypQmGu/view?usp=drivesdk"
  },
  {
    "id": "filing-105",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Filed Declaration of Restrictive Covenant and Demand for Cessation of Unauthorized Activities-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1YSW05oGKp4B6J4vtUiYAkOslRUeJzcZ7/view?usp=drivesdk"
  },
  {
    "id": "filing-106",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Full Satisfaction of Judgment-25-2-17456-5 .pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1kzsUiLvEZNmiaJnjaOlLQS3-0TmFGPCR/view?usp=drivesdk"
  },
  {
    "id": "filing-107",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Case Data-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/106Mr76VVTQtpAiYhbkksTVnAxQpFw4eD/view?usp=drivesdk"
  },
  {
    "id": "filing-108",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Order Continuing Show Cause-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1WiWBUvIxBL0EaR27ZtqiRJyolPnsYQFt/view?usp=drivesdk"
  },
  {
    "id": "filing-109",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Amended Declaration of Mailing-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1H2QlHaxtaQbA4yiw4-sfYoMM09AgLp8D/view?usp=drivesdk"
  },
  {
    "id": "filing-110",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Motion to Stay Unlawful Detainer-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1PPiEySVejwnmdcHGwEiNF7DOEBqnQNXW/view?usp=drivesdk"
  },
  {
    "id": "filing-111",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Updated Ledger-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1mJwlEFyC-gXtv54sSAHj_YIx4DkrUJ8S/view?usp=drivesdk"
  },
  {
    "id": "filing-112",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Eviction Summons & Complaint For Unlawful Detainer-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1fiuOnPJ4cE8D8BZHaTms3el4036uYrta/view?usp=drivesdk"
  },
  {
    "id": "filing-113",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Fees and Cost Bill-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1DvzWU21poSc7LOukzV5ZdRzBeyQ6ne33/view?usp=drivesdk"
  },
  {
    "id": "filing-114",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Full Satisfaction of Judgement-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1kjPeQ5ugLX_o1pJqhEaYuRamok0U3QHy/view?usp=drivesdk"
  },
  {
    "id": "filing-115",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Rent Increase Letter-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1GBf7OOFzwkCudmRT2Yc6y_EKKp5EvZuL/view?usp=drivesdk"
  },
  {
    "id": "filing-116",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Original Scanned Docs-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1S3kHOWD9R_P3efZZ437k5rkCvBqKKslG/view?usp=drivesdk"
  },
  {
    "id": "filing-117",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Procedural & Institutional Analysis Report-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1sqJVkeocqCSIOOc3kqGCUuftaIaCYyxZ/view?usp=drivesdk"
  },
  {
    "id": "filing-118",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Defendant's Narrative-25-2-17456-5.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1G8QUfOgiC9WOP0vWQ9wvCqk5ImPPZ7SX/view?usp=drivesdk"
  },
  {
    "id": "filing-119",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Case Report — Case No. 25-2-17456-5 SEA (SCIDpda Bush Hotel _ Residential vs. Shane Lozenich).pdf",
    "fileType": "application/pdf",
    "lastModified": "11/26/2026",
    "directUrl": "https://drive.google.com/file/d/1YhOEEQ227m8qVK40HOP2eOkukixjqgkJ/view?usp=drivesdk"
  },
  {
    "id": "filing-120",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Notice of Appearance 6/23.pdf",
    "fileType": "application/pdf",
    "lastModified": "5/17/2026",
    "directUrl": "https://drive.google.com/file/d/1qJ9RZuzfalB-fN4tOXq_u0-J3U_khI3e/view?usp=drivesdk"
  },
  {
    "id": "filing-121",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Notice of Rent Increase 8/12.pdf",
    "fileType": "application/pdf",
    "lastModified": "5/17/2026",
    "directUrl": "https://drive.google.com/file/d/1m8kJsLNkR5a0J8NhPBPPhyGfzNi1-Ere/view?usp=drivesdk"
  },
  {
    "id": "filing-122",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Order for Assignment of Unlawful Detainer.pdf",
    "fileType": "application/pdf",
    "lastModified": "5/17/2026",
    "directUrl": "https://drive.google.com/file/d/1w1b2H59kO5FjpgStjz_--a6lzLDP66a8/view?usp=drivesdk"
  },
  {
    "id": "filing-123",
    "caseKey": "25-2-17456-5",
    "folderLabel": "Case: 25-2-17456-5",
    "docketLabel": "Case No. 25-2-17456-5 SEA",
    "documentName": "Scanned Original Docs.pdf",
    "fileType": "application/pdf",
    "lastModified": "5/17/2026",
    "directUrl": "https://drive.google.com/file/d/1JjVJcwjMp6ZcGylk0FL78Hc8fvs_eBB3/view?usp=drivesdk"
  },
  {
    "id": "filing-124",
    "caseKey": "2:26-cv-0026-TL",
    "folderLabel": "2:26-cv-00261-TL",
    "docketLabel": "Case No. 2:26-cv-00261-TL",
    "documentName": "Initial Complaint Filed-2:26-cv-00261-TL.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1WSmPTAGMxlNbmDD1F9G_DfUaaynyUzUz/view?usp=drivesdk"
  },
  {
    "id": "filing-125",
    "caseKey": "2:26-cv-0026-TL",
    "folderLabel": "2:26-cv-00261-TL",
    "docketLabel": "Case No. 2:26-cv-00261-TL",
    "documentName": "Lozenich vs The United States of America et al-2:26-cv-00261-TL.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1STSxU35sIlXB-Ypas0eK_87AKF_IcDEP/view?usp=drivesdk"
  },
  {
    "id": "filing-126",
    "caseKey": "2:26-cv-0026-TL",
    "folderLabel": "2:26-cv-00261-TL",
    "docketLabel": "Case No. 2:26-cv-00261-TL",
    "documentName": "Filed Report-2:26-cv-00261-TL .pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1sskyXTUgtak3OhctLzffMGPBWt83YDbd/view?usp=drivesdk"
  },
  {
    "id": "filing-127",
    "caseKey": "2:26-cv-0026-TL",
    "folderLabel": "2:26-cv-00261-TL",
    "docketLabel": "Case No. 2:26-cv-00261-TL",
    "documentName": "Judgement from Federal Courtspd-2:26-cv-00261-TL.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1sCLEj3kr-ctdkrNz0OUSXJwPWruTCEsl/view?usp=drivesdk"
  },
  {
    "id": "filing-128",
    "caseKey": "2:26-cv-0026-TL",
    "folderLabel": "2:26-cv-00261-TL",
    "docketLabel": "Case No. 2:26-cv-00261-TL",
    "documentName": "Judgement from US Courts-2:26-cv-00261-TL.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1aAhpWX33azkCkNgF-dTA6wROMoTINVOH/view?usp=drivesdk"
  },
  {
    "id": "filing-129",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Majorat Docs-26-2-01443-4.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1kn3pTIAkprzP8abK43Q0U1XRynCiLxqP/view?usp=drivesdk"
  },
  {
    "id": "filing-130",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Filed Settlement Agreement-26-2-01443-4..pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1zPgSKMumUNFPPzfb9Twmk900SUE4rbc8/view?usp=drivesdk"
  },
  {
    "id": "filing-131",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Gmail - Fwd_ CUI__PRIIG Complaint Acknowledgment, re_ NAVIG-26-2-01443-4..pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/12o3S373YZAOYiUcmcjd3zDwLQaHGyF7g/view?usp=drivesdk"
  },
  {
    "id": "filing-132",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Gmail - CUI__PRIIG NAVIG-26-2-01443-4.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1bnQKG4dDEUz5tkRB3EVnj18pRKzaQ7U4/view?usp=drivesdk"
  },
  {
    "id": "filing-133",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Filed Statements from Plaintiff-26-2-01443-4.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1SZih4KTAxUUvES9d9D6I-besfNjqhVSN/view?usp=drivesdk"
  },
  {
    "id": "filing-134",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Filed Urban Development Project Outline-26-2-01443-4.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1k5mKaEXD2G5NeqVaSOJWWkuEBI6AsBMC/view?usp=drivesdk"
  },
  {
    "id": "filing-135",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Filed NATO Contract Outline-26-2-01443-4.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1CzPYZQ2Lr-cOD5Haq-wNVWqVeyp_JCbN/view?usp=drivesdk"
  },
  {
    "id": "filing-136",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Filed Orca Whale Conservation Group Proposal Outline-26-2-01443-4..pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1f25Imht-A_XLMQnhqyseT0NrCt9t4O7a/view?usp=drivesdk"
  },
  {
    "id": "filing-137",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Filed Petition for Jurisdictional Determination, Declaratory Relief and Writ of Mandamus-26-2-01443-4..pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/13zsUQ0-vr-AcHqNidxO4RjVpnr779Ati/view?usp=drivesdk"
  },
  {
    "id": "filing-138",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "filed Stipulated Judgement and Decree of Quiet Title-26-2-01443-4.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1kq7B9dpDWwN67uVX0bUmRUHCwU4h1zoh/view?usp=drivesdk"
  },
  {
    "id": "filing-139",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Filed Memorendum in Support of Sovereign Declaration-26-2-01443-4.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1GjXW_D_Wu2JNU_iYyKdb2Tbhkl6Fa43s/view?usp=drivesdk"
  },
  {
    "id": "filing-140",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Docs Related to Majorat-26-2-01443-4.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1I11helQWtbpA0uqrjil5bQFcMJLwlDDl/view?usp=drivesdk"
  },
  {
    "id": "filing-141",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Confirmation of Mailing-26-2-01443-4.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/175hjD64Xlr6dTAPaSECKa5BzJg6fvjZ9/view?usp=drivesdk"
  },
  {
    "id": "filing-142",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Defendants Response-26-2-01443-4..pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1U5PhzNMEu7W3REFaC-s2GbgAeHurwhdb/view?usp=drivesdk"
  },
  {
    "id": "filing-143",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Area of Designation-26-2-01443-4.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1MAoaPWBFr1SX2XJdMC9mxCYfYyOPARec/view?usp=drivesdk"
  },
  {
    "id": "filing-144",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Filed Notice of Non-Consent-26-2-01443-4..pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1OBMHpJH9CCVh3-C9J4kknwQZHt4qT2ls/view?usp=drivesdk"
  },
  {
    "id": "filing-145",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Order Setting Civil Case-26-2-01443-4..pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1QEvtVm2FHsNtm5nA0r4TuCk86yvrh7dp/view?usp=drivesdk"
  },
  {
    "id": "filing-146",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Petition to Quiet Title-26-2-01443-4.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1reuuGS8ihatLGNyxs7n_xg-UcX_sdcWE/view?usp=drivesdk"
  },
  {
    "id": "filing-147",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Notice of Cease and Desist and Demand to Preserve Evidence-26-2-01443-4..pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1rqIfp2POeuA0rFARZ7bw0zQEccYF-UVk/view?usp=drivesdk"
  },
  {
    "id": "filing-148",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Report Jurisdiction Realignment and Lineage Parameters-26-2-01443-4..pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1cBVzM3z5kAOakI18N9EdeX2UKhs8gmRE/view?usp=drivesdk"
  },
  {
    "id": "filing-149",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Report Lineage and Genomic Provenance Certification-26-2-01443-4..pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1DzKysJ6V5IWkwyoc7lpndJOOHvDwxSgo/view?usp=drivesdk"
  },
  {
    "id": "filing-150",
    "caseKey": "26-2-01443-4",
    "folderLabel": "Case 26-2-01443-4",
    "docketLabel": "Case No. 26-2-01443-4 SEA",
    "documentName": "Memorandum of Legal Strategy-26-2-01443-4.pdf",
    "fileType": "application/pdf",
    "lastModified": "12/11/2026",
    "directUrl": "https://drive.google.com/file/d/1GWStfeJ6Y1J3twmnUo8y2ddmTI9suRo_/view?usp=drivesdk"
  }
];
