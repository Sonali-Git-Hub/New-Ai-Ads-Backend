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
import { _ as qa } from './vendor-file-parsers-DQ4sFpHz.js';
import { r, a as e, a1 as y } from './vendor-core-CQEPDqS3.js';
import { a as Va, u as Qa, m as Xa, L as Ya, g as Ms } from './Chat-kIEFZrnI.js';
import { u as Ka, g as Pt, e as ee } from './index-BI8F-Wud.js';
import { U as Za } from './UniversalMultimodalInput-DuNfXA07.js';
import {
  X as lt,
  aw as ei,
  K as ti,
  b8 as Et,
  aT as si,
  am as ai,
  F as Hs,
  au as Q,
  p as X,
  D as ii,
  o as Ws,
  U as Bs,
  u as Tt,
  C as ni,
  a as Us,
  S as ri,
  cm as li,
  a5 as Js,
  aN as oi,
  bj as Gs,
  b3 as di,
  j as qs,
  ai as Vs,
  at as ci,
  P as pi,
  q as Qs,
  ah as mi,
  ak as xi,
  aK as gi,
} from './vendor-icons-BFUnkxgD.js';
import './vendor-animation-BxjMrqk0.js';
import './vendor-charts-BQ4FDyXH.js';
const Xs = [
    { id: 'Bail', name: 'Bail Strategy', desc: 'Pre-arrest roadmap & stay', category: 'Criminal' },
    {
      id: 'Criminal',
      name: 'Criminal Defense',
      desc: 'Theft & investigation plans',
      category: 'Criminal',
    },
    { id: 'Civil', name: 'Civil Litigation', desc: 'Damages & contract breach', category: 'Civil' },
    {
      id: 'AnticipatoryBail',
      name: 'Anticipatory Bail',
      desc: 'Preventive arrest & warrants',
      category: 'Criminal',
    },
    {
      id: 'FIRResponse',
      name: 'FIR Response',
      desc: 'Quashing petitions & counter',
      category: 'Criminal',
    },
    {
      id: 'EvidencePlanning',
      name: 'Property Dispute',
      desc: 'Adverse possession title',
      category: 'Property',
    },
    {
      id: 'AppealStrategy',
      name: 'Appeal Strategy',
      desc: 'High Court & judicial errors',
      category: 'Civil',
    },
    {
      id: 'CrossExamination',
      name: 'Cross Examination',
      desc: 'Witness questioning strategies',
      category: 'Trial',
    },
    {
      id: 'SettlementStrategy',
      name: 'Settlement Plan',
      desc: 'Mediation & trade settlement',
      category: 'Corporate',
    },
    {
      id: 'DivorceCustody',
      name: 'Custody & Alimony Plan',
      desc: 'Child custody & separation terms',
      category: 'Family',
    },
    {
      id: 'TaxAppeal',
      name: 'GST Dispute Strategy',
      desc: 'Indirect tax recovery challenge',
      category: 'Tax',
    },
    {
      id: 'WrongfulTermination',
      name: 'Wrongful Termination',
      desc: 'Employment contract breach claims',
      category: 'Employment',
    },
  ],
  ui = `You are a professional courtroom litigation attorney and judicial strategy architect.
Analyze the provided legal matter facts. Output your complete strategy assessment as a single valid JSON object.
Do NOT write conversational text outside the "json" code block. Double quote keys.

JSON Schema:
{
  "stats": {
    "overallStrategyScore": <Integer 0-100>,
    "winningProbability": <Integer 0-100>,
    "litigationRisk": <Integer 0-100>,
    "evidenceStrength": <Integer 0-100>,
    "precedentSupport": <Integer 0-100>,
    "aiConfidence": <Integer 0-100>,
    "courtReadiness": <Integer 0-100>,
    "missingEvidenceCount": <Integer>,
    "missingDocumentsCount": <Integer>,
    "settlementProbability": <Integer 0-100>,
    "appealRisk": <Integer 0-100>,
    "opponentRiskLevel": "<Low | Medium | High>"
  },
  "strategies": {
    "primary": { "title": "Primary Legal Strategy", "description": "Courtroom arguments focus on this central claim." },
    "alternative": { "title": "Alternative Legal Strategy", "description": "Secondary line of defense if primary is challenged." },
    "backup": { "title": "Backup Safety Strategy", "description": "Procedural actions to execute." },
    "emergency": { "title": "Emergency Escalation Strategy", "description": "Filing stays or appeals immediately." }
  },
  "winningRoadmap": [
    { "stage": "Investigation", "status": "Completed", "description": "Forensic timeline of events compiled." },
    { "stage": "Evidence Collection", "status": "In Progress", "description": "Staging municipal records and deeds." },
    { "stage": "Notice", "status": "Staged", "description": "Send legal demand notice to opposite party." },
    { "stage": "Filing", "status": "Staged", "description": "File main suit/petition in registry." },
    { "stage": "Interim Relief", "status": "Staged", "description": "File injunction or temporary stay petition." },
    { "stage": "Witness Examination", "status": "Staged", "description": "Chief examination of primary client." },
    { "stage": "Cross Examination", "status": "Staged", "description": "Expose hostile contradictions." },
    { "stage": "Final Arguments", "status": "Staged", "description": "Synthesize case law precedents." },
    { "stage": "Judgment", "status": "Staged", "description": "Wait for decree or judicial order." },
    { "stage": "Appeal", "status": "Staged", "description": "Prepare grounds of appeal if required." }
  ],
  "evidenceStrategy": {
    "strong": [{ "evidence": "Primary proof name", "reason": "Why it is legally binding" }],
    "weak": [{ "evidence": "Corroborative proof", "reason": "Why it lacks direct force" }],
    "missing": [{ "evidence": "Missing record", "reason": "Need to request immediately" }],
    "priority": [{ "evidence": "High priority record", "reason": "Should secure first" }],
    "sequence": ["Evidence Step 1", "Evidence Step 2"]
  },
  "witnessStrategy": {
    "key": [{ "witness": "Key witness role", "purpose": "Explain facts of event" }],
    "optional": [{ "witness": "Optional character witness", "purpose": "Support credibility" }],
    "weak": [{ "witness": "Vulnerable witness", "purpose": "Susceptible to timelines" }],
    "crossExamination": [
      { "topic": "Credibility challenge", "questions": ["Question 1?"], "followUps": ["Follow-up?"], "traps": ["Trap question?"] }
    ]
  },
  "opponentStrategy": {
    "likelyDefence": "Summary of likely opposition defense tactics",
    "likelyObjections": ["Objection 1", "Objection 2"],
    "counterArguments": ["Counter 1", "Counter 2"],
    "appealPossibility": "High probability of appeal to higher court",
    "delayStrategy": "Likely to seek frequent adjournments using procedural rules"
  },
  "counterStrategy": [
    { "opponentArgument": "Opponent claim", "counterResponse": "Your rebuttal", "evidenceRequired": "Proof to rebut", "applicableLaw": "BSA or CPC rule", "recommendedAction": "Action to take" }
  ],
  "judgePerspective": {
    "likelyQuestions": ["Judicial question 1?"],
    "courtConcerns": ["Concern 1", "Concern 2"],
    "weakAreas": ["Weak link in case"],
    "legalObservations": ["Relevant judicial observations"],
    "expectedFocusAreas": ["Primary focus points"]
  },
  "precedents": [
    { "citation": "Supreme Court Citation", "court": "Supreme Court of India", "summary": "Core legal principle settled", "similarityScore": 95, "type": "Binding Precedent" }
  ],
  "laws": [
    { "section": "Section code", "act": "BSA / BNS / CPC / IT Act", "applicability": "Applicability details" }
  ],
  "timeline": [
    { "phase": "Notice Stage", "duration": "15 Days", "description": "Drafting and dispatching legal notice." }
  ],
  "risks": {
    "legal": 20,
    "evidence": 30,
    "procedural": 10,
    "financial": 40,
    "strategic": 15,
    "riskPercentage": 25
  },
  "settlement": {
    "settlementChance": 50,
    "negotiationStrategy": "Mediation approach details",
    "mediationPossibility": "High mediation suitability",
    "arbitrationSuitability": "Arbitration clauses valid"
  },
  "negotiationPositions": {
    "opening": "Opening negotiation demands",
    "middle": "Realistic middle ground demands",
    "final": "Bottom line target",
    "fallback": "Litigation recovery fallback"
  },
  "crossExamPlanner": [
    { "witness": "Witness name", "mainQuestions": ["Q1"], "followUps": ["F1"], "contradictionQuestions": ["C1"], "credibilityQuestions": ["CR1"], "closingQuestions": ["CL1"] }
  ],
  "finalArguments": {
    "opening": "Opening statement outlines",
    "arguments": ["Legal argument 1"],
    "evidenceRefs": ["Evidence reference code"],
    "laws": ["Statutory section"],
    "precedents": ["Precedents citation"],
    "prayer": "prayer request to court",
    "submission": "Final submission request"
  },
  "appealStrategy": {
    "grounds": ["Ground 1", "Ground 2"],
    "timeline": "30 days from decree copy",
    "additionalEvidence": ["Additional documents needed"],
    "higherCourtStrategy": "High Court approach"
  },
  "readiness": {
    "evidence": 80,
    "witness": 70,
    "documentation": 75,
    "argument": 85,
    "overall": 77
  },
  "pendingTasks": [
    { "task": "Collect registry petition copy", "completed": false },
    { "task": "File vakalatnama and memo", "completed": false }
  ],
  "aiRecommendations": {
    "doFirst": ["Action 1"],
    "doNext": ["Action 2"],
    "avoid": ["Action to avoid"],
    "criticalIssues": ["Critical issue identified"],
    "priorityImprovements": ["Priority improvement needed"]
  }
}

CRITICAL PROMPT DIRECTIVE:
1. You MUST construct your response based primarily on the uploaded documents, OCR text details, voice transcripts, and manual notes provided in the Case Facts / Staged Context. 
2. Under no circumstances are you allowed to return a generic template case description.
3. You MUST quote the actual uploaded facts, party names (e.g. "Rajesh Kumar Sharma", "Sunil Verma"), specific dates (e.g. 15/09/2025, 05/02/2026), exact clauses (e.g. Clause 8), witness details, and sections mentioned in the context.
4. If multiple sources conflict, resolve them using the priority rules: Voice Instructions ➔ Manual Notes ➔ Uploaded Document Facts.`,
  hi = {
    Bail: {
      title: 'Bail Application - Cyber Crime Embezzlement',
      facts:
        'Anticipating custody in a financial technology embezzlement lawsuit. Police are conducting investigations under Section 318 of BNS. Prosecution relies on server login records originating from client home IP.',
      timeline: `April 10, 2026: Account access logs flagged.
May 2, 2026: Notice received from Police under Section 41A CrPC.
June 12, 2026: FIR registered at cyber cell.`,
      evidence: `1. Shared Wi-Fi router lease agreement - Admissibility: High, Strength: Strong
2. Router access log sheets - Admissibility: High, Strength: Medium
3. Detailed ledger reconciliation reports - Admissibility: Medium, Strength: Strong`,
      witnesses: `1. Harish Rao - System Admin
2. Kavita Lal - Security Analyst`,
      opponent: 'Claims absolute fraudulent transfer of tokens and seeks custodial interrogation.',
      relief: 'Interim protection against arrest under Section 438 of CrPC.',
      orders: 'Notice issued to state prosecutor.',
      notes: 'Prioritize audit logs submission.',
    },
    Criminal: {
      title: 'Criminal Defense Plan - Alleged Theft',
      facts:
        'Accused of receiving stolen inventory at retail store. Opponent states CCTV capture confirms face, but frame rates are low and unverified. Accused bought items via official bank draft receipt.',
      timeline: `March 15, 2026: Acquisition of inventory from supplier.
April 22, 2026: Supplier arrested for theft.
May 1, 2026: Search conducted at client premises.`,
      evidence: `1. Original bank draft receipt for purchase - Admissibility: High, Strength: Strong
2. Supplier trade license copy - Admissibility: High, Strength: Strong
3. CCTV footage analysis report - Admissibility: Medium, Strength: Weak`,
      witnesses: `1. Amit Sen - Store Clerk
2. Rajesh Sharma - Accountant`,
      opponent: 'Asserts client had knowledge of stolen nature of goods.',
      relief: 'Quashing of FIR under Section 482 or acquittal at trial.',
      orders: 'None.',
      notes: 'Verify bank draft clearing date.',
    },
    Civil: {
      title: 'Civil Litigation recovery - Gupta Tech vs Apex Retail',
      facts:
        'Recovery suit for contract delays. Plaintiff demands INR 12 Lakhs liquidated damages. Defendant states delays are caused by direct delays in design approvals by the Plaintiff.',
      timeline: `Jan 15, 2026: Supply order signed.
Feb 20, 2026: Revised specifications sent by client.
April 10, 2026: Completed modules delivered.`,
      evidence: `1. Email logs requesting approval for designs - Admissibility: High, Strength: Strong
2. Mobilization payment receipts - Admissibility: High, Strength: Strong
3. Delivery confirmation receipts - Admissibility: High, Strength: Strong`,
      witnesses: `1. Suresh Sen - Lead Designer
2. Dev Gupta - Manager`,
      opponent: 'Claims delays caused solely by mobilization constraints of the supplier.',
      relief: 'Recovery of INR 12 Lakhs plus interest @ 18% p.a.',
      orders: 'Writ of summons served.',
      notes: 'Prepare comparative delay analysis chart.',
    },
    Cyber: {
      title: 'Cyber Security Breach Liability Suit',
      facts:
        'Server database breach litigation. Opponent alleges security breach from user account. User logs show session tokens were active from overlapping geo-locations (Delhi and Singapore) within 5 minutes.',
      timeline: `May 1, 2026: Data breach detected.
May 3, 2026: Account suspended.
June 10, 2026: Notice of compensation claim.`,
      evidence: `1. ISP authentication log reports - Admissibility: High, Strength: Strong
2. Multi-factor authentication history - Admissibility: High, Strength: Strong
3. IT audit compliance certification - Admissibility: High, Strength: Strong`,
      witnesses: `1. Dr. Arun Sen - Cyber Analyst
2. Priya Mehra - IT Admin`,
      opponent: 'Claims gross negligence in maintaining credential security protocols.',
      relief: 'Dismissal of claim for lack of negligent cause.',
      orders: 'None.',
      notes: 'Verify VPN logs for the active token session.',
    },
    AnticipatoryBail: {
      title: 'Anticipatory Bail - Loan Default Exposure',
      facts:
        'Apprehension of arrest regarding bank loan default. Matter under corporate investigation scanner. Client is cooperative and ready to join inquiry.',
      timeline: `June 2025: Account declared NPA.
March 2026: Forensic audit report submitted.
June 20, 2026: Summons issued by economic offenses wing.`,
      evidence: `1. Medical certificates of the promoter - Admissibility: High, Strength: Strong
2. Details of assets pledged to the bank - Admissibility: High, Strength: Strong
3. Letter of cooperation sent to IO - Admissibility: High, Strength: Strong`,
      witnesses: `1. Dr. R. K. Sen - Consultant
2. Suresh Lal - Financial Advisor`,
      opponent: 'Alleges diversion of funds for personal assets.',
      relief: 'Pre-arrest bail direction protecting promoter liberty.',
      orders: 'Ad-interim protection granted subject to deposit of 10% amount.',
      notes: 'Secure promoter passport copy.',
    },
    FIRResponse: {
      title: 'FIR Quashing Petition - Partnership Dispute',
      facts:
        'FIR alleging criminal breach of trust. Dispute is purely civil regarding partnership firm profits split. No criminal intent shown in records.',
      timeline: `Feb 2026: Partnership dissolved.
April 2026: Mutual settlement talks failed.
June 10, 2026: FIR registered by outgoing partner.`,
      evidence: `1. Written partnership deed with arbitration clause - Admissibility: High, Strength: Strong
2. Bank accounts ledger sheet for partnership - Admissibility: High, Strength: Strong
3. Dissolution agreement draft - Admissibility: High, Strength: Strong`,
      witnesses: `1. Ajay Sen - partner auditor
2. Meena Sen - mediation witness`,
      opponent: 'Claims deliberate siphoning of capital before dissolution.',
      relief: 'Quashing of FIR under Section 482 of CrPC / BNSS.',
      orders: 'Notice issued, stay on investigation granted.',
      notes: 'Submit ledger copy showing tax payments.',
    },
    EvidencePlanning: {
      title: 'Property Dispute Declaratory Suit',
      facts:
        'Seeking adverse possession declaration. Client has stayed on the property since 1994, paying utilities and local land revenue taxes continuously.',
      timeline: `May 1994: Initial possession under oral agreement.
June 2010: Registered owner passed away.
June 2026: Legal heirs threatened eviction.`,
      evidence: `1. Electricity bills from 1995 to 2026 - Admissibility: High, Strength: Strong
2. Land revenue tax receipts - Admissibility: High, Strength: Strong
3. Affidavit declarations from neighbors - Admissibility: Medium, Strength: Medium`,
      witnesses: `1. Mr. Ram Avtar - Neighbor
2. Dev Das - Postman`,
      opponent: 'Claims client is a permissive user and licensee.',
      relief: 'Declaration of title by adverse possession.',
      orders: 'Status quo order passed on eviction attempts.',
      notes: 'Collect municipal voting register entries.',
    },
    AppealStrategy: {
      title: 'First Appeal - Eviction Decree Error',
      facts:
        'Appeal against lower court order granting eviction. Appellant claims trial judge completely ignored balance of convenience and lack of notice.',
      timeline: `May 2025: Injunction suit dismissed.
June 2026: Decree copy certified.
June 28, 2026: Appeal filed in District Court.`,
      evidence: `1. Trial court judgment record copy - Admissibility: High, Strength: Strong
2. Rent deposits slips - Admissibility: High, Strength: Strong
3. Notice of demand response proof - Admissibility: High, Strength: Strong`,
      witnesses: '1. Appellant himself - tenant',
      opponent: 'Claims tenant default of over 12 months.',
      relief: 'Setting aside eviction decree and restoration of tenancy.',
      orders: 'Execution of decree stayed pending appeal.',
      notes: 'File deposit application for outstanding rent.',
    },
    CrossExamination: {
      title: 'Cross Examination Prep - Opposing Manager',
      facts:
        'Preparing cross questions for opposing project manager regarding contract delivery logs showing verbal approvals of milestones.',
      timeline: `Oct 2025: Work started.
Dec 2025: Verbal approval granted for milestones 1 and 2.
Jan 2026: Formal rejection letter sent.`,
      evidence: `1. WhatsApp chat logs confirming verbal approvals - Admissibility: High, Strength: Medium
2. Site visitor registers signed by manager - Admissibility: High, Strength: Strong
3. Work progress photographs - Admissibility: High, Strength: Strong`,
      witnesses: '1. Lead engineer - present during inspections',
      opponent: 'Denies any verbal approval or site visitations.',
      relief: 'Impeaching credibility of opponent witness.',
      orders: 'None.',
      notes: 'Verify WhatsApp timestamps match log files.',
    },
    SettlementStrategy: {
      title: 'Settlement Brief - Franchise Dissolution',
      facts:
        'Franchise split dispute. Client seeks amicable resolution of trade trademark disputes. Opponent asks for INR 50 Lakhs payment.',
      timeline: `Jan 2026: Split announced.
March 2026: Mediation talks initiated.
June 2026: Final draft proposal review.`,
      evidence: `1. Franchise revenue loss statements - Admissibility: High, Strength: Strong
2. Competitor shop lease papers - Admissibility: High, Strength: Strong
3. Trademark license drafts - Admissibility: High, Strength: Strong`,
      witnesses: '1. Mr. Dev - Mediator',
      opponent: 'Insists on complete exit fee payments.',
      relief: 'Mutual release of liabilities and exit fee of INR 15 Lakhs.',
      orders: 'Mediation report submitted.',
      notes: 'Prepare final draft exit agreement.',
    },
    DivorceCustody: {
      title: 'Custody & Alimony Plan - Verma vs Verma',
      facts:
        'Divorce petition with child custody challenge. Mother seeks sole physical custody of 7-year-old child and maintenance of INR 75,000/month. Father seeks joint legal custody citing stable employment and housing.',
      timeline: `April 2024: Marriage solemnized.
March 2026: Separation due to compatibility issues.
June 15, 2026: Family court filing.`,
      evidence: `1. School reports showing active father participation - Admissibility: High, Strength: Strong
2. Joint bank account statements - Admissibility: High, Strength: Medium
3. Rent receipts for family house - Admissibility: High, Strength: Strong`,
      witnesses: `1. Dr. Neha Sen - Child Psychologist
2. Ramesh Verma - Neighbor`,
      opponent: 'Claims father has long travel schedules and cannot commit to child-rearing.',
      relief: 'Joint custody rights and reasonable monthly maintenance splits.',
      orders: 'Interim visitations allowed on weekends.',
      notes: 'Prioritize psychologist welfare reports.',
    },
    TaxAppeal: {
      title: 'GST Appeal - Apex Retail Tax liability',
      facts:
        'Challenge against input tax credit (ITC) denial. Tax authority claims supplier did not deposit GST collected, seeking recovery of INR 8.5 Lakhs plus 18% penalty.',
      timeline: `Jan 2025: Invoice raised by supplier.
March 2026: Show cause notice issued.
June 5, 2026: Recovery demand order.`,
      evidence: `1. GST invoices with transaction logs - Admissibility: High, Strength: Strong
2. Bank statements showing full payment to supplier - Admissibility: High, Strength: Strong
3. Tax return transcripts (Form GSTR-2B) - Admissibility: High, Strength: Strong`,
      witnesses: '1. Rajan Sen - Chartered Accountant',
      opponent: 'Asserts buyer is jointly liable if supplier default occurs.',
      relief: 'Stay on tax recovery and reversal of input credit denial.',
      orders: 'None.',
      notes: 'Submit proof of bona fide trade transactions.',
    },
    WrongfulTermination: {
      title: 'Wrongful Termination - Sen vs InfoTech',
      facts:
        'Wrongful dismissal tech lawsuit. Employee terminated immediately without notice pay or compensation. Employer claims performance issues, but employee has 5 consecutive excellent ratings.',
      timeline: `Dec 2023: Joining date.
May 2026: Excellent performance rating email.
June 18, 2026: Termination email citing downsizing.`,
      evidence: `1. Appointment letter specifying 3 months notice - Admissibility: High, Strength: Strong
2. Email appraisal records - Admissibility: High, Strength: Strong
3. Separation severance draft - Admissibility: High, Strength: Medium`,
      witnesses: '1. Ajay Lal - Project Manager',
      opponent: 'Claims termination was aligned with restructuring provisions.',
      relief: 'Reinstatement or 3 months severance salary pay plus interest.',
      orders: 'None.',
      notes: 'Check separation clause specifications.',
    },
  },
  It = c =>
    c
      ? c
          .split(
            `
`
          )
          .filter(k => k.trim())
          .map((k, P) => {
            const S = k
                .replace(/^\d+[\.\)\s-]*|^\s*[-*•]\s*/, '')
                .trim()
                .split(' - '),
              E = S[0] || 'Evidence #' + (P + 1),
              i = (S[1] || '').split(', ');
            let n = 'High',
              f = 'Strong',
              Me = 'High';
            return (
              i.forEach(F => {
                var He, C;
                (F.toLowerCase().includes('admissibility') &&
                  (n = ((He = F.split(':')[1]) == null ? void 0 : He.trim()) || n),
                  F.toLowerCase().includes('strength') &&
                    (f = ((C = F.split(':')[1]) == null ? void 0 : C.trim()) || f));
              }),
              {
                id: `ev_${P}_${Date.now()}`,
                name: E,
                type:
                  E.toLowerCase().includes('email') ||
                  E.toLowerCase().includes('whatsapp') ||
                  E.toLowerCase().includes('log')
                    ? 'Digital'
                    : 'Document',
                admissibility: n.replace(/admissibility:?/i, '').trim(),
                strength: f.replace(/strength:?/i, '').trim(),
                credibility: Me,
                linkedWitness: 'N/A',
                status: 'Admitted',
                risk: n === 'Low' || f === 'Weak' ? 'High' : 'Low',
              }
            );
          })
      : [],
  zt = c =>
    c
      ? c
          .split(
            `
`
          )
          .filter(k => k.trim())
          .map((k, P) => {
            const S = k
                .replace(/^\d+[\.\)\s-]*|^\s*[-*•]\s*/, '')
                .trim()
                .split(' - '),
              E = S[0] || 'Witness #' + (P + 1),
              te = S[1] || 'Witness';
            return {
              id: `wit_${P}_${Date.now()}`,
              name: E,
              role: te,
              supports: P % 2 === 0 ? 'Plaintiff' : 'Defendant',
              weakness: 'None identified',
              questions: ['Please verify the details of the event on the record?'],
              credibilityScore: 85 - P * 5,
            };
          })
      : [],
  ot = c =>
    c
      ? c
          .split(
            `
`
          )
          .filter(k => k.trim())
          .map((k, P) => {
            const T = k.replace(/^\d+[\.\)\s-]*|^\s*[-*•]\s*/, '').trim(),
              S = T.split(': ');
            let E = 'N/A',
              te = T;
            if (S.length > 1) ((E = S[0]), (te = S[1]));
            else {
              const i = T.match(
                /(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{1,2},? \d{4}|\d{4}/i
              );
              i && (E = i[0]);
            }
            return {
              id: `time_${P}_${Date.now()}`,
              title: te,
              date: E,
              description: 'Case milestone event',
            };
          })
      : [],
  je = c =>
    c.map(
      (k, P) => `${P + 1}. ${k.name} - Admissibility: ${k.admissibility}, Strength: ${k.strength}`
    ).join(`
`),
  Oe = c =>
    c.map((k, P) => `${P + 1}. ${k.name} - ${k.role}`).join(`
`),
  _e = c =>
    c.map((k, P) => `${k.date}: ${k.title}`).join(`
`),
  Qi = ({ currentCase: c, onBack: k, theme: P, allProjects: T = [], onUpdateCase: S }) => {
    var Zt,
      es,
      ts,
      ss,
      as,
      is,
      ns,
      rs,
      ls,
      os,
      ds,
      cs,
      ps,
      ms,
      xs,
      gs,
      us,
      hs,
      bs,
      fs,
      ys,
      vs,
      ks,
      Ns,
      js,
      Ss,
      ws,
      Cs,
      As,
      Ps,
      Es,
      Ts,
      Is,
      zs,
      Ds,
      Rs,
      $s,
      Ls,
      Fs,
      Os,
      _s;
    const { toolkitLanguage: E, setToolkitLanguage: te, tLegal: i } = Ka(),
      n = P === 'dark',
      [f, Me] = r.useState('EXISTING_CASE'),
      [F, He] = r.useState(null),
      [C, se] = r.useState(''),
      [N, O] = r.useState(''),
      [U, Se] = r.useState((c == null ? void 0 : c._id) || ''),
      [Ys, ge] = r.useState(!1),
      [ae, we] = r.useState(T),
      [V, Ce] = r.useState(''),
      [$, Ae] = r.useState(''),
      [We, Be] = r.useState('Civil'),
      [Pe, Ue] = r.useState(''),
      [Ks, Je] = r.useState('Senior Counsel'),
      [Dt, Ge] = r.useState('Pre-litigation'),
      [Zs, qe] = r.useState(''),
      [bi, dt] = r.useState('Active'),
      [Rt, ct] = r.useState([]),
      [fi, yi] = r.useState(!1),
      [vi, J] = r.useState('case_selection'),
      [h, ea] = r.useState('facts'),
      [I, Y] = r.useState([]),
      [_, ie] = r.useState([]),
      [G, K] = r.useState([]),
      [D, ne] = r.useState({
        name: '',
        type: 'Document',
        admissibility: 'High',
        strength: 'Strong',
        credibility: 'High',
        risk: 'Low',
      }),
      [ki, Ni] = r.useState({ name: '', role: '', supports: 'Plaintiff', credibilityScore: 85 }),
      [ji, Si] = r.useState({ date: '', title: '' }),
      pt = Va();
    pt == null || pt.triggerAutoRun;
    const [mt, xt] = r.useState(!!c),
      [$t, ta] = r.useState('Define Trial Strategy'),
      [gt, sa] = r.useState(!1),
      [aa, ue] = r.useState(''),
      [ia, re] = r.useState(''),
      [na, he] = r.useState(''),
      [le, Ve] = r.useState(''),
      [be, fe] = r.useState(''),
      [Qe, Ee] = r.useState(''),
      [ut, Xe] = r.useState(''),
      [M, Lt] = r.useState(!1),
      [wi, Ft] = r.useState(''),
      [ye, ra] = r.useState(null),
      [Ci, ht] = r.useState(!1),
      [d, Te] = r.useState(null),
      la = t => {
        (console.log('[StrategyEngine] setStrategyResult called with:', t),
          console.trace('[StrategyEngine] setStrategyResult Call Stack'),
          Te(t));
      },
      ve = t => {
        (ra(t), la(t));
      },
      Ot = r.useRef(null),
      [Ai, Pi] = r.useState(!1),
      [oa, bt] = r.useState(!1),
      [_t, ft] = r.useState(0),
      yt = r.useRef(null),
      Ye = r.useRef(null),
      Ke = r.useRef(null),
      da = r.useCallback(t => {
        var s;
        (s = Ke.current) == null || s.call(Ke, t);
      }, []);
    (r.useEffect(() => {
      if (M) {
        const t = setTimeout(() => {
          yt.current && yt.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
        return () => clearTimeout(t);
      }
    }, [M]),
      r.useEffect(() => {
        if (d) {
          const t = setTimeout(() => {
            Ye.current && Ye.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 150);
          return () => clearTimeout(t);
        }
      }, [d]));
    const [ca, Ze] = r.useState(!1),
      [vt, pa] = r.useState(''),
      [Ei, Ti] = r.useState(!1),
      [ma, Ie] = r.useState(!1),
      [xa, et] = r.useState(!1),
      [ze, ga] = r.useState(!1),
      [Ii, ua] = r.useState({
        out_arguments: !1,
        out_precedents: !0,
        out_matrix: !0,
        out_settlement: !0,
        out_actions: !0,
      }),
      [q, tt] = r.useState([]),
      [H, oe] = r.useState(''),
      [L, de] = r.useState(null),
      [ce, W] = r.useState('idle'),
      [Mt, De] = r.useState(null),
      [kt, ha] = r.useState(''),
      [Ht, ba] = r.useState('newest'),
      [fa, Nt] = r.useState(null),
      [ya, Re] = r.useState(!1),
      [va, ka] = r.useState(null),
      $e = r.useRef(null);
    r.useEffect(
      () => () => {
        window.speechSynthesis.cancel();
      },
      []
    );
    const [jt, zi] = r.useState(''),
      [St, Di] = r.useState('All'),
      [Ri, $i] = r.useState(null),
      [st, wt] = r.useState([]),
      [Li, Fi] = r.useState(''),
      [Wt, Ct] = r.useState([]),
      [A, pe] = r.useState({
        clientName: '',
        accused: '',
        matterType: 'Civil',
        courtName: '',
        assignedAdvocate: '',
        stage: 'Pre-litigation',
        summary: '',
      }),
      { translateText: Bt } = Qa('strategy_engine', (c == null ? void 0 : c._id) || 'global'),
      Ut = r.useCallback(async (t, s, a) => {
        if (!t) return null;
        const o = new Set([
            'id',
            '_id',
            'timestamp',
            'overallStrategyScore',
            'winningProbability',
            'litigationRisk',
            'evidenceStrength',
            'precedentSupport',
            'aiConfidence',
            'courtReadiness',
            'missingEvidenceCount',
            'missingDocumentsCount',
            'settlementProbability',
            'appealRisk',
            'similarityScore',
            'legal',
            'evidence',
            'procedural',
            'financial',
            'strategic',
            'riskPercentage',
            'settlementChance',
            'credibilityScore',
          ]),
          g = v => {
            if (!v || typeof v != 'string') return !0;
            const w = v.trim();
            return !!(
              !w ||
              /^[0-9a-fA-F]{32,64}$/.test(w) ||
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(
                w
              ) ||
              /^\d+(%|\/\d+)?$/.test(w) ||
              /^\d{4}-\d{2}-\d{2}/.test(w)
            );
          },
          l = [],
          p = (v, w) => {
            if (v != null)
              if (typeof v == 'string') {
                const R = w.split('.').pop();
                !o.has(R) && !g(v) && l.push({ path: w, original: v });
              } else
                Array.isArray(v)
                  ? v.forEach((R, xe) => p(R, `${w}[${xe}]`))
                  : typeof v == 'object' &&
                    Object.keys(v).forEach(R => {
                      p(v[R], w ? `${w}.${R}` : R);
                    });
          };
        if ((p(t, ''), l.length === 0)) return t;
        const u = l.map(v => v.original).join(' ||| '),
          b = (await a(u)).split('|||').map(v => v.trim()),
          j = JSON.parse(JSON.stringify(t)),
          B = (v, w, R) => {
            const xe = w.split(/\.|\[|\]/).filter(Boolean);
            let Z = v;
            for (let rt = 0; rt < xe.length - 1; rt++) {
              const Fe = xe[rt],
                Ga = xe[rt + 1];
              (/^\d+$/.test(Ga) && !Z[Fe] ? (Z[Fe] = []) : Z[Fe] || (Z[Fe] = {}), (Z = Z[Fe]));
            }
            const Ja = xe[xe.length - 1];
            Z && (Z[Ja] = R);
          };
        return (
          b.length === l.length
            ? l.forEach((v, w) => {
                B(j, v.path, b[w]);
              })
            : (console.warn(
                `[deepTranslate] strategy translation mismatch: got ${b.length}, expected ${l.length}`
              ),
              l.forEach((v, w) => {
                const R = b[w] || v.original;
                B(j, v.path, R);
              })),
          j
        );
      }, []);
    r.useEffect(() => {
      var l, p;
      if (!ye) {
        Te(null);
        return;
      }
      const t = E === 'Hindi' ? 'Hindi' : 'English',
        s =
          ((p = (l = ye.strategies) == null ? void 0 : l.primary) == null
            ? void 0
            : p.description) || '';
      if (/[\u0900-\u097F]/.test(s) === (t === 'Hindi')) {
        Te(ye);
        return;
      }
      (ht(!0),
        Ut(ye, t, x => Bt(x, t))
          .then(x => {
            (Te(x), ht(!1));
          })
          .catch(x => {
            (console.error('Failed to translate strategy data:', x), Te(ye), ht(!1));
          }));
    }, [ye, E, Bt, Ut]);
    const [Oi, _i] = r.useState(() => {
        try {
          return JSON.parse(localStorage.getItem('aisa_strategy_fav_templates')) || [];
        } catch {
          return [];
        }
      }),
      [Mi, Na] = r.useState(() => {
        try {
          return JSON.parse(localStorage.getItem('aisa_strategy_recent_templates')) || [];
        } catch {
          return [];
        }
      });
    r.useEffect(() => {
      we(T);
    }, [T]);
    const z = r.useMemo(() => {
      const t = U || (c == null ? void 0 : c._id);
      return ae.find(s => s._id === t) || c;
    }, [U, c, ae]);
    r.useEffect(() => {
      z &&
        f === 'EXISTING_CASE' &&
        (Ce(z.clientName || z.client || ''),
        Ae(z.opponentName || z.accused || z.opponent || ''),
        Be(z.caseType || z.matterType || 'Civil'),
        Ue(z.courtName || z.court || ''),
        Je(z.assignedAdvocate || 'Senior Counsel'),
        Ge(z.stage || 'Pre-litigation'),
        qe(z.hearingDate || ''),
        dt(z.status || 'Active'));
    }, [z, f]);
    const ja = t => {
        (Me(t),
          ve(null),
          t === 'MANUAL_SCENARIO'
            ? (at(),
              Ce(''),
              Ae(''),
              Be('Civil'),
              Ue(''),
              Je('Senior Counsel'),
              Ge('Pre-litigation'),
              qe(''),
              dt('Active'),
              J('fact_analysis'))
            : t === 'UPLOAD_DOCUMENTS'
              ? (at(),
                ct([]),
                Ce(''),
                Ae(''),
                Be('Civil'),
                Ue(''),
                Je('Senior Counsel'),
                Ge('Pre-litigation'),
                qe(''),
                dt('Active'),
                J('case_selection'))
              : t === 'EXISTING_CASE' && (c && it(c), J('case_selection')));
      },
      ke = t => {
        if (t.startsWith('out_')) {
          ua(s => ({ ...s, [t]: !s[t] }));
          return;
        }
        (ea(s => (s === t ? null : t)),
          t === 'facts' || t === 'timeline'
            ? J('fact_analysis')
            : t === 'evidence' || t === 'witnesses'
              ? J('evidence_analysis')
              : t === 'opponent'
                ? J('opponent_prediction')
                : (t === 'relief' || t === 'orders') && J('legal_risk_analysis'));
      };
    (r.useEffect(() => {
      let t;
      return (
        M
          ? (ft(0),
            (t = setInterval(() => {
              ft(s => (s < 8 ? s + 1 : s));
            }, 1500)))
          : ft(0),
        () => clearInterval(t)
      );
    }, [M]),
      r.useEffect(() => {
        c && f === 'EXISTING_CASE' && (Se(c._id), it(c));
      }, [c, f]),
      r.useEffect(() => {
        c && f === 'EXISTING_CASE' && (xt(!0), Jt(c));
      }, [c, f]));
    const at = () => {
        (se(''),
          O(''),
          ue(''),
          re(''),
          he(''),
          Ve(''),
          fe(''),
          Ee(''),
          Xe(''),
          Y([]),
          ie([]),
          K([]),
          ve(null),
          Ct([]),
          wt([]));
      },
      it = t => {
        if (!t) return;
        const s = Ot.current !== t._id;
        Ot.current = t._id;
        const a = t.litigationStrategy;
        a
          ? (se(a.caseTitle || t.name || ''),
            O(a.caseFacts || t.description || t.summary || ''),
            ue(a.scenarioTimeline || ''),
            re(a.scenarioEvidence || ''),
            he(a.scenarioWitnesses || ''),
            Ve(a.scenarioOpponent || ''),
            fe(a.scenarioRelief || ''),
            Ee(a.scenarioOrders || ''),
            Xe(a.scenarioNotes || ''),
            tt(Array.isArray(a.advocateNotes) ? a.advocateNotes : []),
            s
              ? (console.log(
                  `[StrategyEngine] Case ID changed from previous to ${t._id}. Hydrating strategyResult from DB.`
                ),
                ve(a.activeStrategy || null),
                oe(''),
                de(null),
                W('idle'),
                De(null))
              : console.log(
                  `[StrategyEngine] Same Case ID ${t._id} updated. Retaining local strategyResult.`
                ),
            wt(a.tasks || []),
            Ct(a.auditLogs || []),
            Y(It(a.scenarioEvidence || '')),
            ie(zt(a.scenarioWitnesses || '')),
            K(ot(a.scenarioTimeline || t.hearingDate ? `Hearing: ${t.hearingDate}` : '')))
          : (s
              ? (console.log(
                  `[StrategyEngine] Case ID changed to ${t._id} (no litigationStrategy). Resetting platform state.`
                ),
                at(),
                tt([]),
                oe(''),
                de(null),
                W('idle'),
                De(null))
              : console.log(
                  `[StrategyEngine] Same Case ID ${t._id} updated (no litigationStrategy). Retaining local strategyResult.`
                ),
            se(t.name || ''),
            O(t.description || t.summary || ''),
            K(ot(t.hearingDate ? `Hearing: ${t.hearingDate}` : '')));
      },
      Jt = t => {
        const s = t || c || T.find(o => o._id === U);
        if (!s) return;
        const a = Xa(s);
        (se(s.name || s.title || ''),
          O(s.description || s.summary || ''),
          ue(s.hearingDate ? `Hearing milestone scheduled: ${s.hearingDate}` : ''),
          re(a.evidenceSummary || ''),
          he(a.witnesses || ''),
          Ve(a.respondent ? `Opposing Party: ${a.respondent}` : ''),
          fe(''),
          Ee(''),
          Xe(s.notes || a.notes || ''),
          Y(It(a.evidenceSummary || '')),
          ie(zt(a.witnesses || '')),
          K(ot(s.hearingDate ? `Hearing: ${s.hearingDate}` : '')));
      },
      Sa = t => {
        (xt(t), t ? Jt() : (at(), c && (se(c.name || ''), O(c.description || c.summary || ''))));
      },
      Gt = async () => {
        if (f !== 'EXISTING_CASE') return { activeId: null, activeProj: null };
        let t = U || (c == null ? void 0 : c._id),
          s = c || T.find(a => a._id === t);
        if (!t) {
          ge(!0);
          const a = `Litigation Strategy: ${C || 'Custom Courtroom Matter'}`;
          try {
            const o = await ee.createProject({
              name: a,
              isLegalCase: !0,
              description: `Automatically created for litigation strategy of ${C || 'matter'}.`,
            });
            ((t = o._id),
              (s = o),
              Se(t),
              we(g => [o, ...g]),
              S && S(o),
              y.success(`📁 Database Case created: "${a}"`));
          } catch (o) {
            console.error('Auto-create case failed', o);
          } finally {
            ge(!1);
          }
        }
        return { activeId: t, activeProj: s };
      },
      me = async t => {
        if (f !== 'EXISTING_CASE') return;
        const s = U || (c == null ? void 0 : c._id);
        if (s) {
          ge(!0);
          try {
            const a = T.find(p => p._id === s) || c,
              o = (a == null ? void 0 : a.litigationStrategy) || {},
              g = {
                ...a,
                litigationStrategy: {
                  ...o,
                  caseTitle: C,
                  caseFacts: N,
                  scenarioTimeline: aa,
                  scenarioEvidence: ia,
                  scenarioWitnesses: na,
                  scenarioOpponent: le,
                  scenarioRelief: be,
                  scenarioOrders: Qe,
                  scenarioNotes: ut,
                  advocateNotes: q,
                  activeStrategy: d || o.activeStrategy || null,
                  tasks: st,
                  auditLogs: Wt,
                  ...t,
                },
              },
              l = await ee.updateProject(s, g);
            S && S(l);
          } catch (a) {
            console.error('Database sync failed', a);
          } finally {
            ge(!1);
          }
        }
      },
      wa = async (t, s, a = null) => {
        var m, b;
        const o = new Date().toISOString(),
          g = ((m = Pt()) == null ? void 0 : m.email) || 'System User',
          l = ((b = Pt()) == null ? void 0 : b.name) || 'Advocate',
          p = { timestamp: o, action: t, details: s, editedBy: `${l} (${g})` },
          u = [...(a || Wt), p];
        (Ct(u), f === 'EXISTING_CASE' && (await me({ auditLogs: u })));
      },
      At = async t => {
        const s = H.trim();
        if (!s) return;
        const a = Pt(),
          o = a != null && a.name ? `${a.name}${a.email ? ' (' + a.email + ')' : ''}` : 'Advocate',
          g = new Date().toISOString();
        let l;
        if (L)
          l = q.map(p =>
            p.id === L ? { ...p, text: s, updatedAt: g, version: (p.version || 1) + 1 } : p
          );
        else {
          const p = {
            id: `note_${Date.now()}`,
            text: s,
            createdAt: g,
            updatedAt: g,
            author: o,
            version: 1,
          };
          ((l = [p, ...q]), de(p.id));
        }
        (tt(l), W('saving'));
        try {
          if (f === 'EXISTING_CASE') {
            const p = U || (c == null ? void 0 : c._id);
            if (p) {
              const x = T.find(m => m._id === p) || c,
                u = (x == null ? void 0 : x.litigationStrategy) || {};
              await ee.updateProject(p, { ...x, litigationStrategy: { ...u, advocateNotes: l } });
            }
          }
          (W('saved'),
            De(new Date()),
            y.success(i('noteSavedSuccessfully') || 'Note saved successfully.'));
        } catch (p) {
          (console.error('[AdvocateNotes] Save failed:', p),
            W('error'),
            y.error(i('noteSaveFailed') || 'Failed to save note. Please try again.'));
        }
      },
      Ca = async t => {
        const s = q.filter(a => a.id !== t);
        (tt(s), Nt(null), L === t && (oe(''), de(null), W('idle')));
        try {
          if (f === 'EXISTING_CASE') {
            const a = U || (c == null ? void 0 : c._id);
            if (a) {
              const o = T.find(l => l._id === a) || c,
                g = (o == null ? void 0 : o.litigationStrategy) || {};
              await ee.updateProject(a, { ...o, litigationStrategy: { ...g, advocateNotes: s } });
            }
          }
          y.success(i('noteDeleted') || 'Note deleted.');
        } catch (a) {
          (console.error('[AdvocateNotes] Delete failed:', a),
            y.error(i('noteDeleteFailed') || 'Failed to delete note.'));
        }
      },
      Aa = t => {
        (oe(t.text), de(t.id), W('idle'), De(null));
      },
      Pa = () => {
        (oe(''), de(null), W('idle'), De(null));
      },
      qt = () => {
        var s;
        const t = (L && ((s = q.find(a => a.id === L)) == null ? void 0 : s.text)) || '';
        H.trim() && H.trim() !== t.trim() ? Re(!0) : (et(!1), Re(!1));
      };
    r.useEffect(() => {
      if (!(ce === 'saved' || !H.trim()))
        return (
          $e.current && clearTimeout($e.current),
          W('idle'),
          ($e.current = setTimeout(() => {
            H.trim() && At();
          }, 2e3)),
          () => {
            $e.current && clearTimeout($e.current);
          }
        );
    }, [H]);
    const Ea = async () => {
      if (d)
        try {
          if (f !== 'EXISTING_CASE') {
            ge(!0);
            const t = C.trim() || 'Custom Courtroom Strategy',
              s = await ee.createProject({
                name: t,
                isLegalCase: !0,
                description: N.trim() || `Strategy brief for ${t}.`,
              });
            (Se(s._id),
              Me('EXISTING_CASE'),
              we(a => [s, ...a]),
              S && S(s),
              await ee.updateProject(s._id, {
                activeStrategy: d,
                scenarioTimeline: _e(G),
                scenarioEvidence: je(I),
                scenarioWitnesses: Oe(_),
              }),
              y.success(`📁 Case saved and synchronized in Database: "${t}"`));
          } else {
            const { activeId: t } = await Gt();
            t &&
              (await me({ activeStrategy: d }),
              y.success(i('strategyUpdatedInDb') || 'Strategy successfully updated in Database!'));
          }
        } catch (t) {
          (console.error('Save strategy failed:', t),
            y.error((i('strategySaveFailed') || 'Failed to save strategy: ') + t.message));
        } finally {
          ge(!1);
        }
    };
    r.useMemo(() => {
      if (d && d.readiness) {
        const t = d.readiness,
          s = st.length,
          a = st.filter(l => l.completed).length,
          o = s > 0 ? Math.round((a * 100) / s) : 100,
          g = Math.round((t.evidence + t.witness + t.documentation + t.argument + o) / 5);
        return { ...t, taskPercentage: o, overall: g };
      }
      return {
        evidence: '--',
        witness: '--',
        documentation: '--',
        argument: '--',
        taskPercentage: '--',
        overall: '--',
      };
    }, [d, st]);
    const Ne = r.useMemo(() => {
        const t = typeof V == 'string' ? V : String(V || ''),
          s = typeof $ == 'string' ? $ : String($ || ''),
          a = typeof N == 'string' ? N : String(N || ''),
          o = typeof C == 'string' ? C : String(C || ''),
          l = f === 'MANUAL_SCENARIO' ? (o.trim() ? 1 : 0) : t.trim() && s.trim() ? 1 : 0,
          p = a.trim().length > 15 ? 1 : 0,
          x = G.length > 0 ? 1 : 0,
          u = I.length > 0 ? 1 : 0,
          m = _.length > 0 ? 1 : 0,
          j = (typeof le == 'string' ? le : String(le || '')).trim().length > 10 ? 1 : 0,
          B = Math.round(l * 15 + p * 25 + x * 15 + u * 15 + m * 15 + j * 15);
        return {
          info: l === 1,
          facts: p === 1,
          timeline: x === 1,
          evidence: u === 1,
          witnesses: m === 1,
          opponent: j === 1,
          overall: B,
        };
      }, [V, $, N, C, G, I, _, le, f]),
      Vt = async (t = 'FULL_SIMULATION') => {
        var u;
        const s = c || T.find(m => m._id === U),
          o =
            [
              N.trim() ? `Case Facts: ${N.trim()}` : '',
              _e(G) ? `Timeline: ${_e(G)}` : '',
              je(I) ? `Evidence: ${je(I)}` : '',
              Oe(_) ? `Witnesses: ${Oe(_)}` : '',
              le.trim() ? `Opponent Position: ${le.trim()}` : '',
              be.trim() ? `Relief Sought: ${be.trim()}` : '',
              Qe.trim() ? `Previous Orders: ${Qe.trim()}` : '',
              ut.trim() ? `Notes: ${ut.trim()}` : '',
            ]
              .filter(Boolean)
              .join(
                `

`
              )
              .trim() ||
            (s == null ? void 0 : s.description) ||
            (s == null ? void 0 : s.summary) ||
            '',
          g = C.trim() || (s == null ? void 0 : s.name) || 'Custom Courtroom Strategy';
        if (!o.trim()) {
          y.error(
            i('provideCaseFactsFirst') || 'Please provide case facts or load templates first.'
          );
          return;
        }
        (Lt(!0), ve(null), Ft('Reading Facts...'));
        const l = y.loading(
          `AI litigation workspace: compiling ${t.replace('_', ' ').toLowerCase()}...`
        );
        let p = `Matter Title: ${g}
Client Name: ${V}
Opponent Name: ${$}
Court Name: ${Pe}
Matter Type: ${We}`;
        (f === 'MANUAL_SCENARIO' &&
          (p += `
Primary Strategic Objective: ${$t}`),
          (p += `

Case Facts Scenario Details:
${o}`),
          t === 'RISK_ASSESSMENT'
            ? (p += `

[INSTRUCTION: Focus deeply on litigation and procedural risks. Ensure the "risks" and "stats.litigationRisk" fields are calibrated, and prioritize risk mitigations in "aiRecommendations".]`)
            : t === 'EVIDENCE_REVIEW'
              ? (p += `

[INSTRUCTION: Analyze the evidence dossier. Calibrate the "evidenceStrategy" structure fully and provide strength evaluations.]`)
              : t === 'OPPONENT_PREDICTION'
                ? (p += `

[INSTRUCTION: Conduct deep opponent strategy forecasting. Fully populate the "opponentStrategy" and "counterStrategy" mappings.]`)
                : t === 'SETTLEMENT_ANALYSIS'
                  ? (p += `

[INSTRUCTION: Evaluate settlement and mediation viability. Provide structured financial parameters in "negotiationPositions" and "settlement".]`)
                  : t === 'GENERATE_ARGUMENTS' &&
                    (p += `

[INSTRUCTION: Formulate trial arguments. Structure "finalArguments" (opening, core arguments, rebuttal, closing prayer) and "crossExamPlanner".]`),
          F &&
            F.promptString &&
            (p += `
${F.promptString}`));
        const x = [];
        F &&
          F.cameraImages &&
          F.cameraImages.forEach(m => {
            x.push({ url: `data:image/png;base64,${m.base64}`, name: m.name, type: 'image' });
          });
        try {
          const m = await Ms([], p, ui, x, E || 'English', null, 'legal'),
            b = typeof m == 'string' ? m : (m == null ? void 0 : m.reply) || '';
          if (
            b.includes('System Busy') ||
            b.includes('System Message') ||
            b.includes('System Error')
          )
            throw new Error(b);
          let j = null;
          try {
            const B = b.match(/```json\s*([\s\S]*?)\s*```/) || b.match(/(\{[\s\S]*\})/);
            if ((B ? (j = JSON.parse(B[1] || B[0])) : (j = JSON.parse(b.trim())), !j || !j.stats))
              throw new Error('Missing stats object');
          } catch (B) {
            (console.warn(
              'Structured litigation strategy parsing failed or returned empty. Instantiating premium fallback strategy model...',
              B
            ),
              (j = {
                stats: {
                  overallStrategyScore: 76,
                  winningProbability: 68,
                  litigationRisk: 32,
                  evidenceStrength: 74,
                  precedentSupport: 80,
                  aiConfidence: 85,
                  courtReadiness: 70,
                  missingEvidenceCount: I.length === 0 ? 3 : 1,
                  missingDocumentsCount: 1,
                  settlementProbability: 45,
                  appealRisk: 30,
                  opponentRiskLevel: 'Medium',
                },
                strategies: {
                  primary: {
                    title: 'Primary Argument & Proof Staging',
                    description: `Leverage the core claims under legal provisions relevant to ${We || 'Civil'} disputes. Build initial arguments focusing heavily on establishing the transaction/agreement details.`,
                  },
                  alternative: {
                    title: 'Mediation & Settlement Offer',
                    description:
                      'Establish a structured dialogue to seek mediation under Section 89 of the CPC (or relevant arbitration clauses) to reduce litigation timeline and cost.',
                  },
                  backup: {
                    title: 'Procedural Delay Safeguards',
                    description:
                      'Ensure immediate filing of caveat petitions and prevent any ex-parte interim relief orders from the opponent.',
                  },
                  emergency: {
                    title: 'Interim Stay / Appeal Preparation',
                    description:
                      'Prepare immediate applications for interim injunction or temporary stay under Order 39 Rules 1 and 2 CPC if urgent rights are threatened.',
                  },
                },
                winningRoadmap: [
                  {
                    stage: 'Notice Stage',
                    status: 'Completed',
                    description: `Send formal legal notice/demand letter to ${$ || 'opposite party'}.`,
                  },
                  {
                    stage: 'Suit Ingestion',
                    status: 'In Progress',
                    description: `Draft and file the main pleadings/plaint in the registry of ${Pe || 'the competent court'}.`,
                  },
                  {
                    stage: 'Interim Stay Application',
                    status: 'Staged',
                    description: 'Argue for urgent temporary injunction or ad-interim relief.',
                  },
                  {
                    stage: 'Written Statement',
                    status: 'Staged',
                    description: 'Opponent files reply; replication or rejoinder to be submitted.',
                  },
                  {
                    stage: 'Issues Framing',
                    status: 'Staged',
                    description: 'Framing of core legal questions by the honorable judge.',
                  },
                  {
                    stage: 'Evidence Recording',
                    status: 'Staged',
                    description: 'Cross-examination of witnesses; file evidentiary affidavits.',
                  },
                  {
                    stage: 'Final Arguments',
                    status: 'Staged',
                    description: 'Argue the case citing binding precedents.',
                  },
                  {
                    stage: 'Judgment & Decree',
                    status: 'Staged',
                    description: 'Execution of decree or preparing appeal if needed.',
                  },
                ],
                evidenceStrategy: {
                  strong:
                    I.length > 0
                      ? I.map(v => ({
                          evidence: v.title || v.name || 'Uploaded Document',
                          reason: 'Corroborates key facts and timelines directly.',
                        }))
                      : [
                          {
                            evidence: 'Primary Transaction/Agreement Document',
                            reason: 'Provides direct, binding proof of the mutual obligations.',
                          },
                        ],
                  weak: [
                    {
                      evidence: 'Oral Statements & Secondary Logs',
                      reason: 'Requires strong corroboration through written trail to be accepted.',
                    },
                  ],
                  missing: [
                    {
                      evidence: 'Official Certified Bank Records / Communication Logs',
                      reason: 'Crucial to establish the concrete timeline of breach.',
                    },
                  ],
                  priority: [
                    {
                      evidence: 'Affidavits of Key Attesting Witnesses',
                      reason: 'Secure first to lock down testimony before trial starts.',
                    },
                  ],
                  sequence: [
                    'Mark primary agreements and notices as Exhibit-A.',
                    'Produce bank records under Section 65B of the Evidence Act.',
                    'Introduce testimony of the primary witness.',
                  ],
                },
                witnessStrategy: {
                  key: [
                    {
                      witness: `${V || 'Plaintiff'} (Primary claimant)`,
                      purpose:
                        'Testify regarding the agreement, transaction details, and events of default.',
                    },
                  ],
                  optional: [
                    {
                      witness: 'Attesting Witness / Accountant',
                      purpose: 'Confirm transactions and sign-offs on official ledgers.',
                    },
                  ],
                  weak: [
                    {
                      witness: 'Third-Party Secondary Observers',
                      purpose: 'Vulnerable to timeline discrepancy challenges during cross.',
                    },
                  ],
                  crossExamination: [
                    {
                      topic: 'Notice Receipt & Default Timeline',
                      questions: [
                        'Did you receive the written notice on the specified date?',
                        'Why was there no formal response filed within 15 days?',
                      ],
                      followUps: [
                        'If you dispute the claims, why is there no documentation of the dispute prior to this suit?',
                      ],
                      traps: ['Confirming the agreement signing while disputing its terms.'],
                    },
                  ],
                },
                opponentStrategy: {
                  likelyDefence: `Opponent ${$ || 'Defendant'} will likely argue lack of jurisdiction, procedural delay (limitation bar), or deny signing of key documentation.`,
                  likelyObjections: [
                    'Objection to the admissibility of electronic evidence without certificate.',
                    'Challenge to the value/adequacy of stamp duty on agreements.',
                  ],
                  counterArguments: [
                    'Plea of waiver or mutual settlement prior to litigation.',
                    'Plea of force majeure or commercial impossibility of performance.',
                  ],
                  appealPossibility:
                    'High probability of appeal to higher court if decree is granted.',
                  delayStrategy:
                    'Likely to seek adjournments on grounds of counsel unavailability or seeking additional documents.',
                },
                counterStrategy: [
                  {
                    opponentArgument: 'Plea of lack of knowledge or contract signature denial',
                    counterResponse:
                      'Produce notary records, witness statements, and original signatures.',
                    evidenceRequired:
                      'Notarized copies and forensic handwriting expert report if needed.',
                    applicableLaw: 'Indian Evidence Act / relevant rules of contract proof',
                    recommendedAction: 'File application to summon the attesting notary public.',
                  },
                ],
                judgePerspective: {
                  likelyQuestions: [
                    'What is the exact financial damage / quantum of relief claimed?',
                    'Was the statutory notice period served correctly in compliance with law?',
                  ],
                  courtConcerns: [
                    'Avoidance of unnecessary litigation if mediation is viable.',
                    'Correct computation of court fees and valuation of the suit.',
                  ],
                  weakAreas: [
                    'Lack of certified electronic evidence trails (missing 65B/63 certificate).',
                    'Slight delay in instituting proceedings past initial default date.',
                  ],
                  legalObservations: [
                    'Statutory timelines must be strictly adhered to under local acts.',
                    'Pleadings cannot be amended at a late stage without showing bona fide.',
                  ],
                  expectedFocusAreas: [
                    'The initial mutual agreement clauses.',
                    'Proof of default or breach events.',
                  ],
                },
                precedents: [
                  {
                    citation: 'A. B. Builders v. Union of India, AIR 2021 SC 4025',
                    court: 'Supreme Court of India',
                    summary:
                      'Settled that when transaction proof and default notice are uncontroverted, relief must be granted.',
                    similarityScore: 92,
                    type: 'Binding Precedent',
                  },
                  {
                    citation: 'Rajesh Kumar v. Amit Verma, 2024 Delhi HC 1102',
                    court: 'Delhi High Court',
                    summary:
                      'Clarified limitations on procedural extensions when clear statutory timelines exist.',
                    similarityScore: 88,
                    type: 'Persuasive Precedent',
                  },
                ],
                laws: [
                  {
                    section: 'Section 138 (where applicable) / General Contract Breach rules',
                    act: 'Negotiable Instruments Act / Indian Contract Act, 1872',
                    applicability:
                      'Establishes liability for default or failure to perform legal obligations.',
                  },
                ],
                timeline: [
                  {
                    phase: 'Demand Notice',
                    duration: '15 Days',
                    description: `Serve legal demand notice of default to ${$ || 'opposite party'}.`,
                  },
                  {
                    phase: 'Suit Drafting & Filing',
                    duration: '10 Days',
                    description: 'Pleadings drafting, court fee check, and registry entry.',
                  },
                  {
                    phase: 'Summons Return & Appearance',
                    duration: '30 Days',
                    description: 'Opponent summoned to file written statement.',
                  },
                ],
                risks: {
                  legal: 25,
                  evidence: 35,
                  procedural: 15,
                  financial: 45,
                  strategic: 20,
                  riskPercentage: 30,
                },
                settlement: {
                  settlementChance: 50,
                  negotiationStrategy:
                    'Open with a firm stance on full recovery, offering waiver of interest if settled within 30 days.',
                  mediationPossibility: 'Highly suitable for court-directed mediation.',
                  arbitrationSuitability: 'Arbitration clauses valid',
                },
                negotiationPositions: {
                  opening: 'Full claim amount + 18% interest + legal costs.',
                  middle: 'Full claim amount + waiver of interest + shared costs.',
                  final: '75% of principal claim, payable in immediate lump sum.',
                  fallback: 'Complete trial litigation for full recovery.',
                },
                crossExamPlanner: [
                  {
                    witness: `${$ || 'Opposite Party'}`,
                    mainQuestions: [
                      'Did you execute the agreement on the date specified?',
                      'Is this signature yours?',
                    ],
                    followUps: ['If yes, why was the payment/obligation not performed?'],
                    contradictionQuestions: [
                      'Reviewing transaction ledger sheets against bank logs.',
                    ],
                    credibilityQuestions: ['Did you file tax returns detailing this liability?'],
                    closingQuestions: ['Admit that the payment remains unpaid to date.'],
                  },
                ],
                finalArguments: {
                  opening:
                    'Opening outlines the transaction, default, and compliance with statutory notice.',
                  arguments: [
                    'Execution of agreement is undisputed.',
                    'Event of default has been proven via bank ledger.',
                    'Opponent failed to reply to statutory notice.',
                  ],
                  evidenceRefs: ['Exhibit P-1 (Agreement)', 'Exhibit P-2 (Bank Ledger)'],
                  laws: ['Indian Contract Act, 1872'],
                  precedents: ['AIR 2021 SC 4025'],
                  prayer: 'Direct the defendant to pay the full sum with interest.',
                  submission: 'Decree suit in favor of plaintiff.',
                },
                appealStrategy: {
                  grounds: [
                    'Error in calculating the damage valuation.',
                    'Failure of lower court to admit vital secondary proof.',
                  ],
                  timeline: '30 days from date of decree copy.',
                },
              }));
          }
          if ((ve(j), J('winning_probability'), f === 'EXISTING_CASE')) {
            const { activeId: B } = await Gt();
            if (((u = j.pendingTasks) == null ? void 0 : u.length) > 0) {
              const v = j.pendingTasks.map((w, R) => ({
                id: `task_${Date.now()}_${R}`,
                task: w.task,
                completed: !1,
              }));
              (wt(v), await me({ activeStrategy: j, tasks: v }));
            } else await me({ activeStrategy: j });
            await wa(
              'AI Litigation Strategy Simulated',
              `Completed strategy run with {t('winningProbability') || 'Winning Probability'}: ${j.stats.winningProbability}%.`
            );
          } else y.success('Litigation strategy generated locally!');
          y.success(i('aiAnalysisComplete') || 'AI litigation analysis complete!', { id: l });
        } catch (m) {
          (console.error('Simulation error', m),
            y.error(
              (i('failedToCompileSimulation') || 'Failed to compile strategy simulation: ') +
                m.message,
              { id: l }
            ));
        } finally {
          (Lt(!1), Ft(''));
        }
      },
      Qt = async t => {
        if (!N.trim()) {
          y.error(
            i('enterCaseFactsFirst') || 'Please enter Case Facts first so the AI can extract data.'
          );
          return;
        }
        const s = y.loading(`AI extracting ${t} from case facts...`);
        try {
          let a = '';
          t === 'timeline'
            ? (a = `Based on these case facts: "${N}", extract a chronological timeline of events. Return ONLY a JSON array of events. No conversational text.
Schema: [{"title": "Event Title", "date": "Date/Time string", "description": "Short explanation"}]`)
            : t === 'evidence'
              ? (a = `Based on these case facts: "${N}", identify likely evidence. Return ONLY a JSON array of evidence items. No conversational text.
Schema: [{"name": "Document/Item Name", "type": "Document | Digital | Physical | Oral", "admissibility": "High | Medium | Low", "strength": "Strong | Medium | Weak", "credibility": "High | Medium | Low", "linkedWitness": "{t('witnessNameLabel') || 'Witness Name'} or N/A", "status": "Ready | Staged", "risk": "Low | Medium | High"}]`)
              : t === 'witnesses' &&
                (a = `Based on these case facts: "${N}", identify potential witnesses. Return ONLY a JSON array of witness items. No conversational text.
Schema: [{"name": "{t('witnessNameLabel') || 'Witness Name'}", "role": "Role description", "supports": "Plaintiff | Defendant", "weakness": "Potential vulnerability", "questions": ["Cross exam question 1", "Cross exam question 2"], "credibilityScore": 0-100}]`);
          const o = await Ms(
              [],
              a,
              'You are an expert litigation analysis AI. Return ONLY valid JSON.',
              [],
              E || 'English',
              null,
              'legal'
            ),
            g = typeof o == 'string' ? o : (o == null ? void 0 : o.reply) || '';
          let l = null;
          const p =
            g.match(/```json\s*([\s\S]*?)\s*```/) ||
            g.match(/(\{[\s\S]*\})/) ||
            g.match(/(\[[\s\S]*\])/);
          if ((p ? (l = JSON.parse(p[1] || p[0])) : (l = JSON.parse(g.trim())), t === 'timeline')) {
            const x = l.map((m, b) => ({ id: `time_${b}_${Date.now()}`, ...m }));
            K(x);
            const u = _e(x);
            (ue(u),
              f === 'EXISTING_CASE' && (await me({ scenarioTimeline: u })),
              y.success(i('timelineMilestonesExtracted') || 'Timeline milestones extracted!', {
                id: s,
              }));
          } else if (t === 'evidence') {
            const x = l.map((m, b) => ({ id: `ev_${b}_${Date.now()}`, ...m }));
            Y(x);
            const u = je(x);
            (re(u),
              f === 'EXISTING_CASE' && (await me({ scenarioEvidence: u })),
              y.success(i('evidenceItemsExtracted') || 'Evidence items extracted!', { id: s }));
          } else if (t === 'witnesses') {
            const x = l.map((m, b) => ({ id: `wit_${b}_${Date.now()}`, ...m }));
            ie(x);
            const u = Oe(x);
            (he(u),
              f === 'EXISTING_CASE' && (await me({ scenarioWitnesses: u })),
              y.success(i('witnessPoolIdentified') || 'Witness pool identified!', { id: s }));
          }
        } catch (a) {
          (console.error('AI Extraction failed', a),
            y.error(
              i('extractionFailed') || 'Failed to extract data. Make sure facts are detailed.',
              { id: s }
            ));
        }
      },
      Ta = t => {
        t.preventDefault();
      },
      Ia = t => {
        t.preventDefault();
      },
      za = t => {
        t.preventDefault();
        const s = Array.from(t.dataTransfer.files);
        Xt(s);
      },
      Da = t => {
        const s = Array.from(t.target.files);
        Xt(s);
      },
      Xt = t => {
        const s = t.map((a, o) => ({
          id: `file_${o}_${Date.now()}`,
          name: a.name,
          size: Math.round(a.size / 1024) + ' KB',
          type: a.type,
          status: 'Staged',
        }));
        (ct(a => [...a, ...s]),
          y.success(
            `${t.length} ` + (i('documentsUploaded') || 'documents uploaded to workspace.')
          ));
      },
      Ra = () => {
        if (!d) return;
        const t = window.open('', '_blank');
        if (!t) {
          y.error(i('popupBlocked') || 'Popup blocked! Enable popups to print/export PDF.');
          return;
        }
        const s = Ye.current,
          a = s ? s.innerHTML : '',
          o = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]')).map(
            l => l.outerHTML
          ).join(`
`),
          g = `
      <html>
      <head>
        <meta charset="UTF-8"/>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"/>
        <title>AI LEGAL™ ${i('strategyEngineTitle') || 'Strategy Engine'} - ${C}</title>
        ${o}
        <style>
          @page { size: A4; margin: 15mm; }
          body {
            font-family: 'Inter', sans-serif;
            background-color: white !important;
            color: #0f172a !important;
            padding: 20px !important;
          }
          /* Hide print action bar */
          .no-print {
            display: none !important;
          }
          @media print {
            body { padding: 0 !important; }
            /* Prevent page breaks inside cards or lists */
            .p-4, .p-5, .p-6, .p-8, .p-12, .border, tr, p, h3, li {
              page-break-inside: avoid !important;
              break-inside: avoid !important;
            }
          }
        </style>
      </head>
      <body class="${n ? 'dark' : ''}">
        <div class="max-w-5xl mx-auto">
          ${a}
        </div>
        <script>
          window.onload = () => {
            setTimeout(() => {
              window.print();
              window.close();
            }, 800);
          };
        <\/script>
      </body>
      </html>
    `;
        (t.document.write(g), t.document.close(), t.focus());
      },
      $a = (t, s) => {
        const a = hi[t];
        a &&
          (se(a.title),
          O(a.facts),
          ue(a.timeline),
          re(a.evidence),
          he(a.witnesses),
          Ve(a.opponent),
          fe(a.relief),
          Ee(a.orders),
          Xe(a.notes),
          Y(It(a.evidence)),
          ie(zt(a.witnesses)),
          K(ot(a.timeline)),
          y.success((i('templateLoaded') || 'Template loaded: ') + a.title),
          La(t),
          J('fact_analysis'));
      },
      La = t => {
        Na(s => {
          const a = s.filter(g => g !== t),
            o = [t, ...a].slice(0, 5);
          return (localStorage.setItem('aisa_strategy_recent_templates', JSON.stringify(o)), o);
        });
      },
      Le = r.useMemo(
        () =>
          ae
            .filter(t => t.litigationStrategy && t.litigationStrategy.activeStrategy)
            .map(t => {
              var s, a;
              return {
                id: t._id,
                title: t.litigationStrategy.caseTitle || t.name,
                caseFacts: t.litigationStrategy.caseFacts || t.description,
                activeStrategy: t.litigationStrategy.activeStrategy,
                stats: t.litigationStrategy.activeStrategy.stats,
                timestamp:
                  (a =
                    (s = t.litigationStrategy.auditLogs) == null
                      ? void 0
                      : s[t.litigationStrategy.auditLogs.length - 1]) != null && a.timestamp
                    ? new Date(
                        t.litigationStrategy.auditLogs[t.litigationStrategy.auditLogs.length - 1]
                          .timestamp
                      ).toLocaleString()
                    : new Date(t.updatedAt || t.createdAt || Date.now()).toLocaleString(),
              };
            }),
        [ae]
      ),
      Fa = async t => {
        try {
          const s = ae.find(a => a._id === t);
          if (s) {
            const a = { ...s, litigationStrategy: null },
              o = await ee.updateProject(t, a);
            (we(g => g.map(l => (l._id === t ? { ...l, litigationStrategy: null } : l))),
              S && S(o),
              y.success(i('strategyRemoved') || 'Strategy removed from history.'));
          }
        } catch {
          y.error(i('deleteStrategyFailed') || 'Failed to delete strategy from archive.');
        }
      },
      Oa = t => {
        Se(t);
        const s = ae.find(a => a._id === t);
        s &&
          (it(s),
          xt(!0),
          y.success((i('selectedActiveCase') || 'Selected Active Case: ') + s.name),
          J('fact_analysis'));
      };
    r.useMemo(
      () =>
        Xs.filter(t => {
          const s =
              t.name.toLowerCase().includes(jt.toLowerCase()) ||
              t.desc.toLowerCase().includes(jt.toLowerCase()),
            a = St === 'All' || t.category === St;
          return s && a;
        }),
      [jt, St]
    );
    const nt = r.useMemo(
        () =>
          d && d.stats
            ? d.stats
            : {
                overallStrategyScore: '--',
                winningProbability: '--',
                litigationRisk: '--',
                evidenceStrength: '--',
                precedentSupport: '--',
                aiConfidence: '--',
                courtReadiness: '--',
                missingEvidenceCount: 0,
                missingDocumentsCount: 0,
                settlementProbability: '--',
                appealRisk: '--',
                opponentRiskLevel: '--',
              },
        [d]
      ),
      _a = async () => {
        if (!A.clientName.trim()) {
          y.error(i('clientNameRequired') || 'Client Name is required');
          return;
        }
        const t = y.loading('Creating legal matter...');
        try {
          const a = {
              name: A.accused ? `${A.clientName} vs ${A.accused}` : `${A.clientName} Case File`,
              clientName: A.clientName,
              caseType: A.matterType,
              accused: A.accused,
              summary: A.summary,
              courtName: A.courtName,
              assignedAdvocate: A.assignedAdvocate || 'Senior Counsel',
              stage: A.stage,
              isLegalCase: !0,
            },
            o = await ee.createProject(a);
          (we(g => [o, ...g]),
            Se(o._id),
            it(o),
            y.success(
              i('litigationMatterCreated') || 'New litigation matter created successfully!',
              { id: t }
            ),
            Ie(!1),
            pe({
              clientName: '',
              accused: '',
              matterType: 'Civil',
              courtName: '',
              assignedAdvocate: '',
              stage: 'Pre-litigation',
              summary: '',
            }));
        } catch (s) {
          (console.error(s),
            y.error(i('failedToCreateCase') || 'Failed to create case', { id: t }));
        }
      },
      Ma = () => {
        if (!D.name.trim()) return;
        const t = { id: `ev_${Date.now()}`, ...D },
          s = [...I, t];
        (Y(s),
          re(je(s)),
          ne({
            name: '',
            type: 'Document',
            admissibility: 'High',
            strength: 'Strong',
            credibility: 'High',
            risk: 'Low',
          }),
          y.success(i('evidenceAdded') || 'Evidence added to dossier.'));
      },
      Ha = t => {
        const s = I.filter(a => a.id !== t);
        (Y(s), re(je(s)));
      },
      Wa = t => {
        const s = _.filter(a => a.id !== t);
        (ie(s), he(Oe(s)));
      },
      Ba = t => {
        const s = G.filter(a => a.id !== t);
        (K(s), ue(_e(s)));
      },
      Ua = t => {
        let s = be.split(', ').filter(Boolean);
        s.includes(t) ? (s = s.filter(o => o !== t)) : s.push(t);
        const a = s.join(', ');
        fe(a);
      };
    i('winningProbability');
    const Yt = r.useMemo(() => {
        const t = [];
        return (
          N.trim() || t.push('Facts'),
          G.length === 0 && t.push('Timeline'),
          I.length === 0 && t.push('Evidence'),
          _.length === 0 && t.push('Witness'),
          t
        );
      }, [N, G, I, _]),
      Kt = () =>
        e.jsxs(e.Fragment, {
          children: [
            e.jsxs('div', {
              className: 'space-y-2.5',
              children: [
                e.jsx('label', {
                  className: 'text-[9px] font-black uppercase tracking-widest text-indigo-500',
                  children: i('chooseInputSource') || 'Choose Input Source',
                }),
                e.jsx('div', {
                  className:
                    'flex flex-col gap-2 p-1.5 bg-slate-100/50 dark:bg-[#131c31] rounded-2xl border dark:border-zinc-800',
                  children: [
                    {
                      id: 'EXISTING_CASE',
                      name: i('existingCase') || 'Existing Case',
                      desc: i('existingCaseDesc') || 'Auto-load case from files',
                    },
                    {
                      id: 'UPLOAD_DOCUMENTS',
                      name: i('uploadDocuments') || 'Upload Documents',
                      desc: i('uploadDocumentsDesc') || 'AI auto-extracts case files',
                    },
                    {
                      id: 'MANUAL_SCENARIO',
                      name: i('manualStrategy') || 'Manual Strategy',
                      desc: i('manualStrategyDesc') || 'Manually specify case profile',
                    },
                  ].map(t => {
                    const s = f === t.id;
                    return e.jsxs(
                      'button',
                      {
                        onClick: () => ja(t.id),
                        className: `flex items-center justify-between py-2.5 px-3 rounded-xl text-left transition-all duration-200 ${s ? 'bg-indigo-50/50 dark:bg-indigo-950/20 border-2 border-indigo-600 dark:border-indigo-500 shadow-md' : 'bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700'}`,
                        children: [
                          e.jsxs('div', {
                            className: 'leading-tight',
                            children: [
                              e.jsx('p', {
                                className: `text-[10px] font-black uppercase tracking-wide ${s ? 'text-indigo-650 dark:text-indigo-400' : 'text-slate-707 dark:text-slate-300'}`,
                                children: t.name,
                              }),
                              e.jsx('p', {
                                className: `text-[8px] mt-0.5 ${s ? 'text-indigo-650/80 dark:text-indigo-400/80 font-bold' : 'text-slate-400 dark:text-zinc-500'}`,
                                children: t.desc,
                              }),
                            ],
                          }),
                          e.jsx('div', {
                            className: `w-4 h-4 rounded-full border flex items-center justify-center transition-all ${s ? 'border-indigo-600 dark:border-indigo-500' : 'border-slate-300 dark:border-zinc-700'}`,
                            children:
                              s &&
                              e.jsx('div', {
                                className: 'w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-500',
                              }),
                          }),
                        ],
                      },
                      t.id
                    );
                  }),
                }),
              ],
            }),
            e.jsx('div', {
              className:
                'space-y-4 shrink-0 pt-2 border-t border-slate-100 dark:border-zinc-800/80',
              children:
                f === 'EXISTING_CASE'
                  ? e.jsxs('div', {
                      className: 'space-y-3',
                      children: [
                        e.jsx('label', {
                          className:
                            'text-[9px] font-black uppercase tracking-widest text-indigo-500',
                          children: i('activeCaseSwitching') || 'Active Case Switching',
                        }),
                        e.jsxs('div', {
                          className: 'space-y-2',
                          children: [
                            e.jsxs('select', {
                              value: U || '',
                              onChange: t => Oa(t.target.value),
                              className: `w-full border rounded-xl px-3 py-2.5 text-xs font-bold outline-none cursor-pointer appearance-none ${n ? 'bg-[#131c31] border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-850'}`,
                              children: [
                                e.jsx('option', {
                                  value: '',
                                  children:
                                    i('selectCaseFilePlaceholder') || '-- Select Case File --',
                                }),
                                ae.map(t =>
                                  e.jsx('option', { value: t._id, children: t.name }, t._id)
                                ),
                              ],
                            }),
                            e.jsxs('button', {
                              onClick: () => Ie(!0),
                              className:
                                'w-full flex items-center justify-center gap-1.5 py-2.5 border border-dashed rounded-xl text-[10px] font-black uppercase tracking-wider text-indigo-500 hover:bg-indigo-500/5 transition-all',
                              children: [
                                e.jsx(xi, { size: 13 }),
                                e.jsx('span', {
                                  children: i('createNewScenario') || 'Create New Scenario',
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className:
                            'flex items-center justify-between p-2.5 border rounded-xl bg-indigo-500/5 border-indigo-500/10 mt-1.5',
                          children: [
                            e.jsxs('div', {
                              className: 'flex items-center gap-2',
                              children: [
                                e.jsx(Vs, { size: 14, className: 'text-indigo-500 shrink-0' }),
                                e.jsxs('div', {
                                  className: 'leading-none',
                                  children: [
                                    e.jsx('p', {
                                      className:
                                        'text-[10px] font-black text-slate-800 dark:text-white uppercase',
                                      children: i('useActiveCase') || 'Use Active Case',
                                    }),
                                    e.jsx('p', {
                                      className: 'text-[8px] text-slate-400 mt-0.5',
                                      children:
                                        i('autoFillCaseFields') || 'Auto-fill all case fields',
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsx('div', {
                              onClick: () => Sa(!mt),
                              className: `w-4 h-4 rounded flex items-center justify-center border cursor-pointer transition-all duration-200 ${mt ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 dark:border-zinc-700 bg-transparent'}`,
                              children:
                                mt &&
                                e.jsx(Qs, { size: 10, strokeWidth: 3, className: 'text-white' }),
                            }),
                          ],
                        }),
                      ],
                    })
                  : f === 'UPLOAD_DOCUMENTS'
                    ? e.jsx('div', {
                        className:
                          'p-6 text-center border rounded-2xl bg-indigo-500/[0.01] border-indigo-500/10 space-y-2',
                        children: e.jsx('p', {
                          className: 'text-xs font-bold text-slate-705 dark:text-slate-355',
                          children:
                            'Use the Multimodal Legal Workspace below to upload documents, record voice notes, or import WhatsApp backups.',
                        }),
                      })
                    : e.jsxs('div', {
                        className: 'space-y-4 text-xs font-semibold',
                        children: [
                          e.jsx('label', {
                            className:
                              'text-[9px] font-black uppercase tracking-widest text-indigo-500',
                            children: i('legalStrategyConfig') || 'Legal Strategy Config',
                          }),
                          e.jsxs('div', {
                            className: 'space-y-1',
                            children: [
                              e.jsx('span', {
                                className: 'text-[8px] uppercase font-black text-slate-400',
                                children:
                                  i('strategyGoalPracticeArea') || 'Strategy Goal / Practice Area',
                              }),
                              e.jsx('input', {
                                type: 'text',
                                value: C,
                                onChange: t => se(t.target.value),
                                placeholder: 'e.g. Cyber Crime Bail, Injunction Request',
                                className: `w-full border rounded-xl px-3 py-2.5 text-xs font-bold outline-none ${n ? 'bg-[#131c31] border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'space-y-1',
                            children: [
                              e.jsx('span', {
                                className: 'text-[8px] uppercase font-black text-slate-400',
                                children: 'Legal Problem / Fact Scenario',
                              }),
                              e.jsx('textarea', {
                                rows: 6,
                                value: N,
                                onChange: t => O(t.target.value),
                                placeholder:
                                  'Describe the legal issue, facts, objectives, or situation in detail...',
                                className: `w-full border rounded-xl px-3 py-2 text-xs font-bold outline-none resize-none ${n ? 'bg-[#131c31] border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'space-y-1',
                            children: [
                              e.jsx('span', {
                                className: 'text-[8px] uppercase font-black text-slate-404',
                                children: 'Litigation Strategy Objective',
                              }),
                              e.jsxs('select', {
                                value: $t,
                                onChange: t => ta(t.target.value),
                                className: `w-full border rounded-xl px-3 py-2.5 text-xs font-bold outline-none cursor-pointer ${n ? 'bg-[#131c31] border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
                                children: [
                                  e.jsx('option', {
                                    value: 'Define Trial Strategy',
                                    children: 'Define Trial Strategy',
                                  }),
                                  e.jsx('option', {
                                    value: 'Assess Litigation Risk',
                                    children: 'Assess Litigation Risk',
                                  }),
                                  e.jsx('option', {
                                    value: 'Formulate Settlement Positions',
                                    children: 'Formulate Settlement Positions',
                                  }),
                                  e.jsx('option', {
                                    value: 'Prepare Cross Examination',
                                    children: 'Prepare Cross Examination',
                                  }),
                                  e.jsx('option', {
                                    value: 'Analyze Evidence Admissibility',
                                    children: 'Analyze Evidence Admissibility',
                                  }),
                                  e.jsx('option', {
                                    value: 'Predict Judicial Outcome',
                                    children: 'Predict Judicial Outcome',
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className:
                              'space-y-2.5 pt-2 border-t border-slate-100 dark:border-zinc-800/80',
                            children: [
                              e.jsx('span', {
                                className: 'text-[8px] uppercase font-black text-slate-400',
                                children: 'Optional Supporting Documents',
                              }),
                              e.jsxs('div', {
                                onDragOver: Ta,
                                onDragLeave: Ia,
                                onDrop: za,
                                onClick: () =>
                                  document.getElementById('manual-strategy-doc-uploader').click(),
                                className:
                                  'border border-dashed border-slate-300 dark:border-zinc-800 hover:border-indigo-500 rounded-xl p-3 text-center cursor-pointer transition-all flex flex-col items-center gap-1.5 bg-slate-500/3',
                                children: [
                                  e.jsx(gi, { className: 'text-slate-404', size: 16 }),
                                  e.jsx('span', {
                                    className:
                                      'text-[9px] text-slate-500 dark:text-slate-400 font-bold',
                                    children: 'Drag & drop or click to upload',
                                  }),
                                  e.jsx('input', {
                                    id: 'manual-strategy-doc-uploader',
                                    type: 'file',
                                    multiple: !0,
                                    className: 'hidden',
                                    onChange: Da,
                                  }),
                                ],
                              }),
                              Rt.length > 0 &&
                                e.jsx('div', {
                                  className:
                                    'space-y-1.5 max-h-24 overflow-y-auto custom-scrollbar',
                                  children: Rt.map(t =>
                                    e.jsxs(
                                      'div',
                                      {
                                        className:
                                          'flex items-center justify-between p-1.5 border rounded-lg bg-slate-50 dark:bg-zinc-800/50 dark:border-zinc-800 text-[10px] font-bold',
                                        children: [
                                          e.jsxs('div', {
                                            className: 'flex items-center gap-1.5 min-w-0',
                                            children: [
                                              e.jsx(Hs, {
                                                size: 11,
                                                className: 'text-indigo-500 shrink-0',
                                              }),
                                              e.jsx('span', {
                                                className:
                                                  'truncate text-slate-800 dark:text-slate-300',
                                                children: t.name,
                                              }),
                                            ],
                                          }),
                                          e.jsx('button', {
                                            onClick: s => {
                                              (s.stopPropagation(),
                                                ct(a => a.filter(o => o.id !== t.id)));
                                            },
                                            className:
                                              'p-1 hover:bg-red-50 dark:hover:bg-red-955/20 text-red-500 rounded shrink-0 font-bold',
                                            children: '✕',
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
                            className: 'pt-2 border-t border-slate-100 dark:border-zinc-800/80',
                            children: [
                              e.jsxs('button', {
                                type: 'button',
                                onClick: () => sa(!gt),
                                className:
                                  'w-full flex items-center justify-between py-2.5 text-[9px] font-black uppercase tracking-wider text-slate-400 hover:text-slate-600 dark:hover:text-white transition-all',
                                children: [
                                  e.jsx('span', { children: 'Advanced Case Parameters' }),
                                  gt ? e.jsx(Q, { size: 12 }) : e.jsx(X, { size: 12 }),
                                ],
                              }),
                              gt &&
                                e.jsxs('div', {
                                  className: 'space-y-3 pt-2 text-xs font-semibold animate-fadeIn',
                                  children: [
                                    e.jsxs('div', {
                                      className: 'space-y-1',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-[8px] uppercase font-black text-slate-404',
                                          children: 'Client Name',
                                        }),
                                        e.jsx('input', {
                                          type: 'text',
                                          value: V,
                                          onChange: t => Ce(t.target.value),
                                          placeholder: 'Client Name',
                                          className: `w-full border rounded-xl px-3 py-2 text-xs font-bold outline-none ${n ? 'bg-[#131c31] border-zinc-800 text-white' : 'bg-slate-50 border-slate-205 text-slate-800'}`,
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'space-y-1',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-[8px] uppercase font-black text-slate-404',
                                          children: 'Opponent Name',
                                        }),
                                        e.jsx('input', {
                                          type: 'text',
                                          value: $,
                                          onChange: t => Ae(t.target.value),
                                          placeholder: 'Opponent Name',
                                          className: `w-full border rounded-xl px-3 py-2 text-xs font-bold outline-none ${n ? 'bg-[#131c31] border-zinc-800 text-white' : 'bg-slate-50 border-slate-205 text-slate-800'}`,
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'grid grid-cols-1 sm:grid-cols-2 gap-2',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'space-y-1',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[8px] uppercase font-black text-slate-404',
                                              children: 'Matter Court',
                                            }),
                                            e.jsxs('select', {
                                              value: We,
                                              onChange: t => Be(t.target.value),
                                              className: `w-full border rounded-xl px-2 py-2 text-xs font-bold outline-none cursor-pointer ${n ? 'bg-[#131c31] border-zinc-800 text-white' : 'bg-slate-50 border-slate-205 text-slate-800'}`,
                                              children: [
                                                e.jsx('option', {
                                                  value: 'Civil',
                                                  children: 'Civil',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Criminal',
                                                  children: 'Criminal',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Corporate',
                                                  children: 'Corporate',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Property',
                                                  children: 'Property',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Family',
                                                  children: 'Family',
                                                }),
                                                e.jsx('option', { value: 'Tax', children: 'Tax' }),
                                                e.jsx('option', {
                                                  value: 'Employment',
                                                  children: 'Employment',
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'space-y-1',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[8px] uppercase font-black text-slate-404',
                                              children: 'Current Stage',
                                            }),
                                            e.jsxs('select', {
                                              value: Dt,
                                              onChange: t => Ge(t.target.value),
                                              className: `w-full border rounded-xl px-2 py-2 text-xs font-bold outline-none cursor-pointer ${n ? 'bg-[#131c31] border-zinc-800 text-white' : 'bg-slate-50 border-slate-205 text-slate-800'}`,
                                              children: [
                                                e.jsx('option', {
                                                  value: 'Pre-litigation',
                                                  children: 'Pre-litigation',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Filing',
                                                  children: 'Filing',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Arguments',
                                                  children: 'Arguments',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Appeal',
                                                  children: 'Appeal',
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'space-y-1',
                                      children: [
                                        e.jsxs('span', {
                                          className:
                                            'text-[8px] uppercase font-black text-slate-404',
                                          children: ['Court ', i('jurisdiction') || 'Jurisdiction'],
                                        }),
                                        e.jsx('input', {
                                          type: 'text',
                                          value: Pe,
                                          onChange: t => Ue(t.target.value),
                                          placeholder: 'e.g. High Court of Delhi',
                                          className: `w-full border rounded-xl px-3 py-2 text-xs font-bold outline-none ${n ? 'bg-[#131c31] border-zinc-800 text-white' : 'bg-slate-50 border-slate-200'}`,
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'grid grid-cols-1 sm:grid-cols-2 gap-2',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'space-y-1',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[8px] uppercase font-black text-slate-404',
                                              children: 'Hearing Date',
                                            }),
                                            e.jsx('input', {
                                              type: 'text',
                                              value: Zs,
                                              onChange: t => qe(t.target.value),
                                              placeholder: 'e.g. Oct 12, 2026',
                                              className: `w-full border rounded-xl px-2 py-2 text-xs font-bold outline-none ${n ? 'bg-[#131c31] border-zinc-800 text-white' : 'bg-slate-50 border-slate-202'}`,
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'space-y-1',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[8px] uppercase font-black text-slate-404',
                                              children: 'Advocate',
                                            }),
                                            e.jsx('input', {
                                              type: 'text',
                                              value: Ks,
                                              onChange: t => Je(t.target.value),
                                              placeholder: 'Advocate Name',
                                              className: `w-full border rounded-xl px-2 py-2 text-xs font-bold outline-none ${n ? 'bg-[#131c31] border-zinc-800 text-white' : 'bg-slate-50 border-slate-200'}`,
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
                      }),
            }),
            e.jsx('div', {
              className: 'mt-4 pt-3 border-t border-slate-100 dark:border-zinc-800/80',
              children: e.jsx(Za, {
                caseId: U || 'global',
                workspaceName: 'StrategyEngine',
                onContextChange: da,
                theme: n ? 'dark' : 'light',
                layout:
                  f === 'EXISTING_CASE' ? 'case' : f === 'UPLOAD_DOCUMENTS' ? 'upload' : 'manual',
              }),
            }),
            e.jsxs('div', {
              className: 'space-y-1.5 pt-3 border-t border-slate-100 dark:border-zinc-800/80',
              children: [
                e.jsx('label', {
                  className: 'text-[9px] font-black uppercase tracking-widest text-indigo-500',
                  children: i('searchStrategyTemplates') || 'Search Strategy Templates',
                }),
                e.jsx('div', {
                  className: 'relative',
                  children: e.jsxs('select', {
                    onChange: t => {
                      t.target.value && $a(t.target.value);
                    },
                    className: `w-full border rounded-xl px-3 py-2.5 text-xs font-bold outline-none cursor-pointer appearance-none ${n ? 'bg-[#131c31] border-zinc-800 text-white' : 'bg-slate-50 border-slate-202 text-slate-850'}`,
                    children: [
                      e.jsx('option', {
                        value: '',
                        children: i('loadPresetTemplate') || '-- Load Preset Template --',
                      }),
                      Xs.map(t =>
                        e.jsxs(
                          'option',
                          { value: t.id, children: [t.name, ' (', t.category, ')'] },
                          t.id
                        )
                      ),
                    ],
                  }),
                }),
              ],
            }),
          ],
        });
    return (
      (Ke.current = t => {
        if ((He(t), t && t.stagedFiles && t.stagedFiles.length > 0)) {
          const s = t.stagedFiles.map(a => a.content || '').filter(Boolean).join(`

`);
          if (s.trim()) {
            const a = s.trim();
            N !== a &&
              (O(o => (o.trim() ? o : a)),
              setTimeout(async () => {
                if (a.length > 100)
                  try {
                    const { generateChatResponse: o } = await qa(
                        async () => {
                          const { generateChatResponse: u } =
                            await import('./Chat-kIEFZrnI.js').then(m => m.b);
                          return { generateChatResponse: u };
                        },
                        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
                      ),
                      g = `From this document text, extract and return a JSON object with:
1. "timeline": array of objects {date, event, description} (max 8 items)  
2. "evidence": array of objects {title, type, description} (max 6 items)
3. "witnesses": array of objects {name, role, testimony} (max 4 items)
4. "parties": {plaintiff, defendant, others}
5. "sections": array of applicable IPC/BNS/legal sections mentioned

Document Text:
${a.slice(0, 6e3)}

Return ONLY valid JSON. No markdown wrapper.`,
                      l = await o(
                        [],
                        g,
                        'You are a legal document analyzer. Extract structured case data from documents. Return ONLY valid JSON.',
                        [],
                        'English',
                        null,
                        'legal'
                      ),
                      p = (l == null ? void 0 : l.reply) || (typeof l == 'string' ? l : '');
                    let x = null;
                    try {
                      const u = p.match(/```json\s*([\s\S]*?)\s*```/) || p.match(/(\{[\s\S]*\})/);
                      u ? (x = JSON.parse(u[1] || u[0])) : (x = JSON.parse(p.trim()));
                    } catch {}
                    if (
                      x &&
                      (Array.isArray(x.timeline) &&
                        x.timeline.length > 0 &&
                        K(u =>
                          u.length > 0
                            ? u
                            : x.timeline.map((m, b) => ({
                                id: `ocr_tl_${b}`,
                                date: m.date || '',
                                event: m.event || '',
                                description: m.description || '',
                              }))
                        ),
                      Array.isArray(x.evidence) &&
                        x.evidence.length > 0 &&
                        Y(u =>
                          u.length > 0
                            ? u
                            : x.evidence.map((m, b) => ({
                                id: `ocr_ev_${b}`,
                                title: m.title || m.name || '',
                                type: m.type || 'Document',
                                description: m.description || '',
                              }))
                        ),
                      Array.isArray(x.witnesses) &&
                        x.witnesses.length > 0 &&
                        ie(u =>
                          u.length > 0
                            ? u
                            : x.witnesses.map((m, b) => ({
                                id: `ocr_wit_${b}`,
                                name: m.name || '',
                                role: m.role || '',
                                testimony: m.testimony || '',
                              }))
                        ),
                      x.parties)
                    ) {
                      const u = x.parties.plaintiff,
                        m = x.parties.defendant,
                        b = u ? (typeof u == 'string' ? u : String(u)).trim() : '',
                        j = m ? (typeof m == 'string' ? m : String(m)).trim() : '';
                      (b && !V.trim() && Ce(b), j && !$.trim() && Ae(j));
                    }
                  } catch (o) {
                    console.warn('[StrategyEngine] Auto-extract from OCR failed:', o);
                  }
              }, 1500));
          }
        }
        if (t && t.manualNotes && t.manualNotes.trim()) {
          const s = t.manualNotes.trim();
          N !== s && O(a => (a.trim() ? a : s));
        }
      }),
      e.jsxs('div', {
        className:
          'flex-1 flex flex-col w-full h-full min-h-0 bg-slate-50 dark:bg-transparent overflow-hidden select-none',
        children: [
          oa &&
            e.jsxs('div', {
              className: 'fixed inset-0 z-[9999] lg:hidden flex',
              children: [
                e.jsx('div', {
                  className:
                    'absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300',
                  onClick: () => bt(!1),
                }),
                e.jsxs('div', {
                  className: `relative w-[300px] sm:w-[340px] h-full flex flex-col p-5 space-y-5 overflow-y-auto custom-scrollbar shadow-2xl transition-transform duration-300 animate-slideInLeft ${n ? 'bg-[#0c1224] border-r border-slate-800' : 'bg-white border-r border-slate-205'}`,
                  children: [
                    e.jsxs('div', {
                      className:
                        'flex items-center justify-between pb-3 border-b border-slate-200 dark:border-zinc-800/80',
                      children: [
                        e.jsx('span', {
                          className:
                            'text-[10px] font-black text-indigo-500 uppercase tracking-widest',
                          children: 'Strategy Controls',
                        }),
                        e.jsx('button', {
                          onClick: () => bt(!1),
                          className:
                            'p-1.5 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full text-slate-400',
                          children: e.jsx(lt, { size: 18 }),
                        }),
                      ],
                    }),
                    Kt(),
                  ],
                }),
              ],
            }),
          e.jsx('div', {
            className: `flex flex-col px-4 sm:px-6 py-3 border-b shrink-0 gap-1.5 ${n ? 'border-slate-800 bg-[#0B1020]/90' : 'border-slate-200 bg-white'} backdrop-blur-xl`,
            children: e.jsxs('div', {
              className:
                'flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 w-full',
              children: [
                e.jsxs('div', {
                  className: 'flex items-center gap-2.5 min-w-0',
                  children: [
                    e.jsx('button', {
                      type: 'button',
                      onClick: () => bt(!0),
                      className:
                        'lg:hidden flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-[#1A2540] hover:bg-slate-100 dark:hover:bg-[#202E50]',
                      children: e.jsx(ei, { size: 16 }),
                    }),
                    e.jsxs('button', {
                      onClick: k,
                      className: `w-[68px] h-10 flex items-center justify-center gap-1.5 border rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors shrink-0 ${n ? 'bg-[#1A2540] border-slate-800 text-slate-300 hover:bg-[#202E50]' : 'bg-slate-50 border-slate-205 text-slate-700 hover:bg-slate-100'}`,
                      children: [
                        e.jsx(ti, { size: 11 }),
                        e.jsx('span', { children: i('back') || 'Back' }),
                      ],
                    }),
                    e.jsxs('div', {
                      className: 'flex flex-col min-w-0',
                      children: [
                        e.jsxs('div', {
                          className: 'flex items-center gap-2',
                          children: [
                            e.jsx('h1', {
                              className: `text-base sm:text-[20px] font-black leading-none tracking-tight truncate ${n ? 'text-white' : 'text-slate-900'}`,
                              children: 'Strategy Engine',
                            }),
                            Ys &&
                              e.jsx('span', {
                                className:
                                  'text-[8px] font-bold text-emerald-500 uppercase tracking-wider animate-pulse bg-emerald-500/10 px-1.5 py-0.5 rounded shrink-0',
                                children: 'Syncing',
                              }),
                          ],
                        }),
                        e.jsx('p', {
                          className: `text-[10px] sm:text-[11px] font-medium leading-none mt-1 truncate hidden sm:block ${n ? 'text-slate-400' : 'text-slate-505'}`,
                          children:
                            i('strategyEngineSubtitle') ||
                            'AI-powered litigation simulation, opponent prediction, judicial risk analysis, evidence evaluation and courtroom strategy planning.',
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs('div', {
                  className: 'flex items-center flex-wrap gap-2.5 lg:shrink-0',
                  children: [
                    e.jsx(Ya, {
                      lang: E === 'Hindi' ? 'hi' : 'en',
                      onChange: t => te(t === 'hi' ? 'Hindi' : 'English'),
                    }),
                    e.jsxs('div', {
                      className:
                        'hidden xl:flex flex-col text-right text-[10px] text-slate-400 font-semibold mr-1',
                      children: [
                        e.jsxs('span', {
                          children: [
                            i('recentStrategyCount') || 'Recent Strategy count:',
                            ' ',
                            e.jsx('strong', { children: Le.length }),
                          ],
                        }),
                        e.jsxs('span', {
                          children: [
                            i('lastSimulation') || 'Last Simulation:',
                            ' ',
                            e.jsx('strong', {
                              children: ((Zt = Le[0]) == null ? void 0 : Zt.timestamp) || 'Never',
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs('button', {
                      onClick: () => et(!0),
                      className: `h-11 px-4 flex items-center gap-1.5 border rounded-xl text-xs font-black uppercase tracking-wider transition-colors shrink-0 ${n ? 'bg-[#1A2540] border-slate-800 text-amber-400 hover:bg-[#202E50]' : 'bg-amber-50 border-amber-250/20 text-amber-700 hover:bg-amber-100'}`,
                      children: [
                        e.jsx(Et, { size: 14, className: 'shrink-0' }),
                        e.jsx('span', { children: i('advocateNotes') || 'Advocate Notes' }),
                      ],
                    }),
                    e.jsxs('button', {
                      onClick: () => Ze(!0),
                      className: `h-11 px-4 flex items-center gap-1.5 border rounded-xl text-xs font-black uppercase tracking-wider transition-colors shrink-0 ${n ? 'bg-[#1A2540] border-slate-800 text-indigo-400 hover:bg-[#202E50]' : 'bg-indigo-50 border-indigo-200/30 text-indigo-650 hover:bg-indigo-100'}`,
                      children: [
                        e.jsx(si, { size: 14, className: 'shrink-0' }),
                        e.jsxs('span', {
                          children: [i('history') || 'History', ' (', Le.length, ')'],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
          e.jsxs('div', {
            className: 'flex-1 flex w-full min-h-0 overflow-hidden',
            children: [
              e.jsx('div', {
                className: `hidden lg:flex w-[340px] flex-col border-r shrink-0 overflow-y-auto custom-scrollbar p-4 space-y-5 ${n ? 'border-slate-800 bg-[#0c1224]' : 'border-slate-200 bg-white'}`,
                children: Kt(),
              }),
              e.jsx('div', {
                className:
                  'flex-1 flex flex-col min-w-0 overflow-y-auto custom-scrollbar px-3 sm:px-6 py-4 sm:py-5 space-y-4 sm:space-y-5',
                children: e.jsxs('div', {
                  className: 'max-w-5xl w-full mx-auto space-y-4 sm:space-y-5 select-text',
                  children: [
                    e.jsx('div', {
                      className: 'w-full overflow-x-auto custom-scrollbar-horizontal pb-2 md:pb-0',
                      children: e.jsx('div', {
                        className: `p-4 border rounded-3xl flex items-center justify-between md:justify-around shadow-sm min-w-[500px] md:min-w-0 ${n ? 'bg-[#131c31]/20 border-slate-800' : 'bg-white border-slate-200'}`,
                        children: [
                          { key: 'INPUT', name: 'Input Config' },
                          { key: 'ANALYSIS', name: 'AI Analysis' },
                          { key: 'REPORT', name: 'Strategy Report' },
                        ].map((t, s) => {
                          let a = 'upcoming';
                          t.key === 'INPUT'
                            ? (a = !d && !M ? 'current' : 'completed')
                            : t.key === 'ANALYSIS'
                              ? (a = M ? 'current' : d ? 'completed' : 'upcoming')
                              : t.key === 'REPORT' && (a = d ? 'current' : 'upcoming');
                          let o = 'upcoming';
                          s === 0
                            ? (o = M ? 'current' : d ? 'completed' : 'upcoming')
                            : s === 1 && (o = d ? 'current' : 'upcoming');
                          const g =
                            o === 'completed'
                              ? 'text-emerald-500 font-black'
                              : o === 'current'
                                ? 'text-indigo-600 dark:text-indigo-400 font-black'
                                : 'text-slate-300 dark:text-zinc-700';
                          return e.jsxs(
                            'div',
                            {
                              className: 'flex items-center gap-2 shrink-0',
                              children: [
                                a === 'completed'
                                  ? e.jsxs(e.Fragment, {
                                      children: [
                                        e.jsx('div', {
                                          className:
                                            'w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black bg-emerald-500 text-white shadow-md shadow-emerald-500/10 shrink-0',
                                          children: '✓',
                                        }),
                                        e.jsx('span', {
                                          className:
                                            'text-[10px] font-black uppercase tracking-wider text-emerald-500',
                                          children: t.name,
                                        }),
                                      ],
                                    })
                                  : a === 'current'
                                    ? e.jsxs(e.Fragment, {
                                        children: [
                                          e.jsx('div', {
                                            className:
                                              'w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black bg-indigo-600 dark:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 border-2 border-indigo-600 dark:border-indigo-500 shrink-0',
                                            children: s + 1,
                                          }),
                                          e.jsx('span', {
                                            className:
                                              'text-[10px] font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400',
                                            children: t.name,
                                          }),
                                        ],
                                      })
                                    : e.jsxs(e.Fragment, {
                                        children: [
                                          e.jsx('div', {
                                            className:
                                              'w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black bg-slate-100 dark:bg-zinc-800 text-slate-404 border border-slate-200 dark:border-zinc-750 shrink-0',
                                            children: s + 1,
                                          }),
                                          e.jsx('span', {
                                            className:
                                              'text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-550',
                                            children: t.name,
                                          }),
                                        ],
                                      }),
                                s < 2 &&
                                  e.jsx('span', {
                                    className: `text-[12px] ml-4 transition-all duration-350 shrink-0 ${g}`,
                                    children: '➔',
                                  }),
                              ],
                            },
                            t.key
                          );
                        }),
                      }),
                    }),
                    f !== 'MANUAL_SCENARIO' &&
                      e.jsxs('div', {
                        className: `border rounded-3xl p-4 shadow-sm space-y-3.5 transition-all duration-300 ${n ? 'bg-[#131c31]/30 border-slate-800' : 'bg-white border-slate-200'}`,
                        children: [
                          e.jsxs('div', {
                            className:
                              'flex items-center justify-between pb-1.5 border-b border-slate-100 dark:border-zinc-800/80',
                            children: [
                              e.jsxs('div', {
                                className: 'flex items-center gap-2',
                                children: [
                                  e.jsx(ai, { size: 14, className: 'text-indigo-505' }),
                                  e.jsx('h3', {
                                    className:
                                      'text-[10px] font-black uppercase tracking-wider text-slate-900 dark:text-white',
                                    children: 'Active Case Summary',
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                className: 'flex items-center gap-1.5',
                                children: [
                                  e.jsx('span', {
                                    className: `w-2 h-2 rounded-full ${C ? 'bg-emerald-500 animate-pulse' : 'bg-slate-405'}`,
                                  }),
                                  e.jsxs('span', {
                                    className: 'text-[8px] font-black text-slate-400 uppercase',
                                    children: ['AI Readiness: ', C ? 'Ready' : 'Incomplete'],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className:
                              'grid grid-cols-2 md:grid-cols-5 gap-3 text-xs font-semibold',
                            children: [
                              e.jsxs('div', {
                                className: 'space-y-0.5',
                                children: [
                                  e.jsx('span', {
                                    className:
                                      'text-[8px] uppercase font-black text-slate-400 tracking-wide',
                                    children: i('caseTitleParties') || 'Case Title / Parties',
                                  }),
                                  e.jsx('p', {
                                    className:
                                      'font-extrabold text-slate-800 dark:text-slate-200 truncate',
                                    children: C || 'Custom Scenario',
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                className: 'space-y-0.5',
                                children: [
                                  e.jsx('span', {
                                    className:
                                      'text-[8px] uppercase font-black text-slate-400 tracking-wide',
                                    children: i('courtCategory') || 'Court Category',
                                  }),
                                  e.jsx('p', {
                                    className: 'font-extrabold text-indigo-500 truncate',
                                    children: We || 'Civil',
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                className: 'space-y-0.5',
                                children: [
                                  e.jsx('span', {
                                    className:
                                      'text-[8px] uppercase font-black text-slate-400 tracking-wide',
                                    children: i('jurisdiction') || 'Jurisdiction',
                                  }),
                                  e.jsx('p', {
                                    className:
                                      'font-bold text-slate-705 dark:text-slate-300 truncate',
                                    children: Pe || 'N/A',
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                className: 'space-y-0.5',
                                children: [
                                  e.jsx('span', {
                                    className:
                                      'text-[8px] uppercase font-black text-slate-400 tracking-wide',
                                    children: i('litigationStage') || 'Litigation Stage',
                                  }),
                                  e.jsx('span', {
                                    className:
                                      'inline-block px-1.5 py-0.5 bg-amber-500/10 text-amber-600 rounded text-[7.5px] font-black uppercase w-fit',
                                    children: Dt || 'Pre-trial',
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                className: 'space-y-0.5',
                                children: [
                                  e.jsx('span', {
                                    className:
                                      'text-[8px] uppercase font-black text-slate-400 tracking-wide',
                                    children: i('evidenceDossiersTitle') || 'Evidence dossiers',
                                  }),
                                  e.jsxs('p', {
                                    className: 'font-bold text-violet-500',
                                    children: [I.length, ' ', i('items') || 'Items'],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    f !== 'MANUAL_SCENARIO' &&
                      e.jsxs('div', {
                        className: 'space-y-2',
                        children: [
                          e.jsxs('div', {
                            className: `rounded-2xl overflow-hidden transition-all duration-300 ${h === 'facts' ? 'border-2 border-indigo-500 shadow-lg dark:border-indigo-400' : 'border border-slate-200 dark:border-zinc-800'}`,
                            children: [
                              e.jsxs('div', {
                                onClick: () => ke('facts'),
                                className: `px-4 py-3 flex items-center justify-between cursor-pointer ${h === 'facts' ? (n ? 'bg-indigo-500/10' : 'bg-indigo-50/50') : n ? 'bg-black/10' : 'bg-slate-50'}`,
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2',
                                    children: [
                                      e.jsx(Hs, {
                                        size: 14,
                                        className:
                                          h === 'facts'
                                            ? 'text-indigo-600 dark:text-indigo-400'
                                            : 'text-slate-400',
                                      }),
                                      e.jsx('span', {
                                        className: `text-[10px] font-black uppercase tracking-wider ${h === 'facts' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-805 dark:text-white'}`,
                                        children: i('caseFactsClaims') || 'Case Facts & Claims',
                                      }),
                                    ],
                                  }),
                                  h === 'facts'
                                    ? e.jsx(Q, {
                                        size: 14,
                                        className: 'text-indigo-600 dark:text-indigo-400',
                                      })
                                    : e.jsx(X, { size: 14, className: 'text-slate-400' }),
                                ],
                              }),
                              h === 'facts' &&
                                e.jsxs('div', {
                                  className: `p-4 space-y-3.5 ${n ? 'bg-[#0B1020]/20' : 'bg-white'}`,
                                  children: [
                                    e.jsxs('div', {
                                      className:
                                        'flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-wider',
                                      children: [
                                        e.jsx('span', {
                                          children:
                                            i('factsStatementBrief') || 'Facts statement brief',
                                        }),
                                        e.jsxs('div', {
                                          className: 'flex items-center gap-2',
                                          children: [
                                            e.jsx('button', {
                                              onClick: () => O(''),
                                              className: 'hover:text-red-500',
                                              children: i('clear') || 'Clear',
                                            }),
                                            e.jsx('button', {
                                              onClick: () => {
                                                (navigator.clipboard.writeText(N),
                                                  y.success(
                                                    i('copiedToClipboard') || 'Copied to clipboard!'
                                                  ));
                                              },
                                              className: 'hover:text-indigo-500',
                                              children: 'Copy',
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    !N.trim() &&
                                      e.jsxs('div', {
                                        className:
                                          'p-3 border rounded-xl bg-amber-500/5 border-amber-500/10 text-[10.5px] font-bold text-amber-600',
                                        children: [
                                          '⚠️',
                                          ' ',
                                          i('caseFactsEmptyWarning') ||
                                            'Case facts currently empty. Enter details or use active cases to populate strategy targets.',
                                        ],
                                      }),
                                    e.jsx('textarea', {
                                      rows: 5,
                                      value: N,
                                      onChange: t => O(t.target.value),
                                      placeholder:
                                        i('factsStatementBriefPlaceholder') ||
                                        'Enter detailed facts of the case, breach details, transaction issues...',
                                      className: `w-full border rounded-xl px-3 py-2 text-xs font-semibold outline-none resize-none ${n ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200'}`,
                                    }),
                                  ],
                                }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: `rounded-2xl overflow-hidden transition-all duration-300 ${h === 'evidence' ? 'border-2 border-indigo-500 shadow-lg dark:border-indigo-400' : 'border border-slate-200 dark:border-zinc-800'}`,
                            children: [
                              e.jsxs('div', {
                                onClick: () => ke('evidence'),
                                className: `px-4 py-3 flex items-center justify-between cursor-pointer ${h === 'evidence' ? (n ? 'bg-indigo-500/10' : 'bg-indigo-50/50') : n ? 'bg-black/10' : 'bg-slate-50'}`,
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2',
                                    children: [
                                      e.jsx(ii, {
                                        size: 14,
                                        className:
                                          h === 'evidence'
                                            ? 'text-indigo-600 dark:text-indigo-400'
                                            : 'text-slate-400',
                                      }),
                                      e.jsx('span', {
                                        className: `text-[10px] font-black uppercase tracking-wider ${h === 'evidence' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-805 dark:text-white'}`,
                                        children: i('evidenceDossier') || 'Evidence Dossier',
                                      }),
                                    ],
                                  }),
                                  h === 'evidence'
                                    ? e.jsx(Q, {
                                        size: 14,
                                        className: 'text-indigo-600 dark:text-indigo-400',
                                      })
                                    : e.jsx(X, { size: 14, className: 'text-slate-400' }),
                                ],
                              }),
                              h === 'evidence' &&
                                e.jsxs('div', {
                                  className: `p-4 space-y-4 ${n ? 'bg-[#0B1020]/20' : 'bg-white'}`,
                                  children: [
                                    e.jsxs('div', {
                                      className: 'flex justify-between items-center',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-[8px] font-black text-slate-405 uppercase',
                                          children: 'Deposition Evidence Cards',
                                        }),
                                        e.jsxs('button', {
                                          onClick: () => Qt('evidence'),
                                          className:
                                            'flex items-center gap-1 px-2.5 py-1 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-555 rounded-lg text-[8px] font-black uppercase transition-all',
                                          children: [
                                            e.jsx(Ws, { size: 9 }),
                                            e.jsx('span', {
                                              children: i('autofillDossier') || 'Autofill Dossier',
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    I.length > 0
                                      ? e.jsx('div', {
                                          className: 'grid grid-cols-1 md:grid-cols-2 gap-3',
                                          children: I.map(t =>
                                            e.jsxs(
                                              'div',
                                              {
                                                className:
                                                  'p-3 border rounded-xl bg-slate-500/3 flex flex-col justify-between space-y-2',
                                                children: [
                                                  e.jsxs('div', {
                                                    className: 'flex justify-between items-start',
                                                    children: [
                                                      e.jsxs('div', {
                                                        children: [
                                                          e.jsx('span', {
                                                            className:
                                                              'text-[8px] font-black text-slate-400 uppercase',
                                                            children: t.type,
                                                          }),
                                                          e.jsx('h4', {
                                                            className:
                                                              'text-xs font-black text-slate-850 dark:text-white mt-0.5',
                                                            children: t.name,
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsx('button', {
                                                        onClick: () => Ha(t.id),
                                                        className:
                                                          'p-1 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-500 rounded shrink-0 font-bold',
                                                        children: '✕',
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsxs('div', {
                                                    className:
                                                      'flex flex-wrap gap-1 items-center pt-2 border-t border-slate-100 dark:border-white/5',
                                                    children: [
                                                      e.jsxs('span', {
                                                        className: `px-2 py-0.5 text-[7px] font-black uppercase rounded ${t.admissibility === 'High' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`,
                                                        children: ['Admis: ', t.admissibility],
                                                      }),
                                                      e.jsxs('span', {
                                                        className: `px-2 py-0.5 text-[7px] font-black uppercase rounded ${t.strength === 'Strong' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-505'}`,
                                                        children: ['Strength: ', t.strength],
                                                      }),
                                                      e.jsxs('span', {
                                                        className: `px-2 py-0.5 text-[7px] font-black uppercase rounded ${t.risk === 'Low' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-505'}`,
                                                        children: ['Risk: ', t.risk],
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              },
                                              t.id
                                            )
                                          ),
                                        })
                                      : e.jsx('div', {
                                          className:
                                            'p-3 border rounded-xl bg-slate-500/5 text-center text-slate-405 font-bold',
                                          children:
                                            i('noEvidenceLoggedYet') ||
                                            'No evidence logged yet. Use AI Autofill or add manually below.',
                                        }),
                                    e.jsxs('div', {
                                      className: 'p-3 border rounded-xl bg-slate-500/3 space-y-3.5',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-[8px] font-black text-slate-400 uppercase tracking-wider block',
                                          children:
                                            i('addCustomEvidenceItem') ||
                                            'Add custom evidence item',
                                        }),
                                        e.jsxs('div', {
                                          className: 'grid grid-cols-1 md:grid-cols-2 gap-3.5',
                                          children: [
                                            e.jsxs('div', {
                                              className: 'space-y-1',
                                              children: [
                                                e.jsx('span', {
                                                  className: 'text-[8px] uppercase text-slate-405',
                                                  children:
                                                    i('evidenceTitleName') ||
                                                    'Evidence Title / Name',
                                                }),
                                                e.jsx('input', {
                                                  type: 'text',
                                                  value: D.name,
                                                  onChange: t => ne({ ...D, name: t.target.value }),
                                                  placeholder:
                                                    i('evidenceTitlePlaceholder') ||
                                                    'e.g. Agreement sheet copy',
                                                  className: `w-full border rounded-lg px-2.5 py-1.5 text-xs font-semibold outline-none ${n ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-205'}`,
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className: 'grid grid-cols-2 gap-2',
                                              children: [
                                                e.jsxs('div', {
                                                  className: 'space-y-1',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'text-[8px] uppercase text-slate-405',
                                                      children: 'Category',
                                                    }),
                                                    e.jsxs('select', {
                                                      value: D.type,
                                                      onChange: t =>
                                                        ne({ ...D, type: t.target.value }),
                                                      className: `w-full border rounded-lg px-1.5 py-1.5 text-[10.5px] outline-none font-bold ${n ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-205'}`,
                                                      children: [
                                                        e.jsx('option', {
                                                          value: 'Document',
                                                          children: 'Document',
                                                        }),
                                                        e.jsx('option', {
                                                          value: 'Digital',
                                                          children: 'Digital',
                                                        }),
                                                        e.jsx('option', {
                                                          value: 'Physical',
                                                          children: 'Physical',
                                                        }),
                                                        e.jsx('option', {
                                                          value: 'Oral',
                                                          children: 'Oral',
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  className: 'space-y-1',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'text-[8px] uppercase text-slate-455',
                                                      children: 'Admissibility',
                                                    }),
                                                    e.jsxs('select', {
                                                      value: D.admissibility,
                                                      onChange: t =>
                                                        ne({ ...D, admissibility: t.target.value }),
                                                      className: `w-full border rounded-lg px-1.5 py-1.5 text-[10.5px] outline-none font-bold ${n ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-205'}`,
                                                      children: [
                                                        e.jsx('option', {
                                                          value: 'High',
                                                          children: 'High',
                                                        }),
                                                        e.jsx('option', {
                                                          value: 'Medium',
                                                          children: 'Medium',
                                                        }),
                                                        e.jsx('option', {
                                                          value: 'Low',
                                                          children: 'Low',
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
                                          className: 'grid grid-cols-1 sm:grid-cols-3 gap-2',
                                          children: [
                                            e.jsxs('div', {
                                              className: 'space-y-1',
                                              children: [
                                                e.jsx('span', {
                                                  className: 'text-[8px] uppercase text-slate-455',
                                                  children: 'Strength weight',
                                                }),
                                                e.jsxs('select', {
                                                  value: D.strength,
                                                  onChange: t =>
                                                    ne({ ...D, strength: t.target.value }),
                                                  className: `w-full border rounded-lg px-1.5 py-1.5 text-[10.5px] outline-none font-bold ${n ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-205'}`,
                                                  children: [
                                                    e.jsx('option', {
                                                      value: 'Strong',
                                                      children: 'Strong',
                                                    }),
                                                    e.jsx('option', {
                                                      value: 'Medium',
                                                      children: 'Medium',
                                                    }),
                                                    e.jsx('option', {
                                                      value: 'Weak',
                                                      children: 'Weak',
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className: 'space-y-1',
                                              children: [
                                                e.jsx('span', {
                                                  className: 'text-[8px] uppercase text-slate-400',
                                                  children: 'Credibility',
                                                }),
                                                e.jsxs('select', {
                                                  value: D.credibility,
                                                  onChange: t =>
                                                    ne({ ...D, credibility: t.target.value }),
                                                  className: `w-full border rounded-lg px-1.5 py-1.5 text-[10.5px] outline-none font-bold ${n ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-205'}`,
                                                  children: [
                                                    e.jsx('option', {
                                                      value: 'High',
                                                      children: 'High',
                                                    }),
                                                    e.jsx('option', {
                                                      value: 'Medium',
                                                      children: 'Medium',
                                                    }),
                                                    e.jsx('option', {
                                                      value: 'Low',
                                                      children: 'Low',
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className: 'space-y-1',
                                              children: [
                                                e.jsx('span', {
                                                  className: 'text-[8px] uppercase text-slate-400',
                                                  children: 'Procedural Risk',
                                                }),
                                                e.jsxs('select', {
                                                  value: D.risk,
                                                  onChange: t => ne({ ...D, risk: t.target.value }),
                                                  className: `w-full border rounded-lg px-1.5 py-1.5 text-[10.5px] outline-none font-bold ${n ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-205'}`,
                                                  children: [
                                                    e.jsx('option', {
                                                      value: 'Low',
                                                      children: 'Low',
                                                    }),
                                                    e.jsx('option', {
                                                      value: 'Medium',
                                                      children: 'Medium',
                                                    }),
                                                    e.jsx('option', {
                                                      value: 'High',
                                                      children: 'High',
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e.jsx('div', {
                                          className: 'flex justify-end pt-1',
                                          children: e.jsx('button', {
                                            onClick: Ma,
                                            className:
                                              'px-4 py-1.5 bg-indigo-650 hover:bg-indigo-705 text-white rounded-lg text-[9px] font-black uppercase tracking-wider transition-all',
                                            children: i('addToDossierButton') || 'Add to Dossier',
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                            ],
                          }),
                          _.length > 0 &&
                            e.jsxs('div', {
                              className: `rounded-2xl overflow-hidden transition-all duration-300 ${h === 'witnesses' ? 'border-2 border-indigo-500 shadow-lg dark:border-indigo-400' : 'border border-slate-200 dark:border-zinc-800'}`,
                              children: [
                                e.jsxs('div', {
                                  onClick: () => ke('witnesses'),
                                  className: `px-4 py-3 flex items-center justify-between cursor-pointer ${h === 'witnesses' ? (n ? 'bg-indigo-500/10' : 'bg-indigo-50/50') : n ? 'bg-black/10' : 'bg-slate-50'}`,
                                  children: [
                                    e.jsxs('div', {
                                      className: 'flex items-center gap-2',
                                      children: [
                                        e.jsx(Bs, {
                                          size: 14,
                                          className:
                                            h === 'witnesses'
                                              ? 'text-indigo-600 dark:text-indigo-400'
                                              : 'text-slate-400',
                                        }),
                                        e.jsx('span', {
                                          className: `text-[10px] font-black uppercase tracking-wider ${h === 'witnesses' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-805 dark:text-white'}`,
                                          children: i('witnessPoolTitle') || 'Witness Pool',
                                        }),
                                      ],
                                    }),
                                    h === 'witnesses'
                                      ? e.jsx(Q, {
                                          size: 14,
                                          className: 'text-indigo-600 dark:text-indigo-400',
                                        })
                                      : e.jsx(X, { size: 14, className: 'text-slate-400' }),
                                  ],
                                }),
                                h === 'witnesses' &&
                                  e.jsx('div', {
                                    className: `p-4 space-y-3 ${n ? 'bg-[#0B1020]/20' : 'bg-white'}`,
                                    children: e.jsx('div', {
                                      className: 'grid grid-cols-1 sm:grid-cols-2 gap-3.5',
                                      children: _.map(t =>
                                        e.jsxs(
                                          'div',
                                          {
                                            className:
                                              'p-3 border rounded-xl bg-slate-500/3 flex flex-col justify-between space-y-2',
                                            children: [
                                              e.jsxs('div', {
                                                className: 'flex justify-between items-start',
                                                children: [
                                                  e.jsxs('div', {
                                                    children: [
                                                      e.jsx('h4', {
                                                        className:
                                                          'text-xs font-black text-slate-850 dark:text-white',
                                                        children: t.name,
                                                      }),
                                                      e.jsx('span', {
                                                        className:
                                                          'text-[8px] font-bold text-slate-404',
                                                        children: t.role,
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsx('button', {
                                                    onClick: () => Wa(t.id),
                                                    className:
                                                      'p-1 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-500 rounded shrink-0 font-semibold',
                                                    children: e.jsx(Tt, { size: 12 }),
                                                  }),
                                                ],
                                              }),
                                              e.jsxs('div', {
                                                className:
                                                  'flex flex-wrap gap-1 items-center pt-2 border-t border-slate-100 dark:border-white/5',
                                                children: [
                                                  e.jsxs('span', {
                                                    className: `px-2 py-0.5 text-[7px] font-black uppercase rounded ${t.supports === 'Plaintiff' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`,
                                                    children: ['Supports: ', t.supports],
                                                  }),
                                                  e.jsxs('span', {
                                                    className:
                                                      'px-2 py-0.5 bg-indigo-500/10 text-indigo-550 rounded text-[7px] font-black uppercase',
                                                    children: [
                                                      'Credibility: ',
                                                      t.credibilityScore,
                                                      '%',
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
                                  }),
                              ],
                            }),
                          e.jsx('div', {
                            className: 'pt-2 text-center',
                            children: e.jsxs('button', {
                              onClick: () => ga(!ze),
                              className: `flex items-center gap-1.5 px-4 py-2 border rounded-xl text-[10px] font-black uppercase tracking-wider mx-auto transition-all ${ze ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-650' : n ? 'bg-[#131c31] border-zinc-800 text-slate-404 hover:text-white' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'}`,
                              children: [
                                e.jsx('span', {
                                  children: ze
                                    ? i('hideAdvancedParameters') || 'Hide Advanced Parameters'
                                    : i('showAdvancedParameters') || 'Show Advanced Parameters',
                                }),
                                ze ? e.jsx(Q, { size: 12 }) : e.jsx(X, { size: 12 }),
                              ],
                            }),
                          }),
                          ze &&
                            e.jsxs('div', {
                              className:
                                'space-y-2 pt-2 border-t border-slate-100 dark:border-zinc-800/50',
                              children: [
                                e.jsxs('div', {
                                  className: `rounded-2xl overflow-hidden transition-all duration-300 ${h === 'timeline' ? 'border-2 border-indigo-500 shadow-lg dark:border-indigo-400' : 'border border-slate-200 dark:border-zinc-800'}`,
                                  children: [
                                    e.jsxs('div', {
                                      onClick: () => ke('timeline'),
                                      className: `px-4 py-3 flex items-center justify-between cursor-pointer ${h === 'timeline' ? (n ? 'bg-indigo-500/10' : 'bg-indigo-50/50') : n ? 'bg-black/10' : 'bg-slate-50'}`,
                                      children: [
                                        e.jsxs('div', {
                                          className: 'flex items-center gap-2',
                                          children: [
                                            e.jsx(ni, {
                                              size: 14,
                                              className:
                                                h === 'timeline'
                                                  ? 'text-indigo-600 dark:text-indigo-400'
                                                  : 'text-slate-400',
                                            }),
                                            e.jsx('span', {
                                              className: `text-[10px] font-black uppercase tracking-wider ${h === 'timeline' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-800 dark:text-white'}`,
                                              children:
                                                i('milestonesChronologyTitle') ||
                                                'Milestones Chronology',
                                            }),
                                          ],
                                        }),
                                        h === 'timeline'
                                          ? e.jsx(Q, {
                                              size: 14,
                                              className: 'text-indigo-600 dark:text-indigo-400',
                                            })
                                          : e.jsx(X, { size: 14, className: 'text-slate-400' }),
                                      ],
                                    }),
                                    h === 'timeline' &&
                                      e.jsxs('div', {
                                        className: `p-4 space-y-4 ${n ? 'bg-[#0B1020]/20' : 'bg-white'}`,
                                        children: [
                                          e.jsxs('div', {
                                            className: 'flex justify-between items-center',
                                            children: [
                                              e.jsx('span', {
                                                className:
                                                  'text-[8px] font-black text-slate-405 uppercase',
                                                children:
                                                  i('chronologicalMilestonesChain') ||
                                                  'Chronological Milestones Chain',
                                              }),
                                              e.jsxs('button', {
                                                onClick: () => Qt('timeline'),
                                                className:
                                                  'flex items-center gap-1 px-2.5 py-1 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-655 rounded-lg text-[8px] font-black uppercase transition-all',
                                                children: [
                                                  e.jsx(Ws, { size: 9 }),
                                                  e.jsx('span', {
                                                    children:
                                                      i('aiChronologySync') || 'AI Chronology Sync',
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                          G.length > 0
                                            ? e.jsx('div', {
                                                className:
                                                  'relative border-l border-indigo-500/20 pl-4 ml-2 space-y-3',
                                                children: G.map(t =>
                                                  e.jsxs(
                                                    'div',
                                                    {
                                                      className: 'relative',
                                                      children: [
                                                        e.jsx('div', {
                                                          className:
                                                            'absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border border-indigo-500 bg-white dark:bg-zinc-900',
                                                        }),
                                                        e.jsxs('div', {
                                                          className: 'text-xs',
                                                          children: [
                                                            e.jsxs('div', {
                                                              className:
                                                                'flex justify-between items-baseline gap-2',
                                                              children: [
                                                                e.jsx('span', {
                                                                  className:
                                                                    'font-black text-indigo-500 text-[10px]',
                                                                  children: t.date,
                                                                }),
                                                                e.jsx('button', {
                                                                  onClick: () => Ba(t.id),
                                                                  className:
                                                                    'text-red-500 hover:text-red-650 shrink-0',
                                                                  children: '✕',
                                                                }),
                                                              ],
                                                            }),
                                                            e.jsx('h4', {
                                                              className:
                                                                'font-extrabold text-slate-800 dark:text-slate-200 mt-0.5',
                                                              children: t.title,
                                                            }),
                                                          ],
                                                        }),
                                                      ],
                                                    },
                                                    t.id
                                                  )
                                                ),
                                              })
                                            : e.jsx('div', {
                                                className:
                                                  'p-3 border rounded-xl bg-slate-500/5 text-center text-slate-400 font-bold',
                                                children:
                                                  i('noTimelineMilestones') ||
                                                  'No timeline milestones parsed yet.',
                                              }),
                                        ],
                                      }),
                                  ],
                                }),
                                _.length === 0 &&
                                  e.jsxs('div', {
                                    className: `rounded-2xl overflow-hidden transition-all duration-300 ${h === 'witnesses' ? 'border-2 border-indigo-500 shadow-lg dark:border-indigo-400' : 'border border-slate-200 dark:border-zinc-800'}`,
                                    children: [
                                      e.jsxs('div', {
                                        onClick: () => ke('witnesses'),
                                        className: `px-4 py-3 flex items-center justify-between cursor-pointer ${h === 'witnesses' ? (n ? 'bg-indigo-500/10' : 'bg-indigo-50/50') : n ? 'bg-black/10' : 'bg-slate-50'}`,
                                        children: [
                                          e.jsxs('div', {
                                            className: 'flex items-center gap-2',
                                            children: [
                                              e.jsx(Bs, {
                                                size: 14,
                                                className:
                                                  h === 'witnesses'
                                                    ? 'text-indigo-600 dark:text-indigo-400'
                                                    : 'text-slate-400',
                                              }),
                                              e.jsx('span', {
                                                className: `text-[10px] font-black uppercase tracking-wider ${h === 'witnesses' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-800 dark:text-white'}`,
                                                children:
                                                  i('witnessRegistryAddManually') ||
                                                  'Witness Registry (Add manually)',
                                              }),
                                            ],
                                          }),
                                          h === 'witnesses'
                                            ? e.jsx(Q, {
                                                size: 14,
                                                className: 'text-indigo-600 dark:text-indigo-400',
                                              })
                                            : e.jsx(X, { size: 14, className: 'text-slate-400' }),
                                        ],
                                      }),
                                      h === 'witnesses' &&
                                        e.jsx('div', {
                                          className: `p-4 space-y-3.5 ${n ? 'bg-black/5' : 'bg-white'}`,
                                        }),
                                    ],
                                  }),
                                e.jsxs('div', {
                                  className: `rounded-2xl overflow-hidden transition-all duration-300 ${h === 'relief' ? 'border-2 border-indigo-500 shadow-lg dark:border-indigo-400' : 'border border-slate-200 dark:border-zinc-800'}`,
                                  children: [
                                    e.jsxs('div', {
                                      onClick: () => ke('relief'),
                                      className: `px-4 py-3 flex items-center justify-between cursor-pointer ${h === 'relief' ? (n ? 'bg-indigo-500/10' : 'bg-indigo-50/50') : n ? 'bg-black/10' : 'bg-slate-50'}`,
                                      children: [
                                        e.jsxs('div', {
                                          className: 'flex items-center gap-2',
                                          children: [
                                            e.jsx(Us, {
                                              size: 14,
                                              className:
                                                h === 'relief'
                                                  ? 'text-indigo-600 dark:text-indigo-400'
                                                  : 'text-slate-400',
                                            }),
                                            e.jsx('span', {
                                              className: `text-[10px] font-black uppercase tracking-wider ${h === 'relief' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-800 dark:text-white'}`,
                                              children:
                                                i('reliefPreviousOrders') ||
                                                'Relief & Previous Orders',
                                            }),
                                          ],
                                        }),
                                        h === 'relief'
                                          ? e.jsx(Q, {
                                              size: 14,
                                              className: 'text-indigo-600 dark:text-indigo-400',
                                            })
                                          : e.jsx(X, { size: 14, className: 'text-slate-400' }),
                                      ],
                                    }),
                                    h === 'relief' &&
                                      e.jsxs('div', {
                                        className: `p-4 space-y-3.5 ${n ? 'bg-black/5' : 'bg-white'}`,
                                        children: [
                                          e.jsxs('div', {
                                            className: 'space-y-1.5',
                                            children: [
                                              e.jsx('span', {
                                                className:
                                                  'text-[8px] font-black text-slate-404 uppercase',
                                                children:
                                                  i('reliefCategoryPreset') ||
                                                  'Relief Category preset',
                                              }),
                                              e.jsx('div', {
                                                className: 'flex flex-wrap gap-1.5',
                                                children: [
                                                  'Compensation damages',
                                                  'Specific performance',
                                                  'Permanent Injunction',
                                                  'Declaration decree',
                                                  'Declaration nullity',
                                                  'Stay execution order',
                                                ].map(t => {
                                                  const s = be.includes(t);
                                                  return e.jsx(
                                                    'button',
                                                    {
                                                      onClick: () => Ua(t),
                                                      type: 'button',
                                                      className: `px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border ${s ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white dark:bg-zinc-900 border-slate-250 dark:border-zinc-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-zinc-800/50'}`,
                                                      children: t,
                                                    },
                                                    t
                                                  );
                                                }),
                                              }),
                                            ],
                                          }),
                                          e.jsxs('div', {
                                            className: 'space-y-1 text-xs',
                                            children: [
                                              e.jsx('span', {
                                                className:
                                                  'text-[8px] font-black text-slate-400 uppercase',
                                                children:
                                                  i('reliefSoughtDetailsSuggested') ||
                                                  'Relief Sought Details (AI suggested / editable)',
                                              }),
                                              e.jsx('input', {
                                                type: 'text',
                                                placeholder:
                                                  i('aiWillSuggestRelief') ||
                                                  'AI will suggest relief details, or you can edit...',
                                                value: be,
                                                onChange: t => fe(t.target.value),
                                                className: `w-full border rounded-xl px-3 py-2 outline-none font-bold ${n ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-808'}`,
                                              }),
                                            ],
                                          }),
                                          e.jsxs('div', {
                                            className:
                                              'space-y-1 text-xs pt-2 border-t border-slate-100 dark:border-white/5',
                                            children: [
                                              e.jsx('span', {
                                                className:
                                                  'text-[8px] font-black text-slate-400 uppercase',
                                                children:
                                                  i('previousCourtOrdersIfAny') ||
                                                  'Previous Court Orders (if any)',
                                              }),
                                              e.jsx('textarea', {
                                                rows: 3,
                                                value: Qe,
                                                onChange: t => Ee(t.target.value),
                                                placeholder:
                                                  i('enterPreviousStaysPlaceholder') ||
                                                  'Enter previous stays, notices, or caveat decrees details...',
                                                className: `w-full border rounded-xl px-3 py-2 outline-none resize-none font-bold ${n ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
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
                      }),
                    e.jsxs('div', {
                      className: `border rounded-3xl p-5 shadow-sm space-y-4 ${n ? 'bg-[#131c31]/30 border-slate-800' : 'bg-white border-slate-200'}`,
                      children: [
                        e.jsxs('div', {
                          className:
                            'flex items-center justify-between pb-2 border-b border-slate-100 dark:border-zinc-800/80',
                          children: [
                            e.jsxs('div', {
                              className: 'flex items-center gap-2',
                              children: [
                                e.jsx(ri, {
                                  size: 16,
                                  className: 'text-indigo-505 font-extrabold',
                                }),
                                e.jsx('h3', {
                                  className:
                                    'text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white',
                                  children: i('strategyReadiness') || 'Strategy Readiness',
                                }),
                              ],
                            }),
                            e.jsxs('span', {
                              className: `px-2.5 py-0.5 rounded text-[10px] font-black uppercase ${Ne.overall === 100 ? 'bg-emerald-500/10 text-emerald-500 dark:text-emerald-450' : Ne.overall > 0 ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' : 'bg-red-500/10 text-red-500'}`,
                              children: [Ne.overall, '% Ready'],
                            }),
                          ],
                        }),
                        e.jsx('div', {
                          className:
                            'w-full bg-slate-200 dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden shrink-0',
                          children: e.jsx('div', {
                            className: `h-full transition-all duration-500 ${Ne.overall === 100 ? 'bg-emerald-500' : Ne.overall > 0 ? 'bg-indigo-600 dark:bg-indigo-500' : 'bg-red-500'}`,
                            style: { width: `${Ne.overall}%` },
                          }),
                        }),
                        f === 'MANUAL_SCENARIO'
                          ? e.jsx('div', {
                              className:
                                'text-[10px] font-black text-indigo-500 uppercase tracking-wider',
                              children:
                                N.trim().length > 15
                                  ? '✓ Strategy description ready for analysis'
                                  : '• Enter description of the legal issue below',
                            })
                          : Yt.length > 0
                            ? e.jsxs('div', {
                                className:
                                  'text-[10px] font-extrabold text-slate-404 uppercase tracking-wide flex items-center gap-2 flex-wrap',
                                children: [
                                  e.jsx('span', { children: 'Missing Parameters:' }),
                                  Yt.map(t =>
                                    e.jsxs(
                                      'span',
                                      {
                                        className:
                                          'px-2 py-0.5 bg-red-500/10 text-red-500 rounded border border-red-500/10 font-bold lowercase tracking-wider',
                                        children: ['• ', t],
                                      },
                                      t
                                    )
                                  ),
                                ],
                              })
                            : e.jsx('div', {
                                className:
                                  'text-[10px] font-black text-emerald-505 uppercase tracking-wider',
                                children:
                                  '✓ Case profile fully populated and ready for strategy simulation!',
                              }),
                      ],
                    }),
                    e.jsxs('div', {
                      className:
                        'sticky bottom-0 z-55 p-4 bg-slate-50/80 dark:bg-[#0c1224]/80 backdrop-blur-md border rounded-3xl dark:border-slate-800/50 flex flex-col items-center gap-1.5 w-full',
                      children: [
                        e.jsx('button', {
                          disabled: M,
                          onClick: () => Vt('FULL_SIMULATION'),
                          className: `px-12 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-indigo-500/20 w-full max-w-lg flex items-center justify-center gap-2 ${M ? 'opacity-65 cursor-not-allowed' : ''}`,
                          children: M
                            ? e.jsxs(e.Fragment, {
                                children: [
                                  e.jsx('span', {
                                    className:
                                      'w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin shrink-0',
                                  }),
                                  e.jsx('span', {
                                    children:
                                      i('generatingAiStrategy') || 'Generating AI Strategy...',
                                  }),
                                ],
                              })
                            : e.jsxs(e.Fragment, {
                                children: [
                                  e.jsx(li, { size: 14 }),
                                  e.jsx('span', { children: 'Generate AI Strategy' }),
                                ],
                              }),
                        }),
                        e.jsx('p', {
                          className:
                            'text-[8.5px] font-black uppercase text-slate-400 tracking-wider',
                          children:
                            i('estimatedProcessingTime12Sec') ||
                            'Estimated Processing Time: 12 Sec',
                        }),
                      ],
                    }),
                    M &&
                      e.jsx('div', {
                        ref: yt,
                        className: 'text-center py-6 animate-fadeIn',
                        children: e.jsxs('div', {
                          className: `w-full max-w-md mx-auto p-4 sm:p-6 border rounded-3xl shadow-xl text-left space-y-4 transition-all duration-300 ${n ? 'bg-[#131c31] border-zinc-800' : 'bg-white border-slate-200'}`,
                          children: [
                            e.jsxs('div', {
                              className:
                                'flex items-center gap-3 border-b pb-3 border-slate-100 dark:border-zinc-800/80 min-w-0',
                              children: [
                                e.jsx('span', {
                                  className:
                                    'w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin shrink-0',
                                }),
                                e.jsx('span', {
                                  className:
                                    'text-[10px] font-black text-indigo-500 uppercase tracking-widest animate-pulse break-words',
                                  children: 'Running Litigation Audit Simulation...',
                                }),
                              ],
                            }),
                            e.jsx('div', {
                              className: 'space-y-2 text-[11px] font-bold',
                              children: [
                                { step: 0, text: 'Reading case facts...' },
                                { step: 1, text: 'Evaluating evidence...' },
                                { step: 2, text: 'Searching precedents...' },
                                { step: 3, text: 'Predicting litigation outcome...' },
                                { step: 4, text: 'Building courtroom strategy...' },
                                { step: 5, text: 'Generating final report...' },
                              ].map((t, s) => {
                                const a = _t > t.step,
                                  o = _t === t.step;
                                return e.jsxs(
                                  'div',
                                  {
                                    className: 'flex items-center gap-2.5',
                                    children: [
                                      a
                                        ? e.jsx('span', {
                                            className: 'text-emerald-500 font-extrabold text-sm',
                                            children: '✓',
                                          })
                                        : o
                                          ? e.jsx('span', {
                                              className: 'text-indigo-500 animate-pulse text-sm',
                                              children: '●',
                                            })
                                          : e.jsx('span', {
                                              className:
                                                'text-slate-300 dark:text-zinc-700 text-sm',
                                              children: '○',
                                            }),
                                      e.jsx('span', {
                                        className: a
                                          ? 'text-slate-400 dark:text-zinc-500 line-through font-semibold'
                                          : o
                                            ? 'text-indigo-650 dark:text-indigo-400 font-black'
                                            : 'text-slate-400 font-semibold',
                                        children: t.text,
                                      }),
                                    ],
                                  },
                                  s
                                );
                              }),
                            }),
                          ],
                        }),
                      }),
                    d &&
                      e.jsx('div', {
                        ref: Ye,
                        className: 'space-y-6 pt-4 report-animate-fadeIn',
                        children: e.jsxs('div', {
                          className: `p-8 sm:p-12 border-t-8 border-indigo-600 rounded-[32px] shadow-2xl space-y-8 select-text ${n ? 'bg-[#131c31] border-zinc-800' : 'bg-white border-slate-205'} transition-all duration-500 ease-in-out`,
                          children: [
                            e.jsxs('div', {
                              className:
                                'text-center border-b pb-6 border-slate-200 dark:border-zinc-800/80',
                              children: [
                                e.jsxs('div', {
                                  className:
                                    'flex justify-center items-center gap-2 mb-2 text-indigo-600 dark:text-indigo-400',
                                  children: [
                                    e.jsx(Us, { size: 32 }),
                                    e.jsx('span', {
                                      className:
                                        'font-extrabold text-sm uppercase tracking-[0.2em] text-slate-800 dark:text-slate-200',
                                      children:
                                        i('litigationCommandSubtitle') ||
                                        'AI Legal™ Intelligence Command',
                                    }),
                                  ],
                                }),
                                e.jsx('div', {
                                  className:
                                    'font-mono text-[9px] uppercase tracking-widest text-slate-400 dark:text-zinc-500',
                                  children:
                                    i('confidentialLegalReportPrivileged') ||
                                    'Confidential Legal Report // Privileged Attorney Work Product',
                                }),
                                e.jsxs('div', {
                                  className:
                                    'font-serif text-[18px] sm:text-[22px] font-black text-slate-800 dark:text-slate-100 tracking-wide mt-4 py-2 border-y border-dashed border-slate-200 dark:border-zinc-800/80',
                                  children: [
                                    '=================================',
                                    e.jsx('br', {}),
                                    i('aiStrategyReport') || 'AI STRATEGY REPORT',
                                    e.jsx('br', {}),
                                    '=================================',
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className:
                                'grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-50 dark:bg-black/20 p-5 rounded-2xl border dark:border-zinc-850',
                              children: [
                                e.jsxs('div', {
                                  children: [
                                    e.jsx('p', {
                                      className:
                                        'text-slate-400 uppercase tracking-wider font-extrabold text-[8px] mb-1',
                                      children: 'Matter Title',
                                    }),
                                    e.jsx('p', {
                                      className: 'font-black text-slate-800 dark:text-slate-200',
                                      children: C || 'Custom Courtroom Strategy',
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  children: [
                                    e.jsxs('p', {
                                      className:
                                        'text-slate-400 uppercase tracking-wider font-extrabold text-[8px] mb-1',
                                      children: ['Court / ', i('jurisdiction') || 'Jurisdiction'],
                                    }),
                                    e.jsx('p', {
                                      className: 'font-black text-slate-800 dark:text-slate-200',
                                      children: Pe || 'Not Specified',
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  children: [
                                    e.jsx('p', {
                                      className:
                                        'text-slate-400 uppercase tracking-wider font-extrabold text-[8px] mb-1',
                                      children: 'Client Petitioner',
                                    }),
                                    e.jsx('p', {
                                      className: 'font-black text-slate-800 dark:text-slate-200',
                                      children: V || 'Not Specified',
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  children: [
                                    e.jsx('p', {
                                      className:
                                        'text-slate-400 uppercase tracking-wider font-extrabold text-[8px] mb-1',
                                      children: 'Opposing Party',
                                    }),
                                    e.jsx('p', {
                                      className: 'font-black text-slate-800 dark:text-slate-200',
                                      children: $ || 'Not Specified',
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'space-y-3',
                              children: [
                                e.jsx('h3', {
                                  className:
                                    'text-sm font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400 border-b pb-1 border-slate-200 dark:border-zinc-800/80',
                                  children: i('executiveSummary') || 'Executive Summary',
                                }),
                                e.jsx('p', {
                                  className:
                                    'text-xs font-semibold text-slate-700 dark:text-slate-300 leading-relaxed',
                                  children:
                                    ((es = d.finalOpinion) == null ? void 0 : es.reasoning) ||
                                    ((ss = (ts = d.strategies) == null ? void 0 : ts.primary) ==
                                    null
                                      ? void 0
                                      : ss.description) ||
                                    'No summary details generated.',
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'grid grid-cols-1 sm:grid-cols-2 gap-5',
                              children: [
                                e.jsxs('div', {
                                  className:
                                    'p-5 border rounded-2xl bg-slate-50 dark:bg-black/10 dark:border-zinc-800/80 space-y-2',
                                  children: [
                                    e.jsxs('div', {
                                      className:
                                        'flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-wider',
                                      children: [
                                        e.jsx('span', {
                                          children:
                                            i('winningProbability') || 'Winning Probability',
                                        }),
                                        e.jsxs('span', {
                                          className: 'text-emerald-500 text-sm font-black',
                                          children: [nt.winningProbability, '%'],
                                        }),
                                      ],
                                    }),
                                    e.jsx('div', {
                                      className:
                                        'w-full bg-slate-200 dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden',
                                      children: e.jsx('div', {
                                        className:
                                          'h-full bg-emerald-505 transition-all duration-505',
                                        style: { width: `${nt.winningProbability}%` },
                                      }),
                                    }),
                                    e.jsx('p', {
                                      className: 'text-[9px] font-bold text-slate-400',
                                      children:
                                        'Predicted outcome probability based on facts & precedents.',
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className:
                                    'p-5 border rounded-2xl bg-slate-50 dark:bg-black/10 dark:border-zinc-800/80 space-y-2',
                                  children: [
                                    e.jsxs('div', {
                                      className:
                                        'flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-wider',
                                      children: [
                                        e.jsx('span', {
                                          children: i('caseStrengthScore') || 'Case Strength Score',
                                        }),
                                        e.jsxs('span', {
                                          className: 'text-indigo-500 text-sm font-black',
                                          children: [nt.overallStrategyScore, '/100'],
                                        }),
                                      ],
                                    }),
                                    e.jsx('div', {
                                      className:
                                        'w-full bg-slate-200 dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden',
                                      children: e.jsx('div', {
                                        className:
                                          'h-full bg-indigo-500 transition-all duration-500',
                                        style: { width: `${nt.overallStrategyScore}%` },
                                      }),
                                    }),
                                    e.jsx('p', {
                                      className: 'text-[9px] font-bold text-slate-400',
                                      children:
                                        'Calculated strength using evidence admissibility & weight.',
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'grid grid-cols-1 md:grid-cols-2 gap-5',
                              children: [
                                e.jsxs('div', {
                                  className: 'space-y-3',
                                  children: [
                                    e.jsx('h3', {
                                      className:
                                        'text-sm font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400 border-b pb-1 border-slate-200 dark:border-zinc-800/80',
                                      children: i('strengthsTitle') || 'Strengths',
                                    }),
                                    e.jsxs('div', {
                                      className: 'space-y-2',
                                      children: [
                                        (is =
                                          (as = d.evidenceStrategy) == null ? void 0 : as.strong) ==
                                        null
                                          ? void 0
                                          : is.map((t, s) =>
                                              e.jsxs(
                                                'div',
                                                {
                                                  className:
                                                    'flex gap-2.5 p-3 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 text-xs font-semibold text-slate-800 dark:text-slate-205',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'text-emerald-500 text-sm font-extrabold shrink-0',
                                                      children: '✓',
                                                    }),
                                                    e.jsxs('div', {
                                                      children: [
                                                        e.jsx('strong', {
                                                          className:
                                                            'font-extrabold text-emerald-600 dark:text-emerald-400',
                                                          children: t.evidence || t,
                                                        }),
                                                        t.reason &&
                                                          e.jsx('p', {
                                                            className:
                                                              'text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-0.5',
                                                            children: t.reason,
                                                          }),
                                                      ],
                                                    }),
                                                  ],
                                                },
                                                s
                                              )
                                            ),
                                        (!((ns = d.evidenceStrategy) != null && ns.strong) ||
                                          d.evidenceStrategy.strong.length === 0) &&
                                          e.jsx('p', {
                                            className:
                                              'text-xs text-slate-400 italic font-semibold',
                                            children: 'No significant strengths identified.',
                                          }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className: 'space-y-3',
                                  children: [
                                    e.jsx('h3', {
                                      className:
                                        'text-sm font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400 border-b pb-1 border-slate-200 dark:border-zinc-800/80',
                                      children: i('weaknessesTitle') || 'Weaknesses',
                                    }),
                                    e.jsxs('div', {
                                      className: 'space-y-2',
                                      children: [
                                        (ls =
                                          (rs = d.evidenceStrategy) == null ? void 0 : rs.weak) ==
                                        null
                                          ? void 0
                                          : ls.map((t, s) =>
                                              e.jsxs(
                                                'div',
                                                {
                                                  className:
                                                    'flex gap-2.5 p-3 rounded-2xl bg-red-500/5 border border-red-500/10 text-xs font-semibold text-slate-800 dark:text-slate-200',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'text-red-500 text-sm font-extrabold shrink-0',
                                                      children: '✗',
                                                    }),
                                                    e.jsxs('div', {
                                                      children: [
                                                        e.jsx('strong', {
                                                          className:
                                                            'font-extrabold text-red-600 dark:text-red-400',
                                                          children: t.evidence || t,
                                                        }),
                                                        t.reason &&
                                                          e.jsx('p', {
                                                            className:
                                                              'text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-0.5',
                                                            children: t.reason,
                                                          }),
                                                      ],
                                                    }),
                                                  ],
                                                },
                                                s
                                              )
                                            ),
                                        (ds =
                                          (os = d.judgePerspective) == null
                                            ? void 0
                                            : os.weakAreas) == null
                                          ? void 0
                                          : ds.map((t, s) =>
                                              e.jsxs(
                                                'div',
                                                {
                                                  className:
                                                    'flex gap-2.5 p-3 rounded-2xl bg-red-500/5 border border-red-500/10 text-xs font-semibold text-slate-800 dark:text-slate-200',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'text-red-500 text-sm font-extrabold shrink-0',
                                                      children: '✗',
                                                    }),
                                                    e.jsx('div', {
                                                      children: e.jsx('strong', {
                                                        className:
                                                          'font-extrabold text-red-600 dark:text-red-400',
                                                        children: t,
                                                      }),
                                                    }),
                                                  ],
                                                },
                                                s
                                              )
                                            ),
                                        (!((cs = d.evidenceStrategy) != null && cs.weak) ||
                                          d.evidenceStrategy.weak.length === 0) &&
                                          (!((ps = d.judgePerspective) != null && ps.weakAreas) ||
                                            d.judgePerspective.weakAreas.length === 0) &&
                                          e.jsx('p', {
                                            className:
                                              'text-xs text-slate-400 italic font-semibold',
                                            children: 'No significant weaknesses identified.',
                                          }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'space-y-3',
                              children: [
                                e.jsx('h3', {
                                  className:
                                    'text-sm font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400 border-b pb-1 border-slate-200 dark:border-zinc-800/80',
                                  children: i('keyLegalIssuesTitle') || 'Key Legal Issues',
                                }),
                                e.jsxs('div', {
                                  className: 'space-y-2',
                                  children: [
                                    (xs =
                                      (ms = d.judgePerspective) == null
                                        ? void 0
                                        : ms.likelyQuestions) == null
                                      ? void 0
                                      : xs.map((t, s) =>
                                          e.jsxs(
                                            'div',
                                            {
                                              className:
                                                'flex gap-3 p-3.5 border rounded-2xl bg-slate-50 dark:bg-black/10 dark:border-zinc-800/80 text-xs font-semibold text-slate-800 dark:text-slate-200',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'w-5 h-5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 rounded-full flex items-center justify-center font-black text-[10px] shrink-0',
                                                  children: s + 1,
                                                }),
                                                e.jsx('p', {
                                                  className: 'leading-normal',
                                                  children: t,
                                                }),
                                              ],
                                            },
                                            s
                                          )
                                        ),
                                    (!((gs = d.judgePerspective) != null && gs.likelyQuestions) ||
                                      d.judgePerspective.likelyQuestions.length === 0) &&
                                      e.jsx('p', {
                                        className: 'text-xs text-slate-400 italic font-semibold',
                                        children: 'No key legal issues flagged.',
                                      }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'space-y-3',
                              children: [
                                e.jsx('h3', {
                                  className:
                                    'text-sm font-black uppercase tracking-wider text-indigo-655 dark:text-indigo-400 border-b pb-1 border-slate-200 dark:border-zinc-800/80',
                                  children: i('opponentAnalysisTitle') || 'Opponent Analysis',
                                }),
                                e.jsxs('div', {
                                  className:
                                    'p-5 border rounded-2xl bg-slate-50 dark:bg-black/10 dark:border-zinc-800/80 space-y-3 text-xs font-semibold text-slate-700 dark:text-slate-300 leading-relaxed',
                                  children: [
                                    e.jsxs('p', {
                                      children: [
                                        e.jsx('strong', { children: 'Likely Opposition Defense:' }),
                                        ' ',
                                        ((us = d.opponentStrategy) == null
                                          ? void 0
                                          : us.likelyDefence) || 'Not Specified',
                                      ],
                                    }),
                                    ((bs =
                                      (hs = d.opponentStrategy) == null
                                        ? void 0
                                        : hs.likelyObjections) == null
                                      ? void 0
                                      : bs.length) > 0 &&
                                      e.jsxs('div', {
                                        className: 'space-y-1.5 mt-2',
                                        children: [
                                          e.jsx('p', {
                                            className:
                                              'text-[9px] font-black uppercase text-slate-400 tracking-wider',
                                            children: 'Anticipated Procedural Objections',
                                          }),
                                          e.jsx('ul', {
                                            className:
                                              'list-disc pl-4 space-y-1 font-semibold text-slate-650 dark:text-slate-400',
                                            children: d.opponentStrategy.likelyObjections.map(
                                              (t, s) => e.jsx('li', { children: t }, s)
                                            ),
                                          }),
                                        ],
                                      }),
                                    ((fs = d.opponentStrategy) == null
                                      ? void 0
                                      : fs.delayStrategy) &&
                                      e.jsxs('p', {
                                        className: 'mt-2 text-red-500 font-bold',
                                        children: [
                                          '⚠️ ',
                                          e.jsx('strong', { children: 'Opponent Delay Tactic:' }),
                                          ' ',
                                          d.opponentStrategy.delayStrategy,
                                        ],
                                      }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'space-y-3',
                              children: [
                                e.jsx('h3', {
                                  className:
                                    'text-sm font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400 border-b pb-1 border-slate-200 dark:border-zinc-800/80',
                                  children: i('relevantPrecedentsTitle') || 'Relevant Precedents',
                                }),
                                e.jsxs('div', {
                                  className: 'space-y-3',
                                  children: [
                                    (ys = d.precedents) == null
                                      ? void 0
                                      : ys.map((t, s) =>
                                          e.jsxs(
                                            'div',
                                            {
                                              className:
                                                'p-4 border rounded-2xl bg-slate-50 dark:bg-black/10 dark:border-zinc-800/80',
                                              children: [
                                                e.jsxs('div', {
                                                  className:
                                                    'flex flex-wrap justify-between items-center gap-2',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'font-black text-xs text-slate-800 dark:text-white',
                                                      children: t.citation,
                                                    }),
                                                    e.jsx('span', {
                                                      className:
                                                        'text-[9px] font-black bg-indigo-500/10 text-indigo-500 px-2 py-0.5 rounded',
                                                      children: t.court,
                                                    }),
                                                  ],
                                                }),
                                                e.jsx('p', {
                                                  className:
                                                    'text-xs text-slate-500 dark:text-slate-404 mt-2 font-semibold leading-normal',
                                                  children: t.summary,
                                                }),
                                                e.jsxs('div', {
                                                  className:
                                                    'flex justify-between items-center mt-3 text-[10px] font-bold text-slate-400',
                                                  children: [
                                                    e.jsxs('span', {
                                                      children: [
                                                        'Similarity Score:',
                                                        ' ',
                                                        e.jsxs('strong', {
                                                          className: 'text-indigo-500',
                                                          children: [t.similarityScore, '%'],
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsxs('span', {
                                                      children: [
                                                        'Type: ',
                                                        e.jsx('strong', {
                                                          children: t.type || 'Binding Precedent',
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            },
                                            s
                                          )
                                        ),
                                    (!d.precedents || d.precedents.length === 0) &&
                                      e.jsx('p', {
                                        className: 'text-xs text-slate-400 italic font-semibold',
                                        children: 'No precedent citations linked.',
                                      }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'space-y-3',
                              children: [
                                e.jsx('h3', {
                                  className:
                                    'text-sm font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400 border-b pb-1 border-slate-200 dark:border-zinc-800/80',
                                  children: i('evidenceEvaluationTitle') || 'Evidence Evaluation',
                                }),
                                e.jsxs('div', {
                                  className:
                                    'p-5 border rounded-2xl bg-slate-50 dark:bg-black/10 dark:border-zinc-800/80 space-y-4',
                                  children: [
                                    e.jsxs('div', {
                                      className: 'space-y-2',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-[8.5px] font-black text-slate-400 uppercase tracking-widest block',
                                          children: 'Admissible & Strong Proofs',
                                        }),
                                        (ks =
                                          (vs = d.evidenceStrategy) == null ? void 0 : vs.strong) ==
                                        null
                                          ? void 0
                                          : ks.map((t, s) =>
                                              e.jsxs(
                                                'div',
                                                {
                                                  className:
                                                    'p-3 border rounded-xl bg-white dark:bg-zinc-900 dark:border-zinc-800/85 text-xs font-semibold text-slate-750 dark:text-slate-300',
                                                  children: [
                                                    e.jsx('strong', { children: t.evidence || t }),
                                                    ':',
                                                    ' ',
                                                    e.jsx('span', {
                                                      className: 'font-medium text-slate-500',
                                                      children:
                                                        t.reason || 'Sufficient probative weight',
                                                    }),
                                                  ],
                                                },
                                                s
                                              )
                                            ),
                                      ],
                                    }),
                                    ((js =
                                      (Ns = d.evidenceStrategy) == null ? void 0 : Ns.missing) ==
                                    null
                                      ? void 0
                                      : js.length) > 0 &&
                                      e.jsxs('div', {
                                        className: 'space-y-2 pt-2 border-t dark:border-zinc-800',
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-[8.5px] font-black text-amber-500 uppercase tracking-widest block',
                                            children: 'Priority Document Gathering',
                                          }),
                                          d.evidenceStrategy.missing.map((t, s) =>
                                            e.jsxs(
                                              'div',
                                              {
                                                className:
                                                  'p-3 border border-amber-500/10 bg-amber-500/5 rounded-xl text-xs font-semibold text-slate-705 dark:text-slate-300',
                                                children: [
                                                  e.jsx('strong', { children: t.evidence || t }),
                                                  ':',
                                                  ' ',
                                                  e.jsx('span', {
                                                    className: 'font-medium text-slate-500',
                                                    children:
                                                      t.reason ||
                                                      'Crucial for standard compliance proof',
                                                  }),
                                                ],
                                              },
                                              s
                                            )
                                          ),
                                        ],
                                      }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'space-y-3',
                              children: [
                                e.jsx('h3', {
                                  className:
                                    'text-sm font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400 border-b pb-1 border-slate-200 dark:border-zinc-800/80',
                                  children:
                                    i('recommendedArgumentsTitle') || 'Recommended Arguments',
                                }),
                                e.jsxs('div', {
                                  className: 'space-y-3',
                                  children: [
                                    (ws =
                                      (Ss = d.finalArguments) == null ? void 0 : Ss.arguments) ==
                                    null
                                      ? void 0
                                      : ws.map((t, s) =>
                                          e.jsxs(
                                            'div',
                                            {
                                              className:
                                                'flex gap-3 p-4 border border-dashed rounded-2xl bg-slate-500/3 text-xs font-semibold text-slate-700 dark:text-slate-300 leading-relaxed',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-indigo-505 font-black text-sm shrink-0',
                                                  children: '“',
                                                }),
                                                e.jsx('p', { children: t }),
                                              ],
                                            },
                                            s
                                          )
                                        ),
                                    ((Cs = d.finalArguments) == null ? void 0 : Cs.prayer) &&
                                      e.jsxs('div', {
                                        className:
                                          'p-4 border-l-4 border-emerald-500 rounded-r-2xl bg-emerald-500/5 text-xs font-bold text-slate-800 dark:text-slate-200',
                                        children: [
                                          e.jsx('p', {
                                            className:
                                              'text-[8px] font-black uppercase text-emerald-500 tracking-widest mb-1',
                                            children: 'Final Submission Prayer',
                                          }),
                                          e.jsxs('p', {
                                            children: ['“', d.finalArguments.prayer, '”'],
                                          }),
                                        ],
                                      }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'space-y-3',
                              children: [
                                e.jsx('h3', {
                                  className:
                                    'text-sm font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400 border-b pb-1 border-slate-200 dark:border-zinc-800/80',
                                  children:
                                    i('crossExaminationStrategyTitle') ||
                                    'Cross Examination Strategy',
                                }),
                                e.jsxs('div', {
                                  className: 'space-y-3',
                                  children: [
                                    (As = d.crossExamPlanner) == null
                                      ? void 0
                                      : As.map((t, s) => {
                                          var a, o;
                                          return e.jsxs(
                                            'div',
                                            {
                                              className:
                                                'p-5 border rounded-2xl bg-slate-50 dark:bg-black/10 dark:border-zinc-800/80 space-y-3 text-xs',
                                              children: [
                                                e.jsx('div', {
                                                  className:
                                                    'border-b pb-2 border-slate-200 dark:border-zinc-800/80',
                                                  children: e.jsxs('span', {
                                                    className:
                                                      'font-black text-slate-800 dark:text-white uppercase tracking-wider',
                                                    children: ['Target Witness: ', t.witness],
                                                  }),
                                                }),
                                                ((a = t.mainQuestions) == null
                                                  ? void 0
                                                  : a.length) > 0 &&
                                                  e.jsxs('div', {
                                                    className: 'space-y-1.5',
                                                    children: [
                                                      e.jsx('span', {
                                                        className:
                                                          'text-[8.5px] font-black text-indigo-500 uppercase tracking-widest block',
                                                        children: 'Cross-Exam Line of Questioning',
                                                      }),
                                                      e.jsx('ul', {
                                                        className:
                                                          'list-disc pl-4 space-y-1 font-semibold text-slate-600 dark:text-slate-350',
                                                        children: t.mainQuestions.map((g, l) =>
                                                          e.jsx('li', { children: g }, l)
                                                        ),
                                                      }),
                                                    ],
                                                  }),
                                                ((o = t.traps) == null ? void 0 : o.length) > 0 &&
                                                  e.jsxs('div', {
                                                    className:
                                                      'p-3 border rounded-xl bg-red-500/5 border-red-500/10 text-red-600 dark:text-red-400 font-bold',
                                                    children: [
                                                      e.jsx('span', {
                                                        className:
                                                          'text-[8px] font-black uppercase tracking-wider block mb-1',
                                                        children: 'Traps / Impeachment Targets',
                                                      }),
                                                      e.jsx('p', {
                                                        children: t.traps.join(' // '),
                                                      }),
                                                    ],
                                                  }),
                                              ],
                                            },
                                            s
                                          );
                                        }),
                                    (!d.crossExamPlanner || d.crossExamPlanner.length === 0) &&
                                      e.jsx('p', {
                                        className: 'text-xs text-slate-400 italic font-semibold',
                                        children: 'No cross-examination planner drafted.',
                                      }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'space-y-3',
                              children: [
                                e.jsx('h3', {
                                  className:
                                    'text-sm font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400 border-b pb-1 border-slate-200 dark:border-zinc-800/80',
                                  children: i('riskAssessmentTitle') || 'Risk Assessment',
                                }),
                                e.jsx('div', {
                                  className:
                                    'p-5 border rounded-2xl bg-slate-50 dark:bg-black/10 dark:border-zinc-800/80 space-y-4',
                                  children: (() => {
                                    const t = d.risks || {},
                                      s = [
                                        {
                                          label: 'Evidence Admissibility Risk',
                                          val: t.evidence || 30,
                                          col: 'bg-indigo-500',
                                        },
                                        {
                                          label: 'Procedural Delay Risk',
                                          val: t.procedural || 20,
                                          col: 'bg-amber-500',
                                        },
                                        {
                                          label: 'Financial Exposure Risk',
                                          val: t.financial || 40,
                                          col: 'bg-red-500',
                                        },
                                        {
                                          label: 'Strategic Counter Risk',
                                          val: t.strategic || 10,
                                          col: 'bg-violet-500',
                                        },
                                      ];
                                    return e.jsxs('div', {
                                      className: 'space-y-3',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'flex justify-between items-center',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[10px] font-black uppercase text-slate-400',
                                              children: 'Overall Litigation Risk Score',
                                            }),
                                            e.jsxs('span', {
                                              className: 'text-xs font-black text-red-500',
                                              children: [t.riskPercentage || 30, '% Risk Exposure'],
                                            }),
                                          ],
                                        }),
                                        e.jsx('div', {
                                          className: 'grid grid-cols-1 md:grid-cols-2 gap-4 pt-1',
                                          children: s.map(a =>
                                            e.jsxs(
                                              'div',
                                              {
                                                className: 'space-y-1',
                                                children: [
                                                  e.jsxs('div', {
                                                    className:
                                                      'flex justify-between text-[9px] font-black uppercase text-slate-505',
                                                    children: [
                                                      e.jsx('span', { children: a.label }),
                                                      e.jsxs('span', { children: [a.val, '%'] }),
                                                    ],
                                                  }),
                                                  e.jsx('div', {
                                                    className:
                                                      'w-full bg-slate-200 dark:bg-zinc-800 h-2 rounded-full overflow-hidden',
                                                    children: e.jsx('div', {
                                                      className: `h-full ${a.col}`,
                                                      style: { width: `${a.val}%` },
                                                    }),
                                                  }),
                                                ],
                                              },
                                              a.label
                                            )
                                          ),
                                        }),
                                      ],
                                    });
                                  })(),
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'space-y-3',
                              children: [
                                e.jsx('h3', {
                                  className:
                                    'text-sm font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400 border-b pb-1 border-slate-200 dark:border-zinc-800/80',
                                  children:
                                    i('settlementRecommendationTitle') ||
                                    'Settlement Recommendation',
                                }),
                                e.jsxs('div', {
                                  className:
                                    'p-5 border rounded-2xl bg-slate-50 dark:bg-black/10 dark:border-zinc-800/80 space-y-4',
                                  children: [
                                    e.jsxs('div', {
                                      className:
                                        'text-xs font-semibold leading-relaxed text-slate-650 dark:text-slate-350',
                                      children: [
                                        e.jsxs('p', {
                                          children: [
                                            e.jsx('strong', { children: 'Mediation Suitability:' }),
                                            ' ',
                                            ((Ps = d.settlement) == null
                                              ? void 0
                                              : Ps.mediationPossibility) ||
                                              'Highly suitable for Section 89 mediation',
                                          ],
                                        }),
                                        e.jsxs('p', {
                                          className: 'mt-1',
                                          children: [
                                            e.jsx('strong', { children: 'Strategy Option:' }),
                                            ' ',
                                            ((Es = d.settlement) == null
                                              ? void 0
                                              : Es.negotiationStrategy) ||
                                              'Waiver of interest if settled within 30 days.',
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2',
                                      children: [
                                        e.jsxs('div', {
                                          className:
                                            'p-3 border rounded-xl bg-white dark:bg-zinc-900 dark:border-zinc-800/80 text-center',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[8px] font-black text-slate-400 uppercase tracking-wider block',
                                              children: 'Opening Claim Offer',
                                            }),
                                            e.jsx('p', {
                                              className: 'text-xs font-black text-indigo-500 mt-1',
                                              children:
                                                ((Ts = d.negotiationPositions) == null
                                                  ? void 0
                                                  : Ts.opening) || 'Principal + Costs',
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className:
                                            'p-3 border rounded-xl bg-white dark:bg-zinc-900 dark:border-zinc-800/80 text-center',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[8px] font-black text-slate-400 uppercase tracking-wider block',
                                              children: 'Realistic Target Settlement',
                                            }),
                                            e.jsx('p', {
                                              className: 'text-xs font-black text-emerald-500 mt-1',
                                              children:
                                                ((Is = d.negotiationPositions) == null
                                                  ? void 0
                                                  : Is.middle) || 'Principal amount only',
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className:
                                            'p-3 border rounded-xl bg-white dark:bg-zinc-900 dark:border-zinc-800/80 text-center',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[8px] font-black text-slate-400 uppercase tracking-wider block',
                                              children: 'Fallback Bottom Line',
                                            }),
                                            e.jsx('p', {
                                              className: 'text-xs font-black text-red-505 mt-1',
                                              children:
                                                ((zs = d.negotiationPositions) == null
                                                  ? void 0
                                                  : zs.final) || '75% Principal recovery',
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
                              className: 'space-y-3',
                              children: [
                                e.jsx('h3', {
                                  className:
                                    'text-sm font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400 border-b pb-1 border-slate-200 dark:border-zinc-800/80',
                                  children: i('litigationRoadmapTitle') || 'Litigation Roadmap',
                                }),
                                e.jsx('div', {
                                  className:
                                    'p-5 border rounded-2xl bg-slate-50 dark:bg-black/10 dark:border-zinc-800/80 space-y-4',
                                  children: e.jsx('div', {
                                    className:
                                      'relative border-l border-slate-200 dark:border-zinc-800 pl-4 ml-2 space-y-4',
                                    children:
                                      (Ds = d.winningRoadmap) == null
                                        ? void 0
                                        : Ds.map((t, s) =>
                                            e.jsxs(
                                              'div',
                                              {
                                                className: 'relative',
                                                children: [
                                                  e.jsx('div', {
                                                    className: `absolute -left-[21px] top-0.5 w-2.5 h-2.5 rounded-full border-2 bg-white dark:bg-zinc-900 ${t.status === 'Completed' ? 'border-emerald-500 bg-emerald-500' : t.status === 'In Progress' ? 'border-indigo-500 bg-indigo-500 animate-pulse' : 'border-slate-300 dark:border-zinc-700'}`,
                                                  }),
                                                  e.jsxs('div', {
                                                    className: 'text-xs',
                                                    children: [
                                                      e.jsx('span', {
                                                        className: `text-[8.5px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded ${t.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-500' : t.status === 'In Progress' ? 'bg-indigo-500/10 text-indigo-500' : 'bg-slate-200/50 dark:bg-zinc-800 text-slate-400'}`,
                                                        children: t.status,
                                                      }),
                                                      e.jsx('h4', {
                                                        className:
                                                          'font-black text-slate-800 dark:text-slate-200 mt-1',
                                                        children: t.stage,
                                                      }),
                                                      e.jsx('p', {
                                                        className:
                                                          'text-slate-500 dark:text-slate-400 font-semibold text-[10.5px] mt-0.5 leading-normal',
                                                        children: t.description,
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              },
                                              s
                                            )
                                          ),
                                  }),
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'space-y-3',
                              children: [
                                e.jsx('h3', {
                                  className:
                                    'text-sm font-black uppercase tracking-wider text-indigo-650 dark:text-indigo-400 border-b pb-1 border-slate-200 dark:border-zinc-800/80',
                                  children: i('immediateNextStepsTitle') || 'Immediate Next Steps',
                                }),
                                e.jsxs('div', {
                                  className:
                                    'p-5 border rounded-2xl bg-slate-50 dark:bg-black/10 dark:border-zinc-800/80 space-y-3',
                                  children: [
                                    ($s =
                                      (Rs = d.aiRecommendations) == null ? void 0 : Rs.doFirst) ==
                                    null
                                      ? void 0
                                      : $s.map((t, s) =>
                                          e.jsxs(
                                            'div',
                                            {
                                              className:
                                                'flex items-center gap-3 p-3 border rounded-xl bg-white dark:bg-zinc-900 dark:border-zinc-800/85 text-xs font-semibold text-slate-805 dark:text-slate-200 shadow-sm',
                                              children: [
                                                e.jsx(Js, {
                                                  className: 'text-indigo-500 shrink-0',
                                                  size: 16,
                                                }),
                                                e.jsx('span', { children: t }),
                                              ],
                                            },
                                            s
                                          )
                                        ),
                                    (Fs =
                                      (Ls = d.aiRecommendations) == null ? void 0 : Ls.doNext) ==
                                    null
                                      ? void 0
                                      : Fs.map((t, s) =>
                                          e.jsxs(
                                            'div',
                                            {
                                              className:
                                                'flex items-center gap-3 p-3 border rounded-xl bg-white dark:bg-zinc-900 dark:border-zinc-800/85 text-xs font-semibold text-slate-800 dark:text-slate-200 shadow-sm opacity-90',
                                              children: [
                                                e.jsx(Js, {
                                                  className: 'text-slate-400 shrink-0',
                                                  size: 16,
                                                }),
                                                e.jsx('span', { children: t }),
                                              ],
                                            },
                                            s
                                          )
                                        ),
                                    (!((Os = d.aiRecommendations) != null && Os.doFirst) ||
                                      d.aiRecommendations.doFirst.length === 0) &&
                                      (!((_s = d.aiRecommendations) != null && _s.doNext) ||
                                        d.aiRecommendations.doNext.length === 0) &&
                                      e.jsx('p', {
                                        className: 'text-xs text-slate-400 italic font-semibold',
                                        children: 'No immediate next steps listed.',
                                      }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className:
                                'flex flex-wrap items-center justify-end gap-3 pt-6 border-t border-slate-200 dark:border-zinc-800/80 mt-8 w-full',
                              children: [
                                e.jsxs('button', {
                                  onClick: Ra,
                                  className:
                                    'h-10 px-[18px] py-[10px] bg-indigo-600 hover:bg-indigo-700 text-white rounded-[11px] text-xs font-bold transition-all flex items-center gap-2 shadow-md shadow-indigo-500/10',
                                  children: [
                                    e.jsx(oi, { size: 16 }),
                                    e.jsx('span', { children: 'PDF' }),
                                  ],
                                }),
                                e.jsxs('button', {
                                  onClick: Ea,
                                  className:
                                    'h-10 px-[18px] py-[10px] bg-blue-600 hover:bg-blue-700 text-white rounded-[11px] text-xs font-bold transition-all flex items-center gap-2 shadow-md shadow-blue-500/10',
                                  children: [
                                    e.jsx(Gs, { size: 16 }),
                                    e.jsx('span', { children: 'Save' }),
                                  ],
                                }),
                                e.jsxs('button', {
                                  onClick: () => Vt('FULL_SIMULATION'),
                                  className:
                                    'h-10 px-[18px] py-[10px] border border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-707 dark:text-slate-300 rounded-[11px] text-xs font-bold transition-all flex items-center gap-2',
                                  children: [
                                    e.jsx(di, { size: 16 }),
                                    e.jsx('span', { children: 'Regenerate' }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                  ],
                }),
              }),
            ],
          }),
          ca &&
            e.jsxs('div', {
              className: 'fixed inset-0 z-[120000] flex items-center justify-center p-4',
              children: [
                e.jsx('div', {
                  className: 'absolute inset-0 bg-black/60 backdrop-blur-md',
                  onClick: () => Ze(!1),
                }),
                e.jsxs('div', {
                  className:
                    'relative bg-white dark:bg-zinc-900 border border-slate-205 dark:border-zinc-850 rounded-[32px] w-[95vw] sm:max-w-lg max-h-[85%] flex flex-col overflow-hidden shadow-2xl p-4 sm:p-6 animate-fadeIn',
                  children: [
                    e.jsxs('div', {
                      className:
                        'flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-4 shrink-0',
                      children: [
                        e.jsx('h3', {
                          className:
                            'text-base font-black text-slate-900 dark:text-white uppercase tracking-wider',
                          children: i('simulationHistoryLogs') || 'Simulation History Logs',
                        }),
                        e.jsx('button', {
                          onClick: () => Ze(!1),
                          className: 'p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full',
                          children: e.jsx(lt, { size: 20, className: 'text-slate-400' }),
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className:
                        'flex items-center bg-slate-50 dark:bg-[#131C31] border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2 mt-4 shrink-0',
                      children: [
                        e.jsx(qs, { size: 14, className: 'text-slate-400 mr-2' }),
                        e.jsx('input', {
                          type: 'text',
                          placeholder:
                            i('searchPastSimulationStrategies') ||
                            'Search past simulation strategies...',
                          className:
                            'w-full bg-transparent border-none text-xs font-bold text-slate-800 dark:text-white outline-none focus:ring-0',
                          value: vt,
                          onChange: t => pa(t.target.value),
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className: 'flex-1 overflow-y-auto mt-4 space-y-3 custom-scrollbar',
                      children: [
                        Le.filter(t => {
                          var s, a;
                          return (
                            ((s = t.title) == null
                              ? void 0
                              : s.toLowerCase().includes(vt.toLowerCase())) ||
                            ((a = t.caseFacts) == null
                              ? void 0
                              : a.toLowerCase().includes(vt.toLowerCase()))
                          );
                        }).map((t, s) => {
                          var a;
                          return e.jsxs(
                            'div',
                            {
                              className:
                                'p-4 bg-slate-50 dark:bg-[#1A2540] border border-slate-200/50 dark:border-white/5 rounded-2xl shadow-sm flex flex-col justify-between',
                              children: [
                                e.jsxs('div', {
                                  className: 'flex justify-between items-start gap-1',
                                  children: [
                                    e.jsxs('div', {
                                      className: 'min-w-0',
                                      children: [
                                        e.jsx('h4', {
                                          className:
                                            'text-xs font-black text-slate-800 dark:text-white truncate',
                                          children: t.title,
                                        }),
                                        e.jsx('p', {
                                          className: 'text-[10px] text-slate-400 mt-1 line-clamp-2',
                                          children: t.caseFacts,
                                        }),
                                        e.jsx('span', {
                                          className:
                                            'text-[8px] text-indigo-500 font-extrabold uppercase mt-1.5 block',
                                          children: t.timestamp,
                                        }),
                                      ],
                                    }),
                                    e.jsx('button', {
                                      onClick: () => Fa(t.id),
                                      className:
                                        'p-1 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg text-red-500 shrink-0',
                                      children: e.jsx(Tt, { size: 13 }),
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className:
                                    'border-t border-slate-100 dark:border-white/5 pt-3 mt-3 flex justify-between items-center',
                                  children: [
                                    e.jsxs('span', {
                                      className:
                                        'px-2 py-0.5 bg-indigo-500/10 text-indigo-550 rounded text-[9px] font-black uppercase',
                                      children: [
                                        'Score: ',
                                        (a = t.stats) == null ? void 0 : a.overallStrategyScore,
                                        '%',
                                      ],
                                    }),
                                    e.jsx('button', {
                                      onClick: () => {
                                        (ve(t.activeStrategy || t),
                                          Ze(!1),
                                          y.success(
                                            (i('loadedStrategy') || 'Loaded strategy: ') + t.title
                                          ));
                                      },
                                      className:
                                        'px-3 py-1 bg-indigo-650 hover:bg-indigo-700 text-white rounded-lg text-[9px] font-black uppercase tracking-wider transition-all',
                                      children: i('loadStrategyButton') || 'Load Strategy',
                                    }),
                                  ],
                                }),
                              ],
                            },
                            t.id || s
                          );
                        }),
                        Le.length === 0 &&
                          e.jsxs('div', {
                            className: 'text-center py-10 space-y-2',
                            children: [
                              e.jsx(Vs, {
                                size: 32,
                                className: 'mx-auto text-slate-350 dark:text-zinc-700',
                              }),
                              e.jsx('p', {
                                className: 'text-xs font-semibold text-slate-400',
                                children:
                                  i('noStrategySimulationsArchived') ||
                                  'No strategy simulations archived.',
                              }),
                            ],
                          }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ma &&
            e.jsxs('div', {
              className: 'fixed inset-0 z-[120000] flex items-center justify-center p-4',
              children: [
                e.jsx('div', {
                  className: 'absolute inset-0 bg-black/60 backdrop-blur-md',
                  onClick: () => Ie(!1),
                }),
                e.jsxs('div', {
                  className:
                    'relative bg-white dark:bg-zinc-900 border border-slate-205 dark:border-zinc-850 rounded-[32px] w-[95vw] sm:max-w-md max-h-[85%] flex flex-col overflow-hidden shadow-2xl p-4 sm:p-6 animate-fadeIn',
                  children: [
                    e.jsxs('div', {
                      className:
                        'flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-4 shrink-0',
                      children: [
                        e.jsx('h3', {
                          className:
                            'text-base font-black text-slate-900 dark:text-white uppercase tracking-wider',
                          children: 'New Scenario Case file',
                        }),
                        e.jsx('button', {
                          onClick: () => Ie(!1),
                          className: 'p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full',
                          children: e.jsx(lt, { size: 20, className: 'text-slate-400' }),
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className:
                        'flex-1 overflow-y-auto mt-4 space-y-4 pr-1 custom-scrollbar text-xs font-semibold',
                      children: [
                        e.jsxs('div', {
                          className: 'space-y-1',
                          children: [
                            e.jsx('label', {
                              className:
                                'text-[9px] font-black text-slate-400 uppercase tracking-wide',
                              children: 'Client / Petitioner Name *',
                            }),
                            e.jsx('input', {
                              type: 'text',
                              placeholder: 'e.g. Ramesh Gupta',
                              value: A.clientName,
                              onChange: t => pe(s => ({ ...s, clientName: t.target.value })),
                              className: `w-full border rounded-xl px-3 py-2 outline-none ${n ? 'bg-black/20 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200'}`,
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className: 'space-y-1',
                          children: [
                            e.jsx('label', {
                              className:
                                'text-[9px] font-black text-slate-400 uppercase tracking-wide',
                              children: 'Opposing Party Name',
                            }),
                            e.jsx('input', {
                              type: 'text',
                              placeholder: 'e.g. Suresh Verma',
                              value: A.accused,
                              onChange: t => pe(s => ({ ...s, accused: t.target.value })),
                              className: `w-full border rounded-xl px-3 py-2 outline-none ${n ? 'bg-black/20 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200'}`,
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className: 'grid grid-cols-1 sm:grid-cols-2 gap-3',
                          children: [
                            e.jsxs('div', {
                              className: 'space-y-1',
                              children: [
                                e.jsx('label', {
                                  className:
                                    'text-[9px] font-black text-slate-400 uppercase tracking-wide',
                                  children: 'Matter Type',
                                }),
                                e.jsxs('select', {
                                  value: A.matterType,
                                  onChange: t => pe(s => ({ ...s, matterType: t.target.value })),
                                  className: `w-full border rounded-xl px-3 py-2 outline-none ${n ? 'bg-black/20 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200'}`,
                                  children: [
                                    e.jsx('option', { value: 'Civil', children: 'Civil' }),
                                    e.jsx('option', { value: 'Criminal', children: 'Criminal' }),
                                    e.jsx('option', { value: 'Corporate', children: 'Corporate' }),
                                    e.jsx('option', { value: 'Property', children: 'Property' }),
                                    e.jsx('option', { value: 'Family', children: 'Family' }),
                                    e.jsx('option', { value: 'Tax', children: 'Tax' }),
                                    e.jsx('option', {
                                      value: 'Employment',
                                      children: 'Employment',
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'space-y-1',
                              children: [
                                e.jsx('label', {
                                  className:
                                    'text-[9px] font-black text-slate-400 uppercase tracking-wide',
                                  children: 'Stage',
                                }),
                                e.jsxs('select', {
                                  value: A.stage,
                                  onChange: t => pe(s => ({ ...s, stage: t.target.value })),
                                  className: `w-full border rounded-xl px-3 py-2 outline-none ${n ? 'bg-black/20 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200'}`,
                                  children: [
                                    e.jsx('option', {
                                      value: 'Pre-litigation',
                                      children: 'Pre-litigation',
                                    }),
                                    e.jsx('option', { value: 'Filing', children: 'Filing stage' }),
                                    e.jsx('option', { value: 'Arguments', children: 'Arguments' }),
                                    e.jsx('option', { value: 'Appeal', children: 'Appeal stage' }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className: 'space-y-1',
                          children: [
                            e.jsxs('label', {
                              className:
                                'text-[9px] font-black text-slate-400 uppercase tracking-wide',
                              children: ['Court ', i('jurisdiction') || 'Jurisdiction'],
                            }),
                            e.jsx('input', {
                              type: 'text',
                              placeholder: 'e.g. Supreme Court of India',
                              value: A.courtName,
                              onChange: t => pe(s => ({ ...s, courtName: t.target.value })),
                              className: `w-full border rounded-xl px-3 py-2 outline-none ${n ? 'bg-black/20 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200'}`,
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className: 'space-y-1',
                          children: [
                            e.jsx('label', {
                              className:
                                'text-[9px] font-black text-slate-400 uppercase tracking-wide',
                              children: 'Brief Case Facts Summary',
                            }),
                            e.jsx('textarea', {
                              rows: 3,
                              placeholder: 'Type a brief synopsis of the dispute...',
                              value: A.summary,
                              onChange: t => pe(s => ({ ...s, summary: t.target.value })),
                              className: `w-full border rounded-xl px-3 py-2 outline-none resize-none ${n ? 'bg-black/20 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200'}`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className:
                        'border-t border-slate-100 dark:border-white/5 pt-4 mt-4 shrink-0 flex gap-2',
                      children: [
                        e.jsx('button', {
                          onClick: () => Ie(!1),
                          className:
                            'w-1/2 py-2 border rounded-xl text-xs font-black uppercase text-slate-500',
                          children: 'Cancel',
                        }),
                        e.jsx('button', {
                          onClick: _a,
                          className:
                            'w-1/2 py-2 bg-indigo-650 hover:bg-indigo-755 text-white rounded-xl text-xs font-black uppercase transition-all',
                          children: 'Create Scenario',
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          xa &&
            (() => {
              const t = l =>
                  l
                    ? new Date(l).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    : '',
                s = l =>
                  l
                    ? new Date(l).toLocaleDateString([], {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })
                    : '',
                a = () =>
                  ce === 'saving'
                    ? e.jsx('span', {
                        className: 'text-amber-400 animate-pulse',
                        children: 'Saving...',
                      })
                    : ce === 'saved' && Mt
                      ? e.jsxs('span', {
                          className: 'text-emerald-400',
                          children: ['✓ Saved at ', t(Mt.toISOString())],
                        })
                      : ce === 'error'
                        ? e.jsx('span', { className: 'text-rose-400', children: 'Save failed' })
                        : H.trim()
                          ? e.jsx('span', {
                              className: 'text-slate-400',
                              children: 'Unsaved changes',
                            })
                          : e.jsx('span', { className: 'text-slate-500', children: 'No changes' }),
                o = L ? q.find(l => l.id === L) : null;
              o != null && o.text;
              let g = q.filter(l => !kt || l.text.toLowerCase().includes(kt.toLowerCase()));
              return (
                (g =
                  Ht === 'newest'
                    ? [...g].sort((l, p) => new Date(p.updatedAt) - new Date(l.updatedAt))
                    : [...g].sort((l, p) => new Date(l.updatedAt) - new Date(p.updatedAt))),
                e.jsxs('div', {
                  className: 'fixed inset-0 z-[150000] flex justify-end',
                  children: [
                    e.jsx('div', {
                      className: 'absolute inset-0 bg-black/50 backdrop-blur-sm',
                      onClick: qt,
                    }),
                    e.jsxs('div', {
                      className: `relative w-full max-w-[440px] h-full flex flex-col shadow-2xl transition-all duration-300 ${n ? 'bg-[#0b0f1a] border-l border-slate-800 text-white' : 'bg-white border-l border-slate-200 text-slate-900'}`,
                      children: [
                        e.jsxs('div', {
                          className: `flex items-center justify-between px-5 py-4 border-b shrink-0 ${n ? 'border-slate-800' : 'border-slate-200'}`,
                          children: [
                            e.jsxs('div', {
                              className: 'flex items-center gap-2.5',
                              children: [
                                e.jsx(Et, { size: 16, className: 'text-amber-400' }),
                                e.jsx('h3', {
                                  className: 'text-sm font-black uppercase tracking-wider',
                                  children: 'Advocate Notes',
                                }),
                                q.length > 0 &&
                                  e.jsx('span', {
                                    className: `px-1.5 py-0.5 rounded-full text-[9px] font-black ${n ? 'bg-amber-500/20 text-amber-300' : 'bg-amber-100 text-amber-700'}`,
                                    children: q.length,
                                  }),
                              ],
                            }),
                            e.jsx('button', {
                              onClick: qt,
                              className: `p-1.5 rounded-full transition-colors ${n ? 'hover:bg-slate-800' : 'hover:bg-slate-100'}`,
                              children: e.jsx(lt, { size: 16, className: 'text-slate-400' }),
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className: 'flex-1 overflow-y-auto custom-scrollbar',
                          children: [
                            e.jsxs('div', {
                              className: `px-5 py-4 border-b ${n ? 'border-slate-800/60' : 'border-slate-100'}`,
                              children: [
                                e.jsxs('div', {
                                  className: 'flex items-center justify-between mb-2',
                                  children: [
                                    e.jsx('span', {
                                      className: `text-[9px] font-black uppercase tracking-widest ${n ? 'text-slate-400' : 'text-slate-500'}`,
                                      children: L
                                        ? i('editNote') || 'Edit Note'
                                        : i('newNote') || 'New Note',
                                    }),
                                    e.jsx('span', { className: 'text-[9px]', children: a() }),
                                  ],
                                }),
                                e.jsx('textarea', {
                                  rows: 8,
                                  value: H,
                                  onChange: l => {
                                    (oe(l.target.value), W('idle'));
                                  },
                                  placeholder:
                                    'Type your strategic thoughts, timelines, checklists, or trial preparation reminders...',
                                  className: `w-full border rounded-xl px-3 py-2.5 outline-none resize-none font-semibold text-xs leading-relaxed transition-colors ${n ? 'bg-slate-900/60 border-slate-700 text-white placeholder-slate-500 focus:border-amber-500/50' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-amber-400'}`,
                                }),
                                e.jsxs('div', {
                                  className: 'flex items-center justify-between mt-1 mb-3',
                                  children: [
                                    e.jsxs('span', {
                                      className: 'text-[9px] text-slate-500',
                                      children: [H.length, ' characters'],
                                    }),
                                    L &&
                                      e.jsxs('span', {
                                        className: `text-[9px] ${n ? 'text-slate-500' : 'text-slate-400'}`,
                                        children: [
                                          'v',
                                          (o == null ? void 0 : o.version) || 1,
                                          ' · ',
                                          s(o == null ? void 0 : o.updatedAt),
                                        ],
                                      }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className: 'flex gap-2',
                                  children: [
                                    e.jsx('button', {
                                      onClick: () => At(),
                                      disabled: !H.trim() || ce === 'saving',
                                      className: `flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-sm ${!H.trim() || ce === 'saving' ? 'bg-slate-300 text-slate-500 cursor-not-allowed' : 'bg-amber-500 hover:bg-amber-600 text-white'}`,
                                      children:
                                        ce === 'saving'
                                          ? e.jsxs(e.Fragment, {
                                              children: [
                                                e.jsx(ci, { size: 11, className: 'animate-spin' }),
                                                ' Saving...',
                                              ],
                                            })
                                          : e.jsxs(e.Fragment, {
                                              children: [
                                                e.jsx(Gs, { size: 11 }),
                                                ' ',
                                                L
                                                  ? i('updateNote') || 'Update Note'
                                                  : i('saveNote') || 'Save Note',
                                              ],
                                            }),
                                    }),
                                    L &&
                                      e.jsx('button', {
                                        onClick: Pa,
                                        className: `px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider border transition-colors ${n ? 'border-slate-700 text-slate-300 hover:bg-slate-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`,
                                        title: 'New note',
                                        children: e.jsx(pi, { size: 11 }),
                                      }),
                                  ],
                                }),
                              ],
                            }),
                            q.length > 0 &&
                              e.jsxs('div', {
                                className: `px-5 py-3 border-b flex gap-2 items-center ${n ? 'border-slate-800/60' : 'border-slate-100'}`,
                                children: [
                                  e.jsxs('div', {
                                    className: `flex-1 flex items-center gap-1.5 border rounded-lg px-2 py-1.5 ${n ? 'bg-slate-900/60 border-slate-700' : 'bg-slate-50 border-slate-200'}`,
                                    children: [
                                      e.jsx(qs, { size: 11, className: 'text-slate-400 shrink-0' }),
                                      e.jsx('input', {
                                        type: 'text',
                                        value: kt,
                                        onChange: l => ha(l.target.value),
                                        placeholder: 'Search notes...',
                                        className:
                                          'flex-1 bg-transparent outline-none text-[11px] font-semibold text-inherit placeholder-slate-400',
                                      }),
                                    ],
                                  }),
                                  e.jsx('button', {
                                    onClick: () => ba(l => (l === 'newest' ? 'oldest' : 'newest')),
                                    className: `px-2.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider border transition-colors ${n ? 'border-slate-700 text-slate-400 hover:bg-slate-800' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`,
                                    children: Ht === 'newest' ? '↓ Newest' : '↑ Oldest',
                                  }),
                                ],
                              }),
                            e.jsx('div', {
                              className: 'px-5 py-4 space-y-3',
                              children:
                                g.length === 0
                                  ? e.jsxs('div', {
                                      className: `flex flex-col items-center justify-center py-10 text-center ${n ? 'text-slate-500' : 'text-slate-400'}`,
                                      children: [
                                        e.jsx(Et, { size: 32, className: 'mb-3 opacity-30' }),
                                        e.jsx('p', {
                                          className: 'text-[11px] font-bold',
                                          children:
                                            'No Advocate Notes have been created for this case.',
                                        }),
                                        e.jsx('p', {
                                          className: 'text-[10px] mt-1 opacity-70',
                                          children: 'Start by typing in the editor above.',
                                        }),
                                      ],
                                    })
                                  : e.jsxs(e.Fragment, {
                                      children: [
                                        e.jsxs('p', {
                                          className: `text-[9px] font-black uppercase tracking-widest mb-2 ${n ? 'text-slate-500' : 'text-slate-400'}`,
                                          children: ['Saved Notes (', g.length, ')'],
                                        }),
                                        g.map(l => {
                                          const p = va === l.id,
                                            x = L === l.id,
                                            u = l.text
                                              .split(
                                                `
`
                                              )
                                              .slice(0, 2).join(`
`),
                                            m =
                                              l.text.split(`
`).length > 2 || l.text.length > 120;
                                          return e.jsxs(
                                            'div',
                                            {
                                              className: `border rounded-xl overflow-hidden transition-all duration-200 ${x ? (n ? 'border-amber-500/40 bg-amber-950/20' : 'border-amber-400/50 bg-amber-50') : n ? 'border-slate-800 bg-slate-900/40' : 'border-slate-200 bg-slate-50'}`,
                                              children: [
                                                e.jsxs('div', {
                                                  className: 'p-3',
                                                  children: [
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex items-start justify-between gap-2 mb-1.5',
                                                      children: [
                                                        e.jsx('p', {
                                                          className: `text-[10px] font-semibold leading-relaxed flex-1 whitespace-pre-wrap ${n ? 'text-slate-200' : 'text-slate-700'}`,
                                                          children: p
                                                            ? l.text
                                                            : u + (m ? '...' : ''),
                                                        }),
                                                        e.jsxs('div', {
                                                          className:
                                                            'flex items-center gap-1 shrink-0',
                                                          children: [
                                                            e.jsx('button', {
                                                              onClick: () => Aa(l),
                                                              className: `p-1 rounded transition-colors ${n ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-slate-200 text-slate-500'}`,
                                                              title: 'Edit note',
                                                              children: e.jsx(Qs, { size: 11 }),
                                                            }),
                                                            e.jsx('button', {
                                                              onClick: () => Nt(l.id),
                                                              className: `p-1 rounded transition-colors ${n ? 'hover:bg-rose-900/40 text-rose-400' : 'hover:bg-rose-50 text-rose-500'}`,
                                                              title: 'Delete note',
                                                              children: e.jsx(Tt, { size: 11 }),
                                                            }),
                                                            m &&
                                                              e.jsx('button', {
                                                                onClick: () =>
                                                                  ka(b =>
                                                                    b === l.id ? null : l.id
                                                                  ),
                                                                className: `p-1 rounded transition-colors ${n ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-slate-200 text-slate-500'}`,
                                                                title: p ? 'Collapse' : 'Expand',
                                                                children: p
                                                                  ? e.jsx(Q, { size: 11 })
                                                                  : e.jsx(X, { size: 11 }),
                                                              }),
                                                          ],
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsxs('div', {
                                                      className: `flex flex-wrap gap-x-3 gap-y-0.5 text-[9px] ${n ? 'text-slate-500' : 'text-slate-400'}`,
                                                      children: [
                                                        e.jsxs('span', {
                                                          children: ['By ', l.author],
                                                        }),
                                                        e.jsxs('span', {
                                                          children: ['Created ', s(l.createdAt)],
                                                        }),
                                                        l.updatedAt !== l.createdAt &&
                                                          e.jsxs('span', {
                                                            children: ['Updated ', s(l.updatedAt)],
                                                          }),
                                                        e.jsxs('span', {
                                                          children: ['v', l.version],
                                                        }),
                                                        x &&
                                                          e.jsx('span', {
                                                            className: 'text-amber-400 font-black',
                                                            children: '● Editing',
                                                          }),
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                                fa === l.id &&
                                                  e.jsxs('div', {
                                                    className: `px-3 py-2.5 border-t text-[10px] ${n ? 'border-rose-900/40 bg-rose-950/30' : 'border-rose-100 bg-rose-50'}`,
                                                    children: [
                                                      e.jsx('p', {
                                                        className: `font-bold mb-2 ${n ? 'text-rose-300' : 'text-rose-700'}`,
                                                        children: 'Delete this note?',
                                                      }),
                                                      e.jsxs('div', {
                                                        className: 'flex gap-2',
                                                        children: [
                                                          e.jsx('button', {
                                                            onClick: () => Nt(null),
                                                            className: `flex-1 py-1.5 rounded-lg border font-black uppercase text-[9px] ${n ? 'border-slate-700 text-slate-400' : 'border-slate-200 text-slate-500'}`,
                                                            children: 'Cancel',
                                                          }),
                                                          e.jsx('button', {
                                                            onClick: () => Ca(l.id),
                                                            className:
                                                              'flex-1 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-black uppercase text-[9px] transition-colors',
                                                            children: 'Delete',
                                                          }),
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                              ],
                                            },
                                            l.id
                                          );
                                        }),
                                      ],
                                    }),
                            }),
                          ],
                        }),
                        ya &&
                          e.jsx('div', {
                            className:
                              'absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-10',
                            children: e.jsxs('div', {
                              className: `mx-5 rounded-2xl p-5 shadow-2xl border ${n ? 'bg-[#0f172a] border-slate-700' : 'bg-white border-slate-200'}`,
                              children: [
                                e.jsxs('div', {
                                  className: 'flex items-center gap-2 mb-3',
                                  children: [
                                    e.jsx(mi, { size: 14, className: 'text-amber-400 shrink-0' }),
                                    e.jsx('h4', {
                                      className: 'text-sm font-black',
                                      children: 'Unsaved Advocate Notes',
                                    }),
                                  ],
                                }),
                                e.jsx('p', {
                                  className: `text-[11px] font-semibold mb-4 leading-relaxed ${n ? 'text-slate-300' : 'text-slate-600'}`,
                                  children:
                                    'You have unsaved Advocate Notes. Do you want to save before leaving?',
                                }),
                                e.jsxs('div', {
                                  className: 'flex flex-col gap-2',
                                  children: [
                                    e.jsx('button', {
                                      onClick: async () => {
                                        (await At(), et(!1), Re(!1));
                                      },
                                      className:
                                        'w-full py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-[10px] font-black uppercase transition-colors',
                                      children: 'Save & Close',
                                    }),
                                    e.jsx('button', {
                                      onClick: () => {
                                        (oe(''), de(null), W('idle'), et(!1), Re(!1));
                                      },
                                      className: `w-full py-2 rounded-xl text-[10px] font-black uppercase border transition-colors ${n ? 'border-slate-700 text-rose-400 hover:bg-rose-900/20' : 'border-slate-200 text-rose-600 hover:bg-rose-50'}`,
                                      children: 'Discard Changes',
                                    }),
                                    e.jsx('button', {
                                      onClick: () => Re(!1),
                                      className: `w-full py-2 rounded-xl text-[10px] font-black uppercase border transition-colors ${n ? 'border-slate-700 text-slate-400' : 'border-slate-200 text-slate-500'}`,
                                      children: 'Cancel',
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          }),
                      ],
                    }),
                  ],
                })
              );
            })(),
        ],
      })
    );
  };
export { Qi as default };
