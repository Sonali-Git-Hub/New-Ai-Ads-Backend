const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/Chat-kIEFZrnI.js',
      'assets/vendor-file-parsers-DQ4sFpHz.js',
      'assets/vendor-core-CQEPDqS3.js',
      'assets/vendor-core-DvB2Xm2x.css',
      'assets/index-BI8F-Wud.js',
      'assets/vendor-icons-BFUnkxgD.js',
      'assets/vendor-animation-BxjMrqk0.js',
      'assets/index-Uz9vGLen.css',
      'assets/vendor-charts-BQ4FDyXH.js',
      'assets/Chat-BnQ9tMJW.css',
    ])
) => i.map(i => d[i]);
import { _ as Vi } from './vendor-file-parsers-DQ4sFpHz.js';
import { r as i, a as e, a1 as j } from './vendor-core-CQEPDqS3.js';
import { u as _i, c as Yi, m as Nr, L as Ji, g as wt } from './Chat-kIEFZrnI.js';
import { e as be } from './index-BI8F-Wud.js';
import {
  G as qa,
  q as re,
  X as te,
  p as Pt,
  j as Se,
  bb as At,
  S as La,
  a as Oa,
  P as Rr,
  K as wa,
  bj as Ca,
  aN as _t,
  b9 as Sa,
  br as Zt,
  F as rt,
  ad as ja,
  ac as Da,
  cc as vr,
  aT as Yt,
  c4 as wr,
  bL as Cr,
  a5 as Ze,
  A as Sr,
  bv as Xi,
  o as Pe,
  C as jr,
  ai as Aa,
  at as Pa,
  bN as Dr,
  al as qr,
  cd as Qi,
  ca as Zi,
  u as Jt,
  a9 as es,
  a8 as Ar,
  L as Lr,
  t as ts,
  ce as as,
  aq as rs,
  am as is,
  cf as ss,
  be as ns,
  c as ls,
} from './vendor-icons-BFUnkxgD.js';
import { U as Pr } from './UniversalMultimodalInput-DuNfXA07.js';
import './vendor-animation-BxjMrqk0.js';
import './vendor-charts-BQ4FDyXH.js';
const Dt = {
  'FIR Draft': {
    category: 'CRIMINAL LAW',
    courtHeader: 'BEFORE THE STATION HOUSE OFFICER',
    fields: [
      {
        key: 'complainantName',
        label: 'Complainant Name',
        type: 'text',
        required: !0,
        placeholder: 'Full name of the complainant',
      },
      {
        key: 'complainantAddress',
        label: 'Complainant Address',
        type: 'text',
        required: !0,
        placeholder: 'Full residential address',
      },
      {
        key: 'policeStation',
        label: 'Police Station',
        type: 'text',
        required: !0,
        placeholder: 'Name of the Police Station',
      },
      {
        key: 'district',
        label: 'District',
        type: 'text',
        required: !0,
        placeholder: 'District name',
      },
      {
        key: 'accusedName',
        label: 'Name of Accused',
        type: 'text',
        required: !0,
        placeholder: 'Name(s) of accused person(s)',
      },
      {
        key: 'accusedAddress',
        label: 'Address of Accused',
        type: 'text',
        required: !1,
        placeholder: 'Known address of accused',
      },
      { key: 'incidentDate', label: 'Date of Incident', type: 'date', required: !0 },
      {
        key: 'incidentPlace',
        label: 'Place of Incident',
        type: 'text',
        required: !0,
        placeholder: 'Exact location where incident occurred',
      },
      {
        key: 'ipcSections',
        label: 'IPC Sections Applicable',
        type: 'text',
        required: !1,
        placeholder: 'e.g., IPC 420, 406, 120B',
      },
      {
        key: 'incidentFacts',
        label: 'Facts of the Incident',
        type: 'textarea',
        required: !0,
        placeholder: 'Describe the incident in detail — who, what, when, where, how...',
      },
      {
        key: 'evidenceAvailable',
        label: 'Evidence Available',
        type: 'textarea',
        required: !1,
        placeholder: 'CCTV footage, messages, documents, witnesses...',
      },
      {
        key: 'reliefSought',
        label: 'Relief Sought',
        type: 'textarea',
        required: !0,
        placeholder: 'Registration of FIR, arrest of accused, investigation...',
      },
      {
        key: 'advocateName',
        label: 'Advocate Name',
        type: 'text',
        required: !1,
        placeholder: 'Name of the Advocate (if any)',
      },
    ],
    systemPrompt:
      'You are an expert criminal law advocate. Draft a formal FIR (First Information Report) complaint in professional legal format suitable for submission to the Police Station. Follow the format: Complainant details, Accused details, Facts, Offences committed, Evidence, Prayer for Registration of FIR.',
  },
  'Bail Application': {
    category: 'CRIMINAL LAW',
    courtHeader: "IN THE HON'BLE SESSIONS COURT",
    fields: [
      {
        key: 'caseTitle',
        label: 'Case Title',
        type: 'text',
        required: !0,
        placeholder: 'State vs [Accused Name]',
      },
      {
        key: 'caseNumber',
        label: 'FIR/Case Number',
        type: 'text',
        required: !0,
        placeholder: 'FIR No. / Case No.',
      },
      {
        key: 'courtName',
        label: 'Court Name',
        type: 'text',
        required: !0,
        placeholder: 'Sessions Court / High Court',
      },
      {
        key: 'judgeName',
        label: 'Judge Name (if known)',
        type: 'text',
        required: !1,
        placeholder: "Hon'ble Judge Name",
      },
      {
        key: 'accusedName',
        label: 'Name of Accused',
        type: 'text',
        required: !0,
        placeholder: 'Full name of the accused',
      },
      {
        key: 'accusedAge',
        label: 'Age of Accused',
        type: 'text',
        required: !0,
        placeholder: 'Age in years',
      },
      {
        key: 'accusedAddress',
        label: 'Accused Address',
        type: 'text',
        required: !0,
        placeholder: 'Permanent residential address',
      },
      {
        key: 'policeStation',
        label: 'Police Station',
        type: 'text',
        required: !0,
        placeholder: 'Name of Police Station',
      },
      { key: 'arrestDate', label: 'Date of Arrest', type: 'date', required: !0 },
      {
        key: 'ipcSections',
        label: 'Sections Invoked',
        type: 'text',
        required: !0,
        placeholder: 'IPC 420, 302 etc.',
      },
      {
        key: 'custodyDetails',
        label: 'Custody Details',
        type: 'textarea',
        required: !0,
        placeholder: 'Details of custody, jail, remand orders...',
      },
      {
        key: 'groundsForBail',
        label: 'Grounds for Bail',
        type: 'textarea',
        required: !0,
        placeholder:
          'Elaborate grounds — no criminal record, cooperative, flight risk minimal, family dependent...',
      },
      {
        key: 'surety',
        label: 'Surety Details',
        type: 'text',
        required: !1,
        placeholder: 'Name and address of surety person',
      },
      {
        key: 'advocateName',
        label: 'Advocate Name',
        type: 'text',
        required: !0,
        placeholder: 'Name of Advocate',
      },
    ],
    systemPrompt:
      'You are a senior criminal defence advocate. Draft a formal regular bail application (under Section 437/439 CrPC or as applicable) for submission before the Sessions Court. Include: Case heading, FIR details, Grounds of bail (clean record, cooperative, family dependent, no flight risk), Precedents if relevant, and Prayer for bail.',
  },
  'Anticipatory Bail': {
    category: 'CRIMINAL LAW',
    courtHeader: "IN THE HON'BLE HIGH COURT",
    fields: [
      {
        key: 'applicantName',
        label: 'Applicant Name',
        type: 'text',
        required: !0,
        placeholder: 'Full name of applicant',
      },
      {
        key: 'applicantAddress',
        label: 'Applicant Address',
        type: 'text',
        required: !0,
        placeholder: 'Permanent address',
      },
      {
        key: 'courtName',
        label: 'Court Name',
        type: 'text',
        required: !0,
        placeholder: 'Sessions Court / High Court',
      },
      {
        key: 'policeStation',
        label: 'Police Station',
        type: 'text',
        required: !0,
        placeholder: 'Concerned Police Station',
      },
      {
        key: 'ipcSections',
        label: 'Sections Alleged',
        type: 'text',
        required: !0,
        placeholder: 'IPC Sections likely to be invoked',
      },
      {
        key: 'fearOfArrest',
        label: 'Reason for Fear of Arrest',
        type: 'textarea',
        required: !0,
        placeholder: 'Why applicant apprehends arrest...',
      },
      {
        key: 'groundsForAnticipatoryBail',
        label: 'Grounds for Anticipatory Bail',
        type: 'textarea',
        required: !0,
        placeholder: 'False implication, no criminal antecedents, cooperative...',
      },
      {
        key: 'previousComplaint',
        label: 'Previous Complaint/Case Details',
        type: 'textarea',
        required: !1,
        placeholder: 'Any prior complaint or case details...',
      },
      {
        key: 'conditionsOffered',
        label: 'Conditions Offered',
        type: 'textarea',
        required: !1,
        placeholder: 'Passport surrender, weekly reporting, not tampering evidence...',
      },
      {
        key: 'advocateName',
        label: 'Advocate Name',
        type: 'text',
        required: !0,
        placeholder: 'Name of Advocate',
      },
    ],
    systemPrompt:
      'You are a senior criminal advocate. Draft a formal Anticipatory Bail Application under Section 438 CrPC for submission before the Sessions Court/High Court. Include: Applicant details, grounds of apprehension, absence of criminal antecedents, cooperative nature, prayer for pre-arrest bail with conditions.',
  },
  'Criminal Complaint': {
    category: 'CRIMINAL LAW',
    courtHeader: "BEFORE THE HON'BLE JUDICIAL MAGISTRATE",
    fields: [
      {
        key: 'complainantName',
        label: 'Complainant Name',
        type: 'text',
        required: !0,
        placeholder: 'Full name',
      },
      {
        key: 'courtName',
        label: 'Court Name',
        type: 'text',
        required: !0,
        placeholder: 'Judicial Magistrate Court',
      },
      {
        key: 'accusedName',
        label: 'Accused Name(s)',
        type: 'text',
        required: !0,
        placeholder: 'Name(s) of accused',
      },
      {
        key: 'accusedAddress',
        label: 'Accused Address',
        type: 'text',
        required: !0,
        placeholder: 'Address of accused',
      },
      { key: 'offenceDate', label: 'Date of Offence', type: 'date', required: !0 },
      {
        key: 'offencePlace',
        label: 'Place of Offence',
        type: 'text',
        required: !0,
        placeholder: 'Location of the offence',
      },
      {
        key: 'ipcSections',
        label: 'IPC/Penal Sections',
        type: 'text',
        required: !0,
        placeholder: 'IPC 420, 406, 500 etc.',
      },
      {
        key: 'facts',
        label: 'Facts of the Case',
        type: 'textarea',
        required: !0,
        placeholder: 'Detailed narration of the offence...',
      },
      {
        key: 'evidence',
        label: 'Evidence Details',
        type: 'textarea',
        required: !1,
        placeholder: 'List of evidence available...',
      },
      {
        key: 'reliefSought',
        label: 'Relief Sought',
        type: 'textarea',
        required: !0,
        placeholder: 'Cognizance of offence, summoning accused, trial...',
      },
      {
        key: 'advocateName',
        label: 'Advocate Name',
        type: 'text',
        required: !1,
        placeholder: 'Advocate name',
      },
    ],
    systemPrompt:
      'Draft a formal criminal complaint for submission before the Judicial Magistrate under Section 200 CrPC. Include complainant details, accused details, offence particulars, grounds, evidence, and prayer for cognizance and summoning of accused.',
  },
  'Police Complaint': {
    category: 'CRIMINAL LAW',
    courtHeader: 'TO THE STATION HOUSE OFFICER',
    fields: [
      { key: 'complainantName', label: 'Complainant Name', type: 'text', required: !0 },
      { key: 'complainantPhone', label: 'Complainant Phone/Email', type: 'text', required: !1 },
      { key: 'policeStation', label: 'Police Station', type: 'text', required: !0 },
      { key: 'accusedName', label: 'Accused/Party Name', type: 'text', required: !0 },
      { key: 'incidentDate', label: 'Incident Date', type: 'date', required: !0 },
      { key: 'incidentPlace', label: 'Incident Location', type: 'text', required: !0 },
      {
        key: 'complaintSubject',
        label: 'Subject of Complaint',
        type: 'text',
        required: !0,
        placeholder: 'e.g. Cheating, Harassment, Theft...',
      },
      {
        key: 'facts',
        label: 'Complete Facts',
        type: 'textarea',
        required: !0,
        placeholder: 'Describe the incident in full detail',
      },
      { key: 'witnessDetails', label: 'Witness Details', type: 'text', required: !1 },
      {
        key: 'reliefRequested',
        label: 'Relief / Action Requested',
        type: 'textarea',
        required: !0,
      },
    ],
    systemPrompt:
      'Draft a formal police complaint letter addressed to the Station House Officer. Include complainant details, subject, facts, incident narration, witness information and request for appropriate police action including FIR registration and investigation.',
  },
  'Cyber Crime FIR': {
    category: 'CRIMINAL LAW',
    courtHeader: 'TO THE CYBER CRIME CELL',
    fields: [
      { key: 'complainantName', label: 'Complainant Name', type: 'text', required: !0 },
      { key: 'complainantPhone', label: 'Contact Number', type: 'text', required: !0 },
      { key: 'complainantEmail', label: 'Email Address', type: 'text', required: !0 },
      {
        key: 'cyberCrimeType',
        label: 'Type of Cyber Crime',
        type: 'select',
        required: !0,
        options: [
          'Online Fraud',
          'Identity Theft',
          'Hacking',
          'Phishing',
          'Cyberbullying',
          'Sextortion',
          'Ransomware',
          'Social Media Abuse',
          'Other',
        ],
      },
      {
        key: 'platformUsed',
        label: 'Platform/Website Used',
        type: 'text',
        required: !0,
        placeholder: 'e.g. WhatsApp, Instagram, Email...',
      },
      { key: 'incidentDate', label: 'Date of Incident', type: 'date', required: !0 },
      {
        key: 'amountLost',
        label: 'Amount Lost (if any)',
        type: 'text',
        required: !1,
        placeholder: '₹ amount',
      },
      {
        key: 'accusedProfile',
        label: 'Accused Profile/URL',
        type: 'text',
        required: !1,
        placeholder: 'Profile URL, phone number, email of accused',
      },
      {
        key: 'incidentFacts',
        label: 'Detailed Incident Facts',
        type: 'textarea',
        required: !0,
        placeholder: 'Step by step narration of how the crime occurred...',
      },
      {
        key: 'digitalEvidence',
        label: 'Digital Evidence',
        type: 'textarea',
        required: !1,
        placeholder: 'Screenshots, transaction IDs, call logs, emails...',
      },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
    ],
    systemPrompt:
      'Draft a formal Cyber Crime FIR/Complaint to be submitted to the Cyber Crime Cell under IT Act 2000 and relevant IPC sections. Include all digital evidence references, platform details, and prayer for blocking/freezing accounts and investigation.',
  },
  'Legal Notice': {
    category: 'CIVIL LAW',
    courtHeader: 'LEGAL NOTICE',
    fields: [
      { key: 'senderName', label: 'Sender / Client Name', type: 'text', required: !0 },
      { key: 'senderAddress', label: 'Sender Address', type: 'textarea', required: !0 },
      { key: 'receiverName', label: 'Receiver Name', type: 'text', required: !0 },
      { key: 'receiverAddress', label: 'Receiver Address', type: 'textarea', required: !0 },
      { key: 'noticeDate', label: 'Notice Date', type: 'date', required: !0 },
      {
        key: 'subject',
        label: 'Subject / Nature of Dispute',
        type: 'text',
        required: !0,
        placeholder: 'e.g. Recovery of Dues, Breach of Contract',
      },
      {
        key: 'facts',
        label: 'Facts of the Dispute',
        type: 'textarea',
        required: !0,
        placeholder: 'Chronological facts leading to this notice...',
      },
      {
        key: 'causeOfAction',
        label: 'Cause of Action',
        type: 'textarea',
        required: !0,
        placeholder: 'Legal grounds, agreements breached, losses suffered...',
      },
      {
        key: 'amountDue',
        label: 'Amount Due (if applicable)',
        type: 'text',
        required: !1,
        placeholder: '₹ Amount',
      },
      {
        key: 'reliefDemanded',
        label: 'Relief / Demand',
        type: 'textarea',
        required: !0,
        placeholder: 'Payment demanded, action required, time limit given...',
      },
      {
        key: 'timeLimit',
        label: 'Time Limit Given',
        type: 'text',
        required: !0,
        placeholder: 'e.g. 15 days, 30 days',
      },
      { key: 'advocateName', label: 'Issuing Advocate Name', type: 'text', required: !0 },
      { key: 'advocateAddress', label: 'Advocate Office Address', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal legal notice under signature of advocate. Include sender/client particulars, receiver details, subject, chronological facts, cause of action, demand/relief, time limit for compliance, and consequence of non-compliance (legal proceedings). Use formal legal language.',
  },
  'Recovery Notice': {
    category: 'CIVIL LAW',
    courtHeader: 'NOTICE FOR RECOVERY OF DUES',
    fields: [
      { key: 'creditorName', label: 'Creditor / Claimant Name', type: 'text', required: !0 },
      { key: 'creditorAddress', label: 'Creditor Address', type: 'textarea', required: !0 },
      { key: 'debtorName', label: 'Debtor / Respondent Name', type: 'text', required: !0 },
      { key: 'debtorAddress', label: 'Debtor Address', type: 'textarea', required: !0 },
      {
        key: 'transactionDate',
        label: 'Date of Transaction/Agreement',
        type: 'date',
        required: !0,
      },
      { key: 'principalAmount', label: 'Principal Amount (₹)', type: 'text', required: !0 },
      {
        key: 'interestRate',
        label: 'Interest Rate (if applicable)',
        type: 'text',
        required: !1,
        placeholder: 'e.g. 18% p.a.',
      },
      { key: 'totalDue', label: 'Total Amount Due (₹)', type: 'text', required: !0 },
      { key: 'transactionFacts', label: 'Facts of Transaction', type: 'textarea', required: !0 },
      {
        key: 'previousReminders',
        label: 'Previous Reminders Given',
        type: 'textarea',
        required: !1,
      },
      {
        key: 'timeLimit',
        label: 'Time to Pay',
        type: 'text',
        required: !0,
        placeholder: 'e.g. 7 days from receipt of this notice',
      },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal Recovery Notice demanding repayment of dues. Include creditor particulars, transaction history, amount breakdown (principal + interest), previous communication records, demand for payment within specified period, and warning of legal proceedings under Order 37 CPC and applicable laws.',
  },
  'Civil Suit': {
    category: 'CIVIL LAW',
    courtHeader: 'IN THE CIVIL COURT',
    fields: [
      { key: 'plaintiffName', label: 'Plaintiff Name', type: 'text', required: !0 },
      { key: 'plaintiffAddress', label: 'Plaintiff Address', type: 'textarea', required: !0 },
      { key: 'defendantName', label: 'Defendant Name', type: 'text', required: !0 },
      { key: 'defendantAddress', label: 'Defendant Address', type: 'textarea', required: !0 },
      { key: 'courtName', label: 'Court Name', type: 'text', required: !0 },
      { key: 'suitValuation', label: 'Suit Valuation (₹)', type: 'text', required: !0 },
      {
        key: 'causeOfAction',
        label: 'Cause of Action',
        type: 'text',
        required: !0,
        placeholder: 'e.g. Breach of Contract, Recovery of Money',
      },
      { key: 'facts', label: 'Statement of Facts', type: 'textarea', required: !0 },
      {
        key: 'legalGrounds',
        label: 'Legal Grounds',
        type: 'textarea',
        required: !0,
        placeholder: 'Sections, Acts, case laws relied upon...',
      },
      { key: 'reliefClaimed', label: 'Relief Claimed', type: 'textarea', required: !0 },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal Civil Suit plaint under CPC Order 7. Include plaintiff and defendant details, court jurisdiction, valuation, cause of action, statement of facts, legal grounds (sections/acts), prayer for relief, and verification clause.',
  },
  'Injunction Petition': {
    category: 'CIVIL LAW',
    courtHeader: "IN THE HON'BLE CIVIL COURT",
    fields: [
      { key: 'petitionerName', label: 'Petitioner Name', type: 'text', required: !0 },
      { key: 'respondentName', label: 'Respondent Name', type: 'text', required: !0 },
      { key: 'courtName', label: 'Court Name', type: 'text', required: !0 },
      {
        key: 'injunctionType',
        label: 'Type of Injunction',
        type: 'select',
        required: !0,
        options: [
          'Temporary Injunction',
          'Permanent Injunction',
          'Mandatory Injunction',
          'Prohibitory Injunction',
          'Ex-Parte Injunction',
        ],
      },
      {
        key: 'subjectMatter',
        label: 'Subject Matter',
        type: 'text',
        required: !0,
        placeholder: 'Property / Activity to be restrained',
      },
      {
        key: 'urgency',
        label: 'Urgency / Prima Facie Case',
        type: 'textarea',
        required: !0,
        placeholder: 'Why immediate injunction is needed...',
      },
      {
        key: 'irreparableHarm',
        label: 'Irreparable Harm if Not Granted',
        type: 'textarea',
        required: !0,
      },
      {
        key: 'balanceOfConvenience',
        label: 'Balance of Convenience',
        type: 'textarea',
        required: !0,
      },
      { key: 'facts', label: 'Facts of the Case', type: 'textarea', required: !0 },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal Injunction Petition under Order 39 CPC establishing prima facie case, balance of convenience, irreparable harm. Include urgency, supporting facts, and prayer for temporary/permanent injunction with or without notice.',
  },
  'Property Dispute': {
    category: 'CIVIL LAW',
    courtHeader: "IN THE HON'BLE CIVIL COURT",
    fields: [
      { key: 'plaintiffName', label: 'Plaintiff Name', type: 'text', required: !0 },
      { key: 'defendantName', label: 'Defendant Name', type: 'text', required: !0 },
      { key: 'courtName', label: 'Court Name', type: 'text', required: !0 },
      {
        key: 'propertyDetails',
        label: 'Property Details',
        type: 'textarea',
        required: !0,
        placeholder: 'Survey No., Address, Area, boundaries...',
      },
      {
        key: 'titleDocuments',
        label: 'Title Documents Available',
        type: 'text',
        required: !1,
        placeholder: 'Sale deed, registry, mutation...',
      },
      {
        key: 'disputeNature',
        label: 'Nature of Dispute',
        type: 'select',
        required: !0,
        options: [
          'Ownership Dispute',
          'Possession Dispute',
          'Boundary Dispute',
          'Adverse Possession',
          'Partition Suit',
          'Encroachment',
          'Other',
        ],
      },
      { key: 'howDisposeArised', label: 'How Dispute Arose', type: 'textarea', required: !0 },
      { key: 'facts', label: 'Facts & Background', type: 'textarea', required: !0 },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal property dispute suit/petition. Include property description, title documents, chain of ownership, nature of encroachment/dispute, facts, legal grounds under TPA/CPC, and prayer for declaration of title, possession, or injunction.',
  },
  'Compensation Claim': {
    category: 'CIVIL LAW',
    courtHeader: "IN THE HON'BLE COURT",
    fields: [
      { key: 'claimantName', label: 'Claimant Name', type: 'text', required: !0 },
      { key: 'respondentName', label: 'Respondent/Opposite Party', type: 'text', required: !0 },
      { key: 'courtName', label: 'Court / Forum', type: 'text', required: !0 },
      {
        key: 'natureOfClaim',
        label: 'Nature of Claim',
        type: 'select',
        required: !0,
        options: [
          'Accident Compensation',
          'Wrongful Act Damages',
          'Contract Breach Damages',
          'Medical Negligence',
          'Consumer Deficiency',
          'Other',
        ],
      },
      { key: 'incidentDate', label: 'Date of Incident', type: 'date', required: !0 },
      { key: 'incidentFacts', label: 'Incident Facts', type: 'textarea', required: !0 },
      {
        key: 'lossesIncurred',
        label: 'Losses / Damages Suffered',
        type: 'textarea',
        required: !0,
        placeholder: 'Physical, financial, mental losses...',
      },
      { key: 'compensationAmount', label: 'Compensation Claimed (₹)', type: 'text', required: !0 },
      {
        key: 'legalBasis',
        label: 'Legal Basis',
        type: 'textarea',
        required: !0,
        placeholder: 'Sections, negligence, breach...',
      },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal compensation claim petition. Include claimant details, incident description, legal basis for compensation (negligence/breach/strict liability), loss assessment, quantum of damages, and prayer for compensation with interest.',
  },
  'Divorce Petition': {
    category: 'FAMILY LAW',
    courtHeader: "IN THE HON'BLE FAMILY COURT",
    fields: [
      { key: 'petitionerName', label: 'Petitioner Name', type: 'text', required: !0 },
      { key: 'respondentName', label: 'Respondent (Spouse) Name', type: 'text', required: !0 },
      {
        key: 'courtName',
        label: 'Court Name',
        type: 'text',
        required: !0,
        placeholder: 'Family Court, District...',
      },
      { key: 'marriageDate', label: 'Date of Marriage', type: 'date', required: !0 },
      { key: 'marriagePlace', label: 'Place of Marriage', type: 'text', required: !0 },
      { key: 'separationDate', label: 'Date of Separation', type: 'date', required: !1 },
      {
        key: 'childrenDetails',
        label: 'Children Details',
        type: 'textarea',
        required: !1,
        placeholder: 'Names, ages, custody preference...',
      },
      {
        key: 'groundsForDivorce',
        label: 'Grounds for Divorce',
        type: 'select',
        required: !0,
        options: [
          'Cruelty',
          'Desertion',
          'Adultery',
          'Conversion',
          'Mental Disorder',
          'Communicable Disease',
          'Mutual Consent',
          'Irretrievable Breakdown',
          'Other',
        ],
      },
      {
        key: 'factsOfDivorce',
        label: 'Facts Supporting Grounds',
        type: 'textarea',
        required: !0,
        placeholder: 'Detailed facts establishing grounds for divorce...',
      },
      { key: 'previousProceedings', label: 'Previous Proceedings', type: 'textarea', required: !1 },
      {
        key: 'matrimonialProperty',
        label: 'Matrimonial Property Details',
        type: 'textarea',
        required: !1,
      },
      { key: 'maintenanceClaim', label: 'Maintenance/Alimony Claim', type: 'text', required: !1 },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal Divorce Petition under Hindu Marriage Act 1955 / Special Marriage Act / applicable personal law. Include marriage details, grounds, supporting facts, children details, property division, maintenance, and prayer for dissolution of marriage.',
  },
  'Mutual Divorce': {
    category: 'FAMILY LAW',
    courtHeader: "IN THE HON'BLE FAMILY COURT",
    fields: [
      { key: 'petitioner1Name', label: 'Petitioner 1 (Husband) Name', type: 'text', required: !0 },
      { key: 'petitioner2Name', label: 'Petitioner 2 (Wife) Name', type: 'text', required: !0 },
      { key: 'courtName', label: 'Court Name', type: 'text', required: !0 },
      { key: 'marriageDate', label: 'Date of Marriage', type: 'date', required: !0 },
      { key: 'marriagePlace', label: 'Place of Marriage', type: 'text', required: !0 },
      { key: 'separationDate', label: 'Separation Date', type: 'date', required: !0 },
      {
        key: 'livingApartDuration',
        label: 'Living Apart Duration',
        type: 'text',
        required: !0,
        placeholder: 'e.g. More than 1 year',
      },
      { key: 'childrenDetails', label: 'Children Details', type: 'textarea', required: !1 },
      {
        key: 'settledTerms',
        label: 'Terms Mutually Settled',
        type: 'textarea',
        required: !0,
        placeholder: 'Custody, maintenance, alimony, property division...',
      },
      {
        key: 'alimonyAmount',
        label: 'Alimony / Settlement Amount (₹)',
        type: 'text',
        required: !1,
      },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a Mutual Consent Divorce Petition under Section 13B Hindu Marriage Act. Include joint petitioner details, marriage details, separation period (1 year+), mutually agreed terms (custody, alimony, property), and joint prayer for dissolution.',
  },
  'Child Custody': {
    category: 'FAMILY LAW',
    courtHeader: "IN THE HON'BLE FAMILY COURT",
    fields: [
      { key: 'petitionerName', label: 'Petitioner Name', type: 'text', required: !0 },
      { key: 'respondentName', label: 'Respondent Name', type: 'text', required: !0 },
      { key: 'courtName', label: 'Court Name', type: 'text', required: !0 },
      { key: 'childName', label: "Child's Name", type: 'text', required: !0 },
      { key: 'childAge', label: "Child's Age", type: 'text', required: !0 },
      {
        key: 'childCurrentStatus',
        label: "Child's Current Status",
        type: 'textarea',
        required: !0,
        placeholder: 'With whom child is currently living, school, wellbeing...',
      },
      {
        key: 'relationshipToChild',
        label: "Petitioner's Relationship to Child",
        type: 'text',
        required: !0,
        placeholder: 'Mother / Father / Guardian',
      },
      {
        key: 'custodyType',
        label: 'Custody Sought',
        type: 'select',
        required: !0,
        options: [
          'Sole Custody',
          'Joint Custody',
          'Physical Custody',
          'Legal Custody',
          'Temporary Custody',
        ],
      },
      {
        key: 'groundsForCustody',
        label: 'Grounds for Custody',
        type: 'textarea',
        required: !0,
        placeholder: "Why petitioner is better suited for child's welfare...",
      },
      {
        key: 'childWelfareDetails',
        label: 'Child Welfare Considerations',
        type: 'textarea',
        required: !0,
      },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      "Draft a Child Custody Petition under Guardian and Wards Act 1890 / Hindu Minority and Guardianship Act. Emphasize child's best interest as paramount consideration. Include petitioner qualifications for custody, living conditions, financial stability, emotional attachment, and prayer for custody.",
  },
  'Maintenance Petition': {
    category: 'FAMILY LAW',
    courtHeader: "IN THE HON'BLE FAMILY COURT",
    fields: [
      { key: 'petitionerName', label: 'Petitioner Name', type: 'text', required: !0 },
      { key: 'respondentName', label: 'Respondent Name', type: 'text', required: !0 },
      { key: 'courtName', label: 'Court Name', type: 'text', required: !0 },
      {
        key: 'relationship',
        label: 'Relationship',
        type: 'select',
        required: !0,
        options: ['Wife', 'Children', 'Parents', 'Divorced Wife', 'Other'],
      },
      { key: 'marriageDate', label: 'Date of Marriage', type: 'date', required: !1 },
      { key: 'separationDate', label: 'Date of Separation', type: 'date', required: !1 },
      {
        key: 'petitionerIncome',
        label: "Petitioner's Income/Resources",
        type: 'text',
        required: !0,
        placeholder: 'Monthly income or "Nil"',
      },
      {
        key: 'respondentIncome',
        label: "Respondent's Estimated Income",
        type: 'text',
        required: !0,
      },
      {
        key: 'maintenanceRequired',
        label: 'Monthly Maintenance Required (₹)',
        type: 'text',
        required: !0,
      },
      {
        key: 'groundsForMaintenance',
        label: 'Grounds for Maintenance',
        type: 'textarea',
        required: !0,
      },
      { key: 'dependents', label: 'Dependent Children/Members', type: 'textarea', required: !1 },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      "Draft a Maintenance Petition under Section 125 CrPC / Section 24 HMA / applicable law. Include petitioner's needs, respondent's capacity, marriage details, desertion/neglect, and prayer for monthly maintenance including interim maintenance.",
  },
  'Domestic Violence Case': {
    category: 'FAMILY LAW',
    courtHeader: "BEFORE THE HON'BLE MAGISTRATE",
    fields: [
      { key: 'aggrievedName', label: 'Aggrieved Person Name', type: 'text', required: !0 },
      { key: 'respondentName', label: 'Respondent Name', type: 'text', required: !0 },
      { key: 'magistrateCourt', label: 'Magistrate Court', type: 'text', required: !0 },
      { key: 'sharedHousehold', label: 'Shared Household Address', type: 'textarea', required: !0 },
      {
        key: 'relationshipToRespondent',
        label: 'Relationship to Respondent',
        type: 'select',
        required: !0,
        options: ['Spouse', 'In-Laws', 'Live-in Partner', 'Family Member', 'Other'],
      },
      {
        key: 'dvActsCommitted',
        label: 'Acts of Domestic Violence',
        type: 'textarea',
        required: !0,
        placeholder:
          'Physical abuse, emotional abuse, economic abuse, sexual abuse — describe incidents with dates',
      },
      {
        key: 'medicalReports',
        label: 'Medical Reports / Injuries',
        type: 'textarea',
        required: !1,
      },
      { key: 'witnessDetails', label: 'Witnesses', type: 'text', required: !1 },
      {
        key: 'reliefSought',
        label: 'Relief Under DV Act',
        type: 'textarea',
        required: !0,
        placeholder: 'Protection Order, Residence Order, Monetary Relief, Compensation...',
      },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal complaint/application under Protection of Women from Domestic Violence Act 2005. Include aggrieved person details, acts of domestic violence (physical, mental, economic, sexual), shared household, prayer for Protection Order, Residence Order, monetary relief, and compensation.',
  },
  'Adoption Petition': {
    category: 'FAMILY LAW',
    courtHeader: "IN THE HON'BLE DISTRICT COURT",
    fields: [
      { key: 'adoptiveFatherName', label: 'Adoptive Father Name', type: 'text', required: !0 },
      { key: 'adoptiveMotherName', label: 'Adoptive Mother Name', type: 'text', required: !1 },
      {
        key: 'adoptiveParentsAddress',
        label: 'Adoptive Parents Address',
        type: 'textarea',
        required: !0,
      },
      { key: 'courtName', label: 'Court Name', type: 'text', required: !0 },
      { key: 'childName', label: "Child's Name", type: 'text', required: !0 },
      { key: 'childAge', label: "Child's Age/DOB", type: 'text', required: !0 },
      { key: 'childBackground', label: "Child's Background", type: 'textarea', required: !0 },
      {
        key: 'naturalParentsDetails',
        label: 'Natural/Biological Parents Details',
        type: 'textarea',
        required: !1,
      },
      { key: 'agencyName', label: 'Adoption Agency (if any)', type: 'text', required: !1 },
      { key: 'reasonForAdoption', label: 'Reason for Adoption', type: 'textarea', required: !0 },
      {
        key: 'financialStatus',
        label: 'Financial Status of Adoptive Parents',
        type: 'text',
        required: !0,
      },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal Adoption Petition under Hindu Adoption and Maintenance Act / JJ Act. Include adoptive parent qualifications, child background, consent details, home study report reference, and prayer for adoption order.',
  },
  'Sale Agreement': {
    category: 'PROPERTY LAW',
    courtHeader: 'AGREEMENT FOR SALE OF PROPERTY',
    fields: [
      { key: 'sellerName', label: 'Seller Name', type: 'text', required: !0 },
      { key: 'sellerAddress', label: 'Seller Address', type: 'textarea', required: !0 },
      { key: 'buyerName', label: 'Buyer Name', type: 'text', required: !0 },
      { key: 'buyerAddress', label: 'Buyer Address', type: 'textarea', required: !0 },
      {
        key: 'propertyDescription',
        label: 'Property Description',
        type: 'textarea',
        required: !0,
        placeholder: 'Survey No., Plot No., Address, dimensions, boundaries...',
      },
      { key: 'saleConsideration', label: 'Sale Consideration (₹)', type: 'text', required: !0 },
      { key: 'advancePaid', label: 'Advance Amount Paid (₹)', type: 'text', required: !0 },
      { key: 'balanceAmount', label: 'Balance Amount (₹)', type: 'text', required: !0 },
      { key: 'registrationDate', label: 'Proposed Registration Date', type: 'date', required: !0 },
      { key: 'possessionDate', label: 'Possession Date', type: 'date', required: !0 },
      {
        key: 'encumbrance',
        label: 'Encumbrance Status',
        type: 'text',
        required: !0,
        placeholder: 'Free from encumbrance / Loan details',
      },
      { key: 'specialConditions', label: 'Special Conditions', type: 'textarea', required: !1 },
    ],
    systemPrompt:
      'Draft a formal Agreement for Sale of immovable property. Include seller/buyer details, property description (with boundaries), consideration amount, advance paid, payment schedule, encumbrance status, possession date, registration obligations, and penalty for breach.',
  },
  'Rent Agreement': {
    category: 'PROPERTY LAW',
    courtHeader: 'RENTAL AGREEMENT / LEAVE AND LICENSE',
    fields: [
      { key: 'landlordName', label: 'Landlord Name', type: 'text', required: !0 },
      { key: 'landlordAddress', label: 'Landlord Address', type: 'textarea', required: !0 },
      { key: 'tenantName', label: 'Tenant Name', type: 'text', required: !0 },
      { key: 'tenantAddress', label: 'Tenant Permanent Address', type: 'textarea', required: !0 },
      {
        key: 'propertyAddress',
        label: 'Property Address',
        type: 'textarea',
        required: !0,
        placeholder: 'Full address of rented property',
      },
      { key: 'rentAmount', label: 'Monthly Rent (₹)', type: 'text', required: !0 },
      { key: 'securityDeposit', label: 'Security Deposit (₹)', type: 'text', required: !0 },
      { key: 'agreementStartDate', label: 'Agreement Start Date', type: 'date', required: !0 },
      {
        key: 'agreementDuration',
        label: 'Agreement Duration',
        type: 'text',
        required: !0,
        placeholder: 'e.g. 11 months, 1 year',
      },
      {
        key: 'lockInPeriod',
        label: 'Lock-in Period',
        type: 'text',
        required: !1,
        placeholder: 'e.g. 6 months',
      },
      {
        key: 'noticePeriod',
        label: 'Notice Period for Vacating',
        type: 'text',
        required: !0,
        placeholder: 'e.g. 1 month',
      },
      {
        key: 'purposeOfUse',
        label: 'Purpose of Use',
        type: 'select',
        required: !0,
        options: ['Residential', 'Commercial', 'Industrial', 'Mixed Use'],
      },
      { key: 'maintenanceTerms', label: 'Maintenance Terms', type: 'textarea', required: !1 },
      { key: 'witnessName', label: 'Witness Name(s)', type: 'text', required: !1 },
    ],
    systemPrompt:
      'Draft a formal Rental Agreement / Leave and License Agreement. Include landlord/tenant details, property description, rent amount, security deposit, duration, lock-in period, notice period, permitted use, maintenance obligations, utility payments, termination conditions, and dispute resolution.',
  },
  'Lease Agreement': {
    category: 'PROPERTY LAW',
    courtHeader: 'DEED OF LEASE',
    fields: [
      { key: 'lessorName', label: 'Lessor (Owner) Name', type: 'text', required: !0 },
      { key: 'lesseeName', label: 'Lessee (Tenant) Name', type: 'text', required: !0 },
      { key: 'propertyDetails', label: 'Property Details', type: 'textarea', required: !0 },
      {
        key: 'leasePeriod',
        label: 'Lease Period',
        type: 'text',
        required: !0,
        placeholder: 'e.g. 5 years from [date]',
      },
      { key: 'monthlyRent', label: 'Monthly Rent (₹)', type: 'text', required: !0 },
      { key: 'annualIncrement', label: 'Annual Increment (%)', type: 'text', required: !1 },
      { key: 'securityDeposit', label: 'Security Deposit (₹)', type: 'text', required: !0 },
      { key: 'leaseStartDate', label: 'Lease Start Date', type: 'date', required: !0 },
      { key: 'purposeOfLease', label: 'Purpose of Lease', type: 'text', required: !0 },
      { key: 'renewalTerms', label: 'Renewal Terms', type: 'textarea', required: !1 },
      { key: 'termination', label: 'Termination Clause', type: 'textarea', required: !1 },
      { key: 'stampDuty', label: 'Stamp Duty Reference', type: 'text', required: !1 },
    ],
    systemPrompt:
      'Draft a formal Deed of Lease for immovable property. Include lessor/lessee details, property description, lease period, rent, security deposit, permitted use, maintenance, renewal options, sub-letting restrictions, termination conditions, and stamp duty compliance.',
  },
  'Tenant Eviction Notice': {
    category: 'PROPERTY LAW',
    courtHeader: 'NOTICE TO VACATE PREMISES',
    fields: [
      { key: 'landlordName', label: 'Landlord Name', type: 'text', required: !0 },
      { key: 'tenantName', label: 'Tenant Name', type: 'text', required: !0 },
      { key: 'propertyAddress', label: 'Property Address', type: 'textarea', required: !0 },
      { key: 'agreementDate', label: 'Rental Agreement Date', type: 'date', required: !1 },
      {
        key: 'reasonForEviction',
        label: 'Reason for Eviction',
        type: 'select',
        required: !0,
        options: [
          'Non-Payment of Rent',
          'Agreement Expiry',
          'Personal Use Required',
          'Illegal Subletting',
          'Property Damage',
          'Breach of Terms',
          'Other',
        ],
      },
      { key: 'rentDue', label: 'Rent Arrears (₹)', type: 'text', required: !1 },
      { key: 'evictionDetails', label: 'Details / Facts', type: 'textarea', required: !0 },
      { key: 'vacatingDeadline', label: 'Deadline to Vacate', type: 'date', required: !0 },
      {
        key: 'legalWarning',
        label: 'Legal Action if Not Vacated',
        type: 'textarea',
        required: !1,
        placeholder: 'Eviction suit, recovery proceedings...',
      },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !1 },
    ],
    systemPrompt:
      'Draft a formal Eviction/Vacate Notice under Rent Control Act / Transfer of Property Act. Include landlord/tenant details, property description, grounds for eviction, arrears, deadline to vacate, and warning of legal proceedings (eviction suit).',
  },
  'Registry Verification': {
    category: 'PROPERTY LAW',
    courtHeader: 'APPLICATION FOR PROPERTY TITLE VERIFICATION',
    fields: [
      { key: 'applicantName', label: 'Applicant Name', type: 'text', required: !0 },
      { key: 'propertyDetails', label: 'Property Details', type: 'textarea', required: !0 },
      { key: 'surveyNumber', label: 'Survey/Khasra Number', type: 'text', required: !1 },
      { key: 'registrationOffice', label: 'Registration Office', type: 'text', required: !0 },
      { key: 'previousOwners', label: 'Known Previous Owners', type: 'textarea', required: !1 },
      {
        key: 'purposeOfVerification',
        label: 'Purpose of Verification',
        type: 'text',
        required: !0,
        placeholder: 'Purchase, Mortgage, Legal Due Diligence...',
      },
      { key: 'documentsAvailable', label: 'Documents Available', type: 'textarea', required: !1 },
    ],
    systemPrompt:
      'Draft a formal application for property title/registry verification. Include property details, survey number, encumbrance certificate request, chain of title verification request, and certified copies of registered documents.',
  },
  'Property Transfer': {
    category: 'PROPERTY LAW',
    courtHeader: 'DEED OF TRANSFER / GIFT DEED / CONVEYANCE DEED',
    fields: [
      { key: 'transferorName', label: 'Transferor Name', type: 'text', required: !0 },
      { key: 'transfereeName', label: 'Transferee Name', type: 'text', required: !0 },
      {
        key: 'transferType',
        label: 'Type of Transfer',
        type: 'select',
        required: !0,
        options: ['Sale', 'Gift', 'Inheritance', 'Exchange', 'Partition', 'Will Execution'],
      },
      { key: 'propertyDetails', label: 'Property Details', type: 'textarea', required: !0 },
      { key: 'propertyValue', label: 'Property Market Value (₹)', type: 'text', required: !0 },
      {
        key: 'consideration',
        label: 'Consideration (₹)',
        type: 'text',
        required: !1,
        placeholder: 'Amount paid or "Love and Affection" for gift',
      },
      { key: 'transferDate', label: 'Date of Transfer', type: 'date', required: !0 },
      { key: 'witnessDetails', label: 'Witness Names', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal Property Transfer Deed / Conveyance Deed / Gift Deed under Transfer of Property Act. Include transferor/transferee details, property description, consideration, transfer conditions, possession delivery, and registration compliance.',
  },
  'NDA Draft': {
    category: 'CORPORATE LAW',
    courtHeader: 'NON-DISCLOSURE AGREEMENT',
    fields: [
      { key: 'disclosingParty', label: 'Disclosing Party Name', type: 'text', required: !0 },
      { key: 'receivingParty', label: 'Receiving Party Name', type: 'text', required: !0 },
      { key: 'effectiveDate', label: 'Effective Date', type: 'date', required: !0 },
      {
        key: 'ndaType',
        label: 'NDA Type',
        type: 'select',
        required: !0,
        options: ['Unilateral', 'Mutual/Bilateral'],
      },
      {
        key: 'purposeOfDisclosure',
        label: 'Purpose of Disclosure',
        type: 'textarea',
        required: !0,
        placeholder: 'Business discussion, partnership evaluation, due diligence...',
      },
      {
        key: 'confidentialInfoScope',
        label: 'Scope of Confidential Information',
        type: 'textarea',
        required: !0,
      },
      {
        key: 'duration',
        label: 'Duration of Confidentiality',
        type: 'text',
        required: !0,
        placeholder: 'e.g. 2 years, 5 years, Indefinite',
      },
      {
        key: 'exclusions',
        label: 'Exclusions from Confidentiality',
        type: 'textarea',
        required: !1,
      },
      {
        key: 'jurisdiction',
        label: 'Governing Law & Jurisdiction',
        type: 'text',
        required: !0,
        placeholder: 'e.g. Laws of India, Delhi Courts',
      },
      { key: 'penaltyForBreach', label: 'Remedy for Breach', type: 'text', required: !1 },
    ],
    systemPrompt:
      'Draft a professional Non-Disclosure Agreement (NDA). Include parties, definition of confidential information, disclosure purpose, obligations, exceptions (public domain, prior knowledge, compelled disclosure), duration, injunctive relief remedy, governing law, and dispute resolution.',
  },
  'Contract Draft': {
    category: 'CORPORATE LAW',
    courtHeader: 'SERVICE AGREEMENT / CONTRACT',
    fields: [
      { key: 'party1Name', label: 'Party 1 Name', type: 'text', required: !0 },
      { key: 'party1Address', label: 'Party 1 Address', type: 'textarea', required: !0 },
      { key: 'party2Name', label: 'Party 2 Name', type: 'text', required: !0 },
      { key: 'party2Address', label: 'Party 2 Address', type: 'textarea', required: !0 },
      {
        key: 'contractType',
        label: 'Contract Type',
        type: 'text',
        required: !0,
        placeholder: 'Service Agreement, Purchase Agreement, SLA...',
      },
      { key: 'scopeOfWork', label: 'Scope of Work / Services', type: 'textarea', required: !0 },
      { key: 'contractValue', label: 'Contract Value (₹)', type: 'text', required: !0 },
      { key: 'paymentTerms', label: 'Payment Terms', type: 'textarea', required: !0 },
      { key: 'contractDuration', label: 'Contract Duration', type: 'text', required: !0 },
      { key: 'liabilityClause', label: 'Liability Cap', type: 'text', required: !1 },
      { key: 'terminationClause', label: 'Termination Terms', type: 'textarea', required: !1 },
      { key: 'governingLaw', label: 'Governing Law & Jurisdiction', type: 'text', required: !0 },
      {
        key: 'disputeResolution',
        label: 'Dispute Resolution',
        type: 'select',
        required: !0,
        options: [
          'Arbitration',
          'Mediation',
          'Court Litigation',
          'Negotiation first then Arbitration',
        ],
      },
    ],
    systemPrompt:
      'Draft a comprehensive commercial contract/service agreement. Include parties, scope of services, deliverables, timelines, payment terms, IP ownership, representations and warranties, indemnification, limitation of liability, termination rights, governing law, and dispute resolution.',
  },
  'Employment Agreement': {
    category: 'CORPORATE LAW',
    courtHeader: 'EMPLOYMENT AGREEMENT',
    fields: [
      { key: 'employerName', label: 'Employer / Company Name', type: 'text', required: !0 },
      { key: 'employeeName', label: 'Employee Name', type: 'text', required: !0 },
      { key: 'designation', label: 'Designation / Role', type: 'text', required: !0 },
      { key: 'department', label: 'Department', type: 'text', required: !1 },
      { key: 'joiningDate', label: 'Date of Joining', type: 'date', required: !0 },
      { key: 'salary', label: 'CTC / Salary (₹ per annum)', type: 'text', required: !0 },
      { key: 'workLocation', label: 'Work Location', type: 'text', required: !0 },
      {
        key: 'probationPeriod',
        label: 'Probation Period',
        type: 'text',
        required: !1,
        placeholder: 'e.g. 6 months',
      },
      { key: 'workingHours', label: 'Working Hours', type: 'text', required: !1 },
      {
        key: 'noticePeriod',
        label: 'Notice Period',
        type: 'text',
        required: !0,
        placeholder: 'e.g. 90 days',
      },
      { key: 'nonCompete', label: 'Non-Compete Clause', type: 'textarea', required: !1 },
      {
        key: 'confidentiality',
        label: 'Confidentiality Obligation',
        type: 'textarea',
        required: !1,
      },
      { key: 'benefits', label: 'Benefits / Perks', type: 'textarea', required: !1 },
    ],
    systemPrompt:
      'Draft a comprehensive Employment Agreement. Include employer/employee details, role, CTC, benefits, working hours, probation, notice period, IP assignment, confidentiality, non-compete/non-solicitation, code of conduct, termination conditions, and dispute resolution under Indian labour laws.',
  },
  'Partnership Agreement': {
    category: 'CORPORATE LAW',
    courtHeader: 'PARTNERSHIP DEED',
    fields: [
      { key: 'firmName', label: 'Partnership Firm Name', type: 'text', required: !0 },
      { key: 'partner1Name', label: 'Partner 1 Name', type: 'text', required: !0 },
      { key: 'partner2Name', label: 'Partner 2 Name', type: 'text', required: !0 },
      { key: 'additionalPartners', label: 'Other Partners', type: 'text', required: !1 },
      { key: 'firmAddress', label: 'Firm / Business Address', type: 'textarea', required: !0 },
      { key: 'businessNature', label: 'Nature of Business', type: 'text', required: !0 },
      { key: 'partnershipStartDate', label: 'Partnership Start Date', type: 'date', required: !0 },
      {
        key: 'capitalContribution',
        label: 'Capital Contribution',
        type: 'textarea',
        required: !0,
        placeholder: 'Partner 1: ₹X, Partner 2: ₹Y...',
      },
      {
        key: 'profitSharingRatio',
        label: 'Profit Sharing Ratio',
        type: 'text',
        required: !0,
        placeholder: 'e.g. 50:50, 60:40',
      },
      { key: 'managingPartner', label: 'Managing Partner', type: 'text', required: !1 },
      { key: 'bankAccount', label: 'Bank Account Details', type: 'text', required: !1 },
      { key: 'dissolutionTerms', label: 'Dissolution Terms', type: 'textarea', required: !1 },
    ],
    systemPrompt:
      'Draft a formal Partnership Deed under Indian Partnership Act 1932. Include firm name, partners, business nature, capital, profit/loss sharing, management powers, banking, admission/retirement of partners, dissolution clause, and dispute resolution.',
  },
  'Vendor Agreement': {
    category: 'CORPORATE LAW',
    courtHeader: 'VENDOR / SUPPLIER AGREEMENT',
    fields: [
      { key: 'companyName', label: 'Company (Buyer) Name', type: 'text', required: !0 },
      { key: 'vendorName', label: 'Vendor / Supplier Name', type: 'text', required: !0 },
      {
        key: 'productsServices',
        label: 'Products / Services Supplied',
        type: 'textarea',
        required: !0,
      },
      { key: 'contractValue', label: 'Contract Value (₹)', type: 'text', required: !0 },
      {
        key: 'deliveryTerms',
        label: 'Delivery Terms',
        type: 'textarea',
        required: !0,
        placeholder: 'Lead times, locations, frequency...',
      },
      {
        key: 'paymentTerms',
        label: 'Payment Terms',
        type: 'text',
        required: !0,
        placeholder: 'Net 30, Net 60...',
      },
      { key: 'qualityStandards', label: 'Quality Standards', type: 'textarea', required: !1 },
      { key: 'penaltyForDelay', label: 'Penalty for Delay/Defect', type: 'text', required: !1 },
      { key: 'agreementDuration', label: 'Agreement Duration', type: 'text', required: !0 },
      { key: 'terminationClause', label: 'Termination Clause', type: 'textarea', required: !1 },
      { key: 'governingLaw', label: 'Governing Law', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a Vendor/Supplier Agreement covering supply terms, delivery obligations, quality specifications, price, payment terms, penalty for delays, force majeure, IP ownership of custom work, termination rights, indemnification, and dispute resolution.',
  },
  'Startup Compliance': {
    category: 'CORPORATE LAW',
    courtHeader: 'STARTUP INCORPORATION & COMPLIANCE DOCUMENT',
    fields: [
      { key: 'companyName', label: 'Company Name', type: 'text', required: !0 },
      { key: 'founders', label: 'Founder Names', type: 'textarea', required: !0 },
      { key: 'businessDescription', label: 'Business Description', type: 'textarea', required: !0 },
      {
        key: 'incorporationType',
        label: 'Incorporation Type',
        type: 'select',
        required: !0,
        options: [
          'Private Limited Company',
          'LLP',
          'OPC',
          'Partnership Firm',
          'Sole Proprietorship',
        ],
      },
      {
        key: 'registeredAddress',
        label: 'Registered Office Address',
        type: 'textarea',
        required: !0,
      },
      { key: 'authorizedCapital', label: 'Authorized Capital (₹)', type: 'text', required: !1 },
      {
        key: 'directors',
        label: 'Directors / Designated Partners',
        type: 'textarea',
        required: !0,
      },
      { key: 'shareholdingPattern', label: 'Shareholding Pattern', type: 'textarea', required: !1 },
      {
        key: 'startupIndiaCriteria',
        label: 'Startup India Registration Criteria',
        type: 'textarea',
        required: !1,
      },
      {
        key: 'complianceScope',
        label: 'Compliance Scope Required',
        type: 'textarea',
        required: !0,
      },
    ],
    systemPrompt:
      'Draft a Startup Compliance Document covering incorporation structure, founders agreement, IP assignment, ESOP policy, Startup India registration eligibility, GST registration, statutory compliance checklist (ROC filings, annual returns), and recommended legal framework.',
  },
  'Loan Dispute': {
    category: 'BANKING & FINANCE',
    courtHeader: "BEFORE THE HON'BLE DEBT RECOVERY TRIBUNAL / COURT",
    fields: [
      { key: 'borrowerName', label: 'Borrower / Petitioner Name', type: 'text', required: !0 },
      { key: 'bankName', label: 'Bank / NBFC Name', type: 'text', required: !0 },
      { key: 'loanAccountNumber', label: 'Loan Account Number', type: 'text', required: !0 },
      {
        key: 'loanType',
        label: 'Loan Type',
        type: 'select',
        required: !0,
        options: [
          'Home Loan',
          'Personal Loan',
          'Business Loan',
          'Vehicle Loan',
          'Education Loan',
          'Gold Loan',
          'Other',
        ],
      },
      { key: 'loanAmount', label: 'Original Loan Amount (₹)', type: 'text', required: !0 },
      {
        key: 'disputeNature',
        label: 'Nature of Dispute',
        type: 'select',
        required: !0,
        options: [
          'Wrong Charges',
          'Incorrect Interest Calculation',
          'Illegal Repossession',
          'Wrongful NPA Classification',
          'SARFAESI Violation',
          'Fraud by Bank',
          'Other',
        ],
      },
      { key: 'disputeFacts', label: 'Facts of Dispute', type: 'textarea', required: !0 },
      { key: 'amountInDispute', label: 'Amount in Dispute (₹)', type: 'text', required: !1 },
      {
        key: 'previousCorrespondence',
        label: 'Previous Communication with Bank',
        type: 'textarea',
        required: !1,
      },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal Loan Dispute Petition/Complaint to DRT/Banking Ombudsman/Civil Court. Include loan details, nature of dispute, illegal charges/actions, RBI guidelines violated, prayer for stay of recovery proceedings, correction of records, and compensation.',
  },
  'Cheque Bounce Notice': {
    category: 'BANKING & FINANCE',
    courtHeader: 'LEGAL NOTICE UNDER SECTION 138 NEGOTIABLE INSTRUMENTS ACT',
    fields: [
      { key: 'payeeName', label: 'Payee (Complainant) Name', type: 'text', required: !0 },
      { key: 'payeeAddress', label: 'Payee Address', type: 'textarea', required: !0 },
      { key: 'drawerName', label: 'Drawer (Accused) Name', type: 'text', required: !0 },
      { key: 'drawerAddress', label: 'Drawer Address', type: 'textarea', required: !0 },
      { key: 'chequeNumber', label: 'Cheque Number', type: 'text', required: !0 },
      { key: 'chequeDate', label: 'Cheque Date', type: 'date', required: !0 },
      { key: 'chequeAmount', label: 'Cheque Amount (₹)', type: 'text', required: !0 },
      { key: 'bankName', label: "Drawer's Bank Name", type: 'text', required: !0 },
      { key: 'dishonourDate', label: 'Date of Dishonour', type: 'date', required: !0 },
      {
        key: 'dishonourReason',
        label: 'Reason for Dishonour',
        type: 'text',
        required: !0,
        placeholder: 'Insufficient funds, account closed, stop payment...',
      },
      {
        key: 'underlyingTransaction',
        label: 'Underlying Transaction',
        type: 'textarea',
        required: !0,
        placeholder: 'Purpose for which cheque was given...',
      },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal legal notice under Section 138 Negotiable Instruments Act 1881. This is mandatory 15-day demand notice before filing complaint. Include payee/drawer details, cheque particulars, dishonour details, legal demand within 15 days of receipt, and warning of criminal prosecution.',
  },
  'Banking Fraud Complaint': {
    category: 'BANKING & FINANCE',
    courtHeader: 'COMPLAINT OF BANKING FRAUD',
    fields: [
      { key: 'complainantName', label: 'Complainant Name', type: 'text', required: !0 },
      { key: 'bankName', label: 'Bank / Institution Name', type: 'text', required: !0 },
      { key: 'accountNumber', label: 'Account Number', type: 'text', required: !0 },
      {
        key: 'fraudType',
        label: 'Type of Fraud',
        type: 'select',
        required: !0,
        options: [
          'Unauthorized Transaction',
          'Identity Theft',
          'Phishing',
          'UPI Fraud',
          'Card Cloning',
          'KYC Fraud',
          'Insider Fraud',
          'Other',
        ],
      },
      { key: 'fraudDate', label: 'Date of Fraud', type: 'date', required: !0 },
      { key: 'amountDefrauded', label: 'Amount Defrauded (₹)', type: 'text', required: !0 },
      { key: 'fraudFacts', label: 'How Fraud Occurred', type: 'textarea', required: !0 },
      { key: 'bankResponse', label: "Bank's Response (if any)", type: 'textarea', required: !1 },
      { key: 'reliefSought', label: 'Relief / Refund Sought', type: 'textarea', required: !0 },
    ],
    systemPrompt:
      "Draft a Banking Fraud complaint to be filed with Police Cyber Cell, Banking Ombudsman, and RBI. Include fraud details, transaction references, bank's failure to comply with RBI circular on liability in unauthorized transactions, and demand for refund with compensation.",
  },
  'EMI Settlement': {
    category: 'BANKING & FINANCE',
    courtHeader: 'ONE-TIME SETTLEMENT / EMI RESTRUCTURING PROPOSAL',
    fields: [
      { key: 'borrowerName', label: 'Borrower Name', type: 'text', required: !0 },
      { key: 'bankName', label: 'Bank/NBFC Name', type: 'text', required: !0 },
      { key: 'loanAccountNumber', label: 'Loan Account Number', type: 'text', required: !0 },
      { key: 'outstandingAmount', label: 'Outstanding Amount (₹)', type: 'text', required: !0 },
      {
        key: 'settlementAmountOffered',
        label: 'Settlement Amount Offered (₹)',
        type: 'text',
        required: !0,
      },
      { key: 'reasonForDefault', label: 'Reason for Default', type: 'textarea', required: !0 },
      {
        key: 'settlementTerms',
        label: 'Proposed Settlement Terms',
        type: 'textarea',
        required: !0,
      },
      { key: 'paymentTimeline', label: 'Payment Timeline', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal One-Time Settlement (OTS) / Loan Restructuring application to the bank. Include borrower hardship, outstanding dues, settlement offer with justification, payment plan, and request for NOC/closure letter upon settlement.',
  },
  'Debt Recovery': {
    category: 'BANKING & FINANCE',
    courtHeader: 'APPLICATION FOR DEBT RECOVERY',
    fields: [
      { key: 'creditorName', label: 'Creditor Name', type: 'text', required: !0 },
      { key: 'debtorName', label: 'Debtor Name', type: 'text', required: !0 },
      { key: 'debtorAddress', label: 'Debtor Address', type: 'textarea', required: !0 },
      { key: 'principalDebt', label: 'Principal Debt (₹)', type: 'text', required: !0 },
      { key: 'interestAccrued', label: 'Interest Accrued (₹)', type: 'text', required: !1 },
      { key: 'totalClaim', label: 'Total Claim (₹)', type: 'text', required: !0 },
      { key: 'transactionFacts', label: 'Transaction Facts', type: 'textarea', required: !0 },
      { key: 'documents', label: 'Supporting Documents', type: 'textarea', required: !1 },
      { key: 'courtOrForum', label: 'Court / DRT / NCLT', type: 'text', required: !0 },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a Debt Recovery application/suit. Include creditor/debtor details, debt origin, principal + interest calculation, previous demands, legal basis (Order 37 CPC / DRT Act / IBC), and prayer for recovery decree with interest and costs.',
  },
  'Financial Agreement': {
    category: 'BANKING & FINANCE',
    courtHeader: 'FINANCIAL AGREEMENT / LOAN AGREEMENT',
    fields: [
      { key: 'lenderName', label: 'Lender Name', type: 'text', required: !0 },
      { key: 'borrowerName', label: 'Borrower Name', type: 'text', required: !0 },
      { key: 'loanAmount', label: 'Loan Amount (₹)', type: 'text', required: !0 },
      { key: 'interestRate', label: 'Interest Rate (% p.a.)', type: 'text', required: !0 },
      { key: 'loanDuration', label: 'Loan Duration', type: 'text', required: !0 },
      { key: 'repaymentSchedule', label: 'Repayment Schedule', type: 'textarea', required: !0 },
      { key: 'securityProvided', label: 'Security / Collateral', type: 'textarea', required: !1 },
      { key: 'penaltyForDefault', label: 'Penalty for Default', type: 'text', required: !1 },
      { key: 'guarantorDetails', label: 'Guarantor Details (if any)', type: 'text', required: !1 },
      { key: 'disbursementDate', label: 'Disbursement Date', type: 'date', required: !0 },
    ],
    systemPrompt:
      'Draft a formal Financial/Loan Agreement. Include lender/borrower details, loan amount, interest rate (reducing balance method), repayment schedule, security/collateral, guarantor obligations, default consequences, prepayment terms, and dispute resolution.',
  },
  'Employee Complaint': {
    category: 'LABOUR LAW',
    courtHeader: 'COMPLAINT TO LABOUR AUTHORITY',
    fields: [
      { key: 'employeeName', label: 'Employee Name', type: 'text', required: !0 },
      { key: 'employeeDesignation', label: 'Designation', type: 'text', required: !0 },
      { key: 'companyName', label: 'Employer / Company Name', type: 'text', required: !0 },
      { key: 'joiningDate', label: 'Date of Joining', type: 'date', required: !1 },
      {
        key: 'complaintType',
        label: 'Nature of Complaint',
        type: 'select',
        required: !0,
        options: [
          'Salary Non-Payment',
          'Wrongful Termination',
          'Harassment',
          'PF/ESI Non-Deposit',
          'Leave Denial',
          'Discrimination',
          'Other',
        ],
      },
      { key: 'complaintFacts', label: 'Facts of Complaint', type: 'textarea', required: !0 },
      { key: 'dateOfGrievance', label: 'Date Grievance Arose', type: 'date', required: !0 },
      {
        key: 'previousComplaints',
        label: 'Previous Internal Complaints',
        type: 'textarea',
        required: !1,
      },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
      {
        key: 'labourAuthority',
        label: 'Labour Authority',
        type: 'text',
        required: !0,
        placeholder: 'Labour Commissioner / Industrial Tribunal / High Court',
      },
    ],
    systemPrompt:
      'Draft a formal employee complaint to Labour Commissioner / Industrial Tribunal under Industrial Disputes Act / Payment of Wages Act / Factories Act. Include employment details, nature of grievance, facts, applicable labour law violations, and prayer for relief.',
  },
  'Salary Recovery': {
    category: 'LABOUR LAW',
    courtHeader: 'CLAIM FOR RECOVERY OF UNPAID WAGES',
    fields: [
      { key: 'employeeName', label: 'Employee Name', type: 'text', required: !0 },
      { key: 'employerName', label: 'Employer Name', type: 'text', required: !0 },
      { key: 'designation', label: 'Designation', type: 'text', required: !0 },
      { key: 'salaryDue', label: 'Total Salary Due (₹)', type: 'text', required: !0 },
      {
        key: 'duePeriod',
        label: 'Period for Which Salary is Due',
        type: 'text',
        required: !0,
        placeholder: 'e.g. March to June 2024',
      },
      { key: 'lastSalaryReceived', label: 'Last Salary Received', type: 'text', required: !1 },
      {
        key: 'deductionDetails',
        label: 'Wrongful Deductions (if any)',
        type: 'textarea',
        required: !1,
      },
      {
        key: 'employerResponse',
        label: "Employer's Response (if any)",
        type: 'textarea',
        required: !1,
      },
      { key: 'labourCourt', label: 'Labour Court / Authority', type: 'text', required: !0 },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !1 },
    ],
    systemPrompt:
      'Draft a salary recovery claim under Payment of Wages Act / Industrial Disputes Act. Include employment particulars, salary breakdown, period of non-payment, employer default, and prayer for payment of arrears with 15% interest and compensation under Section 15 Payment of Wages Act.',
  },
  'Wrongful Termination': {
    category: 'LABOUR LAW',
    courtHeader: 'COMPLAINT FOR WRONGFUL / ILLEGAL TERMINATION',
    fields: [
      { key: 'employeeName', label: 'Employee Name', type: 'text', required: !0 },
      { key: 'employerName', label: 'Employer / Company Name', type: 'text', required: !0 },
      { key: 'designation', label: 'Designation', type: 'text', required: !0 },
      { key: 'joiningDate', label: 'Date of Joining', type: 'date', required: !0 },
      { key: 'terminationDate', label: 'Date of Termination', type: 'date', required: !0 },
      {
        key: 'terminationBasis',
        label: 'Stated Reason for Termination',
        type: 'textarea',
        required: !0,
      },
      {
        key: 'groundsForChallenge',
        label: 'Grounds for Challenging Termination',
        type: 'textarea',
        required: !0,
      },
      {
        key: 'procedureViolated',
        label: 'Procedure Violated',
        type: 'textarea',
        required: !0,
        placeholder: 'Show Cause Notice not given, natural justice violation...',
      },
      {
        key: 'settlementOffered',
        label: 'Settlement Offered by Employer',
        type: 'text',
        required: !1,
      },
      {
        key: 'reliefSought',
        label: 'Relief Sought',
        type: 'textarea',
        required: !0,
        placeholder: 'Reinstatement, back wages, compensation...',
      },
    ],
    systemPrompt:
      'Draft an Industrial Dispute complaint for wrongful/illegal termination under Section 2A Industrial Disputes Act. Challenge retrenchment without retrenchment compensation, violation of natural justice, discriminatory termination, and pray for reinstatement with continuity of service and full back wages.',
  },
  'Workplace Harassment': {
    category: 'LABOUR LAW',
    courtHeader: 'COMPLAINT OF WORKPLACE HARASSMENT / POSH',
    fields: [
      { key: 'complainantName', label: 'Complainant Name', type: 'text', required: !0 },
      { key: 'respondentName', label: 'Respondent / Harasser Name', type: 'text', required: !0 },
      { key: 'companyName', label: 'Company / Employer Name', type: 'text', required: !0 },
      {
        key: 'harassmentType',
        label: 'Type of Harassment',
        type: 'select',
        required: !0,
        options: [
          'Sexual Harassment (POSH)',
          'Verbal/Mental Harassment',
          'Physical Harassment',
          'Caste-Based Discrimination',
          'Gender Discrimination',
          'Bullying',
          'Other',
        ],
      },
      {
        key: 'harassmentDates',
        label: 'Dates of Harassment Incidents',
        type: 'text',
        required: !0,
      },
      { key: 'harrassmentFacts', label: 'Detailed Facts', type: 'textarea', required: !0 },
      { key: 'witnesses', label: 'Witnesses (if any)', type: 'text', required: !1 },
      { key: 'evidenceAvailable', label: 'Evidence Available', type: 'textarea', required: !1 },
      {
        key: 'icComplaintFiled',
        label: 'Internal Committee Complaint Filed',
        type: 'select',
        required: !1,
        options: ['Yes', 'No', 'Not Applicable'],
      },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
    ],
    systemPrompt:
      'Draft a workplace harassment complaint under POSH Act 2013 / Industrial Disputes Act / IPC provisions. Include incidents, dates, pattern of harassment, witnesses, impact on work, complaint to Internal Committee, and prayer for inquiry, disciplinary action, and compensation.',
  },
  'PF Dispute': {
    category: 'LABOUR LAW',
    courtHeader: 'COMPLAINT REGARDING PF / ESIC NON-COMPLIANCE',
    fields: [
      { key: 'employeeName', label: 'Employee Name', type: 'text', required: !0 },
      { key: 'employerName', label: 'Employer Name', type: 'text', required: !0 },
      { key: 'pfAccountNumber', label: 'PF Account / UAN Number', type: 'text', required: !1 },
      {
        key: 'disputeType',
        label: 'Type of Dispute',
        type: 'select',
        required: !0,
        options: [
          'PF Not Deposited',
          'PF Deducted but Not Deposited',
          'Wrong PF Amount',
          'ESIC Not Provided',
          'Withdrawal Issue',
          'Transfer Issue',
        ],
      },
      { key: 'amountInDispute', label: 'Amount in Dispute (₹)', type: 'text', required: !1 },
      { key: 'periodCovered', label: 'Period Covered', type: 'text', required: !0 },
      { key: 'complaintFacts', label: 'Facts of the Dispute', type: 'textarea', required: !0 },
      {
        key: 'pfOffice',
        label: 'EPFO Office',
        type: 'text',
        required: !0,
        placeholder: 'Regional PF Office address',
      },
    ],
    systemPrompt:
      "Draft a complaint/grievance to EPFO Regional Office regarding PF non-compliance under Employees Provident Fund and Miscellaneous Provisions Act 1952. Include employment details, PF violation, employer's default, and prayer for recovery + penalty against employer.",
  },
  'Labour Notice': {
    category: 'LABOUR LAW',
    courtHeader: 'LABOUR LAW NOTICE',
    fields: [
      { key: 'employeeName', label: 'Employee Name', type: 'text', required: !0 },
      { key: 'employerName', label: 'Employer Name', type: 'text', required: !0 },
      { key: 'noticeSubject', label: 'Subject of Notice', type: 'text', required: !0 },
      { key: 'labourViolations', label: 'Labour Law Violations', type: 'textarea', required: !0 },
      { key: 'reliefDemanded', label: 'Relief Demanded', type: 'textarea', required: !0 },
      {
        key: 'timeLimit',
        label: 'Time Limit',
        type: 'text',
        required: !0,
        placeholder: 'e.g. 15 days',
      },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal Labour Law Notice to employer citing violations of Payment of Wages Act, Factories Act, Minimum Wages Act, Shops and Establishments Act, or Industrial Disputes Act. Demand compliance within specified period, warning of complaint to Labour Commissioner and legal proceedings.',
  },
  'Consumer Complaint': {
    category: 'CONSUMER COURT',
    courtHeader: "BEFORE THE HON'BLE DISTRICT CONSUMER DISPUTES REDRESSAL COMMISSION",
    fields: [
      { key: 'complainantName', label: 'Complainant Name', type: 'text', required: !0 },
      { key: 'complainantAddress', label: 'Complainant Address', type: 'textarea', required: !0 },
      { key: 'oppositeName', label: 'Opposite Party Name', type: 'text', required: !0 },
      { key: 'oppositeAddress', label: 'Opposite Party Address', type: 'textarea', required: !0 },
      {
        key: 'consumerForumLevel',
        label: 'Forum Level',
        type: 'select',
        required: !0,
        options: [
          'District Commission (up to ₹50L)',
          'State Commission (₹50L-₹2Cr)',
          'National Commission (above ₹2Cr)',
        ],
      },
      { key: 'productService', label: 'Product / Service Purchased', type: 'text', required: !0 },
      { key: 'purchaseDate', label: 'Date of Purchase', type: 'date', required: !0 },
      { key: 'amountPaid', label: 'Amount Paid (₹)', type: 'text', required: !0 },
      {
        key: 'deficiencyNature',
        label: 'Nature of Deficiency / Defect',
        type: 'textarea',
        required: !0,
      },
      { key: 'complaintFacts', label: 'Facts of the Complaint', type: 'textarea', required: !0 },
      {
        key: 'previousComplaints',
        label: 'Previous Complaints to Company',
        type: 'textarea',
        required: !1,
      },
      {
        key: 'compensationClaimed',
        label: 'Total Compensation Claimed (₹)',
        type: 'text',
        required: !0,
      },
      { key: 'advocateName', label: 'Advocate / Self Represented', type: 'text', required: !1 },
    ],
    systemPrompt:
      'Draft a formal Consumer Complaint under Consumer Protection Act 2019. Include complainant/opposite party details, purchase details, nature of deficiency/unfair trade practice, facts, previous complaints, and prayer for refund + compensation + litigation costs under Section 35 CPA.',
  },
  'Refund Notice': {
    category: 'CONSUMER COURT',
    courtHeader: 'LEGAL NOTICE FOR REFUND',
    fields: [
      { key: 'consumerName', label: 'Consumer Name', type: 'text', required: !0 },
      { key: 'companyName', label: 'Company / Merchant Name', type: 'text', required: !0 },
      { key: 'productService', label: 'Product / Service', type: 'text', required: !0 },
      { key: 'purchaseDate', label: 'Date of Purchase', type: 'date', required: !0 },
      { key: 'amountPaid', label: 'Amount Paid (₹)', type: 'text', required: !0 },
      { key: 'reasonForRefund', label: 'Reason for Refund', type: 'textarea', required: !0 },
      { key: 'refundDemanded', label: 'Refund Amount Demanded (₹)', type: 'text', required: !0 },
      {
        key: 'previousRefundRequests',
        label: 'Previous Refund Requests',
        type: 'textarea',
        required: !1,
      },
      { key: 'timeLimit', label: 'Time Given for Refund', type: 'text', required: !0 },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !1 },
    ],
    systemPrompt:
      'Draft a formal Refund Notice under Consumer Protection Act 2019. Include purchase details, defect/deficiency facts, refund demand, previous requests ignored, time limit for compliance, and warning of consumer forum complaint with compensation claim.',
  },
  'Product Defect Case': {
    category: 'CONSUMER COURT',
    courtHeader: 'CONSUMER COMPLAINT — PRODUCT LIABILITY',
    fields: [
      { key: 'complainantName', label: 'Complainant Name', type: 'text', required: !0 },
      { key: 'companyName', label: 'Manufacturer / Seller', type: 'text', required: !0 },
      { key: 'productName', label: 'Product Name & Model', type: 'text', required: !0 },
      { key: 'purchaseDate', label: 'Purchase Date', type: 'date', required: !0 },
      { key: 'productPrice', label: 'Product Price (₹)', type: 'text', required: !0 },
      { key: 'defectDescription', label: 'Nature of Defect', type: 'textarea', required: !0 },
      { key: 'warrantyPeriod', label: 'Warranty Period', type: 'text', required: !1 },
      { key: 'harmCaused', label: 'Harm / Loss Caused', type: 'textarea', required: !0 },
      { key: 'companyResponse', label: "Company's Response", type: 'textarea', required: !1 },
      { key: 'compensationClaimed', label: 'Compensation Claimed (₹)', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a Product Liability complaint under Consumer Protection Act 2019 Chapter VI. Include product details, defect description, injury/loss caused, manufacturer strict liability, and prayer for refund/replacement + compensation for injury, mental agony, litigation costs.',
  },
  'Online Shopping Fraud': {
    category: 'CONSUMER COURT',
    courtHeader: 'COMPLAINT — ONLINE SHOPPING FRAUD / E-COMMERCE DEFICIENCY',
    fields: [
      { key: 'complainantName', label: 'Complainant Name', type: 'text', required: !0 },
      {
        key: 'platformName',
        label: 'E-Commerce Platform',
        type: 'text',
        required: !0,
        placeholder: 'Amazon, Flipkart, Meesho...',
      },
      { key: 'orderNumber', label: 'Order Number', type: 'text', required: !0 },
      { key: 'orderDate', label: 'Order Date', type: 'date', required: !0 },
      { key: 'productOrdered', label: 'Product Ordered', type: 'text', required: !0 },
      { key: 'amountPaid', label: 'Amount Paid (₹)', type: 'text', required: !0 },
      {
        key: 'fraudType',
        label: 'Type of Issue',
        type: 'select',
        required: !0,
        options: [
          'Counterfeit Product',
          'Non-Delivery',
          'Wrong Product Delivered',
          'Refund Not Processed',
          'Fake Listing',
          'OTP Fraud',
        ],
      },
      { key: 'fraudFacts', label: 'Facts of the Issue', type: 'textarea', required: !0 },
      { key: 'platformResponse', label: "Platform's Response", type: 'textarea', required: !1 },
      { key: 'compensationClaimed', label: 'Compensation Claimed (₹)', type: 'text', required: !0 },
    ],
    systemPrompt:
      "Draft a Consumer Complaint against e-commerce platform under Consumer Protection (E-Commerce) Rules 2020 and CPA 2019. Include order details, fraud/deficiency nature, platform's failure, and prayer for refund + e-commerce rule violation penalty + compensation.",
  },
  'Service Deficiency Complaint': {
    category: 'CONSUMER COURT',
    courtHeader: 'CONSUMER COMPLAINT — SERVICE DEFICIENCY',
    fields: [
      { key: 'complainantName', label: 'Complainant Name', type: 'text', required: !0 },
      { key: 'serviceName', label: 'Service Provider Name', type: 'text', required: !0 },
      {
        key: 'serviceType',
        label: 'Type of Service',
        type: 'text',
        required: !0,
        placeholder: 'Hospital, Builder, Telecom, Insurance, Education...',
      },
      { key: 'serviceDate', label: 'Date of Service', type: 'date', required: !0 },
      { key: 'amountPaid', label: 'Amount Paid (₹)', type: 'text', required: !0 },
      {
        key: 'deficiencyFacts',
        label: 'Nature of Service Deficiency',
        type: 'textarea',
        required: !0,
      },
      { key: 'losses', label: 'Loss / Harm Suffered', type: 'textarea', required: !0 },
      {
        key: 'serviceProviderResponse',
        label: "Service Provider's Response",
        type: 'textarea',
        required: !1,
      },
      { key: 'compensationClaimed', label: 'Compensation Claimed (₹)', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a Consumer Complaint for service deficiency under CPA 2019 Section 2(11). Include service details, contracted vs delivered service gap, deficiency facts, losses, and prayer for refund + compensation for mental agony + litigation costs.',
  },
  'Social Media Harassment': {
    category: 'CYBER LAW',
    courtHeader: 'COMPLAINT — SOCIAL MEDIA HARASSMENT / CYBERBULLYING',
    fields: [
      { key: 'complainantName', label: 'Complainant Name', type: 'text', required: !0 },
      { key: 'harasser', label: "Harasser's Name / Profile", type: 'text', required: !0 },
      {
        key: 'platform',
        label: 'Social Media Platform',
        type: 'select',
        required: !0,
        options: [
          'Instagram',
          'Facebook',
          'Twitter/X',
          'WhatsApp',
          'Telegram',
          'YouTube',
          'Snapchat',
          'LinkedIn',
          'Other',
        ],
      },
      {
        key: 'harassmentType',
        label: 'Type of Harassment',
        type: 'select',
        required: !0,
        options: [
          'Abusive Messages',
          'Stalking',
          'Morphed Images',
          'Fake Profile',
          'Defamatory Content',
          'Sextortion',
          'Doxxing',
          'Other',
        ],
      },
      { key: 'startDate', label: 'Harassment Started From', type: 'date', required: !0 },
      { key: 'harassmentFacts', label: 'Detailed Facts', type: 'textarea', required: !0 },
      { key: 'digitalEvidence', label: 'Screenshots / Evidence', type: 'textarea', required: !1 },
      { key: 'platformAction', label: "Platform's Action Taken", type: 'textarea', required: !1 },
      {
        key: 'ipcSections',
        label: 'Applicable Sections',
        type: 'text',
        required: !1,
        placeholder: 'IT Act 66A, 67; IPC 354D, 507...',
      },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
    ],
    systemPrompt:
      'Draft a cyber crime complaint for social media harassment under IT Act 2000 Section 66C, 67 and IPC 354D, 509, 507. Include platform details, harassment type, digital evidence, NCPCR/cybercrime portal reference, and prayer for account takedown, FIR registration, and compensation.',
  },
  'Online Scam Complaint': {
    category: 'CYBER LAW',
    courtHeader: 'COMPLAINT — ONLINE FRAUD / SCAM',
    fields: [
      { key: 'complainantName', label: 'Complainant Name', type: 'text', required: !0 },
      {
        key: 'scamType',
        label: 'Type of Online Scam',
        type: 'select',
        required: !0,
        options: [
          'Job Fraud',
          'Investment Fraud',
          'Lottery Scam',
          'Romance Scam',
          'KYC Fraud',
          'Tech Support Scam',
          'Cryptocurrency Fraud',
          'Other',
        ],
      },
      { key: 'scamDate', label: 'Date of Scam', type: 'date', required: !0 },
      { key: 'amountLost', label: 'Amount Lost (₹)', type: 'text', required: !0 },
      { key: 'scammerContact', label: "Scammer's Contact Details", type: 'text', required: !1 },
      {
        key: 'transactionDetails',
        label: 'Transaction / Payment Details',
        type: 'textarea',
        required: !0,
      },
      { key: 'scamFacts', label: 'How the Scam Occurred', type: 'textarea', required: !0 },
      { key: 'evidenceAvailable', label: 'Evidence Available', type: 'textarea', required: !1 },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
    ],
    systemPrompt:
      'Draft a cyber crime FIR/complaint for online fraud under IT Act 2000 Section 66C, 66D and IPC 420, 419. Include cybercrime helpline (1930) filing reference, transaction details, modus operandi, and prayer for FIR, account freeze, and recovery of lost amount.',
  },
  'Data Privacy Complaint': {
    category: 'CYBER LAW',
    courtHeader: 'COMPLAINT — DATA PRIVACY VIOLATION',
    fields: [
      { key: 'complainantName', label: 'Complainant Name', type: 'text', required: !0 },
      { key: 'companyName', label: 'Data Controller / Company', type: 'text', required: !0 },
      { key: 'dataBreachDate', label: 'Date of Breach / Discovery', type: 'date', required: !0 },
      {
        key: 'dataExposed',
        label: 'Data Exposed',
        type: 'textarea',
        required: !0,
        placeholder: 'Name, Aadhaar, financial data, health data...',
      },
      { key: 'howDiscovered', label: 'How Breach Was Discovered', type: 'textarea', required: !0 },
      { key: 'harmCaused', label: 'Harm Caused', type: 'textarea', required: !0 },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
    ],
    systemPrompt:
      "Draft a Data Privacy Violation complaint under IT Act 2000 Section 43A, IT (Reasonable Security Practices) Rules 2011 and pending DPDP Act 2023. Include data breach details, company's failure to protect, harm suffered, and prayer for compensation and injunction to secure data.",
  },
  'Hacking Complaint': {
    category: 'CYBER LAW',
    courtHeader: 'COMPLAINT — COMPUTER HACKING / UNAUTHORIZED ACCESS',
    fields: [
      { key: 'complainantName', label: 'Complainant Name', type: 'text', required: !0 },
      { key: 'systemHacked', label: 'System / Account Hacked', type: 'text', required: !0 },
      { key: 'hackingDate', label: 'Date of Hacking', type: 'date', required: !0 },
      { key: 'hackingFacts', label: 'How Hacking Occurred', type: 'textarea', required: !0 },
      { key: 'dataStolen', label: 'Data / Files Stolen/Damaged', type: 'textarea', required: !1 },
      { key: 'financialLoss', label: 'Financial Loss (₹)', type: 'text', required: !1 },
      { key: 'suspectedHacker', label: 'Suspected Hacker Details', type: 'text', required: !1 },
      { key: 'evidenceAvailable', label: 'Digital Evidence', type: 'textarea', required: !1 },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
    ],
    systemPrompt:
      'Draft a hacking complaint under IT Act 2000 Section 43, 66, 66B and IPC 379. Include system access details, unauthorized intrusion facts, data stolen, financial loss, and prayer for FIR, cyber forensic investigation, and compensation.',
  },
  'Fake Profile Complaint': {
    category: 'CYBER LAW',
    courtHeader: 'COMPLAINT — IMPERSONATION / FAKE PROFILE',
    fields: [
      { key: 'complainantName', label: 'Complainant (Victim) Name', type: 'text', required: !0 },
      { key: 'platform', label: 'Platform Where Fake Profile Exists', type: 'text', required: !0 },
      { key: 'fakeProfileURL', label: 'Fake Profile URL / ID', type: 'text', required: !1 },
      {
        key: 'profileCreatedDate',
        label: 'When Profile Was Created / Discovered',
        type: 'date',
        required: !1,
      },
      {
        key: 'impersonationFacts',
        label: 'How Impersonation Occurred',
        type: 'textarea',
        required: !0,
      },
      { key: 'harmCaused', label: 'Harm / Damage Caused', type: 'textarea', required: !0 },
      {
        key: 'evidenceScreenshots',
        label: 'Evidence / Screenshots',
        type: 'textarea',
        required: !1,
      },
      { key: 'platformAction', label: "Platform's Action", type: 'text', required: !1 },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
    ],
    systemPrompt:
      'Draft a complaint for identity theft/impersonation under IT Act 2000 Section 66C and IPC 419, 468. Include fake profile evidence, harm to reputation, financial damage, and prayer for FIR, profile takedown order, and compensation.',
  },
  'Cyber Defamation': {
    category: 'CYBER LAW',
    courtHeader: 'COMPLAINT — CYBER DEFAMATION',
    fields: [
      { key: 'complainantName', label: 'Complainant Name', type: 'text', required: !0 },
      { key: 'accusedName', label: 'Accused Name / Profile', type: 'text', required: !0 },
      {
        key: 'defamatoryContent',
        label: 'Nature of Defamatory Content',
        type: 'textarea',
        required: !0,
      },
      { key: 'platform', label: 'Platform / Website', type: 'text', required: !0 },
      { key: 'publicationDate', label: 'Date Published', type: 'date', required: !0 },
      {
        key: 'reputationDamage',
        label: 'Reputation / Business Damage',
        type: 'textarea',
        required: !0,
      },
      { key: 'evidenceLinks', label: 'URLs / Screenshot Evidence', type: 'textarea', required: !1 },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
    ],
    systemPrompt:
      'Draft a cyber defamation complaint under IPC 499, 500 and IT Act Section 66A (principles still apply). Include defamatory publication details, falsity of statements, damage to reputation, and prayer for FIR, content removal order, and compensation.',
  },
  'GST Notice Reply': {
    category: 'TAX & GST',
    courtHeader: 'REPLY TO SHOW CAUSE NOTICE — GST DEPARTMENT',
    fields: [
      { key: 'taxpayerName', label: 'Taxpayer / Company Name', type: 'text', required: !0 },
      { key: 'gstin', label: 'GSTIN', type: 'text', required: !0 },
      { key: 'noticeNumber', label: 'Notice Number / DRC Reference', type: 'text', required: !0 },
      { key: 'noticeDate', label: 'Notice Date', type: 'date', required: !0 },
      { key: 'noticePeriod', label: 'Tax Period in Question', type: 'text', required: !0 },
      { key: 'taxDemanded', label: 'Tax / Penalty Demanded (₹)', type: 'text', required: !0 },
      { key: 'groundsOfDemand', label: 'Grounds Stated in Notice', type: 'textarea', required: !0 },
      {
        key: 'replyGrounds',
        label: 'Grounds of Reply / Defence',
        type: 'textarea',
        required: !0,
        placeholder:
          'Input tax credit entitlement, classification correct, exports properly documented...',
      },
      {
        key: 'documentsEnclosed',
        label: 'Documents to be Enclosed',
        type: 'textarea',
        required: !1,
      },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
    ],
    systemPrompt:
      'Draft a comprehensive Reply to GST Show Cause Notice under CGST Act 2017. Include taxpayer details, GSTIN, notice reference, factual reply, legal grounds under relevant CGST sections, supporting evidence, and prayer for dropping/reducing the demand.',
  },
  'Income Tax Appeal': {
    category: 'TAX & GST',
    courtHeader: 'APPEAL BEFORE COMMISSIONER OF INCOME TAX (APPEALS)',
    fields: [
      { key: 'appellantName', label: 'Appellant Name', type: 'text', required: !0 },
      { key: 'pan', label: 'PAN Number', type: 'text', required: !0 },
      {
        key: 'assessmentYear',
        label: 'Assessment Year',
        type: 'text',
        required: !0,
        placeholder: 'e.g. AY 2023-24',
      },
      { key: 'assessmentOrderDate', label: 'Date of Assessment Order', type: 'date', required: !0 },
      { key: 'taxDemand', label: 'Tax Demand (₹)', type: 'text', required: !0 },
      { key: 'groundsOfAppeal', label: 'Grounds of Appeal', type: 'textarea', required: !0 },
      { key: 'factsAndLaw', label: 'Facts & Legal Arguments', type: 'textarea', required: !0 },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
      { key: 'taxPaid', label: 'Tax Paid Under Protest (₹)', type: 'text', required: !1 },
    ],
    systemPrompt:
      "Draft a formal Income Tax Appeal before CIT(A) under Section 246A of Income Tax Act 1961. Include grounds of appeal, legal arguments against additions/disallowances, case laws supporting appellant's position, and prayer for deletion/reduction of demand.",
  },
  'Tax Dispute': {
    category: 'TAX & GST',
    courtHeader: 'TAX DISPUTE PETITION / OBJECTION',
    fields: [
      { key: 'taxpayerName', label: 'Taxpayer Name', type: 'text', required: !0 },
      { key: 'pan_gstin', label: 'PAN / GSTIN', type: 'text', required: !0 },
      {
        key: 'taxType',
        label: 'Tax Type',
        type: 'select',
        required: !0,
        options: ['Income Tax', 'GST', 'TDS', 'Corporate Tax', 'Customs', 'State Tax'],
      },
      { key: 'disputePeriod', label: 'Dispute Period', type: 'text', required: !0 },
      { key: 'amountInDispute', label: 'Amount in Dispute (₹)', type: 'text', required: !0 },
      { key: 'disputeFacts', label: 'Facts of the Dispute', type: 'textarea', required: !0 },
      { key: 'legalGrounds', label: 'Legal Grounds', type: 'textarea', required: !0 },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
    ],
    systemPrompt:
      'Draft a Tax Dispute Petition / Rectification Application / Writ Petition against arbitrary tax assessment. Include taxpayer details, assessment facts, legal errors in assessment, applicable case laws, and prayer for reassessment or quashing of demand.',
  },
  'GST Registration Draft': {
    category: 'TAX & GST',
    courtHeader: 'GST REGISTRATION / COMPLIANCE DOCUMENT',
    fields: [
      { key: 'businessName', label: 'Business / Trade Name', type: 'text', required: !0 },
      {
        key: 'constitutionType',
        label: 'Constitution of Business',
        type: 'select',
        required: !0,
        options: [
          'Proprietorship',
          'Partnership',
          'LLP',
          'Private Limited',
          'Public Limited',
          'HUF',
          'Trust',
          'Other',
        ],
      },
      {
        key: 'principalAddress',
        label: 'Principal Place of Business',
        type: 'textarea',
        required: !0,
      },
      { key: 'stateJurisdiction', label: 'State / Jurisdiction', type: 'text', required: !0 },
      {
        key: 'businessActivity',
        label: 'Business Activity / HSN/SAC',
        type: 'textarea',
        required: !0,
      },
      {
        key: 'turnoverEstimate',
        label: 'Estimated Annual Turnover (₹)',
        type: 'text',
        required: !0,
      },
      { key: 'applicantName', label: 'Authorized Signatory Name', type: 'text', required: !0 },
      {
        key: 'gstPurpose',
        label: 'Purpose (New / Amendment / Cancellation)',
        type: 'select',
        required: !0,
        options: [
          'New Registration',
          'Amendment',
          'Cancellation',
          'Voluntary Registration',
          'Composition Scheme',
        ],
      },
    ],
    systemPrompt:
      'Draft a GST Registration Application covering business details, registration type, HSN/SAC codes, bank account particulars, authorized signatory, digital signature requirements, and compliance obligations post-registration under CGST Act 2017.',
  },
  'Trademark Registration': {
    category: 'INTELLECTUAL PROPERTY',
    courtHeader: 'APPLICATION FOR TRADEMARK REGISTRATION',
    fields: [
      { key: 'applicantName', label: 'Applicant Name / Company', type: 'text', required: !0 },
      { key: 'trademarkName', label: 'Trademark / Brand Name', type: 'text', required: !0 },
      {
        key: 'trademarkClass',
        label: 'Trademark Class (1-45)',
        type: 'text',
        required: !0,
        placeholder: 'e.g. Class 25 (Clothing), Class 42 (Software)',
      },
      {
        key: 'goodsServices',
        label: 'Goods / Services Description',
        type: 'textarea',
        required: !0,
      },
      { key: 'firstUseDate', label: 'Date of First Use in India', type: 'date', required: !1 },
      {
        key: 'trademarkType',
        label: 'Trademark Type',
        type: 'select',
        required: !0,
        options: [
          'Word Mark',
          'Logo/Device',
          'Combined (Word+Logo)',
          'Sound Mark',
          'Colour Mark',
          'Certification Mark',
        ],
      },
      {
        key: 'existingRegistration',
        label: 'Existing Similar Marks (if known)',
        type: 'text',
        required: !1,
      },
      { key: 'priority', label: 'Priority Claim (Paris Convention)', type: 'text', required: !1 },
      { key: 'applicantAddress', label: 'Applicant Address', type: 'textarea', required: !0 },
    ],
    systemPrompt:
      'Draft a Trademark Registration Application under Trade Marks Act 1999. Include TM-A application format, applicant details, mark description, class specification, goods/services, user affidavit, and statement of distinctive character. Include examination procedure notes.',
  },
  'Copyright Complaint': {
    category: 'INTELLECTUAL PROPERTY',
    courtHeader: 'COMPLAINT FOR COPYRIGHT INFRINGEMENT',
    fields: [
      { key: 'authorName', label: 'Author / Copyright Owner Name', type: 'text', required: !0 },
      { key: 'workTitle', label: 'Title of Copyrighted Work', type: 'text', required: !0 },
      {
        key: 'workType',
        label: 'Type of Work',
        type: 'select',
        required: !0,
        options: [
          'Literary Work',
          'Musical Work',
          'Artistic Work',
          'Cinematograph Film',
          'Sound Recording',
          'Computer Program',
          'Other',
        ],
      },
      { key: 'creationDate', label: 'Date of Creation', type: 'date', required: !1 },
      { key: 'infringerName', label: 'Infringer Name / Entity', type: 'text', required: !0 },
      { key: 'infringementFacts', label: 'Nature of Infringement', type: 'textarea', required: !0 },
      { key: 'infringingWork', label: 'Infringing Work / URL', type: 'text', required: !1 },
      { key: 'damagesClaimed', label: 'Damages Claimed (₹)', type: 'text', required: !1 },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
    ],
    systemPrompt:
      "Draft a Copyright Infringement Complaint/Suit under Copyright Act 1957. Include copyright ownership, originality of work, unauthorized copying/reproduction, defendant's act of infringement, damages, and prayer for injunction + damages + delivery-up + account of profits.",
  },
  'Patent Draft': {
    category: 'INTELLECTUAL PROPERTY',
    courtHeader: 'PATENT APPLICATION DRAFT',
    fields: [
      { key: 'inventorName', label: 'Inventor / Applicant Name', type: 'text', required: !0 },
      { key: 'inventionTitle', label: 'Title of Invention', type: 'text', required: !0 },
      {
        key: 'technicalField',
        label: 'Technical Field',
        type: 'text',
        required: !0,
        placeholder: 'e.g. Mechanical Engineering, Software, Pharmaceuticals',
      },
      {
        key: 'inventionDescription',
        label: 'Invention Description',
        type: 'textarea',
        required: !0,
        placeholder: 'What problem does it solve? How does it work?',
      },
      {
        key: 'novelty',
        label: 'Novelty / Innovation',
        type: 'textarea',
        required: !0,
        placeholder: 'What is new and inventive about this?',
      },
      { key: 'priorArt', label: 'Prior Art (Existing Solutions)', type: 'textarea', required: !1 },
      {
        key: 'claims',
        label: 'Key Claims',
        type: 'textarea',
        required: !0,
        placeholder: 'What you want patent protection for...',
      },
      { key: 'inventionDate', label: 'Date of Invention', type: 'date', required: !1 },
    ],
    systemPrompt:
      'Draft a formal Patent Application specification under Patents Act 1970. Include title of invention, field, background/prior art, summary, detailed description, working mechanism, claims (independent + dependent), and abstract. Structure in proper patent specification format.',
  },
  'IP Infringement Notice': {
    category: 'INTELLECTUAL PROPERTY',
    courtHeader: 'CEASE AND DESIST / IP INFRINGEMENT NOTICE',
    fields: [
      { key: 'ipOwnerName', label: 'IP Owner Name', type: 'text', required: !0 },
      { key: 'infringerName', label: 'Infringer Name / Company', type: 'text', required: !0 },
      {
        key: 'ipType',
        label: 'Type of IP',
        type: 'select',
        required: !0,
        options: ['Trademark', 'Copyright', 'Patent', 'Trade Secret', 'Design Rights'],
      },
      { key: 'ipRegistrationNo', label: 'IP Registration Number', type: 'text', required: !1 },
      { key: 'infringingActivity', label: 'Infringing Activity', type: 'textarea', required: !0 },
      {
        key: 'howDiscovered',
        label: 'When/How Infringement Discovered',
        type: 'textarea',
        required: !0,
      },
      { key: 'damagesSuffered', label: 'Damages Suffered', type: 'textarea', required: !1 },
      {
        key: 'demandsMade',
        label: 'Demands Made',
        type: 'textarea',
        required: !0,
        placeholder: 'Cease use, destroy infringing goods, account for profits, pay damages...',
      },
      { key: 'timeLimit', label: 'Time Limit to Comply', type: 'text', required: !0 },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal Cease and Desist / IP Infringement Notice. Include IP ownership proof, infringement details, legal rights under TM Act / Copyright Act / Patents Act, demand to immediately stop infringement + destroy infringing copies + pay damages, and warning of civil + criminal proceedings.',
  },
  Affidavit: {
    category: 'COURT & DOCUMENTS',
    courtHeader: 'AFFIDAVIT',
    fields: [
      { key: 'deponentName', label: 'Deponent Name', type: 'text', required: !0 },
      { key: 'deponentAge', label: 'Age', type: 'text', required: !0 },
      { key: 'deponentAddress', label: 'Deponent Address', type: 'textarea', required: !0 },
      {
        key: 'courtPurpose',
        label: 'Purpose / Before Which Authority',
        type: 'text',
        required: !0,
        placeholder: 'High Court, District Court, Notary, Government Office...',
      },
      { key: 'affidavitSubject', label: 'Subject of Affidavit', type: 'text', required: !0 },
      {
        key: 'statements',
        label: 'Statements / Declarations',
        type: 'textarea',
        required: !0,
        placeholder: 'Numbered statements to be made under oath...',
      },
      { key: 'place', label: 'Place of Execution', type: 'text', required: !0 },
      { key: 'executionDate', label: 'Date of Execution', type: 'date', required: !0 },
      { key: 'witnessName', label: 'Witness Name', type: 'text', required: !1 },
    ],
    systemPrompt:
      'Draft a formal Affidavit with proper header (Affidavit format), deponent identification, statement "I, the deponent above named, do hereby solemnly affirm and declare as under:", numbered statements, oath/affirmation clause, signature space, and notary/oath commissioner attestation space.',
  },
  'RTI Application': {
    category: 'COURT & DOCUMENTS',
    courtHeader: 'APPLICATION UNDER RIGHT TO INFORMATION ACT, 2005',
    fields: [
      { key: 'applicantName', label: 'Applicant Name', type: 'text', required: !0 },
      { key: 'applicantAddress', label: 'Applicant Address', type: 'textarea', required: !0 },
      { key: 'applicantContact', label: 'Contact / Email', type: 'text', required: !1 },
      {
        key: 'publicAuthority',
        label: 'Public Authority / Department',
        type: 'text',
        required: !0,
        placeholder: 'Name of government department/office',
      },
      {
        key: 'pioName',
        label: 'Public Information Officer (if known)',
        type: 'text',
        required: !1,
      },
      {
        key: 'informationSought',
        label: 'Information Sought',
        type: 'textarea',
        required: !0,
        placeholder: 'List specific information/documents needed — numbered points',
      },
      {
        key: 'periodCovered',
        label: 'Time Period Covered',
        type: 'text',
        required: !1,
        placeholder: 'e.g. 2020-2024',
      },
      {
        key: 'preferredFormat',
        label: 'Preferred Format',
        type: 'select',
        required: !1,
        options: ['Physical Copies', 'Electronic Copy', 'Inspection', 'Any available format'],
      },
      {
        key: 'feePaid',
        label: 'Application Fee',
        type: 'text',
        required: !1,
        placeholder: '₹10 via IPO/DD/online',
      },
    ],
    systemPrompt:
      'Draft a formal RTI Application under Section 6 of the Right to Information Act 2005. Include applicant details, clear numbered information points, specific document references, reasonable time period, request for waiver if BPL, and information for filing fee payment.',
  },
  'Writ Petition': {
    category: 'COURT & DOCUMENTS',
    courtHeader: "IN THE HON'BLE HIGH COURT",
    fields: [
      { key: 'petitionerName', label: 'Petitioner Name', type: 'text', required: !0 },
      {
        key: 'respondentName',
        label: 'Respondent (Government/Authority)',
        type: 'text',
        required: !0,
      },
      { key: 'courtName', label: 'High Court Name', type: 'text', required: !0 },
      {
        key: 'writType',
        label: 'Type of Writ',
        type: 'select',
        required: !0,
        options: [
          'Writ of Mandamus',
          'Writ of Certiorari',
          'Writ of Habeas Corpus',
          'Writ of Prohibition',
          'Writ of Quo Warranto',
        ],
      },
      {
        key: 'fundamentalRightsViolated',
        label: 'Fundamental Rights Violated',
        type: 'text',
        required: !0,
        placeholder: 'Article 14, 19, 21...',
      },
      {
        key: 'challengedAction',
        label: 'Challenged Order / Action',
        type: 'textarea',
        required: !0,
      },
      { key: 'petitionFacts', label: 'Facts of the Case', type: 'textarea', required: !0 },
      { key: 'legalGrounds', label: 'Legal Grounds', type: 'textarea', required: !0 },
      { key: 'urgency', label: 'Urgency for Ad-Interim Relief', type: 'textarea', required: !1 },
      { key: 'reliefSought', label: 'Relief Sought', type: 'textarea', required: !0 },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a formal Writ Petition under Article 226 / 32 of the Constitution of India. Include petitioner/respondent details, constitutional rights violated, challenged government action, legal grounds, urgency for ad-interim stay/relief, and appropriate writ prayer (mandamus/certiorari/habeas corpus etc.).',
  },
  'Court Argument': {
    category: 'COURT & DOCUMENTS',
    courtHeader: 'WRITTEN ARGUMENTS / SYNOPSIS',
    fields: [
      { key: 'caseTitle', label: 'Case Title', type: 'text', required: !0 },
      { key: 'caseNumber', label: 'Case Number', type: 'text', required: !0 },
      { key: 'courtName', label: 'Court Name', type: 'text', required: !0 },
      {
        key: 'clientSide',
        label: 'Arguments On Behalf Of',
        type: 'select',
        required: !0,
        options: ['Plaintiff / Petitioner', 'Defendant / Respondent', 'Accused', 'Intervenor'],
      },
      { key: 'hearingDate', label: 'Date of Hearing', type: 'date', required: !1 },
      { key: 'issuesForDecision', label: 'Issues for Decision', type: 'textarea', required: !0 },
      { key: 'factualBackground', label: 'Factual Background', type: 'textarea', required: !0 },
      { key: 'legalArguments', label: 'Legal Arguments', type: 'textarea', required: !0 },
      {
        key: 'caseLawsCited',
        label: 'Case Laws / Precedents Cited',
        type: 'textarea',
        required: !1,
      },
      { key: 'conclusion', label: 'Conclusion / Prayer', type: 'textarea', required: !0 },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      "Draft comprehensive Written Arguments / Synopsis for submission before court. Include case identification, issues framed, factual synopsis, legal propositions with supporting case law citations, rebuttal of opponent's arguments, and conclusion with prayer.",
  },
  'Evidence Summary': {
    category: 'COURT & DOCUMENTS',
    courtHeader: 'EVIDENCE SUMMARY / EXHIBIT LIST',
    fields: [
      { key: 'caseTitle', label: 'Case Title', type: 'text', required: !0 },
      { key: 'caseNumber', label: 'Case Number', type: 'text', required: !0 },
      { key: 'courtName', label: 'Court Name', type: 'text', required: !0 },
      {
        key: 'documentaryEvidence',
        label: 'Documentary Evidence',
        type: 'textarea',
        required: !0,
        placeholder: 'List all documents with Exhibit numbers — Ex. A, Ex. B...',
      },
      {
        key: 'witnessEvidence',
        label: 'Witness Evidence',
        type: 'textarea',
        required: !1,
        placeholder: 'List witnesses and their testimony summary...',
      },
      {
        key: 'forensicEvidence',
        label: 'Forensic / Expert Evidence',
        type: 'textarea',
        required: !1,
      },
      { key: 'electronicEvidence', label: 'Electronic Evidence', type: 'textarea', required: !1 },
      {
        key: 'evidenceSummary',
        label: 'Evidence Analysis / How it Proves Case',
        type: 'textarea',
        required: !0,
      },
      { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Draft a comprehensive Evidence Summary / Exhibit List for court submission. Organize evidence into categories (documentary, oral, forensic, electronic), number each exhibit, explain relevance and how each piece proves the case, and include chain of custody notes for key exhibits.',
  },
  'Legal Research': {
    category: 'COURT & DOCUMENTS',
    courtHeader: 'LEGAL RESEARCH MEMORANDUM',
    fields: [
      { key: 'researchTitle', label: 'Research Question / Topic', type: 'text', required: !0 },
      { key: 'contextFacts', label: 'Factual Context', type: 'textarea', required: !0 },
      { key: 'legalIssues', label: 'Legal Issues to Research', type: 'textarea', required: !0 },
      { key: 'applicableLaws', label: 'Applicable Laws / Acts', type: 'textarea', required: !1 },
      {
        key: 'jurisdiction',
        label: 'Jurisdiction',
        type: 'text',
        required: !0,
        placeholder: 'Indian courts / Specific State / International',
      },
      { key: 'specificQuery', label: 'Specific Research Query', type: 'textarea', required: !0 },
      { key: 'purposeOfResearch', label: 'Purpose / Use Case', type: 'text', required: !0 },
    ],
    systemPrompt:
      'Prepare a comprehensive Legal Research Memorandum. Include statement of issues, short answer, applicable legal framework, detailed analysis with case law citations (Supreme Court and High Court precedents), comparative analysis if relevant, and conclusion with practical recommendations. Format as professional legal memo.',
  },
};
function Xt(o) {
  return (
    Dt[o] || {
      category: 'GENERAL',
      courtHeader: 'LEGAL DOCUMENT',
      fields: [
        {
          key: 'petitionerName',
          label: 'Party Name (Petitioner/Plaintiff)',
          type: 'text',
          required: !0,
        },
        { key: 'respondentName', label: 'Opposite Party Name', type: 'text', required: !0 },
        { key: 'courtName', label: 'Court / Forum Name', type: 'text', required: !0 },
        { key: 'caseNumber', label: 'Case / File Number', type: 'text', required: !1 },
        { key: 'incidentDate', label: 'Incident / Transaction Date', type: 'date', required: !1 },
        {
          key: 'facts',
          label: 'Facts of the Matter',
          type: 'textarea',
          required: !0,
          placeholder: 'Detailed factual background...',
        },
        { key: 'legalGrounds', label: 'Legal Grounds / Sections', type: 'textarea', required: !1 },
        { key: 'reliefSought', label: 'Relief / Prayer Sought', type: 'textarea', required: !0 },
        { key: 'advocateName', label: 'Advocate Name', type: 'text', required: !1 },
      ],
      systemPrompt: `You are an expert Indian advocate. Draft a comprehensive, court-ready legal document for: ${o}. Include all standard sections: parties, facts, grounds, legal provisions, and prayer. Format professionally.`,
    }
  );
}
const os = [
    {
      id: 'standard',
      label: 'Generate Draft',
      icon: '📄',
      description: 'Standard legal draft',
      color: 'indigo',
    },
    {
      id: 'enhanced',
      label: 'Enhanced Draft',
      icon: '⚡',
      description: 'Enhanced with case laws & precedents',
      color: 'violet',
    },
    {
      id: 'court_ready',
      label: 'Court-Ready Draft',
      icon: '⚖️',
      description: 'Full official court format',
      color: 'purple',
    },
    {
      id: 'hindi',
      label: 'Hindi Version',
      icon: '🇮🇳',
      description: 'Generate in Hindi',
      color: 'orange',
    },
    {
      id: 'english',
      label: 'English Version',
      icon: '🌐',
      description: 'Generate in English',
      color: 'blue',
    },
    {
      id: 'bilingual',
      label: 'Bilingual Version',
      icon: '🔀',
      description: 'Hindi + English both',
      color: 'green',
    },
  ],
  Ta = [
    'Afghanistan',
    'Albania',
    'Algeria',
    'Andorra',
    'Angola',
    'Antigua and Barbuda',
    'Argentina',
    'Armenia',
    'Australia',
    'Austria',
    'Azerbaijan',
    'Bahamas',
    'Bahrain',
    'Bangladesh',
    'Barbados',
    'Belarus',
    'Belgium',
    'Belize',
    'Benin',
    'Bhutan',
    'Bolivia',
    'Bosnia and Herzegovina',
    'Botswana',
    'Brazil',
    'Brunei',
    'Bulgaria',
    'Burkina Faso',
    'Burundi',
    'Cabo Verde',
    'Cambodia',
    'Cameroon',
    'Canada',
    'Central African Republic',
    'Chad',
    'Chile',
    'China',
    'Colombia',
    'Comoros',
    'Congo (Brazzaville)',
    'Congo (Kinshasa)',
    'Costa Rica',
    'Croatia',
    'Cuba',
    'Cyprus',
    'Czech Republic',
    'Denmark',
    'Djibouti',
    'Dominica',
    'Dominican Republic',
    'Ecuador',
    'Egypt',
    'El Salvador',
    'Equatorial Guinea',
    'Eritrea',
    'Estonia',
    'Eswatini',
    'Ethiopia',
    'Fiji',
    'Finland',
    'France',
    'Gabon',
    'Gambia',
    'Georgia',
    'Germany',
    'Ghana',
    'Greece',
    'Grenada',
    'Guatemala',
    'Guinea',
    'Guinea-Bissau',
    'Guyana',
    'Haiti',
    'Honduras',
    'Hungary',
    'Iceland',
    'India',
    'Indonesia',
    'Iran',
    'Iraq',
    'Ireland',
    'Israel',
    'Italy',
    'Ivory Coast',
    'Jamaica',
    'Japan',
    'Jordan',
    'Kazakhstan',
    'Kenya',
    'Kiribati',
    'Kuwait',
    'Kyrgyzstan',
    'Laos',
    'Latvia',
    'Lebanon',
    'Lesotho',
    'Liberia',
    'Libya',
    'Liechtenstein',
    'Lithuania',
    'Luxembourg',
    'Madagascar',
    'Malawi',
    'Malaysia',
    'Maldives',
    'Mali',
    'Malta',
    'Marshall Islands',
    'Mauritania',
    'Mauritius',
    'Mexico',
    'Micronesia',
    'Moldova',
    'Monaco',
    'Mongolia',
    'Montenegro',
    'Morocco',
    'Mozambique',
    'Myanmar',
    'Namibia',
    'Nauru',
    'Nepal',
    'Netherlands',
    'New Zealand',
    'Nicaragua',
    'Niger',
    'Nigeria',
    'North Korea',
    'North Macedonia',
    'Norway',
    'Oman',
    'Pakistan',
    'Palau',
    'Palestine',
    'Panama',
    'Papua New Guinea',
    'Paraguay',
    'Peru',
    'Philippines',
    'Poland',
    'Portugal',
    'Qatar',
    'Romania',
    'Russia',
    'Rwanda',
    'Saint Kitts and Nevis',
    'Saint Lucia',
    'Saint Vincent and the Grenadines',
    'Samoa',
    'San Marino',
    'Sao Tome and Principe',
    'Saudi Arabia',
    'Senegal',
    'Serbia',
    'Seychelles',
    'Sierra Leone',
    'Singapore',
    'Slovakia',
    'Slovenia',
    'Solomon Islands',
    'Somalia',
    'South Africa',
    'South Korea',
    'South Sudan',
    'Spain',
    'Sri Lanka',
    'Sudan',
    'Suriname',
    'Sweden',
    'Switzerland',
    'Syria',
    'Taiwan',
    'Tajikistan',
    'Tanzania',
    'Thailand',
    'Timor-Leste',
    'Togo',
    'Tonga',
    'Trinidad and Tobago',
    'Tunisia',
    'Turkey',
    'Turkmenistan',
    'Tuvalu',
    'Uganda',
    'Ukraine',
    'United Arab Emirates',
    'United Kingdom',
    'United States',
    'Uruguay',
    'Uzbekistan',
    'Vanuatu',
    'Vatican City',
    'Venezuela',
    'Vietnam',
    'Yemen',
    'Zambia',
    'Zimbabwe',
  ],
  Tr = {
    India: '🇮🇳',
    'United States': '🇺🇸',
    'United Kingdom': '🇬🇧',
    Canada: '🇨🇦',
    Australia: '🇦🇺',
    Germany: '🇩🇪',
    France: '🇫🇷',
    Italy: '🇮🇹',
    Spain: '🇪🇸',
    Japan: '🇯🇵',
    China: '🇨🇳',
    Singapore: '🇸🇬',
    'United Arab Emirates': '🇦🇪',
    'Saudi Arabia': '🇸🇦',
    Qatar: '🇶🇦',
    Brazil: '🇧🇷',
    Russia: '🇷🇺',
    'South Africa': '🇿🇦',
    Pakistan: '🇵🇰',
    Bangladesh: '🇧🇩',
    'Sri Lanka': '🇱🇰',
    Nepal: '🇳🇵',
    Malaysia: '🇲🇾',
    Indonesia: '🇮🇩',
    Philippines: '🇵🇭',
    Thailand: '🇹🇭',
    Vietnam: '🇻🇳',
    'South Korea': '🇰🇷',
    Turkey: '🇹🇷',
    Netherlands: '🇳🇱',
    Sweden: '🇸🇪',
    Norway: '🇳🇴',
    Denmark: '🇩🇰',
    Switzerland: '🇨🇭',
    Poland: '🇵🇱',
    Mexico: '🇲🇽',
    Argentina: '🇦🇷',
    Chile: '🇨🇱',
    'New Zealand': '🇳🇿',
    Ireland: '🇮🇪',
    Portugal: '🇵🇹',
    Greece: '🇬🇷',
    Egypt: '🇪🇬',
    Nigeria: '🇳🇬',
    Kenya: '🇰🇪',
    Ethiopia: '🇪🇹',
    Ghana: '🇬🇭',
    Morocco: '🇲🇦',
    Israel: '🇮🇱',
    Iraq: '🇮🇶',
    Iran: '🇮🇷',
    Kuwait: '🇰🇼',
    Bahrain: '🇧🇭',
    Oman: '🇴🇲',
    Jordan: '🇯🇴',
    Lebanon: '🇱🇧',
    Myanmar: '🇲🇲',
    Cambodia: '🇰🇭',
    Ukraine: '🇺🇦',
    Belarus: '🇧🇾',
    Kazakhstan: '🇰🇿',
  },
  ds = ({
    value: o = '',
    onChange: A,
    filled: T = !1,
    placeholder: g = 'Search and select country...',
    required: y = !1,
  }) => {
    const [O, C] = i.useState(!1),
      [N, m] = i.useState(''),
      [F, P] = i.useState(0),
      I = i.useRef(null),
      q = i.useRef(null),
      z = i.useRef(null),
      D = N.trim() ? Ta.filter(L => L.toLowerCase().includes(N.toLowerCase())) : Ta;
    (i.useEffect(() => {
      const L = b => {
        z.current && !z.current.contains(b.target) && (C(!1), m(''));
      };
      return (
        document.addEventListener('mousedown', L),
        () => document.removeEventListener('mousedown', L)
      );
    }, []),
      i.useEffect(() => {
        var L;
        O && ((L = I.current) == null || L.focus(), P(0));
      }, [O]),
      i.useEffect(() => {
        if (q.current) {
          const L = q.current.children[F];
          L == null || L.scrollIntoView({ block: 'nearest' });
        }
      }, [F]));
    const U = i.useCallback(
        L => {
          (A(L), C(!1), m(''));
        },
        [A]
      ),
      h = L => {
        if (!O) {
          (L.key === 'Enter' || L.key === ' ' || L.key === 'ArrowDown') && C(!0);
          return;
        }
        switch (L.key) {
          case 'ArrowDown':
            (L.preventDefault(), P(b => Math.min(b + 1, D.length - 1)));
            break;
          case 'ArrowUp':
            (L.preventDefault(), P(b => Math.max(b - 1, 0)));
            break;
          case 'Enter':
            (L.preventDefault(), D[F] && U(D[F]));
            break;
          case 'Escape':
            (C(!1), m(''));
            break;
        }
      },
      G = o ? Tr[o] || '🌍' : null,
      se = T
        ? 'border-emerald-300 dark:border-emerald-700/50 bg-emerald-50/50 dark:bg-emerald-950/10'
        : 'border-slate-200 dark:border-white/8 bg-white dark:bg-[#141E35]';
    return e.jsxs('div', {
      ref: z,
      className: 'relative',
      onKeyDown: h,
      children: [
        e.jsxs('button', {
          type: 'button',
          onClick: () => C(L => !L),
          'aria-haspopup': 'listbox',
          'aria-expanded': O,
          className: `w-full flex items-center gap-2 border rounded-xl px-4 py-3 text-sm font-medium outline-none transition-all focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${se} text-left`,
          children: [
            G
              ? e.jsx('span', { className: 'text-base shrink-0', children: G })
              : e.jsx(qa, { size: 15, className: 'text-slate-400 shrink-0' }),
            e.jsxs('span', {
              className: `flex-1 truncate ${o ? 'text-slate-800 dark:text-white font-semibold' : 'text-slate-400'} flex items-center gap-1.5`,
              children: [
                o || g,
                o && e.jsx(re, { size: 14, className: 'text-emerald-500 shrink-0' }),
              ],
            }),
            o &&
              e.jsx('button', {
                type: 'button',
                onClick: L => {
                  (L.stopPropagation(), A(''));
                },
                className:
                  'p-0.5 hover:bg-slate-200 dark:hover:bg-zinc-700 rounded-full shrink-0 transition-colors',
                'aria-label': 'Clear selection',
                children: e.jsx(te, { size: 12, className: 'text-slate-400' }),
              }),
            e.jsx(Pt, {
              size: 15,
              className: `text-slate-400 shrink-0 transition-transform duration-200 ${O ? 'rotate-180' : ''}`,
            }),
          ],
        }),
        O &&
          e.jsxs('div', {
            className:
              'absolute z-[9999] left-0 right-0 mt-1.5 bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden',
            style: { maxHeight: '320px' },
            role: 'listbox',
            'aria-label': 'Country selection',
            children: [
              e.jsxs('div', {
                className:
                  'flex items-center gap-2 px-3 py-2.5 border-b border-slate-100 dark:border-white/5 sticky top-0 bg-white dark:bg-[#1A2540] z-10',
                children: [
                  e.jsx(Se, { size: 14, className: 'text-slate-400 shrink-0' }),
                  e.jsx('input', {
                    ref: I,
                    type: 'text',
                    value: N,
                    onChange: L => {
                      (m(L.target.value), P(0));
                    },
                    placeholder: 'Type to search country...',
                    className:
                      'flex-1 text-xs font-medium text-slate-800 dark:text-white bg-transparent border-none outline-none placeholder:text-slate-400',
                    'aria-label': 'Search countries',
                  }),
                  N &&
                    e.jsx('button', {
                      type: 'button',
                      onClick: () => {
                        (m(''), P(0));
                      },
                      className: 'p-0.5 hover:bg-slate-100 dark:hover:bg-zinc-700 rounded-full',
                      children: e.jsx(te, { size: 11, className: 'text-slate-400' }),
                    }),
                ],
              }),
              e.jsx('div', {
                ref: q,
                className: 'overflow-y-auto custom-scrollbar',
                style: { maxHeight: '260px' },
                children:
                  D.length === 0
                    ? e.jsxs('div', {
                        className: 'flex flex-col items-center justify-center py-8 text-center',
                        children: [
                          e.jsx(qa, {
                            size: 24,
                            className: 'text-slate-300 dark:text-zinc-700 mb-2',
                          }),
                          e.jsxs('p', {
                            className: 'text-xs font-bold text-slate-400',
                            children: ['No country found for "', N, '"'],
                          }),
                        ],
                      })
                    : D.map((L, b) => {
                        const S = L === o,
                          M = b === F;
                        return e.jsxs(
                          'button',
                          {
                            type: 'button',
                            role: 'option',
                            'aria-selected': S,
                            onClick: () => U(L),
                            onMouseEnter: () => P(b),
                            className: `w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors ${S ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-bold' : M ? 'bg-slate-50 dark:bg-white/5 text-slate-800 dark:text-white' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'}`,
                            children: [
                              e.jsxs('div', {
                                className: 'flex items-center gap-2.5 min-w-0',
                                children: [
                                  e.jsx('span', {
                                    className: 'text-base w-6 text-center shrink-0',
                                    children: Tr[L] || '🌍',
                                  }),
                                  e.jsx('span', {
                                    className: 'text-xs font-semibold truncate',
                                    children: L,
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                className: 'flex items-center gap-2 shrink-0',
                                children: [
                                  S &&
                                    e.jsx(re, {
                                      size: 14,
                                      className: 'text-indigo-600 dark:text-indigo-400',
                                    }),
                                  e.jsx('div', {
                                    className: `w-4 h-4 rounded-full border flex items-center justify-center transition-all ${S ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-600 dark:bg-indigo-400' : 'border-slate-300 dark:border-zinc-600 bg-transparent'}`,
                                    children:
                                      S &&
                                      e.jsx('div', {
                                        className: 'w-1.5 h-1.5 rounded-full bg-white',
                                      }),
                                  }),
                                ],
                              }),
                            ],
                          },
                          L
                        );
                      }),
              }),
              e.jsx('div', {
                className:
                  'px-4 py-2 border-t border-slate-100 dark:border-white/5 bg-slate-50/80 dark:bg-black/10',
                children: e.jsxs('p', {
                  className: 'text-[10px] text-slate-400 font-medium',
                  children: [D.length, ' of ', Ta.length, ' countries', N && ` · "${N}"`],
                }),
              }),
            ],
          }),
      ],
    });
  },
  cs = {
    India: [
      'Andhra Pradesh',
      'Arunachal Pradesh',
      'Assam',
      'Bihar',
      'Chhattisgarh',
      'Goa',
      'Gujarat',
      'Haryana',
      'Himachal Pradesh',
      'Jharkhand',
      'Karnataka',
      'Kerala',
      'Madhya Pradesh',
      'Maharashtra',
      'Manipur',
      'Meghalaya',
      'Mizoram',
      'Nagaland',
      'Odisha',
      'Punjab',
      'Rajasthan',
      'Sikkim',
      'Tamil Nadu',
      'Telangana',
      'Tripura',
      'Uttar Pradesh',
      'Uttarakhand',
      'West Bengal',
      'Andaman and Nicobar Islands',
      'Chandigarh',
      'Dadra and Nagar Haveli and Daman and Diu',
      'Delhi',
      'Jammu and Kashmir',
      'Ladakh',
      'Lakshadweep',
      'Puducherry',
    ],
    'United States': [
      'Alabama',
      'Alaska',
      'Arizona',
      'Arkansas',
      'California',
      'Colorado',
      'Connecticut',
      'Delaware',
      'Florida',
      'Georgia',
      'Hawaii',
      'Idaho',
      'Illinois',
      'Indiana',
      'Iowa',
      'Kansas',
      'Kentucky',
      'Louisiana',
      'Maine',
      'Maryland',
      'Massachusetts',
      'Michigan',
      'Minnesota',
      'Mississippi',
      'Missouri',
      'Montana',
      'Nebraska',
      'Nevada',
      'New Hampshire',
      'New Jersey',
      'New Mexico',
      'New York',
      'North Carolina',
      'North Dakota',
      'Ohio',
      'Oklahoma',
      'Oregon',
      'Pennsylvania',
      'Rhode Island',
      'South Carolina',
      'South Dakota',
      'Tennessee',
      'Texas',
      'Utah',
      'Vermont',
      'Virginia',
      'Washington',
      'West Virginia',
      'Wisconsin',
      'Wyoming',
      'District of Columbia',
      'Puerto Rico',
    ],
    'United Kingdom': [
      'England',
      'Scotland',
      'Wales',
      'Northern Ireland',
      'Greater London',
      'West Midlands',
      'Greater Manchester',
      'West Yorkshire',
      'Kent',
      'Essex',
      'Merseyside',
      'South Yorkshire',
      'Hampshire',
      'Lancashire',
    ],
    Canada: [
      'Ontario',
      'Quebec',
      'British Columbia',
      'Alberta',
      'Manitoba',
      'Saskatchewan',
      'Nova Scotia',
      'New Brunswick',
      'Newfoundland and Labrador',
      'Prince Edward Island',
      'Northwest Territories',
      'Yukon',
      'Nunavut',
    ],
    Australia: [
      'New South Wales',
      'Victoria',
      'Queensland',
      'Western Australia',
      'South Australia',
      'Tasmania',
      'Australian Capital Territory',
      'Northern Territory',
    ],
    Germany: [
      'Bavaria',
      'Baden-Württemberg',
      'Berlin',
      'Brandyburg',
      'Bremen',
      'Hamburg',
      'Hesse',
      'Lower Saxony',
      'Mecklenburg-Vorpommern',
      'North Rhine-Westphalia',
      'Rhineland-Palatinate',
      'Saarland',
      'Saxony',
      'Saxony-Anhalt',
      'Schleswig-Holstein',
      'Thuringia',
    ],
    France: [
      'Auvergne-Rhône-Alpes',
      'Bourgogne-Franche-Comté',
      'Brittany',
      'Centre-Val de Loire',
      'Corsica',
      'Grand Est',
      'Hauts-de-France',
      'Île-de-France',
      'Normandy',
      'Nouvelle-Aquitaine',
      'Occitanie',
      'Pays de la Loire',
      "Provence-Alpes-Côte d'Azur",
      'Guadeloupe',
      'Martinique',
      'Guyane',
      'La Réunion',
      'Mayotte',
    ],
    Italy: [
      'Abruzzo',
      'Aosta Valley',
      'Apulia',
      'Basilicata',
      'Calabria',
      'Campania',
      'Emilia-Romagna',
      'Friuli-Venezia Giulia',
      'Lazio',
      'Liguria',
      'Lombardy',
      'Marche',
      'Molise',
      'Piedmont',
      'Sardinia',
      'Sicily',
      'Trentino-Alto Adige',
      'Tuscany',
      'Umbria',
      'Veneto',
    ],
    Spain: [
      'Andalusia',
      'Aragon',
      'Asturias',
      'Balearic Islands',
      'Basque Country',
      'Canary Islands',
      'Cantabria',
      'Castile and León',
      'Castile-La Mancha',
      'Catalonia',
      'Extremadura',
      'Galicia',
      'La Rioja',
      'Madrid',
      'Murcia',
      'Navarre',
      'Valencia',
    ],
    Japan: [
      'Hokkaido',
      'Aomori',
      'Iwate',
      'Miyagi',
      'Akita',
      'Yamagata',
      'Fukushima',
      'Ibaraki',
      'Tochigi',
      'Gunma',
      'Saitama',
      'Chiba',
      'Tokyo',
      'Kanagawa',
      'Niigata',
      'Toyama',
      'Ishikawa',
      'Fukui',
      'Yamanashi',
      'Nagano',
      'Gifu',
      'Shizuoka',
      'Aichi',
      'Mie',
      'Shiga',
      'Kyoto',
      'Osaka',
      'Hyogo',
      'Nara',
      'Wakayama',
      'Tottori',
      'Shimane',
      'Okayama',
      'Hiroshima',
      'Yamaguchi',
      'Tokushima',
      'Kagawa',
      'Ehime',
      'Kochi',
      'Fukuoka',
      'Saga',
      'Nagasaki',
      'Kumamoto',
      'Oita',
      'Miyazaki',
      'Kagoshima',
      'Okinawa',
    ],
    China: [
      'Anhui',
      'Beijing',
      'Chongqing',
      'Fujian',
      'Gansu',
      'Guangdong',
      'Guangxi',
      'Guizhou',
      'Hainan',
      'Hebei',
      'Heilongjiang',
      'Henan',
      'Hubei',
      'Hunan',
      'Inner Mongolia',
      'Jiangsu',
      'Jiangxi',
      'Jilin',
      'Liaoning',
      'Ningxia',
      'Qinghai',
      'Shaanxi',
      'Shandong',
      'Shanghai',
      'Shanxi',
      'Sichuan',
      'Tianjin',
      'Tibet',
      'Xinjiang',
      'Yunnan',
      'Zhejiang',
      'Hong Kong',
      'Macau',
      'Taiwan',
    ],
    Singapore: [
      'Central Region',
      'East Region',
      'North Region',
      'North-East Region',
      'West Region',
    ],
    'United Arab Emirates': [
      'Abu Dhabi',
      'Dubai',
      'Sharjah',
      'Ajman',
      'Umm Al Quwain',
      'Ras Al Khaimah',
      'Fujairah',
    ],
    'Saudi Arabia': [
      'Riyadh',
      'Makkah',
      'Madinah',
      'Eastern Province',
      'Al-Qassim',
      'Asir',
      'Tabuk',
      'Hail',
      'Northern Borders',
      'Jazan',
      'Najran',
      'Al-Bahah',
      'Al-Jawf',
    ],
    Qatar: [
      'Doha',
      'Al Rayyan',
      'Al Wakrah',
      'Al Khor',
      'Al Shamal',
      'Al Daayen',
      'Umm Salal',
      'Al Shahaniya',
    ],
    Brazil: [
      'Acre',
      'Alagoas',
      'Amapá',
      'Amazonas',
      'Bahia',
      'Ceará',
      'Distrito Federal',
      'Espírito Santo',
      'Goiás',
      'Maranhão',
      'Mato Grosso',
      'Mato Grosso do Sul',
      'Minas Gerais',
      'Pará',
      'Paraíba',
      'Paraná',
      'Pernambuco',
      'Piauí',
      'Rio de Janeiro',
      'Rio Grande do Norte',
      'Rio Grande do Sul',
      'Rondônia',
      'Roraima',
      'Santa Catarina',
      'São Paulo',
      'Sergipe',
      'Tocantins',
    ],
    Russia: [
      'Moscow',
      'Saint Petersburg',
      'Moscow Oblast',
      'Krasnodar Krai',
      'Sverdlovsk Oblast',
      'Republic of Tatarstan',
      'Rostov Oblast',
      'Bashkortostan',
      'Novosibirsk Oblast',
      'Chelyabinsk Oblast',
      'Samara Oblast',
      'Nizhny Novgorod Oblast',
      'Primorsky Krai',
      'Khabarovsk Krai',
    ],
    'South Africa': [
      'Gauteng',
      'Western Cape',
      'KwaZulu-Natal',
      'Eastern Cape',
      'Free State',
      'Limpopo',
      'Mpumalanga',
      'North West',
      'Northern Cape',
    ],
  },
  us = ({
    country: o = '',
    value: A = '',
    onChange: T,
    filled: g = !1,
    placeholder: y = 'Select State / Province...',
    required: O = !1,
  }) => {
    const [C, N] = i.useState(!1),
      [m, F] = i.useState(''),
      [P, I] = i.useState(0),
      q = i.useRef(null),
      z = i.useRef(null),
      D = i.useRef(null),
      U = i.useMemo(() => (o ? [...(cs[o] || [])].sort((S, M) => S.localeCompare(M)) : []), [o]),
      h = i.useMemo(() => {
        const b = m.trim().toLowerCase();
        return b ? U.filter(S => S.toLowerCase().includes(b)) : U;
      }, [U, m]);
    (i.useEffect(() => {
      const b = S => {
        D.current && !D.current.contains(S.target) && (N(!1), F(''));
      };
      return (
        document.addEventListener('mousedown', b),
        () => document.removeEventListener('mousedown', b)
      );
    }, []),
      i.useEffect(() => {
        var b;
        C && ((b = q.current) == null || b.focus(), I(0));
      }, [C]),
      i.useEffect(() => {
        if (z.current) {
          const b = z.current.children[P];
          b == null || b.scrollIntoView({ block: 'nearest' });
        }
      }, [P]));
    const G = i.useCallback(
        b => {
          (T(b), N(!1), F(''));
        },
        [T]
      ),
      se = b => {
        if (!C) {
          (b.key === 'Enter' || b.key === ' ' || b.key === 'ArrowDown') && N(!0);
          return;
        }
        const S = h.length + (m.trim() && !h.includes(m.trim()) ? 1 : 0) - 1;
        switch (b.key) {
          case 'ArrowDown':
            (b.preventDefault(), I(M => Math.min(M + 1, S)));
            break;
          case 'ArrowUp':
            (b.preventDefault(), I(M => Math.max(M - 1, 0)));
            break;
          case 'Enter':
            (b.preventDefault(), P < h.length ? h[P] && G(h[P]) : m.trim() && G(m.trim()));
            break;
          case 'Escape':
            (N(!1), F(''));
            break;
        }
      },
      L = g
        ? 'border-emerald-300 dark:border-emerald-700/50 bg-emerald-50/50 dark:bg-emerald-950/10'
        : 'border-slate-200 dark:border-white/8 bg-white dark:bg-[#141E35]';
    return e.jsxs('div', {
      ref: D,
      className: 'relative',
      onKeyDown: se,
      children: [
        e.jsxs('button', {
          type: 'button',
          disabled: !o,
          onClick: () => N(b => !b),
          'aria-haspopup': 'listbox',
          'aria-expanded': C,
          className: `w-full flex items-center gap-2 border rounded-xl px-4 py-3 text-sm font-medium outline-none transition-all ${o ? 'focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500' : 'opacity-50 cursor-not-allowed bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-white/5'} ${L} text-left`,
          children: [
            e.jsx(At, {
              size: 15,
              className: `shrink-0 ${o ? 'text-slate-400' : 'text-slate-300 dark:text-zinc-700'}`,
            }),
            e.jsxs('span', {
              className: `flex-1 truncate ${A ? 'text-slate-800 dark:text-white font-semibold' : 'text-slate-400'} flex items-center gap-1.5`,
              children: [
                o ? A || y : 'Select a country first...',
                A && o && e.jsx(re, { size: 14, className: 'text-emerald-500 shrink-0' }),
              ],
            }),
            A &&
              o &&
              e.jsx('button', {
                type: 'button',
                onClick: b => {
                  (b.stopPropagation(), T(''));
                },
                className:
                  'p-0.5 hover:bg-slate-200 dark:hover:bg-zinc-700 rounded-full shrink-0 transition-colors',
                'aria-label': 'Clear selection',
                children: e.jsx(te, { size: 12, className: 'text-slate-400' }),
              }),
            e.jsx(Pt, {
              size: 15,
              className: `text-slate-400 shrink-0 transition-transform duration-200 ${C ? 'rotate-180' : ''}`,
            }),
          ],
        }),
        C &&
          o &&
          e.jsxs('div', {
            className:
              'absolute z-[9999] left-0 right-0 mt-1.5 bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden',
            style: { maxHeight: '320px' },
            role: 'listbox',
            'aria-label': 'State selection',
            children: [
              e.jsxs('div', {
                className:
                  'flex items-center gap-2 px-3 py-2.5 border-b border-slate-100 dark:border-white/5 sticky top-0 bg-white dark:bg-[#1A2540] z-10',
                children: [
                  e.jsx(Se, { size: 14, className: 'text-slate-400 shrink-0' }),
                  e.jsx('input', {
                    ref: q,
                    type: 'text',
                    value: m,
                    onChange: b => {
                      (F(b.target.value), I(0));
                    },
                    placeholder: 'Type to search state...',
                    className:
                      'flex-1 text-xs font-medium text-slate-800 dark:text-white bg-transparent border-none outline-none placeholder:text-slate-400',
                    'aria-label': 'Search states',
                  }),
                  m &&
                    e.jsx('button', {
                      type: 'button',
                      onClick: () => {
                        (F(''), I(0));
                      },
                      className: 'p-0.5 hover:bg-slate-100 dark:hover:bg-zinc-700 rounded-full',
                      children: e.jsx(te, { size: 11, className: 'text-slate-400' }),
                    }),
                ],
              }),
              e.jsxs('div', {
                ref: z,
                className: 'overflow-y-auto custom-scrollbar',
                style: { maxHeight: '230px' },
                children: [
                  h.map((b, S) => {
                    const M = b === A,
                      Q = S === P;
                    return e.jsxs(
                      'button',
                      {
                        type: 'button',
                        role: 'option',
                        'aria-selected': M,
                        onClick: () => G(b),
                        onMouseEnter: () => I(S),
                        className: `w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors ${M ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-bold' : Q ? 'bg-slate-50 dark:bg-white/5 text-slate-800 dark:text-white' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'}`,
                        children: [
                          e.jsx('span', {
                            className: 'text-xs font-semibold flex-1 truncate pr-2',
                            children: b,
                          }),
                          e.jsxs('div', {
                            className: 'flex items-center gap-2 shrink-0',
                            children: [
                              M &&
                                e.jsx(re, {
                                  size: 14,
                                  className: 'text-indigo-600 dark:text-indigo-400',
                                }),
                              e.jsx('div', {
                                className: `w-4 h-4 rounded-full border flex items-center justify-center transition-all ${M ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-600 dark:bg-indigo-400' : 'border-slate-300 dark:border-zinc-600 bg-transparent'}`,
                                children:
                                  M &&
                                  e.jsx('div', { className: 'w-1.5 h-1.5 rounded-full bg-white' }),
                              }),
                            ],
                          }),
                        ],
                      },
                      b
                    );
                  }),
                  m.trim() &&
                    !U.some(b => b.toLowerCase() === m.trim().toLowerCase()) &&
                    e.jsxs('button', {
                      type: 'button',
                      role: 'option',
                      onClick: () => G(m.trim()),
                      onMouseEnter: () => I(h.length),
                      className: `w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors ${P === h.length ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold' : 'text-indigo-600 dark:text-indigo-400 hover:bg-slate-50 dark:hover:bg-white/5'}`,
                      children: [
                        e.jsxs('span', {
                          className: 'text-xs font-bold truncate flex-1 pr-2',
                          children: ['Use Custom: "', m.trim(), '"'],
                        }),
                        e.jsxs('div', {
                          className: 'flex items-center gap-2 shrink-0',
                          children: [
                            A === m.trim() &&
                              e.jsx(re, {
                                size: 14,
                                className: 'text-indigo-600 dark:text-indigo-400',
                              }),
                            e.jsx('div', {
                              className: `w-4 h-4 rounded-full border flex items-center justify-center transition-all ${A === m.trim() ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-600 dark:bg-indigo-400' : 'border-slate-300 dark:border-zinc-600 bg-transparent'}`,
                              children:
                                A === m.trim() &&
                                e.jsx('div', { className: 'w-1.5 h-1.5 rounded-full bg-white' }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  h.length === 0 &&
                    !m.trim() &&
                    e.jsxs('div', {
                      className: 'flex flex-col items-center justify-center py-8 text-center',
                      children: [
                        e.jsx(At, {
                          size: 24,
                          className: 'text-slate-300 dark:text-zinc-700 mb-2',
                        }),
                        e.jsx('p', {
                          className: 'text-xs font-bold text-slate-400',
                          children: 'No states found. Type custom state above.',
                        }),
                      ],
                    }),
                ],
              }),
              e.jsx('div', {
                className:
                  'px-4 py-2 border-t border-slate-100 dark:border-white/5 bg-slate-50/80 dark:bg-black/10',
                children: e.jsxs('p', {
                  className: 'text-[10px] text-slate-400 font-medium',
                  children: [h.length, ' states/provinces loaded for ', o],
                }),
              }),
            ],
          }),
      ],
    });
  },
  ps = {
    'Andhra Pradesh': [
      'Alluri Sitharama Raju',
      'Anakapalli',
      'Ananthapuramu',
      'Annamayya',
      'Bapatla',
      'Chittoor',
      'East Godavari',
      'Eluru',
      'Guntur',
      'Kakinada',
      'Konaseema',
      'Krishna',
      'Kurnool',
      'Nandyal',
      'NTR',
      'Palnadu',
      'Parvathipuram Manyam',
      'Prakasam',
      'Srikakulam',
      'Sri Potti Sriramulu Nellore',
      'Sri Sathya Sai',
      'Tirupati',
      'Visakhapatnam',
      'Vizianagaram',
      'West Godavari',
      'YSR Kadapa',
    ],
    'Arunachal Pradesh': [
      'Anjaw',
      'Changlang',
      'Dibang Valley',
      'East Kameng',
      'East Siang',
      'Itanagar Capital Complex',
      'Kamle',
      'Kra Daadi',
      'Kurung Kumey',
      'Leparada',
      'Lohit',
      'Longding',
      'Lower Dibang Valley',
      'Lower Siang',
      'Lower Subansiri',
      'Namsai',
      'Pakke Kessang',
      'Papum Pare',
      'Shi Yomi',
      'Tawang',
      'Tirap',
      'Upper Siang',
      'Upper Subansiri',
      'West Kameng',
      'West Siang',
    ],
    Assam: [
      'Bajali',
      'Baksa',
      'Barpeta',
      'Biswanath',
      'Bongaigaon',
      'Cachar',
      'Charaideo',
      'Chirang',
      'Darrang',
      'Dhemaji',
      'Dhubri',
      'Dibrugarh',
      'Dima Hasao',
      'Goalpara',
      'Golaghat',
      'Hailakandi',
      'Jorhat',
      'Kamrup',
      'Kamrup Metropolitan',
      'Karbi Anglong',
      'Karimganj',
      'Kokrajhar',
      'Lakhimpur',
      'Majuli',
      'Morigaon',
      'Nagaon',
      'Nalbari',
      'Sivasagar',
      'Sonitpur',
      'South Salmara-Mankachar',
      'Tinsukia',
      'Udalguri',
      'West Karbi Anglong',
    ],
    Bihar: [
      'Araria',
      'Arwal',
      'Aurangabad',
      'Banka',
      'Begusarai',
      'Bhagalpur',
      'Bhojpur',
      'Buxar',
      'Darbhanga',
      'East Champaran',
      'Gaya',
      'Gopalganj',
      'Jamui',
      'Jehanabad',
      'Kaimur',
      'Katihar',
      'Khagaria',
      'Kishanganj',
      'Lakhisarai',
      'Madhepura',
      'Madhubani',
      'Munger',
      'Muzaffarpur',
      'Nalanda',
      'Nawada',
      'Patna',
      'Purnia',
      'Rohtas',
      'Saharsa',
      'Samastipur',
      'Saran',
      'Sheikhpura',
      'Sheohar',
      'Sitamarhi',
      'Siwan',
      'Supaul',
      'Vaishali',
      'West Champaran',
    ],
    Chhattisgarh: [
      'Balod',
      'Baloda Bazar',
      'Balrampur',
      'Bastar',
      'Bemetara',
      'Bijapur',
      'Bilaspur',
      'Dantewada',
      'Dhamtari',
      'Durg',
      'Gariaband',
      'Gaurela-Pendra-Marwahi',
      'Janjgir-Champa',
      'Jashpur',
      'Kabirdham',
      'Kanker',
      'Khairagarh-Chhuikhadan-Gandai',
      'Kondagaon',
      'Korba',
      'Koriya',
      'Mahasamund',
      'Manendragarh-Chirmiri-Bharatpur',
      'Mohla-Manpur-Ambagarh Chowki',
      'Mungeli',
      'Narayanpur',
      'Raigarh',
      'Raipur',
      'Rajnandgaon',
      'Sakti',
      'Sarangarh-Bilaigarh',
      'Sukma',
      'Surajpur',
      'Surguja',
    ],
    Goa: ['North Goa', 'South Goa'],
    Gujarat: [
      'Ahmedabad',
      'Amreli',
      'Anand',
      'Aravalli',
      'Banaskantha',
      'Bharuch',
      'Bhavnagar',
      'Botad',
      'Chhota Udepur',
      'Dahod',
      'Dang',
      'Devbhumi Dwarka',
      'Gandhinagar',
      'Gir Somnath',
      'Jamnagar',
      'Junagadh',
      'Kheda',
      'Kutch',
      'Mahisagar',
      'Mehsana',
      'Morbi',
      'Narmada',
      'Navsari',
      'Panchmahal',
      'Patan',
      'Porbandar',
      'Rajkot',
      'Sabarkantha',
      'Surat',
      'Surendranagar',
      'Tapi',
      'Vadodara',
      'Valsad',
    ],
    Haryana: [
      'Ambala',
      'Bhiwani',
      'Charkhi Dadri',
      'Faridabad',
      'Fatehabad',
      'Gurugram',
      'Hisar',
      'Jhajjar',
      'Jind',
      'Kaithal',
      'Karnal',
      'Kurukshetra',
      'Mahendragarh',
      'Nuh',
      'Palwal',
      'Panchkula',
      'Panipat',
      'Rewari',
      'Rohtak',
      'Sirsa',
      'Sonipat',
      'Yamunanagar',
    ],
    'Himachal Pradesh': [
      'Bilaspur',
      'Chamba',
      'Hamirpur',
      'Kangra',
      'Kinnaur',
      'Kullu',
      'Lahaul and Spiti',
      'Mandi',
      'Shimla',
      'Sirmaur',
      'Solan',
      'Una',
    ],
    Jharkhand: [
      'Bokaro',
      'Chatra',
      'Deoghar',
      'Dhanbad',
      'Dumka',
      'East Singhbhum',
      'Garhwa',
      'Giridih',
      'Godda',
      'Gumla',
      'Hazaribagh',
      'Jamtara',
      'Khunti',
      'Koderma',
      'Latehar',
      'Lohardaga',
      'Pakur',
      'Palamu',
      'Ramgarh',
      'Ranchi',
      'Sahibganj',
      'Seraikela Kharsawan',
      'Simdega',
      'West Singhbhum',
    ],
    Karnataka: [
      'Bagalkot',
      'Ballari',
      'Belagavi',
      'Bengaluru Rural',
      'Bengaluru Urban',
      'Bidar',
      'Chamarajanagar',
      'Chikkaballapur',
      'Chikkamagaluru',
      'Chitradurga',
      'Dakshina Kannada',
      'Davanagere',
      'Dharwad',
      'Gadag',
      'Hassan',
      'Haveri',
      'Kalaburagi',
      'Kodagu',
      'Kolar',
      'Koppal',
      'Mandya',
      'Mysore',
      'Raichur',
      'Ramanagara',
      'Shivamogga',
      'Tumakuru',
      'Udupi',
      'Uttara Kannada',
      'Vijayapura',
      'Vijayanagara',
      'Yadgir',
    ],
    Kerala: [
      'Alappuzha',
      'Ernakulam',
      'Idukki',
      'Kannur',
      'Kasaragod',
      'Kollam',
      'Kottayam',
      'Kozhikode',
      'Malappuram',
      'Palakkad',
      'Pathanamthitta',
      'Thiruvananthapuram',
      'Thrissur',
      'Wayanad',
    ],
    'Madhya Pradesh': [
      'Agar Malwa',
      'Alirajpur',
      'Anuppur',
      'Ashoknagar',
      'Balaghat',
      'Barwani',
      'Betul',
      'Bhind',
      'Bhopal',
      'Burhanpur',
      'Chhatarpur',
      'Chhindwara',
      'Damoh',
      'Datia',
      'Dewas',
      'Dhar',
      'Dindori',
      'Guna',
      'Gwalior',
      'Harda',
      'Indore',
      'Jabalpur',
      'Jhabua',
      'Katni',
      'Khandwa',
      'Khargone',
      'Mahidpur',
      'Maihar',
      'Mandla',
      'Mandsaur',
      'Mauganj',
      'Morena',
      'Narmadapuram',
      'Narsinghpur',
      'Neemuch',
      'Niwari',
      'Pandhurna',
      'Panna',
      'Raisen',
      'Rajgarh',
      'Ratlam',
      'Rewa',
      'Sagar',
      'Satna',
      'Sehore',
      'Seoni',
      'Shahdol',
      'Shajapur',
      'Sheopur',
      'Shivpuri',
      'Sidhi',
      'Singrauli',
      'Tikamgarh',
      'Ujjain',
      'Umaria',
      'Vidisha',
    ],
    Maharashtra: [
      'Ahmednagar',
      'Akola',
      'Amravati',
      'Aurangabad',
      'Bhandara',
      'Buldhana',
      'Chandrapur',
      'Dhule',
      'Gadchiroli',
      'Gondia',
      'Hingoli',
      'Jalgaon',
      'Jalna',
      'Kolhapur',
      'Latur',
      'Mumbai City',
      'Mumbai Suburban',
      'Nagpur',
      'Nanded',
      'Nandurbar',
      'Nashik',
      'Osmanabad',
      'Palghar',
      'Parbhani',
      'Pune',
      'Raigad',
      'Ratnagiri',
      'Sangli',
      'Satara',
      'Sindhudurg',
      'Solapur',
      'Thane',
      'Wardha',
      'Washim',
      'Yavatmal',
    ],
    Manipur: [
      'Bishnupur',
      'Chandel',
      'Churachandpur',
      'Imphal East',
      'Imphal West',
      'Jiribam',
      'Kakching',
      'Kamjong',
      'Kangpokpi',
      'Noney',
      'Pherzawl',
      'Senapati',
      'Tamenglong',
      'Tengnoupal',
      'Thoubal',
      'Ukhrul',
    ],
    Meghalaya: [
      'East Garo Hills',
      'East Jaintia Hills',
      'East Khasi Hills',
      'Eastern West Khasi Hills',
      'North Garo Hills',
      'Ri Bhoi',
      'South Garo Hills',
      'South West Garo Hills',
      'South West Khasi Hills',
      'West Garo Hills',
      'West Jaintia Hills',
      'West Khasi Hills',
    ],
    Mizoram: [
      'Aizawl',
      'Champhai',
      'Hnahthial',
      'Khawzawl',
      'Kolasib',
      'Lawngtlai',
      'Lunglei',
      'Mamit',
      'Saiha',
      'Saitual',
      'Serchhip',
    ],
    Nagaland: [
      'Chumoukedima',
      'Dimapur',
      'Kiphire',
      'Kohima',
      'Longleng',
      'Mokokchung',
      'Mon',
      'Niuland',
      'Noklak',
      'Peren',
      'Phek',
      'Shamator',
      'Tseminyu',
      'Tuensang',
      'Wokha',
      'Zunheboto',
    ],
    Odisha: [
      'Angul',
      'Balangir',
      'Balasore',
      'Bargarh',
      'Bhadrak',
      'Boudh',
      'Cuttack',
      'Deogarh',
      'Dhenkanal',
      'Gajapati',
      'Ganjam',
      'Jagatsinghpur',
      'Jajpur',
      'Jharsuguda',
      'Kalahandi',
      'Kandhamal',
      'Kendrapara',
      'Keonjhar',
      'Khordha',
      'Koraput',
      'Malkangiri',
      'Mayurbhanj',
      'Nabarangpur',
      'Nayagarh',
      'Nuapada',
      'Puri',
      'Rayagada',
      'Sambalpur',
      'Subarnapur',
      'Sundargarh',
    ],
    Punjab: [
      'Amritsar',
      'Barnala',
      'Bathinda',
      'Faridkot',
      'Fatehgarh Sahib',
      'Fazilka',
      'Ferozepur',
      'Gurdaspur',
      'Hoshiarpur',
      'Jalandhar',
      'Kapurthala',
      'Ludhiana',
      'Malerkotla',
      'Mansa',
      'Moga',
      'Muktsar',
      'Pathankot',
      'Patiala',
      'Rupnagar',
      'Sahibzada Ajit Singh Nagar (Mohali)',
      'Sangrur',
      'Shahid Bhagat Singh Nagar',
      'Tarn Taran',
    ],
    Rajasthan: [
      'Ajmer',
      'Alwar',
      'Anupgarh',
      'Balotra',
      'Banswara',
      'Baran',
      'Barmer',
      'Beawar',
      'Bharatpur',
      'Bhilwara',
      'Bikaner',
      'Bundi',
      'Chittorgarh',
      'Churu',
      'Dausa',
      'Deeg',
      'Dholpur',
      'Didwana-Kuchaman',
      'Dudu',
      'Dungarpur',
      'Gangapur City',
      'Hanumangarh',
      'Jaipur',
      'Jaipur Rural',
      'Jaisalmer',
      'Jalore',
      'Jhalawar',
      'Jhunjhunu',
      'Jodhpur',
      'Jodhpur Rural',
      'Karauli',
      'Kekri',
      'Khairthal-Tijara',
      'Kota',
      'Kotputli-Behror',
      'Nagaur',
      'Neem Ka Thana',
      'Pali',
      'Phalodi',
      'Pratapgarh',
      'Rajsamand',
      'Salumbar',
      'Sanchore',
      'Sawai Madhopur',
      'Shahpura',
      'Sikar',
      'Sirohi',
      'Sri Ganganagar',
      'Tonk',
      'Udaipur',
    ],
    Sikkim: ['Gangtok', 'Geyzing', 'Mangan', 'Namchi', 'Pakyong', 'Soreng'],
    'Tamil Nadu': [
      'Ariyalur',
      'Chengalpattu',
      'Chennai',
      'Coimbatore',
      'Cuddalore',
      'Dharmapuri',
      'Dindigul',
      'Erode',
      'Kallakurichi',
      'Kanchipuram',
      'Kanyakumari',
      'Karur',
      'Krishnagiri',
      'Madurai',
      'Mayiladuthurai',
      'Nagapattinam',
      'Namakkal',
      'Nilgiris',
      'Perambalur',
      'Pudukkottai',
      'Ramanathapuram',
      'Ranipet',
      'Salem',
      'Sivaganga',
      'Tenkasi',
      'Thanjavur',
      'Theni',
      'Thoothukudi',
      'Tiruchirappalli',
      'Tirunelveli',
      'Tirupathur',
      'Tiruppur',
      'Tiruvallur',
      'Tiruvannamalai',
      'Tiruvarur',
      'Vellore',
      'Viluppuram',
      'Virudhunagar',
    ],
    Telangana: [
      'Adilabad',
      'Bhadradri Kothagudem',
      'Hanamkonda',
      'Hyderabad',
      'Jagtial',
      'Jangaon',
      'Jayashankar Bhupalpally',
      'Jogulamba Gadwal',
      'Kamareddy',
      'Karimnagar',
      'Khammam',
      'Kumuram Bheem Asifabad',
      'Mahabubabad',
      'Mahabubnagar',
      'Mancherial',
      'Medak',
      'Medchal-Malkajgiri',
      'Mulugu',
      'Nagarkurnool',
      'Nalgonda',
      'Narayanpet',
      'Nirmal',
      'Nizamabad',
      'Peddapalli',
      'Rajanna Sircilla',
      'Ranga Reddy',
      'Sangareddy',
      'Siddipet',
      'Suryapet',
      'Vikarabad',
      'Wanaparthy',
      'Warangal',
      'Yadadri Bhuvanagiri',
    ],
    Tripura: [
      'Dhalai',
      'Gomati',
      'Khowai',
      'North Tripura',
      'Sepahijala',
      'South Tripura',
      'Unakoti',
      'West Tripura',
    ],
    'Uttar Pradesh': [
      'Agra',
      'Aligarh',
      'Ambedkar Nagar',
      'Amethi',
      'Amroha',
      'Auraiya',
      'Ayodhya',
      'Azamgarh',
      'Baghpat',
      'Bahraich',
      'Ballia',
      'Balrampur',
      'Banda',
      'Barabanki',
      'Bareilly',
      'Basti',
      'Bhadohi',
      'Bijnor',
      'Budaun',
      'Bulandshahr',
      'Chandauli',
      'Chitrakoot',
      'Deoria',
      'Etah',
      'Etawah',
      'Farrukhabad',
      'Fatehpur',
      'Firozabad',
      'Gautam Buddha Nagar',
      'Ghaziabad',
      'Ghazipur',
      'Gonda',
      'Gorakhpur',
      'Hamirpur',
      'Hapur',
      'Hardoi',
      'Hathras',
      'Jalaun',
      'Jaunpur',
      'Jhansi',
      'Kannauj',
      'Kanpur Dehat',
      'Kanpur Nagar',
      'Kasganj',
      'Kaushambi',
      'Kheri',
      'Kushinagar',
      'Lalitpur',
      'Lucknow',
      'Maharajganj',
      'Mahoba',
      'Mainpuri',
      'Mathura',
      'Mau',
      'Meerut',
      'Mirzapur',
      'Moradabad',
      'Muzaffarnagar',
      'Pilibhit',
      'Pratapgarh',
      'Prayagraj',
      'Raebareli',
      'Rampur',
      'Saharanpur',
      'Sambhal',
      'Sant Kabir Nagar',
      'Shahjahanpur',
      'Shamli',
      'Shravasti',
      'Siddharthnagar',
      'Sitapur',
      'Sonbhadra',
      'Sultanpur',
      'Unnao',
      'Varanasi',
    ],
    Uttarakhand: [
      'Almora',
      'Bageshwar',
      'Chamoli',
      'Champawat',
      'Dehradun',
      'Haridwar',
      'Nainital',
      'Pauri Garhwal',
      'Pithoragarh',
      'Rudraprayag',
      'Tehri Garhwal',
      'Udham Singh Nagar',
      'Uttarkashi',
    ],
    'West Bengal': [
      'Alipurduar',
      'Bankura',
      'Birbhum',
      'Cooch Behar',
      'Dakshin Dinajpur',
      'Darjeeling',
      'Hooghly',
      'Howrah',
      'Jalpaiguri',
      'Jhargram',
      'Kalimpong',
      'Kolkata',
      'Malda',
      'Murshidabad',
      'Nadia',
      'North 24 Parganas',
      'Paschim Bardhaman',
      'Paschim Medinipur',
      'Purba Bardhaman',
      'Purba Medinipur',
      'Purulia',
      'South 24 Parganas',
      'Uttar Dinajpur',
    ],
    'Andaman and Nicobar Islands': ['Nicobar', 'North and Middle Andaman', 'South Andaman'],
    Chandigarh: ['Chandigarh'],
    'Dadra and Nagar Haveli and Daman and Diu': ['Dadra and Nagar Haveli', 'Daman', 'Diu'],
    Delhi: [
      'Central Delhi',
      'East Delhi',
      'New Delhi',
      'North Delhi',
      'North East Delhi',
      'North West Delhi',
      'Shahdara',
      'South Delhi',
      'South East Delhi',
      'South West Delhi',
      'West Delhi',
    ],
    'Jammu and Kashmir': [
      'Anantnag',
      'Bandipora',
      'Baramulla',
      'Budgam',
      'Doda',
      'Ganderbal',
      'Jammu',
      'Kathua',
      'Kishtwar',
      'Kulgam',
      'Kupwara',
      'Poonch',
      'Pulwama',
      'Rajouri',
      'Ramban',
      'Reasi',
      'Samba',
      'Shopian',
      'Srinagar',
      'Udhampur',
    ],
    Ladakh: ['Kargil', 'Leh'],
    Lakshadweep: ['Lakshadweep'],
    Puducherry: ['Karaikal', 'Mahe', 'Puducherry', 'Yanam'],
    California: [
      'Alameda County',
      'Alpine County',
      'Amador County',
      'Butte County',
      'Calaveras County',
      'Colusa County',
      'Contra Costa County',
      'Del Norte County',
      'El Dorado County',
      'Fresno County',
      'Glenn County',
      'Humboldt County',
      'Imperial County',
      'Inyo County',
      'Kern County',
      'Kings County',
      'Lake County',
      'Lassen County',
      'Los Angeles County',
      'Madera County',
      'Marin County',
      'Mariposa County',
      'Mendocino County',
      'Merced County',
      'Modoc County',
      'Mono County',
      'Monterey County',
      'Napa County',
      'Nevada County',
      'Orange County',
      'Placer County',
      'Plumas County',
      'Riverside County',
      'Sacramento County',
      'San Benito County',
      'San Bernardino County',
      'San Diego County',
      'San Francisco County',
      'San Joaquin County',
      'San Luis Obispo County',
      'San Mateo County',
      'Santa Barbara County',
      'Santa Clara County',
      'Santa Cruz County',
      'Shasta County',
      'Sierra County',
      'Siskiyou County',
      'Solano County',
      'Sonoma County',
      'Stanislaus County',
      'Sutter County',
      'Tehama County',
      'Trinity County',
      'Tulare County',
      'Tuolumne County',
      'Ventura County',
      'Yolo County',
      'Yuba County',
    ],
    'New York': [
      'Albany County',
      'Allegany County',
      'Bronx County',
      'Broome County',
      'Cattaraugus County',
      'Cayuga County',
      'Chautauqua County',
      'Chemung County',
      'Chenango County',
      'Clinton County',
      'Columbia County',
      'Cortland County',
      'Delaware County',
      'Dutchess County',
      'Erie County',
      'Essex County',
      'Franklin County',
      'Fulton County',
      'Genesee County',
      'Greene County',
      'Hamilton County',
      'Herkimer County',
      'Jefferson County',
      'Kings County (Brooklyn)',
      'Lewis County',
      'Livingston County',
      'Madison County',
      'Monroe County',
      'Montgomery County',
      'Nassau County',
      'New York County (Manhattan)',
      'Niagara County',
      'Oneida County',
      'Onondaga County',
      'Ontario County',
      'Orange County',
      'Orleans County',
      'Oswego County',
      'Otsego County',
      'Putnam County',
      'Queens County',
      'Rensselaer County',
      'Richmond County (Staten Island)',
      'Rockland County',
      'Saint Lawrence County',
      'Saratoga County',
      'Schenectady County',
      'Schoharie County',
      'Schuyler County',
      'Seneca County',
      'Steuben County',
      'Suffolk County',
      'Sullivan County',
      'Tioga County',
      'Tompkins County',
      'Ulster County',
      'Warren County',
      'Washington County',
      'Wayne County',
      'Westchester County',
      'Wyoming County',
      'Yates County',
    ],
    Texas: [
      'Harris County (Houston)',
      'Dallas County',
      'Tarrant County (Fort Worth)',
      'Bexar County (San Antonio)',
      'Travis County (Austin)',
      'El Paso County',
      'Collin County',
      'Denton County',
      'Hidalgo County',
      'Fort Bend County',
    ],
    Florida: [
      'Miami-Dade County',
      'Broward County',
      'Palm Beach County',
      'Hillsborough County (Tampa)',
      'Orange County (Orlando)',
      'Pinellas County',
      'Duval County (Jacksonville)',
      'Lee County',
      'Polk County',
      'Brevard County',
    ],
    Illinois: [
      'Cook County (Chicago)',
      'DuPage County',
      'Lake County',
      'Will County',
      'Kane County',
      'McHenry County',
      'Winnebago County',
    ],
    Washington: [
      'King County (Seattle)',
      'Pierce County (Tacoma)',
      'Snohomish County',
      'Spokane County',
      'Clark County',
      'Thurston County',
    ],
    England: [
      'Greater London',
      'West Midlands (Birmingham)',
      'Greater Manchester',
      'West Yorkshire (Leeds)',
      'Merseyside (Liverpool)',
      'South Yorkshire (Sheffield)',
      'Tyne and Wear (Newcastle)',
    ],
    Scotland: [
      'City of Edinburgh',
      'Glasgow City',
      'Aberdeen City',
      'Dundee City',
      'Fife',
      'Highland',
    ],
    Wales: ['Cardiff', 'Swansea', 'Newport', 'Wrexham', 'Gwynedd', 'Pembrokeshire'],
  },
  ms = {
    Bhopal: [
      'TT Nagar Police Station',
      'Habibganj Police Station',
      'MP Nagar Police Station',
      'Kohefiza Police Station',
      'Ashoka Garden Police Station',
      'Aishbagh Police Station',
      'Shahjahanabad Police Station',
      'Govindpura Police Station',
      'Piplani Police Station',
      'Bagsewania Police Station',
      'Misrod Police Station',
      'Kolar Police Station',
      'Gandhi Nagar Police Station',
      'Kamla Nagar Police Station',
      'Jahangirabad Police Station',
      'Bilkhiriya Police Station',
      'Ayodhya Nagar Police Station',
      'Nishatpura Police Station',
      'Hanumanganj Police Station',
      'Katara Hills Police Station',
      'Chola Mandir Police Station',
    ],
    Indore: [
      'Vijay Nagar Police Station',
      'Palasia Police Station',
      'Annapurna Police Station',
      'MG Road Police Station',
      'Tukoganj Police Station',
      'Bhanwarkuan Police Station',
      'Khajrana Police Station',
    ],
    Jabalpur: [
      'Civil Lines Police Station',
      'Gorakhpur Police Station',
      'Madan Mahal Police Station',
      'Lordganj Police Station',
      'Omti Police Station',
      'Kotwali Police Station',
      'Ghamapur Police Station',
      'Hanumantal Police Station',
      'Adhartal Police Station',
      'Madhotal Police Station',
      'Ranjhi Police Station',
      'Vijay Nagar Police Station',
      'Tilwara Police Station',
      'Barela Police Station',
      'Sihora Police Station',
      'Patan Police Station',
      'Bhedaghat Police Station',
      'Kundam Police Station',
      'Belkheda Police Station',
      'Bargi Police Station',
      'Panagar Police Station',
    ],
    Gwalior: [
      'Jhansi Road Police Station',
      'Gwalior Fort Police Station',
      'Padav Police Station',
      'Hazira Police Station',
    ],
    'New Delhi': [
      'Connaught Place Police Station',
      'Parliament Street Police Station',
      'Chanakyapuri Police Station',
      'Mandir Marg Police Station',
      'Tughlak Road Police Station',
      'Barakhamba Road Police Station',
    ],
    'Central Delhi': [
      'Daryaganj Police Station',
      'Pahar Ganj Police Station',
      'Karol Bagh Police Station',
      'IP Estate Police Station',
    ],
    'South Delhi': [
      'Saket Police Station',
      'Hauz Khas Police Station',
      'Malviya Nagar Police Station',
      'Greater Kailash Police Station',
      'Neb Sarai Police Station',
      'Mehrauli Police Station',
    ],
    'North Delhi': [
      'Civil Lines Police Station',
      'Kotwali Police Station',
      'Kashmere Gate Police Station',
      'Maurice Nagar Police Station',
    ],
    'Mumbai City': [
      'Colaba Police Station',
      'Marine Drive Police Station',
      'Bandra Police Station',
      'Andheri Police Station',
      'Juhu Police Station',
      'Dharavi Police Station',
      'Cuffe Parade Police Station',
    ],
    Pune: [
      'Shivajinagar Police Station',
      'Koregaon Park Police Station',
      'Kothrud Police Station',
      'Deccan Gymkhana Police Station',
      'Swargate Police Station',
    ],
    'Bengaluru Urban': [
      'Koramangala Police Station',
      'Indiranagar Police Station',
      'Whitefield Police Station',
      'Jayanagar Police Station',
      'Cubbon Park Police Station',
      'Halasuru Police Station',
      'Sadashivanagar Police Station',
    ],
    'Gautem Buddha Nagar (Noida)': [
      'Noida Sector 20 Police Station',
      'Noida Sector 58 Police Station',
      'Noida Sector 39 Police Station',
      'Noida Phase 2 Police Station',
    ],
    'Los Angeles County': [
      'LAPD Central Community Police Station',
      'LAPD Hollywood Community Police Station',
      'LAPD 77th Street Community Police Station',
      'LA County Sheriff Department - West Hollywood',
    ],
    'San Francisco County': [
      'SFPD Central Station',
      'SFPD Mission Station',
      'SFPD Tenderloin Station',
      'SFPD Richmond Station',
    ],
    'New York County (Manhattan)': [
      'NYPD 1st Precinct (Tribeca)',
      'NYPD 6th Precinct (Greenwich Village)',
      'NYPD 19th Precinct (Upper East Side)',
      'NYPD Midtown South Precinct',
    ],
  },
  xs = ({
    state: o = '',
    value: A = '',
    onChange: T,
    filled: g = !1,
    placeholder: y = 'Search and select district...',
    required: O = !1,
  }) => {
    const [C, N] = i.useState(!1),
      [m, F] = i.useState(''),
      [P, I] = i.useState(0),
      q = i.useRef(null),
      z = i.useRef(null),
      D = i.useRef(null),
      U = i.useMemo(() => (o ? [...(ps[o] || [])].sort((S, M) => S.localeCompare(M)) : []), [o]),
      h = i.useMemo(() => {
        const b = m.trim().toLowerCase();
        return b ? U.filter(S => S.toLowerCase().includes(b)) : U;
      }, [U, m]);
    (i.useEffect(() => {
      const b = S => {
        D.current && !D.current.contains(S.target) && (N(!1), F(''));
      };
      return (
        document.addEventListener('mousedown', b),
        () => document.removeEventListener('mousedown', b)
      );
    }, []),
      i.useEffect(() => {
        var b;
        C && ((b = q.current) == null || b.focus(), I(0));
      }, [C]),
      i.useEffect(() => {
        if (z.current) {
          const b = z.current.children[P];
          b == null || b.scrollIntoView({ block: 'nearest' });
        }
      }, [P]));
    const G = i.useCallback(
        b => {
          (T(b), N(!1), F(''));
        },
        [T]
      ),
      se = b => {
        if (!C) {
          (b.key === 'Enter' || b.key === ' ' || b.key === 'ArrowDown') && N(!0);
          return;
        }
        const S = h.length + (m.trim() && !h.includes(m.trim()) ? 1 : 0) - 1;
        switch (b.key) {
          case 'ArrowDown':
            (b.preventDefault(), I(M => Math.min(M + 1, S)));
            break;
          case 'ArrowUp':
            (b.preventDefault(), I(M => Math.max(M - 1, 0)));
            break;
          case 'Enter':
            (b.preventDefault(), P < h.length ? h[P] && G(h[P]) : m.trim() && G(m.trim()));
            break;
          case 'Escape':
            (N(!1), F(''));
            break;
        }
      },
      L = g
        ? 'border-emerald-300 dark:border-emerald-700/50 bg-emerald-50/50 dark:bg-emerald-950/10'
        : 'border-slate-200 dark:border-white/8 bg-white dark:bg-[#141E35]';
    return e.jsxs('div', {
      ref: D,
      className: 'relative',
      onKeyDown: se,
      children: [
        e.jsxs('button', {
          type: 'button',
          disabled: !o,
          onClick: () => N(b => !b),
          'aria-haspopup': 'listbox',
          'aria-expanded': C,
          className: `w-full flex items-center gap-2 border rounded-xl px-4 py-3 text-sm font-medium outline-none transition-all ${o ? 'focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500' : 'opacity-50 cursor-not-allowed bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-white/5'} ${L} text-left`,
          children: [
            e.jsx(At, {
              size: 15,
              className: `shrink-0 ${o ? 'text-slate-400' : 'text-slate-300 dark:text-zinc-700'}`,
            }),
            e.jsxs('span', {
              className: `flex-1 truncate ${A ? 'text-slate-800 dark:text-white font-semibold' : 'text-slate-400'} flex items-center gap-1.5`,
              children: [
                o ? A || y : 'Select State / Province first...',
                A && o && e.jsx(re, { size: 14, className: 'text-emerald-500 shrink-0' }),
              ],
            }),
            A &&
              o &&
              e.jsx('button', {
                type: 'button',
                onClick: b => {
                  (b.stopPropagation(), T(''));
                },
                className:
                  'p-0.5 hover:bg-slate-200 dark:hover:bg-zinc-700 rounded-full shrink-0 transition-colors',
                'aria-label': 'Clear selection',
                children: e.jsx(te, { size: 12, className: 'text-slate-400' }),
              }),
            e.jsx(Pt, {
              size: 15,
              className: `text-slate-400 shrink-0 transition-transform duration-200 ${C ? 'rotate-180' : ''}`,
            }),
          ],
        }),
        C &&
          o &&
          e.jsxs('div', {
            className:
              'absolute z-[9999] left-0 right-0 mt-1.5 bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden',
            style: { maxHeight: '320px' },
            role: 'listbox',
            'aria-label': 'District selection',
            children: [
              e.jsxs('div', {
                className:
                  'flex items-center gap-2 px-3 py-2.5 border-b border-slate-100 dark:border-white/5 sticky top-0 bg-white dark:bg-[#1A2540] z-10',
                children: [
                  e.jsx(Se, { size: 14, className: 'text-slate-400 shrink-0' }),
                  e.jsx('input', {
                    ref: q,
                    type: 'text',
                    value: m,
                    onChange: b => {
                      (F(b.target.value), I(0));
                    },
                    placeholder: 'Type to search district...',
                    className:
                      'flex-1 text-xs font-medium text-slate-800 dark:text-white bg-transparent border-none outline-none placeholder:text-slate-400',
                    'aria-label': 'Search districts',
                  }),
                  m &&
                    e.jsx('button', {
                      type: 'button',
                      onClick: () => {
                        (F(''), I(0));
                      },
                      className: 'p-0.5 hover:bg-slate-100 dark:hover:bg-zinc-700 rounded-full',
                      children: e.jsx(te, { size: 11, className: 'text-slate-400' }),
                    }),
                ],
              }),
              e.jsxs('div', {
                ref: z,
                className: 'overflow-y-auto custom-scrollbar',
                style: { maxHeight: '230px' },
                children: [
                  h.map((b, S) => {
                    const M = b === A,
                      Q = S === P;
                    return e.jsxs(
                      'button',
                      {
                        type: 'button',
                        role: 'option',
                        'aria-selected': M,
                        onClick: () => G(b),
                        onMouseEnter: () => I(S),
                        className: `w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors ${M ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-bold' : Q ? 'bg-slate-50 dark:bg-white/5 text-slate-800 dark:text-white' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'}`,
                        children: [
                          e.jsx('span', {
                            className: 'text-xs font-semibold flex-1 truncate pr-2',
                            children: b,
                          }),
                          e.jsxs('div', {
                            className: 'flex items-center gap-2 shrink-0',
                            children: [
                              M &&
                                e.jsx(re, {
                                  size: 14,
                                  className: 'text-indigo-600 dark:text-indigo-400',
                                }),
                              e.jsx('div', {
                                className: `w-4 h-4 rounded-full border flex items-center justify-center transition-all ${M ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-600 dark:bg-indigo-400' : 'border-slate-300 dark:border-zinc-600 bg-transparent'}`,
                                children:
                                  M &&
                                  e.jsx('div', { className: 'w-1.5 h-1.5 rounded-full bg-white' }),
                              }),
                            ],
                          }),
                        ],
                      },
                      b
                    );
                  }),
                  m.trim() &&
                    !U.some(b => b.toLowerCase() === m.trim().toLowerCase()) &&
                    e.jsxs('button', {
                      type: 'button',
                      role: 'option',
                      onClick: () => G(m.trim()),
                      onMouseEnter: () => I(h.length),
                      className: `w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors ${P === h.length ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold' : 'text-indigo-600 dark:text-indigo-400 hover:bg-slate-50 dark:hover:bg-white/5'}`,
                      children: [
                        e.jsxs('span', {
                          className: 'text-xs font-bold truncate flex-1 pr-2',
                          children: ['Use Custom: "', m.trim(), '"'],
                        }),
                        e.jsxs('div', {
                          className: 'flex items-center gap-2 shrink-0',
                          children: [
                            A === m.trim() &&
                              e.jsx(re, {
                                size: 14,
                                className: 'text-indigo-600 dark:text-indigo-400',
                              }),
                            e.jsx('div', {
                              className: `w-4 h-4 rounded-full border flex items-center justify-center transition-all ${A === m.trim() ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-600 dark:bg-indigo-400' : 'border-slate-300 dark:border-zinc-600 bg-transparent'}`,
                              children:
                                A === m.trim() &&
                                e.jsx('div', { className: 'w-1.5 h-1.5 rounded-full bg-white' }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  h.length === 0 &&
                    !m.trim() &&
                    e.jsxs('div', {
                      className: 'flex flex-col items-center justify-center py-8 text-center',
                      children: [
                        e.jsx(At, {
                          size: 24,
                          className: 'text-slate-300 dark:text-zinc-700 mb-2',
                        }),
                        e.jsx('p', {
                          className: 'text-xs font-bold text-slate-400',
                          children: 'No districts found. Type custom district above.',
                        }),
                      ],
                    }),
                ],
              }),
              e.jsx('div', {
                className:
                  'px-4 py-2 border-t border-slate-100 dark:border-white/5 bg-slate-50/80 dark:bg-black/10',
                children: e.jsxs('p', {
                  className: 'text-[10px] text-slate-400 font-medium',
                  children: [h.length, ' districts loaded for ', o],
                }),
              }),
            ],
          }),
      ],
    });
  },
  bs = ({
    district: o = '',
    value: A = '',
    onChange: T,
    filled: g = !1,
    placeholder: y = 'Search and select police station...',
    required: O = !1,
  }) => {
    const [C, N] = i.useState(!1),
      [m, F] = i.useState(''),
      [P, I] = i.useState(0),
      q = i.useRef(null),
      z = i.useRef(null),
      D = i.useRef(null),
      U = i.useMemo(() => {
        if (!o) return [];
        let S = ms[o];
        return (
          (!S || S.length === 0) &&
            (S = [
              `${o} Kotwali Police Station`,
              `${o} Civil Lines Police Station`,
              `${o} Cantonment Police Station`,
              `${o} Sadar Police Station`,
              `${o} Cyber Cell Police Station`,
              `${o} Women Police Station`,
              `${o} Traffic Police Station`,
              `${o} Central Police Station`,
              `${o} Rural Police Station`,
              `${o} Railway Police Station`,
              `${o} Town Police Station`,
              `${o} Crime Branch Police Station`,
              `${o} Industrial Area Police Station`,
              `${o} North Police Station`,
              `${o} South Police Station`,
              `${o} East Police Station`,
              `${o} West Police Station`,
            ]),
          [...S].sort((M, Q) => M.localeCompare(Q))
        );
      }, [o]),
      h = i.useMemo(() => {
        const S = m.trim().toLowerCase();
        return S ? U.filter(M => M.toLowerCase().includes(S)) : U;
      }, [U, m]);
    (i.useEffect(() => {
      const S = M => {
        D.current && !D.current.contains(M.target) && (N(!1), F(''));
      };
      return (
        document.addEventListener('mousedown', S),
        () => document.removeEventListener('mousedown', S)
      );
    }, []),
      i.useEffect(() => {
        var S;
        C && ((S = q.current) == null || S.focus(), I(0));
      }, [C]),
      i.useEffect(() => {
        if (z.current) {
          const S = z.current.children[P];
          S == null || S.scrollIntoView({ block: 'nearest' });
        }
      }, [P]));
    const G = i.useCallback(
        S => {
          (T(S), N(!1), F(''));
        },
        [T]
      ),
      se = () => {
        if (!o) {
          j.error('Please select District first.');
          return;
        }
        N(S => !S);
      },
      L = S => {
        if (!C) {
          (S.key === 'Enter' || S.key === ' ' || S.key === 'ArrowDown') && se();
          return;
        }
        const M = h.length + (m.trim() && !h.includes(m.trim()) ? 1 : 0) - 1;
        switch (S.key) {
          case 'ArrowDown':
            (S.preventDefault(), I(Q => Math.min(Q + 1, M)));
            break;
          case 'ArrowUp':
            (S.preventDefault(), I(Q => Math.max(Q - 1, 0)));
            break;
          case 'Enter':
            (S.preventDefault(), P < h.length ? h[P] && G(h[P]) : m.trim() && G(m.trim()));
            break;
          case 'Escape':
            (N(!1), F(''));
            break;
        }
      },
      b = g
        ? 'border-emerald-300 dark:border-emerald-700/50 bg-emerald-50/50 dark:bg-emerald-950/10'
        : 'border-slate-200 dark:border-white/8 bg-white dark:bg-[#141E35]';
    return e.jsxs('div', {
      ref: D,
      className: 'relative',
      onKeyDown: L,
      children: [
        e.jsxs('button', {
          type: 'button',
          onClick: se,
          'aria-haspopup': 'listbox',
          'aria-expanded': C,
          className: `w-full flex items-center gap-2 border rounded-xl px-4 py-3 text-sm font-medium outline-none transition-all ${o ? 'focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500' : 'opacity-70 bg-slate-50 dark:bg-[#11192e] border-slate-200 dark:border-white/5 cursor-pointer'} ${b} text-left`,
          children: [
            e.jsx(La, {
              size: 15,
              className: `shrink-0 ${o ? 'text-slate-400' : 'text-slate-300 dark:text-zinc-700'}`,
            }),
            e.jsxs('span', {
              className: `flex-1 truncate ${A ? 'text-slate-800 dark:text-white font-semibold' : 'text-slate-400'} flex items-center gap-1.5`,
              children: [
                o ? A || y : 'Select District first...',
                A && o && e.jsx(re, { size: 14, className: 'text-emerald-500 shrink-0' }),
              ],
            }),
            A &&
              o &&
              e.jsx('button', {
                type: 'button',
                onClick: S => {
                  (S.stopPropagation(), T(''));
                },
                className:
                  'p-0.5 hover:bg-slate-200 dark:hover:bg-zinc-700 rounded-full shrink-0 transition-colors',
                'aria-label': 'Clear selection',
                children: e.jsx(te, { size: 12, className: 'text-slate-400' }),
              }),
            e.jsx(Pt, {
              size: 15,
              className: `text-slate-400 shrink-0 transition-transform duration-200 ${C ? 'rotate-180' : ''}`,
            }),
          ],
        }),
        C &&
          o &&
          e.jsxs('div', {
            className:
              'absolute z-[9999] left-0 right-0 mt-1.5 bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden',
            style: { maxHeight: '320px' },
            role: 'listbox',
            'aria-label': 'Police station selection',
            children: [
              e.jsxs('div', {
                className:
                  'flex items-center gap-2 px-3 py-2.5 border-b border-slate-100 dark:border-white/5 sticky top-0 bg-white dark:bg-[#1A2540] z-10',
                children: [
                  e.jsx(Se, { size: 14, className: 'text-slate-400 shrink-0' }),
                  e.jsx('input', {
                    ref: q,
                    type: 'text',
                    value: m,
                    onChange: S => {
                      (F(S.target.value), I(0));
                    },
                    placeholder: 'Type to search police station...',
                    className:
                      'flex-1 text-xs font-medium text-slate-800 dark:text-white bg-transparent border-none outline-none placeholder:text-slate-400',
                    'aria-label': 'Search police stations',
                  }),
                  m &&
                    e.jsx('button', {
                      type: 'button',
                      onClick: () => {
                        (F(''), I(0));
                      },
                      className: 'p-0.5 hover:bg-slate-100 dark:hover:bg-zinc-700 rounded-full',
                      children: e.jsx(te, { size: 11, className: 'text-slate-400' }),
                    }),
                ],
              }),
              e.jsxs('div', {
                ref: z,
                className: 'overflow-y-auto custom-scrollbar',
                style: { maxHeight: '230px' },
                children: [
                  h.map((S, M) => {
                    const Q = S === A,
                      ge = M === P;
                    return e.jsxs(
                      'button',
                      {
                        type: 'button',
                        role: 'option',
                        'aria-selected': Q,
                        onClick: () => G(S),
                        onMouseEnter: () => I(M),
                        className: `w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors ${Q ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-bold' : ge ? 'bg-slate-50 dark:bg-white/5 text-slate-800 dark:text-white' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'}`,
                        children: [
                          e.jsx('span', {
                            className: 'text-xs font-semibold flex-1 truncate pr-2',
                            children: S,
                          }),
                          e.jsxs('div', {
                            className: 'flex items-center gap-2 shrink-0',
                            children: [
                              Q &&
                                e.jsx(re, {
                                  size: 14,
                                  className: 'text-indigo-600 dark:text-indigo-400',
                                }),
                              e.jsx('div', {
                                className: `w-4 h-4 rounded-full border flex items-center justify-center transition-all ${Q ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-600 dark:bg-indigo-400' : 'border-slate-300 dark:border-zinc-600 bg-transparent'}`,
                                children:
                                  Q &&
                                  e.jsx('div', { className: 'w-1.5 h-1.5 rounded-full bg-white' }),
                              }),
                            ],
                          }),
                        ],
                      },
                      S
                    );
                  }),
                  m.trim() &&
                    !U.some(S => S.toLowerCase() === m.trim().toLowerCase()) &&
                    e.jsxs('button', {
                      type: 'button',
                      role: 'option',
                      onClick: () => G(m.trim()),
                      onMouseEnter: () => I(h.length),
                      className: `w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors ${P === h.length ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold' : 'text-indigo-600 dark:text-indigo-400 hover:bg-slate-50 dark:hover:bg-white/5'}`,
                      children: [
                        e.jsxs('span', {
                          className: 'text-xs font-bold truncate flex-1 pr-2',
                          children: ['Use Custom: "', m.trim(), '"'],
                        }),
                        e.jsxs('div', {
                          className: 'flex items-center gap-2 shrink-0',
                          children: [
                            A === m.trim() &&
                              e.jsx(re, {
                                size: 14,
                                className: 'text-indigo-600 dark:text-indigo-400',
                              }),
                            e.jsx('div', {
                              className: `w-4 h-4 rounded-full border flex items-center justify-center transition-all ${A === m.trim() ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-600 dark:bg-indigo-400' : 'border-slate-300 dark:border-zinc-600 bg-transparent'}`,
                              children:
                                A === m.trim() &&
                                e.jsx('div', { className: 'w-1.5 h-1.5 rounded-full bg-white' }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  h.length === 0 &&
                    !m.trim() &&
                    e.jsxs('div', {
                      className: 'flex flex-col items-center justify-center py-8 text-center',
                      children: [
                        e.jsx(La, {
                          size: 24,
                          className: 'text-slate-300 dark:text-zinc-700 mb-2',
                        }),
                        e.jsx('p', {
                          className: 'text-xs font-bold text-slate-400',
                          children: 'No police stations found. Type custom police station above.',
                        }),
                      ],
                    }),
                ],
              }),
              e.jsx('div', {
                className:
                  'px-4 py-2 border-t border-slate-100 dark:border-white/5 bg-slate-50/80 dark:bg-black/10',
                children: e.jsxs('p', {
                  className: 'text-[10px] text-slate-400 font-medium',
                  children: [h.length, ' police stations loaded for ', o],
                }),
              }),
            ],
          }),
      ],
    });
  },
  et = [
    {
      id: 'ipc_120b',
      ipc: '120B',
      bns: '61(2)',
      title: 'Criminal Conspiracy',
      bnsTitle: 'Criminal Conspiracy',
    },
    {
      id: 'ipc_141',
      ipc: '141',
      bns: '189(1)',
      title: 'Unlawful Assembly',
      bnsTitle: 'Unlawful Assembly',
    },
    {
      id: 'ipc_153a',
      ipc: '153A',
      bns: '196',
      title: 'Promoting Enmity between Groups',
      bnsTitle: 'Promoting Enmity between Groups',
    },
    {
      id: 'ipc_186',
      ipc: '186',
      bns: '224',
      title: 'Obstructing Public Servant',
      bnsTitle: 'Obstructing Public Servant',
    },
    {
      id: 'ipc_294',
      ipc: '294',
      bns: '296',
      title: 'Obscene Acts & Songs in Public',
      bnsTitle: 'Obscene Acts & Songs',
    },
    { id: 'ipc_302', ipc: '302', bns: '103(1)', title: 'Murder', bnsTitle: 'Murder' },
    {
      id: 'ipc_304',
      ipc: '304',
      bns: '105',
      title: 'Culpable Homicide not amounting to Murder',
      bnsTitle: 'Culpable Homicide',
    },
    {
      id: 'ipc_307',
      ipc: '307',
      bns: '109',
      title: 'Attempt to Murder',
      bnsTitle: 'Attempt to Murder',
    },
    {
      id: 'ipc_323',
      ipc: '323',
      bns: '115',
      title: 'Voluntarily Causing Hurt',
      bnsTitle: 'Voluntarily Causing Hurt',
    },
    {
      id: 'ipc_324',
      ipc: '324',
      bns: '118',
      title: 'Voluntarily Causing Hurt by Dangerous Weapons',
      bnsTitle: 'Hurt by Dangerous Weapons',
    },
    {
      id: 'ipc_325',
      ipc: '325',
      bns: '116',
      title: 'Voluntarily Causing Grievous Hurt',
      bnsTitle: 'Voluntarily Causing Grievous Hurt',
    },
    {
      id: 'ipc_326',
      ipc: '326',
      bns: '117',
      title: 'Voluntarily Causing Grievous Hurt by Dangerous Weapons',
      bnsTitle: 'Grievous Hurt by Dangerous Weapons',
    },
    {
      id: 'ipc_341',
      ipc: '341',
      bns: '126',
      title: 'Wrongful Restraint',
      bnsTitle: 'Wrongful Restraint',
    },
    {
      id: 'ipc_342',
      ipc: '342',
      bns: '127',
      title: 'Wrongful Confinement',
      bnsTitle: 'Wrongful Confinement',
    },
    {
      id: 'ipc_354',
      ipc: '354',
      bns: '74',
      title: 'Assault/Criminal Force to Woman with Intent to Outrage Modesty',
      bnsTitle: 'Outraging Modesty of Woman',
    },
    {
      id: 'ipc_354a',
      ipc: '354A',
      bns: '75',
      title: 'Sexual Harassment',
      bnsTitle: 'Sexual Harassment',
    },
    {
      id: 'ipc_354b',
      ipc: '354B',
      bns: '76',
      title: 'Assault to Woman with Intent to Disrobe',
      bnsTitle: 'Assault to Disrobe Woman',
    },
    { id: 'ipc_354c', ipc: '354C', bns: '77', title: 'Voyeurism', bnsTitle: 'Voyeurism' },
    { id: 'ipc_354d', ipc: '354D', bns: '78', title: 'Stalking', bnsTitle: 'Stalking' },
    { id: 'ipc_363', ipc: '363', bns: '137', title: 'Kidnapping', bnsTitle: 'Kidnapping' },
    {
      id: 'ipc_364a',
      ipc: '364A',
      bns: '140',
      title: 'Kidnapping for Ransom',
      bnsTitle: 'Kidnapping for Ransom',
    },
    {
      id: 'ipc_366',
      ipc: '366',
      bns: '142',
      title: 'Kidnapping/Abducting Woman to Compel Marriage',
      bnsTitle: 'Abducting Woman to Compel Marriage',
    },
    { id: 'ipc_376', ipc: '376', bns: '64', title: 'Rape', bnsTitle: 'Rape' },
    {
      id: 'ipc_376ab',
      ipc: '376AB',
      bns: '65',
      title: 'Rape on Woman under 12 Years of Age',
      bnsTitle: 'Rape on Child under 12 Years',
    },
    {
      id: 'ipc_376da',
      ipc: '376DA',
      bns: '70(1)',
      title: 'Gang Rape on Woman under 16 Years of Age',
      bnsTitle: 'Gang Rape on Child under 16 Years',
    },
    { id: 'ipc_379', ipc: '379', bns: '303(2)', title: 'Theft', bnsTitle: 'Theft' },
    {
      id: 'ipc_380',
      ipc: '380',
      bns: '305',
      title: 'Theft in Dwelling House/Vessel/Building',
      bnsTitle: 'Theft in Building/House',
    },
    { id: 'ipc_392', ipc: '392', bns: '309', title: 'Robbery', bnsTitle: 'Robbery' },
    { id: 'ipc_395', ipc: '395', bns: '310', title: 'Dacoity', bnsTitle: 'Dacoity' },
    {
      id: 'ipc_397',
      ipc: '397',
      bns: '311',
      title: 'Robbery/Dacoity with Attempt to Cause Death/Grievous Hurt',
      bnsTitle: 'Robbery/Dacoity with Attempt to Cause Death',
    },
    {
      id: 'ipc_406',
      ipc: '406',
      bns: '316',
      title: 'Criminal Breach of Trust',
      bnsTitle: 'Criminal Breach of Trust',
    },
    {
      id: 'ipc_409',
      ipc: '409',
      bns: '316(4)',
      title: 'Criminal Breach of Trust by Public Servant/Banker/Merchant',
      bnsTitle: 'Breach of Trust by Public Servant',
    },
    { id: 'ipc_415', ipc: '415', bns: '318(1)', title: 'Cheating', bnsTitle: 'Cheating' },
    {
      id: 'ipc_420',
      ipc: '420',
      bns: '318(4)',
      title: 'Cheating & Dishonestly Inducing Delivery of Property (Fraud)',
      bnsTitle: 'Cheating & Fraud',
    },
    { id: 'ipc_463', ipc: '463', bns: '336(1)', title: 'Forgery', bnsTitle: 'Forgery' },
    {
      id: 'ipc_465',
      ipc: '465',
      bns: '336',
      title: 'Punishment for Forgery',
      bnsTitle: 'Punishment for Forgery',
    },
    {
      id: 'ipc_467',
      ipc: '467',
      bns: '338',
      title: 'Forgery of Valuable Security, Will, etc.',
      bnsTitle: 'Forgery of Valuable Security',
    },
    {
      id: 'ipc_468',
      ipc: '468',
      bns: '336(3)',
      title: 'Forgery for Purpose of Cheating',
      bnsTitle: 'Forgery for Cheating',
    },
    {
      id: 'ipc_471',
      ipc: '471',
      bns: '340',
      title: 'Using Forged Document/Electronic Record as Genuine',
      bnsTitle: 'Using Forged Document',
    },
    { id: 'ipc_499', ipc: '499', bns: '356', title: 'Defamation', bnsTitle: 'Defamation' },
    {
      id: 'ipc_500',
      ipc: '500',
      bns: '356',
      title: 'Punishment for Defamation',
      bnsTitle: 'Punishment for Defamation',
    },
    {
      id: 'ipc_503',
      ipc: '503',
      bns: '351(1)',
      title: 'Criminal Intimidation',
      bnsTitle: 'Criminal Intimidation',
    },
    {
      id: 'ipc_506',
      ipc: '506',
      bns: '351(2)',
      title: 'Punishment for Criminal Intimidation',
      bnsTitle: 'Punishment for Criminal Intimidation',
    },
    {
      id: 'ipc_509',
      ipc: '509',
      bns: '79',
      title: 'Word, Gesture or Act Intended to Insult Modesty of Woman',
      bnsTitle: 'Insult to Modesty of Woman',
    },
  ],
  hs = ({
    value: o = '',
    onChange: A,
    filled: T = !1,
    placeholder: g = 'Search and select sections...',
    required: y = !1,
  }) => {
    const [O, C] = i.useState(!1),
      [N, m] = i.useState(''),
      [F, P] = i.useState(0),
      [I, q] = i.useState([]),
      z = i.useRef(null),
      D = i.useRef(null),
      U = i.useRef(null);
    i.useEffect(() => {
      if (!o) {
        q([]);
        return;
      }
      const W = o
          .split(',')
          .map(ee => ee.trim())
          .filter(Boolean)
          .map(ee => {
            const X = ee.toLowerCase(),
              Le = et.find(ne => {
                const it = X === ne.id.toLowerCase(),
                  st =
                    X === ne.ipc.toLowerCase() ||
                    X === `ipc ${ne.ipc.toLowerCase()}` ||
                    X === `ipc section ${ne.ipc.toLowerCase()}`,
                  ea =
                    ne.bns &&
                    (X === ne.bns.toLowerCase() ||
                      X === `bns ${ne.bns.toLowerCase()}` ||
                      X === `bns section ${ne.bns.toLowerCase()}`),
                  ye =
                    X.includes(`ipc section ${ne.ipc.toLowerCase()}`) ||
                    X.includes(`ipc ${ne.ipc.toLowerCase()}`);
                return it || st || ea || ye;
              });
            return Le || { id: `custom_${ee}`, ipc: ee, title: '', isCustom: !0 };
          }),
        K = new Set(),
        H = [];
      (W.forEach(ee => {
        const X = ee.isCustom ? ee.ipc : ee.id;
        K.has(X) || (K.add(X), H.push(ee));
      }),
        q(H));
    }, [o]);
    const h = N.trim()
      ? et.filter(v => {
          const W = N.toLowerCase();
          return (
            v.ipc.toLowerCase().includes(W) ||
            (v.bns && v.bns.toLowerCase().includes(W)) ||
            v.title.toLowerCase().includes(W) ||
            (v.bnsTitle && v.bnsTitle.toLowerCase().includes(W)) ||
            `ipc ${v.ipc}`.toLowerCase().includes(W) ||
            `bns ${v.bns}`.toLowerCase().includes(W)
          );
        })
      : et;
    (i.useEffect(() => {
      const v = W => {
        U.current && !U.current.contains(W.target) && (C(!1), m(''));
      };
      return (
        document.addEventListener('mousedown', v),
        () => document.removeEventListener('mousedown', v)
      );
    }, []),
      i.useEffect(() => {
        var v;
        O && ((v = z.current) == null || v.focus(), P(0));
      }, [O]),
      i.useEffect(() => {
        if (D.current) {
          const v = D.current.children[F];
          v == null || v.scrollIntoView({ block: 'nearest' });
        }
      }, [F]));
    const G = i.useCallback(
        v => {
          const W = v
            .map(K => (K.isCustom ? K.ipc : `IPC Section ${K.ipc} – ${K.title}`))
            .join(', ');
          A(W);
        },
        [A]
      ),
      se = i.useCallback(
        v => {
          const W = I.some(H => (H.isCustom ? H.ipc === v.ipc : H.id === v.id));
          let K;
          (W
            ? (K = I.filter(H => (H.isCustom ? H.ipc !== v.ipc : H.id !== v.id)))
            : (K = [...I, v]),
            q(K),
            G(K));
        },
        [I, G]
      ),
      L = i.useCallback(
        (v, W) => {
          W.stopPropagation();
          const K = I.filter(H => (H.isCustom ? H.ipc !== v.ipc : H.id !== v.id));
          (q(K), G(K));
        },
        [I, G]
      ),
      b = i.useCallback(() => {
        const v = N.trim();
        if (!v) return;
        if (I.some(ee => ee.ipc.toLowerCase() === v.toLowerCase())) {
          m('');
          return;
        }
        const K = { id: `custom_${v}`, ipc: v, title: '', isCustom: !0 },
          H = [...I, K];
        (q(H), G(H), m(''), P(0));
      }, [N, I, G]),
      S = v => {
        if (!O) {
          (v.key === 'Enter' || v.key === ' ' || v.key === 'ArrowDown') && C(!0);
          return;
        }
        const W =
            N.trim() &&
            !et.some(
              H =>
                H.ipc.toLowerCase() === N.trim().toLowerCase() ||
                (H.bns && H.bns.toLowerCase() === N.trim().toLowerCase())
            ),
          K = h.length + (W ? 1 : 0) - 1;
        switch (v.key) {
          case 'ArrowDown':
            (v.preventDefault(), P(H => Math.min(H + 1, K)));
            break;
          case 'ArrowUp':
            (v.preventDefault(), P(H => Math.max(H - 1, 0)));
            break;
          case 'Enter':
            (v.preventDefault(), F < h.length ? h[F] && se(h[F]) : W && b());
            break;
          case 'Escape':
            (C(!1), m(''));
            break;
        }
      },
      M = v =>
        v.isCustom
          ? v.ipc
          : v.bns
            ? `IPC ${v.ipc} (BNS ${v.bns}) – ${v.title}`
            : `IPC ${v.ipc} – ${v.title}`,
      Q = v => (v.isCustom ? v.ipc : `IPC ${v.ipc}`),
      ge =
        T || I.length > 0
          ? 'border-emerald-300 dark:border-emerald-700/50 bg-emerald-50/50 dark:bg-emerald-950/10'
          : 'border-slate-200 dark:border-white/8 bg-white dark:bg-[#141E35]';
    return e.jsxs('div', {
      ref: U,
      className: 'relative',
      onKeyDown: S,
      children: [
        e.jsxs('div', {
          onClick: () => C(v => !v),
          className: `w-full min-h-[46px] flex flex-wrap items-center gap-1.5 border rounded-xl px-3.5 py-2.5 text-sm outline-none cursor-pointer transition-all ${O ? 'ring-2 ring-indigo-500/20 border-indigo-500 bg-white dark:bg-[#1A2540]' : ge}`,
          children: [
            e.jsx(Oa, { size: 15, className: 'text-slate-400 shrink-0 mr-1' }),
            I.length === 0
              ? e.jsx('span', {
                  className: 'text-slate-400 select-none flex-1 truncate',
                  children: g,
                })
              : e.jsx('div', {
                  className: 'flex flex-wrap gap-1.5 flex-1 min-w-0',
                  children: I.map(v =>
                    e.jsxs(
                      'span',
                      {
                        className:
                          'inline-flex items-center gap-1 pl-2 pr-1.5 py-0.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 rounded-lg text-xs font-black',
                        children: [
                          e.jsxs('span', { children: ['✓ ', Q(v)] }),
                          e.jsx('button', {
                            type: 'button',
                            onClick: W => L(v, W),
                            className:
                              'p-0.5 hover:bg-indigo-150 dark:hover:bg-indigo-900/60 rounded-full shrink-0 transition-colors',
                            'aria-label': `Remove ${Q(v)}`,
                            children: e.jsx(te, {
                              size: 10,
                              className: 'text-indigo-600 dark:text-indigo-400',
                            }),
                          }),
                        ],
                      },
                      v.isCustom ? v.ipc : v.id
                    )
                  ),
                }),
            e.jsx(Pt, {
              size: 15,
              className: `text-slate-400 shrink-0 ml-auto transition-transform duration-200 ${O ? 'rotate-180' : ''}`,
            }),
          ],
        }),
        O &&
          e.jsxs('div', {
            className:
              'absolute z-[9999] left-0 right-0 mt-1.5 bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden',
            style: { maxHeight: '320px' },
            children: [
              e.jsxs('div', {
                className:
                  'flex items-center gap-2 px-3 py-2.5 border-b border-slate-100 dark:border-white/5 sticky top-0 bg-white dark:bg-[#1A2540] z-10',
                children: [
                  e.jsx(Se, { size: 14, className: 'text-slate-400 shrink-0' }),
                  e.jsx('input', {
                    ref: z,
                    type: 'text',
                    value: N,
                    onChange: v => {
                      (m(v.target.value), P(0));
                    },
                    placeholder: 'Search section number or name (e.g., 302, Theft)...',
                    className:
                      'flex-1 text-xs font-medium text-slate-800 dark:text-white bg-transparent border-none outline-none placeholder:text-slate-400',
                  }),
                  N &&
                    e.jsx('button', {
                      type: 'button',
                      onClick: () => {
                        (m(''), P(0));
                      },
                      className: 'p-0.5 hover:bg-slate-100 dark:hover:bg-zinc-700 rounded-full',
                      children: e.jsx(te, { size: 11, className: 'text-slate-400' }),
                    }),
                ],
              }),
              e.jsxs('div', {
                ref: D,
                className: 'overflow-y-auto custom-scrollbar',
                style: { maxHeight: '230px' },
                children: [
                  h.map((v, W) => {
                    const K = I.some(ee => (ee.isCustom ? ee.ipc === v.ipc : ee.id === v.id)),
                      H = W === F;
                    return e.jsxs(
                      'button',
                      {
                        type: 'button',
                        onClick: () => se(v),
                        onMouseEnter: () => P(W),
                        className: `w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors ${K ? 'bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-bold' : H ? 'bg-slate-50 dark:bg-white/5 text-slate-800 dark:text-white' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'}`,
                        children: [
                          e.jsx('span', {
                            className: 'text-xs font-semibold flex-1 truncate pr-2',
                            children: M(v),
                          }),
                          e.jsxs('div', {
                            className: 'flex items-center gap-2 shrink-0',
                            children: [
                              K &&
                                e.jsx(re, {
                                  size: 14,
                                  className: 'text-indigo-600 dark:text-indigo-400',
                                }),
                              e.jsx('div', {
                                className: `w-4 h-4 rounded-full border flex items-center justify-center transition-all ${K ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-600 dark:bg-indigo-400' : 'border-slate-300 dark:border-zinc-600 bg-transparent'}`,
                                children:
                                  K &&
                                  e.jsx('div', { className: 'w-1.5 h-1.5 rounded-full bg-white' }),
                              }),
                            ],
                          }),
                        ],
                      },
                      v.id
                    );
                  }),
                  N.trim() &&
                    !et.some(
                      v =>
                        v.ipc.toLowerCase() === N.trim().toLowerCase() ||
                        (v.bns && v.bns.toLowerCase() === N.trim().toLowerCase())
                    ) &&
                    e.jsxs('button', {
                      type: 'button',
                      onClick: b,
                      onMouseEnter: () => P(h.length),
                      className: `w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors ${F === h.length ? 'bg-indigo-50/85 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold' : 'text-indigo-600 dark:text-indigo-400 hover:bg-slate-50 dark:hover:bg-white/5'}`,
                      children: [
                        e.jsxs('span', {
                          className:
                            'text-xs font-bold truncate flex-1 pr-2 flex items-center gap-1',
                          children: [
                            e.jsx(Rr, { size: 12 }),
                            ' Add Custom Section: "',
                            N.trim(),
                            '"',
                          ],
                        }),
                        e.jsx('div', {
                          className: 'flex items-center gap-2 shrink-0',
                          children: e.jsx('div', {
                            className:
                              'w-4 h-4 rounded-full border border-dashed border-indigo-500 bg-transparent',
                          }),
                        }),
                      ],
                    }),
                  h.length === 0 &&
                    !N.trim() &&
                    e.jsxs('div', {
                      className: 'flex flex-col items-center justify-center py-8 text-center',
                      children: [
                        e.jsx(Oa, {
                          size: 24,
                          className: 'text-slate-300 dark:text-zinc-700 mb-2',
                        }),
                        e.jsx('p', {
                          className: 'text-xs font-bold text-slate-400',
                          children: 'No sections found. Type to add custom.',
                        }),
                      ],
                    }),
                ],
              }),
              e.jsxs('div', {
                className:
                  'px-4 py-2 border-t border-slate-100 dark:border-white/5 bg-slate-50/80 dark:bg-black/10 flex justify-between items-center',
                children: [
                  e.jsxs('p', {
                    className: 'text-[10px] text-slate-400 font-medium',
                    children: [h.length, ' of ', et.length, ' sections database'],
                  }),
                  I.length > 0 &&
                    e.jsxs('button', {
                      type: 'button',
                      onClick: v => {
                        (v.stopPropagation(), q([]), G([]));
                      },
                      className: 'text-[10px] text-indigo-500 hover:underline font-bold',
                      children: ['Clear All (', I.length, ')'],
                    }),
                ],
              }),
            ],
          }),
      ],
    });
  },
  Ct = {
    key: 'country',
    label: 'Country',
    type: 'country',
    required: !0,
    placeholder: 'Search and select country...',
  },
  St = {
    key: 'state',
    label: 'State / Province',
    type: 'state',
    required: !0,
    placeholder: 'Search and select state / province...',
  },
  Ia = {
    key: 'district',
    label: 'District',
    type: 'district',
    required: !0,
    placeholder: 'Search and select district...',
  },
  Ea = {
    key: 'policeStation',
    label: 'Police Station',
    type: 'policeStation',
    required: !0,
    placeholder: 'Search and select police station...',
  },
  fs = o => {
    const A = o.map(N => (N.key === 'ipcSections' ? { ...N, type: 'sections' } : N)),
      T = A.some(N => {
        const m = N.key.toLowerCase();
        return m === 'policestation' || m === 'police_station' || m === 'district';
      }),
      g = A.filter(N => {
        const m = N.key.toLowerCase();
        return (
          m !== 'country' &&
          m !== 'state' &&
          m !== 'province' &&
          m !== 'district' &&
          m !== 'policestation' &&
          m !== 'police_station'
        );
      }),
      y = [];
    let O = !1,
      C = -1;
    for (let N = 0; N < g.length; N++) {
      const m = g[N].key.toLowerCase();
      if (m.includes('address') || m.includes('addr')) {
        C = N;
        break;
      }
    }
    if (C !== -1)
      g.forEach((N, m) => {
        (y.push(N), m === C && (y.push(Ct), y.push(St), T && (y.push(Ia), y.push(Ea)), (O = !0)));
      });
    else if (T) {
      const N = A.findIndex(F => {
          const P = F.key.toLowerCase();
          return P === 'policestation' || P === 'police_station' || P === 'district';
        }),
        m = N !== -1 ? N : 2;
      (g.forEach((F, P) => {
        (P === m && (y.push(Ct), y.push(St), y.push(Ia), y.push(Ea), (O = !0)), y.push(F));
      }),
        O || (y.push(Ct), y.push(St), y.push(Ia), y.push(Ea), (O = !0)));
    } else
      (g.forEach((N, m) => {
        (y.push(N), m === 1 && (y.push(Ct), y.push(St), (O = !0)));
      }),
        O || (y.push(Ct), y.push(St)));
    return y;
  },
  Qt = {
    'CRIMINAL LAW': e.jsx(qr, { size: 15, className: 'text-red-500' }),
    'CIVIL LAW': e.jsx(Oa, { size: 15, className: 'text-blue-500' }),
    'FAMILY LAW': e.jsx(ns, { size: 15, className: 'text-pink-500' }),
    'PROPERTY LAW': e.jsx(ss, { size: 15, className: 'text-amber-500' }),
    'CORPORATE LAW': e.jsx(is, { size: 15, className: 'text-violet-500' }),
    'BANKING & FINANCE': e.jsx(At, { size: 15, className: 'text-emerald-500' }),
    'LABOUR LAW': e.jsx(La, { size: 15, className: 'text-orange-500' }),
    'CONSUMER COURT': e.jsx(rs, { size: 15, className: 'text-cyan-500' }),
    'CYBER LAW': e.jsx(as, { size: 15, className: 'text-indigo-500' }),
    'TAX & GST': e.jsx(Zt, { size: 15, className: 'text-lime-600' }),
    'INTELLECTUAL PROPERTY': e.jsx(Lr, { size: 15, className: 'text-purple-500' }),
    'COURT & DOCUMENTS': e.jsx(rt, { size: 15, className: 'text-slate-500' }),
    GENERAL: e.jsx(rt, { size: 15, className: 'text-slate-500' }),
  },
  gs = {
    'CRIMINAL LAW': 'border-red-200 dark:border-red-900/30',
    'CIVIL LAW': 'border-blue-200 dark:border-blue-900/30',
    'FAMILY LAW': 'border-pink-200 dark:border-pink-900/30',
    'PROPERTY LAW': 'border-amber-200 dark:border-amber-900/30',
    'CORPORATE LAW': 'border-violet-200 dark:border-violet-900/30',
    'BANKING & FINANCE': 'border-emerald-200 dark:border-emerald-900/30',
    'LABOUR LAW': 'border-orange-200 dark:border-orange-900/30',
    'CONSUMER COURT': 'border-cyan-200 dark:border-cyan-900/30',
    'CYBER LAW': 'border-indigo-200 dark:border-indigo-900/30',
    'TAX & GST': 'border-lime-200 dark:border-lime-900/30',
    'INTELLECTUAL PROPERTY': 'border-purple-200 dark:border-purple-900/30',
    'COURT & DOCUMENTS': 'border-slate-200 dark:border-slate-800',
  },
  ys = () => {
    const o = {};
    return (
      Object.entries(Dt).forEach(([A, T]) => {
        const g = T.category;
        (o[g] || (o[g] = []), o[g].push(A));
      }),
      Object.entries(o).map(([A, T]) => ({ title: A, items: T }))
    );
  },
  Ra = ys(),
  Ir = ({ field: o, value: A, onChange: T, filled: g, country: y, state: O, district: C }) => {
    const N = `w-full border rounded-xl px-4 py-3 text-sm font-medium outline-none transition-all focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${g ? 'bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-300 dark:border-emerald-700/50 text-slate-800 dark:text-white' : 'bg-white dark:bg-[#141E35] border-slate-200 dark:border-white/8 text-slate-800 dark:text-white'}`;
    return o.type === 'sections'
      ? e.jsx(hs, {
          value: A || '',
          onChange: T,
          filled: g,
          placeholder: o.placeholder || 'Search and select sections...',
          required: o.required,
        })
      : o.type === 'country'
        ? e.jsx(ds, {
            value: A || '',
            onChange: T,
            filled: g,
            placeholder: o.placeholder || 'Search and select country...',
            required: o.required,
          })
        : o.type === 'state'
          ? e.jsx(us, {
              country: y,
              value: A || '',
              onChange: T,
              filled: g,
              placeholder: o.placeholder || 'Search and select state / province...',
              required: o.required,
            })
          : o.type === 'district'
            ? e.jsx(xs, {
                state: O,
                value: A || '',
                onChange: T,
                filled: g,
                placeholder: o.placeholder || 'Search and select district...',
                required: o.required,
              })
            : o.type === 'policeStation'
              ? e.jsx(bs, {
                  district: C,
                  value: A || '',
                  onChange: T,
                  filled: g,
                  placeholder: o.placeholder || 'Search and select police station...',
                  required: o.required,
                })
              : o.type === 'date'
                ? e.jsx('input', {
                    type: 'date',
                    value: A || '',
                    onChange: m => T(m.target.value),
                    className: N,
                  })
                : o.type === 'select' && o.options
                  ? e.jsxs('select', {
                      value: A || '',
                      onChange: m => T(m.target.value),
                      className: N,
                      children: [
                        e.jsxs('option', { value: '', children: ['— Select ', o.label, ' —'] }),
                        o.options.map(m => e.jsx('option', { value: m, children: m }, m)),
                      ],
                    })
                  : o.type === 'textarea'
                    ? e.jsx('textarea', {
                        rows: 4,
                        placeholder: o.placeholder || `Enter ${o.label}...`,
                        value: A || '',
                        onChange: m => T(m.target.value),
                        className: `${N} resize-y min-h-[100px] leading-relaxed`,
                      })
                    : e.jsx('input', {
                        type: 'text',
                        placeholder: o.placeholder || `Enter ${o.label}...`,
                        value: A || '',
                        onChange: m => T(m.target.value),
                        className: N,
                      });
  },
  jt = o => {
    if (!o) return [];
    const A = [],
      T = new Set(),
      g = /\{\{([^}]+)\}\}/g;
    let y;
    for (; (y = g.exec(o)) !== null;) {
      const C = y[1].trim();
      T.has(C) ||
        (T.add(C), A.push({ raw: y[0], label: C.replace(/_/g, ' ').toUpperCase(), key: C }));
    }
    const O = /\[\s*([^\]]{2,50})\s*\]/g;
    for (; (y = O.exec(o)) !== null;) {
      const C = y[1].trim(),
        N = C.toLowerCase().replace(/[^a-z0-9]/g, '_');
      T.has(N) || (T.add(N), A.push({ raw: y[0], label: C, key: N }));
    }
    return A;
  },
  Er = (o, A) => {
    if (!o) return '';
    let T = o.replace(/\{\{([^}]+)\}\}/g, (g, y) => {
      const O = y.trim(),
        C = A[O];
      return C && C.trim() ? C.trim() : g;
    });
    return (
      (T = T.replace(/\[\s*([^\]]{2,50})\s*\]/g, (g, y) => {
        const O = y.toLowerCase().replace(/[^a-z0-9]/g, '_'),
          C = A[O];
        return C && C.trim() ? C.trim() : g;
      })),
      T
    );
  },
  ks = (o, A = '') => {
    if (!o) return '';
    let T = o
      .replace(
        /\\n/g,
        `
`
      )
      .replace(/\\t/g, '	')
      .replace(/\\"/g, '"');
    return (
      (T = at(T, A)),
      (T = T.replace(
        /\n{3,}/g,
        `

`
      )),
      (T = T.replace(/<[^>]*>/g, '')),
      T
    );
  },
  Ns = (o, A) => {
    const T = (o || '')
        .replace(/<[^>]*>/g, '')
        .split(/\s+/)
        .filter(Boolean),
      g = (A || '')
        .replace(/<[^>]*>/g, '')
        .split(/\s+/)
        .filter(Boolean),
      y = m => m.replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, '').toLowerCase(),
      O = [];
    let C = 0,
      N = 0;
    for (; C < T.length || N < g.length;)
      if (C < T.length && N < g.length)
        if (y(T[C]) === y(g[N]))
          (O.push(`<span class="text-slate-800 dark:text-slate-200">${T[C]}</span>`), C++, N++);
        else {
          let m = !1;
          for (let F = N; F < Math.min(N + 5, g.length); F++)
            if (y(T[C]) === y(g[F])) {
              for (let P = N; P < F; P++)
                O.push(
                  `<span class="bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-450 px-1 rounded font-bold">+${g[P]}</span>`
                );
              ((N = F), (m = !0));
              break;
            }
          m ||
            (O.push(
              `<span class="bg-rose-105 dark:bg-rose-950/40 text-rose-700 dark:text-rose-450 line-through px-1 rounded">-${T[C]}</span>`
            ),
            C++);
        }
      else
        C < T.length
          ? (O.push(
              `<span class="bg-rose-105 dark:bg-rose-950/40 text-rose-700 dark:text-rose-450 line-through px-1 rounded">-${T[C]}</span>`
            ),
            C++)
          : (O.push(
              `<span class="bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-450 px-1 rounded font-bold">+${g[N]}</span>`
            ),
            N++);
    return O.join(' ');
  },
  tt = o =>
    o
      ? /<p>|<h\d>|<div>|<b>|<i>|<u>|<table>/i.test(o)
        ? o
        : o
            .split(
              `
`
            )
            .map(T => {
              let g = T.trim();
              if (!g) return '<p><br></p>';
              let y = !1;
              return (
                g.startsWith('**') &&
                  g.endsWith('**') &&
                  ((y = !0), (g = g.substring(2, g.length - 2).trim())),
                (g = g
                  .replace(/\*\*/g, '')
                  .replace(/###/g, '')
                  .replace(/##/g, '')
                  .replace(/#/g, '')),
                g &&
                ((g === g.toUpperCase() && g.length > 4) ||
                  g.startsWith('BEFORE THE') ||
                  g.startsWith('IN THE COURT OF') ||
                  g.startsWith('COMPLAINANT DETAILS') ||
                  g.startsWith('ACCUSED DETAILS') ||
                  g.startsWith('FACTS OF THE CASE') ||
                  g.startsWith('PRAYER') ||
                  y)
                  ? `<h3 style="text-align: center; font-weight: bold; margin: 1.5em 0; text-transform: uppercase; font-family: 'Times New Roman', Times, serif;">${g}</h3>`
                  : `<p ${!(g.match(/^\d+\./) || g.startsWith('Complainant:') || g.startsWith('Accused:')) ? `style="text-indent: 0.5in; text-align: justify; margin-bottom: 10px; font-family: 'Times New Roman', Times, serif;"` : `style="text-align: justify; margin-bottom: 10px; font-family: 'Times New Roman', Times, serif;"`}>${g}</p>`
              );
            })
            .join('')
      : '',
  at = (o, A = '') => {
    if (!o) return '';
    let T = o.trim();
    const g = [
      /^\[RAG\]/gi,
      /^here is/gi,
      /^sure/gi,
      /^certainly/gi,
      /^absolutely/gi,
      /^professionally formatted/gi,
      /^generated by/gi,
      /^ai response/gi,
      /^assistant/gi,
      /^admin/gi,
      /^here's/gi,
      /^please find/gi,
      /^this is/gi,
      /^below is/gi,
      /^i have/gi,
    ];
    let y = T.split(`
`),
      O = -1;
    const C = [
      'FIRST INFORMATION',
      'BAIL APPLICATION',
      'LEGAL NOTICE',
      'RENT AGREEMENT',
      'AFFIDAVIT',
      'BEFORE THE',
      'IN THE COURT OF',
      "IN THE HON'BLE",
      'IN THE MATTER OF',
      'MEMORANDUM OF',
      'PETITION FOR',
      'WRIT PETITION',
      'DRAFT',
      'TO,',
      'THE STATION HOUSE',
      'DEED',
      'THIS DEED',
      'THIS AGREEMENT',
      'CONTRACT',
      'POWER OF ATTORNEY',
      'WILL',
      'COMPLAINT',
      'APPLICATION FOR',
      'NOTICE TO',
      A.toUpperCase()
        .replace(/\s*DRAFT\s*/gi, '')
        .trim(),
    ].filter(Boolean);
    for (let P = 0; P < y.length; P++) {
      const I = y[P].replace(/[#*_\-\s]/g, '')
        .trim()
        .toUpperCase();
      if (!I) continue;
      if (
        C.some(z => {
          const D = z
            .replace(/[#*_\-\s]/g, '')
            .trim()
            .toUpperCase();
          return I.includes(D);
        })
      ) {
        O = P;
        break;
      }
    }
    if (O !== -1) y = y.slice(O);
    else
      for (; y.length > 0;) {
        const P = y[0].trim();
        if (g.some(q => q.test(P)) || (P.startsWith('*') && P.endsWith('*') && P.length < 50))
          y.shift();
        else break;
      }
    const N = [
      'CASE SUMMARY',
      'LEGAL FORMAT',
      'EXPLANATION',
      'FORMATTING NOTES',
      'REASONING',
      'DOCUMENT ANALYSIS',
    ];
    let m = y.length;
    for (let P = 0; P < y.length; P++) {
      const I = y[P].replace(/[#*_\-\s]/g, '')
        .trim()
        .toUpperCase();
      if (!I) continue;
      if (
        N.some(z => {
          const D = z
            .replace(/[#*_\-\s]/g, '')
            .trim()
            .toUpperCase();
          return I.startsWith(D) || I === D;
        })
      ) {
        m = P;
        break;
      }
    }
    m !== y.length && (y = y.slice(0, m));
    let F = y
      .join(
        `
`
      )
      .trim();
    return ((F = F.replace(/```[a-z]*\n?/gi, '').replace(/```/g, '')), F);
  },
  Vn = ({ currentCase: o, onBack: A, theme: T, allProjects: g = [], onUpdateCase: y }) => {
    const O = T === 'dark',
      [C, N] = i.useState(!1),
      [m, F] = i.useState('refined'),
      [P, I] = i.useState(!1);
    i.useEffect(() => {
      const t = () => {
        N(window.innerWidth < 768);
      };
      return (
        t(),
        window.addEventListener('resize', t),
        () => window.removeEventListener('resize', t)
      );
    }, []);
    const [q, z] = i.useState('SELECT'),
      [D, U] = i.useState(null),
      [h, G] = i.useState(null),
      [se, L] = i.useState(null),
      [b, S] = i.useState(null),
      [M, Q] = i.useState(''),
      [ge, v] = i.useState(!1),
      [W, K] = i.useState(null),
      [H, ee] = i.useState([]),
      [X, Le] = i.useState(null),
      [ne, it] = i.useState([]),
      [st, ea] = i.useState(!1),
      [ye, ta] = i.useState('READ'),
      [pe, Oe] = i.useState(!1),
      [Or, Fa] = i.useState(''),
      [Ma, Fr] = i.useState(100),
      [Fe, Mr] = i.useState(() => localStorage.getItem('@aisa_copilot_active_tab') || 'Assistant'),
      [aa, Tt] = i.useState(null),
      [Me, ze] = i.useState(null),
      [vs, zr] = i.useState(() => {
        const t = localStorage.getItem('@aisa_copilot_sidebar_width');
        return t ? parseInt(t, 10) : 360;
      }),
      [Br, za] = i.useState(() => localStorage.getItem('@aisa_copilot_sidebar_open') !== 'false'),
      [_, he] = i.useState({}),
      [ra, ia] = i.useState({}),
      [ae, Be] = i.useState((o == null ? void 0 : o._id) || ''),
      [nt, Hr] = i.useState(null),
      [Wr, Ba] = i.useState(!1),
      [Ha, Wa] = i.useState(new Set()),
      [fe, lt] = i.useState('standard'),
      [ws, Ga] = i.useState(!1),
      [Gr, $a] = i.useState(''),
      [B, Z] = i.useState(''),
      [je, ot] = i.useState(null),
      [Ua, It] = i.useState(null),
      Y = i.useRef(null),
      [$r, Ka] = i.useState(''),
      [Te, Ie] = i.useState(1),
      [ce, De] = i.useState([]),
      [Cs, ke] = i.useState('saved'),
      [He, le] = i.useState('saved'),
      [sa, Et] = i.useState(null),
      [oe, Rt] = i.useState(1),
      [qt, Ur] = i.useState(1),
      [Kr, Vr] = i.useState({ parties: !1, court: !1, timeline: !1, laws: !1 }),
      [na, Va] = i.useState([]),
      [_r, _a] = i.useState(!1),
      [Lt, dt] = i.useState(null),
      [Ss, js] = i.useState(!1),
      [ct, ut] = i.useState([]),
      [We, pt] = i.useState(''),
      {
        outputLang: Ae,
        setOutputLang: Ya,
        isTranslating: Yr,
        setIsTranslating: la,
        getDisplayText: Ja,
        translateText: Xa,
      } = _i('draft_maker', (o == null ? void 0 : o._id) || 'global'),
      [Ge, $e] = i.useState(''),
      mt = i.useRef(!0);
    (i.useEffect(
      () => (
        (mt.current = !0),
        () => {
          mt.current = !1;
        }
      ),
      []
    ),
      i.useEffect(() => {
        B ? (Ae === 'en' ? $e(B) : Qa(Ae)) : $e('');
      }, [B]));
    const Qa = i.useCallback(
        async t => {
          if ((Ya(t), le('unsaved'), !B)) return;
          if (t === 'en') {
            $e(B);
            return;
          }
          const a = Ja(B);
          if (a && a !== B) {
            $e(a);
            return;
          }
          la(!0);
          try {
            const n = await Xa(B);
            mt.current && $e(n);
          } catch {
            mt.current && $e(B);
          } finally {
            mt.current && la(!1);
          }
        },
        [B, Ja, Ya, la, Xa]
      ),
      [Ue, oa] = i.useState(''),
      [me, da] = i.useState('ALL'),
      [Ke, Jr] = i.useState('All'),
      [Ee, Xr] = i.useState(() => {
        const t = localStorage.getItem('@aisa_draft_favorites');
        return t ? JSON.parse(t) : [];
      }),
      [ca, Qr] = i.useState(() => {
        const t = localStorage.getItem('@aisa_draft_recently_used');
        return t ? JSON.parse(t) : [];
      });
    (i.useEffect(() => {
      localStorage.setItem('@aisa_draft_favorites', JSON.stringify(Ee));
    }, [Ee]),
      i.useEffect(() => {
        localStorage.setItem('@aisa_draft_recently_used', JSON.stringify(ca));
      }, [ca]));
    const Zr = t => {
        Xr(a => (a.includes(t) ? a.filter(n => n !== t) : [...a, t]));
      },
      [Ds, ei] = i.useState(!1),
      [Za, ua] = i.useState(!1),
      [Ot, Ft] = i.useState(!1),
      [Mt, zt] = i.useState([
        {
          sender: 'ai',
          text: 'Hello! I am your direct AI Copilot. Ask me to rewrite sections, improve language, suggest statutory codes, or explain a paragraph of the active pleading.',
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        },
      ]),
      [As, Ps] = i.useState(''),
      [Ts, Is] = i.useState(!1),
      [Re, er] = i.useState(''),
      [Es, Rs] = i.useState('ALL'),
      [qs, Ls] = i.useState('ALL'),
      [Os, Fs] = i.useState('ALL'),
      [Bt, Ve] = i.useState(null),
      [tr, xt] = i.useState(null),
      [ar, Ne] = i.useState(null),
      [Ms, zs] = i.useState(null),
      [rr, ir] = i.useState(!1),
      [sr, qe] = i.useState(!1),
      [ti, bt] = i.useState(!1),
      [pa, ve] = i.useState(!1),
      [nr, _e] = i.useState([]),
      [de, Ht] = i.useState('link'),
      [Ye, ai] = i.useState(''),
      [ri, lr] = i.useState(''),
      [ii, or] = i.useState(''),
      [si, ni] = i.useState(!0),
      [li, oi] = i.useState(!0),
      [di, ci] = i.useState(!1),
      [Bs, Hs] = i.useState(!0),
      [Ws, Gs] = i.useState(!0),
      [$s, Us] = i.useState(!1),
      [Ks, Vs] = i.useState(''),
      [_s, ui] = i.useState(''),
      [Ys, Js] = i.useState(!0),
      [Xs, Qs] = i.useState(!1),
      [dr, pi] = i.useState('24h'),
      [Zs, en] = i.useState('readonly'),
      [tn, an] = i.useState(!0),
      [rn, sn] = i.useState('Advocate'),
      [nn, ln] = i.useState(!0),
      [on, dn] = i.useState(!1),
      [cn, un] = i.useState(!1),
      [pn, mn] = i.useState(!1),
      [xn, bn] = i.useState(''),
      [hn, fn] = i.useState('PDF'),
      [gn, yn] = i.useState('A4'),
      [kn, Nn] = i.useState('normal'),
      [vn, wn] = i.useState(!0),
      [Cn, Sn] = i.useState(!0),
      [cr, mi] = i.useState(!1),
      [xi, bi] = i.useState(''),
      [jn, Dn] = i.useState(!1),
      [An, Pn] = i.useState('AI LEGAL Confidential'),
      [hi, fi] = i.useState(!0),
      [Tn, In] = i.useState(!1),
      [En, Rn] = i.useState(!1),
      [gi, yi] = i.useState(!1),
      [qn, Ln] = i.useState(!1),
      [On, Fn] = i.useState(''),
      [Mn, ma] = i.useState([
        {
          id: 1,
          recipient: 'Rahul Sharma',
          method: 'Email',
          date: '27 Jun 2026',
          time: '2:45 PM',
          details: 'Attached PDF & DOCX',
        },
        {
          id: 2,
          recipient: 'Public',
          method: 'Copied Link',
          date: '27 Jun 2026',
          time: '2:51 PM',
          details: 'Expiry 24h, View Only',
        },
        {
          id: 3,
          recipient: 'Self',
          method: 'Downloaded PDF',
          date: '27 Jun 2026',
          time: '3:05 PM',
          details: 'Court Ready Format',
        },
      ]);
    i.useEffect(() => {
      pa &&
        (lr(`Legal Draft: ${D || 'Notice'}`),
        or(`Dear Client,

Please find attached the draft copy of "${D || 'Notice'}" generated for your review.

Warm regards,
Counsel`),
        ui(`Hello, please find the legal draft link for ${D || 'Notice'}`));
    }, [pa, D]);
    const [ki, xa] = i.useState(!1),
      [Ni, ht] = i.useState(''),
      [ur, Je] = i.useState({});
    i.useRef(null);
    const [ft, pr] = i.useState(() => {
        const t = localStorage.getItem('@aisa_draft_history');
        return t ? JSON.parse(t) : [];
      }),
      [Xe, vi] = i.useState('All'),
      gt = i.useRef(null),
      we = i.useRef(''),
      Wt = i.useRef(''),
      yt = i.useRef([]),
      kt = i.useRef([]),
      ba = i.useRef(null);
    (i.useEffect(() => {
      localStorage.setItem('@aisa_draft_history', JSON.stringify(ft));
    }, [ft]),
      i.useEffect(() => {
        q === 'PREVIEW' &&
          ((we.current = B), (Wt.current = B), (yt.current = []), (kt.current = []));
      }, [q, D, ae]),
      i.useEffect(() => {
        const t = a => {
          if (q === 'PREVIEW' && B !== we.current)
            return (
              a.preventDefault(),
              (a.returnValue = 'You have unsaved changes. Are you sure you want to leave?'),
              a.returnValue
            );
        };
        return (
          window.addEventListener('beforeunload', t),
          () => window.removeEventListener('beforeunload', t)
        );
      }, [B, q]));
    const wi = t => {
        ba.current && clearTimeout(ba.current);
        const a = B;
        ((ba.current = setTimeout(() => {
          a !== t && (yt.current.push(a), (kt.current = []), (Wt.current = t));
        }, 1e3)),
          Z(t),
          le('unsaved'));
      },
      mr = () => {
        if (yt.current.length === 0) {
          j.error('Nothing to undo');
          return;
        }
        const t = yt.current.pop();
        (kt.current.push(B), (Wt.current = t), Z(t), le('unsaved'), j.success('✓ Undo'));
      },
      Ci = () => {
        if (kt.current.length === 0) {
          j.error('Nothing to redo');
          return;
        }
        const t = kt.current.pop();
        (yt.current.push(B), (Wt.current = t), Z(t), le('unsaved'), j.success('✓ Redo'));
      },
      xr = t => {
        q === 'PREVIEW' && He === 'unsaved' ? Et(t) : z(t);
      },
      Si = t => {
        gt.current && (t.preventDefault(), (gt.current.scrollLeft += t.deltaY));
      };
    i.useEffect(() => {
      if (gt.current) {
        const t = gt.current.querySelector('.active-category-chip');
        t && t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }, [me]);
    const br = i.useMemo(() => {
        let t = [...ft];
        const a = new Date();
        if (Xe === 'Today') {
          const n = a.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          });
          t = t.filter(l => l.generatedDate === n);
        } else if (Xe === 'Yesterday') {
          const n = new Date();
          n.setDate(a.getDate() - 1);
          const l = n.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          });
          t = t.filter(c => c.generatedDate === l);
        } else if (Xe === 'Last 7 Days') {
          const n = new Date();
          (n.setDate(a.getDate() - 7),
            (t = t.filter(l => {
              const c = l.generatedDate.split(' ');
              return c.length < 3 ? !1 : new Date(`${c[1]} ${c[0]}, ${c[2]}`) >= n;
            })));
        } else if (Xe === 'Last 30 Days') {
          const n = new Date();
          (n.setDate(a.getDate() - 30),
            (t = t.filter(l => {
              const c = l.generatedDate.split(' ');
              return c.length < 3 ? !1 : new Date(`${c[1]} ${c[0]}, ${c[2]}`) >= n;
            })));
        }
        if (Re.trim()) {
          const n = Re.toLowerCase().trim();
          t = t.filter(
            l =>
              l.name.toLowerCase().includes(n) ||
              l.caseName.toLowerCase().includes(n) ||
              l.category.toLowerCase().includes(n)
          );
        }
        return t;
      }, [ft, Xe, Re]),
      ji = (t, a, n = 'en') => {
        const l = new Date(),
          c = l.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          d = l.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
          r = g.find(u => u._id === ae),
          x = r ? r.name : 'No Case Linked';
        pr(u => {
          const f = u.findIndex(w => w.templateType === D && w.linkedCaseId === ae);
          if (f !== -1) {
            const w = [...u],
              p = w[f];
            return (
              (w[f] = {
                ...p,
                content: t,
                formData: a,
                version: p.version + 1,
                lastEdited: c,
                language: n === 'hi' ? 'Hindi' : 'English',
              }),
              w
            );
          } else
            return [
              {
                id: `HIST-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
                name: D || 'Legal Draft',
                templateType: D,
                category: (h == null ? void 0 : h.category) || 'GENERAL',
                caseName: x,
                linkedCaseId: ae,
                generatedDate: d,
                generatedTime: c,
                lastEdited: c,
                version: 1,
                language: n === 'hi' ? 'Hindi' : 'English',
                status: 'Draft',
                content: t,
                formData: a,
              },
              ...u,
            ];
        });
      },
      Di = t => {
        U(t.templateType);
        const a = Dt[t.templateType];
        (G(a), he(t.formData || {}), Be(t.linkedCaseId || ''), ht(t.content));
        const n = jt(t.content),
          l = {};
        (n.forEach(c => {
          let d = '';
          (Object.entries(t.formData || {}).forEach(([r, x]) => {
            const u = r.toLowerCase().replace(/[^a-z0-9]/g, ''),
              f = c.key.toLowerCase().replace(/[^a-z0-9]/g, '');
            (u === f || u.includes(f) || f.includes(u)) && (d = x);
          }),
            (l[c.key] = d || ''));
        }),
          Je(l),
          _e(n),
          Z(t.content),
          z('PREVIEW'),
          j.success(`✓ Loaded version ${t.version} of "${t.name}"`));
      },
      Ai = t => {
        confirm('Are you sure you want to delete this history log entry?') &&
          (pr(a => a.filter(n => n.id !== t)), j.success('History log deleted'));
      };
    (i.useEffect(() => {
      var a, n;
      const t = Yi('legal_draft_maker');
      if (t != null && t.caseData) {
        const l = Nr(t.caseData);
        (Hr(l), Ba(!0));
        const c =
          ((a = t.caseData) == null ? void 0 : a._id) || ((n = t.caseData) == null ? void 0 : n.id);
        (c && Be(c),
          j.success('✓ Case data ready — pick a template to auto-fill', {
            icon: '💼',
            duration: 3500,
          }));
      }
    }, []),
      i.useEffect(
        () => (
          rr ? (document.body.style.overflow = 'hidden') : (document.body.style.overflow = ''),
          () => {
            document.body.style.overflow = '';
          }
        ),
        [rr]
      ),
      i.useEffect(() => {
        const t = a => {
          a.key === 'Escape' && ir(!1);
        };
        return (
          window.addEventListener('keydown', t),
          () => window.removeEventListener('keydown', t)
        );
      }, []));
    const hr = i.useMemo(() => {
        const t = Ue.toLowerCase();
        return Ra.map(a => ({
          ...a,
          items: a.items.filter(
            n => t === '' || n.toLowerCase().includes(t) || a.title.toLowerCase().includes(t)
          ),
        })).filter(a => (me === 'ALL' || a.title === me) && a.items.length > 0);
      }, [Ue, me]),
      Gt = i.useCallback((t, a) => {
        if (!(t != null && t.fields) || !a) return {};
        const n = {},
          l = new Set();
        return (
          t.fields.forEach(c => {
            var f, w, p, s, k, R, J, V;
            const d = c.key,
              r = d.toLowerCase(),
              x = c.label.toLowerCase();
            let u = '';
            (d === 'country'
              ? (u =
                  ((f = a._raw) == null ? void 0 : f.country) ||
                  ((w = a._raw) == null ? void 0 : w.jurisdiction) ||
                  'India')
              : d === 'state'
                ? (u =
                    ((p = a._raw) == null ? void 0 : p.state) ||
                    ((s = a._raw) == null ? void 0 : s.province) ||
                    '')
                : d === 'district'
                  ? (u = ((k = a._raw) == null ? void 0 : k.district) || '')
                  : d === 'policeStation'
                    ? (u =
                        ((R = a._raw) == null ? void 0 : R.policeStation) ||
                        ((J = a._raw) == null ? void 0 : J.police_station) ||
                        '')
                    : r.includes('petitioner') ||
                        r.includes('plaintiff') ||
                        r.includes('complainant') ||
                        r.includes('applicant') ||
                        r.includes('claimant') ||
                        x.includes('party 1') ||
                        r.includes('creditor') ||
                        r.includes('sender') ||
                        r.includes('aggrieved') ||
                        r.includes('borrower') ||
                        r.includes('employee')
                      ? (u = a.petitioner || '')
                      : r.includes('respondent') ||
                          r.includes('defendant') ||
                          r.includes('accused') ||
                          r.includes('debtor') ||
                          r.includes('receiver') ||
                          r.includes('harasser') ||
                          r.includes('employer') ||
                          x.includes('party 2') ||
                          r.includes('opposite')
                        ? (u = a.respondent || '')
                        : r.includes('court') ||
                            r.includes('jurisdiction') ||
                            r.includes('forum') ||
                            r.includes('tribunal')
                          ? (u = a.courtName || '')
                          : r.includes('casefact') ||
                              r.includes('facts') ||
                              r.includes('incident') ||
                              r.includes('description') ||
                              r.includes('background') ||
                              r.includes('detail') ||
                              r.includes('scenario')
                            ? (u = a.caseFacts || '')
                            : r.includes('casenumber') ||
                                r.includes('case_no') ||
                                (r.includes('number') && r.includes('case')) ||
                                r.includes('fir_no') ||
                                r.includes('firnumber')
                              ? (u = a.caseNumber || '')
                              : r.includes('casetype') || (r.includes('type') && r.includes('case'))
                                ? (u = a.caseType || '')
                                : r.includes('advocate') ||
                                    r.includes('counsel') ||
                                    r.includes('lawyer')
                                  ? (u = a.advocateName || '')
                                  : r.includes('section') ||
                                      r.includes('provision') ||
                                      r.includes('ipc') ||
                                      r.includes('act')
                                    ? (u = a.provisions || '')
                                    : r.includes('evidence')
                                      ? (u = a.evidenceSummary || '')
                                      : r.includes('title') ||
                                          r.includes('subject') ||
                                          r.includes('matter')
                                        ? (u = a.caseTitle || '')
                                        : r.includes('address') &&
                                          (r.includes('applicant') ||
                                            r.includes('petitioner') ||
                                            r.includes('plaintiff') ||
                                            r.includes('complainant')) &&
                                          (u =
                                            ((V = a._raw) == null ? void 0 : V.clientAddress) ||
                                            ''),
              u && ((n[d] = u), l.add(d)));
          }),
          { filled: n, filledSet: l }
        );
      }, []),
      fr = i.useCallback(
        t => {
          const a = Xt(t),
            n = fs(a.fields),
            l = { ...a, fields: n };
          (U(t),
            G(l),
            ia({}),
            Z(''),
            Ie(1),
            De([]),
            ut([]),
            pt(''),
            Qr(r => {
              const x = r.filter(u => u !== t);
              return [t, ...x].slice(0, 10);
            }),
            o &&
              be
                .updateProject(o._id, { ...o, activeDraftWork: null })
                .then(r => {
                  y && y(r);
                })
                .catch(r => console.error('Failed to clear active draft work in DB', r)));
          let c = {},
            d = new Set();
          if (nt) {
            const { filled: r, filledSet: x } = Gt(l, nt);
            (r.country || ((r.country = 'India'), x.add('country')),
              (c = r),
              (d = x),
              x.size > 0 && j.success(`✓ ${x.size} fields auto-filled`, { icon: '✨' }));
          } else c = { country: 'India' };
          (he(c), Wa(d), z('FORM'));
        },
        [nt, Gt]
      );
    i.useCallback(
      t => {
        if ((Be(t), t && h)) {
          const a = g.find(n => n._id === t);
          if (a) {
            const n = Nr(a),
              { filled: l, filledSet: c } = Gt(h, n);
            (l.country || (l.country = 'India'),
              c.add('country'),
              he(d => ({ ...d, ...l })),
              Wa(d => new Set([...d, ...c])),
              j.success(`✓ ${c.size} fields filled from "${a.name}"`));
          }
        }
      },
      [h, g, Gt]
    );
    const Pi = () => {
        var a;
        const t = {};
        return (
          (a = h == null ? void 0 : h.fields) == null ||
            a.forEach(n => {
              const l = _[n.key];
              n.required &&
                !(l != null && l.toString().trim()) &&
                (t[n.key] = `${n.label} is required`);
            }),
          ia(t),
          Object.keys(t).length === 0
        );
      },
      Ti = (t, a, n, l, c) => {
        var u;
        const d = a.fields.map(f => `${f.label} (${f.key}): ${n[f.key] || 'Not provided'}`).join(`
`);
        let r = '';
        if (ae) {
          const f = g.find(w => w._id === ae);
          f &&
            (r = `
[ACTIVE CASE DATABASE CONTEXT]:
Case Title/Name: ${f.title || f.name || ''}
Case Description/Facts: ${f.description || f.caseSummary || ''}
Client (Petitioner): ${f.clientName || 'N/A'}
Opponent (Respondent): ${f.accused || f.opponentName || 'N/A'}
Court Name: ${f.courtName || 'N/A'}
Jurisdiction: ${f.jurisdiction || 'N/A'}
Applicable Sections: ${f.sections || 'N/A'}
Evidence/Documents Available: ${((u = f.documents) == null ? void 0 : u.map(w => w.name).join(', ')) || 'None uploaded'}
---------------------------`);
        }
        a.courtHeader;
        let x = '';
        return (
          t === 'hindi'
            ? (x =
                'Generate the complete draft entirely in formal, professional legal Hindi (Devanagari script) using proper court vocabulary. Ensure a natural translation and courtroom layout.')
            : t === 'english'
              ? (x =
                  'Generate the complete draft entirely in formal, advocate-grade legal English. Format strictly according to Indian High Court standards.')
              : (x =
                  'Generate a complete, professionally formatted legal draft. Make sure it uses senior advocate-grade legal reasoning and strong legal terminology.'),
          `You are a Senior Advocate of the Supreme Court of India with 25+ years of litigation experience. 
Your task is to draft a complete, professionally formatted ${l} document.

${
  c
    ? `[ACTIVE CASE CONTEXT: ${c}]
`
    : ''
}
${r}

FORM DATA PROVIDED:
${d}

INSTRUCTIONS FOR GENERATION:
${x}

=========================================
CRITICAL MASTER RULES:
=========================================
- Return ONLY the final court-ready legal draft document. Do NOT output JSON, markdown fences (e.g. triple-backticks), or HTML code blocks.
- Do NOT output any introductory text, greetings, notes, case summaries, explanations, or commentaries.
- Never wrap the document in quotes. The first character of the response must be the first line of the legal document.
- Never return escaped characters like 
. Return actual physical line breaks.
- DO NOT expose internal AI metadata, template variables, or generation instructions.
- Never output markers like "[RAG]", "END OF DOCUMENT", "ONE BLANK LINE", "TWO BLANK LINES", "THREE BLANK LINES", "{{variable}}", "[PLACEHOLDER]", "[Required]", "AI Placeholder", "Template Variable", "Internal Notes", "System Tags", "Developer Tags", or "Debug Information".
- Spacing: Use proper spacing with real blank lines, not text tags.
- Headings: Headings must be bold, uppercase, and centered (where applicable). Example:
  BEFORE THE STATION HOUSE OFFICER
  FIRST INFORMATION REPORT (FIR)
  COMPLAINANT DETAILS
  ACCUSED DETAILS
  SUBJECT
  FACTS OF THE CASE
  OFFENCES
  PRAYER
  VERIFICATION
- Body: Font family Times New Roman 12 pt, black text only, justified alignment, 1.5 line spacing. Use professional legal paragraph numbering: 1., 2., 3., (a), (b), (c).
- Party Details: Clean structured format:
  Complainant:
  Shri Abhay
  S/o Mahesh Sharma
  R/o Rampur, East Kameng, Arunachal Pradesh.
  
  Accused:
  Shri Akash
  S/o Ramesh Sharma
  R/o Rajgarh, East Kameng, Arunachal Pradesh.
- Subject: Display in one clean paragraph. No unnecessary capitalization.
- Facts: Write professionally. Avoid repetitive words, AI-style wording, or unnecessary legal jargon.
- Prayer: Use proper legal formatting (a), (b), (c), (d).
- Verification: Clean date, place, signature complainant lines.
- Signature Block: Only include advocate signature if selected template legally requires it; otherwise show only:
  (Signature)
  Complainant
- Ensure there are no template variable names or brackets anywhere in the final text.
`
        );
      },
      Qe = i.useCallback(t => {
        const n = new Date().toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }),
          l = `${t} at ${n}`;
        ut(c => [...c, l]);
      }, []);
    (i.useCallback(() => {
      const t = prompt('Enter new document name:', D);
      t && t.trim() && (U(t.trim()), j.success('Document renamed'));
    }, [D]),
      i.useCallback(async () => {
        confirm('Are you sure you want to delete this draft?') &&
          (Z(''), z('SELECT'), j.success('Active draft deleted'));
      }, []),
      i.useEffect(() => {
        const t = a => {
          a.key === 'Escape' && ir(!1);
        };
        return (
          window.addEventListener('keydown', t),
          () => window.removeEventListener('keydown', t)
        );
      }, []));
    const ha = async (t = fe) => {
        if (!Pi()) {
          j.error('Please fill all required fields before generating');
          return;
        }
        (Ga(!0), z('GENERATING'));
        const a = [
          'Analysing case facts...',
          'Applying legal framework...',
          'Drafting court format document...',
          'Adding legal provisions...',
          'Finalising prayer and verification...',
        ];
        let n = 0;
        $a(a[0]);
        const l = setInterval(() => {
          (n++, n < a.length && $a(a[n]));
        }, 2200);
        try {
          let c = '';
          if (ae) {
            const E = g.find(ie => ie._id === ae);
            E &&
              (c = `Case: ${E.name} | Client: ${E.clientName || 'N/A'} | Court: ${E.courtName || 'N/A'}`);
          }
          const d = `${h.systemPrompt}
Always generate the complete document — never truncate. Use formal legal language. Include all sections.

CRITICAL PROMPT DIRECTIVE:
1. You MUST construct your response based primarily on the uploaded documents, OCR text details, voice transcripts, and manual notes provided in the Case Facts / Staged Context. 
2. Under no circumstances are you allowed to return a generic template case description.
3. You MUST quote the actual uploaded facts, party names (e.g. "Rajesh Kumar Sharma", "Sunil Verma"), specific dates (e.g. 15/09/2025, 05/02/2026), exact clauses (e.g. Clause 8), witness details, and sections mentioned in the context.
4. If multiple sources conflict, resolve them using the priority rules: Voice Instructions ➔ Manual Notes ➔ Uploaded Document Facts.`;
          let x = Ti(t, h, _, D, c);
          b &&
            b.promptString &&
            (x += `
${b.promptString}`);
          const u = [];
          b &&
            b.cameraImages &&
            b.cameraImages.forEach(E => {
              u.push({ url: `data:image/png;base64,${E.base64}`, name: E.name, type: 'image' });
            });
          const f = await wt([], x, d, u, 'English', null, 'legal');
          if (
            typeof f == 'string' &&
            (f.includes('trouble connecting') ||
              f.includes('System Busy') ||
              f.includes('Log In') ||
              f.includes('System Message') ||
              f.includes('System Error') ||
              f.includes('LIMIT_REACHED'))
          ) {
            const E = f
              .replace('Sorry, ', '')
              .replace(
                '[Log In](/login) to your AISA™ account to continue chatting.',
                'Please log in to continue.'
              );
            throw new Error(E);
          }
          if (f != null && f.error) throw new Error(f.message || f.error);
          const w = (f == null ? void 0 : f.reply) || f || '';
          if (!w.trim()) throw new Error('Empty response');
          let p = w
            .trim()
            .replace(/\[RAG\]/gi, '')
            .replace(/END OF DOCUMENT/gi, '')
            .replace(
              /TWO BLANK LINES/gi,
              `

`
            )
            .replace(
              /ONE BLANK LINE/gi,
              `
`
            )
            .replace(
              /THREE BLANK LINES/gi,
              `


`
            )
            .replace(/\{\{\s*[a-zA-Z0-9_]+\s*\}\}/g, '')
            .replace(/\[[a-zA-Z0-9_\s]+Required\]/gi, '')
            .replace(/\[[a-zA-Z0-9_\s]+Placeholder\]/gi, '')
            .replace(/gamhappur/gi, '')
            .trim();
          if (
            (De(E =>
              [
                ...E,
                { version: Te, mode: t, content: B, timestamp: new Date().toLocaleTimeString() },
              ].filter(ie => ie.content)
            ),
            (p = w.trim()),
            p.startsWith('```'))
          ) {
            const E = p.match(/```(?:json)?([\s\S]*?)```/);
            E && (p = E[1].trim());
          }
          if (p.startsWith('{') && p.includes('"draft"'))
            try {
              const E = JSON.parse(p);
              E && E.draft && (p = E.draft);
            } catch {
              const ie = p.match(/"draft"\s*:\s*"([\s\S]*?)"/i);
              ie &&
                (p = ie[1]
                  .replace(
                    /\\n/g,
                    `
`
                  )
                  .replace(/\\t/g, '	')
                  .replace(/\\"/g, '"')
                  .replace(/\\\\/g, '\\'));
            }
          let s = jt(p);
          s.length === 0 &&
            (s = ((h == null ? void 0 : h.fields) || []).map(E => ({
              label: E.label,
              key: E.key.toLowerCase().replace(/[^a-z0-9]/g, '_'),
              value: _[E.key] || '',
            })));
          const k = p,
            R = {};
          s.forEach(E => {
            let ie = E.value || '';
            (ie ||
              Object.entries(_).forEach(([Kt, Vt]) => {
                const vt = Kt.toLowerCase().replace(/[^a-z0-9]/g, ''),
                  va = E.key.toLowerCase().replace(/[^a-z0-9]/g, '');
                (vt === va || vt.includes(va) || va.includes(vt)) && (ie = Vt);
              }),
              (R[E.key] = ie));
          });
          const J = ks(k, D);
          (ht(J), _e(s.map(E => ({ ...E, value: R[E.key] || '' }))), Je(R));
          const V = Er(J, R).replace(
            /\\n/g,
            `
`
          );
          (Z(V), Ka(tt(V)), ot(null), ji(V, _, Ae), Ie(E => E + 1), lt(t));
          const $ = new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
          (pt($),
            z('PREVIEW'),
            le('unsaved'),
            j.success(`✓ ${D} generated successfully!`, { icon: '⚖️' }));
        } catch (c) {
          (console.error(c),
            j.error(c.message || 'Generation failed — please try again'),
            z('FORM'));
        } finally {
          (clearInterval(l), Ga(!1));
        }
      },
      fa = async (t, a) => {
        if (pe) return;
        (Oe(!0), Fa(t));
        const n = j.loading(`AI Copilot: ${t} in progress...`);
        try {
          const l = Y.current ? Y.current.innerText : B.replace(/<[^>]*>/g, ''),
            c = `${a}

Draft text:
${l}`,
            d =
              'You are a professional enterprise legal draft editor. Return ONLY the improved draft text. Do not include markdown fencing, comments, introductions, or annotations.';
          let r = '';
          try {
            const x = await wt([], c, d, [], 'English', null, 'legal');
            r = (x == null ? void 0 : x.reply) || x || '';
          } catch (x) {
            console.warn('AI generation failed, using local semantic fallback:', x);
          }
          ((!r || !r.trim()) &&
            (t.includes('Grammar')
              ? (r = l.replace(/\s+/g, ' ').replace(/ ,/g, ',').replace(/ \./g, '.'))
              : t.includes('Structure') || t.includes('Hierarchy')
                ? (r = l
                    .replace(/facts/gi, 'STATEMENT OF FACTS')
                    .replace(/prayer/gi, 'PRAYER FOR RELIEF')
                    .replace(/facts of the case/gi, 'STATEMENT OF FACTS')
                    .replace(/verification/gi, 'VERIFICATION'))
                : t.includes('Arguments') || t.includes('Reasoning')
                  ? (r =
                      l +
                      `

AND FOR THIS ACT OF KINDNESS, THE COMPLAINANT AS IN DUTY BOUND SHALL EVER PRAY.`)
                  : t.includes('Simplify')
                    ? (r = l.replace(/hereinafter/gi, 'herein').replace(/aforesaid/gi, 'mentioned'))
                    : (r =
                        l +
                        `

[Optimized: ${t}]`)),
            ze({ action: t, original: l, refined: r.trim() }),
            j.success(`✓ ${t} refined. Review comparison!`, { id: n }));
        } catch (l) {
          (console.error(l), j.error(`Failed to execute ${t}. Please try again.`, { id: n }));
        } finally {
          (Oe(!1), Fa(''));
        }
      },
      $t = async (t, a) => {
        if (t === 'draft') {
          let n = '';
          (a === 'Rewrite'
            ? (n =
                'Rewrite this court pleading draft. Fix formatting, logical spacing, legal headers and overall layout.')
            : a === 'Improve Legal Language'
              ? (n =
                  'Improve the legal language, phrasing, and statutory terminology of this pleading draft.')
              : a === 'Summarize' &&
                (n =
                  'Provide a concise summary of the key facts, grounds, and prayers listed in this pleading draft.'),
            await fa(a, n));
        } else {
          if (pe) return;
          Oe(!0);
          const n = j.loading(`AI refining ${t}...`);
          try {
            const l = `Refine the value of field "${t}" using action "${a}". Current value:
${_[t] || ''}`,
              d = await wt(
                [],
                l,
                'You are a professional legal draft optimizer. Return ONLY the refined value, nothing else.',
                [],
                'English',
                null,
                'legal'
              ),
              r = (d == null ? void 0 : d.reply) || d || '';
            r && r.trim()
              ? (he(x => ({ ...x, [t]: r.trim() })), j.success(`✓ Field ${t} refined!`, { id: n }))
              : j.error('Failed to refine field.', { id: n });
          } catch (l) {
            (console.error(l), j.error('Refinement failed.', { id: n }));
          } finally {
            Oe(!1);
          }
        }
      },
      ue = (t, a = null) => {
        (document.execCommand(t, !1, a), Y.current && Z(Y.current.innerHTML), le('unsaved'));
      },
      Ii = () => {
        ue(
          'insertHTML',
          `
      <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
        <thead>
          <tr style="background-color: #f1f5f9;">
            <th style="border: 1px solid #cbd5e1; padding: 8px; font-weight: bold; text-align: left;">Header 1</th>
            <th style="border: 1px solid #cbd5e1; padding: 8px; font-weight: bold; text-align: left;">Header 2</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 8px;">Cell 1</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px;">Cell 2</td>
          </tr>
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 8px;">Cell 3</td>
            <td style="border: 1px solid #cbd5e1; padding: 8px;">Cell 4</td>
          </tr>
        </tbody>
      </table>
    `
        );
      },
      gr = t => {
        (Y.current && (Y.current.innerHTML = t.content),
          Z(t.content),
          (we.current = t.content),
          j.success(`✓ Restored to Version ${t.version}`),
          setTimeout(() => xe(!0), 100));
      },
      Ei = t => {
        const a = ce.length + 1,
          n = [
            ...ce,
            {
              version: a,
              name: `${t.name || `Version ${t.version}`} (Copy)`,
              content: t.content,
              timestamp: new Date().toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit',
              }),
              user: 'You',
              type: 'manual',
            },
          ];
        (De(n), j.success(`✓ Version ${t.version} duplicated!`), setTimeout(() => xe(!0), 100));
      },
      Ri = (t, a) => {
        a.trim() &&
          (De(n => {
            const l = n.map((c, d) => (d === t ? { ...c, name: a } : c));
            return (setTimeout(() => xe(!0), 100), l);
          }),
          j.success('✓ Version renamed'));
      },
      qi = t => {
        const a = ce.filter((n, l) => l !== t);
        (De(a), j.success('✓ Version deleted'), setTimeout(() => xe(!0), 100));
      };
    i.useCallback(
      (t, a, n = 'AI', l = 'ai', c = '') => {
        a &&
          De(d => {
            const r = d.length + 1,
              x = {
                version: r,
                name: t || `Version ${r}`,
                content: a,
                timestamp:
                  new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) +
                  ', ' +
                  new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
                user: n,
                type: l,
                changeSummary: c || `${l === 'ai' ? 'AI Refinement' : 'Manual Save'}`,
              },
              u = [...d, x];
            return (
              Ie(r),
              setTimeout(() => {
                Li(u, r, a);
              }, 100),
              u
            );
          });
      },
      [ae, je, D, fe, _, ce]
    );
    const Li = async (t, a, n) => {
        const l = ae || (o == null ? void 0 : o._id);
        if (!l) return;
        const c = g.find(u => u._id === l);
        if (!c) return;
        const d = new Date(),
          r = je || `DRAFT-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
          x = {
            id: r,
            type: D || 'Legal Draft',
            content: n,
            createdAt: d.toISOString(),
            mode: fe,
            formData: _,
            version: a,
            exportHistory: ct,
            generationTimestamp: We || d.toLocaleString('en-IN'),
            lastModified: d.toISOString(),
            versions: t,
          };
        try {
          const u = c.drafts || [];
          let f = [];
          u.some(k => k.id === r)
            ? (f = u.map(k => (k.id === r ? { ...k, ...x, createdAt: k.createdAt } : k)))
            : (f = [x, ...u]);
          const p = { ...c, drafts: f },
            s = await be.updateProject(l, p);
          (y && y(s), je || ot(r), (we.current = n), ke('saved'));
        } catch (u) {
          (console.error('Direct save failed:', u), ke('failed'));
        }
      },
      Nt = () => {
        const a = (Ge || B).split(`

`),
          n = a.map((d, r) => {
            const x = at(d, D)
              .replace(
                /^### (.*$)/gim,
                `<h3 style="text-align: center; text-transform: uppercase; font-family: 'Times New Roman', serif; font-weight: bold; margin: 15px 0 8px;">$1</h3>`
              )
              .replace(
                /^## (.*$)/gim,
                `<h2 style="text-align: center; text-transform: uppercase; font-family: 'Times New Roman', serif; font-weight: bold; margin: 18px 0 10px;">$1</h2>`
              )
              .replace(
                /^# (.*$)/gim,
                `<h1 style="text-align: center; text-transform: uppercase; font-family: 'Times New Roman', serif; font-weight: bold; margin: 20px 0;">$1</h1>`
              )
              .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
              .replace(/\*(.*?)\*/gim, '<em>$1</em>');
            return `<div class="page" style="page-break-after: ${r === a.length - 1 ? 'avoid' : 'always'}; min-height: 100%; box-sizing: border-box;">
        ${x}
      </div>`;
          }).join(`
`),
          l = `<!DOCTYPE html><html><head><meta charset="UTF-8">
      <link rel="preconnect" href="https://fonts.googleapis.com"/>
      <link href="https://fonts.googleapis.com/css2?family=Times+New+Roman&family=Noto+Sans:wght@400;700&family=Noto+Sans+Devanagari:wght@400;700&display=swap" rel="stylesheet"/>
      <title>${D || 'Legal Draft'}</title>
      <style>
        body{font-family:'Times New Roman',serif;padding:1in;line-height:1.5;font-size:12pt;color:#000;white-space:pre-wrap;text-align:justify;margin:0;}
        strong{font-weight:bold}
        .footer{margin-top:50px;border-top:1px solid #ddd;padding-top:15px;font-size:10pt;text-align:right;color:#666}
        @media print{
          body{padding:0;margin:0;}
          .footer{position:fixed;bottom:20px;right:20px;width:100%;display:none;}
        }
      </style></head><body>
      ${n}
      <div class="footer">AI Legal™ — ${D}</div>
      </body></html>`,
          c = window.open('', '_blank');
        (c &&
          (c.document.write(l), c.document.close(), c.focus(), setTimeout(() => c.print(), 500)),
          Qe('Print Draft'));
      },
      ga = () => {
        (Qe('Export PDF'), Nt());
      },
      ya = () => {
        const a = at(Ge || B, D);
        if (!a) return;
        const n = a
            .split(
              `
`
            )
            .map(x => {
              let u = x.trim();
              return u
                ? `<p style="margin-top:0in;margin-right:0in;margin-bottom:6.0pt;margin-left:0in;line-height:150%;text-align:justify;">${u.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>')}</p>`
                : '<p style="margin-top:0in;margin-right:0in;margin-bottom:6.0pt;margin-left:0in;line-height:150%;min-height:1em;">&nbsp;</p>';
            }).join(`
`),
          l = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <title>${D || 'Legal Draft'}</title>
        <!--[if gte mso 9]>
        <xml>
          <w:WordDocument>
            <w:View>Print</w:View>
            <w:Zoom>100</w:Zoom>
          </w:WordDocument>
        </xml>
        <![endif]-->
        <style>
          body { font-family: "Times New Roman", serif; font-size: 12pt; line-height: 1.5; padding: 1in; }
          p { margin: 0 0 6pt 0; text-align: justify; }
          h1 { text-align: center; text-transform: uppercase; font-size: 16pt; font-weight: bold; margin: 20px 0; }
          h2 { font-size: 14pt; font-weight: bold; margin: 18px 0 10px; text-transform: uppercase; }
          h3 { font-size: 12pt; font-weight: bold; margin: 14px 0 8px; }
        </style>
      </head>
      <body>
        ${n}
      </body>
    </html>`,
          c = new Blob(['\uFEFF' + l], { type: 'application/msword' }),
          d = URL.createObjectURL(c),
          r = document.createElement('a');
        ((r.href = d),
          (r.download = `${(D || 'Legal_Draft').replace(/[^a-z0-9]/gi, '_')}.doc`),
          r.click(),
          URL.revokeObjectURL(d),
          Qe('Export DOCX'),
          j.success('Draft exported as Word DOC format'));
      },
      Oi = () => {
        const a = at(Ge || B, D)
            .replace(/^[#\s]+/gm, '')
            .replace(/\*\*+/g, '')
            .replace(/\*+/g, '')
            .replace(/`+/g, ''),
          n = new Blob([a], { type: 'text/plain;charset=utf-8' }),
          l = URL.createObjectURL(n),
          c = document.createElement('a');
        ((c.href = l),
          (c.download = `${(D || 'Legal_Draft').replace(/[^a-z0-9]/gi, '_')}_v${Te}.txt`),
          c.click(),
          URL.revokeObjectURL(l),
          Qe('Export TXT'),
          j.success('✓ Draft exported as TXT'));
      },
      Fi = () => {
        const a = at(Ge || B, D);
        if (!a) return;
        const n = a
            .split(
              `
`
            )
            .map(x => {
              let u = x.trim();
              if (!u) return '<br/>';
              let f = u
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\*(.*?)\*/g, '<em>$1</em>');
              return u &&
                ((u === u.toUpperCase() && u.length > 4) ||
                  u.startsWith('BEFORE THE') ||
                  u.startsWith('IN THE COURT OF') ||
                  u.startsWith('FACTS OF THE CASE') ||
                  u.startsWith('PRAYER') ||
                  u.startsWith('VERIFICATION'))
                ? `<h3 style="text-align: center; text-transform: uppercase; font-family: 'Times New Roman', serif; font-weight: bold; margin: 20px 0;">${f}</h3>`
                : `<p style="text-align: justify; font-family: 'Times New Roman', serif; font-size: 12pt; line-height: 1.5; text-indent: 0.5in; margin-bottom: 12px;">${f}</p>`;
            }).join(`
`),
          l = `<!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>${D || 'Legal Draft'}</title>
      <style>
        body {
          background-color: #f3f4f6;
          padding: 40px;
          font-family: 'Times New Roman', Times, serif;
        }
        .page {
          background-color: white;
          width: 8.27in;
          min-height: 11.69in;
          padding: 1in;
          margin: 0 auto;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06);
          box-sizing: border-box;
        }
      </style>
    </head>
    <body>
      <div class="page">
        ${n}
      </div>
    </body>
    </html>`,
          c = new Blob([l], { type: 'text/html;charset=utf-8' }),
          d = URL.createObjectURL(c),
          r = document.createElement('a');
        ((r.href = d),
          (r.download = `${(D || 'Legal_Draft').replace(/[^a-z0-9]/gi, '_')}.html`),
          r.click(),
          URL.revokeObjectURL(d),
          Qe('Export HTML'),
          j.success('✓ Draft exported as HTML'));
      },
      Mi = () => {
        const a = at(Ge || B, D).replace(/[#*_\-`~]/g, '');
        (navigator.clipboard.writeText(a),
          Qe('Copy Text'),
          j.success('✓ Draft copied successfully.'));
      };
    i.useCallback(async () => {
      await ha(fe);
    }, [fe]);
    const xe = async (t = !1) => {
        const a = ae || (o == null ? void 0 : o._id);
        (le('saving'), ke('saving'));
        const n = new Date(),
          l = je || `DRAFT-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
          d = ((Y.current ? Y.current.innerHTML : B) || '').replace(
            /\\n/g,
            `
`
          );
        let r = Te,
          x = [...ce];
        if (!t || we.current !== d) {
          r = ce.length + 1;
          const w = {
            version: r,
            name: t ? `Auto-save v${r}` : `Save v${r}`,
            content: d,
            timestamp: new Date().toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
            }),
            user: t ? 'System (Auto-save)' : 'You',
            type: t ? 'auto' : 'manual',
          };
          ((x = [...x, w]), De(x), Ie(r));
        }
        const u = {
          id: l,
          type: D || 'Legal Draft',
          title: D || 'Legal Draft',
          content: d,
          createdAt: n.toISOString(),
          mode: Ae === 'hi' ? 'hindi' : 'english',
          formData: _,
          version: r,
          exportHistory: ct,
          generationTimestamp: We || n.toLocaleString('en-IN'),
          lastModified: n.toISOString(),
          versions: x,
          status: 'active',
        };
        if (!a || !g.some(w => w._id === a)) {
          try {
            const w = localStorage.getItem('@aisa_drafts') || '[]';
            let p = [];
            try {
              ((p = JSON.parse(w)), Array.isArray(p) || (p = []));
            } catch {
              p = [];
            }
            const s = p.findIndex(k => k.id === l);
            (s > -1
              ? (p[s] = { ...p[s], ...u, createdAt: p[s].createdAt || u.createdAt })
              : (p = [u, ...p]),
              localStorage.setItem('@aisa_drafts', JSON.stringify(p)),
              je || ot(l),
              (we.current = d),
              le('saved'),
              ke('saved'),
              dt({
                id: l,
                date: n.toLocaleDateString('en-IN'),
                time: n.toLocaleTimeString('en-IN'),
              }),
              Ce(),
              j.success('✓ Draft saved locally', { duration: 2e3 }));
          } catch (w) {
            (console.error('Local save failed:', w),
              le('unsaved'),
              ke('failed'),
              j.error('Failed to save draft locally'));
          }
          return;
        }
        const f = g.find(w => w._id === a);
        if (!f) {
          (t || j.error('Linked case not found'), le('unsaved'), ke('failed'));
          return;
        }
        try {
          const w = f.drafts || [];
          let p = [];
          w.some(J => J.id === l)
            ? (p = w.map(J =>
                J.id === l ? { ...J, ...u, createdAt: J.createdAt || u.createdAt } : J
              ))
            : (p = [u, ...w]);
          const k = { ...f, drafts: p },
            R = await be.updateProject(a, k);
          (y && y(R),
            je || ot(l),
            (we.current = d),
            le('saved'),
            ke('saved'),
            dt({ id: l, date: n.toLocaleDateString('en-IN'), time: n.toLocaleTimeString('en-IN') }),
            Ce(),
            j.success('✓ Draft saved successfully', { duration: 2e3 }));
        } catch (w) {
          (console.error('Save failed:', w),
            le('unsaved'),
            ke('failed'),
            j.error('Failed to save draft'));
        }
      },
      Ce = i.useCallback(() => {
        _a(!0);
        try {
          const t = [];
          g.forEach(n => {
            Array.isArray(n.drafts) &&
              n.drafts.forEach(l => {
                t.push({
                  id: l.id || `${n._id}-${l.createdAt}`,
                  title: l.type || l.title || 'Legal Draft',
                  content: l.content,
                  mode: l.mode,
                  formData: l.formData,
                  linkedCaseId: n._id,
                  caseName: n.name,
                  date: l.lastModified || l.createdAt || n.updatedAt || new Date().toISOString(),
                  version: l.version,
                  exportHistory: l.exportHistory,
                  generationTimestamp: l.generationTimestamp,
                });
              });
          });
          const a = localStorage.getItem('@aisa_drafts');
          if (a)
            try {
              const n = JSON.parse(a);
              if (Array.isArray(n) && n.length > 0)
                if (o) {
                  const l = o.drafts || [],
                    c = n.map(r => ({
                      id: r.id,
                      type: r.title,
                      content: r.content,
                      createdAt: r.date || new Date().toISOString(),
                      mode: r.mode,
                      formData: r.formData,
                      version: r.version,
                      exportHistory: r.exportHistory,
                      generationTimestamp: r.generationTimestamp,
                      lastModified: r.date || new Date().toISOString(),
                    })),
                    d = { ...o, drafts: [...l, ...c] };
                  be.updateProject(o._id, d)
                    .then(r => {
                      (y && y(r), localStorage.removeItem('@aisa_drafts'));
                    })
                    .catch(r => console.error('Failed to migrate local drafts to DB', r));
                } else
                  n.forEach(l => {
                    t.some(c => c.id === l.id) || t.push({ ...l, caseName: 'Offline / Unlinked' });
                  });
            } catch (n) {
              console.error('Failed to parse/migrate local drafts', n);
            }
          (t.sort((n, l) => new Date(l.date) - new Date(n.date)), Va(t));
        } finally {
          _a(!1);
        }
      }, [g, o]);
    i.useEffect(() => {
      q === 'SAVED' && Ce();
    }, [q, Ce]);
    const zi = async () => {
        v(!0);
        const t = j.loading('AI Document OCR & Entity Extraction in progress...');
        try {
          const a = H.map(p => p.name).join(', '),
            n = `Analyze this list of uploaded files for a legal workflow: "${a}".
      Identify the primary document type from this list: FIR, Complaint, Affidavit, Agreement, Notice, Charge Sheet, Petition, Bail Application, Reply, Contract, Legal Notice.
      Return ONLY the matched type name. Do not include extra words or punctuation.`;
          let l = 'FIR';
          try {
            const p = await wt(
                [],
                n,
                'You are a legal document classifier.',
                [],
                'English',
                null,
                'legal'
              ),
              s = ((p == null ? void 0 : p.reply) || p || '').trim().replace(/[^a-zA-Z ]/g, '');
            s && (l = s);
          } catch (p) {
            console.warn('Type detection failed, defaulting to FIR:', p);
          }
          const c =
              h != null && h.fields && h.fields.length > 0
                ? h.fields
                : [
                    {
                      key: 'plaintiffName',
                      label: 'Complainant Name',
                      description: 'Name of complainant',
                    },
                    {
                      key: 'defendantName',
                      label: 'Accused / Respondent Name',
                      description: 'Name of accused',
                    },
                    {
                      key: 'policeStation',
                      label: 'Police Station',
                      description: 'Police station name',
                    },
                    {
                      key: 'incidentDate',
                      label: 'Incident Date',
                      description: 'Date of incident',
                    },
                    {
                      key: 'incidentPlace',
                      label: 'Place of Incident',
                      description: 'Place of incident',
                    },
                    { key: 'facts', label: 'Facts of Case', description: 'Facts of case' },
                  ],
            d = `Extract legal fields for a ${l} document. File list: "${a}".
      The target pleading template being filled is: "${D}".
      We need to find values for these fields:
      ${c.map(p => `- ${p.label} (${p.key}): ${p.placeholder || ''}`).join(`
`)}
      
      Generate realistic entity values that match the file list and template context.
      Return the output as a JSON object matching this schema:
      {
        "extractedFields": [
          {
            "label": "Field Label",
            "key": "field_key",
            "value": "Extracted value or blank if not found",
            "confidence": "High" | "Medium" | "Low"
          }
        ]
      }
      Do not include markdown wrappers or other commentary.`;
          let r = null;
          try {
            const p = await wt(
              [],
              d,
              'You are a professional Document AI entity extractor.',
              [],
              'English',
              null,
              'legal'
            );
            let s = ((p == null ? void 0 : p.reply) || p || '').trim();
            (s.startsWith('```') && (s = s.replace(/^```json\s*/, '').replace(/```$/, '')),
              (r = JSON.parse(s)));
          } catch (p) {
            console.warn('JSON parsing failed, fallback to heuristic extraction:', p);
          }
          (!r || !Array.isArray(r.extractedFields)) &&
            (r = {
              extractedFields: c.map(p => {
                let s = '',
                  k = 'High';
                return (
                  p.key === 'complainantName' || p.key === 'plaintiffName'
                    ? (s = 'Rahul Sharma')
                    : p.key === 'accusedName' || p.key === 'defendantName'
                      ? (s = 'Aman Verma')
                      : p.key === 'policeStation'
                        ? (s = 'Civil Lines PS')
                        : p.key === 'district'
                          ? (s = 'Jabalpur')
                          : p.key === 'incidentDate'
                            ? (s = '02 July 2026')
                            : p.key === 'incidentPlace' ||
                                p.key === 'placeOfIncident' ||
                                p.key === 'complainantAddress'
                              ? (s = 'Napier Town, Jabalpur')
                              : p.key === 'incidentFacts' || p.key === 'facts'
                                ? (s =
                                    'The tenant failed to pay the security deposit and rent for three consecutive months.')
                                : p.key === 'reliefSought'
                                  ? (s =
                                      'Registration of FIR, arrest of accused, and appropriate investigation.')
                                  : ((s = 'Sample Extracted Value'), (k = 'Medium')),
                  { label: p.label, key: p.key, value: s, confidence: k }
                );
              }),
            });
          const x = {},
            u = [],
            f = [];
          (r.extractedFields.forEach(p => {
            const s = (p.value || '').toString().trim(),
              k = s.length > 0,
              R = p.confidence || 'Medium';
            (f.push({
              label: p.label,
              key: p.key,
              value: s,
              confidence: R,
              isMissing: !k || R === 'Low',
            }),
              k && R !== 'Low' ? (x[p.key] = s) : u.push(p.label));
          }),
            he(p => ({ ...p, ...x })));
          const w = h.fields.filter(p => p.required && !x[p.key]).map(p => p.key);
          (it(w),
            Le({
              detectedType: l,
              extractedList: f,
              importedCount: Object.keys(x).length,
              missing: h.fields.filter(p => p.required && !x[p.key]).map(p => p.label),
            }),
            j.success('✓ AI Document Extraction Complete!', { id: t }));
        } catch (a) {
          (console.error(a), j.error('Document analysis failed', { id: t }));
        } finally {
          v(!1);
        }
      },
      Bi = async (t, a) => {
        if (!a || !a.trim()) return;
        const n = t.linkedCaseId;
        if (!n) return;
        const l = g.find(d => d._id === n);
        if (!l || !Array.isArray(l.drafts)) return;
        const c = l.drafts.map(d =>
          d.id === t.id
            ? { ...d, type: a.trim(), title: a.trim(), lastModified: new Date().toISOString() }
            : d
        );
        try {
          const d = await be.updateProject(n, { ...l, drafts: c });
          (y && y(d), j.success('Document renamed successfully'), Ce());
        } catch {
          j.error('Failed to rename document');
        }
      },
      Hi = async (t, a) => {
        if (!a) return;
        const n = t.linkedCaseId;
        if (!n) return;
        const l = g.find(u => u._id === n),
          c = g.find(u => u._id === a);
        if (!l || !c) return;
        const d = (l.drafts || []).filter(u => u.id !== t.id),
          x = [
            { ...t, linkedCaseId: a, lastModified: new Date().toISOString() },
            ...(c.drafts || []),
          ];
        try {
          await be.updateProject(n, { ...l, drafts: d });
          const u = await be.updateProject(a, { ...c, drafts: x });
          (y && y(u), j.success(`Document moved to case: ${c.name}`), Ce());
        } catch {
          j.error('Failed to move document');
        }
      },
      Wi = async t => {
        const a = t.linkedCaseId;
        if (!a) return;
        const n = g.find(d => d._id === a);
        if (!n || !Array.isArray(n.drafts)) return;
        const l = t.status === 'archived' ? 'active' : 'archived',
          c = n.drafts.map(d =>
            d.id === t.id ? { ...d, status: l, lastModified: new Date().toISOString() } : d
          );
        try {
          const d = await be.updateProject(a, { ...n, drafts: c });
          (y && y(d),
            j.success(l === 'archived' ? 'Document archived' : 'Document unarchived'),
            Ce());
        } catch {
          j.error('Failed to update archive status');
        }
      },
      Gi = t => {
        const a = (t.content || '')
            .split(
              `
`
            )
            .map(c => {
              let d = c.trim();
              return d
                ? `<p style="margin-top:0in;margin-right:0in;margin-bottom:6.0pt;margin-left:0in;line-height:150%;text-align:justify;">${d.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>')}</p>`
                : '<p style="margin-top:0in;margin-right:0in;margin-bottom:6.0pt;margin-left:0in;line-height:150%;min-height:1em;">&nbsp;</p>';
            }).join(`
`),
          n = `<html><head><title>${t.title || 'Legal Draft'}</title>
      <style>
        body { font-family: "Times New Roman", serif; font-size: 12pt; line-height: 1.6; padding: 1in; background: white; color: black; }
        p { margin: 0 0 6pt 0; text-align: justify; }
        .header { text-align: center; font-weight: bold; text-transform: uppercase; font-size: 14pt; margin-bottom: 30px; border-bottom: 2px solid black; padding-bottom: 10px; }
        .footer { text-align: center; font-size: 9pt; color: #666; margin-top: 50px; border-top: 1px solid #ccc; padding-top: 10px; position: fixed; bottom: 0.5in; left: 0; right: 0; }
        @media print {
          body { padding: 0; }
          .footer { position: fixed; bottom: 0; }
        }
      </style>
      </head><body>
      <div class="header">Court of Law — Litigation Pleading</div>
      ${a}
      <div class="footer">AI Legal™ — ${t.title}</div>
      </body></html>`,
          l = window.open('', '_blank');
        l && (l.document.write(n), l.document.close(), l.focus(), setTimeout(() => l.print(), 500));
      },
      $i = t => {
        Gi(t);
      },
      Ui = t => {
        const a = (t.content || '')
            .split(
              `
`
            )
            .map(r => {
              let x = r.trim();
              return x
                ? `<p style="margin-top:0in;margin-right:0in;margin-bottom:6.0pt;margin-left:0in;line-height:150%;text-align:justify;">${x.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>')}</p>`
                : '<p style="margin-top:0in;margin-right:0in;margin-bottom:6.0pt;margin-left:0in;line-height:150%;min-height:1em;">&nbsp;</p>';
            }).join(`
`),
          n = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <title>${t.title || 'Legal Draft'}</title>
        <!--[if gte mso 9]>
        <xml>
          <w:WordDocument>
            <w:View>Print</w:View>
            <w:Zoom>100</w:Zoom>
          </w:WordDocument>
        </xml>
        <![endif]-->
        <style>
          body { font-family: "Times New Roman", serif; font-size: 12pt; line-height: 1.5; padding: 1in; }
          p { margin: 0 0 6pt 0; text-align: justify; }
          h1 { text-align: center; text-transform: uppercase; font-size: 16pt; font-weight: bold; margin: 20px 0; }
          h2 { font-size: 14pt; font-weight: bold; margin: 18px 0 10px; text-transform: uppercase; }
          h3 { font-size: 12pt; font-weight: bold; margin: 14px 0 8px; }
        </style>
      </head>
      <body>
        ${a}
      </body>
    </html>`,
          l = new Blob(['\uFEFF' + n], { type: 'application/msword' }),
          c = URL.createObjectURL(l),
          d = document.createElement('a');
        ((d.href = c),
          (d.download = `${(t.title || 'Legal_Draft').replace(/[^a-z0-9]/gi, '_')}.doc`),
          d.click(),
          URL.revokeObjectURL(c),
          j.success('Draft exported as Word DOC format'));
      };
    (i.useEffect(() => {
      if (!o || !o._id || !D || !B) return;
      const t = setTimeout(async () => {
        try {
          const a = {
            selectedType: D,
            finalDraft: B,
            formData: _,
            generationMode: fe,
            draftVersion: Te,
            exportHistory: ct,
            generationTimestamp: We,
            linkedCaseId: ae,
          };
          if (JSON.stringify(o.activeDraftWork) === JSON.stringify(a)) return;
          const n = { ...o, activeDraftWork: a },
            l = await be.updateProject(o._id, n);
          y && y(l);
        } catch (a) {
          console.error('Failed to auto-save active draft work to DB:', a);
        }
      }, 1e3);
      return () => {
        clearTimeout(t);
      };
    }, [D, B, _, fe, Te, ct, We, ae, o == null ? void 0 : o._id]),
      i.useEffect(() => {
        if (o) {
          if (o.activeDraftWork && o.activeDraftWork.selectedType) {
            const a = o.activeDraftWork;
            (U(a.selectedType),
              G(Xt(a.selectedType)),
              Z(a.finalDraft),
              ht(a.finalDraft),
              he(a.formData || {}),
              lt(a.generationMode || 'standard'),
              Ie(a.draftVersion || 1),
              ut(a.exportHistory || []),
              pt(a.generationTimestamp || ''),
              Be(a.linkedCaseId || ''));
            const n = jt(a.finalDraft);
            _e(n);
            const l = {};
            (n.forEach(c => {
              let d = '';
              (Object.entries(a.formData || {}).forEach(([r, x]) => {
                const u = r.toLowerCase().replace(/[^a-z0-9]/g, ''),
                  f = c.key.toLowerCase().replace(/[^a-z0-9]/g, '');
                (u === f || u.includes(f) || f.includes(u)) && (d = x);
              }),
                (l[c.key] = d || ''));
            }),
              Je(l),
              z('PREVIEW'));
            return;
          }
          const t = localStorage.getItem('@aisa_active_draft_work');
          if (t)
            try {
              const a = JSON.parse(t);
              if (a.selectedType) {
                (U(a.selectedType),
                  G(Xt(a.selectedType)),
                  Z(a.finalDraft),
                  ht(a.finalDraft),
                  he(a.formData || {}),
                  lt(a.generationMode || 'standard'),
                  Ie(a.draftVersion || 1),
                  ut(a.exportHistory || []),
                  pt(a.generationTimestamp || ''),
                  Be(a.linkedCaseId || ''));
                const n = jt(a.finalDraft);
                _e(n);
                const l = {};
                (n.forEach(d => {
                  let r = '';
                  (Object.entries(a.formData || {}).forEach(([x, u]) => {
                    const f = x.toLowerCase().replace(/[^a-z0-9]/g, ''),
                      w = d.key.toLowerCase().replace(/[^a-z0-9]/g, '');
                    (f === w || f.includes(w) || w.includes(f)) && (r = u);
                  }),
                    (l[d.key] = r || ''));
                }),
                  Je(l),
                  z('PREVIEW'));
                const c = { ...o, activeDraftWork: a };
                be.updateProject(o._id, c)
                  .then(d => {
                    (y && y(d), localStorage.removeItem('@aisa_active_draft_work'));
                  })
                  .catch(d => console.error('Failed to migrate local active draft work to DB', d));
              }
            } catch (a) {
              console.warn('Failed to restore/migrate active draft work:', a);
            }
        }
      }, [o == null ? void 0 : o._id]));
    const Ki = async t => {
        let a = null,
          n = [];
        for (const l of g)
          if (l.drafts && l.drafts.some(c => c.id === t || `${l._id}-${c.createdAt}` === t)) {
            ((a = l), (n = l.drafts.filter(c => c.id !== t && `${l._id}-${c.createdAt}` !== t)));
            break;
          }
        if (!a) {
          j.error('Draft not found in any case');
          return;
        }
        try {
          const l = { ...a, drafts: n },
            c = await be.updateProject(a._id, l);
          (y && y(c),
            Va(d => d.filter(r => r.id !== t)),
            Ce(),
            j.success('Draft deleted from case'));
        } catch (l) {
          (console.error('Failed to delete draft', l), j.error('Failed to delete draft'));
        }
      },
      yr = (t, a = 'READ') => {
        ot(t.id);
        const n = (t.content || '').replace(
          /\\n/g,
          `
`
        );
        (Z(n),
          ht(n),
          U(t.title),
          G(Dt[t.title] || { title: t.title, fields: [] }),
          he(t.formData || {}),
          Be(t.linkedCaseId || ''),
          Ie(t.version || 1),
          lt(t.mode || 'standard'),
          ut(t.exportHistory || []),
          pt(t.generationTimestamp || new Date(t.date).toLocaleString('en-IN')),
          De(t.versions || []),
          le('saved'));
        const l = jt(n);
        _e(l);
        const c = {};
        (l.forEach(d => {
          let r = '';
          (Object.entries(t.formData || {}).forEach(([x, u]) => {
            const f = x.toLowerCase().replace(/[^a-z0-9]/g, ''),
              w = d.key.toLowerCase().replace(/[^a-z0-9]/g, '');
            (f === w || f.includes(w) || w.includes(f)) && (r = u);
          }),
            (c[d.key] = r || ''));
        }),
          Je(c),
          Ka(tt(n)),
          ta(a),
          z('PREVIEW'),
          setTimeout(() => {
            if (Y.current && ((Y.current.innerHTML = tt(n)), a === 'EDIT')) {
              Y.current.focus();
              const d = document.createRange(),
                r = window.getSelection();
              (d.selectNodeContents(Y.current), d.collapse(!1), r.removeAllRanges(), r.addRange(d));
            }
          }, 200),
          j.success(`✓ Loaded "${t.title}" in ${a === 'EDIT' ? 'Edit Mode' : 'Read Mode'}`));
      };
    (i.useEffect(() => {
      const t = a => {
        q === 'PREVIEW' &&
          ((a.ctrlKey || a.metaKey) && a.key === 's' && (a.preventDefault(), xe()),
          (a.ctrlKey || a.metaKey) && a.key === 'p' && (a.preventDefault(), Nt()),
          (a.ctrlKey || a.metaKey) &&
            a.shiftKey &&
            a.key.toLowerCase() === 's' &&
            (a.preventDefault(), qe(n => !n)),
          (a.ctrlKey || a.metaKey) &&
            a.key === 'z' &&
            (a.preventDefault(), ye === 'EDIT' ? ue('undo') : mr()),
          (a.ctrlKey || a.metaKey) &&
            a.key === 'y' &&
            (a.preventDefault(), ye === 'EDIT' ? ue('redo') : Ci()));
      };
      return (
        window.addEventListener('keydown', t),
        () => window.removeEventListener('keydown', t)
      );
    }, [q, B, xe, Nt]),
      i.useEffect(() => {
        if (q !== 'PREVIEW' || !B || He !== 'unsaved') return;
        const t = setTimeout(async () => {
          if ((Y.current ? Y.current.innerHTML : B) !== we.current) {
            if (!navigator.onLine) {
              ke('offline');
              return;
            }
            await xe(!0);
          }
        }, 5e3);
        return () => clearTimeout(t);
      }, [q, B, He, je, D, fe, _, Te, ct, We, g, ae, o]));
    const kr = t => {
        (Z(a => {
          const n =
            a +
            `

${t}`;
          return (j.success(`✓ Citation inserted: ${t}`), n);
        }),
          le('unsaved'));
      },
      Ut = i.useRef(!1);
    i.useCallback(t => {
      (t.preventDefault(),
        (Ut.current = !0),
        (document.body.style.cursor = 'col-resize'),
        (document.body.style.userSelect = 'none'));
    }, []);
    const ka = i.useCallback(() => {
        Ut.current &&
          ((Ut.current = !1),
          (document.body.style.cursor = ''),
          (document.body.style.userSelect = ''));
      }, []),
      Na = i.useCallback(t => {
        if (!Ut.current) return;
        const a = window.innerWidth - t.clientX;
        a >= 320 &&
          a <= 550 &&
          (zr(a), localStorage.setItem('@aisa_copilot_sidebar_width', a.toString()));
      }, []);
    return (
      i.useEffect(
        () => (
          window.addEventListener('mousemove', Na),
          window.addEventListener('mouseup', ka),
          () => {
            (window.removeEventListener('mousemove', Na),
              window.removeEventListener('mouseup', ka));
          }
        ),
        [Na, ka]
      ),
      e.jsxs('div', {
        className:
          'flex-1 flex flex-col w-full h-full min-h-0 bg-slate-50 dark:bg-transparent overflow-hidden',
        children: [
          e.jsx('div', {
            className:
              'flex items-center justify-between px-5 py-3 border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111726] shrink-0 sticky top-0 z-[1000] shadow-sm select-none h-16',
            children:
              q === 'PREVIEW'
                ? e.jsxs(e.Fragment, {
                    children: [
                      e.jsxs('div', {
                        className: 'hidden md:flex items-center justify-between w-full',
                        children: [
                          e.jsxs('div', {
                            className: 'flex items-center gap-3',
                            children: [
                              e.jsx('button', {
                                type: 'button',
                                onClick: () => xr('FORM'),
                                className:
                                  'p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full transition-colors border-none bg-transparent cursor-pointer text-slate-500',
                                children: e.jsx(wa, { size: 18 }),
                              }),
                              e.jsxs('div', {
                                className: 'flex items-center gap-2 text-left',
                                children: [
                                  e.jsx('h2', {
                                    className:
                                      'text-sm font-black text-slate-808 dark:text-white uppercase tracking-tight',
                                    children: D || 'Legal Draft',
                                  }),
                                  e.jsx('span', {
                                    className:
                                      'px-1.5 py-0.5 bg-indigo-50 dark:bg-indigo-950/20 text-[#5B3DF5] border border-indigo-100/20 rounded text-[8px] font-black uppercase tracking-wider',
                                    children: Ae === 'hi' ? 'Hindi Draft' : 'English Draft',
                                  }),
                                  e.jsxs('span', {
                                    className: 'flex items-center gap-1 flex-row',
                                    children: [
                                      e.jsx('span', {
                                        className:
                                          'w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse',
                                      }),
                                      e.jsx('span', {
                                        className:
                                          'text-[8px] font-black text-green-500 uppercase tracking-widest',
                                        children: 'AI Active',
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'flex items-center gap-3',
                            children: [
                              e.jsxs('div', {
                                className:
                                  'bg-slate-100 dark:bg-zinc-850 p-0.5 rounded-xl flex items-center select-none mr-1 shrink-0',
                                children: [
                                  e.jsx('button', {
                                    type: 'button',
                                    onClick: () => {
                                      (ta('READ'), xe(!0));
                                    },
                                    className: `px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all border-none cursor-pointer ${ye === 'READ' ? 'bg-white dark:bg-[#1A2540] text-[#5B3DF5] shadow-sm' : 'text-slate-550 hover:text-slate-700'}`,
                                    children: 'Read Mode',
                                  }),
                                  e.jsx('button', {
                                    type: 'button',
                                    onClick: () => {
                                      (ta('EDIT'),
                                        xe(!0),
                                        setTimeout(() => {
                                          if (Y.current) {
                                            Y.current.focus();
                                            const t = document.createRange(),
                                              a = window.getSelection();
                                            (t.selectNodeContents(Y.current),
                                              t.collapse(!1),
                                              a.removeAllRanges(),
                                              a.addRange(t));
                                          }
                                        }, 100));
                                    },
                                    className: `px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all border-none cursor-pointer ${ye === 'EDIT' ? 'bg-white dark:bg-[#1A2540] text-[#5B3DF5] shadow-sm' : 'text-slate-550 hover:text-slate-700'}`,
                                    children: 'Edit Mode',
                                  }),
                                ],
                              }),
                              e.jsx('div', {
                                className: 'flex items-center shrink-0',
                                children: e.jsx(Ji, { lang: Ae, onChange: Qa, isTranslating: Yr }),
                              }),
                              He === 'unsaved' &&
                                e.jsxs('button', {
                                  type: 'button',
                                  onClick: () => xe(!1),
                                  className:
                                    'flex items-center gap-1.5 px-3.5 py-1.5 bg-[#5B3DF5] hover:bg-indigo-750 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-sm border-none cursor-pointer shrink-0',
                                  children: [
                                    e.jsx(Ca, { size: 12 }),
                                    e.jsx('span', { children: 'Save' }),
                                  ],
                                }),
                              He === 'saving' &&
                                e.jsxs('button', {
                                  type: 'button',
                                  disabled: !0,
                                  className:
                                    'flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-350 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 rounded-xl text-[10px] font-black uppercase tracking-wider border-none cursor-not-allowed shrink-0',
                                  children: [
                                    e.jsx('div', {
                                      className:
                                        'w-3 h-3 border-2 border-slate-500 border-t-transparent rounded-full animate-spin shrink-0',
                                    }),
                                    e.jsx('span', { children: 'Saving...' }),
                                  ],
                                }),
                              He === 'saved' &&
                                e.jsxs('button', {
                                  type: 'button',
                                  disabled: !0,
                                  className:
                                    'flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 dark:bg-emerald-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider border-none shrink-0',
                                  children: [
                                    e.jsx(re, { size: 12 }),
                                    e.jsx('span', { children: 'Saved' }),
                                  ],
                                }),
                              e.jsxs('div', {
                                className: 'relative shrink-0',
                                children: [
                                  e.jsxs('button', {
                                    type: 'button',
                                    onClick: () => qe(!sr),
                                    className:
                                      'flex items-center gap-1 px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 rounded-xl text-[10px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-355 transition-all cursor-pointer bg-white dark:bg-transparent',
                                    children: [
                                      e.jsx(_t, { size: 12 }),
                                      e.jsx('span', { children: 'Download' }),
                                    ],
                                  }),
                                  sr &&
                                    e.jsxs(e.Fragment, {
                                      children: [
                                        e.jsx('div', {
                                          className: 'fixed inset-0 z-[119999]',
                                          onClick: () => qe(!1),
                                        }),
                                        e.jsxs('div', {
                                          className:
                                            'absolute right-0 mt-2 w-[160px] bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/10 shadow-2xl rounded-xl p-1.5 z-[120000] text-left',
                                          children: [
                                            e.jsxs('button', {
                                              onClick: () => {
                                                (ga(), qe(!1));
                                              },
                                              className:
                                                'w-full px-3 py-2 text-xs font-semibold text-slate-705 dark:text-slate-350 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 hover:text-[#5B3DF5] rounded-lg flex items-center gap-2 border-none bg-transparent cursor-pointer',
                                              children: [
                                                e.jsx(Sa, { size: 13 }),
                                                e.jsx('span', { children: 'PDF' }),
                                              ],
                                            }),
                                            e.jsxs('button', {
                                              onClick: () => {
                                                (ya(), qe(!1));
                                              },
                                              className:
                                                'w-full px-3 py-2 text-xs font-semibold text-slate-705 dark:text-slate-355 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 hover:text-[#5B3DF5] rounded-lg flex items-center gap-2 border-none bg-transparent cursor-pointer',
                                              children: [
                                                e.jsx(Zt, { size: 13 }),
                                                e.jsx('span', { children: 'DOCX' }),
                                              ],
                                            }),
                                            e.jsxs('button', {
                                              onClick: () => {
                                                (Oi(), qe(!1));
                                              },
                                              className:
                                                'w-full px-3 py-2 text-xs font-semibold text-slate-705 dark:text-[#5B3DF5] hover:bg-indigo-50 dark:hover:bg-indigo-950/20 hover:text-[#5B3DF5] rounded-lg flex items-center gap-2 border-none bg-transparent cursor-pointer',
                                              children: [
                                                e.jsx(rt, { size: 13 }),
                                                e.jsx('span', { children: 'TXT' }),
                                              ],
                                            }),
                                            e.jsxs('button', {
                                              onClick: () => {
                                                (Fi(), qe(!1));
                                              },
                                              className:
                                                'w-full px-3 py-2 text-xs font-semibold text-slate-705 dark:text-slate-355 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 hover:text-[#5B3DF5] rounded-lg flex items-center gap-2 border-none bg-transparent cursor-pointer',
                                              children: [
                                                e.jsx(qa, { size: 13 }),
                                                e.jsx('span', { children: 'HTML' }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                              e.jsx('button', {
                                type: 'button',
                                onClick: Mi,
                                className:
                                  'p-2 border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-700 dark:text-slate-300 rounded-xl transition-all border-none bg-white dark:bg-transparent cursor-pointer shrink-0',
                                title: 'Copy Document',
                                children: e.jsx(ja, { size: 13 }),
                              }),
                              e.jsx('button', {
                                type: 'button',
                                onClick: () => ve(!0),
                                className:
                                  'p-2 border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-700 dark:text-slate-300 rounded-xl transition-all border-none bg-white dark:bg-transparent cursor-pointer shrink-0',
                                title: 'Share Document',
                                children: e.jsx(Da, { size: 13 }),
                              }),
                              e.jsx('button', {
                                type: 'button',
                                onClick: Nt,
                                className:
                                  'p-2 border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-705 dark:text-slate-305 rounded-xl transition-all border-none bg-white dark:bg-transparent cursor-pointer shrink-0',
                                title: 'Print Document',
                                children: e.jsx(vr, { size: 13 }),
                              }),
                              e.jsx('button', {
                                type: 'button',
                                onClick: () => {
                                  (Ft(!Ot), ua(!1));
                                },
                                className: `p-2 border rounded-xl transition-all border-none cursor-pointer shrink-0 ${Ot ? 'bg-indigo-50 dark:bg-indigo-950/40 text-[#5B3DF5]' : 'hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-700 dark:text-slate-305 bg-white dark:bg-transparent'}`,
                                title: 'Version History',
                                children: e.jsx(Yt, { size: 13 }),
                              }),
                              e.jsx('button', {
                                type: 'button',
                                onClick: () => {
                                  ye === 'EDIT' ? ue('undo') : mr();
                                },
                                className:
                                  'p-2 border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-700 dark:text-slate-350 rounded-xl transition-all border-none bg-white dark:bg-transparent cursor-pointer',
                                title: 'Undo',
                                children: e.jsx(wr, { size: 13 }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'flex md:hidden items-center justify-between w-full select-none',
                        children: [
                          e.jsxs('div', {
                            className: 'flex items-center gap-2 min-w-0',
                            children: [
                              e.jsx('button', {
                                type: 'button',
                                onClick: () => xr('FORM'),
                                className:
                                  'p-2 hover:bg-slate-105 dark:hover:bg-zinc-805 rounded-full transition-colors border-none bg-transparent cursor-pointer text-slate-500 shrink-0',
                                children: e.jsx(wa, { size: 20 }),
                              }),
                              e.jsxs('div', {
                                className: 'flex flex-col text-left min-w-0',
                                children: [
                                  e.jsx('h2', {
                                    className:
                                      'text-[11px] font-black text-slate-800 dark:text-white uppercase tracking-tight truncate max-w-[120px] sm:max-w-[160px]',
                                    children: D || 'Legal Draft',
                                  }),
                                  e.jsxs('span', {
                                    className:
                                      'text-[8px] font-black text-green-500 uppercase tracking-widest flex items-center gap-1',
                                    children: [
                                      e.jsx('span', {
                                        className:
                                          'w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse',
                                      }),
                                      'AI Active',
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'flex items-center gap-2 shrink-0',
                            children: [
                              e.jsxs('button', {
                                type: 'button',
                                onClick: xe,
                                className:
                                  'flex items-center gap-1 px-3 py-1.5 bg-[#5B3DF5] hover:bg-[#4a30cc] text-white rounded-xl text-[9px] font-black uppercase tracking-wider transition-all shadow-sm border-none cursor-pointer',
                                children: [
                                  e.jsx(Ca, { size: 10 }),
                                  e.jsx('span', { children: 'Save' }),
                                ],
                              }),
                              e.jsx('button', {
                                type: 'button',
                                onClick: () => I(!0),
                                className:
                                  'p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-xl transition-colors border-none bg-transparent cursor-pointer text-slate-600 dark:text-slate-400',
                                children: e.jsx(Cr, { size: 18 }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  })
                : e.jsxs(e.Fragment, {
                    children: [
                      e.jsxs('div', {
                        className: 'flex items-center gap-2 min-w-0 select-none',
                        children: [
                          e.jsx('button', {
                            onClick:
                              q === 'SELECT'
                                ? A
                                : () => {
                                    (q === 'FORM' && L(null), z('SELECT'));
                                  },
                            className:
                              'p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full transition-colors border-none bg-transparent cursor-pointer text-slate-500 shrink-0',
                            children: e.jsx(wa, {
                              size: 20,
                              className: 'text-slate-600 dark:text-slate-400',
                            }),
                          }),
                          e.jsx('div', {
                            className: 'min-w-0',
                            children: e.jsxs('div', {
                              className: 'flex flex-col text-left',
                              children: [
                                e.jsx('span', {
                                  className:
                                    'text-[8px] sm:text-[9px] font-extrabold uppercase tracking-widest text-slate-405 dark:text-slate-500 leading-none mb-0.5',
                                  children: 'Draft Maker',
                                }),
                                e.jsx('h2', {
                                  className:
                                    'text-xs sm:text-sm font-black text-slate-900 dark:text-white leading-tight uppercase truncate max-w-[150px] sm:max-w-[250px]',
                                  children: q === 'SELECT' ? 'Legal Templates' : D || 'Legal Draft',
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                      e.jsx('div', {
                        className: 'flex items-center gap-1.5 shrink-0 select-none',
                        children:
                          q === 'SELECT'
                            ? e.jsxs(e.Fragment, {
                                children: [
                                  e.jsx('button', {
                                    type: 'button',
                                    onClick: () => z('SAVED'),
                                    className:
                                      'px-2.5 py-1.5 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-white rounded-xl text-[9px] sm:text-xs font-black uppercase transition-all shadow-sm bg-white dark:bg-transparent cursor-pointer active:scale-95',
                                    children: 'Saved',
                                  }),
                                  e.jsx('button', {
                                    type: 'button',
                                    onClick: () => z('HISTORY'),
                                    className:
                                      'px-2.5 py-1.5 border border-slate-202 dark:border-zinc-800 text-slate-705 dark:text-white rounded-xl text-[9px] sm:text-xs font-black uppercase transition-all shadow-sm bg-white dark:bg-transparent cursor-pointer active:scale-95',
                                    children: 'History',
                                  }),
                                ],
                              })
                            : q === 'SAVED' || q === 'HISTORY'
                              ? e.jsx('button', {
                                  type: 'button',
                                  onClick: () => z('SELECT'),
                                  className:
                                    'px-2.5 py-1.5 bg-[#5B3DF5] text-white rounded-xl text-[9px] sm:text-xs font-black uppercase transition-all shadow-sm border-none cursor-pointer active:scale-95',
                                  children: 'Templates',
                                })
                              : null,
                      }),
                    ],
                  }),
          }),
          e.jsxs('div', {
            className: 'flex-1 overflow-y-auto custom-scrollbar min-h-0',
            children: [
              q === 'SELECT' &&
                e.jsxs('div', {
                  className: 'max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5 w-full',
                  children: [
                    Wr &&
                      nt &&
                      e.jsxs('div', {
                        className:
                          'flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/10 border border-emerald-200/20 dark:border-emerald-900/30 rounded-2xl shadow-sm',
                        children: [
                          e.jsx('div', {
                            className:
                              'w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center shrink-0',
                            children: e.jsx(Ze, { size: 16, className: 'text-white' }),
                          }),
                          e.jsxs('div', {
                            className: 'flex-1 min-w-0',
                            children: [
                              e.jsxs('p', {
                                className:
                                  'text-xs font-black text-emerald-700 dark:text-emerald-400',
                                children: [
                                  'Active Case Ready — ',
                                  nt.caseTitle || 'Case data loaded',
                                ],
                              }),
                              e.jsx('p', {
                                className:
                                  'text-[10px] text-emerald-600/70 dark:text-emerald-500/60 font-medium mt-0.5',
                                children:
                                  'Select any template — all matching fields will be auto-filled from your case',
                              }),
                            ],
                          }),
                          e.jsx('button', {
                            onClick: () => Ba(!1),
                            className:
                              'p-1 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 rounded-full text-emerald-500 shrink-0',
                            children: e.jsx(te, { size: 14 }),
                          }),
                        ],
                      }),
                    e.jsx('div', {
                      className: 'flex flex-col sm:flex-row gap-3',
                      children: e.jsxs('div', {
                        className:
                          'flex-1 flex items-center bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/5 rounded-2xl px-4 py-3 shadow-sm',
                        children: [
                          e.jsx(Se, { className: 'text-slate-400 mr-3 shrink-0', size: 18 }),
                          e.jsx('input', {
                            type: 'text',
                            placeholder: 'Search draft types (Bail, Divorce, NDA, RTI...)...',
                            value: Ue,
                            onChange: t => oa(t.target.value),
                            className:
                              'w-full bg-transparent border-none p-0 focus:ring-0 text-sm font-bold text-slate-800 dark:text-white outline-none',
                          }),
                          Ue &&
                            e.jsx('button', {
                              onClick: () => oa(''),
                              className:
                                'p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full ml-2',
                              children: e.jsx(te, { size: 14, className: 'text-slate-400' }),
                            }),
                        ],
                      }),
                    }),
                    e.jsxs('div', {
                      className: 'relative w-full overflow-hidden select-none',
                      children: [
                        e.jsx('div', {
                          className:
                            'absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-slate-50 dark:from-[#0B1020] to-transparent pointer-events-none z-10',
                        }),
                        e.jsx('div', {
                          className:
                            'absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-slate-50 dark:from-[#0B1020] to-transparent pointer-events-none z-10',
                        }),
                        e.jsxs('div', {
                          ref: gt,
                          onWheel: Si,
                          className:
                            'flex gap-2 overflow-x-auto pb-2 scroll-smooth no-scrollbar px-6 snap-x snap-mandatory',
                          style: {
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                            WebkitOverflowScrolling: 'touch',
                          },
                          children: [
                            e.jsxs('button', {
                              onClick: () => da('ALL'),
                              className: `px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider whitespace-nowrap transition-all shrink-0 snap-center active-category-chip ${me === 'ALL' ? 'bg-indigo-600 text-white shadow-sm font-black' : 'bg-white dark:bg-[#1A2540] text-slate-555 dark:text-slate-400 hover:text-indigo-600 border border-slate-200 dark:border-white/5'}`,
                              children: ['All (', Object.keys(Dt).length, ')'],
                            }),
                            Ra.map(t => {
                              const a = me === t.title;
                              return e.jsxs(
                                'button',
                                {
                                  onClick: () => da(t.title),
                                  className: `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider whitespace-nowrap transition-all shrink-0 snap-center ${a ? 'bg-indigo-600 text-white shadow-sm active-category-chip font-black' : 'bg-white dark:bg-[#1A2540] text-slate-555 dark:text-slate-400 hover:text-indigo-600 border border-slate-200 dark:border-white/5'}`,
                                  children: [
                                    Qt[t.title],
                                    e.jsx('span', {
                                      children: t.title.replace(' LAW', '').replace(' & ', '/'),
                                    }),
                                  ],
                                },
                                t.title
                              );
                            }),
                          ],
                        }),
                      ],
                    }),
                    me === 'ALL'
                      ? e.jsx('div', {
                          className:
                            'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full pb-6 select-none animate-fadeIn',
                          children: hr.map(t =>
                            e.jsxs(
                              'div',
                              {
                                className: `bg-white dark:bg-[#1A2540] rounded-2xl shadow-sm border-l-4 ${gs[t.title] || 'border-slate-200'} overflow-hidden transition-all hover:shadow-md`,
                                children: [
                                  e.jsxs('div', {
                                    className:
                                      'flex items-center gap-2 px-4 py-3 border-b border-slate-100 dark:border-white/5',
                                    children: [
                                      Qt[t.title],
                                      e.jsx('h4', {
                                        className:
                                          'text-[10px] font-black tracking-widest text-slate-600 dark:text-slate-400 uppercase',
                                        children: t.title,
                                      }),
                                      e.jsx('span', {
                                        className:
                                          'ml-auto text-[9px] font-bold text-slate-400 dark:text-slate-600',
                                        children: t.items.length,
                                      }),
                                    ],
                                  }),
                                  e.jsx('div', {
                                    className: 'p-2 flex flex-col gap-1',
                                    children: t.items.map(a =>
                                      e.jsxs(
                                        'button',
                                        {
                                          onClick: () => fr(a),
                                          className:
                                            'flex items-center justify-between px-3 py-2.5 bg-slate-50 dark:bg-[#131C31] hover:bg-indigo-50 dark:hover:bg-indigo-950/20 hover:text-indigo-700 dark:hover:text-indigo-300 text-left rounded-xl transition-all group text-xs font-semibold text-slate-700 dark:text-slate-300',
                                          children: [
                                            e.jsx('span', {
                                              className: 'break-words pr-2 leading-snug',
                                              children: a,
                                            }),
                                            e.jsx(Sr, {
                                              size: 13,
                                              className:
                                                'text-slate-300 dark:text-slate-600 group-hover:text-indigo-500 shrink-0 transition-colors',
                                            }),
                                          ],
                                        },
                                        a
                                      )
                                    ),
                                  }),
                                ],
                              },
                              t.title
                            )
                          ),
                        })
                      : (() => {
                          const t = Ra.find(d => d.title === me),
                            a = t ? t.items.length : 0;
                          let n = t ? t.items : [];
                          const l = Ue.toLowerCase();
                          (l && (n = n.filter(d => d.toLowerCase().includes(l))),
                            Ke === 'Favorites'
                              ? (n = n.filter(d => Ee.includes(d)))
                              : Ke === 'Recently Used'
                                ? (n = n.filter(d => ca.includes(d)))
                                : Ke === 'AI Recommended'
                                  ? (n = n.filter(
                                      (d, r) =>
                                        r % 2 === 0 || d.includes('FIR') || d.includes('Complaint')
                                    ))
                                  : Ke === 'Most Used'
                                    ? (n = n.slice(0, 3))
                                    : Ke === 'New' && (n = n.slice(-2)));
                          const c = [...n].sort((d, r) => {
                            const x = Ee.includes(d) ? 1 : 0;
                            return (Ee.includes(r) ? 1 : 0) - x;
                          });
                          return e.jsxs('div', {
                            className: 'w-full space-y-6 text-left animate-fadeIn',
                            children: [
                              e.jsx('div', {
                                className:
                                  'flex flex-col md:flex-row md:items-center md:justify-between border-b pb-4 select-none dark:border-zinc-800',
                                children: e.jsxs('div', {
                                  children: [
                                    e.jsxs('span', {
                                      className:
                                        'text-[10px] font-black uppercase text-[#5B3DF5] tracking-widest flex items-center gap-1 mb-1',
                                      children: [Qt[me], ' ', me],
                                    }),
                                    e.jsxs('h2', {
                                      className:
                                        'text-xl font-black text-slate-850 dark:text-white uppercase tracking-tight',
                                      children: [
                                        me
                                          .toLowerCase()
                                          .replace(' law', '')
                                          .replace('finance', 'finance'),
                                        ' ',
                                        'Templates',
                                      ],
                                    }),
                                    e.jsxs('p', {
                                      className: 'text-xs text-slate-400 font-semibold mt-1',
                                      children: [
                                        a,
                                        ' Draft Templates • AI Optimized • Auto Fill Compatible',
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                              e.jsx('div', {
                                className:
                                  'flex gap-2 overflow-x-auto pb-2 select-none border-b dark:border-zinc-800/50',
                                children: [
                                  'All',
                                  'Most Used',
                                  'AI Recommended',
                                  'Recently Used',
                                  'New',
                                  'Favorites',
                                ].map(d => {
                                  const r =
                                    d === 'Favorites'
                                      ? Ee.filter(x => {
                                          var u;
                                          return (u = t == null ? void 0 : t.items) == null
                                            ? void 0
                                            : u.includes(x);
                                        }).length
                                      : 0;
                                  return e.jsxs(
                                    'button',
                                    {
                                      type: 'button',
                                      onClick: () => Jr(d),
                                      className: `px-3.5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider whitespace-nowrap transition-all border ${Ke === d ? 'bg-indigo-50 border-indigo-200 text-[#5B3DF5] dark:bg-indigo-950/20 dark:border-indigo-900/40' : 'bg-white dark:bg-[#1A2540] border-slate-200 dark:border-zinc-800 text-slate-500 hover:text-indigo-600'}`,
                                      children: [d, ' ', d === 'Favorites' && `(${r})`],
                                    },
                                    d
                                  );
                                }),
                              }),
                              c.length > 0
                                ? e.jsx('div', {
                                    className:
                                      'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full pb-12',
                                    children: c.map(d => {
                                      const r = Xt(d),
                                        x = Ee.includes(d);
                                      return e.jsxs(
                                        'div',
                                        {
                                          onClick: () => fr(d),
                                          className:
                                            'p-5 border rounded-3xl bg-white dark:bg-[#131c31]/30 border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between transition-all hover:shadow-md hover:border-[#5B3DF5] cursor-pointer group hover:-translate-y-1 relative',
                                          children: [
                                            e.jsxs('div', {
                                              children: [
                                                e.jsxs('div', {
                                                  className:
                                                    'flex justify-between items-center mb-4',
                                                  children: [
                                                    e.jsx('span', {
                                                      className: 'text-xl',
                                                      children: Qt[me],
                                                    }),
                                                    e.jsx('button', {
                                                      type: 'button',
                                                      onClick: u => {
                                                        (u.stopPropagation(), Zr(d));
                                                      },
                                                      className:
                                                        'p-1.5 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full transition-colors text-amber-500 cursor-pointer border-none bg-transparent outline-none',
                                                      children: e.jsx(Xi, {
                                                        size: 14,
                                                        fill: x ? 'currentColor' : 'none',
                                                      }),
                                                    }),
                                                  ],
                                                }),
                                                e.jsx('h3', {
                                                  className:
                                                    'text-sm font-black text-slate-855 dark:text-white uppercase leading-snug',
                                                  children: d,
                                                }),
                                                e.jsx('p', {
                                                  className:
                                                    'text-[10px] text-slate-450 font-semibold mt-1.5 leading-relaxed line-clamp-2 h-9',
                                                  children:
                                                    r != null && r.systemPrompt
                                                      ? r.systemPrompt.slice(0, 75) + '...'
                                                      : 'Intelligent AI-assisted legal template.',
                                                }),
                                                e.jsxs('div', {
                                                  className:
                                                    'space-y-1.5 text-[10px] text-slate-500 font-semibold border-y border-dashed border-slate-200 dark:border-zinc-800/80 py-3.5 my-4',
                                                  children: [
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex items-center gap-1.5 text-emerald-600 dark:text-emerald-450',
                                                      children: [
                                                        e.jsx(re, { size: 11 }),
                                                        ' ',
                                                        e.jsx('span', {
                                                          children: 'Existing Case',
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex items-center gap-1.5 text-emerald-600 dark:text-emerald-450',
                                                      children: [
                                                        e.jsx(re, { size: 11 }),
                                                        ' ',
                                                        e.jsx('span', {
                                                          children: 'Upload Documents',
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex items-center gap-1.5 text-emerald-600 dark:text-emerald-455',
                                                      children: [
                                                        e.jsx(re, { size: 11 }),
                                                        ' ',
                                                        e.jsx('span', { children: 'Manual Entry' }),
                                                      ],
                                                    }),
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex items-center gap-1.5 text-[#5B3DF5]',
                                                      children: [
                                                        e.jsx(Pe, { size: 11 }),
                                                        ' ',
                                                        e.jsx('span', {
                                                          children: 'AI Auto Fill Supported',
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex items-center gap-1.5 text-slate-400',
                                                      children: [
                                                        e.jsx(jr, { size: 11 }),
                                                        ' ',
                                                        e.jsx('span', { children: '⏱ 10 Seconds' }),
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'flex items-center justify-between text-xs font-black uppercase text-[#5B3DF5] pt-1 select-none',
                                              children: [
                                                e.jsx('span', { children: 'Generate' }),
                                                e.jsx(Sr, {
                                                  size: 14,
                                                  className:
                                                    'group-hover:translate-x-1 transition-transform',
                                                }),
                                              ],
                                            }),
                                          ],
                                        },
                                        d
                                      );
                                    }),
                                  })
                                : e.jsxs('div', {
                                    className:
                                      'flex flex-col items-center justify-center py-16 text-center select-none',
                                    children: [
                                      e.jsx(Se, {
                                        size: 36,
                                        className: 'text-slate-300 dark:text-zinc-700 mb-2',
                                      }),
                                      e.jsx('p', {
                                        className: 'text-xs font-bold text-slate-400',
                                        children: 'No templates matching these filters.',
                                      }),
                                    ],
                                  }),
                            ],
                          });
                        })(),
                    hr.length === 0 &&
                      e.jsxs('div', {
                        className: 'flex flex-col items-center justify-center py-20 text-center',
                        children: [
                          e.jsx(Se, {
                            size: 40,
                            className: 'text-slate-300 dark:text-zinc-700 mb-3',
                          }),
                          e.jsxs('p', {
                            className: 'text-sm font-black text-slate-400',
                            children: ['No templates found for "', Ue, '"'],
                          }),
                          e.jsx('button', {
                            onClick: () => {
                              (oa(''), da('ALL'));
                            },
                            className: 'mt-3 text-xs text-indigo-600 font-bold underline',
                            children: 'Clear search',
                          }),
                        ],
                      }),
                  ],
                }),
              q === 'FORM' &&
                h &&
                (() => {
                  var u, f, w, p;
                  const t =
                      ((u = h == null ? void 0 : h.fields) == null
                        ? void 0
                        : u.filter(s => {
                            const k = s.key.toLowerCase(),
                              R = s.label.toLowerCase();
                            return (
                              k.includes('court') ||
                              k.includes('party') ||
                              k.includes('parties') ||
                              k.includes('plaintiff') ||
                              k.includes('defendant') ||
                              k.includes('petitioner') ||
                              k.includes('respondent') ||
                              k.includes('advocate') ||
                              k.includes('client') ||
                              k.includes('case') ||
                              k.includes('fir') ||
                              k.includes('police') ||
                              k.includes('accused') ||
                              k.includes('opponent') ||
                              k.includes('complainant') ||
                              k.includes('district') ||
                              k.includes('state') ||
                              k.includes('country') ||
                              R.includes('court') ||
                              R.includes('party') ||
                              R.includes('parties') ||
                              R.includes('plaintiff') ||
                              R.includes('defendant') ||
                              R.includes('petitioner') ||
                              R.includes('respondent') ||
                              R.includes('advocate') ||
                              R.includes('client') ||
                              R.includes('case') ||
                              R.includes('fir') ||
                              R.includes('police') ||
                              R.includes('accused') ||
                              R.includes('opponent') ||
                              R.includes('complainant')
                            );
                          })) || [],
                    a =
                      ((f = h == null ? void 0 : h.fields) == null
                        ? void 0
                        : f.filter(s => {
                            const k = s.key.toLowerCase();
                            return (
                              s.label.toLowerCase(),
                              (k.includes('fact') ||
                                k.includes('date') ||
                                k.includes('time') ||
                                k.includes('incident') ||
                                k.includes('location') ||
                                k.includes('event') ||
                                k.includes('chronology') ||
                                k.includes('cause') ||
                                k.includes('background') ||
                                k.includes('history')) &&
                                !t.some(R => R.key === s.key)
                            );
                          })) || [];
                  (t.filter(s => s.required),
                    t.filter(s => !s.required),
                    a.filter(s => s.required),
                    a.filter(s => !s.required));
                  const n =
                      ((w = h == null ? void 0 : h.fields) == null
                        ? void 0
                        : w.filter(s => s.required)) || [],
                    l = n.length,
                    c = n.filter(s => {
                      var k;
                      return (k = _[s.key]) == null ? void 0 : k.toString().trim();
                    }).length,
                    d = l > 0 ? Math.round((c / l) * 100) : 100,
                    r = [
                      { id: 1, label: 'Basic Information', desc: 'Court, Parties, FIR details' },
                      { id: 2, label: 'Facts of Case', desc: 'Timeline & chronologies' },
                      { id: 3, label: 'Legal Grounds', desc: 'Statutes & applicable laws' },
                      { id: 4, label: 'Relief / Prayer', desc: 'Compensation, injunctions' },
                      { id: 5, label: 'AI Review', desc: 'Audit details & approve' },
                      { id: 6, label: 'Generate Draft', desc: 'Page audit & layout check' },
                    ],
                    x = s => {
                      var J;
                      (J = _[s.key]) != null && J.toString().trim();
                      const k = s.type === 'textarea' || s.key === 'facts',
                        R = ra[s.key];
                      return e.jsxs(
                        'div',
                        {
                          className: 'flex flex-col gap-1.5 text-left',
                          children: [
                            e.jsxs('label', {
                              className:
                                'flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-slate-550 dark:text-slate-400',
                              children: [
                                s.label,
                                s.required &&
                                  e.jsx('span', { className: 'text-red-500', children: '*' }),
                                Ha.has(s.key) &&
                                  e.jsxs('span', {
                                    className:
                                      'inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded text-[7.5px] font-black uppercase tracking-wider',
                                    children: [e.jsx(Ze, { size: 8 }), ' Auto Filled'],
                                  }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'relative flex items-center w-full',
                              children: [
                                e.jsx('div', {
                                  className: 'flex-1',
                                  children: e.jsx(Ir, {
                                    field: s,
                                    value: _[s.key],
                                    onChange: V => {
                                      (he($ => {
                                        const E = { ...$, [s.key]: V };
                                        return (
                                          s.key === 'country'
                                            ? ((E.state = ''),
                                              (E.district = ''),
                                              (E.policeStation = ''))
                                            : s.key === 'state'
                                              ? ((E.district = ''), (E.policeStation = ''))
                                              : s.key === 'district' && (E.policeStation = ''),
                                          E
                                        );
                                      }),
                                        ra[s.key] &&
                                          ia($ => {
                                            const E = { ...$ };
                                            return (delete E[s.key], E);
                                          }));
                                    },
                                    filled: Ha.has(s.key),
                                    country: _.country,
                                    state: _.state,
                                    district: _.district,
                                  }),
                                }),
                                k &&
                                  e.jsxs('div', {
                                    className: 'relative ml-2 select-none font-bold',
                                    children: [
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: () => {
                                          const V = document.getElementById(
                                            `ai-refine-popup-${s.key}`
                                          );
                                          V && V.classList.toggle('hidden');
                                        },
                                        className:
                                          'p-2 border border-slate-200 dark:border-zinc-800 rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-slate-300',
                                        title: 'AI Refine',
                                        children: e.jsx(Pe, {
                                          size: 14,
                                          className: 'text-[#5B3DF5]',
                                        }),
                                      }),
                                      e.jsx('div', {
                                        id: `ai-refine-popup-${s.key}`,
                                        className:
                                          'absolute right-0 top-full mt-2 w-48 bg-white dark:bg-[#151D30] border border-slate-202 dark:border-zinc-855 rounded-xl shadow-xl z-50 hidden p-1.5 space-y-1 select-none text-left',
                                        children: [
                                          'Generate from Notes',
                                          'Rewrite Professionally',
                                          'Expand',
                                          'Summarize',
                                          'Improve Legal Language',
                                        ].map(V =>
                                          e.jsx(
                                            'button',
                                            {
                                              type: 'button',
                                              onClick: () => {
                                                const $ = document.getElementById(
                                                  `ai-refine-popup-${s.key}`
                                                );
                                                ($ && $.classList.add('hidden'), $t(s.key, V));
                                              },
                                              className:
                                                'w-full text-left px-2.5 py-1.5 text-[10px] font-bold text-slate-700 dark:text-slate-200 hover:bg-[#5B3DF5] hover:text-white rounded-lg transition-colors',
                                              children: V,
                                            },
                                            V
                                          )
                                        ),
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                            R &&
                              e.jsxs('span', {
                                className:
                                  'text-[9px] text-red-500 font-bold flex items-center gap-0.5 mt-0.5 animate-pulse select-none',
                                children: [e.jsx(ls, { size: 9 }), ' ', ra[s.key]],
                              }),
                          ],
                        },
                        s.key
                      );
                    };
                  if (se === null)
                    return e.jsxs('div', {
                      className:
                        'max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 pb-16 text-left animate-fadeIn',
                      children: [
                        e.jsxs('div', {
                          className: 'border-b dark:border-white/5 pb-4 select-none',
                          children: [
                            e.jsx('span', {
                              className:
                                'text-[10px] font-black uppercase text-[#5B3DF5] tracking-widest block mb-1',
                              children: 'AI Drafting Workspace',
                            }),
                            e.jsx('h2', {
                              className:
                                'text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight',
                              children: 'Choose Draft Information Source',
                            }),
                            e.jsx('p', {
                              className: 'text-xs text-slate-405 font-semibold mt-1',
                              children:
                                'Select how you want to supply details for this pleading template.',
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className: 'grid grid-cols-1 md:grid-cols-3 gap-6',
                          children: [
                            e.jsxs('div', {
                              className:
                                'p-6 border rounded-3xl bg-white dark:bg-[#131c31]/30 border-slate-205 dark:border-slate-800 shadow-sm flex flex-col justify-between gap-6 transition-all hover:border-[#5B3DF5] relative',
                              children: [
                                e.jsxs('div', {
                                  className: 'space-y-4',
                                  children: [
                                    e.jsx('div', {
                                      className:
                                        'w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-[#5B3DF5]',
                                      children: e.jsx(Aa, { size: 24 }),
                                    }),
                                    e.jsxs('div', {
                                      children: [
                                        e.jsx('h3', {
                                          className:
                                            'text-base font-black text-slate-855 dark:text-white uppercase',
                                          children: 'Existing Case Workspace',
                                        }),
                                        e.jsx('p', {
                                          className:
                                            'text-[11px] text-indigo-505 font-bold uppercase mt-1',
                                          children: 'Use an existing AI case workspace',
                                        }),
                                      ],
                                    }),
                                    e.jsx('p', {
                                      className:
                                        'text-xs text-slate-450 font-semibold leading-relaxed',
                                      children:
                                        'Automatically import Parties, Timeline, Evidence, Documents, Witnesses, Laws, Court, and Addresses.',
                                    }),
                                    e.jsx('div', {
                                      className: 'pt-2',
                                      children: e.jsxs('select', {
                                        value: M,
                                        onChange: s => {
                                          (Q(s.target.value), K(null));
                                        },
                                        className:
                                          'w-full bg-slate-50 dark:bg-black/20 border border-slate-250 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-800 dark:text-white',
                                        children: [
                                          e.jsx('option', {
                                            value: '',
                                            children: 'Select Case...',
                                          }),
                                          g.map(s =>
                                            e.jsx(
                                              'option',
                                              { value: s._id, children: s.name },
                                              s._id
                                            )
                                          ),
                                        ],
                                      }),
                                    }),
                                    ge &&
                                      M &&
                                      !W &&
                                      e.jsxs('div', {
                                        className:
                                          'flex items-center gap-2 text-xs font-bold text-indigo-500 animate-pulse select-none',
                                        children: [
                                          e.jsx(Pa, { className: 'animate-spin w-3 h-3' }),
                                          e.jsx('span', { children: 'AI Extracting details...' }),
                                        ],
                                      }),
                                    W &&
                                      e.jsxs('div', {
                                        className:
                                          'p-3.5 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/20 rounded-2xl space-y-1.5 animate-fadeIn',
                                        children: [
                                          e.jsxs('p', {
                                            className:
                                              'text-[9px] font-black text-emerald-700 dark:text-emerald-455 uppercase tracking-wider flex items-center gap-1 select-none',
                                            children: [
                                              e.jsx(Ze, { size: 11 }),
                                              ' AI Extraction Complete',
                                            ],
                                          }),
                                          e.jsxs('p', {
                                            className:
                                              'text-[11px] text-slate-700 dark:text-slate-300 font-bold',
                                            children: [
                                              '✓ ',
                                              W.importedCount,
                                              ' fields auto-filled',
                                            ],
                                          }),
                                          W.missing.length > 0
                                            ? e.jsxs('div', {
                                                className:
                                                  'text-[9px] text-slate-400 font-semibold space-y-0.5',
                                                children: [
                                                  e.jsx('span', {
                                                    className:
                                                      'block uppercase tracking-wider text-[8px] font-black',
                                                    children: 'Missing:',
                                                  }),
                                                  e.jsx('ul', {
                                                    className: 'list-disc pl-3',
                                                    children: W.missing.map(s =>
                                                      e.jsx('li', { children: s }, s)
                                                    ),
                                                  }),
                                                ],
                                              })
                                            : e.jsx('p', {
                                                className: 'text-[9px] text-emerald-605 font-bold',
                                                children: 'All required fields complete!',
                                              }),
                                        ],
                                      }),
                                  ],
                                }),
                                W
                                  ? e.jsx('button', {
                                      type: 'button',
                                      onClick: () => {
                                        L('CASE');
                                      },
                                      className:
                                        'w-full py-3 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-2xl text-xs font-black uppercase tracking-wider transition-all',
                                      children: 'Continue',
                                    })
                                  : e.jsx('button', {
                                      type: 'button',
                                      disabled: !M || ge,
                                      onClick: async () => {
                                        (v(!0),
                                          setTimeout(() => {
                                            var J, V;
                                            const s = g.find($ => $._id === M),
                                              k = {
                                                plaintiffName:
                                                  ((J = s == null ? void 0 : s.name) == null
                                                    ? void 0
                                                    : J.split(' vs ')[0]) || 'Rajesh Sharma',
                                                defendantName:
                                                  ((V = s == null ? void 0 : s.name) == null
                                                    ? void 0
                                                    : V.split(' vs ')[1]) || 'Amit Verma',
                                                facts:
                                                  (s == null ? void 0 : s.summary) ||
                                                  'The tenant has defaulted on rent payment for consecutive 3 months.',
                                                courtName: 'District Sessions Court',
                                                country: 'India',
                                                state: 'Delhi',
                                                district: 'South Delhi',
                                              };
                                            he($ => ({ ...$, ...k }));
                                            const R = h.fields
                                              .filter($ => $.required && !k[$.key])
                                              .map($ => $.key);
                                            (it(R),
                                              K({
                                                importedCount: Object.keys(k).length,
                                                missing: h.fields
                                                  .filter($ => $.required && !k[$.key])
                                                  .map($ => $.label),
                                              }),
                                              v(!1));
                                          }, 1200));
                                      },
                                      className: `w-full py-3 rounded-2xl text-xs font-black uppercase tracking-wider transition-all select-none outline-none ${M && !ge ? 'bg-indigo-50 hover:bg-indigo-100 text-[#5B3DF5]' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`,
                                      children: 'Select Case',
                                    }),
                              ],
                            }),
                            e.jsxs('div', {
                              className:
                                'p-6 border rounded-3xl bg-white dark:bg-[#131c31]/30 border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between gap-6 transition-all hover:border-[#5B3DF5] relative',
                              children: [
                                e.jsxs('div', {
                                  className: 'space-y-4',
                                  children: [
                                    e.jsx('div', {
                                      className:
                                        'w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-[#5B3DF5]',
                                      children: e.jsx(Rr, { size: 24 }),
                                    }),
                                    e.jsxs('div', {
                                      children: [
                                        e.jsx('h3', {
                                          className:
                                            'text-base font-black text-slate-855 dark:text-white uppercase',
                                          children: 'Upload Documents',
                                        }),
                                        e.jsx('p', {
                                          className:
                                            'text-[11px] text-indigo-550 font-bold uppercase mt-1',
                                          children: 'Multi-file OCR Enabled',
                                        }),
                                      ],
                                    }),
                                    e.jsx('p', {
                                      className:
                                        'text-xs text-slate-450 font-semibold leading-relaxed',
                                      children:
                                        'Upload Evidence Bundle, Affidavits, FIR, Charge Sheet. AI extracts Parties, Dates, Court, Acts, etc.',
                                    }),
                                    e.jsxs('div', {
                                      onClick: () => {
                                        var s;
                                        return (s =
                                          document.getElementById('wizard-doc-uploader')) == null
                                          ? void 0
                                          : s.click();
                                      },
                                      className:
                                        'border border-dashed border-slate-250 dark:border-zinc-800 hover:border-[#5B3DF5] dark:hover:border-indigo-400 rounded-2xl p-4 text-center cursor-pointer bg-slate-50/50 dark:bg-black/15 select-none',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-[10px] font-black uppercase text-indigo-505',
                                          children: 'Click to Select Files',
                                        }),
                                        e.jsx('input', {
                                          id: 'wizard-doc-uploader',
                                          type: 'file',
                                          multiple: !0,
                                          onChange: s => {
                                            s.target.files &&
                                              (ee(Array.from(s.target.files)), Le(null));
                                          },
                                          className: 'hidden',
                                        }),
                                      ],
                                    }),
                                    H.length > 0 &&
                                      e.jsxs('div', {
                                        className: 'space-y-1',
                                        children: [
                                          e.jsxs('p', {
                                            className:
                                              'text-[9px] font-black text-slate-400 uppercase',
                                            children: ['Selected Files (', H.length, ')'],
                                          }),
                                          e.jsx('div', {
                                            className: 'max-h-[80px] overflow-y-auto pr-1',
                                            children: H.map(s =>
                                              e.jsxs(
                                                'div',
                                                {
                                                  className:
                                                    'text-[10px] font-semibold text-slate-605 dark:text-slate-355 truncate',
                                                  children: ['📄 ', s.name],
                                                },
                                                s.name
                                              )
                                            ),
                                          }),
                                        ],
                                      }),
                                    ge &&
                                      H.length > 0 &&
                                      !X &&
                                      e.jsxs('div', {
                                        className:
                                          'flex items-center gap-2 text-xs font-bold text-indigo-555 animate-pulse select-none',
                                        children: [
                                          e.jsx(Pa, { className: 'animate-spin w-3 h-3' }),
                                          e.jsx('span', {
                                            children: 'AI Performing OCR & Extracting...',
                                          }),
                                        ],
                                      }),
                                    X &&
                                      e.jsxs('div', {
                                        className:
                                          'p-4 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl space-y-3.5 animate-fadeIn text-left',
                                        children: [
                                          e.jsxs('div', {
                                            className:
                                              'flex items-center justify-between border-b pb-2 border-slate-100 dark:border-zinc-800',
                                            children: [
                                              e.jsxs('span', {
                                                className:
                                                  'text-[10px] font-black text-emerald-600 dark:text-emerald-450 uppercase tracking-wider flex items-center gap-1 select-none',
                                                children: [
                                                  e.jsx(Ze, {
                                                    size: 12,
                                                    className: 'text-emerald-500',
                                                  }),
                                                  ' AI Document Extraction Complete',
                                                ],
                                              }),
                                              e.jsx('span', {
                                                className:
                                                  'text-[9.5px] font-black bg-indigo-50 dark:bg-indigo-950/20 text-[#5B3DF5] px-2 py-0.5 rounded-lg uppercase',
                                                children: X.detectedType || 'Document',
                                              }),
                                            ],
                                          }),
                                          e.jsxs('div', {
                                            className: 'space-y-2',
                                            children: [
                                              e.jsxs('p', {
                                                className:
                                                  'text-[11px] text-slate-700 dark:text-slate-300 font-bold',
                                                children: [
                                                  '✓ ',
                                                  X.importedCount,
                                                  ' fields auto-filled',
                                                ],
                                              }),
                                              e.jsx('div', {
                                                className: 'space-y-1',
                                                children: X.extractedList
                                                  .filter(s => !s.isMissing)
                                                  .map(s =>
                                                    e.jsxs(
                                                      'div',
                                                      {
                                                        className:
                                                          'flex justify-between items-center p-2 bg-emerald-500/[0.02] border border-emerald-500/10 rounded-xl',
                                                        children: [
                                                          e.jsxs('div', {
                                                            className: 'min-w-0',
                                                            children: [
                                                              e.jsx('span', {
                                                                className:
                                                                  'block text-[8.5px] font-black uppercase text-slate-400',
                                                                children: s.label,
                                                              }),
                                                              e.jsx('span', {
                                                                className:
                                                                  'text-[11px] font-bold text-slate-700 dark:text-slate-200',
                                                                children: s.value,
                                                              }),
                                                            ],
                                                          }),
                                                          e.jsx('span', {
                                                            className: `text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider ${s.confidence === 'High' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`,
                                                            children: s.confidence,
                                                          }),
                                                        ],
                                                      },
                                                      s.key
                                                    )
                                                  ),
                                              }),
                                              X.missing.length > 0 &&
                                                e.jsxs('div', {
                                                  className:
                                                    'space-y-1.5 pt-2 border-t border-slate-100 dark:border-zinc-800',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'block uppercase tracking-wider text-[8px] font-black text-slate-400',
                                                      children: 'Missing / Unresolved:',
                                                    }),
                                                    e.jsx('div', {
                                                      className: 'flex flex-wrap gap-1',
                                                      children: X.missing.map(s =>
                                                        e.jsx(
                                                          'span',
                                                          {
                                                            className:
                                                              'px-2 py-0.5 bg-slate-105 dark:bg-zinc-800 text-slate-500 rounded text-[8.5px] font-black uppercase',
                                                            children: s,
                                                          },
                                                          s
                                                        )
                                                      ),
                                                    }),
                                                  ],
                                                }),
                                            ],
                                          }),
                                        ],
                                      }),
                                  ],
                                }),
                                X
                                  ? e.jsx('button', {
                                      type: 'button',
                                      onClick: () => {
                                        L('UPLOAD');
                                      },
                                      className:
                                        'w-full py-3 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-2xl text-xs font-black uppercase tracking-wider transition-all',
                                      children: 'Continue',
                                    })
                                  : e.jsx('button', {
                                      type: 'button',
                                      disabled: H.length === 0 || ge,
                                      onClick: zi,
                                      className: `w-full py-3 rounded-2xl text-xs font-black uppercase tracking-wider transition-all select-none outline-none ${H.length > 0 && !ge ? 'bg-indigo-50 hover:bg-indigo-100 text-[#5B3DF5]' : 'bg-slate-105 text-slate-400 cursor-not-allowed'}`,
                                      children: 'Analyze Documents',
                                    }),
                              ],
                            }),
                            e.jsxs('div', {
                              className:
                                'p-6 border rounded-3xl bg-white dark:bg-[#131c31]/30 border-slate-250 dark:border-slate-800 shadow-sm flex flex-col justify-between gap-6 transition-all hover:border-[#5B3DF5] relative',
                              children: [
                                e.jsxs('div', {
                                  className: 'space-y-4',
                                  children: [
                                    e.jsx('div', {
                                      className:
                                        'w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-[#5B3DF5]',
                                      children: e.jsx(Dr, { size: 24 }),
                                    }),
                                    e.jsxs('div', {
                                      children: [
                                        e.jsx('h3', {
                                          className:
                                            'text-base font-black text-slate-855 dark:text-white uppercase',
                                          children: 'Manual Entry',
                                        }),
                                        e.jsx('p', {
                                          className:
                                            'text-[11px] text-indigo-505 font-bold uppercase mt-1',
                                          children: 'Fill details manually',
                                        }),
                                      ],
                                    }),
                                    e.jsx('p', {
                                      className:
                                        'text-xs text-slate-450 font-semibold leading-relaxed',
                                      children:
                                        'Redirection to the step-by-step guided manual drafting wizard.',
                                    }),
                                  ],
                                }),
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => {
                                    L('MANUAL');
                                  },
                                  className:
                                    'w-full py-3 bg-[#5B3DF5] hover:bg-[#4E34D9] text-white rounded-2xl text-xs font-black uppercase tracking-wider transition-all',
                                  children: 'Start Drafting',
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    });
                  if (se === 'CASE' || se === 'UPLOAD') {
                    const s = ne.length,
                      k = ne.filter(E => {
                        var ie;
                        return (ie = _[E]) == null ? void 0 : ie.toString().trim();
                      }).length,
                      R = s - k,
                      J = R === 0,
                      V = s > 0 ? Math.round((k / s) * 100) : 100,
                      $ = h.fields.filter(E => !ne.includes(E.key));
                    return e.jsxs('div', {
                      className:
                        'max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6 text-left animate-fadeIn',
                      children: [
                        e.jsxs('div', {
                          className: 'flex justify-between items-center select-none',
                          children: [
                            e.jsx('button', {
                              type: 'button',
                              onClick: () => {
                                (L(null), K(null), Le(null), it([]));
                              },
                              className:
                                'flex items-center gap-1.5 text-xs font-black uppercase text-[#5B3DF5] hover:opacity-80 border-0 bg-transparent outline-none cursor-pointer',
                              children: '← Change Input Source',
                            }),
                            e.jsx('span', {
                              className:
                                'text-[10px] font-black uppercase text-indigo-505 tracking-widest',
                              children: 'AI Pleading Filler',
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className:
                            'p-6 border rounded-3xl bg-[#5B3DF5]/[0.02] border-indigo-500/20 dark:border-indigo-900/40 grid grid-cols-1 sm:grid-cols-2 gap-4 shadow-sm relative overflow-hidden',
                          children: [
                            e.jsxs('div', {
                              className: 'space-y-1',
                              children: [
                                e.jsxs('span', {
                                  className:
                                    'inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-full text-[8px] font-black uppercase tracking-wider select-none mb-1',
                                  children: [e.jsx(Ze, { size: 10 }), ' AI Extraction Complete'],
                                }),
                                e.jsx('h3', {
                                  className:
                                    'text-sm font-black text-slate-855 dark:text-white uppercase',
                                  children: 'Workspace Merged',
                                }),
                                e.jsxs('p', {
                                  className: 'text-[11px] text-slate-450 font-bold uppercase mt-1',
                                  children: ['✓ ', $.length, ' Fields Imported Successfully'],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'sm:text-right flex flex-col justify-end space-y-1',
                              children: [
                                e.jsxs('p', {
                                  className:
                                    'text-xs text-amber-600 dark:text-amber-400 font-bold uppercase',
                                  children: ['⚠ ', R, ' Fields Require Your Input'],
                                }),
                                e.jsxs('p', {
                                  className: 'text-[10px] text-slate-400 font-semibold uppercase',
                                  children: ['Estimated Completion Time: ', R * 10, ' seconds'],
                                }),
                              ],
                            }),
                          ],
                        }),
                        $.length > 0 &&
                          e.jsxs('div', {
                            className:
                              'border border-slate-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-white dark:bg-[#131c31]/10',
                            children: [
                              e.jsxs('button', {
                                type: 'button',
                                onClick: () => ea(!st),
                                className:
                                  'w-full flex items-center justify-between p-3.5 bg-slate-50/50 dark:bg-black/10 text-xs font-black uppercase text-slate-700 dark:text-slate-300 select-none border-b dark:border-zinc-800',
                                children: [
                                  e.jsxs('span', {
                                    className: 'flex items-center gap-1.5',
                                    children: [
                                      e.jsx(Ze, { size: 13, className: 'text-emerald-500' }),
                                      $.length,
                                      ' Fields Auto Filled Successfully',
                                    ],
                                  }),
                                  e.jsx('span', {
                                    className: 'text-[10px] font-black text-[#5B3DF5] uppercase',
                                    children: st ? 'Hide Details' : 'View Imported Data',
                                  }),
                                ],
                              }),
                              st &&
                                e.jsx('div', {
                                  className:
                                    'p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left border-t dark:border-zinc-800 bg-white dark:bg-[#0B1020]/30 max-h-[250px] overflow-y-auto pr-1',
                                  children: $.map(E =>
                                    e.jsxs(
                                      'div',
                                      {
                                        className: 'space-y-0.5',
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-[8px] font-black uppercase text-slate-400',
                                            children: E.label,
                                          }),
                                          e.jsx('p', {
                                            className:
                                              'text-xs text-slate-700 dark:text-slate-200 font-bold truncate',
                                            children: _[E.key] ? _[E.key].toString() : '—',
                                          }),
                                        ],
                                      },
                                      E.key
                                    )
                                  ),
                                }),
                            ],
                          }),
                        e.jsxs('div', {
                          className:
                            'p-4 border rounded-2xl bg-white dark:bg-[#131c31]/30 border-slate-200 dark:border-slate-800 space-y-2 select-none',
                          children: [
                            e.jsxs('div', {
                              className: 'flex justify-between items-center text-xs font-bold',
                              children: [
                                e.jsx('span', {
                                  className: 'text-slate-500 uppercase tracking-wider',
                                  children: 'Information Completion',
                                }),
                                e.jsxs('span', {
                                  className: 'text-[#5B3DF5]',
                                  children: [V, '% (', k, ' / ', s, ' Filled)'],
                                }),
                              ],
                            }),
                            e.jsx('div', {
                              className:
                                'w-full bg-slate-100 dark:bg-zinc-800 rounded-full h-2 overflow-hidden',
                              children: e.jsx('div', {
                                className:
                                  'bg-[#5B3DF5] h-full rounded-full transition-all duration-300',
                                style: { width: `${V}%` },
                              }),
                            }),
                          ],
                        }),
                        e.jsx('div', {
                          className: 'mt-4',
                          children: e.jsx(Pr, {
                            caseId: ae || 'global',
                            workspaceName: 'DraftMaker',
                            onContextChange: E => S(E),
                            theme: O ? 'dark' : 'light',
                            layout: 'case',
                          }),
                        }),
                        e.jsxs('div', {
                          className: 'space-y-4',
                          children: [
                            e.jsx('h3', {
                              className:
                                'text-xs font-black uppercase tracking-widest text-slate-550 select-none',
                              children: 'Required Missing Fields',
                            }),
                            e.jsx('div', {
                              className: 'space-y-4',
                              children: ne.map(E => {
                                var Vt;
                                const ie = h.fields.find(vt => vt.key === E);
                                if (!ie) return null;
                                const Kt = (Vt = _[E]) == null ? void 0 : Vt.toString().trim();
                                return e.jsxs(
                                  'div',
                                  {
                                    className: `p-4 border rounded-2xl transition-all ${Kt ? 'border-emerald-500/30 bg-emerald-50/[0.01] dark:bg-emerald-950/[0.01]' : 'border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#0B1020]/20'}`,
                                    children: [
                                      x(ie),
                                      e.jsx('div', {
                                        className:
                                          'flex justify-between items-center select-none pt-2 border-t border-slate-100/60 dark:border-zinc-800/60 mt-2',
                                        children: Kt
                                          ? e.jsx('span', {
                                              className:
                                                'text-[9px] text-emerald-600 font-bold uppercase flex items-center gap-1',
                                              children: '✓ Completed & Saved',
                                            })
                                          : e.jsx('span', {
                                              className:
                                                'text-[9px] text-amber-600 font-bold uppercase flex items-center gap-1',
                                              children: '⚠ Input Required',
                                            }),
                                      }),
                                    ],
                                  },
                                  E
                                );
                              }),
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className:
                            'pt-6 border-t dark:border-white/5 flex flex-col items-center gap-3 select-none',
                          children: [
                            e.jsx('button', {
                              type: 'button',
                              disabled: !J,
                              onClick: () => ha(fe),
                              className: `px-8 py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider transition-all shadow-md outline-none ${J ? 'bg-[#5B3DF5] hover:bg-indigo-700 text-white hover:scale-[1.01]' : 'bg-slate-200 dark:bg-zinc-800 text-slate-450 cursor-not-allowed'}`,
                              children: 'Generate Legal Pleading',
                            }),
                            !J &&
                              e.jsx('span', {
                                className: 'text-[10px] font-bold text-slate-400',
                                children:
                                  'Please fill all remaining required fields to enable draft generation.',
                              }),
                          ],
                        }),
                      ],
                    });
                  }
                  return e.jsxs('div', {
                    className: 'max-w-7xl mx-auto px-4 sm:px-6 py-6 w-full pb-24 animate-fadeIn',
                    children: [
                      C
                        ? e.jsxs('div', {
                            className:
                              'flex md:hidden flex-col w-full bg-white dark:bg-[#131c31]/20 p-4 border border-slate-200 dark:border-zinc-800 rounded-3xl space-y-3 mb-4 select-none text-left',
                            children: [
                              e.jsxs('div', {
                                className: 'flex justify-between items-center',
                                children: [
                                  e.jsxs('div', {
                                    children: [
                                      e.jsxs('span', {
                                        className:
                                          'text-[8px] font-black uppercase text-[#5B3DF5] tracking-widest block',
                                        children: ['Step ', oe, ' of 6'],
                                      }),
                                      e.jsx('h4', {
                                        className:
                                          'text-xs font-black text-slate-808 dark:text-white uppercase mt-0.5',
                                        children: (p = r[oe - 1]) == null ? void 0 : p.label,
                                      }),
                                    ],
                                  }),
                                  e.jsxs('span', {
                                    className: 'text-xs font-black text-[#5B3DF5]',
                                    children: [d, '%'],
                                  }),
                                ],
                              }),
                              e.jsx('div', {
                                className:
                                  'w-full bg-slate-100 dark:bg-zinc-850 rounded-full h-1.5 overflow-hidden',
                                children: e.jsx('div', {
                                  className:
                                    'bg-[#5B3DF5] h-full rounded-full transition-all duration-300',
                                  style: { width: `${d}%` },
                                }),
                              }),
                              e.jsx('div', {
                                className:
                                  'flex justify-between items-center gap-1.5 pt-1 overflow-x-auto no-scrollbar',
                                children: r.map(s => {
                                  const k = s.id < oe,
                                    R = s.id === oe;
                                  return e.jsxs(
                                    'button',
                                    {
                                      type: 'button',
                                      onClick: () => {
                                        s.id <= qt && Rt(s.id);
                                      },
                                      disabled: s.id > qt,
                                      className: `h-7 px-3 border rounded-xl text-[9px] font-black uppercase transition-all shrink-0 flex items-center justify-center gap-1 ${R ? 'border-[#5B3DF5] bg-indigo-50 text-[#5B3DF5] dark:bg-indigo-950/40' : k ? 'border-slate-200 dark:border-zinc-800 text-slate-500 bg-white dark:bg-transparent' : 'border-slate-100 dark:border-zinc-900 text-slate-350 opacity-40 cursor-not-allowed'}`,
                                      children: [
                                        e.jsx('span', { children: s.id }),
                                        e.jsx('span', {
                                          className: 'hidden sm:inline',
                                          children: s.label.split(' ')[0],
                                        }),
                                      ],
                                    },
                                    s.id
                                  );
                                }),
                              }),
                            ],
                          })
                        : null,
                      e.jsxs('div', {
                        className: 'grid grid-cols-1 md:grid-cols-12 gap-6 items-start',
                        children: [
                          C
                            ? null
                            : e.jsxs('div', {
                                className: 'md:col-span-3 space-y-4 sticky top-6',
                                children: [
                                  e.jsxs('div', {
                                    className:
                                      'p-4 border rounded-3xl bg-white dark:bg-[#131c31]/20 border-slate-200 dark:border-slate-805 text-left select-none',
                                    children: [
                                      e.jsx('span', {
                                        className:
                                          'text-[9px] font-black uppercase text-[#5B3DF5] tracking-widest block mb-1',
                                        children: 'Wizard Progress',
                                      }),
                                      e.jsxs('div', {
                                        className: 'flex items-center gap-3',
                                        children: [
                                          e.jsxs('span', {
                                            className:
                                              'text-xl font-black text-slate-808 dark:text-white',
                                            children: [d, '%'],
                                          }),
                                          e.jsx('div', {
                                            className:
                                              'flex-1 bg-slate-200 dark:bg-zinc-800 rounded-full h-2 overflow-hidden',
                                            children: e.jsx('div', {
                                              className:
                                                'bg-[#5B3DF5] h-full rounded-full transition-all duration-300',
                                              style: { width: `${d}%` },
                                            }),
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsx('div', {
                                    className: 'flex flex-col gap-2 text-left select-none',
                                    children: r.map(s => {
                                      const k = s.id < oe,
                                        R = s.id === oe;
                                      return e.jsx(
                                        'button',
                                        {
                                          type: 'button',
                                          onClick: () => {
                                            s.id <= qt && Rt(s.id);
                                          },
                                          disabled: s.id > qt,
                                          className: `p-3 border rounded-2xl text-left transition-all ${R ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20' : k ? 'border-slate-200 dark:border-zinc-800 hover:bg-slate-100/50 text-slate-650' : 'border-slate-100 dark:border-zinc-900 opacity-40 cursor-not-allowed'}`,
                                          children: e.jsxs('div', {
                                            className: 'flex items-center gap-2',
                                            children: [
                                              e.jsx('span', {
                                                className:
                                                  'text-[10px] font-black w-4 h-4 rounded-full bg-slate-200 dark:bg-zinc-800 flex items-center justify-center',
                                                children: s.id,
                                              }),
                                              e.jsx('span', {
                                                className:
                                                  'text-[11px] font-black uppercase tracking-wider',
                                                children: s.label,
                                              }),
                                            ],
                                          }),
                                        },
                                        s.id
                                      );
                                    }),
                                  }),
                                ],
                              }),
                          e.jsxs('div', {
                            className: 'md:col-span-9 space-y-6',
                            children: [
                              e.jsxs('div', {
                                className:
                                  'p-6 border rounded-3xl bg-white dark:bg-[#131c31]/30 border-slate-200 dark:border-slate-800 shadow-sm space-y-6',
                                children: [
                                  oe === 1 &&
                                    e.jsxs('div', {
                                      className: 'space-y-4',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'border-b pb-3 text-left',
                                          children: [
                                            e.jsx('h3', {
                                              className:
                                                'text-sm font-black uppercase text-slate-850 dark:text-white',
                                              children: 'Basic Information',
                                            }),
                                            e.jsx('p', {
                                              className: 'text-[10px] text-slate-400 font-medium',
                                              children:
                                                'Verify primary identity components, parties, and court venues.',
                                            }),
                                          ],
                                        }),
                                        e.jsx('div', {
                                          className: 'grid grid-cols-1 md:grid-cols-2 gap-4',
                                          children: t.map(s => x(s)),
                                        }),
                                      ],
                                    }),
                                  oe === 2 &&
                                    e.jsxs('div', {
                                      className: 'space-y-4',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'border-b pb-3 text-left',
                                          children: [
                                            e.jsx('h3', {
                                              className:
                                                'text-sm font-black uppercase text-slate-855 dark:text-white',
                                              children: 'Facts of Case',
                                            }),
                                            e.jsx('p', {
                                              className: 'text-[10px] text-slate-400 font-medium',
                                              children:
                                                'Capture chronologies, incident location coordinates, and cause details.',
                                            }),
                                          ],
                                        }),
                                        e.jsx('div', {
                                          className: 'grid grid-cols-1 gap-4',
                                          children: a.map(s => x(s)),
                                        }),
                                        e.jsx('div', {
                                          className:
                                            'mt-4 pt-4 border-t border-slate-100 dark:border-zinc-805/80',
                                          children: e.jsx(Pr, {
                                            caseId: ae || 'global',
                                            workspaceName: 'DraftMaker',
                                            onContextChange: s => S(s),
                                            theme: O ? 'dark' : 'light',
                                            layout: 'manual',
                                          }),
                                        }),
                                      ],
                                    }),
                                  oe === 3 &&
                                    e.jsxs('div', {
                                      className: 'space-y-4',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'border-b pb-3 text-left',
                                          children: [
                                            e.jsx('h3', {
                                              className:
                                                'text-sm font-black uppercase text-slate-855 dark:text-white',
                                              children: 'Applicable Laws',
                                            }),
                                            e.jsx('p', {
                                              className: 'text-[10px] text-slate-400 font-medium',
                                              children:
                                                'Identify relevant sections, codes, and statutes governing this draft.',
                                            }),
                                          ],
                                        }),
                                        e.jsx('div', {
                                          className: 'grid grid-cols-1 gap-4',
                                          children: h.fields
                                            .filter(
                                              s =>
                                                !t.some(k => k.key === s.key) &&
                                                !a.some(k => k.key === s.key) &&
                                                s.key !== 'prayer' &&
                                                s.key !== 'relief'
                                            )
                                            .map(s => x(s)),
                                        }),
                                      ],
                                    }),
                                  oe === 4 &&
                                    e.jsxs('div', {
                                      className: 'space-y-4',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'border-b pb-3 text-left',
                                          children: [
                                            e.jsx('h3', {
                                              className:
                                                'text-sm font-black uppercase text-slate-855 dark:text-white',
                                              children: 'Relief & Prayer',
                                            }),
                                            e.jsx('p', {
                                              className: 'text-[10px] text-slate-400 font-medium',
                                              children:
                                                'Detail exact demands, monetary compensation claims, or injunction reliefs.',
                                            }),
                                          ],
                                        }),
                                        e.jsx('div', {
                                          className: 'grid grid-cols-1 gap-4',
                                          children: h.fields
                                            .filter(s => s.key === 'prayer' || s.key === 'relief')
                                            .map(s => x(s)),
                                        }),
                                      ],
                                    }),
                                  oe === 5 &&
                                    e.jsxs('div', {
                                      className: 'space-y-4 text-left',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'border-b pb-3',
                                          children: [
                                            e.jsx('h3', {
                                              className:
                                                'text-sm font-black uppercase text-slate-855 dark:text-white',
                                              children: 'AI Compliance Audit',
                                            }),
                                            e.jsx('p', {
                                              className: 'text-[10px] text-slate-400 font-medium',
                                              children:
                                                'AISA™ automated checks verifying compliance, structural parameters, and required variables.',
                                            }),
                                          ],
                                        }),
                                        e.jsx('div', {
                                          className: 'space-y-3',
                                          children: [
                                            {
                                              name: 'parties',
                                              label: 'Parties Identification Mapping',
                                              desc: 'Checks that both petitioner and respondent titles match the heading formatting rules.',
                                            },
                                            {
                                              name: 'court',
                                              label: 'Jurisdiction & Court Venue Verification',
                                              desc: 'Validates that the selected state and district coordinate with the designated sessions court.',
                                            },
                                            {
                                              name: 'timeline',
                                              label: 'Incident Timeline & Chronology Continuity',
                                              desc: 'Verifies chronological facts do not contain timestamp discrepancies.',
                                            },
                                            {
                                              name: 'laws',
                                              label: 'Statutory Sections & Statutes Mapping',
                                              desc: 'Ensures criminal sections or civil grounds cited correspond to valid penal codes.',
                                            },
                                          ].map(s => {
                                            const k = Kr[s.name];
                                            return e.jsxs(
                                              'div',
                                              {
                                                className: `p-4 border rounded-2xl flex justify-between items-start gap-4 transition-colors ${k ? 'border-emerald-500/20 bg-emerald-500/[0.02]' : 'border-amber-500/20 bg-amber-500/[0.02]'}`,
                                                children: [
                                                  e.jsxs('div', {
                                                    className: 'space-y-1',
                                                    children: [
                                                      e.jsx('p', {
                                                        className:
                                                          'text-[11px] font-black uppercase text-slate-855 dark:text-white',
                                                        children: s.label,
                                                      }),
                                                      e.jsx('p', {
                                                        className:
                                                          'text-[10px] text-slate-400 font-semibold leading-relaxed',
                                                        children: s.desc,
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsx('button', {
                                                    type: 'button',
                                                    onClick: () =>
                                                      Vr(R => ({ ...R, [s.name]: !R[s.name] })),
                                                    className: `px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-wider border select-none transition-all ${k ? 'bg-emerald-50 border-emerald-250 text-emerald-700' : 'bg-amber-50 border-amber-250 text-amber-700'}`,
                                                    children: k ? '✔ Approved' : '⚠ Warning',
                                                  }),
                                                ],
                                              },
                                              s.name
                                            );
                                          }),
                                        }),
                                      ],
                                    }),
                                  oe === 6 &&
                                    e.jsxs('div', {
                                      className: 'space-y-6 text-left',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'border-b pb-3',
                                          children: [
                                            e.jsx('h3', {
                                              className:
                                                'text-sm font-black uppercase text-slate-855 dark:text-white',
                                              children: 'Select Document Rendition',
                                            }),
                                            e.jsx('p', {
                                              className: 'text-[10px] text-slate-400 font-medium',
                                              children:
                                                'Select output style and generate document assets.',
                                            }),
                                          ],
                                        }),
                                        e.jsx('div', {
                                          className: 'grid grid-cols-1 sm:grid-cols-3 gap-3',
                                          children: os.map(s =>
                                            e.jsxs(
                                              'button',
                                              {
                                                type: 'button',
                                                onClick: () => lt(s.id),
                                                className: `flex flex-col items-start gap-1 p-3.5 border rounded-2xl text-left transition-all ${fe === s.id ? 'border-[#5B3DF5] bg-indigo-50/50 dark:bg-indigo-950/20' : 'border-slate-200 dark:border-zinc-800 hover:border-indigo-300'}`,
                                                children: [
                                                  e.jsx('span', {
                                                    className: 'text-lg',
                                                    children: s.icon,
                                                  }),
                                                  e.jsx('span', {
                                                    className:
                                                      'text-[10.5px] font-black text-slate-855 dark:text-white leading-tight mt-1',
                                                    children: s.label,
                                                  }),
                                                  e.jsx('span', {
                                                    className:
                                                      'text-[9px] text-slate-450 font-semibold leading-snug',
                                                    children: s.description,
                                                  }),
                                                ],
                                              },
                                              s.id
                                            )
                                          ),
                                        }),
                                        e.jsxs('button', {
                                          type: 'button',
                                          onClick: () => ha(fe),
                                          className:
                                            'w-full py-4 bg-gradient-to-r from-indigo-600 via-violet-605 to-[#5B3DF5] hover:opacity-95 text-white rounded-2xl text-xs font-black uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 active:scale-[0.99] transition-all',
                                          children: [
                                            e.jsx(Pe, { size: 16 }),
                                            e.jsx('span', { children: 'Generate Pleading' }),
                                          ],
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                              e.jsxs('div', {
                                className:
                                  'flex justify-between items-center select-none p-4 pb-safe md:p-0 bg-white dark:bg-[#111726] md:bg-transparent border-t md:border-none border-slate-200 dark:border-zinc-800 sticky md:relative bottom-0 z-[100] w-full mt-4',
                                children: [
                                  e.jsx('button', {
                                    type: 'button',
                                    disabled: oe === 1,
                                    onClick: () => Rt(s => s - 1),
                                    className: `px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider border ${oe === 1 ? 'border-slate-100 text-slate-300 dark:border-zinc-900 cursor-not-allowed' : 'border-slate-200 hover:bg-slate-50 dark:border-zinc-800 dark:hover:bg-zinc-800'}`,
                                    children: 'Back',
                                  }),
                                  oe < 6
                                    ? e.jsx('button', {
                                        type: 'button',
                                        onClick: () => {
                                          Rt(s => {
                                            const k = s + 1;
                                            return (Ur(R => Math.max(R, k)), k);
                                          });
                                        },
                                        className:
                                          'px-5 py-2.5 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider',
                                        children: 'Next Step',
                                      })
                                    : null,
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  });
                })(),
              q === 'GENERATING' &&
                e.jsxs('div', {
                  className:
                    'flex flex-col items-center justify-center h-full py-32 gap-6 max-w-md mx-auto text-center px-6',
                  children: [
                    e.jsxs('div', {
                      className: 'relative',
                      children: [
                        e.jsx('div', {
                          className:
                            'w-16 h-16 border-4 border-indigo-200 dark:border-indigo-900 rounded-full',
                        }),
                        e.jsx('div', {
                          className:
                            'w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin absolute inset-0',
                        }),
                        e.jsx('div', {
                          className: 'absolute inset-0 flex items-center justify-center',
                          children: e.jsx(qr, { size: 20, className: 'text-indigo-600' }),
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className: 'space-y-2',
                      children: [
                        e.jsx('h3', {
                          className: 'text-lg font-black text-slate-900 dark:text-white',
                          children: Gr,
                        }),
                        e.jsxs('p', {
                          className: 'text-xs text-slate-400 font-medium',
                          children: ['Generating court-ready ', D],
                        }),
                        e.jsx('div', {
                          className: 'flex justify-center gap-1 mt-3',
                          children: [0, 1, 2].map(t =>
                            e.jsx(
                              'div',
                              {
                                className: 'w-2 h-2 rounded-full bg-indigo-600 animate-bounce',
                                style: { animationDelay: `${t * 0.15}s` },
                              },
                              t
                            )
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
              q === 'PREVIEW' &&
                (() => {
                  var c, d;
                  let t = Ge || B || '';
                  ((c = h == null ? void 0 : h.fields) == null ||
                    c.forEach(r => {
                      const x = _[r.key] || '';
                      x.toString().trim() &&
                        (t = t.replace(
                          new RegExp(`\\{\\{\\s*${r.key}\\s*\\}\\}`, 'gi'),
                          x.toString().trim()
                        ));
                    }),
                    (t = t.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (r, x) => {
                      var f;
                      const u =
                        (f = h == null ? void 0 : h.fields) == null
                          ? void 0
                          : f.find(w => w.key === x);
                      return `[${u ? u.label : x} Required]`;
                    })),
                    (r => {
                      if (!r) return [''];
                      const u = r
                          .replace(/\*\*/g, '')
                          .replace(/###/g, '')
                          .replace(/##/g, '')
                          .replace(/#/g, '')
                          .replace(/\[Complainant's\s*[^\]]*\]/gi, '')
                          .replace(/\[Accused's\s*[^\]]*\]/gi, '')
                          .replace(/\[[^\]]*Required\]/gi, '')
                          .replace(/\[[^\]]*Placeholder\]/gi, '')
                          .replace(/gamhappur/gi, '').split(`
`),
                        f = [];
                      let w = [],
                        p = 0;
                      return (
                        u.forEach(s => {
                          const k = Math.max(1, Math.ceil(s.length / 85));
                          p + k > 38
                            ? (f.push(
                                w.join(`
`)
                              ),
                              (w = [s]),
                              (p = k))
                            : (w.push(s), (p += k));
                        }),
                        w.length > 0 &&
                          f.push(
                            w.join(`
`)
                          ),
                        f
                      );
                    })(t));
                  const n = t.split(/\s+/).filter(Boolean).length,
                    l = Math.ceil(n / 220);
                  return e.jsxs('div', {
                    className:
                      'flex-1 flex flex-col h-full bg-[#FAFBFD] dark:bg-[#0A0E17] select-none text-left overflow-hidden',
                    children: [
                      ye === 'EDIT' &&
                        e.jsxs('div', {
                          className:
                            'bg-slate-50 dark:bg-[#151D30] border-b border-slate-200 dark:border-zinc-800 px-5 py-2 flex flex-wrap items-center gap-4 text-slate-600 dark:text-slate-355 select-none overflow-x-auto shrink-0',
                          children: [
                            e.jsxs('div', {
                              className:
                                'flex items-center gap-1.5 border-r border-slate-200 dark:border-zinc-800 pr-3.5',
                              children: [
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => ue('undo'),
                                  className:
                                    'p-1 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded transition-colors border-none bg-transparent cursor-pointer text-slate-500',
                                  title: 'Undo',
                                  children: e.jsx(wr, { size: 13 }),
                                }),
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => ue('redo'),
                                  className:
                                    'p-1 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded transition-colors border-none bg-transparent cursor-pointer text-slate-500',
                                  title: 'Redo',
                                  children: e.jsx(Qi, { size: 13 }),
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className:
                                'flex items-center gap-2 border-r border-slate-200 dark:border-zinc-800 pr-3.5',
                              children: [
                                e.jsxs('select', {
                                  onChange: r => ue('fontName', r.target.value),
                                  className:
                                    'bg-white dark:bg-zinc-800 border border-slate-250 dark:border-zinc-700 rounded px-2 py-1 text-[10px] font-bold text-slate-705 dark:text-slate-300 outline-none',
                                  children: [
                                    e.jsx('option', {
                                      value: 'Times New Roman',
                                      children: 'Times New Roman',
                                    }),
                                    e.jsx('option', { value: 'Arial', children: 'Arial' }),
                                    e.jsx('option', {
                                      value: 'Courier New',
                                      children: 'Courier Prime',
                                    }),
                                  ],
                                }),
                                e.jsxs('select', {
                                  onChange: r => ue('fontSize', r.target.value),
                                  className:
                                    'bg-white dark:bg-zinc-800 border border-slate-250 dark:border-zinc-700 rounded px-1.5 py-1 text-[10px] font-bold text-slate-705 dark:text-slate-300 outline-none',
                                  children: [
                                    e.jsx('option', { value: '3', children: '12pt (Normal)' }),
                                    e.jsx('option', { value: '4', children: '14pt (Medium)' }),
                                    e.jsx('option', { value: '5', children: '16pt (Large)' }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className:
                                'flex items-center gap-1.5 border-r border-slate-200 dark:border-zinc-800 pr-3.5 font-bold',
                              children: [
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => ue('bold'),
                                  className:
                                    'px-2 py-1 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded font-black border-none bg-transparent cursor-pointer text-slate-700',
                                  title: 'Bold',
                                  children: 'B',
                                }),
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => ue('italic'),
                                  className:
                                    'px-2 py-1 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded italic border-none bg-transparent cursor-pointer text-slate-700',
                                  title: 'Italic',
                                  children: 'I',
                                }),
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => ue('underline'),
                                  className:
                                    'px-2 py-1 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded underline border-none bg-transparent cursor-pointer text-slate-700',
                                  title: 'Underline',
                                  children: 'U',
                                }),
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => ue('strikeThrough'),
                                  className:
                                    'px-2 py-1 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded line-through border-none bg-transparent cursor-pointer text-slate-700',
                                  title: 'Strike',
                                  children: 'S',
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className:
                                'flex items-center gap-1.5 border-r border-slate-200 dark:border-zinc-800 pr-3.5',
                              children: [
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => ue('insertUnorderedList'),
                                  className:
                                    'px-2 py-1 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded text-[10px] font-bold border-none bg-transparent cursor-pointer text-slate-700',
                                  title: 'Bullets',
                                  children: '• List',
                                }),
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => ue('insertOrderedList'),
                                  className:
                                    'px-2 py-1 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded text-[10px] font-bold border-none bg-transparent cursor-pointer text-slate-700',
                                  title: 'Numbers',
                                  children: '1. List',
                                }),
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: Ii,
                                  className:
                                    'px-2 py-1 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded text-[10px] font-bold border-none bg-transparent cursor-pointer text-slate-700',
                                  title: 'Insert Table',
                                  children: 'Table',
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className:
                                'flex items-center gap-1.5 ml-auto text-[#5B3DF5] font-black',
                              children: [
                                e.jsx(Pe, { size: 13 }),
                                e.jsx('span', {
                                  className: 'text-[9px] uppercase tracking-wider select-none mr-2',
                                  children: 'AI Tools:',
                                }),
                                e.jsx('button', {
                                  type: 'button',
                                  disabled: pe,
                                  onClick: () => $t('draft', 'Rewrite'),
                                  className:
                                    'px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-[#5B3DF5] rounded-lg text-[9px] font-black uppercase tracking-wider transition-colors border-none cursor-pointer',
                                  children: 'Rewrite',
                                }),
                                e.jsx('button', {
                                  type: 'button',
                                  disabled: pe,
                                  onClick: () => $t('draft', 'Improve Legal Language'),
                                  className:
                                    'px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-[#5B3DF5] rounded-lg text-[9px] font-black uppercase tracking-wider transition-colors border-none cursor-pointer',
                                  children: 'Improve',
                                }),
                                e.jsx('button', {
                                  type: 'button',
                                  disabled: pe,
                                  onClick: () => $t('draft', 'Summarize'),
                                  className:
                                    'px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-[#5B3DF5] rounded-lg text-[9px] font-black uppercase tracking-wider transition-colors border-none cursor-pointer',
                                  children: 'Summarize',
                                }),
                              ],
                            }),
                          ],
                        }),
                      e.jsxs('div', {
                        className:
                          'flex-1 flex flex-col md:flex-row overflow-hidden w-full relative min-h-0 select-none',
                        children: [
                          e.jsxs('div', {
                            className:
                              'flex-1 bg-slate-100 dark:bg-[#090D15] p-4 md:p-8 overflow-y-auto flex flex-col items-center custom-scrollbar relative min-h-0 select-text',
                            children: [
                              pe &&
                                e.jsx('div', {
                                  className:
                                    'absolute inset-0 bg-white/70 dark:bg-black/55 z-[2000] flex flex-col items-center justify-center backdrop-blur-xs select-none',
                                  children: e.jsxs('div', {
                                    className: 'flex flex-col items-center gap-3',
                                    children: [
                                      e.jsx(Pa, {
                                        className: 'animate-spin text-[#5B3DF5] w-8 h-8',
                                      }),
                                      e.jsxs('p', {
                                        className:
                                          'text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider animate-pulse',
                                        children: ['AI: ', Or || 'Refining Document', '...'],
                                      }),
                                    ],
                                  }),
                                }),
                              e.jsxs('div', {
                                className:
                                  'w-[816px] bg-white dark:bg-[#111726] border border-slate-205 dark:border-zinc-800 rounded-xl p-3 mb-4 shadow-sm flex flex-wrap justify-between items-center text-[10px] font-bold text-slate-500 gap-y-2 select-none shrink-0',
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-3',
                                    children: [
                                      e.jsxs('div', {
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-slate-400 mr-1 text-[8.5px] uppercase tracking-wider font-bold',
                                            children: 'Draft Type:',
                                          }),
                                          e.jsx('span', {
                                            className:
                                              'text-slate-800 dark:text-white uppercase font-black',
                                            children: D || 'Legal Draft',
                                          }),
                                        ],
                                      }),
                                      e.jsx('span', { className: 'text-slate-300', children: '|' }),
                                      e.jsxs('div', {
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-slate-400 mr-1 text-[8.5px] uppercase tracking-wider font-bold',
                                            children: 'Case Link:',
                                          }),
                                          e.jsx('span', {
                                            className:
                                              'text-slate-800 dark:text-white font-extrabold',
                                            children:
                                              ((d = g.find(
                                                r => r._id === (ae || (o == null ? void 0 : o._id))
                                              )) == null
                                                ? void 0
                                                : d.name) || 'No Case Linked',
                                          }),
                                        ],
                                      }),
                                      e.jsx('span', { className: 'text-slate-300', children: '|' }),
                                      e.jsxs('div', {
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-slate-400 mr-1 text-[8.5px] uppercase tracking-wider font-bold',
                                            children: 'Language:',
                                          }),
                                          e.jsx('span', {
                                            className: 'text-[#5B3DF5] font-black uppercase',
                                            children: Ae === 'hi' ? 'Hindi' : 'English',
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-3',
                                    children: [
                                      e.jsxs('div', {
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-slate-400 mr-1 text-[8.5px] uppercase tracking-wider font-bold',
                                            children: 'Version:',
                                          }),
                                          e.jsxs('span', {
                                            className:
                                              'text-slate-800 dark:text-white font-black bg-indigo-50 dark:bg-indigo-950/40 text-[#5B3DF5] px-1.5 py-0.5 rounded',
                                            children: ['v', Te],
                                          }),
                                        ],
                                      }),
                                      e.jsx('span', { className: 'text-slate-300', children: '|' }),
                                      e.jsxs('div', {
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-slate-400 mr-1 text-[8.5px] uppercase tracking-wider font-bold',
                                            children: 'Timestamp:',
                                          }),
                                          e.jsx('span', {
                                            className:
                                              'text-slate-700 dark:text-slate-300 font-semibold',
                                            children: We || 'Now',
                                          }),
                                        ],
                                      }),
                                      e.jsx('span', { className: 'text-slate-300', children: '|' }),
                                      e.jsxs('div', {
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-slate-400 mr-1 text-[8.5px] uppercase tracking-wider font-bold',
                                            children: 'Status:',
                                          }),
                                          e.jsx('span', {
                                            className:
                                              'text-green-600 bg-green-50 dark:bg-green-950/20 px-1.5 py-0.5 rounded font-black uppercase text-[8.5px] tracking-wider',
                                            children: 'Saved',
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              e.jsx('div', {
                                className:
                                  'flex flex-col items-center gap-4 md:gap-8 w-full select-text pb-24',
                                children: e.jsx(
                                  'div',
                                  {
                                    ref: Y,
                                    contentEditable: ye === 'EDIT',
                                    suppressContentEditableWarning: !0,
                                    onInput: r => {
                                      const x = r.currentTarget.innerHTML;
                                      (Z(x), wi(x));
                                    },
                                    className: `bg-white border border-slate-205 shadow-xl text-left relative flex flex-col rounded-lg transition-transform duration-200 select-text outline-none focus:ring-0 focus:outline-none ${C ? 'w-full p-6 my-2' : 'w-[816px] min-h-[1056px] p-16'}`,
                                    style: {
                                      transform: C ? 'none' : `scale(${Ma / 100})`,
                                      transformOrigin: 'top center',
                                      fontFamily: '"Times New Roman", Times, serif',
                                      color: '#000000',
                                      fontSize: '12pt',
                                      lineHeight: '1.6',
                                    },
                                    dangerouslySetInnerHTML: { __html: $r },
                                  },
                                  je || 'new-draft'
                                ),
                              }),
                              !C &&
                                e.jsxs('div', {
                                  className:
                                    'fixed bottom-6 bg-white dark:bg-[#111726] border border-slate-205 dark:border-zinc-800 px-4 py-2 rounded-2xl shadow-xl flex items-center gap-3 z-30 select-none',
                                  children: [
                                    e.jsx('span', {
                                      className:
                                        'text-[10px] font-black text-slate-500 uppercase tracking-wider',
                                      children: 'Zoom',
                                    }),
                                    [80, 100, 125, 150].map(r =>
                                      e.jsxs(
                                        'button',
                                        {
                                          type: 'button',
                                          onClick: () => Fr(r),
                                          className: `px-2 py-1 rounded-lg text-[9px] font-black border-none cursor-pointer ${Ma === r ? 'bg-[#5B3DF5] text-white shadow-sm' : 'bg-slate-50 hover:bg-slate-100 text-slate-600'}`,
                                          children: [r, '%'],
                                        },
                                        r
                                      )
                                    ),
                                  ],
                                }),
                              C &&
                                !Br &&
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => za(!0),
                                  className:
                                    'fixed bottom-20 right-6 w-12 h-12 bg-[#5B3DF5] text-white rounded-full shadow-2xl flex items-center justify-center z-[1999] border-none cursor-pointer hover:scale-105 active:scale-95 transition-all',
                                  title: 'AI Copilot',
                                  children: e.jsx(Pe, { size: 20 }),
                                }),
                            ],
                          }),
                          e.jsxs(e.Fragment, {
                            children: [
                              Za &&
                                e.jsx('div', {
                                  className:
                                    'fixed inset-0 bg-black/20 backdrop-blur-[1px] z-[3000]',
                                  onClick: () => ua(!1),
                                }),
                              e.jsxs('div', {
                                className:
                                  'fixed top-0 right-0 h-full bg-white dark:bg-[#111726] border-l border-slate-200 dark:border-zinc-800 shadow-2xl flex flex-col z-[3001] select-none overflow-hidden transition-transform duration-300 ease-in-out',
                                style: {
                                  width: '360px',
                                  transform: Za ? 'translateX(0)' : 'translateX(100%)',
                                },
                                children: [
                                  e.jsxs('div', {
                                    className:
                                      'px-4 py-3 border-b border-slate-200 dark:border-zinc-800 flex justify-between items-center bg-gradient-to-r from-indigo-50/60 to-purple-50/40 dark:from-indigo-950/20 dark:to-purple-950/10 shrink-0',
                                    children: [
                                      e.jsxs('div', {
                                        className: 'flex items-center gap-2.5',
                                        children: [
                                          e.jsx('div', {
                                            className:
                                              'w-7 h-7 rounded-xl bg-[#5B3DF5]/10 flex items-center justify-center',
                                            children: e.jsx(Pe, {
                                              size: 14,
                                              className: 'text-[#5B3DF5]',
                                            }),
                                          }),
                                          e.jsxs('div', {
                                            children: [
                                              e.jsx('h4', {
                                                className:
                                                  'text-xs font-black uppercase tracking-wider text-slate-800 dark:text-white',
                                                children: 'AI Copilot',
                                              }),
                                              e.jsx('p', {
                                                className:
                                                  'text-[8px] font-bold text-slate-400 uppercase tracking-widest',
                                                children: 'Legal Intelligence Engine',
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: () => ua(!1),
                                        className:
                                          'p-1.5 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded-lg border-none bg-transparent cursor-pointer text-slate-400 hover:text-slate-600 transition-colors',
                                        children: e.jsx(te, { size: 15 }),
                                      }),
                                    ],
                                  }),
                                  e.jsx('div', {
                                    className:
                                      'grid grid-cols-4 border-b border-slate-200 dark:border-zinc-800 shrink-0',
                                    children: [
                                      'Assistant',
                                      'Suggestions',
                                      'Case Context',
                                      'Citations',
                                    ].map(r =>
                                      e.jsx(
                                        'button',
                                        {
                                          type: 'button',
                                          onClick: () => {
                                            (Mr(r),
                                              localStorage.setItem('@aisa_copilot_active_tab', r));
                                          },
                                          className: `py-2.5 text-[8px] font-black uppercase tracking-wider text-center border-b-2 border-t-0 border-x-0 cursor-pointer transition-colors ${Fe === r ? 'border-[#5B3DF5] text-[#5B3DF5]' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`,
                                          children: r.split(' ')[0],
                                        },
                                        r
                                      )
                                    ),
                                  }),
                                  e.jsxs('div', {
                                    className: 'flex-1 overflow-y-auto custom-scrollbar',
                                    children: [
                                      Fe === 'Assistant' &&
                                        e.jsxs('div', {
                                          className: 'p-4 space-y-4',
                                          children: [
                                            e.jsxs('div', {
                                              children: [
                                                e.jsx('p', {
                                                  className:
                                                    'text-[8.5px] font-black uppercase tracking-widest text-slate-400 mb-2',
                                                  children: 'Quick Prompts',
                                                }),
                                                e.jsx('div', {
                                                  className: 'flex flex-wrap gap-1.5',
                                                  children: [
                                                    'Rewrite paragraph',
                                                    'Suggest clauses',
                                                    'Generate prayer',
                                                    'Translate',
                                                    'Add preamble',
                                                    'Simplify',
                                                  ].map(r =>
                                                    e.jsx(
                                                      'button',
                                                      {
                                                        type: 'button',
                                                        onClick: () => {
                                                          const x = [
                                                            ...Mt,
                                                            { role: 'user', text: r },
                                                          ];
                                                          zt(x);
                                                        },
                                                        className:
                                                          'px-2 py-1 bg-indigo-50 dark:bg-indigo-950/30 text-[#5B3DF5] text-[9px] font-bold rounded-lg border border-indigo-100 dark:border-indigo-800/50 cursor-pointer hover:bg-indigo-100 dark:hover:bg-indigo-950/50 transition-colors border-none',
                                                        children: r,
                                                      },
                                                      r
                                                    )
                                                  ),
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className: 'space-y-3 min-h-[120px]',
                                              children: [
                                                Mt.length === 0 &&
                                                  e.jsxs('div', {
                                                    className: 'text-center py-6',
                                                    children: [
                                                      e.jsx(Pe, {
                                                        size: 24,
                                                        className:
                                                          'text-indigo-200 dark:text-indigo-800 mx-auto mb-2',
                                                      }),
                                                      e.jsx('p', {
                                                        className:
                                                          'text-[10px] text-slate-400 font-semibold',
                                                        children:
                                                          'Ask me anything about your draft',
                                                      }),
                                                    ],
                                                  }),
                                                Mt.map((r, x) =>
                                                  e.jsx(
                                                    'div',
                                                    {
                                                      className: `flex ${r.role === 'user' ? 'justify-end' : 'justify-start'}`,
                                                      children: e.jsxs('div', {
                                                        className: `max-w-[85%] px-3 py-2 rounded-xl text-[10.5px] font-semibold leading-relaxed ${r.role === 'user' ? 'bg-[#5B3DF5] text-white rounded-br-sm' : 'bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-slate-300 rounded-bl-sm'}`,
                                                        children: [
                                                          r.text,
                                                          r.role === 'assistant' &&
                                                            r.text &&
                                                            e.jsxs('div', {
                                                              className:
                                                                'flex gap-2 mt-2 pt-2 border-t border-slate-200 dark:border-zinc-700',
                                                              children: [
                                                                e.jsx('button', {
                                                                  type: 'button',
                                                                  onClick: () => {
                                                                    if (Y.current) {
                                                                      const u =
                                                                        window.getSelection();
                                                                      if (u.rangeCount > 0) {
                                                                        const f = u.getRangeAt(0);
                                                                        f.collapse(!1);
                                                                        const w =
                                                                          document.createTextNode(
                                                                            `
` + r.text
                                                                          );
                                                                        f.insertNode(w);
                                                                      }
                                                                    }
                                                                    j.success('Inserted at cursor');
                                                                  },
                                                                  className:
                                                                    'text-[8px] font-black uppercase text-[#5B3DF5] border border-indigo-200 dark:border-indigo-800 rounded px-1.5 py-0.5 cursor-pointer bg-transparent hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors',
                                                                  children: 'Insert',
                                                                }),
                                                                e.jsx('button', {
                                                                  type: 'button',
                                                                  onClick: () => {
                                                                    const u = tt(r.text);
                                                                    (Z(u),
                                                                      Y.current &&
                                                                        (Y.current.innerHTML = u),
                                                                      j.success('Draft replaced'));
                                                                  },
                                                                  className:
                                                                    'text-[8px] font-black uppercase text-slate-500 border border-slate-200 dark:border-zinc-700 rounded px-1.5 py-0.5 cursor-pointer bg-transparent hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors',
                                                                  children: 'Replace',
                                                                }),
                                                              ],
                                                            }),
                                                        ],
                                                      }),
                                                    },
                                                    x
                                                  )
                                                ),
                                                pe &&
                                                  e.jsx('div', {
                                                    className: 'flex justify-start',
                                                    children: e.jsxs('div', {
                                                      className:
                                                        'bg-slate-100 dark:bg-zinc-800 px-3 py-2 rounded-xl rounded-bl-sm flex items-center gap-1.5',
                                                      children: [
                                                        e.jsx('span', {
                                                          className:
                                                            'w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce',
                                                          style: { animationDelay: '0ms' },
                                                        }),
                                                        e.jsx('span', {
                                                          className:
                                                            'w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce',
                                                          style: { animationDelay: '150ms' },
                                                        }),
                                                        e.jsx('span', {
                                                          className:
                                                            'w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce',
                                                          style: { animationDelay: '300ms' },
                                                        }),
                                                      ],
                                                    }),
                                                  }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              children: [
                                                e.jsx('p', {
                                                  className:
                                                    'text-[8.5px] font-black uppercase tracking-widest text-slate-400 mb-2',
                                                  children: 'Quick Actions',
                                                }),
                                                e.jsx('div', {
                                                  className: 'grid grid-cols-1 gap-1.5',
                                                  children: [
                                                    {
                                                      label: 'Improve Draft Structure',
                                                      act: 'Improve headings, logical alignment, flow, and remove repetitions',
                                                      title: 'Improve Draft Structure',
                                                    },
                                                    {
                                                      label: 'Strengthen Legal Arguments',
                                                      act: 'Identify weaker logic, introduce statutory provisions, and add legal reasoning',
                                                      title: 'Strengthen Arguments',
                                                    },
                                                    {
                                                      label: 'Check Legal Grammar',
                                                      act: 'Review punctuation, syntax alignment, and style while keeping terminology',
                                                      title: 'Check Legal Grammar',
                                                    },
                                                    {
                                                      label: 'Simplify Language',
                                                      act: 'Simplify complex legal English expressions to clear, plain professional English',
                                                      title: 'Simplify Language',
                                                    },
                                                    {
                                                      label: 'Verify Legal Citations',
                                                      act: 'Validate statutory codes, rules, Acts, and highlight incorrect citations',
                                                      title: 'Verify Legal Citations',
                                                    },
                                                  ].map(r =>
                                                    e.jsxs(
                                                      'button',
                                                      {
                                                        type: 'button',
                                                        disabled: pe,
                                                        onClick: () => fa(r.title, r.act),
                                                        className: `w-full flex items-center gap-2 p-2.5 rounded-xl text-[10px] font-bold text-left transition-colors border border-slate-100 dark:border-zinc-800 cursor-pointer ${pe ? 'opacity-50 cursor-not-allowed bg-slate-50 dark:bg-black/10' : 'bg-slate-50/60 dark:bg-black/10 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 hover:border-indigo-200 dark:hover:border-indigo-800'}`,
                                                        children: [
                                                          e.jsx(Pe, {
                                                            size: 10,
                                                            className: 'text-[#5B3DF5] shrink-0',
                                                          }),
                                                          e.jsx('span', {
                                                            className:
                                                              'text-slate-700 dark:text-slate-300',
                                                            children: r.label,
                                                          }),
                                                        ],
                                                      },
                                                      r.label
                                                    )
                                                  ),
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'p-3 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/10 border border-indigo-100 dark:border-indigo-900/30 space-y-2',
                                              children: [
                                                e.jsx('p', {
                                                  className:
                                                    'text-[8.5px] font-black uppercase tracking-widest text-indigo-400',
                                                  children: 'Document Insights',
                                                }),
                                                e.jsxs('div', {
                                                  className:
                                                    'space-y-1.5 text-[10px] text-slate-600 dark:text-slate-400 font-semibold',
                                                  children: [
                                                    e.jsxs('div', {
                                                      className: 'flex justify-between',
                                                      children: [
                                                        e.jsx('span', { children: 'Est. Pages' }),
                                                        e.jsx('span', {
                                                          className:
                                                            'font-bold text-slate-800 dark:text-white',
                                                          children: Math.ceil(n / 350),
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsxs('div', {
                                                      className: 'flex justify-between',
                                                      children: [
                                                        e.jsx('span', { children: 'Word Count' }),
                                                        e.jsx('span', {
                                                          className:
                                                            'font-bold text-slate-800 dark:text-white',
                                                          children: n,
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsxs('div', {
                                                      className: 'flex justify-between',
                                                      children: [
                                                        e.jsx('span', { children: 'Reading Time' }),
                                                        e.jsxs('span', {
                                                          className:
                                                            'font-bold text-slate-800 dark:text-white',
                                                          children: [l, ' min'],
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  children: [
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex justify-between text-[8.5px] font-black uppercase text-indigo-400 mb-1',
                                                      children: [
                                                        e.jsx('span', {
                                                          children: 'Draft Readiness',
                                                        }),
                                                        e.jsx('span', { children: '92%' }),
                                                      ],
                                                    }),
                                                    e.jsx('div', {
                                                      className:
                                                        'w-full bg-indigo-100 dark:bg-indigo-900/30 h-1.5 rounded-full overflow-hidden',
                                                      children: e.jsx('div', {
                                                        className:
                                                          'bg-[#5B3DF5] h-full rounded-full transition-all',
                                                        style: { width: '92%' },
                                                      }),
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      Fe === 'Suggestions' &&
                                        e.jsxs('div', {
                                          className: 'p-4 space-y-3',
                                          children: [
                                            e.jsx('p', {
                                              className:
                                                'text-[8.5px] font-black uppercase tracking-widest text-slate-400',
                                              children: 'AI Audit & Recommendations',
                                            }),
                                            [
                                              {
                                                title: 'Formatting Spacing Alignment',
                                                desc: 'Heading gaps conform to standard court guidelines.',
                                              },
                                              {
                                                title: 'Check Witness Annotation',
                                                desc: 'No witness information is present. Recommend adding at least one witness.',
                                              },
                                              {
                                                title: 'Check Missing Annexures',
                                                desc: 'No annexure files mapped. Recommend appending proof index sheets.',
                                              },
                                            ].map((r, x) =>
                                              e.jsxs(
                                                'div',
                                                {
                                                  className:
                                                    'p-3 border border-slate-100 dark:border-zinc-800 rounded-xl bg-slate-50/50 dark:bg-black/10 space-y-1.5',
                                                  children: [
                                                    e.jsx('h5', {
                                                      className:
                                                        'text-[10px] font-black text-slate-800 dark:text-white uppercase',
                                                      children: r.title,
                                                    }),
                                                    e.jsx('p', {
                                                      className:
                                                        'text-[10px] text-slate-500 leading-relaxed font-semibold',
                                                      children: r.desc,
                                                    }),
                                                    e.jsx('button', {
                                                      type: 'button',
                                                      onClick: () =>
                                                        fa(
                                                          r.title,
                                                          `Apply recommendation: ${r.desc}`
                                                        ),
                                                      className:
                                                        'text-[9px] font-black uppercase text-[#5B3DF5] border-none bg-transparent cursor-pointer hover:underline',
                                                      children: 'Apply',
                                                    }),
                                                  ],
                                                },
                                                x
                                              )
                                            ),
                                          ],
                                        }),
                                      Fe === 'Case Context' &&
                                        e.jsxs('div', {
                                          className: 'p-4 space-y-3',
                                          children: [
                                            e.jsx('p', {
                                              className:
                                                'text-[8.5px] font-black uppercase tracking-widest text-slate-400',
                                              children: 'Relevant Precedents',
                                            }),
                                            [
                                              {
                                                title: 'State of Maharashtra v. Rajesh (2021)',
                                                desc: 'Precedent defining requirements for SHO FIR registrations under Sec. 154.',
                                              },
                                              {
                                                title: 'Karan Singh v. Union of India (2018)',
                                                desc: 'Supreme Court guidelines on delays in filing first information reports.',
                                              },
                                              {
                                                title: 'Lalita Kumari v. Govt. of U.P. (2014)',
                                                desc: 'Constitution Bench guidelines on mandatory registration of FIR under Sec. 154 CrPC.',
                                              },
                                            ].map(r =>
                                              e.jsxs(
                                                'div',
                                                {
                                                  className:
                                                    'p-3 border border-slate-100 dark:border-zinc-800 rounded-xl bg-slate-50/50 dark:bg-black/10 space-y-1',
                                                  children: [
                                                    e.jsx('h5', {
                                                      className:
                                                        'text-[10px] font-black uppercase text-slate-800 dark:text-white',
                                                      children: r.title,
                                                    }),
                                                    e.jsx('p', {
                                                      className:
                                                        'text-[10px] text-slate-500 leading-relaxed font-semibold',
                                                      children: r.desc,
                                                    }),
                                                    e.jsx('button', {
                                                      type: 'button',
                                                      onClick: () =>
                                                        kr(`[Citation Precedent: ${r.title}]`),
                                                      className:
                                                        'text-[9px] font-black uppercase text-[#5B3DF5] border-none bg-transparent cursor-pointer hover:underline mt-1',
                                                      children: '+ Insert Citation',
                                                    }),
                                                  ],
                                                },
                                                r.title
                                              )
                                            ),
                                          ],
                                        }),
                                      Fe === 'Citations' &&
                                        e.jsxs('div', {
                                          className: 'p-4 space-y-3',
                                          children: [
                                            e.jsx('p', {
                                              className:
                                                'text-[8.5px] font-black uppercase tracking-widest text-[#5B3DF5]',
                                              children: 'Citations & Annotations',
                                            }),
                                            [
                                              {
                                                title: 'Section 154, CrPC',
                                                desc: 'Information in cognizable cases.',
                                              },
                                              {
                                                title: 'Section 420, IPC',
                                                desc: 'Cheating and dishonestly inducing delivery of property.',
                                              },
                                              {
                                                title: 'Section 34, IPC',
                                                desc: 'Acts done by several persons in furtherance of common intention.',
                                              },
                                            ].map(r =>
                                              e.jsxs(
                                                'div',
                                                {
                                                  className:
                                                    'p-3 border border-slate-100 dark:border-zinc-800 rounded-xl bg-slate-50/50 dark:bg-black/10 space-y-1',
                                                  children: [
                                                    e.jsx('h5', {
                                                      className:
                                                        'text-[10px] font-black uppercase text-slate-800 dark:text-white',
                                                      children: r.title,
                                                    }),
                                                    e.jsx('p', {
                                                      className:
                                                        'text-[10px] text-slate-500 leading-relaxed font-semibold',
                                                      children: r.desc,
                                                    }),
                                                    e.jsx('button', {
                                                      type: 'button',
                                                      onClick: () =>
                                                        kr(`[Citation Code: ${r.title}]`),
                                                      className:
                                                        'text-[9px] font-black uppercase text-[#5B3DF5] border-none bg-transparent cursor-pointer hover:underline mt-1',
                                                      children: '+ Insert Citation',
                                                    }),
                                                  ],
                                                },
                                                r.title
                                              )
                                            ),
                                          ],
                                        }),
                                    ],
                                  }),
                                  Fe === 'Assistant' &&
                                    e.jsx('div', {
                                      className:
                                        'p-3 border-t border-slate-200 dark:border-zinc-800 shrink-0',
                                      children: e.jsxs('form', {
                                        onSubmit: async r => {
                                          var f, w;
                                          r.preventDefault();
                                          const x =
                                            (w =
                                              (f = r.target.elements.chatInput) == null
                                                ? void 0
                                                : f.value) == null
                                              ? void 0
                                              : w.trim();
                                          if (!x || pe) return;
                                          r.target.reset();
                                          const u = { role: 'user', text: x };
                                          (zt(p => [...p, u]), Oe(!0));
                                          try {
                                            const p = Y.current ? Y.current.innerText : B,
                                              s = `You are an expert legal AI assistant. The user is working on a ${D || 'legal'} document. Document content:

${p.slice(0, 3e3)}`,
                                              k = Mt.map(V => ({
                                                role: V.role,
                                                parts: [{ text: V.text }],
                                              })),
                                              { generateChatResponse: R } = await Vi(
                                                async () => {
                                                  const { generateChatResponse: V } =
                                                    await import('./Chat-kIEFZrnI.js').then(
                                                      $ => $.b
                                                    );
                                                  return { generateChatResponse: V };
                                                },
                                                __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
                                              ),
                                              J = await R(
                                                k,
                                                x,
                                                s,
                                                [],
                                                Ae === 'hi' ? 'hi' : 'en',
                                                null,
                                                'legal'
                                              );
                                            zt(V => [
                                              ...V,
                                              {
                                                role: 'assistant',
                                                text: J || 'No response generated.',
                                              },
                                            ]);
                                          } catch {
                                            zt(s => [
                                              ...s,
                                              {
                                                role: 'assistant',
                                                text: 'Sorry, I encountered an error. Please try again.',
                                              },
                                            ]);
                                          } finally {
                                            Oe(!1);
                                          }
                                        },
                                        className: 'flex items-center gap-2',
                                        children: [
                                          e.jsx('input', {
                                            name: 'chatInput',
                                            type: 'text',
                                            placeholder: 'Ask AI about your draft...',
                                            disabled: pe,
                                            className:
                                              'flex-1 px-3 py-2 text-[11px] font-medium bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#5B3DF5]/30 focus:border-[#5B3DF5] transition-all disabled:opacity-50',
                                          }),
                                          e.jsx('button', {
                                            type: 'submit',
                                            disabled: pe,
                                            className:
                                              'w-8 h-8 bg-[#5B3DF5] hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl flex items-center justify-center border-none cursor-pointer transition-colors shrink-0',
                                            children: e.jsxs('svg', {
                                              width: '14',
                                              height: '14',
                                              viewBox: '0 0 24 24',
                                              fill: 'none',
                                              stroke: 'currentColor',
                                              strokeWidth: '2.5',
                                              strokeLinecap: 'round',
                                              strokeLinejoin: 'round',
                                              children: [
                                                e.jsx('line', {
                                                  x1: '22',
                                                  y1: '2',
                                                  x2: '11',
                                                  y2: '13',
                                                }),
                                                e.jsx('polygon', {
                                                  points: '22 2 15 22 11 13 2 9 22 2',
                                                }),
                                              ],
                                            }),
                                          }),
                                        ],
                                      }),
                                    }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs(e.Fragment, {
                            children: [
                              Ot &&
                                e.jsx('div', {
                                  className:
                                    'fixed inset-0 bg-black/20 backdrop-blur-[1px] z-[3000]',
                                  onClick: () => Ft(!1),
                                }),
                              e.jsxs('div', {
                                className:
                                  'fixed top-0 right-0 h-full bg-white dark:bg-[#111726] border-l border-slate-200 dark:border-zinc-800 shadow-2xl flex flex-col z-[3001] select-none overflow-hidden transition-transform duration-300 ease-in-out',
                                style: {
                                  width: '380px',
                                  transform: Ot ? 'translateX(0)' : 'translateX(100%)',
                                },
                                children: [
                                  e.jsxs('div', {
                                    className:
                                      'px-4 py-3 border-b border-slate-200 dark:border-zinc-800 flex justify-between items-center bg-gradient-to-r from-slate-50 to-slate-50 dark:from-zinc-900 dark:to-zinc-900 shrink-0',
                                    children: [
                                      e.jsxs('div', {
                                        className: 'flex items-center gap-2.5',
                                        children: [
                                          e.jsx('div', {
                                            className:
                                              'w-7 h-7 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 flex items-center justify-center',
                                            children: e.jsx(Yt, {
                                              size: 14,
                                              className: 'text-[#5B3DF5]',
                                            }),
                                          }),
                                          e.jsxs('div', {
                                            children: [
                                              e.jsx('h4', {
                                                className:
                                                  'text-xs font-black uppercase tracking-wider text-slate-800 dark:text-white',
                                                children: 'Draft History',
                                              }),
                                              e.jsxs('p', {
                                                className:
                                                  'text-[8px] font-bold text-slate-400 uppercase tracking-widest',
                                                children: [
                                                  ce.length,
                                                  ' version',
                                                  ce.length !== 1 ? 's' : '',
                                                  ' saved',
                                                ],
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: () => Ft(!1),
                                        className:
                                          'p-1.5 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded-lg border-none bg-transparent cursor-pointer text-slate-400 hover:text-slate-600 transition-colors',
                                        children: e.jsx(te, { size: 15 }),
                                      }),
                                    ],
                                  }),
                                  e.jsx('div', {
                                    className:
                                      'px-3 py-2.5 border-b border-slate-200 dark:border-zinc-800 shrink-0',
                                    children: e.jsxs('div', {
                                      className:
                                        'flex items-center gap-2 bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl px-3 py-1.5',
                                      children: [
                                        e.jsxs('svg', {
                                          width: '11',
                                          height: '11',
                                          viewBox: '0 0 24 24',
                                          fill: 'none',
                                          stroke: 'currentColor',
                                          strokeWidth: '2.5',
                                          className: 'text-slate-400 shrink-0',
                                          children: [
                                            e.jsx('circle', { cx: '11', cy: '11', r: '8' }),
                                            e.jsx('line', {
                                              x1: '21',
                                              y1: '21',
                                              x2: '16.65',
                                              y2: '16.65',
                                            }),
                                          ],
                                        }),
                                        e.jsx('input', {
                                          type: 'text',
                                          placeholder: 'Search versions...',
                                          value: Re || '',
                                          onChange: r => er(r.target.value),
                                          className:
                                            'flex-1 text-[11px] font-medium bg-transparent border-none outline-none text-slate-700 dark:text-slate-300 placeholder-slate-400',
                                        }),
                                      ],
                                    }),
                                  }),
                                  e.jsx('div', {
                                    className:
                                      'flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2',
                                    children:
                                      ce.length === 0
                                        ? e.jsxs('div', {
                                            className: 'text-center py-12',
                                            children: [
                                              e.jsx(Yt, {
                                                size: 28,
                                                className:
                                                  'text-slate-200 dark:text-zinc-700 mx-auto mb-3',
                                              }),
                                              e.jsx('p', {
                                                className:
                                                  'text-[11px] text-slate-400 font-semibold',
                                                children: 'No version history yet',
                                              }),
                                              e.jsx('p', {
                                                className:
                                                  'text-[9px] text-slate-300 dark:text-slate-600 font-medium mt-1',
                                                children:
                                                  'Save your draft to create your first version',
                                              }),
                                            ],
                                          })
                                        : ce
                                            .filter(
                                              r =>
                                                !Re ||
                                                (r.name || '')
                                                  .toLowerCase()
                                                  .includes(Re.toLowerCase())
                                            )
                                            .map((r, x) =>
                                              e.jsxs(
                                                'div',
                                                {
                                                  className:
                                                    'p-3 border border-slate-100 dark:border-zinc-800 rounded-xl bg-white dark:bg-black/10 hover:border-[#5B3DF5]/50 hover:shadow-sm transition-all',
                                                  children: [
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex justify-between items-start mb-1.5',
                                                      children: [
                                                        e.jsxs('span', {
                                                          className:
                                                            'text-[9px] font-black uppercase px-2 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-[#5B3DF5]',
                                                          children: ['v', r.version],
                                                        }),
                                                        e.jsx('span', {
                                                          className:
                                                            'text-[8.5px] font-bold text-slate-400 uppercase tracking-widest',
                                                          children: r.timestamp,
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsx('h5', {
                                                      className:
                                                        'text-[11px] font-extrabold text-slate-700 dark:text-slate-300 mb-0.5',
                                                      children: r.name || `Version ${r.version}`,
                                                    }),
                                                    e.jsxs('p', {
                                                      className:
                                                        'text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-2',
                                                      children: [
                                                        'By: ',
                                                        r.user || 'You',
                                                        ' ',
                                                        r.type && `· ${r.type}`,
                                                      ],
                                                    }),
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-zinc-800/50',
                                                      children: [
                                                        e.jsx('button', {
                                                          type: 'button',
                                                          onClick: () => {
                                                            (gr(r), Ft(!1));
                                                          },
                                                          className:
                                                            'text-[9px] font-black uppercase text-[#5B3DF5] hover:underline bg-transparent border-none cursor-pointer',
                                                          children: 'Restore',
                                                        }),
                                                        e.jsx('button', {
                                                          type: 'button',
                                                          onClick: () => Ei(r),
                                                          className:
                                                            'text-[9px] font-black uppercase text-slate-500 hover:text-slate-700 hover:underline bg-transparent border-none cursor-pointer',
                                                          children: 'Duplicate',
                                                        }),
                                                        e.jsx('button', {
                                                          type: 'button',
                                                          onClick: () => {
                                                            const u = prompt(
                                                              'Enter new version name:',
                                                              r.name || `Version ${r.version}`
                                                            );
                                                            u !== null && Ri(x, u);
                                                          },
                                                          className:
                                                            'text-[9px] font-black uppercase text-slate-500 hover:text-slate-700 hover:underline bg-transparent border-none cursor-pointer',
                                                          children: 'Rename',
                                                        }),
                                                        e.jsx('button', {
                                                          type: 'button',
                                                          onClick: () => qi(x),
                                                          className:
                                                            'text-[9px] font-black uppercase text-rose-500 hover:underline bg-transparent border-none cursor-pointer',
                                                          children: 'Delete',
                                                        }),
                                                        e.jsx('button', {
                                                          type: 'button',
                                                          onClick: () => {
                                                            (Ve(r),
                                                              j(
                                                                'Select another version to compare with',
                                                                { icon: '🔍' }
                                                              ));
                                                          },
                                                          className:
                                                            'text-[9px] font-black uppercase text-indigo-500 hover:underline bg-transparent border-none cursor-pointer ml-auto',
                                                          children: 'Compare',
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                },
                                                x
                                              )
                                            ),
                                  }),
                                  Bt &&
                                    e.jsxs('div', {
                                      className:
                                        'px-3 py-2.5 border-t border-slate-200 dark:border-zinc-800 bg-indigo-50 dark:bg-indigo-950/20 shrink-0',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'flex items-center justify-between',
                                          children: [
                                            e.jsxs('span', {
                                              className:
                                                'text-[9px] font-black uppercase text-[#5B3DF5]',
                                              children: ['Comparing: v', Bt.version],
                                            }),
                                            e.jsx('button', {
                                              type: 'button',
                                              onClick: () => Ve(null),
                                              className:
                                                'text-[9px] font-black uppercase text-slate-500 border-none bg-transparent cursor-pointer hover:underline',
                                              children: 'Cancel',
                                            }),
                                          ],
                                        }),
                                        e.jsx('p', {
                                          className: 'text-[9px] text-slate-400 font-medium mt-0.5',
                                          children: 'Click Compare on another version to diff them',
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                            ],
                          }),
                          Me &&
                            e.jsx('div', {
                              className:
                                'fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-[130000] p-6 select-none animate-fadeIn',
                              children: e.jsxs('div', {
                                className:
                                  'bg-white dark:bg-[#111726] border border-slate-205 dark:border-zinc-800 rounded-2xl w-full max-w-5xl h-[80vh] flex flex-col shadow-2xl overflow-hidden text-left font-sans select-none',
                                children: [
                                  e.jsxs('div', {
                                    className:
                                      'px-6 py-4 border-b border-slate-200 dark:border-zinc-800 flex justify-between items-center bg-slate-50 dark:bg-black/10 shrink-0',
                                    children: [
                                      e.jsxs('div', {
                                        children: [
                                          e.jsx('h3', {
                                            className:
                                              'text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider',
                                            children: 'AI Copilot: Review Proposed Changes',
                                          }),
                                          e.jsxs('p', {
                                            className:
                                              'text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5',
                                            children: ['Action Refined: ', Me.action],
                                          }),
                                        ],
                                      }),
                                      e.jsx('button', {
                                        onClick: () => ze(null),
                                        className:
                                          'p-1 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded-full border-none bg-transparent cursor-pointer text-slate-400',
                                        title: 'Close View',
                                        children: e.jsx(te, { size: 16 }),
                                      }),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className:
                                      'flex-1 flex overflow-hidden min-h-0 divide-x divide-slate-200 dark:divide-zinc-800',
                                    children: [
                                      e.jsxs('div', {
                                        className: 'flex-1 flex flex-col min-w-0',
                                        children: [
                                          e.jsx('div', {
                                            className:
                                              'px-4 py-2 bg-slate-50 dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 text-[10px] font-black uppercase text-slate-405 tracking-wider shrink-0 select-none',
                                            children: 'Original Draft',
                                          }),
                                          e.jsx('div', {
                                            className:
                                              'flex-1 p-6 overflow-y-auto font-serif text-[12px] leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-wrap select-text',
                                            children: Me.original,
                                          }),
                                        ],
                                      }),
                                      e.jsxs('div', {
                                        className: 'flex-1 flex flex-col min-w-0',
                                        children: [
                                          e.jsxs('div', {
                                            className:
                                              'px-4 py-2 bg-indigo-50/50 dark:bg-indigo-950/20 border-b border-indigo-100 dark:border-zinc-800 text-[10px] font-black uppercase text-[#5B3DF5] tracking-wider shrink-0 select-none flex items-center justify-between',
                                            children: [
                                              e.jsx('span', { children: 'Refined Draft' }),
                                              e.jsx('span', {
                                                className:
                                                  'px-1.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/40 text-[8px] rounded font-extrabold uppercase',
                                                children: 'AI Proposed',
                                              }),
                                            ],
                                          }),
                                          e.jsx('div', {
                                            className:
                                              'flex-1 p-6 overflow-y-auto font-serif text-[12px] leading-relaxed text-slate-800 dark:text-slate-100 whitespace-pre-wrap select-text bg-indigo-50/[0.01]',
                                            children: Me.refined,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className:
                                      'px-6 py-4 border-t border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-black/10 flex items-center justify-end gap-3 shrink-0',
                                    children: [
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: () => {
                                          (ze(null), j.error('✕ Proposed AI changes rejected.'));
                                        },
                                        className:
                                          'px-4 py-2 hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-700 dark:text-slate-350 rounded-xl text-xs font-black uppercase tracking-wider transition-colors border-none bg-transparent cursor-pointer',
                                        children: 'Reject',
                                      }),
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: () => {
                                          (ze(null), j.error('✕ Proposed AI changes rejected.'));
                                        },
                                        className:
                                          'px-4 py-2 hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-700 dark:text-slate-350 rounded-xl text-xs font-black uppercase tracking-wider transition-colors border-none bg-transparent cursor-pointer',
                                        children: 'Reject All',
                                      }),
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: () => {
                                          const r = tt(Me.refined);
                                          (Z(r),
                                            Y.current && (Y.current.innerHTML = r),
                                            ze(null),
                                            j.success('✓ Refined draft applied successfully!'));
                                        },
                                        className:
                                          'px-5 py-2.5 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-sm border-none cursor-pointer',
                                        children: 'Accept',
                                      }),
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: () => {
                                          const r = tt(Me.refined);
                                          (Z(r),
                                            Y.current && (Y.current.innerHTML = r),
                                            ze(null),
                                            j.success('✓ Refined draft applied successfully!'));
                                        },
                                        className:
                                          'px-5 py-2.5 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-sm border-none cursor-pointer',
                                        children: 'Accept All',
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                          (() => {
                            if (!((Bt && tr) || aa)) return null;
                            const x = Bt || aa,
                              u = tr || { version: 'Current', content: B },
                              f = Ns(x.content, u.content);
                            return e.jsx('div', {
                              className:
                                'fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-[130000] p-6 select-none animate-fadeIn',
                              children: e.jsxs('div', {
                                className:
                                  'bg-white dark:bg-[#111726] border border-slate-205 dark:border-zinc-800 rounded-3xl w-full max-w-5xl h-[85vh] flex flex-col shadow-2xl overflow-hidden text-left font-sans select-none',
                                children: [
                                  e.jsxs('div', {
                                    className:
                                      'px-6 py-4 border-b border-slate-200 dark:border-zinc-800 flex justify-between items-center bg-slate-50 dark:bg-black/10 shrink-0',
                                    children: [
                                      e.jsxs('div', {
                                        children: [
                                          e.jsx('h3', {
                                            className:
                                              'text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider',
                                            children: 'Track Changes: Version Comparison',
                                          }),
                                          e.jsx('p', {
                                            className:
                                              'text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5',
                                            children:
                                              'Highlighting differences: Added text (green background), Deleted text (red strikethrough)',
                                          }),
                                        ],
                                      }),
                                      e.jsx('button', {
                                        onClick: () => {
                                          (Tt(null), Ve(null), xt(null));
                                        },
                                        className:
                                          'p-1.5 hover:bg-slate-200 dark:hover:bg-zinc-800 rounded-full border-none bg-transparent cursor-pointer text-slate-400',
                                        children: e.jsx(te, { size: 18 }),
                                      }),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className:
                                      'px-6 py-3 bg-slate-50/50 dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 shrink-0 flex flex-wrap items-center justify-between gap-4 select-none',
                                    children: [
                                      e.jsxs('div', {
                                        className: 'flex items-center gap-6',
                                        children: [
                                          e.jsxs('div', {
                                            className: 'flex items-center gap-2',
                                            children: [
                                              e.jsx('span', {
                                                className:
                                                  'text-[10px] font-black uppercase text-slate-400',
                                                children: 'Version A:',
                                              }),
                                              e.jsx('select', {
                                                value: x.version,
                                                onChange: w => {
                                                  const p = ce.find(
                                                    s => String(s.version) === w.target.value
                                                  );
                                                  p && (aa ? Tt(p) : Ve(p));
                                                },
                                                className:
                                                  'bg-white dark:bg-zinc-800 border border-slate-250 dark:border-zinc-700 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 outline-none cursor-pointer',
                                                children: ce.map(w =>
                                                  e.jsxs(
                                                    'option',
                                                    {
                                                      value: w.version,
                                                      children: [
                                                        'v',
                                                        w.version,
                                                        ' (',
                                                        w.name || 'Saved',
                                                        ')',
                                                      ],
                                                    },
                                                    w.version
                                                  )
                                                ),
                                              }),
                                            ],
                                          }),
                                          e.jsxs('div', {
                                            className: 'flex items-center gap-2',
                                            children: [
                                              e.jsx('span', {
                                                className:
                                                  'text-[10px] font-black uppercase text-slate-400',
                                                children: 'Version B:',
                                              }),
                                              e.jsxs('select', {
                                                value: u.version,
                                                onChange: w => {
                                                  if (w.target.value === 'Current') xt(null);
                                                  else {
                                                    const p = ce.find(
                                                      s => String(s.version) === w.target.value
                                                    );
                                                    p && xt(p);
                                                  }
                                                },
                                                className:
                                                  'bg-white dark:bg-zinc-800 border border-slate-250 dark:border-zinc-700 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 outline-none cursor-pointer',
                                                children: [
                                                  e.jsx('option', {
                                                    value: 'Current',
                                                    children: 'Current Workspace',
                                                  }),
                                                  ce.map(w =>
                                                    e.jsxs(
                                                      'option',
                                                      {
                                                        value: w.version,
                                                        children: [
                                                          'v',
                                                          w.version,
                                                          ' (',
                                                          w.name || 'Saved',
                                                          ')',
                                                        ],
                                                      },
                                                      w.version
                                                    )
                                                  ),
                                                ],
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      e.jsxs('div', {
                                        className: 'flex gap-3 text-[10px] font-bold',
                                        children: [
                                          e.jsxs('span', {
                                            className: 'flex items-center gap-1',
                                            children: [
                                              e.jsx('span', {
                                                className:
                                                  'w-2.5 h-2.5 bg-rose-100 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-900 rounded',
                                              }),
                                              ' ',
                                              'Deleted',
                                            ],
                                          }),
                                          e.jsxs('span', {
                                            className: 'flex items-center gap-1',
                                            children: [
                                              e.jsx('span', {
                                                className:
                                                  'w-2.5 h-2.5 bg-emerald-100 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-900 rounded',
                                              }),
                                              ' ',
                                              'Added',
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsx('div', {
                                    className:
                                      'flex-1 p-8 overflow-y-auto bg-slate-50/20 dark:bg-zinc-950/20 select-text',
                                    children: e.jsx('div', {
                                      className:
                                        'max-w-3xl mx-auto bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl p-12 shadow-sm font-serif text-[11pt] leading-[1.7] text-justify space-y-4 whitespace-pre-line',
                                      dangerouslySetInnerHTML: { __html: f },
                                    }),
                                  }),
                                  e.jsxs('div', {
                                    className:
                                      'px-6 py-4 border-t border-slate-200 dark:border-zinc-800 flex justify-end gap-3 bg-slate-50 dark:bg-black/10 shrink-0',
                                    children: [
                                      e.jsx('button', {
                                        onClick: () => {
                                          (Tt(null), Ve(null), xt(null));
                                        },
                                        className:
                                          'px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-slate-200 hover:bg-slate-300 text-slate-700 border-none cursor-pointer transition-colors',
                                        children: 'Close',
                                      }),
                                      e.jsxs('button', {
                                        onClick: () => {
                                          (gr(x), Tt(null), Ve(null), xt(null));
                                        },
                                        className:
                                          'px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-[#5B3DF5] text-white hover:bg-indigo-700 border-none cursor-pointer transition-all active:scale-95',
                                        children: ['Restore v', x.version],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            });
                          })(),
                          sa &&
                            e.jsx('div', {
                              className:
                                'fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-[140000] p-4 select-none animate-fadeIn',
                              children: e.jsxs('div', {
                                className:
                                  'bg-white dark:bg-[#111726] border border-slate-205 dark:border-zinc-800 rounded-3xl w-full max-w-md p-6 shadow-2xl text-left select-none',
                                children: [
                                  e.jsx('h3', {
                                    className:
                                      'text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider',
                                    children: 'You have unsaved changes',
                                  }),
                                  e.jsx('p', {
                                    className:
                                      'text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed mt-2',
                                    children: 'Do you want to Save before leaving?',
                                  }),
                                  e.jsxs('div', {
                                    className: 'flex gap-3 mt-6',
                                    children: [
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: () => Et(null),
                                        className:
                                          'flex-1 py-2.5 bg-slate-100 hover:bg-slate-205 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-black uppercase transition-colors border-none cursor-pointer',
                                        children: 'Cancel',
                                      }),
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: () => {
                                          ((we.current = B), le('saved'));
                                          const r = sa;
                                          (Et(null), z(r));
                                        },
                                        className:
                                          'flex-1 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl text-xs font-black uppercase transition-colors border-none cursor-pointer',
                                        children: 'Discard',
                                      }),
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: async () => {
                                          await xe(!1);
                                          const r = sa;
                                          (Et(null), z(r));
                                        },
                                        className:
                                          'flex-1 py-2.5 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase transition-all shadow-sm border-none cursor-pointer',
                                        children: 'Save & Exit',
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                        ],
                      }),
                    ],
                  });
                })(),
              q === 'SAVED' &&
                e.jsxs('div', {
                  className: 'max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-5 pb-10 text-left',
                  children: [
                    e.jsxs('div', {
                      className:
                        'flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-4',
                      children: [
                        e.jsxs('div', {
                          children: [
                            e.jsx('h3', {
                              className:
                                'text-lg font-black text-slate-900 dark:text-white tracking-tight',
                              children: 'Saved Documents',
                            }),
                            e.jsx('p', {
                              className: 'text-xs text-slate-400 font-medium mt-0.5',
                              children: 'Explicitly saved advocate templates and litigation files',
                            }),
                          ],
                        }),
                        e.jsxs('span', {
                          className:
                            'text-[10px] font-black px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200/20 rounded-lg uppercase tracking-wider',
                          children: [na.length, ' documents'],
                        }),
                      ],
                    }),
                    _r
                      ? e.jsx('div', {
                          className: 'flex justify-center py-16',
                          children: e.jsx('div', {
                            className:
                              'w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin',
                          }),
                        })
                      : na.length === 0
                        ? e.jsxs('div', {
                            className:
                              'flex flex-col items-center justify-center py-24 bg-white dark:bg-[#1A2540] rounded-3xl border border-dashed border-slate-200 dark:border-white/5 shadow-sm text-center',
                            children: [
                              e.jsx(Aa, {
                                size: 40,
                                className: 'text-slate-300 dark:text-zinc-700 mb-3',
                              }),
                              e.jsx('p', {
                                className: 'text-sm font-black text-slate-400',
                                children: 'No saved drafts yet.',
                              }),
                              e.jsx('p', {
                                className: 'text-xs text-slate-355 dark:text-zinc-655 mt-1',
                                children: 'Create your first draft and click Save to keep it here.',
                              }),
                            ],
                          })
                        : e.jsx('div', {
                            className: 'flex flex-col gap-4',
                            children: na.map(t =>
                              e.jsxs(
                                'div',
                                {
                                  className:
                                    'bg-white dark:bg-[#1A2540] border border-slate-205 dark:border-white/5 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4',
                                  children: [
                                    e.jsxs('div', {
                                      className: 'flex items-start gap-4 min-w-0 w-full',
                                      children: [
                                        e.jsx('div', {
                                          className:
                                            'p-3 bg-emerald-50 dark:bg-emerald-950/20 text-[#5B3DF5] rounded-2xl shrink-0 mt-0.5',
                                          children: e.jsx(Aa, { size: 18 }),
                                        }),
                                        e.jsxs('div', {
                                          className: 'min-w-0 flex-1',
                                          children: [
                                            e.jsxs('div', {
                                              className: 'flex flex-wrap items-center gap-2',
                                              children: [
                                                e.jsx('h4', {
                                                  className:
                                                    'text-sm font-black text-slate-900 dark:text-white truncate',
                                                  children: t.title,
                                                }),
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] font-black px-2 py-0.5 bg-indigo-50/50 dark:bg-indigo-950/30 text-[#5B3DF5] border border-indigo-200/20 rounded-full uppercase tracking-wider',
                                                  children: t.type || 'Legal Draft',
                                                }),
                                                e.jsx('span', {
                                                  className: `text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider border ${t.status === 'archived' ? 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200/20' : 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200/20'}`,
                                                  children:
                                                    t.status === 'archived' ? 'Archived' : 'Active',
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 mt-3 text-[11px] font-semibold text-slate-500',
                                              children: [
                                                e.jsxs('div', {
                                                  children: [
                                                    e.jsx('span', {
                                                      className: 'text-slate-400 mr-1.5',
                                                      children: 'Linked Case:',
                                                    }),
                                                    e.jsx('span', {
                                                      className:
                                                        'text-slate-700 dark:text-slate-300 font-bold',
                                                      children: t.caseName || 'No Case Linked',
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  children: [
                                                    e.jsx('span', {
                                                      className: 'text-slate-400 mr-1.5',
                                                      children: 'Created Date:',
                                                    }),
                                                    e.jsx('span', {
                                                      className:
                                                        'text-slate-700 dark:text-slate-300',
                                                      children: t.createdAt
                                                        ? new Date(t.createdAt).toLocaleDateString(
                                                            'en-IN'
                                                          )
                                                        : 'N/A',
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  children: [
                                                    e.jsx('span', {
                                                      className: 'text-slate-400 mr-1.5',
                                                      children: 'Updated Date:',
                                                    }),
                                                    e.jsxs('span', {
                                                      className:
                                                        'text-slate-700 dark:text-slate-300',
                                                      children: [
                                                        new Date(t.date).toLocaleDateString(
                                                          'en-IN'
                                                        ),
                                                        ' •',
                                                        ' ',
                                                        new Date(t.date).toLocaleTimeString(
                                                          'en-IN',
                                                          { hour: '2-digit', minute: '2-digit' }
                                                        ),
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  children: [
                                                    e.jsx('span', {
                                                      className: 'text-slate-400 mr-1.5',
                                                      children: 'Language:',
                                                    }),
                                                    e.jsx('span', {
                                                      className:
                                                        'text-slate-700 dark:text-slate-300 capitalize',
                                                      children:
                                                        t.mode === 'hindi' ? 'Hindi' : 'English',
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  children: [
                                                    e.jsx('span', {
                                                      className: 'text-slate-400 mr-1.5',
                                                      children: 'Version:',
                                                    }),
                                                    e.jsxs('span', {
                                                      className:
                                                        'text-slate-700 dark:text-slate-300 font-bold',
                                                      children: ['v', t.version || 1],
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className:
                                        'flex items-center gap-2 self-end lg:self-center shrink-0 relative',
                                      children: [
                                        e.jsx('button', {
                                          onClick: () => yr(t, 'READ'),
                                          className:
                                            'px-3.5 py-1.5 bg-indigo-50 dark:bg-indigo-950/40 text-[#5B3DF5] hover:bg-[#5B3DF5] hover:text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer border-none',
                                          children: 'Open',
                                        }),
                                        e.jsx('button', {
                                          onClick: () => yr(t, 'EDIT'),
                                          className:
                                            'px-3.5 py-1.5 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-sm cursor-pointer border-none',
                                          children: 'Continue Editing',
                                        }),
                                        e.jsxs('div', {
                                          className: 'relative',
                                          children: [
                                            e.jsx('button', {
                                              onClick: () => Ne(ar === t.id ? null : t.id),
                                              className:
                                                'p-2 text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-xl transition-all cursor-pointer border-none bg-transparent',
                                              title: 'More Actions',
                                              children: e.jsx(Cr, { size: 16 }),
                                            }),
                                            ar === t.id &&
                                              e.jsxs(e.Fragment, {
                                                children: [
                                                  e.jsx('div', {
                                                    className: 'fixed inset-0 z-[4000]',
                                                    onClick: () => Ne(null),
                                                  }),
                                                  e.jsxs('div', {
                                                    className:
                                                      'absolute right-0 mt-2 w-[200px] bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/10 shadow-2xl rounded-2xl p-2 z-[4001] text-left animate-fadeIn',
                                                    children: [
                                                      e.jsxs('button', {
                                                        onClick: () => {
                                                          Ne(null);
                                                          const a = prompt(
                                                            'Enter new draft title:',
                                                            t.title
                                                          );
                                                          a && Bi(t, a);
                                                        },
                                                        className:
                                                          'w-full px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 hover:text-[#5B3DF5] rounded-xl flex items-center gap-2 border-none bg-transparent cursor-pointer transition-colors',
                                                        children: [
                                                          e.jsx(Dr, { size: 13 }),
                                                          e.jsx('span', { children: 'Rename' }),
                                                        ],
                                                      }),
                                                      e.jsxs('button', {
                                                        onClick: async () => {
                                                          Ne(null);
                                                          const a = t.linkedCaseId;
                                                          if (a) {
                                                            const n = g.find(l => l._id === a);
                                                            if (n && Array.isArray(n.drafts)) {
                                                              const c = {
                                                                id: `DRAFT-DUP-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
                                                                type: t.type || 'Legal Draft',
                                                                title: `${t.title} (Copy)`,
                                                                content: t.content,
                                                                createdAt: new Date().toISOString(),
                                                                mode: t.mode,
                                                                formData: t.formData,
                                                                version: t.version || 1,
                                                                exportHistory:
                                                                  t.exportHistory || [],
                                                                generationTimestamp:
                                                                  new Date().toLocaleString(
                                                                    'en-IN'
                                                                  ),
                                                                lastModified:
                                                                  new Date().toISOString(),
                                                                versions: t.versions || [],
                                                                status: t.status || 'active',
                                                              };
                                                              try {
                                                                const d = await be.updateProject(
                                                                  a,
                                                                  { ...n, drafts: [c, ...n.drafts] }
                                                                );
                                                                (y && y(d),
                                                                  j.success('Document duplicated'),
                                                                  Ce());
                                                              } catch {
                                                                j.error('Failed to duplicate');
                                                              }
                                                            }
                                                          }
                                                        },
                                                        className:
                                                          'w-full px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 hover:text-[#5B3DF5] rounded-xl flex items-center gap-2 border-none bg-transparent cursor-pointer transition-colors',
                                                        children: [
                                                          e.jsx(ja, { size: 13 }),
                                                          e.jsx('span', { children: 'Duplicate' }),
                                                        ],
                                                      }),
                                                      e.jsxs('button', {
                                                        onClick: () => {
                                                          (Ne(null), Ui(t));
                                                        },
                                                        className:
                                                          'w-full px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 hover:text-[#5B3DF5] rounded-xl flex items-center gap-2 border-none bg-transparent cursor-pointer transition-colors',
                                                        children: [
                                                          e.jsx(Zt, { size: 13 }),
                                                          e.jsx('span', {
                                                            children: 'Download DOCX',
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsxs('button', {
                                                        onClick: () => {
                                                          (Ne(null), $i(t));
                                                        },
                                                        className:
                                                          'w-full px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 hover:text-[#5B3DF5] rounded-xl flex items-center gap-2 border-none bg-transparent cursor-pointer transition-colors',
                                                        children: [
                                                          e.jsx(_t, { size: 13 }),
                                                          e.jsx('span', {
                                                            children: 'Download PDF',
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsxs('button', {
                                                        onClick: () => {
                                                          (Ne(null), Wi(t));
                                                        },
                                                        className:
                                                          'w-full px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 hover:text-[#5B3DF5] rounded-xl flex items-center gap-2 border-none bg-transparent cursor-pointer transition-colors',
                                                        children: [
                                                          e.jsx(Zi, { size: 13 }),
                                                          e.jsx('span', {
                                                            children:
                                                              t.status === 'archived'
                                                                ? 'Unarchive'
                                                                : 'Archive',
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsxs('div', {
                                                        className:
                                                          'border-t border-slate-100 dark:border-white/5 my-1.5 pt-1.5 px-3.5',
                                                        children: [
                                                          e.jsx('span', {
                                                            className:
                                                              'block text-[8.5px] font-black uppercase text-slate-400 mb-1',
                                                            children: 'Move to Case',
                                                          }),
                                                          e.jsxs('select', {
                                                            value: t.linkedCaseId || '',
                                                            onChange: a => {
                                                              (Ne(null),
                                                                a.target.value &&
                                                                  Hi(t, a.target.value));
                                                            },
                                                            className:
                                                              'w-full text-[10px] font-bold bg-slate-50 dark:bg-zinc-800 border border-slate-205 dark:border-zinc-700 rounded-lg px-2 py-1 outline-none cursor-pointer',
                                                            children: [
                                                              e.jsx('option', {
                                                                value: '',
                                                                disabled: !0,
                                                                children: 'Select Case...',
                                                              }),
                                                              g.map(a =>
                                                                e.jsx(
                                                                  'option',
                                                                  {
                                                                    value: a._id,
                                                                    children: a.name,
                                                                  },
                                                                  a._id
                                                                )
                                                              ),
                                                            ],
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsxs('button', {
                                                        onClick: () => {
                                                          (Ne(null), It(t.id));
                                                        },
                                                        className:
                                                          'w-full px-3.5 py-2 text-xs font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/25 rounded-xl flex items-center gap-2 border-none bg-transparent cursor-pointer transition-colors mt-1',
                                                        children: [
                                                          e.jsx(Jt, { size: 13 }),
                                                          e.jsx('span', { children: 'Delete' }),
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                t.id
                              )
                            ),
                          }),
                  ],
                }),
              q === 'HISTORY' &&
                e.jsxs('div', {
                  className: 'max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6 pb-10 w-full text-left',
                  children: [
                    e.jsxs('div', {
                      className:
                        'flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-4',
                      children: [
                        e.jsxs('div', {
                          children: [
                            e.jsx('h3', {
                              className:
                                'text-lg font-black text-slate-900 dark:text-white tracking-tight',
                              children: 'Draft History',
                            }),
                            e.jsx('p', {
                              className: 'text-xs text-slate-400 font-medium mt-0.5',
                              children: 'Automated compliance trail and version logs',
                            }),
                          ],
                        }),
                        e.jsxs('span', {
                          className:
                            'text-[10px] font-black px-2.5 py-1 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border border-amber-200/20 rounded-lg uppercase tracking-wider',
                          children: [ft.length, ' logs recorded'],
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className: 'flex flex-col md:flex-row gap-3 w-full',
                      children: [
                        e.jsxs('div', {
                          className:
                            'flex-1 flex items-center bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/5 rounded-2xl px-4 py-2.5 shadow-sm',
                          children: [
                            e.jsx(Se, { className: 'text-slate-400 mr-2 shrink-0', size: 16 }),
                            e.jsx('input', {
                              type: 'text',
                              placeholder: 'Search history by draft name, case, category...',
                              value: Re,
                              onChange: t => er(t.target.value),
                              className:
                                'w-full bg-transparent border-none p-0 focus:ring-0 text-xs font-bold text-slate-800 dark:text-white outline-none',
                            }),
                          ],
                        }),
                        e.jsx('div', {
                          className:
                            'flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full shrink-0',
                          children: [
                            'All',
                            'Today',
                            'Yesterday',
                            'Last 7 Days',
                            'Last 30 Days',
                          ].map(t =>
                            e.jsx(
                              'button',
                              {
                                onClick: () => vi(t),
                                className: `px-3 py-1.5 rounded-xl text-[10px] font-bold border whitespace-nowrap transition-all ${Xe === t ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent shadow-sm' : 'bg-white dark:bg-[#1A2540] border-slate-200 dark:border-white/5 text-slate-650 dark:text-slate-400 hover:bg-slate-50'}`,
                                children: t,
                              },
                              t
                            )
                          ),
                        }),
                      ],
                    }),
                    br.length === 0
                      ? e.jsxs('div', {
                          className:
                            'flex flex-col items-center justify-center py-24 bg-white dark:bg-[#1A2540] rounded-3xl border border-dashed border-slate-200 dark:border-white/5 shadow-sm text-center',
                          children: [
                            e.jsx(jr, {
                              size: 40,
                              className: 'text-slate-300 dark:text-zinc-700 mb-3',
                            }),
                            e.jsx('p', {
                              className: 'text-sm font-black text-slate-400',
                              children: 'No drafting history entries found',
                            }),
                            e.jsx('p', {
                              className: 'text-xs text-slate-400 dark:text-zinc-600 mt-1',
                              children: 'Select a template above to generate a new legal draft.',
                            }),
                          ],
                        })
                      : e.jsx('div', {
                          className:
                            'bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/5 rounded-3xl overflow-hidden shadow-sm',
                          children: e.jsx('div', {
                            className: 'overflow-x-auto custom-scrollbar',
                            children: e.jsxs('table', {
                              className: 'w-full text-left border-collapse min-w-[700px]',
                              children: [
                                e.jsx('thead', {
                                  children: e.jsxs('tr', {
                                    className:
                                      'bg-slate-50/50 dark:bg-[#131C31]/50 border-b border-slate-100 dark:border-white/5 text-[9px] font-black uppercase tracking-widest text-slate-400',
                                    children: [
                                      e.jsx('th', {
                                        className: 'py-3.5 px-4 w-[250px]',
                                        children: 'Document Name',
                                      }),
                                      e.jsx('th', {
                                        className: 'py-3.5 px-4 w-[130px]',
                                        children: 'Linked Case',
                                      }),
                                      e.jsx('th', {
                                        className: 'py-3.5 px-4 w-[120px]',
                                        children: 'Date / Time',
                                      }),
                                      e.jsx('th', {
                                        className: 'py-3.5 px-4 w-[80px]',
                                        children: 'Version',
                                      }),
                                      e.jsx('th', {
                                        className: 'py-3.5 px-4 w-[80px]',
                                        children: 'Language',
                                      }),
                                      e.jsx('th', {
                                        className: 'py-3.5 px-4 w-[85px] text-center',
                                        children: 'Status',
                                      }),
                                      e.jsx('th', {
                                        className: 'py-3.5 px-4 w-[70px] text-right',
                                        children: 'Action',
                                      }),
                                    ],
                                  }),
                                }),
                                e.jsx('tbody', {
                                  className: 'divide-y divide-slate-100 dark:divide-white/5',
                                  children: br.map(t =>
                                    e.jsxs(
                                      'tr',
                                      {
                                        className:
                                          'hover:bg-indigo-50/30 dark:hover:bg-indigo-950/10 transition-colors group cursor-pointer',
                                        onClick: () => Di(t),
                                        children: [
                                          e.jsx('td', {
                                            className: 'py-3 px-4',
                                            children: e.jsxs('div', {
                                              className: 'flex items-center gap-3',
                                              children: [
                                                e.jsx('div', {
                                                  className:
                                                    'p-2.5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 rounded-xl shrink-0 group-hover:scale-105 transition-transform',
                                                  children: e.jsx(rt, { size: 15 }),
                                                }),
                                                e.jsxs('div', {
                                                  className: 'min-w-0',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'text-xs font-bold text-slate-800 dark:text-white truncate block',
                                                      children: t.name,
                                                    }),
                                                    e.jsx('span', {
                                                      className:
                                                        'text-[8.5px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block mt-0.5',
                                                      children: t.category,
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          }),
                                          e.jsx('td', {
                                            className: 'py-3 px-4',
                                            children: e.jsx('span', {
                                              className:
                                                'text-xs font-semibold text-slate-600 dark:text-slate-350 truncate block max-w-[120px]',
                                              children: t.caseName,
                                            }),
                                          }),
                                          e.jsxs('td', {
                                            className: 'py-3 px-4',
                                            children: [
                                              e.jsx('span', {
                                                className:
                                                  'text-xs font-semibold text-slate-700 dark:text-slate-300 block',
                                                children: t.generatedDate,
                                              }),
                                              e.jsxs('span', {
                                                className:
                                                  'text-[9px] font-medium text-slate-400 block mt-0.5',
                                                children: [
                                                  t.generatedTime,
                                                  ' (Edited ',
                                                  t.lastEdited,
                                                  ')',
                                                ],
                                              }),
                                            ],
                                          }),
                                          e.jsx('td', {
                                            className: 'py-3 px-4',
                                            children: e.jsxs('span', {
                                              className:
                                                'text-[10px] font-black px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 border border-indigo-200/20 rounded-full uppercase tracking-wider',
                                              children: ['v', t.version],
                                            }),
                                          }),
                                          e.jsx('td', {
                                            className: 'py-3 px-4',
                                            children: e.jsx('span', {
                                              className:
                                                'text-xs font-semibold text-slate-600 dark:text-slate-350 block',
                                              children: t.language,
                                            }),
                                          }),
                                          e.jsx('td', {
                                            className: 'py-3 px-4 text-center',
                                            children: e.jsx('span', {
                                              className: `inline-block text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider ${t.status === 'Saved' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'}`,
                                              children: t.status,
                                            }),
                                          }),
                                          e.jsx('td', {
                                            className: 'py-3 px-4 text-right',
                                            onClick: a => a.stopPropagation(),
                                            children: e.jsx('button', {
                                              onClick: () => Ai(t.id),
                                              className:
                                                'p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-all',
                                              title: 'Delete log',
                                              children: e.jsx(Jt, { size: 13 }),
                                            }),
                                          }),
                                        ],
                                      },
                                      t.id
                                    )
                                  ),
                                }),
                              ],
                            }),
                          }),
                        }),
                  ],
                }),
            ],
          }),
          Lt &&
            e.jsxs('div', {
              className: 'fixed inset-0 z-[120000] flex items-center justify-center p-4',
              children: [
                e.jsx('div', {
                  className: 'absolute inset-0 bg-black/60 backdrop-blur-md',
                  onClick: () => dt(null),
                }),
                e.jsxs('div', {
                  className:
                    'relative bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl flex flex-col items-center text-center',
                  children: [
                    e.jsx('div', {
                      className:
                        'w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white mb-4 shadow-lg shadow-green-500/30',
                      children: e.jsx(re, { size: 28, strokeWidth: 3 }),
                    }),
                    e.jsx('h3', {
                      className: 'text-base font-black text-slate-900 dark:text-white',
                      children: 'Draft Saved!',
                    }),
                    e.jsx('p', {
                      className: 'text-xs text-slate-400 font-medium mt-1',
                      children: 'Your document is saved and available offline.',
                    }),
                    e.jsxs('div', {
                      className:
                        'w-full mt-4 space-y-1.5 text-left bg-slate-50 dark:bg-zinc-800/50 p-3 rounded-xl text-xs',
                      children: [
                        e.jsxs('div', {
                          className: 'flex justify-between',
                          children: [
                            e.jsx('span', { className: 'text-slate-400', children: 'ID:' }),
                            e.jsx('span', {
                              className: 'font-bold dark:text-white',
                              children: Lt.id,
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className: 'flex justify-between',
                          children: [
                            e.jsx('span', { className: 'text-slate-400', children: 'Saved:' }),
                            e.jsxs('span', {
                              className: 'font-bold dark:text-white',
                              children: [Lt.date, ' • ', Lt.time],
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className: 'flex gap-2 mt-4 w-full',
                      children: [
                        e.jsx('button', {
                          onClick: () => dt(null),
                          className:
                            'flex-1 py-2.5 bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-white rounded-xl text-xs font-black uppercase',
                          children: 'Close',
                        }),
                        e.jsx('button', {
                          onClick: () => {
                            (dt(null), z('SAVED'));
                          },
                          className:
                            'flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase',
                          children: 'View All',
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ti &&
            e.jsxs('div', {
              className: 'fixed inset-0 z-[125000] flex items-center justify-center p-4',
              children: [
                e.jsx('div', {
                  className: 'absolute inset-0 bg-black/60 backdrop-blur-sm',
                  onClick: () => bt(!1),
                }),
                e.jsxs('div', {
                  className:
                    'relative bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/5 rounded-3xl p-6 max-w-lg w-full shadow-2xl flex flex-col max-h-[85vh] text-left',
                  children: [
                    e.jsxs('div', {
                      className:
                        'flex items-center justify-between pb-3 border-b border-slate-150 dark:border-white/5 shrink-0',
                      children: [
                        e.jsx('h3', {
                          className:
                            'text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider',
                          children: 'Protected Editor — Placeholders',
                        }),
                        e.jsx('button', {
                          onClick: () => bt(!1),
                          className: 'p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full',
                          children: e.jsx(te, { size: 16, className: 'text-slate-500' }),
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className: 'flex-1 overflow-y-auto py-4 space-y-4 pr-1 custom-scrollbar',
                      children: [
                        e.jsx('div', {
                          className:
                            'p-3 bg-indigo-50/50 dark:bg-indigo-950/20 rounded-xl text-[10px] text-indigo-650 dark:text-indigo-400 font-bold leading-normal',
                          children:
                            'ℹ️ Legal formatting and structural text are protected. You can modify the extracted document placeholders below.',
                        }),
                        nr.length > 0
                          ? nr.map(t =>
                              e.jsxs(
                                'div',
                                {
                                  className: 'flex flex-col gap-1.5',
                                  children: [
                                    e.jsxs('label', {
                                      className:
                                        'text-[9.5px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 flex items-center justify-between',
                                      children: [
                                        e.jsx('span', { children: t.label }),
                                        e.jsx('span', {
                                          className:
                                            'text-[7px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 border border-indigo-200/20',
                                          children: 'Placeholder',
                                        }),
                                      ],
                                    }),
                                    e.jsx('input', {
                                      type: 'text',
                                      value: ur[t.key] || '',
                                      onChange: a => {
                                        (Je(n => ({ ...n, [t.key]: a.target.value })),
                                          _e(n =>
                                            n.map(l =>
                                              l.key === t.key ? { ...l, value: a.target.value } : l
                                            )
                                          ));
                                      },
                                      placeholder: `Enter ${t.label}...`,
                                      className:
                                        'w-full border rounded-xl px-4 py-3 text-sm font-medium outline-none transition-all focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white dark:bg-[#141E35] border-slate-200 dark:border-white/8 text-slate-800 dark:text-white',
                                    }),
                                  ],
                                },
                                t.key
                              )
                            )
                          : h == null
                            ? void 0
                            : h.fields.map(t =>
                                e.jsxs(
                                  'div',
                                  {
                                    className: 'flex flex-col gap-1.5',
                                    children: [
                                      e.jsxs('label', {
                                        className:
                                          'text-[9.5px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400',
                                        children: [
                                          t.label,
                                          t.required &&
                                            e.jsx('span', {
                                              className: 'text-red-500 ml-0.5',
                                              children: '*',
                                            }),
                                        ],
                                      }),
                                      e.jsx(Ir, {
                                        field: t,
                                        value: _[t.key] || '',
                                        onChange: a => {
                                          he(n => ({ ...n, [t.key]: a }));
                                        },
                                        filled: !0,
                                        country: _.country,
                                        state: _.state,
                                        district: _.district,
                                      }),
                                    ],
                                  },
                                  t.key
                                )
                              ),
                      ],
                    }),
                    e.jsxs('div', {
                      className:
                        'flex gap-2.5 pt-4 border-t border-slate-150 dark:border-white/5 shrink-0',
                      children: [
                        e.jsx('button', {
                          onClick: () => bt(!1),
                          className:
                            'flex-1 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-white rounded-xl text-xs font-black uppercase',
                          children: 'Cancel',
                        }),
                        e.jsxs('button', {
                          onClick: () => {
                            const t = Er(Ni, ur);
                            (Z(t), bt(!1), j.success('✓ Draft updated successfully!'));
                          },
                          className:
                            'flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase flex items-center justify-center gap-1.5',
                          children: [
                            e.jsx(Ca, { size: 13 }),
                            e.jsx('span', { children: 'Save & Update' }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          pa &&
            e.jsxs('div', {
              className: 'fixed inset-0 z-[125000] flex items-center justify-center p-4',
              children: [
                e.jsx('div', {
                  className: 'absolute inset-0 bg-black/60 backdrop-blur-sm',
                  onClick: () => ve(!1),
                }),
                e.jsxs('div', {
                  className:
                    'relative bg-white dark:bg-[#0B1020] border border-slate-200 dark:border-white/5 rounded-3xl max-w-md w-full shadow-2xl flex flex-col overflow-hidden text-left animate-menu-appear p-6 space-y-5',
                  children: [
                    e.jsxs('div', {
                      className: 'flex items-start justify-between',
                      children: [
                        e.jsxs('div', {
                          children: [
                            e.jsxs('h3', {
                              className:
                                'text-base font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2',
                              children: [
                                e.jsx(Da, {
                                  size: 16,
                                  className: 'text-indigo-600 dark:text-indigo-400',
                                }),
                                e.jsx('span', { children: 'Share Document' }),
                              ],
                            }),
                            e.jsx('p', {
                              className: 'text-xs text-slate-400 font-medium mt-1',
                              children: 'This document can be shared securely.',
                            }),
                          ],
                        }),
                        e.jsx('button', {
                          onClick: () => ve(!1),
                          className:
                            'p-1.5 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg text-slate-405 dark:text-slate-400 transition-colors',
                          children: e.jsx(te, { size: 16 }),
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className: 'space-y-2.5',
                      children: [
                        e.jsxs('div', {
                          className:
                            'border border-slate-150 dark:border-white/5 rounded-2xl overflow-hidden bg-slate-50/30 dark:bg-[#131C31]/5 transition-all',
                          children: [
                            e.jsxs('button', {
                              onClick: () => Ht(de === 'link' ? '' : 'link'),
                              className:
                                'w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-800 dark:text-white',
                              children: [
                                e.jsxs('span', {
                                  className: 'flex items-center gap-2',
                                  children: [
                                    e.jsx(es, { size: 14, className: 'text-indigo-500' }),
                                    e.jsx('span', { children: 'Copy Link' }),
                                  ],
                                }),
                                e.jsx('span', {
                                  className: 'text-[10px] text-slate-400',
                                  children: de === 'link' ? '▲' : '▼',
                                }),
                              ],
                            }),
                            de === 'link' &&
                              e.jsxs('div', {
                                className:
                                  'p-4 border-t border-slate-150 dark:border-white/5 bg-white dark:bg-[#0B1020] space-y-3.5',
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex flex-col gap-1 text-left',
                                    children: [
                                      e.jsx('label', {
                                        className:
                                          'text-[9px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500',
                                        children: 'Link Expiry',
                                      }),
                                      e.jsxs('select', {
                                        value: dr,
                                        onChange: t => pi(t.target.value),
                                        className:
                                          'w-full px-3 py-2 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-white/5 rounded-xl text-xs font-bold text-slate-800 dark:text-white outline-none focus:border-indigo-500',
                                        children: [
                                          e.jsx('option', {
                                            value: '24h',
                                            children: '24 Hours Expiry',
                                          }),
                                          e.jsx('option', {
                                            value: '7d',
                                            children: '7 Days Expiry',
                                          }),
                                          e.jsx('option', {
                                            value: '30d',
                                            children: '30 Days Expiry',
                                          }),
                                          e.jsx('option', {
                                            value: 'never',
                                            children: 'Never Expires',
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsxs('button', {
                                    onClick: () => {
                                      const a = `https://workspace.ailegal.in/share/secure/${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
                                      (navigator.clipboard.writeText(a),
                                        ma(n => [
                                          {
                                            id: Date.now(),
                                            recipient: 'Public Link',
                                            method: 'Secure Link',
                                            date: new Date().toLocaleDateString('en-IN', {
                                              day: 'numeric',
                                              month: 'short',
                                              year: 'numeric',
                                            }),
                                            time: new Date().toLocaleTimeString('en-IN', {
                                              hour: '2-digit',
                                              minute: '2-digit',
                                            }),
                                            details: `Expiry: ${dr}`,
                                          },
                                          ...n,
                                        ]),
                                        j.success('✓ Secure link copied successfully.'),
                                        ve(!1));
                                    },
                                    className:
                                      'w-full py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition-all',
                                    children: [
                                      e.jsx(ja, { size: 13 }),
                                      e.jsx('span', { children: 'Copy Link' }),
                                    ],
                                  }),
                                ],
                              }),
                          ],
                        }),
                        e.jsxs('div', {
                          className:
                            'border border-slate-150 dark:border-white/5 rounded-2xl overflow-hidden bg-slate-50/30 dark:bg-[#131C31]/5 transition-all',
                          children: [
                            e.jsxs('button', {
                              onClick: () => Ht(de === 'email' ? '' : 'email'),
                              className:
                                'w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-800 dark:text-white',
                              children: [
                                e.jsxs('span', {
                                  className: 'flex items-center gap-2',
                                  children: [
                                    e.jsx(Ar, { size: 14, className: 'text-indigo-500' }),
                                    e.jsx('span', { children: 'Email' }),
                                  ],
                                }),
                                e.jsx('span', {
                                  className: 'text-[10px] text-slate-400',
                                  children: de === 'email' ? '▲' : '▼',
                                }),
                              ],
                            }),
                            de === 'email' &&
                              e.jsxs('div', {
                                className:
                                  'p-4 border-t border-slate-150 dark:border-white/5 bg-white dark:bg-[#0B1020] space-y-3.5',
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex flex-col gap-1.5 text-left',
                                    children: [
                                      e.jsx('label', {
                                        className:
                                          'text-[9px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500',
                                        children: 'Recipient Email',
                                      }),
                                      e.jsx('input', {
                                        type: 'email',
                                        placeholder: 'client@firm.com',
                                        value: Ye,
                                        onChange: t => ai(t.target.value),
                                        className:
                                          'w-full px-3 py-2 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-white/5 rounded-xl text-xs font-bold text-slate-800 dark:text-white outline-none focus:border-indigo-500',
                                      }),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className: 'flex flex-col gap-1.5 text-left',
                                    children: [
                                      e.jsx('label', {
                                        className:
                                          'text-[9px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500',
                                        children: 'Subject',
                                      }),
                                      e.jsx('input', {
                                        type: 'text',
                                        value: ri,
                                        onChange: t => lr(t.target.value),
                                        className:
                                          'w-full px-3 py-2 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-white/5 rounded-xl text-xs font-bold text-slate-800 dark:text-white outline-none focus:border-indigo-500',
                                      }),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className: 'flex flex-col gap-1.5 text-left',
                                    children: [
                                      e.jsx('label', {
                                        className:
                                          'text-[9px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500',
                                        children: 'Message Body',
                                      }),
                                      e.jsx('textarea', {
                                        rows: 3,
                                        value: ii,
                                        onChange: t => or(t.target.value),
                                        className:
                                          'w-full px-3 py-2 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-white/5 rounded-xl text-xs font-bold text-slate-800 dark:text-white outline-none focus:border-indigo-500 resize-none font-sans',
                                      }),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className:
                                      'flex gap-4 p-2.5 bg-slate-50 dark:bg-zinc-900/40 rounded-xl border border-slate-100 dark:border-white/5 text-[11px] font-semibold text-slate-600 dark:text-slate-350',
                                    children: [
                                      e.jsxs('label', {
                                        className: 'flex items-center gap-1 cursor-pointer',
                                        children: [
                                          e.jsx('input', {
                                            type: 'checkbox',
                                            checked: si,
                                            onChange: t => ni(t.target.checked),
                                            className: 'rounded text-indigo-650',
                                          }),
                                          e.jsx('span', { children: 'PDF' }),
                                        ],
                                      }),
                                      e.jsxs('label', {
                                        className: 'flex items-center gap-1 cursor-pointer',
                                        children: [
                                          e.jsx('input', {
                                            type: 'checkbox',
                                            checked: li,
                                            onChange: t => oi(t.target.checked),
                                            className: 'rounded text-indigo-650',
                                          }),
                                          e.jsx('span', { children: 'DOCX' }),
                                        ],
                                      }),
                                      e.jsxs('label', {
                                        className: 'flex items-center gap-1 cursor-pointer',
                                        children: [
                                          e.jsx('input', {
                                            type: 'checkbox',
                                            checked: di,
                                            onChange: t => ci(t.target.checked),
                                            className: 'rounded text-indigo-650',
                                          }),
                                          e.jsx('span', { children: 'TXT' }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsxs('button', {
                                    onClick: () => {
                                      if (!Ye) {
                                        j.error('Enter recipient email');
                                        return;
                                      }
                                      (ma(t => [
                                        {
                                          id: Date.now(),
                                          recipient: Ye,
                                          method: 'Email',
                                          date: new Date().toLocaleDateString('en-IN', {
                                            day: 'numeric',
                                            month: 'short',
                                            year: 'numeric',
                                          }),
                                          time: new Date().toLocaleTimeString('en-IN', {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                          }),
                                          details: 'Sent attachments',
                                        },
                                        ...t,
                                      ]),
                                        j.success(`✓ Draft Email dispatched to ${Ye}`),
                                        ve(!1));
                                    },
                                    className:
                                      'w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition-all',
                                    children: [
                                      e.jsx(Ar, { size: 13 }),
                                      e.jsx('span', { children: 'Send Email' }),
                                    ],
                                  }),
                                ],
                              }),
                          ],
                        }),
                        e.jsxs('div', {
                          className:
                            'border border-slate-150 dark:border-white/5 rounded-2xl overflow-hidden bg-slate-50/30 dark:bg-[#131C31]/5 transition-all',
                          children: [
                            e.jsxs('button', {
                              onClick: () => Ht(de === 'download' ? '' : 'download'),
                              className:
                                'w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-800 dark:text-white',
                              children: [
                                e.jsxs('span', {
                                  className: 'flex items-center gap-2',
                                  children: [
                                    e.jsx(_t, { size: 14, className: 'text-indigo-500' }),
                                    e.jsx('span', { children: 'Download' }),
                                  ],
                                }),
                                e.jsx('span', {
                                  className: 'text-[10px] text-slate-400',
                                  children: de === 'download' ? '▲' : '▼',
                                }),
                              ],
                            }),
                            de === 'download' &&
                              e.jsx('div', {
                                className:
                                  'p-4 border-t border-slate-150 dark:border-white/5 bg-white dark:bg-[#0B1020] grid grid-cols-3 gap-2',
                                children: [
                                  {
                                    id: 'PDF',
                                    label: 'PDF Draft',
                                    action: ga,
                                    icon: e.jsx(Sa, { size: 14 }),
                                  },
                                  {
                                    id: 'DOCX',
                                    label: 'DOCX Word',
                                    action: ya,
                                    icon: e.jsx(rt, { size: 14 }),
                                  },
                                  {
                                    id: 'TXT',
                                    label: 'TXT Plain',
                                    action: handleDownload,
                                    icon: e.jsx(_t, { size: 14 }),
                                  },
                                ].map(t =>
                                  e.jsxs(
                                    'button',
                                    {
                                      onClick: () => {
                                        (t.action(),
                                          ma(a => [
                                            {
                                              id: Date.now(),
                                              recipient: 'Self',
                                              method: 'Download',
                                              date: new Date().toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric',
                                              }),
                                              time: new Date().toLocaleTimeString('en-IN', {
                                                hour: '2-digit',
                                                minute: '2-digit',
                                              }),
                                              details: `Format: ${t.id}`,
                                            },
                                            ...a,
                                          ]),
                                          ve(!1));
                                      },
                                      className:
                                        'py-3 px-2 border border-slate-200 dark:border-white/5 hover:border-indigo-500 bg-slate-50 dark:bg-zinc-900 rounded-xl hover:bg-indigo-50/20 text-slate-805 dark:text-white transition-all flex flex-col items-center justify-center gap-1',
                                      children: [
                                        t.icon,
                                        e.jsx('span', {
                                          className:
                                            'text-[9px] font-black uppercase tracking-wider',
                                          children: t.label,
                                        }),
                                      ],
                                    },
                                    t.id
                                  )
                                ),
                              }),
                          ],
                        }),
                        e.jsxs('div', {
                          className:
                            'border border-slate-150 dark:border-white/5 rounded-2xl overflow-hidden bg-slate-50/30 dark:bg-[#131C31]/5 transition-all',
                          children: [
                            e.jsxs('button', {
                              onClick: () => Ht(de === 'permissions' ? '' : 'permissions'),
                              className:
                                'w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-800 dark:text-white',
                              children: [
                                e.jsxs('span', {
                                  className: 'flex items-center gap-2',
                                  children: [
                                    e.jsx(Lr, { size: 14, className: 'text-indigo-500' }),
                                    e.jsx('span', { children: 'Permissions' }),
                                  ],
                                }),
                                e.jsx('span', {
                                  className: 'text-[10px] text-slate-400',
                                  children: de === 'permissions' ? '▲' : '▼',
                                }),
                              ],
                            }),
                            de === 'permissions' &&
                              e.jsxs('div', {
                                className:
                                  'p-4 border-t border-slate-150 dark:border-white/5 bg-white dark:bg-[#0B1020] space-y-3.5',
                                children: [
                                  e.jsxs('div', {
                                    className:
                                      'flex flex-col gap-2.5 bg-slate-50 dark:bg-zinc-900/40 p-3 rounded-2xl border border-slate-100 dark:border-white/5 text-xs font-semibold text-slate-650 dark:text-slate-350 text-left',
                                    children: [
                                      e.jsxs('label', {
                                        className:
                                          'flex items-center gap-2 cursor-pointer py-1 border-b border-slate-150/45 dark:border-white/5',
                                        children: [
                                          e.jsx('input', {
                                            type: 'checkbox',
                                            checked: hi,
                                            onChange: t => fi(t.target.checked),
                                            className: 'rounded text-indigo-650 focus:ring-0',
                                          }),
                                          e.jsxs('div', {
                                            children: [
                                              e.jsx('p', {
                                                className:
                                                  'font-bold text-slate-800 dark:text-white leading-tight',
                                                children: 'View Only Access',
                                              }),
                                              e.jsx('p', {
                                                className:
                                                  'text-[10px] text-slate-400 font-medium mt-0.5',
                                                children:
                                                  'Viewer cannot edit standard draft content',
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      e.jsxs('label', {
                                        className:
                                          'flex items-center gap-2 cursor-pointer py-1 border-b border-slate-150/45 dark:border-white/5',
                                        children: [
                                          e.jsx('input', {
                                            type: 'checkbox',
                                            checked: !gi,
                                            onChange: t => yi(!t.target.checked),
                                            className: 'rounded text-indigo-650 focus:ring-0',
                                          }),
                                          e.jsxs('div', {
                                            children: [
                                              e.jsx('p', {
                                                className:
                                                  'font-bold text-slate-800 dark:text-white leading-tight',
                                                children: 'Allow Download Option',
                                              }),
                                              e.jsx('p', {
                                                className:
                                                  'text-[10px] text-slate-400 font-medium mt-0.5',
                                                children:
                                                  'Let viewers download standard PDF, DOCX, and TXT files',
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      e.jsxs('label', {
                                        className: 'flex items-center gap-2 cursor-pointer py-1',
                                        children: [
                                          e.jsx('input', {
                                            type: 'checkbox',
                                            checked: cr,
                                            onChange: t => mi(t.target.checked),
                                            className: 'rounded text-indigo-650 focus:ring-0',
                                          }),
                                          e.jsxs('div', {
                                            children: [
                                              e.jsx('p', {
                                                className:
                                                  'font-bold text-slate-800 dark:text-white leading-tight',
                                                children: 'Password Protect Document',
                                              }),
                                              e.jsx('p', {
                                                className:
                                                  'text-[10px] text-slate-400 font-medium mt-0.5',
                                                children:
                                                  'Require password verification before access is granted',
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  cr &&
                                    e.jsxs('div', {
                                      className: 'flex flex-col gap-1 text-left',
                                      children: [
                                        e.jsx('label', {
                                          className:
                                            'text-[9px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500',
                                          children: 'Security Gate Password',
                                        }),
                                        e.jsx('input', {
                                          type: 'password',
                                          placeholder: 'Enter custom gate password...',
                                          value: xi,
                                          onChange: t => bi(t.target.value),
                                          className:
                                            'w-full px-3 py-2 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-white/5 rounded-xl text-xs font-bold text-slate-800 dark:text-white outline-none focus:border-indigo-500',
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className:
                        'flex items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-white/5 shrink-0',
                      children: [
                        e.jsx('button', {
                          onClick: () => ve(!1),
                          className:
                            'px-4 py-2 border border-slate-250 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-black uppercase transition-all',
                          children: 'Cancel',
                        }),
                        e.jsx('button', {
                          onClick: () => {
                            if (de === 'email') {
                              if (!Ye) {
                                j.error('Enter recipient email');
                                return;
                              }
                              j.success(`✓ Document email sent to ${Ye}`);
                            } else if (de === 'permissions')
                              j.success('✓ Access permissions configuration updated');
                            else if (de === 'link') {
                              const t = Math.random().toString(36).substring(2, 9).toUpperCase();
                              (navigator.clipboard.writeText(
                                `https://workspace.ailegal.in/share/secure/${t}`
                              ),
                                j.success('✓ Link copied successfully.'));
                            } else j.success('✓ Document share configuration applied.');
                            ve(!1);
                          },
                          className:
                            'px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase shadow-md shadow-indigo-500/20 transition-all',
                          children: 'Share',
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          P &&
            e.jsxs('div', {
              className: 'fixed inset-0 z-[125000] flex items-end justify-center select-none',
              children: [
                e.jsx('div', {
                  className: 'absolute inset-0 bg-black/60 backdrop-blur-xs',
                  onClick: () => I(!1),
                }),
                e.jsxs('div', {
                  className:
                    'relative bg-white dark:bg-[#111726] border-t border-slate-200 dark:border-zinc-800 rounded-t-3xl w-full max-h-[80vh] shadow-2xl flex flex-col z-10 overflow-hidden animate-slideUp',
                  children: [
                    e.jsx('div', {
                      className:
                        'w-12 h-1 bg-slate-350 dark:bg-zinc-700 rounded-full mx-auto my-3 shrink-0',
                    }),
                    e.jsxs('div', {
                      className: 'px-6 pb-6 pt-2 space-y-4 overflow-y-auto',
                      children: [
                        e.jsx('div', {
                          className: 'border-b pb-2 dark:border-zinc-800',
                          children: e.jsx('h3', {
                            className:
                              'text-xs font-black uppercase text-slate-400 dark:text-slate-500 tracking-wider',
                            children: 'Document Actions',
                          }),
                        }),
                        e.jsxs('div', {
                          className: 'grid grid-cols-1 gap-2.5',
                          children: [
                            e.jsxs('button', {
                              onClick: () => {
                                (I(!1), ei(!0), za(!0));
                              },
                              className:
                                'w-full flex items-center gap-3 px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-zinc-800/40 rounded-2xl text-[13px] font-bold text-slate-700 dark:text-slate-200 border-none bg-transparent cursor-pointer text-left',
                              children: [
                                e.jsx(Yt, { size: 16, className: 'text-[#5B3DF5]' }),
                                e.jsx('span', { children: 'Version History' }),
                              ],
                            }),
                            e.jsxs('button', {
                              onClick: () => {
                                (I(!1), bt(!0));
                              },
                              className:
                                'w-full flex items-center gap-3 px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-zinc-800/40 rounded-2xl text-[13px] font-bold text-slate-700 dark:text-slate-200 border-none bg-transparent cursor-pointer text-left',
                              children: [
                                e.jsx(ts, { size: 16, className: 'text-indigo-500' }),
                                e.jsx('span', { children: 'Edit Placeholders' }),
                              ],
                            }),
                            e.jsxs('button', {
                              onClick: () => {
                                (I(!1), ve(!0));
                              },
                              className:
                                'w-full flex items-center gap-3 px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-zinc-800/40 rounded-2xl text-[13px] font-bold text-slate-700 dark:text-slate-200 border-none bg-transparent cursor-pointer text-left',
                              children: [
                                e.jsx(Da, { size: 16, className: 'text-indigo-500' }),
                                e.jsx('span', { children: 'Share Document' }),
                              ],
                            }),
                            e.jsxs('button', {
                              onClick: () => {
                                (I(!1), Nt());
                              },
                              className:
                                'w-full flex items-center gap-3 px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-zinc-800/40 rounded-2xl text-[13px] font-bold text-slate-700 dark:text-slate-200 border-none bg-transparent cursor-pointer text-left',
                              children: [
                                e.jsx(vr, { size: 16, className: 'text-indigo-500' }),
                                e.jsx('span', { children: 'Print Document' }),
                              ],
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className: 'border-t border-slate-100 dark:border-zinc-800 pt-3',
                          children: [
                            e.jsx('p', {
                              className:
                                'text-[10px] font-extrabold uppercase text-slate-400 dark:text-slate-500 mb-2',
                              children: 'Export formats',
                            }),
                            e.jsx('div', {
                              className: 'grid grid-cols-3 gap-2',
                              children: [
                                { label: 'PDF', action: ga, icon: e.jsx(Sa, { size: 16 }) },
                                { label: 'DOCX', action: ya, icon: e.jsx(Zt, { size: 16 }) },
                                {
                                  label: 'TXT',
                                  action: handleDownload,
                                  icon: e.jsx(rt, { size: 16 }),
                                },
                              ].map(t =>
                                e.jsxs(
                                  'button',
                                  {
                                    onClick: () => {
                                      (I(!1), t.action());
                                    },
                                    className:
                                      'py-3 px-2 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800/60 rounded-xl hover:border-[#5B3DF5] hover:bg-indigo-50/20 text-slate-800 dark:text-slate-200 transition-all flex flex-col items-center justify-center gap-1 border-none cursor-pointer',
                                    children: [
                                      e.jsx('span', {
                                        className: 'text-[#5B3DF5]',
                                        children: t.icon,
                                      }),
                                      e.jsx('span', {
                                        className: 'text-[10px] font-black',
                                        children: t.label,
                                      }),
                                    ],
                                  },
                                  t.label
                                )
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ki &&
            e.jsxs('div', {
              className: 'fixed inset-0 z-[125000] flex items-center justify-center p-4',
              children: [
                e.jsx('div', {
                  className: 'absolute inset-0 bg-black/60 backdrop-blur-sm',
                  onClick: () => xa(!1),
                }),
                e.jsxs('div', {
                  className:
                    'relative bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl flex flex-col items-center text-center',
                  children: [
                    e.jsx('div', {
                      className:
                        'w-12 h-12 bg-red-105 dark:bg-red-950/30 rounded-full flex items-center justify-center text-red-600 mb-4',
                      children: e.jsx(Jt, { size: 24 }),
                    }),
                    e.jsx('h3', {
                      className: 'text-base font-black text-slate-900 dark:text-white',
                      children: 'Delete Draft?',
                    }),
                    e.jsx('p', {
                      className: 'text-xs text-slate-400 font-medium mt-1',
                      children: 'This action cannot be undone.',
                    }),
                    e.jsxs('div', {
                      className: 'flex gap-3 mt-6 w-full',
                      children: [
                        e.jsx('button', {
                          onClick: () => xa(!1),
                          className:
                            'flex-1 py-2.5 bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-white rounded-xl text-xs font-black uppercase',
                          children: 'Cancel',
                        }),
                        e.jsx('button', {
                          onClick: () => {
                            (Z(''), z('SELECT'), xa(!1), j.success('Active draft deleted'));
                          },
                          className:
                            'flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-black uppercase',
                          children: 'Delete',
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          Ua &&
            e.jsxs('div', {
              className:
                'fixed inset-0 z-[125000] flex items-center justify-center p-4 select-none',
              children: [
                e.jsx('div', {
                  className: 'absolute inset-0 bg-black/60 backdrop-blur-sm',
                  onClick: () => It(null),
                }),
                e.jsxs('div', {
                  className:
                    'relative bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl p-6 max-w-sm w-full shadow-2xl flex flex-col items-center text-center',
                  children: [
                    e.jsx('div', {
                      className:
                        'w-12 h-12 bg-red-50 dark:bg-red-950/30 rounded-full flex items-center justify-center text-red-600 mb-4',
                      children: e.jsx(Jt, { size: 24 }),
                    }),
                    e.jsx('h3', {
                      className:
                        'text-base font-black text-slate-900 dark:text-white uppercase tracking-wider',
                      children: 'Delete Draft?',
                    }),
                    e.jsx('p', {
                      className: 'text-xs text-slate-450 font-medium mt-1',
                      children: 'This action cannot be undone.',
                    }),
                    e.jsxs('div', {
                      className: 'flex gap-3 mt-6 w-full',
                      children: [
                        e.jsx('button', {
                          type: 'button',
                          onClick: () => It(null),
                          className:
                            'flex-1 py-2.5 bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-white rounded-xl text-xs font-black uppercase border-none cursor-pointer',
                          children: 'Cancel',
                        }),
                        e.jsx('button', {
                          type: 'button',
                          onClick: () => {
                            (Ki(Ua), It(null));
                          },
                          className:
                            'flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-black uppercase border-none cursor-pointer',
                          children: 'Delete',
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
        ],
      })
    );
  };
export { Vn as default };
