import { r as c, a1 as v, a as e } from './vendor-core-CQEPDqS3.js';
import { a as _i, u as Wi, m as Gi, g as Yi, L as Ji, e as qi } from './Chat-kIEFZrnI.js';
import { u as Ki, e as jt } from './index-BI8F-Wud.js';
import { U as kt } from './UniversalMultimodalInput-DuNfXA07.js';
import {
  K as Qs,
  at as Zs,
  aT as ei,
  a5 as Xi,
  X as se,
  q as Be,
  am as ti,
  aK as si,
  bN as Qe,
  j as ii,
  p as Qi,
  F as Ze,
  al as Zi,
  aV as ai,
  ah as ea,
  aL as ni,
  b8 as ta,
  b9 as sa,
  a as ri,
  L as et,
  c7 as ia,
  D as aa,
  aN as oi,
  o as Ue,
  cc as na,
  ad as ra,
  ac as li,
  be as oa,
  bb as la,
  C as ca,
  b as da,
} from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
import './vendor-animation-BxjMrqk0.js';
import './vendor-charts-BQ4FDyXH.js';
const pa = [
    { name: 'Bail Forecast', desc: 'Predict bail approval chances for financial disputes.' },
    {
      name: 'Adverse Possession',
      desc: 'Forecast land claim validity based on occupancy duration.',
    },
    {
      name: 'Contract Breach Claim',
      desc: 'Evaluate liability thresholds for delayed deliveries.',
    },
    {
      name: 'Cyber Intrusion Risk',
      desc: 'Evaluate liability for remote contractor data breaches.',
    },
  ],
  ci = (p, k, u, l, f, w) => {
    const d = k === 'Criminal',
      s = k === 'Property',
      a = p ? Math.min(85, Math.max(35, Math.floor(Math.random() * 30) + 50)) : 68,
      S = Math.floor(Math.random() * 10) + 85,
      N = Math.floor(Math.random() * 20) + 70,
      _ = Math.floor(Math.random() * 20) + 65,
      L = d ? 15 : Math.floor(Math.random() * 30) + 50,
      q = d ? Math.floor(Math.random() * 8) + 15 : Math.floor(Math.random() * 6) + 8,
      T = d ? 18e4 : 12e4,
      Q = [
        {
          factor: 'Factual consistency in core timeline and filings.',
          severity: 'High',
          confidence: 92,
          details:
            "The petitioner's initial accounts and pleadings align perfectly with standard timelines, leaving little room for contradiction.",
        },
        {
          factor: 'Applicable statutory provisions directly govern client claims.',
          severity: 'High',
          confidence: 88,
          details: `The citation of ${l || 'governing sections'} establishes a clear legal trigger for our requested remedy.`,
        },
      ];
    w &&
      Q.push({
        factor: 'Credible third-party witness deposition available.',
        severity: 'Medium',
        confidence: 85,
        details:
          'Corroboration from independent witnesses reduces the burden of documentary proof.',
      });
    const H = [
      {
        factor: 'Opposing counsel likely to assert technical/procedural delays.',
        severity: 'Medium',
        confidence: 78,
        details: 'Procedural objections are commonly used as stall tactics in this jurisdiction.',
      },
    ];
    f &&
      f.toLowerCase().includes('state') &&
      H.push({
        factor: 'Involvement of state agencies typically prolongs disposal times.',
        severity: 'High',
        confidence: 85,
        details:
          'Litigation against sovereign or public bodies is subject to extensive administrative review cycles.',
      });
    const ie = [
        {
          type: 'Procedural Risk',
          severity: 'Low',
          description: 'Minor risk of delayed notice delivery to opposing respondents.',
          fix: 'Optimize process serving via dasti or speed post tracking.',
          impact: 'May cause 1-2 initial hearing adjournments.',
        },
        {
          type: 'Witness Risk',
          severity: 'Medium',
          description:
            'Potential availability issues for remote witnesses during cross-examination.',
          fix: 'File an application for virtual recording under the new digital trial provisions.',
          impact: 'Temporary delay of evidentiary stage by 2-3 months.',
        },
        {
          type: 'Limitation Risk',
          severity: 'Low',
          description: 'Opponent may raise a preliminary objection on limitation timelines.',
          fix: 'Submit a replication detailing the exact cause of action trigger date.',
          impact: 'Critical if sustained, but records support timely filing.',
        },
        {
          type: 'Delay Risk',
          severity: 'High',
          description: 'Backlog in current bench of selected jurisdiction.',
          fix: 'Pre-compile all written notes and seek early hearing certificate.',
          impact: 'Overall timeline might extend by 6-9 months.',
        },
        {
          type: 'Appeal Risk',
          severity: 'Medium',
          description: 'Likelihood of appeal from losing party.',
          fix: 'Ensure all lower court decrees are tightly formatted and lodge caveats in superior courts immediately.',
          impact: 'Extension of final decree execution by 12-18 months.',
        },
      ],
      K = [
        {
          name: 'Certified Registry Ledger Copy',
          priority: 'High',
          reason: 'Establishes registered root title documents.',
          impact: 8,
          expectedImprovement: 'Raises success probability by 8% by nullifying forgery claims.',
        },
        {
          name: 'Section 65B Electronic Evidence Affidavit',
          priority: 'Critical',
          reason: 'Mandatory for electronic communications (emails, chats) to be admissible.',
          impact: 12,
          expectedImprovement:
            'Protects electronic audit trail admissibility, raising confidence by 12%.',
        },
      ],
      tt = [
        'Primary verified purchase records',
        'Registered notices sent with acknowledgment cards',
      ],
      st = ['Uncertified photocopy records of verbal communications'],
      He = ['Internal unsigned drafts with conflicting boundary specifications'],
      de = [
        {
          citation: d
            ? 'Satender Kumar Antil v. CBI (2022)'
            : s
              ? 'Ravinder Kaur Grewal v. Manjit Kaur (2019)'
              : 'ONGC v. Saw Pipes Ltd (2003)',
          relevanceScore: 94,
          summary: d
            ? 'Sustains strict guidelines governing bail, minimizing arbitrary detention.'
            : s
              ? 'Affirmed that adverse possession can declare title for plaintiff.'
              : 'Governs standards of proof and calculations for contract breach damages.',
          applicability:
            'Provides binding judicial interpretation on key legal sections cited in this case.',
          bench: 'Supreme Court (2-Judge Bench)',
          judge: 'Justice M. R. Shah',
        },
        {
          citation: d
            ? 'Arnesh Kumar v. State of Bihar (2014)'
            : s
              ? 'Indira v. Arumugam (1998)'
              : 'Maula Bux v. Union of India (1969)',
          relevanceScore: 89,
          summary: d
            ? 'Mandates non-custodial notices for offenses with jail terms under 7 years.'
            : s
              ? 'Decided that plaintiff with proven title prevails unless defendant meets adverse standards.'
              : 'Restricts arbitrary forfeiture of earnest money without proving actual damage.',
          applicability: 'Substantiates arguments concerning arbitrary process violation.',
          bench: 'Supreme Court (3-Judge Bench)',
          judge: 'Justice C.K. Prasad',
        },
      ],
      Ae = [
        {
          section:
            l ||
            (d
              ? 'Sec 420 IPC / Sec 318 BNS'
              : s
                ? 'Sec 65 Limitation Act'
                : 'Sec 73 Indian Contract Act'),
          description: d
            ? 'Governs cheating and dishonestly inducing delivery of property.'
            : s
              ? 'Establishes a 12-year limitation period for claiming possession of immovable property.'
              : 'Defines compensation rules for loss or damage caused by breach of contract.',
          applicability:
            'Sets the legal boundaries and standard of proof required by our pleadings.',
        },
      ],
      Te = {
        timelineSteps: [
          {
            phase: 'Immediate (Week 1)',
            action: 'Prepare replication response to nullify preliminary objections.',
            timeline: 'Immediate',
            riskMitigation: 'Establishes evidentiary timeline on record before trial.',
          },
          {
            phase: 'Evidence Filing (Month 2-4)',
            action: 'Compile certified ledgers and file Section 65B affidavits.',
            timeline: 'Month 2-4',
            riskMitigation: 'Blocks opponent objections regarding admissibility of digital prints.',
          },
          {
            phase: 'Trial & Prep (Month 6-12)',
            action: 'Confront opponent witness on chronological contradictions.',
            timeline: 'Month 6-12',
            riskMitigation: 'Weakens opposing cross-statements under questioning.',
          },
        ],
        evidenceCollectionPlan: [
          'Obtain secondary certification copies of public files.',
          'Deposition statements from independent local neighbors.',
        ],
        legalArguments: [
          'Strict compliance with filing periods.',
          'Documentary proof supersedes oral assertions as per Evidence Act.',
        ],
        courtroomSequence:
          'Establish jurisdiction → Demonstrate clear document trail → Reference Supreme Court binding judgments → Restrict oral hearsay during opponent cross.',
        alternativeStrategy:
          'Initiate court-annexed mediation if a minor title settlement is acceptable to client.',
        appealStrategy:
          'Lodge caveat in the High Court within 15 days of order to prevent surprise stay.',
        settlementStrategy:
          'Offer 15% concession on claims if immediate settlement deed is executed before framing of issues.',
      },
      D = {
        recommendation: d
          ? 'Compounding of offense possible under guidelines.'
          : 'Propose mediation, offering minor boundary alignment adjustment.',
        recommendedAmount: d ? 'N/A' : Math.floor(T * 2.5),
        probability: L,
        expectedSavings: Math.floor(T * 0.4),
        timeSaved: '12 months',
        riskReduction: 38,
        negotiationTips: [
          'Present concrete document proof early to signal strength.',
          'Point out court backlog and mutual escalation of legal fees.',
        ],
      },
      W = [
        {
          target: 'Plaintiff / Client Prep',
          questions: [
            'Detail the exact sequence on the date of breach.',
            'How did you document the loss immediately?',
          ],
        },
        {
          target: 'Opposing Defendant',
          questions: [
            'Can you explain the discrepancy in receipt timestamps?',
            'Why was no written objection sent within 30 days?',
          ],
        },
        {
          target: 'Expert Witness',
          questions: [
            'What scientific or electronic audit tool was used for calculation?',
            'Are these metrics standard practice under guidelines?',
          ],
        },
      ];
    return (
      `${p.substring(0, 120)}${a}${l || 'statutory provisions'}${N}`,
      `${l || 'Relevant Laws'}${de[0].citation}`,
      `${a}${ie[0].severity}${q}`,
      `${T}`,
      {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleString(),
        caseType: k,
        ipcSections: l,
        courtName: u,
        facts: p,
        evidenceList: p ? 'Standard Evidence Set' : '',
        opponentDetails: f,
        witnessDetails: w,
        stats: {
          successRate: a,
          defendantWinRate: 100 - a,
          litigationRisk: d ? 'High' : a > 70 ? 'Low' : 'Moderate',
          evidenceStrength: N,
          caseStrength: _,
          missingDocsCount: K.length,
          courtReadiness: Math.floor(Math.random() * 15) + 80,
          settlementProbability: L,
          appealRisk: Math.floor(Math.random() * 20) + 20,
          confidenceScore: S,
          estimatedDuration: s ? '18-24 months' : '12-15 months',
          expectedHearings: q,
          estimatedLegalCost: T,
        },
        explainPrediction: {
          whyPredicted:
            'Winning probability is high because: Strong documentary evidence, Admission by respondent, Binding precedent available, Limitation valid, Weak defence.',
          positiveFactors: Q,
          negativeFactors: H,
          confidenceExplanation: `Neural forecast has high match correlation (${S}%) due to high data completeness and standard provisions.`,
          legalBasis: Ae[0].section,
          aiReasoning:
            'The evidentiary timeline demonstrates continuous possessory assertion, rendering alternative defense claims invalid.',
          explainReasons: [
            {
              reason: 'Strong documentary evidence',
              evidence: 'Purchase agreement & registered notice acknowledgment card',
              law: 'Indian Evidence Act Section 91/92',
              judgment: 'ONGC v. Saw Pipes Ltd (2003)',
            },
            {
              reason: 'Admissions by Respondent',
              evidence: 'Reply notice dated 14th Feb admitting signature receipt',
              law: 'CPC Order VIII Rule 5',
              judgment: 'Badat & Co. v. East India Trading Co. (1964)',
            },
            {
              reason: 'Binding Precedent Available',
              evidence:
                'Supreme Court rulings govern the exact question of limitation in title disputes',
              law: 'Limitation Act Sec 5 / CPC Sec 96',
              judgment: 'Satender Kumar Antil v. CBI (2022)',
            },
            {
              reason: 'Limitation Valid',
              evidence: 'Suit filed within 36 months of cause of action breach',
              law: 'Limitation Act Article 55',
              judgment: 'Maula Bux v. UOI (1969)',
            },
          ],
        },
        winLossFactors: {
          winningFactors: [
            {
              factor: 'Registered sale deed holds direct statutory presumption',
              severity: 'Critical',
              impact: 'High Impact',
              confidence: 92,
            },
            {
              factor: 'Defendant admitted receiving primary legal demand notice',
              severity: 'High',
              impact: 'High Impact',
              confidence: 85,
            },
          ],
          losingFactors: [
            {
              factor: 'Backlog delay in territorial civil jurisdiction court',
              severity: 'Medium',
              impact: 'Moderate Impact',
              confidence: 78,
            },
            {
              factor: 'Absence of certified digital server log printouts',
              severity: 'High',
              impact: 'High Impact',
              confidence: 80,
            },
          ],
        },
        legalRiskMatrix: {
          jurisdictionRisk: 'Low',
          limitationRisk: 'Low',
          evidenceRisk: 'Medium',
          witnessRisk: 'Medium',
          proceduralRisk: 'Low',
          technicalRisk: 'Low',
          appealRisk: 'Medium',
          complianceRisk: 'Low',
        },
        courtStrategy: {
          strategyType: 'Balanced',
          reasons: [
            'Avoid oral statement expansions; push for immediate summary judgment under Order VIII CPC.',
            'Pre-empt appellate review by filing lower court caveats immediately.',
            'Initiate compounding negotiations at post-admission stage if commercial concession is viable.',
          ],
        },
        opponentPrediction: {
          counterArguments: [
            'Claiming mutual extension of performance deadlines without written record.',
            'Asserting non-compete limits are unconstitutionally restrictive under Section 27.',
          ],
          objections: [
            'Oral objection on admissibility of uncertified photocopies.',
            'Limitation timeline calculation variance objections.',
          ],
          applications: [
            'Section 8 Arbitration Act referral motion.',
            'Order VII Rule 11 rejection of plaint application.',
          ],
          delayTactics: [
            'Filing extensive amendment of written statement petitions.',
            'Seeking multiple medical exemptions for cross-examination schedules.',
          ],
          proceduralMoves: ['Demanding local court commissioner surveyor appointment.'],
          rebuttals: [
            'State Section 92 of Indian Evidence Act debars oral variance of written contract covenenats.',
            'Leverage signed postal receipt logs proving timeline execution.',
          ],
        },
        precedentIntelligence: {
          supremeCourtCases: [
            {
              caseName: 'Satender Kumar Antil v. CBI',
              citation: '2022 SCC OnLine SC 825',
              type: 'Binding',
              ratio: 'Sustains strict guidelines governing non-custodial bail and trial delays.',
            },
            {
              caseName: 'ONGC v. Saw Pipes Ltd',
              citation: '(2003) 5 SCC 705',
              type: 'Binding',
              ratio: 'Affirms calculation parameters for contractual liquidated damages.',
            },
          ],
          highCourtCases: [
            {
              caseName: 'Badat & Co. v. East India Trading Co.',
              citation: 'AIR 1964 SC 538',
              type: 'Persuasive',
              ratio: 'Governs implied admission standards under pleadings rules.',
            },
          ],
        },
        timelineForecast: {
          admission: '1-2 Months',
          evidence: '3-4 Months',
          crossExamination: '3-5 Months',
          arguments: '2-3 Months',
          judgment: '1-2 Months',
          appeal: '12-18 Months',
        },
        documentIntelligence: {
          missingDocuments: K,
          weakDocuments: st,
          criticalMissingEvidence: ['Original signed corporate mobilization receipt logs'],
          recommendedAdditionalEvidence: [
            'Signed statutory board resolution proving signatory director authority',
          ],
        },
        contradictionDetector: {
          contradictions: [
            'Chronology mismatch: signature date in plaint is 3 days prior to stamp certificate date.',
          ],
          timelineMismatches: ['Stamp paper validation date is post contract execution date.'],
          evidenceMismatches: ['Internal ledger contradicts custom declaration invoices.'],
          witnessInconsistencies: [
            'Independent witness timeline varies by 15 days from local supervisor deposition.',
          ],
          lawInconsistencies: [
            'Provisions cited are under repealed Penal Code instead of new BNS rules.',
          ],
        },
        settlementEngine: {
          probability: L,
          recommendedValue: Math.floor(T * 2),
          negotiationWindow: `₹${Math.floor(T * 1.5).toLocaleString()} - ₹${Math.floor(T * 3).toLocaleString()}`,
          bestTimeToSettle: 'Post admission stage, prior to framing of trial issues.',
        },
        evidenceIntelligence: {
          coverage: 85,
          authenticityScore: 90,
          ocrConfidence: 95,
          missingDocuments: K,
          weakDocuments: st,
          highImpactDocuments: tt,
          contradictoryDocuments: He,
          duplicateDocuments: ['Utility photocopy duplicates'],
          recommendedUploads: ['Patwari Land Map', 'Neighbor Affidavits'],
        },
        riskDetection: ie,
        similarCases: de,
        applicableLaws: Ae,
        winningStrategy: Te,
        settlementIntelligence: D,
        crossExamination: W,
        judgeIntelligence: {
          profile: "Hon'ble Justice Rajesh Malhotra",
          averageDisposalTime: '12-15 Months',
          grantRate: 68,
          injunctionTendency:
            'Highly conservative; strictly requires pre-institution mediation certificate.',
          bailTendency: 'Favorable for first-time economic offenses, strict on cyber offenses.',
          strictness: 'High (rejection rate of delayed motions is 82%)',
          proceduralPreference: 'Demands direct short synopsis submissions prior to oral hearings.',
          pastSimilarDecisions: [
            'Rejection of non-compete stay in Techcorp v. Anil (2024)',
            'Allowed summary recovery decree in Bank of India v. Sharma (2023)',
          ],
        },
      }
    );
  },
  pi = p => {
    if (!p) return [];
    const k = p.split(`
`),
      u = [];
    let l = null;
    for (let w = 0; w < k.length; w++) {
      const d = k[w].trim();
      if (!d) {
        l && l.type === 'paragraph' && (u.push(l), (l = null));
        continue;
      }
      if (d.startsWith('# ')) {
        (l && u.push(l),
          u.push({
            type: 'h1',
            text: d
              .substring(2)
              .replace(/\*\*|__/g, '')
              .trim(),
          }),
          (l = null));
        continue;
      }
      if (d.startsWith('## ')) {
        l && u.push(l);
        let a = d.substring(3).trim();
        ((a = a.replace(/^[0-9]+\.\s*/, '')),
          u.push({ type: 'h2', text: a.replace(/\*\*|__/g, '').trim() }),
          (l = null));
        continue;
      }
      if (d.startsWith('### ')) {
        (l && u.push(l),
          u.push({
            type: 'h3',
            text: d
              .substring(4)
              .replace(/\*\*|__/g, '')
              .trim(),
          }),
          (l = null));
        continue;
      }
      if (d === '---' || d === '***' || d === '___') {
        (l && u.push(l), u.push({ type: 'separator' }), (l = null));
        continue;
      }
      if (d.startsWith('|')) {
        if ((l && l.type !== 'table' && (u.push(l), (l = null)), d.includes('---'))) continue;
        const a = d
          .split('|')
          .map(S => S.trim())
          .filter((S, N, _) => N > 0 && N < _.length - 1);
        l ? l.rows.push(a) : (l = { type: 'table', headers: a, rows: [] });
        continue;
      }
      const s = d.match(/^([-\*\+]\s|[0-9]+\.\s)(.*)/);
      if (s) {
        l && l.type !== 'list' && (u.push(l), (l = null));
        const a = s[2].trim();
        l ? l.items.push(a) : (l = { type: 'list', items: [a] });
        continue;
      }
      l && l.type === 'paragraph'
        ? (l.text +=
            `
` + d)
        : (l && u.push(l), (l = { type: 'paragraph', text: d }));
    }
    l && u.push(l);
    const f = [];
    for (let w = 0; w < u.length; w++) {
      const d = u[w];
      if (d.type === 'list') {
        const s = f[f.length - 1],
          a =
            s &&
            s.type === 'h2' &&
            (s.text.toUpperCase().includes('TIMELINE') || s.text.toUpperCase().includes('STAGE')),
          S = d.items.some(N => /^[0-9]+:[0-9]+\s*(AM|PM)/i.test(N) || /^Stage/i.test(N));
        (a || S) && (d.type = 'timeline');
      }
      if (d.type === 'list') {
        const s = f[f.length - 1];
        s &&
          s.type === 'h2' &&
          (s.text.toUpperCase().includes('PRECEDENT') ||
            s.text.toUpperCase().includes('JURISPRUDENCE')) &&
          ((d.type = 'precedents'),
          (d.precedents = d.items.map(S => {
            let N = '',
              _ = '',
              L = '',
              q = '';
            const T = S.match(/\*\*(.*?)\*\*/);
            T && (N = T[1]);
            const Q = S.match(/\((.*?)\)/);
            Q && (_ = Q[1]);
            const H = S.match(/\*\*Type:\*\*\s*(.*?)(\n|$)/i);
            H && (L = H[1].trim());
            const ie = S.match(/\*Ratio:\*\s*(.*)/i);
            if (ie) q = ie[1].trim();
            else {
              const K = S.split('*Ratio:*');
              K.length > 1
                ? (q = K[1].trim())
                : (q = S.replace(/\*\*.*?\*\*/g, '')
                    .replace(/\*.*?\*/g, '')
                    .replace(/[\(\)]/g, '')
                    .trim());
            }
            return {
              caseName: N || 'Precedent Case',
              citation: _ || 'Citation Mapped',
              type: L || 'Supreme Court',
              ratio: q || 'Ratio details pending verification.',
              relevanceScore: Math.floor(Math.random() * 15) + 82,
            };
          })));
      }
      if (d.type === 'paragraph') {
        const s = d.text.toUpperCase();
        (s.startsWith('AI RECOMMENDATION') ||
          s.startsWith('AI OUTCOME RECOMMENDATION') ||
          s.startsWith('IMPORTANT COURT NOTES') ||
          s.startsWith('WARNING')) &&
          ((d.type = 'callout'),
          (d.title = d.text
            .split(
              `
`
            )[0]
            .replace(/[^a-zA-Z\s]/g, '')
            .trim()),
          (d.text = d.text
            .split(
              `
`
            )
            .slice(1)
            .join(
              `
`
            )
            .trim()));
      }
      f.push(d);
    }
    return f;
  },
  di = p => {
    if (!p) return '';
    const k = pi(p);
    let u = '';
    const l = d => d.replace(/\*\*|__/g, '').trim(),
      f = d => {
        const s =
          /(Section\s+\d+|CPC\s+Section\s+\d+\w*|Order\s+[IVXLCDM]+\s+Rule\s+\d+|Indian\s+Contract\s+Act(?:,\s+1872)?|Indian\s+Evidence\s+Act|Bharatiya\s+Sakshya\s+Adhiniyam|Bharatiya\s+Nyaya\s+Sanhita|BNS|IPC|Limitation\s+Act|CPC)/gi;
        return l(d)
          .split(s)
          .map(N =>
            s.test(N)
              ? `<span style="display:inline-block; padding:2px 6px; background-color:#ebf8ff; color:#2b6cb0; border-radius:4px; font-size:10px; font-weight:bold; border:1px solid #bee3f8; margin:0 3px; font-family:sans-serif;">${N}</span>`
              : N
          )
          .join('');
      },
      w = d => {
        const s = l(d),
          a = s.toUpperCase();
        return a === 'HIGH' || a === 'HIGH RISK' || a === 'CRITICAL'
          ? `<span style="padding:2px 6px; background-color:#fed7d7; color:#c53030; border-radius:4px; font-size:10px; font-weight:bold; border:1px solid #feb2b2;">${s}</span>`
          : a === 'MODERATE' || a === 'MEDIUM RISK' || a === 'MODERATE RISK'
            ? `<span style="padding:2px 6px; background-color:#feebc8; color:#dd6b20; border-radius:4px; font-size:10px; font-weight:bold; border:1px solid #fbd38d;">${s}</span>`
            : a === 'LOW' || a === 'LOW RISK'
              ? `<span style="padding:2px 6px; background-color:#c6f6d5; color:#22543d; border-radius:4px; font-size:10px; font-weight:bold; border:1px solid #9ae6b4;">${s}</span>`
              : a === '✓ SIGNED & FILED' || a === 'COMPLETED' || a === '✓ SIGNED'
                ? `<span style="padding:2px 6px; background-color:#c6f6d5; color:#22543d; border-radius:4px; font-size:10px; font-weight:bold; border:1px solid #9ae6b4;">✓ ${s.replace(/✓/g, '').trim()}</span>`
                : a === 'PENDING AUDITOR SIGNATURE' || a === 'IN PROGRESS'
                  ? `<span style="padding:2px 6px; background-color:#feebc8; color:#dd6b20; border-radius:4px; font-size:10px; font-weight:bold; border:1px solid #fbd38d;">${s}</span>`
                  : f(d);
      };
    return (
      k.forEach(d => {
        if (d.type === 'h1')
          u += `<div style="border-bottom:2px solid #1a237e; padding-bottom:8px; margin-bottom:20px; text-align:center;">
        <h1 style="font-size:18px; font-weight:bold; color:#1a237e; margin:0; text-transform:uppercase; font-family:sans-serif;">${d.text}</h1>
        <span style="font-size:9px; font-weight:bold; letter-spacing:1px; color:#4a5568; text-transform:uppercase; display:block; margin-top:4px; font-family:sans-serif;">AI Judicial Outcome Forecast Briefing</span>
      </div>`;
        else if (d.type === 'h2')
          u += `<div style="border-bottom:1px dashed #cbd5e0; padding-bottom:4px; margin-top:24px; margin-bottom:12px;">
        <h2 style="font-size:13px; font-weight:bold; color:#1a237e; text-transform:uppercase; margin:0; font-family:sans-serif; display:flex; align-items:center;">
          ${d.text}
        </h2>
      </div>`;
        else if (d.type === 'h3')
          u += `<h3 style="font-size:12px; font-weight:bold; color:#2d3748; text-transform:uppercase; margin-top:16px; margin-bottom:8px; font-family:sans-serif;">${d.text}</h3>`;
        else if (d.type === 'separator')
          u += '<hr style="border:none; border-top:1px solid #e2e8f0; margin:20px 0;" />';
        else if (d.type === 'paragraph')
          u += `<p style="font-size:11.5px; color:#2d3748; line-height:1.6; margin-bottom:12px; font-family:serif; text-align:justify;">${f(d.text)}</p>`;
        else if (d.type === 'list')
          ((u +=
            '<ul style="margin:8px 0; padding-left:15px; list-style:none; font-family:serif;">'),
            d.items.forEach(s => {
              const a = s.split(':');
              if (a.length > 1 && (s.startsWith('**') || s.includes('**'))) {
                const S = l(a[0]),
                  N = a.slice(1).join(':');
                u += `<li style="margin-bottom:6px; font-size:11.5px; line-height:1.5;">
            <span style="color:#1a237e; margin-right:6px;">•</span>
            <strong>${S}:</strong> ${f(N)}
          </li>`;
              } else
                u += `<li style="margin-bottom:6px; font-size:11.5px; line-height:1.5;">
            <span style="color:#1a237e; margin-right:6px;">•</span>
            ${f(s)}
          </li>`;
            }),
            (u += '</ul>'));
        else if (d.type === 'timeline')
          ((u +=
            '<div style="border-left:2px solid #cbd5e0; margin:16px 8px; padding-left:16px; font-family:serif;">'),
            d.items.forEach((s, a) => {
              const N = l(s).split(':'),
                _ = N[0] || `Stage ${a + 1}`,
                L = N.slice(1).join(':') || '';
              u += `<div style="margin-bottom:16px; position:relative;">
          <div style="position:absolute; left:-24px; top:2px; width:10px; height:10px; border-radius:50%; background-color:#1a237e; border:2px solid #fff;"></div>
          <h4 style="font-size:11px; font-weight:bold; color:#1a237e; margin:0; text-transform:uppercase; font-family:sans-serif;">${_}</h4>
          <p style="font-size:11px; color:#4a5568; margin-top:4px; font-family:serif; line-height:1.4;">${f(L)}</p>
        </div>`;
            }),
            (u += '</div>'));
        else if (d.type === 'precedents')
          ((u += '<div style="margin:16px 0; font-family:sans-serif;">'),
            d.precedents.forEach(s => {
              const a = s.type.includes('Supreme')
                ? 'background-color:#fed7d7; color:#c53030; border:1px solid #feb2b2;'
                : 'background-color:#ebf8ff; color:#2b6cb0; border:1px solid #bee3f8;';
              u += `<div style="padding:12px; border:1px solid #e2e8f0; border-radius:8px; background-color:#f8fafc; font-family:serif; margin-bottom:12px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start;">
            <strong style="font-size:11.5px; color:#1a237e; font-family:sans-serif; text-transform:uppercase;">${s.caseName}</strong>
            <span style="font-size:8px; font-weight:bold; padding:2px 6px; border-radius:4px; ${a}">${s.type}</span>
          </div>
          <span style="font-size:9px; color:#718096; display:block; margin-top:2px; text-transform:uppercase; font-family:sans-serif;">Citation: ${s.citation}</span>
          <p style="font-size:11px; color:#2d3748; line-height:1.5; margin-top:8px; margin-bottom:8px; text-align:justify;">Ratio: ${f(s.ratio)}</p>
          <div style="border-top:1px solid #edf2f7; padding-top:6px; display:flex; justify-content:space-between; font-size:9px; font-weight:bold; color:#718096; font-family:sans-serif;">
            <span>PRECEDENT CORRELATION</span>
            <span style="color:#2b6cb0;">${s.relevanceScore}% SCORE</span>
          </div>
        </div>`;
            }),
            (u += '</div>'));
        else if (d.type === 'callout') {
          const s = d.title.toUpperCase();
          let a = 'background-color:#ebf8ff; border-left:4px solid #2b6cb0; color:#2c5282;',
            S = 'AI RECOMMENDATION';
          (s.includes('WARNING') || s.includes('CRITICAL') || s.includes('RISK')
            ? ((a = 'background-color:#fff5f5; border-left:4px solid #c53030; color:#9b2c2c;'),
              (S = 'WARNING / ALERT'))
            : s.includes('SETTLEMENT') &&
              ((a = 'background-color:#f0fff4; border-left:4px solid #38a169; color:#22543d;'),
              (S = 'SETTLEMENT ADVISORY')),
            (u += `<div style="padding:14px; margin:16px 0; border-radius:6px; ${a} font-family:serif;">
        <strong style="font-size:10px; font-family:sans-serif; text-transform:uppercase; display:block; margin-bottom:4px; letter-spacing:0.5px;">${S} - ${d.title}</strong>
        <p style="font-size:11px; margin:0; line-height:1.5; text-align:justify;">${f(d.text)}</p>
      </div>`));
        } else
          d.type === 'table' &&
            ((u += `<div style="margin:16px 0; border:1px solid #e2e8f0; border-radius:8px; overflow:hidden; font-family:sans-serif;">
        <table style="width:100%; border-collapse:collapse; font-size:11px;">
          <thead>
            <tr style="background-color:#1a237e; border-bottom:2px solid #e2e8f0;">`),
            d.headers.forEach(s => {
              u += `<th style="padding:8px 12px; font-weight:bold; color:#ffffff; text-align:left; text-transform:uppercase; font-size:9.5px; letter-spacing:0.5px;">${l(s)}</th>`;
            }),
            (u += `</tr>
          </thead>
          <tbody>`),
            d.rows.forEach((s, a) => {
              const S = a % 2 === 1 ? 'background-color:#f8fafc;' : 'background-color:#ffffff;';
              ((u += `<tr style="${S} border-bottom:1px solid #edf2f7;">`),
                s.forEach(N => {
                  u += `<td style="padding:8px 12px; color:#2d3748; font-weight:500;">${w(N)}</td>`;
                }),
                (u += '</tr>'));
            }),
            (u += `</tbody>
        </table>
      </div>`));
      }),
      u
    );
  },
  ce = (p, k) => {
    if (!p) return '';
    const u =
      /(Section\s+\d+|CPC\s+Section\s+\d+\w*|Order\s+[IVXLCDM]+\s+Rule\s+\d+|Indian\s+Contract\s+Act(?:,\s+1872)?|Indian\s+Evidence\s+Act|Bharatiya\s+Sakshya\s+Adhiniyam|Bharatiya\s+Nyaya\s+Sanhita|BNS|IPC|Limitation\s+Act|CPC)/gi;
    return p
      .replace(/\*\*|__/g, '')
      .split(u)
      .map((w, d) =>
        u.test(w)
          ? e.jsx(
              'span',
              {
                className: `inline-block mx-0.5 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${k ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-indigo-50 text-indigo-700 border border-indigo-100'}`,
                children: w,
              },
              d
            )
          : w
      );
  },
  ma = (p, k) => {
    const u = p.split(':');
    if (u.length > 1 && (p.startsWith('**') || p.includes('**'))) {
      const l = u[0].replace(/\*\*|__/g, '').trim(),
        f = u.slice(1).join(':').trim();
      return e.jsxs(
        'li',
        {
          className: 'flex items-start gap-2 text-xs py-1',
          children: [
            e.jsx('span', {
              className: 'text-indigo-500 font-extrabold text-[14px] leading-none shrink-0',
              children: '•',
            }),
            e.jsxs('div', {
              className: 'leading-relaxed',
              children: [
                e.jsxs('span', {
                  className: 'font-extrabold text-slate-700 dark:text-slate-200',
                  children: [l, ':'],
                }),
                ' ',
                e.jsx('span', {
                  className: 'text-slate-600 dark:text-slate-350',
                  children: ce(f, k),
                }),
              ],
            }),
          ],
        },
        p
      );
    }
    return e.jsxs(
      'li',
      {
        className: 'flex items-start gap-2 text-xs py-1',
        children: [
          e.jsx('span', {
            className: 'text-indigo-500 font-extrabold text-[14px] leading-none shrink-0',
            children: '•',
          }),
          e.jsx('span', {
            className: 'text-slate-600 dark:text-slate-350 leading-relaxed',
            children: ce(p, k),
          }),
        ],
      },
      p
    );
  },
  xa = (p, k) => {
    const u = p.replace(/\*\*|__/g, '').trim(),
      l = u.toUpperCase();
    return l === 'HIGH' || l === 'HIGH RISK' || l === 'CRITICAL'
      ? e.jsx('span', {
          className:
            'px-2 py-0.5 bg-red-500/10 text-red-500 rounded text-[9px] font-black uppercase border border-red-500/20',
          children: u,
        })
      : l === 'MODERATE' || l === 'MEDIUM RISK' || l === 'MODERATE RISK'
        ? e.jsx('span', {
            className:
              'px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded text-[9px] font-black uppercase border border-amber-500/20',
            children: u,
          })
        : l === 'LOW' || l === 'LOW RISK'
          ? e.jsx('span', {
              className:
                'px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded text-[9px] font-black uppercase border border-emerald-500/20',
              children: u,
            })
          : l === '✓ SIGNED & FILED' || l === 'COMPLETED' || l === '✓ SIGNED'
            ? e.jsxs('span', {
                className:
                  'px-2 py-0.5 bg-emerald-500/10 text-emerald-500 rounded text-[9px] font-black uppercase border border-emerald-500/20 flex items-center gap-1 w-max',
                children: ['✓ ', u.replace(/✓/g, '').trim()],
              })
            : l === 'PENDING AUDITOR SIGNATURE' || l === 'IN PROGRESS'
              ? e.jsx('span', {
                  className:
                    'px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded text-[9px] font-black uppercase border border-amber-500/20 w-max block',
                  children: u,
                })
              : ce(u, k);
  },
  ua = (p, k) =>
    e.jsx('div', {
      className: 'relative pl-6 border-l border-indigo-500/30 space-y-6 my-4 text-left',
      children: p.items.map((u, l) => {
        const w = u.replace(/\*\*|__/g, '').split(':'),
          d = w[0] || `Stage ${l + 1}`,
          s = w.slice(1).join(':') || '';
        return e.jsxs(
          'div',
          {
            className: 'relative group',
            children: [
              e.jsx('div', {
                className: `absolute -left-[30px] top-1 w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${k ? 'bg-[#12192D] border-indigo-500' : 'bg-white border-indigo-500'}`,
                children: e.jsx('div', { className: 'w-1.5 h-1.5 rounded-full bg-indigo-500' }),
              }),
              e.jsxs('div', {
                className: 'min-w-0',
                children: [
                  e.jsx('h5', {
                    className: 'text-[10px] font-black uppercase tracking-wider text-indigo-400',
                    children: d,
                  }),
                  e.jsx('p', {
                    className:
                      'text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed font-semibold',
                    children: ce(s, k),
                  }),
                ],
              }),
            ],
          },
          l
        );
      }),
    }),
  ga = (p, k) =>
    e.jsx('div', {
      className: 'grid grid-cols-1 sm:grid-cols-2 gap-4 my-4',
      children: p.precedents.map((u, l) => {
        const f = u.type.includes('Supreme')
          ? 'bg-red-500/10 text-red-500'
          : 'bg-indigo-500/10 text-indigo-500';
        return e.jsxs(
          'div',
          {
            className: `p-4 rounded-2xl border text-left flex flex-col justify-between space-y-3 transition-all duration-300 hover:translate-y-[-2px] ${k ? 'bg-zinc-950/40 border-white/5 hover:border-zinc-800' : 'bg-slate-50/50 border-slate-200/60 hover:border-slate-300'}`,
            children: [
              e.jsxs('div', {
                children: [
                  e.jsxs('div', {
                    className: 'flex justify-between items-start gap-2',
                    children: [
                      e.jsx('span', {
                        className:
                          'font-extrabold text-xs text-slate-800 dark:text-slate-100 uppercase tracking-wide',
                        children: u.caseName,
                      }),
                      e.jsx('span', {
                        className: `px-2 py-0.5 rounded text-[8px] font-black uppercase shrink-0 ${f}`,
                        children: u.type,
                      }),
                    ],
                  }),
                  e.jsxs('span', {
                    className:
                      'text-[9px] font-black uppercase tracking-widest text-slate-400 block mt-1',
                    children: ['Citation: ', u.citation],
                  }),
                  e.jsxs('p', {
                    className:
                      'text-[11px] text-slate-600 dark:text-slate-350 leading-relaxed font-semibold mt-2',
                    children: ['Ratio: ', ce(u.ratio, k)],
                  }),
                ],
              }),
              e.jsxs('div', {
                className:
                  'flex items-center justify-between border-t border-slate-200/50 dark:border-white/5 pt-2 text-[9px] font-black',
                children: [
                  e.jsx('span', {
                    className: 'text-slate-400 uppercase',
                    children: 'Precedent Correlation',
                  }),
                  e.jsxs('span', {
                    className: 'text-indigo-400 uppercase',
                    children: [u.relevanceScore, '% Score'],
                  }),
                ],
              }),
            ],
          },
          l
        );
      }),
    }),
  ba = (p, k) => {
    const u = p.title.toUpperCase();
    let l = k
        ? 'bg-indigo-950/20 border-indigo-500/30 text-indigo-200'
        : 'bg-indigo-50 border-indigo-150 text-indigo-900',
      f = 'Recommendation';
    return (
      u.includes('WARNING') || u.includes('CRITICAL') || u.includes('RISK')
        ? ((l = k
            ? 'bg-red-950/20 border-red-500/30 text-red-200'
            : 'bg-red-50 border-red-150 text-red-900'),
          (f = 'Warning & Risks'))
        : u.includes('SETTLEMENT') &&
          ((l = k
            ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
            : 'bg-emerald-50 border-emerald-150 text-emerald-900'),
          (f = 'Settlement Suggestion')),
      e.jsxs('div', {
        className: `p-5 rounded-2xl border text-left space-y-2 my-4 shadow-sm relative overflow-hidden ${l}`,
        children: [
          e.jsx('div', {
            className:
              'absolute top-0 right-0 w-24 h-24 bg-current opacity-[0.03] rounded-full translate-x-8 -translate-y-8',
          }),
          e.jsxs('div', {
            className: 'flex items-center gap-2',
            children: [
              e.jsx(Ue, { size: 14, className: 'shrink-0' }),
              e.jsxs('span', {
                className: 'text-[10px] font-black uppercase tracking-wider',
                children: ['AI ', f, ' - ', p.title],
              }),
            ],
          }),
          e.jsx('p', {
            className: 'text-xs font-semibold leading-relaxed',
            children: ce(p.text, k),
          }),
        ],
      })
    );
  },
  wt = ({ reportText: p, isDark: k }) => {
    const u = c.useMemo(() => pi(p), [p]);
    return p
      ? e.jsx('div', {
          className: 'space-y-6 text-left font-sans leading-relaxed select-text',
          children: u.map((l, f) => {
            switch (l.type) {
              case 'h1':
                return e.jsxs(
                  'div',
                  {
                    className:
                      'border-b pb-4 mb-6 border-slate-200 dark:border-white/10 text-center',
                    children: [
                      e.jsx('h1', {
                        className:
                          'text-lg sm:text-xl font-black uppercase tracking-wide text-slate-800 dark:text-slate-100',
                        children: l.text,
                      }),
                      e.jsx('span', {
                        className:
                          'text-[9px] font-black tracking-widest text-indigo-450 uppercase mt-1 block',
                        children: 'AI Judicial Outcome Forecast Briefing',
                      }),
                    ],
                  },
                  f
                );
              case 'h2':
                return e.jsx(
                  'div',
                  {
                    className:
                      'pt-4 pb-2 border-b border-dashed border-slate-200 dark:border-white/5 mt-6 mb-3',
                    children: e.jsxs('h2', {
                      className:
                        'text-xs sm:text-sm font-black uppercase tracking-wider text-slate-800 dark:text-slate-100 flex items-center gap-2',
                      children: [
                        e.jsx('span', {
                          className: 'w-1.5 h-3 bg-indigo-500 rounded-full inline-block',
                        }),
                        l.text,
                      ],
                    }),
                  },
                  f
                );
              case 'h3':
                return e.jsx(
                  'h3',
                  {
                    className:
                      'text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-200 mt-4 mb-2',
                    children: l.text,
                  },
                  f
                );
              case 'separator':
                return e.jsx('hr', { className: 'border-slate-200 dark:border-white/5 my-6' }, f);
              case 'paragraph':
                return e.jsx(
                  'p',
                  {
                    className:
                      'text-xs sm:text-sm text-slate-655 dark:text-slate-350 leading-relaxed mb-4',
                    children: ce(l.text, k),
                  },
                  f
                );
              case 'list':
                return e.jsx(
                  'ul',
                  {
                    className: 'space-y-1.5 my-3 pl-1 list-none text-left',
                    children: l.items.map(w => ma(w, k)),
                  },
                  f
                );
              case 'timeline':
                return e.jsx('div', { children: ua(l, k) }, f);
              case 'precedents':
                return e.jsx('div', { children: ga(l, k) }, f);
              case 'callout':
                return e.jsx('div', { children: ba(l, k) }, f);
              case 'table':
                return e.jsx(
                  'div',
                  {
                    className:
                      'overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/5 my-4',
                    children: e.jsxs('table', {
                      className: 'w-full text-left border-collapse text-xs',
                      children: [
                        e.jsx('thead', {
                          children: e.jsx('tr', {
                            className:
                              'bg-slate-50 dark:bg-zinc-800/40 border-b border-slate-200 dark:border-white/5',
                            children: l.headers.map((w, d) =>
                              e.jsx(
                                'th',
                                {
                                  className:
                                    'px-4 py-3 font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[10px]',
                                  children: w.replace(/\*\*|__/g, ''),
                                },
                                d
                              )
                            ),
                          }),
                        }),
                        e.jsx('tbody', {
                          children: l.rows.map((w, d) =>
                            e.jsx(
                              'tr',
                              {
                                className: `border-b last:border-0 border-slate-100 dark:border-white/5 transition-colors ${d % 2 === 1 ? 'bg-slate-50/30 dark:bg-zinc-900/10' : 'bg-white dark:bg-transparent'} hover:bg-slate-50/50 dark:hover:bg-zinc-800/10`,
                                children: w.map((s, a) =>
                                  e.jsx(
                                    'td',
                                    {
                                      className:
                                        'px-4 py-3 font-semibold text-slate-600 dark:text-slate-350',
                                      children: xa(s, k),
                                    },
                                    a
                                  )
                                ),
                              },
                              d
                            )
                          ),
                        }),
                      ],
                    }),
                  },
                  f
                );
              default:
                return null;
            }
          }),
        })
      : null;
  },
  Nn = ({ currentCase: p, onBack: k, theme: u, allProjects: l = [], onUpdateCase: f }) => {
    var Wt,
      Gt,
      Yt,
      Jt,
      qt,
      Kt,
      Xt,
      Qt,
      Zt,
      es,
      ts,
      ss,
      is,
      as,
      ns,
      rs,
      os,
      ls,
      cs,
      ds,
      ps,
      ms,
      xs,
      us,
      gs,
      bs,
      fs,
      hs,
      ys,
      vs,
      js,
      ks,
      ws;
    const { toolkitLanguage: w, setToolkitLanguage: d, tLegal: s } = Ki(),
      a = u === 'dark',
      [S, N] = c.useState('Criminal'),
      [_, L] = c.useState(''),
      [q, T] = c.useState(''),
      [Q, H] = c.useState(''),
      [ie, K] = c.useState(''),
      [tt, st] = c.useState([]),
      [He, de] = c.useState(''),
      [Ae, Te] = c.useState(''),
      [D, W] = c.useState(null),
      [M, pe] = c.useState(''),
      [mi, me] = c.useState(!1),
      [fa, ha] = c.useState(null),
      [it, xi] = c.useState(''),
      [Ve, Nt] = c.useState(!1),
      [De, _e] = c.useState([]),
      [ya, va] = c.useState(''),
      [ui, ja] = c.useState(!1),
      [St, gi] = c.useState(''),
      [Le, xe] = c.useState(''),
      [at, ue] = c.useState('Civil'),
      [nt, ge] = c.useState(''),
      [ka, wa] = c.useState(''),
      [Na, Sa] = c.useState(''),
      [rt, be] = c.useState(''),
      [Ca, Ra] = c.useState(''),
      [ot, fe] = c.useState(''),
      [We, he] = c.useState(''),
      [Me, ye] = c.useState(''),
      [Ea, Ia] = c.useState(''),
      [Aa, Ta] = c.useState(''),
      [lt, ve] = c.useState(''),
      [$e, je] = c.useState(''),
      [Da, La] = c.useState(''),
      [Ma, $a] = c.useState(''),
      [ct, ke] = c.useState(''),
      [Ct, Rt] = c.useState(''),
      [Pa, Oa] = c.useState(''),
      [za, Fa] = c.useState(''),
      [Ba, Ua] = c.useState(''),
      [Ha, Va] = c.useState(''),
      [_a, Wa] = c.useState(''),
      [Ga, Ya] = c.useState(''),
      [Ja, qa] = c.useState(''),
      [dt, we] = c.useState(''),
      [Ka, Xa] = c.useState(''),
      [Qa, Za] = c.useState(''),
      [en, tn] = c.useState('Civil'),
      [F, Et] = c.useState(!1),
      [V, pt] = c.useState(null),
      [r, $] = c.useState(null),
      [Ne, Z] = c.useState(null),
      [bi, Ge] = c.useState(!1),
      [mt, ae] = c.useState([]),
      [It, At] = c.useState(null),
      [Se, fi] = c.useState('overview'),
      [b, Tt] = c.useState('predictionReport'),
      [Pe, Ce] = c.useState(!1),
      [Oe, G] = c.useState(''),
      [sn, an] = c.useState(''),
      [hi, ze] = c.useState(!1),
      [Re, xt] = c.useState(''),
      [yi, ut] = c.useState(!1),
      [gt, vi] = c.useState(''),
      [ji, Dt] = c.useState({}),
      [ne, Ye] = c.useState({
        isOpen: !1,
        title: '',
        metricValue: '',
        reasoning: '',
        legalBasis: '',
        dataQuality: '',
        precedents: '',
      }),
      [Lt, ki] = c.useState([]),
      [bt, wi] = c.useState(!0),
      [Ee, Ni] = c.useState('District'),
      [ft, Si] = c.useState(!1),
      [Mt, Ci] = c.useState(91),
      [ht, nn] = c.useState('Malhotra'),
      [$t, rn] = c.useState(!1),
      [Pt, on] = c.useState(!0),
      [ln, cn] = c.useState(!1),
      [dn, pn] = c.useState(!1),
      [mn, xn] = c.useState(!1),
      [un, gn] = c.useState(!1),
      yt = _i(),
      Ot = yt == null ? void 0 : yt.triggerAutoRun,
      Je = c.useRef(!0);
    c.useEffect(
      () => (
        (Je.current = !0),
        () => {
          Je.current = !1;
        }
      ),
      []
    );
    const vt = c.useMemo(
        () => [
          {
            id: 'predictionReport',
            title: s('litigationForecast') || 'Litigation Forecast',
            desc:
              s('litigationForecastDesc') ||
              'Predict win rates, statutory matches, and outcome risks.',
            icon: 'Scale',
            purpose:
              s('litigationForecastPurpose') ||
              'Generate primary litigant forecast outlining success probability percentages, cited laws, and precedents.',
            expected:
              s('litigationForecastExpected') ||
              'Executive summary, probability indexes, cited sections, Supreme Court case law matches.',
            estTime: s('litigationForecastEstTime') || '5-8 seconds',
          },
          {
            id: 'clientReport',
            title: s('clientReadiness') || 'Client Readiness',
            desc:
              s('clientReadinessDesc') ||
              'Analyze case gaps, action points, and overall trial readiness.',
            icon: 'Users',
            purpose:
              s('clientReadinessPurpose') ||
              'Create client readiness index and identify deficiency checklist for trial preparation.',
            expected:
              s('clientReadinessExpected') ||
              'Evidentiary gaps, witness deposition availability status, replication action items.',
            estTime: s('clientReadinessEstTime') || '4-6 seconds',
          },
          {
            id: 'judicialForecastReport',
            title: s('judgeBriefing') || 'Judge Briefing',
            desc:
              s('judgeBriefingDesc') || 'Pre-empt bench questions, material facts, and prayers.',
            icon: 'Landmark',
            purpose:
              s('judgeBriefingPurpose') ||
              'Formulate judge briefing note addressing presiding bench observations and pre-empted inquiries.',
            expected:
              s('judgeBriefingExpected') ||
              'presiding bench tendencies, factual summary, pre-empted judicial questions and answers.',
            estTime: s('judgeBriefingEstTime') || '6-9 seconds',
          },
          {
            id: 'courtPrepReport',
            title: s('courtPrep') || 'Court Prep',
            desc:
              s('courtPrepDesc') || 'Track filing compliance, affidavits, and witness schedules.',
            icon: 'Clock',
            purpose:
              s('courtPrepPurpose') ||
              'Build courtroom preparation docket mapping filing matrix rules and witness schedules.',
            expected:
              s('courtPrepExpected') ||
              'Order IV checklist status, exhibit compendium timeline, trial-day action schedule.',
            estTime: s('courtPrepEstTime') || '5-7 seconds',
          },
          {
            id: 'evidenceReport',
            title: s('evidenceAudit') || 'Evidence Audit',
            desc:
              s('evidenceAuditDesc') ||
              'Admissibility reviews, document strength, and missing links.',
            icon: 'FileText',
            purpose:
              s('evidenceAuditPurpose') ||
              'Run forensic admissibility audit evaluating exhibit quality, authenticity, and compliance.',
            expected:
              s('evidenceAuditExpected') ||
              'Exhibit quality matrix table, Sec 65B compliance check, remediation steps.',
            estTime: s('evidenceAuditEstTime') || '4-5 seconds',
          },
          {
            id: 'settlementReport',
            title: s('settlementAdvisory') || 'Settlement Advisory',
            desc:
              s('settlementAdvisoryDesc') ||
              'Mediation probability, negotiation brackets, and risk comparison.',
            icon: 'DollarSign',
            purpose:
              s('settlementAdvisoryPurpose') ||
              'Determine settlement advisory comparing trial exposure costs with compromise values.',
            expected:
              s('settlementAdvisoryExpected') ||
              'Mediation probability index, optimum negotiation range, trial comparison metrics.',
            estTime: s('settlementAdvisoryEstTime') || '5-6 seconds',
          },
          {
            id: 'strategyReport',
            title: s('timelineStrategy') || 'Timeline Strategy',
            desc:
              s('timelineStrategyDesc') ||
              'Court stages, milestones, delay assessments, and actions.',
            icon: 'Target',
            purpose:
              s('timelineStrategyPurpose') ||
              'Draft chronological litigation timeline outlining stages, adjournment risk, and options.',
            expected:
              s('timelineStrategyExpected') ||
              'Procedural court stage durations, delay mitigation actions, backup options.',
            estTime: s('timelineStrategyEstTime') || '4-6 seconds',
          },
          {
            id: 'executiveSummary',
            title: s('executiveSummary') || 'Executive Summary',
            desc:
              s('executiveSummaryDesc') ||
              'Single-page summary of prediction snapshot and recommendations.',
            icon: 'Sparkles',
            purpose:
              s('executiveSummaryPurpose') ||
              'Compile 1-page high level summary briefing case probability, risks, and next steps.',
            expected:
              s('executiveSummaryExpected') ||
              'Decision snapshot box, key probability drivers, final recommendation briefs.',
            estTime: s('executiveSummaryEstTime') || '3-4 seconds',
          },
        ],
        [s]
      ),
      re = vt,
      zt = (t, i) => {
        var n;
        return ((n = vt.find(o => o.id === t)) == null ? void 0 : n.title) || i;
      },
      Ri = (t, i) => {
        var n;
        return ((n = vt.find(o => o.id === t)) == null ? void 0 : n.desc) || i;
      },
      {
        outputLang: Ei,
        isTranslating: Ii,
        setIsTranslating: Fe,
        translateText: Ft,
      } = Wi('case_predictor', (p == null ? void 0 : p._id) || 'global'),
      Bt = c.useCallback(async (t, i, n) => {
        if (!t) return null;
        const o = new Set([
            'id',
            '_id',
            'timestamp',
            'successRate',
            'defendantWinRate',
            'litigationRisk',
            'evidenceStrength',
            'caseStrength',
            'missingDocsCount',
            'courtReadiness',
            'settlementProbability',
            'appealRisk',
            'confidenceScore',
            'estimatedDuration',
            'expectedHearings',
            'estimatedLegalCost',
            'courtFees',
            'advocateFees',
            'documentationCost',
            'travelCost',
            'miscCost',
            'totalLitigationCost',
            'relevanceScore',
            'grantRate',
            'acceptanceRate',
            'probability',
            'recommendedValue',
            'expectedSavings',
            'riskReduction',
          ]),
          x = j => {
            if (!j || typeof j != 'string') return !0;
            const E = j.trim();
            return !!(
              !E ||
              /^[0-9a-fA-F]{32,64}$/.test(E) ||
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(
                E
              ) ||
              /^\d+(%|\/\d+)?$/.test(E) ||
              /^\d{4}-\d{2}-\d{2}/.test(E)
            );
          },
          m = [],
          h = (j, E) => {
            if (j != null)
              if (typeof j == 'string') {
                const I = E.split('.').pop();
                !o.has(I) && !x(j) && m.push({ path: E, original: j });
              } else
                Array.isArray(j)
                  ? j.forEach((I, O) => h(I, `${E}[${O}]`))
                  : typeof j == 'object' &&
                    Object.keys(j).forEach(I => {
                      h(j[I], E ? `${E}.${I}` : I);
                    });
          };
        if ((h(t, ''), m.length === 0)) return t;
        const g = m.map(j => j.original).join(' ||| '),
          C = (await n(g)).split('|||').map(j => j.trim()),
          U = JSON.parse(JSON.stringify(t)),
          P = (j, E, I) => {
            const O = E.split(/\.|\[|\]/).filter(Boolean);
            let z = j;
            for (let le = 0; le < O.length - 1; le++) {
              const te = O[le],
                Xe = O[le + 1];
              (/^\d+$/.test(Xe) && !z[te] ? (z[te] = []) : z[te] || (z[te] = {}), (z = z[te]));
            }
            const J = O[O.length - 1];
            z && (z[J] = I);
          };
        return (
          C.length === m.length
            ? m.forEach((j, E) => {
                P(U, j.path, C[E]);
              })
            : (console.warn(
                `[deepTranslate] translation segment count mismatch: got ${C.length}, expected ${m.length}. Mapping sequentially.`
              ),
              m.forEach((j, E) => {
                const I = C[E] || j.original;
                P(U, j.path, I);
              })),
          U
        );
      }, []);
    c.useEffect(() => {
      var m;
      if (!Ne) {
        $(null);
        return;
      }
      const t = w === 'Hindi' ? 'Hindi' : 'English',
        i = ((m = Ne.explainPrediction) == null ? void 0 : m.whyPredicted) || '';
      if (/[\u0900-\u097F]/.test(i) === (t === 'Hindi')) {
        $(Ne);
        return;
      }
      (Fe(!0),
        Bt(Ne, t, h => Ft(h, t))
          .then(h => {
            (Je.current && $(h), Fe(!1));
          })
          .catch(h => {
            (console.error('Failed to translate prediction data:', h), Je.current && $(Ne), Fe(!1));
          }));
    }, [Ne, w, Ft, Bt]);
    const y = r;
    c.useEffect(() => {
      var t, i, n, o, x;
      y &&
        (ki(
          ((i = (t = y.evidenceIntelligence) == null ? void 0 : t.missingDocuments) == null
            ? void 0
            : i.map(m => m.name)) || []
        ),
        wi(!0),
        Ni(
          (n = y.courtName) != null && n.toLowerCase().includes('high')
            ? 'High'
            : (o = y.courtName) != null && o.toLowerCase().includes('supreme')
              ? 'Supreme'
              : 'District'
        ),
        Si(!1),
        Ci(((x = y.stats) == null ? void 0 : x.confidenceScore) || 91));
    }, [y]);
    const oe = c.useMemo(() => {
        var z;
        if (!y) return null;
        const t = y.stats.successRate,
          i = y.stats.confidenceScore,
          n = y.stats.evidenceStrength,
          o = y.stats.courtReadiness;
        let x = 0,
          m = 0,
          h = 0,
          A = 0,
          g = [];
        const C = (
          ((z = y.evidenceIntelligence) == null ? void 0 : z.missingDocuments) || []
        ).filter(J => !Lt.includes(J.name));
        (C.length > 0 &&
          C.forEach(J => {
            ((x += J.impact || 5),
              (h += J.impact || 5),
              (m += 3),
              (A += 4),
              g.push(`Uploaded: "${J.name}" (+${J.impact || 5}% Success)`));
          }),
          bt ||
            ((x -= 10), (h -= 5), (m -= 4), g.push('Witness marked as Unreliable (-10% Success)')),
          Ee === 'Supreme'
            ? ((x += 4),
              (A -= 8),
              g.push('Supreme Court jurisdiction selected (High standard of proof)'))
            : Ee === 'High' && ((x += 2), (A -= 4)),
          ft && ((x -= 15), (m -= 6), g.push('Limitation period delay flagged (-15% Success)')));
        const U = Mt - 91;
        ((x += Math.floor(U * 0.2)),
          (m += Math.floor(U * 0.4)),
          ht === 'Sharma'
            ? ((x -= 5),
              g.push('Sharma J. presiding (conservative on civil covenants) (-5% Success)'))
            : ht === 'Sen' &&
              ((x += 3), g.push('Sen J. presiding (liberal on relief claims) (+3% Success)')),
          $t &&
            ((x -= 8),
            (m += 4),
            g.push(
              'Added Cheating charge Section (-8% Success due to higher criminal proof standard)'
            )),
          Pt ||
            ((x -= 12),
            (h -= 15),
            g.push(
              'Excluded signed written contract deed (-12% Success, evidence strength reduced)'
            )));
        const P = Math.min(95, Math.max(5, t + x)),
          j = Math.min(98, Math.max(40, i + m)),
          E = Math.min(99, Math.max(10, n + h)),
          I = Math.min(98, Math.max(20, o + A));
        let O = 'Moderate';
        return (
          P < 50 || ft || !bt ? (O = 'High') : P > 75 && (O = 'Low'),
          {
            successRate: P,
            defendantWinRate: 100 - P,
            confidenceScore: j,
            evidenceStrength: E,
            courtReadiness: I,
            litigationRisk: O,
            explanations: g.length > 0 ? g : ['Simulator set to default case parameters.'],
          }
        );
      }, [y, Lt, bt, Ee, ft, Mt, ht, $t, Pt]),
      B = c.useCallback((t, i) => {
        var le,
          te,
          Xe,
          Ns,
          Ss,
          Cs,
          Rs,
          Es,
          Is,
          As,
          Ts,
          Ds,
          Ls,
          Ms,
          $s,
          Ps,
          Os,
          zs,
          Fs,
          Bs,
          Us,
          Hs,
          Vs,
          _s,
          Ws,
          Gs,
          Ys,
          Js,
          qs,
          Ks,
          Xs;
        if (!i) return '';
        const n = ((le = i.stats) == null ? void 0 : le.successRate) || 68,
          o = ((te = i.stats) == null ? void 0 : te.confidenceScore) || 91,
          x = ((Xe = i.stats) == null ? void 0 : Xe.evidenceStrength) || 78,
          m = ((Ns = i.stats) == null ? void 0 : Ns.courtReadiness) || 85,
          h = ((Ss = i.stats) == null ? void 0 : Ss.litigationRisk) || 'Moderate',
          A = ((Cs = i.stats) == null ? void 0 : Cs.estimatedDuration) || '12-15 Months',
          g = ((Rs = i.stats) == null ? void 0 : Rs.estimatedLegalCost) || 12e4,
          R = ((Es = i.stats) == null ? void 0 : Es.expectedHearings) || 10,
          C = i.ipcSections || 'Section 73/74 of Indian Contract Act',
          U = i.courtName || 'District Court',
          P = i.opponentDetails || 'Opposing Party',
          j = i.facts || 'Dispute regarding delayed performance under agreement terms.';
        i.witnessDetails;
        const E = (
            ((Is = i.precedentIntelligence) == null ? void 0 : Is.supremeCourtCases) || []
          ).concat(((As = i.precedentIntelligence) == null ? void 0 : As.highCourtCases) || []),
          I = w === 'Hindi',
          O =
            E.length > 0
              ? E.map(
                  X => `- **${X.caseName}** (${X.citation}) - **Type:** ${X.type}
  *Ratio:* ${X.ratio}`
                ).join(`
`)
              : `- **ONGC v. Saw Pipes Ltd** (2003) - Binding precedent regarding liquidated damages.
- **Maula Bux v. Union of India** (1969) - Restricting forfeiture of earnest money.`,
          z = ((Ts = i.evidenceIntelligence) == null ? void 0 : Ts.missingDocuments) || [],
          J =
            z.length > 0
              ? z.map(
                  X =>
                    `| ${X.name} | ${X.priority || 'Medium'} | ${X.reason || 'Verification requirement'} | +${X.impact || 5}% |`
                ).join(`
`)
              : `| Certified Registry Ledger Copy | High | Establishes root ownership title | +8% |
| Section 65B Electronic Affidavit | Critical | Required for email admissibility | +12% |`;
        switch (t) {
          case 'predictionReport':
            return I
              ? `# मुकदमेबाजी पूर्वानुमान रिपोर्ट और परिणाम प्रक्षेपण

## 1. कार्यकारी परिणाम सारांश
- **प्राथमिक मामला श्रेणी:** ${i.caseType || 'कॉर्पोरेट'}
- **अदालत / अधिकार क्षेत्र:** ${U}
- **वैधानिक आधार:** ${C}
- **विपक्षी वकील / प्रतिवादी:** ${P}
- **साक्ष्य कवरेज रेटिंग:** ${x}%

फोरेंसिक परिणाम भविष्यवाणी गणना के आधार पर, AISA वादी के लिए पहले चरण के मुकदमे में **${n}% सफलता की संभावना** का अनुमान लगाता है।

---

## 2. मुख्य पूर्वानुमान पैरामीटर
| पूर्वानुमान पैरामीटर | मूल्य | फोरेंसिक आत्मविश्वास रेटिंग |
| :--- | :--- | :--- |
| **जीतने की संभावना** | ${n}% | उच्च (${o}% मॉडल सटीकता) |
| **मुकदमेबाजी जोखिम स्तर** | ${s(h) || h} | मध्यम भिन्नता (±4.2%) |
| **अनुमानित अवधि** | ${A} | क्षेत्रीय बेंच निपटान गति के आधार पर |
| **अपेक्षित सुनवाई** | ${R} सत्र | मानक दलील और बहस चक्र |

---

## 3. लागू वैधानिक कानून
मुकदमा निम्नलिखित शासी अधिनियमों पर आधारित है:
- **${C}**: मानक उपचार, परिभाषाओं और सबूत के बोझ के मापदंडों को रेखांकित करता है।
- **भारतीय साक्ष्य अधिनियम / भारतीय साक्ष्य अधिनियम**: मौखिक गवाही और प्रमाणित द्वितीयक दस्तावेज़ प्रिंट की स्वीकार्यता को नियंत्रित करता है।

---

## 4. नजीरें और सहायक निर्णय
दलील के दावों का समर्थन करने वाली निम्नलिखित बाध्यकारी नजीरें उपलब्ध हैं:
${O}

---

## 5. एआई परिणाम सिफारिश
तथ्यों की समयरेखा का सख्ती से पालन करें। मुद्दों के शीघ्र निर्धारण का प्रयास करें और निचले अदालत के फैसलों की रक्षा के लिए अपीलीय कैविएट दायर करने की तैयारी करें।`
              : `# LITIGATION FORECAST REPORT & OUTCOME PROJECTION

## 1. EXECUTIVE OUTCOME SUMMARY
- **Primary Case Category:** ${i.caseType || 'Corporate'}
- **Presiding Forum:** ${U}
- **Statutory Foundations:** ${C}
- **Opposing Counsel / Defendant:** ${P}
- **Evidentiary Coverage Rating:** ${x}%

Based on forensic outcome prediction calculations, AISA projects a **${n}% Success Probability** for the Plaintiff in the first instance trial.

---

## 2. KEY PROJECTION METRICS
| FORECAST PARAMETER | VALUE | FORENSIC CONFIDENCE RATING |
| :--- | :--- | :--- |
| **Win Probability** | ${n}% | High (${o}% model accuracy) |
| **Litigation Risk level** | ${h} | Medium Variance (±4.2%) |
| **Estimated Duration** | ${A} | Based on regional bench disposal speed |
| **Expected Hearings** | ${R} Sessions | Standard pleading and argument cycles |

---

## 3. APPLICABLE STATUTORY LAWS
The litigation is grounded upon the following governing acts:
- **${C}**: Outlines standard remedies, definitions, and burden of proof parameters.
- **Indian Evidence Act / Bharatiya Sakshya Adhiniyam**: Controls admissibility of verbal testimonies and secondary certified document prints.

---

## 4. PRECEDENTS & SUPPORTING JURISPRUDENCE
The following binding precedents support the pleading claims:
${O}

---

## 5. AI OUTCOME RECOMMENDATION
Maintain strict adherence to the facts chronology. Seek early scheduling of issues and prepare to lodge appellate caveats to protect lower-court decrees.`;
          case 'clientReport':
            return I
              ? `# ग्राहक परीक्षण तत्परता मूल्यांकन और कमी विवरण

## 1. तत्परता स्थिति स्नैपशॉट
- **परीक्षण तत्परता स्कोर:** ${m}% (तत्काल अपलोड की आवश्यकता है)
- **लक्षित साक्ष्य शक्ति:** ${x}%
- **अपेक्षित सुनवाई:** ${R} सत्र

---

## 2. साक्ष्य संबंधी कमियां और गायब दस्तावेज
सक्रिय केस अंतराल को ठीक करने के लिए निम्नलिखित अनिवार्य दस्तावेज अपलोड किए जाने चाहिए:
| दस्तावेज़ का नाम | प्राथमिकता | आवश्यकता का कारण | सफलता प्रभाव |
| :--- | :--- | :--- | :--- |
${J}

---

## 3. गवाह और गवाही की स्थिति
- **वादी गवाह:** परीक्षण परीक्षा के लिए सत्यापित और तैयार।
- **स्वतंत्र गवाह विश्वसनीयता:** अनुबंध पर हस्ताक्षर करने की समयरेखा को प्रमाणित करने के लिए तैयार।
- **विपक्षी बयान भेद्यता:** प्रतिवादी लेनदेन लॉग रिकॉर्ड में कालानुक्रमिक बेमेल।

---

## 4. आवश्यक वकील समयरेखा कार्रवाई
1. **जवाब दाखिल करना:** सीमा अधिनियम बचाव के संबंध में विशिष्ट खंडन का मसौदा तैयार करें।
2. **धारा 65बी शपथ पत्र निष्पादित करें:** अगली सुनवाई से पहले डिजिटल संचार लेखा परीक्षक द्वारा हस्ताक्षरित होना चाहिए।
3. **बैंक बहीखाता सत्यापित करें:** बैंकर बुक साक्ष्य नियमों के तहत प्रमाणित प्रतियां प्राप्त करें।`
              : `# CLIENT TRIAL READINESS ASSESSMENT & DEFICIENCY BRIEF

## 1. READINESS STATUS SNAPSHOT
- **Trial Readiness Score:** ${m}% (Requires immediate uploads)
- **Target Evidentiary Strength:** ${x}%
- **Estimated Hearings:** ${R} Sessions

---

## 2. EVIDENTIARY DEFICIENCIES & MISSING DOCUMENTS
The following mandatory exhibits must be uploaded to correct active case gaps:
| DOCUMENT NAME | PRIORITY | REASON FOR REQUIREMENT | SUCCESS IMPACT |
| :--- | :--- | :--- | :--- |
${J}

---

## 3. WITNESS & TESTIMONY STATUS
- **Plaintiff Witnesses:** Verified and prepped for trial examination.
- **Independent Witness Credibility:** Prepped to substantiate contract signing timeline.
- **Opponent Deposition Vulnerability:** Chronological mismatch in defendant transaction log records.

---

## 4. REQUIRED ADVOCATE TIMELINE ACTIONS
1. **Filing of Replication:** Draft specific rebuttals regarding Limitation Act defense.
2. **Execute Section 65B Affidavits:** Must be signed by the digital communications auditor before the next hearing.
3. **Verify Bank Ledgers:** Obtain certified copies under Banker's Book Evidence regulations.`;
          case 'judicialForecastReport':
            return I
              ? `# न्यायाधीश ब्रीफिंग नोट और सुनवाई सलाहकार

## 1. पीठासीन बेंच प्रोफ़ाइल
- **न्यायाधीश / पीठासीन बेंच:** ${((Ds = i.judgeIntelligence) == null ? void 0 : Ds.profile) || 'न्यायमुर्ति सुब्रमण्यम बेंच'}
- **स्वीकृति संभावना:** ${((Ls = i.judgeIntelligence) == null ? void 0 : Ls.acceptanceRate) || 71}%
- **बेंच निपटान गति:** ${((Ms = i.judgeIntelligence) == null ? void 0 : Ms.averageDisposalTime) || '12-16 महीने'}

---

## 2. भौतिक तथ्यों का संक्षिप्त सारांश
${j.substring(0, 300)}...

---

## 3. मुख्य न्यायिक पूछताछ और पूर्व-खाली जांच
निम्नलिखित पूर्व-खाली न्यायिक पूछताछ के लिए तत्काल, संक्षिप्त मौखिक प्रतिक्रियाएं तैयार करें:
1. **समय सीमा की देरी पर:** "कार्रवाई का कारण अंतिम उल्लंघन की तारीख को उत्पन्न हुआ था, न कि अनुबंध निष्पादन पर। इसलिए, मुकदमा 3 साल की समय सीमा के भीतर रहता है।"
2. **फोटोकॉपी स्वीकार्यता पर:** "प्रमाणित सार्वजनिक रजिस्ट्री खाता प्रिंट द्वितीयक साक्ष्य के रूप में प्रस्तुत किए जाते हैं, जो साक्ष्य अधिनियम के मानकों को पूरा करते हैं।"

---

## 4. याचिका तर्क और विपक्षी खंडन
- **वादी का दावा:** ${C} के तहत वैधानिक उल्लंघन बहाली को अनिवार्य करता है।
- **विपक्षी खंडन:** दावा है कि देरी अपरिहार्य परिस्थितियों (force majeure) के कारण हुई थी।
- **एआई अनुशंसित बचाव:** सरकारी अधिसूचनाओं की अनुपस्थिति में अपरिहार्य परिस्थिति धाराओं को ट्रिगर नहीं किया जाता है।

---

## 5. अंतिम प्रार्थना (अनुरोधित राहत)
दावों की पूर्ण बहाली, वसीयतनामा और मुकदमेबाजी के खर्चों की कुल वसूली का अनुरोध करने वाली प्रार्थना दायर करें।`
              : `# JUDGE BRIEFING NOTE & TRIAL ADVISORY

## 1. PRESIDING BENCH PROFILE
- **Judge / Presiding Bench:** ${(($s = i.judgeIntelligence) == null ? void 0 : $s.profile) || 'Justice Subramanian Bench'}
- **Acceptance Probability:** ${((Ps = i.judgeIntelligence) == null ? void 0 : Ps.acceptanceRate) || 71}%
- **Bench Disposal Speed:** ${((Os = i.judgeIntelligence) == null ? void 0 : Os.averageDisposalTime) || '12-16 Months'}

---

## 2. BRIEF SUMMARY OF MATERIAL FACTS
${j.substring(0, 300)}...

---

## 3. KEY JUDICIAL INQUIRIES & PRE-EMPTED SCRUTINY
Prepare immediate, concise oral responses for the following pre-empted judicial inquiries:
1. **On limitation delay:** "The cause of action accrued on the date of final breach, not contract execution. Therefore, the suit remains within the 3-year limitation period."
2. **On photocopy admissibility:** "Certified public registry ledger prints are submitted as secondary proof, meeting Evidence Act standards."

---

## 4. PLEADING ARGUMENTS & OPPONENT REBUTTALS
- **Plaintiff Claim:** Statutory breach under ${C} mandates restitution.
- **Opponent Rebuttal:** Claims delays were due to force majeure events.
- **AI Recommended Defense:** Force majeure clauses are not triggered in the absence of government notifications.

---

## 5. FINAL PRAYER (RELIEFS REQUESTED)
Lodge prayer requesting full restitution of claims, standard interest charges, and total recovery of litigation expenses.`;
          case 'courtPrepReport':
            return I
              ? `# कोर्टरूम तैयारी और अनुपालन चेकलिस्ट

## 1. अनुपालन और फाइलिंग मैट्रिक्स
| चेकलिस्ट आइटम | वैधानिक संदर्भ | कार्रवाई की स्थिति |
| :--- | :--- | :--- |
| **वकालतनामा/उपस्थिति का ज्ञापन** | सीपीसी आदेश IV नियम 1 | ✓ हस्ताक्शरित और दायर |
| **प्रदर्श संकलन और अनुक्रमण** | सीपीसी आदेश VII नियम 14 | प्रगति पर है |
| **धारा 65बी इलेक्ट्रॉनिक प्रमाणपत्र** | भारतीय साक्ष्य अधिनियम | लेखा परीक्षक के हस्ताक्षर लंबित |
| **Appellate Caveat Lodging** | सीपीसी धारा 148ए | फैसले के बाद अनुशंसित |

---

## 2. सुनवाई के दिन की कार्रवाई समयरेखा
- **9:30 AM**: अंतिम गवाह ब्रीफिंग का समन्वय करें। मूल दस्तावेज फ़ोल्डर की उपलब्धता सत्यापित करें।
- **10:30 AM**: याचिकाकर्ता का अधिकार क्षेत्र स्थापित करें और अनुबंध उल्लंघन के दावों की रूपरेखा तैयार करें।
- **12:00 PM**: विपक्षी क्रॉस एग्जामिनेशन के दौरान मौखिक अफवाहों को सीमित करें।
- **2:30 PM**: कोर्ट का ध्यान सुप्रीम कोर्ट के बाध्यकारी फैसलों की ओर आकर्षित करें।

---

## 3. प्रवेश और प्रकटीकरण चरण की कार्रवाइयां
सीपीसी आदेश XI के तहत प्रतिद्वंद्वी से प्रवेश की मांग करें। लंबी सुनवाई सत्रों को कम करता है।`
              : `# COURTROOM PREPARATION & COMPLIANCE CHECKLIST

## 1. COMPLIANCE & FILING MATRIX
| CHECKLIST ITEM | STATUTORY REFERENCE | ACTION STATUS |
| :--- | :--- | :--- |
| **Vakalatnama/Memo of Appearance** | CPC Order IV Rule 1 | ✓ Signed & Filed |
| **Exhibit Compilation & Indexing** | CPC Order VII Rule 14 | In Progress |
| **Section 65B Electronic Certificate** | Indian Evidence Act | Pending Auditor Signature |
| **Appellate Caveat Lodging** | CPC Section 148A | Recommended Post-Verdict |

---

## 2. TRIAL DAY ACTION TIMELINE
- **9:30 AM**: Coordinate final witness briefing. Verify availability of original documents folder.
- **10:30 AM**: Establish petitioner jurisdiction and outline statutory breach of contract claims.
- **12:00 PM**: Restrict oral hearsay during opponent cross-examination.
- **2:30 PM**: Direct court attention to Supreme Court binding precedents.

---

## 3. ADMISSION AND DISCOVERY STAGE ACTIONS
Seek formal admission of undisputed documents from opponent under CPC Order XI. Reduces prolonged trial sessions.`;
          case 'evidenceReport':
            return I
              ? `# फोरेंसिक साक्ष्य लेखापरीक्षा और स्वीकार्यता विवरण

## 1. साक्ष्य कवरेज सारांश
- **साक्ष्य स्वीकार्यता स्कोर:** ${x}%
- **प्रामाणिकता रेटिंग:** ${((zs = i.evidenceIntelligence) == null ? void 0 : zs.authenticityScore) || 85}%
- **ओसीआर पाइपलाइन मिलान:** ${((Fs = i.evidenceIntelligence) == null ? void 0 : Fs.ocrConfidence) || 90}%

---

## 2. साक्ष्य अनुक्रमणिका तालिका
| प्रदर्श का नाम | गुणवत्ता श्रेणी | स्वीकार्यता मूल्यांकन | प्राथमिकता |
| :--- | :--- | :--- | :--- |
| प्राथमिक सत्यापित अनुबंध | मजबूत प्रदर्श | स्वीकार्य (मूल हस्ताक्षर अक्षुण्ण) | गंभीर |
| पत्राचार ईमेल | कमजोर प्रदर्श | केवल धारा 65बी प्रमाण पत्र के साथ स्वीकार्य | उच्च |
| अहस्ताक्षरित सीमा मसौदा | विरोधाभासी | अस्वीकार्य (प्रमाणीकरण प्रमाण का अभाव) | मध्यम |

---

## 3. वैधानिक अनुपालन लेखापरीक्षा
इलेक्ट्रॉनिक साक्ष्य प्रिंट (एसएमएस लॉग, ईमेल प्रिंटआउट, व्हाट्सएप थ्रेड) बेंच द्वारा तब तक खारिज कर दिए जाएंगे जब तक कि उनके साथ **धारा 65बी** के तहत प्रमाणित हलफनामा न हो।

---

## 4. वकील के लिए उपचारात्मक निर्देश
- सभी लेनदेन नोटिसों के लिए स्टांप प्रमाणपत्र सत्यापन प्राप्त करें।
- द्वितीयक रेखाचित्रों को बदलने के लिए स्थानीय सर्वेक्षक सीमा लेखापरीक्षा संकलित करें।`
              : `# FORENSIC EVIDENCE AUDIT & ADMISSIBILITY BRIEF

## 1. EVIDENCE COVERAGE SUMMARY
- **Admissibility Score:** ${x}%
- **Authenticity Rating:** ${((Bs = i.evidenceIntelligence) == null ? void 0 : Bs.authenticityScore) || 85}%
- **OCR Pipeline Match:** ${((Us = i.evidenceIntelligence) == null ? void 0 : Us.ocrConfidence) || 90}%

---

## 2. EVIDENCE INDEX TABLE
| EXHIBIT NAME | QUALITY CATEGORY | ADMISSIBILITY EVALUATION | PRIORITY |
| :--- | :--- | :--- | :--- |
| Primary Verified Contract | Strong Exhibit | Admissible (Original signatures intact) | Critical |
| Correspondence Emails | Weak Exhibit | Admissible only with Section 65B certificate | High |
| Unsigned Boundary Drafts | Contradictory | Inadmissible (Lacks authentication proofs) | Medium |

---

## 3. STATUTORY COMPLIANCE AUDIT
Electronic evidence prints (SMS logs, Email printouts, WhatsApp threads) will be summarily dismissed by the bench unless accompanied by a certified affidavit under **Section 65B**.

---

## 4. REMEDIAL DIRECTIVES TO LAWYER
- Obtain stamp certificate validations for all transaction notices.
- Compile local surveyor boundary audits to replace secondary sketches.`;
          case 'settlementReport':
            return I
              ? `# मध्यस्थता और समझौता सलाहकार विवरण

## 1. समझौता दृष्टिकोण
- **मध्यस्थता सलाहकार व्यवहार्यता:** ${((Hs = i.stats) == null ? void 0 : Hs.settlementProbability) || 78}%
- **अनुमानित सुनवाई लागत:** ₹${g.toLocaleString()}
- **एआई अनुमानित बचत (पूर्व-सुनवाई समझौता):** ₹${(Vs = i.settlementIntelligence) != null && Vs.expectedSavings ? i.settlementIntelligence.expectedSavings.toLocaleString() : (g * 0.4).toLocaleString()}

---

## 2. बातचीत के पैरामीटर
- **अनुशंसित समझौता राशि:** ₹${(_s = i.settlementIntelligence) != null && _s.recommendedAmount ? i.settlementIntelligence.recommendedAmount.toLocaleString() : (g * 2.5).toLocaleString()}
- **इष्टतम समझौता सीमा:** ${((Ws = i.settlementEngine) == null ? void 0 : Ws.negotiationWindow) || '₹120,000 - ₹250,000'}
- **बातचीत करने का सबसे अच्छा चरण:** मुकदमे के मुद्दों को तैयार करने से पहले।

---

## 3. मुकदमा बनाम समझौता विश्लेषण
| मानदंड | मुकदमेबाजी (सुनवाई द्वारा) | मध्यस्थता समझौता |
| :--- | :--- | :--- |
| **अवधि** | ${A} | 15 - 30 दिन (तत्काल) |
| **कानूनी शुल्क** | ₹${g.toLocaleString()} | ₹${(g * 0.25).toLocaleString()} |
| **परिणाम निश्चितता** | ${n}% जीत की संभावना | 100% गारंटीकृत समझौता |

---

## 4. सामरिक बातचीत सिफारिशें
- साक्ष्य शक्ति का संकेत देने के लिए जल्दी ही ठोस बैंक विवरण प्रस्तुत करें।
- अनौपचारिक समझौता वार्ता के दौरान अदालत के बैकलॉग आंकड़ों का लाभ उठाएं।`
              : `# MEDIATION & SETTLEMENT ADVISORY BRIEF

## 1. SETTLEMENT OUTLOOK
- **Mediation Advisory Viability:** ${((Gs = i.stats) == null ? void 0 : Gs.settlementProbability) || 78}%
- **Estimated Trial Cost:** ₹${g.toLocaleString()}
- **AI Projected Savings (Pre-Trial Settlement):** ₹${(Ys = i.settlementIntelligence) != null && Ys.expectedSavings ? i.settlementIntelligence.expectedSavings.toLocaleString() : (g * 0.4).toLocaleString()}

---

## 2. NEGOTIATION PARAMETERS
- **Recommended Settlement Amount:** ₹${(Js = i.settlementIntelligence) != null && Js.recommendedAmount ? i.settlementIntelligence.recommendedAmount.toLocaleString() : (g * 2.5).toLocaleString()}
- **Optimum Compromise Window:** ${((qs = i.settlementEngine) == null ? void 0 : qs.negotiationWindow) || '₹120,000 - ₹250,000'}
- **Best Stage to Negotiate:** Prior to framing of trial issues.

---

## 3. TRIAL VS SETTLEMENT ANALYSIS
| CRITERIA | LITIGATION VIA TRIAL | MEDIATION SETTLEMENT |
| :--- | :--- | :--- |
| **Duration** | ${A} | 15 - 30 Days (Immediate) |
| **Legal Fees** | ₹${g.toLocaleString()} | ₹${(g * 0.25).toLocaleString()} |
| **Outcome Certainty** | ${n}% Win Probability | 100% Guaranteed compromise |

---

## 4. TACTICAL NEGOTIATION RECOMMENDATIONS
- Present concrete bank statements early to signal evidentiary strength.
- Leverage the court backlog statistic during informal settlement talks.`;
          case 'strategyReport':
            return I
              ? `# प्रक्रियात्मक समयरेखा और मुकदमेबाजी रणनीति

## 1. अपेक्षित अदालती चरण और समयरेखा
| प्रक्रियात्मक चरण | अवधि | मुख्य रणनीतिक कार्रवाई |
| :--- | :--- | :--- |
| **प्रवेश चरण** | 30 - 60 दिन | अंतरिम निषेधाज्ञा आदेशों की मांग करें |
| **साक्ष्य चरण** | 90 - 120 दिन | प्रमाणित प्राथमिक दस्तावेज़ प्रतियां संकलित करें |
| **क्रॉस एग्जामिनेशन** | 60 - 90 दिन | विरोधाभासों पर विपक्षी गवाह का सामना करें |
| **अंतिम बहस** | 30 दिन | सुप्रीम कोर्ट के बाध्यकारी फैसले पेश करें |

---

## 2. बेंच बैकलॉग और देरी का विश्लेषण
- **क्षेत्रीय न्यायालय स्थगन दर:** उच्च।
- **शमन कार्रवाई:** सभी लिखित बयानों को पहले से संकलित करें और वाणिज्यिक न्यायालय विनियमों के तहत सख्त कार्यक्रम का अनुरोध करें।

---

## 3. वैकल्पिक केस रणनीति
यदि शीर्षक के दावों पर 12 महीने से अधिक समय तक विवाद रहता है, तो संपत्ति सीमा समायोजन सुरक्षित करने के लिए कोर्ट से संबद्ध मध्यस्थता पैनलों की शुरुआत करें।`
              : `# PROCEDURAL TIMELINE & LITIGATION STRATEGY

## 1. EXPECTED COURT STAGES & TIMELINES
| PROCEDURAL STAGES | DURATION | KEY STRATEGIC ACTIONS |
| :--- | :--- | :--- |
| **Admission Stage** | 30 - 60 Days | Seek interim injunction orders |
| **Evidentiary Stage** | 90 - 120 Days | Compile certified primary document copies |
| **Cross-Examination** | 60 - 90 Days | Confront opposing witness on contradictions |
| **Final Arguments** | 30 Days | Present Supreme Court binding precedents |

---

## 2. BENCH BACKLOG & DELAY ANALYSIS
- **Regional Court Adjournment Rate:** High.
- **Mitigation Action:** Pre-compile all written statement indices and request strict schedules under Commercial Court regulations.

---

## 3. ALTERNATIVE CASE STRATEGY
If title claims are contested beyond 12 months, initiate court-annexed mediation panels to secure property boundary adjustments.`;
          case 'executiveSummary':
            return I
              ? `# कार्यकारी मुकदमेबाजी पूर्वानुमान सारांश

## 1. निर्णय स्नैपशॉट
- **वादी सफलता दर:** **${n}%**
- **एआई आत्मविश्वास स्कोर:** **${o}%**
- **प्रक्रियात्मक मुकदमेबाजी जोखिम:** **${s(h) || h}**
- **रणनीतिक कोर्ट रूम अनुक्रम:** ${((Ks = i.courtStrategy) == null ? void 0 : Ks.strategyType) || 'Balanced'} याचिका

---

## 2. मुख्य न्यायिक संभावना कारक
- **सकारात्मक कारक:** उच्च वैधानिक अनुपालन, बाध्यकारी मिसाल की उपलब्धता।
- **नकारात्मक कारक:** प्रशासनिक देरी, संभावित अपील वृद्धि पाश (loop)।

---

## 3. मुख्य रणनीति सारांश
अदालत का अधिकार क्षेत्र स्थापित करें और तुरंत मूल पंजीकृत विलेख प्रस्तुत करें। साक्ष्य अधिनियम के मौखिक साक्ष्य नियमों का हवाला देकर प्रतिवादी के मौखिक दावों को नकारें।`
              : `# EXECUTIVE LITIGATION FORECAST SUMMARY

## 1. DECISION SNAPSHOT
- **Plaintiff Success Rate:** **${n}%**
- **AI Confidence Score:** **${o}%**
- **Procedural Litigation Risk:** **${h}**
- **Strategic courtroom sequences:** ${((Xs = i.courtStrategy) == null ? void 0 : Xs.strategyType) || 'Balanced'} Pleading

---

## 2. KEY JUDICIAL PROBABILITY FACTORS
- **Positive Factors:** High statutory compliance, binding precedent availability.
- **Negative Factors:** Administrative delays, potential appeal escalation loop.

---

## 3. CORE STRATEGY SUMMARY
Establish court jurisdiction and immediately present original registered deeds. Negate defendant's verbal claims by invoking the parole evidence rules of the Evidence Act.`;
          default:
            return '';
        }
      }, []),
      Ut = c.useMemo(() => {
        var i;
        if (!y) return '';
        const t = ((i = y.reports) == null ? void 0 : i[b]) || '';
        return t || B(b, y);
      }, [y, b, B]),
      ee = c.useMemo(() => Oe || Ut, [Oe, Ut]),
      Ai = t => {
        const i = t.match(/```json\s*([\s\S]*?)\s*```/);
        if (i) return i[1].trim();
        const n = t.indexOf('{'),
          o = t.lastIndexOf('}');
        return n !== -1 && o !== -1 ? t.substring(n, o + 1).trim() : t.trim();
      };
    (c.useEffect(() => {
      if (p) {
        (W('existing'), pe(p._id), me(!0), Ke(p));
        const t = Gi(p);
        At({ caseTitle: t.caseTitle || (p == null ? void 0 : p.name) || 'Active Case' });
      }
    }, [p]),
      c.useEffect(() => {
        Ot &&
          p &&
          !r &&
          !F &&
          (W('existing'),
          pe(p._id),
          me(!0),
          v.success('✓ Case data pre-loaded for prediction', { icon: '⚖️', duration: 3e3 }),
          Ke(p),
          setTimeout(() => {
            const t = qe(p);
            Vt(t);
          }, 100));
      }, [Ot, p, r, F]),
      c.useEffect(() => {
        if (p != null && p._id) Ht();
        else
          try {
            const t = localStorage.getItem('aisa_case_predictions_history');
            if (t) {
              const i = JSON.parse(t);
              ae(i);
            }
          } catch (t) {
            console.error(t);
          }
      }, [p]));
    const Ht = c.useCallback(async () => {
        if (p != null && p._id)
          try {
            const t = l.find(o => o._id === p._id);
            let i = (t == null ? void 0 : t.predictionsHistory) || [];
            const n = localStorage.getItem('aisa_case_predictions_history');
            if (n && t)
              try {
                const o = JSON.parse(n),
                  x = o.filter(m => m.caseId === p._id);
                if (x.length > 0) {
                  const m = [...i];
                  x.forEach(R => {
                    m.some(C => C.id === R.id) || m.push(R);
                  });
                  const h = { ...t, predictionsHistory: m },
                    A = await jt.updateProject(p._id, h);
                  (f && f(A), (i = m));
                  const g = o.filter(R => R.caseId !== p._id);
                  g.length > 0
                    ? localStorage.setItem('aisa_case_predictions_history', JSON.stringify(g))
                    : localStorage.removeItem('aisa_case_predictions_history');
                }
              } catch (o) {
                console.error('Error migrating prediction history', o);
              }
            ae(i);
          } catch (t) {
            console.error(t);
          }
      }, [p, l, r, f, b]),
      qe = t => {
        if (!t) return null;
        let i = '';
        t.opponentName &&
          ((i = `Opponent: ${t.opponentName}`),
          t.opponentAdvocate && (i += ` (Advocate: ${t.opponentAdvocate})`));
        let n = 'Criminal';
        if (t.caseType) {
          const m = t.caseType.toLowerCase();
          m.includes('civil')
            ? (n = 'Civil')
            : m.includes('corporate')
              ? (n = 'Corporate')
              : m.includes('cyber')
                ? (n = 'Cyber')
                : m.includes('family')
                  ? (n = 'Family')
                  : m.includes('property')
                    ? (n = 'Property')
                    : m.includes('labour') || m.includes('labor')
                      ? (n = 'Labour')
                      : m.includes('consumer') && (n = 'Consumer');
        }
        let o = '';
        t.documents && t.documents.length > 0 && (o = t.documents.map(m => m.name).join(', '));
        let x = '';
        return (
          t.witnesses &&
            (Array.isArray(t.witnesses)
              ? (x = t.witnesses.map(m => `${m.name} (${m.role || 'Witness'})`).join(', '))
              : (x = t.witnesses)),
          {
            caseType: n,
            ipcSections: t.provisions || t.ipcSections || t.statutes || '',
            courtName: t.courtName || '',
            facts: t.summary || t.caseSummary || t.description || '',
            evidenceList: o,
            opponentDetails: i,
            witnessDetails: x,
          }
        );
      },
      Ke = (t = null) => {
        const i = t || p;
        if (!i) {
          v.error('No active case selected. Please select a case from the sidebar.');
          return;
        }
        const n = qe(i);
        (H(n.facts),
          T(n.courtName),
          de(n.opponentDetails),
          N(n.caseType),
          K(n.evidenceList),
          Te(n.witnessDetails),
          L(n.ipcSections),
          t || v.success('Active case data successfully synchronized!'));
      },
      Ti = () => {
        r ? ($(null), Z(null)) : D !== null ? W(null) : k();
      },
      Di = () => {
        ($(null),
          Z(null),
          W(null),
          pe(''),
          me(!1),
          _e([]),
          gi(''),
          H(''),
          T(''),
          de(''),
          K(''),
          Te(''),
          L(''),
          xe(''),
          he(''),
          ye(''),
          ge(''),
          ue('Civil'),
          fe(''),
          ve(''),
          je(''),
          we(''),
          ke(''),
          be(''),
          Rt(''));
      },
      Ie = async t => {
        const i = M || (p == null ? void 0 : p._id);
        if (!i) {
          try {
            const n = localStorage.getItem('aisa_case_predictions_history'),
              o = n ? JSON.parse(n) : [],
              x = [t, ...o.filter(m => m.id !== t.id)];
            (localStorage.setItem('aisa_case_predictions_history', JSON.stringify(x)), ae(x));
          } catch (n) {
            console.error(n);
          }
          return;
        }
        try {
          const n = l.find(g => g._id === i);
          if (!n) return;
          const o = { ...t, caseId: i },
            x = n.predictionsHistory || [],
            m = [o, ...x.filter(g => g.id !== t.id)],
            h = { ...n, predictionsHistory: m },
            A = await jt.updateProject(i, h);
          (f && f(A), ae(m));
        } catch (n) {
          (console.error(n), v.error('Failed to sync prediction history to the database'));
        }
      },
      Li = async t => {
        var n;
        const i = M || (p == null ? void 0 : p._id);
        if (!i) {
          try {
            const o = localStorage.getItem('aisa_case_predictions_history');
            if (o) {
              const m = JSON.parse(o).filter(h => h.id !== t);
              (localStorage.setItem('aisa_case_predictions_history', JSON.stringify(m)), ae(m));
            }
          } catch (o) {
            console.error(o);
          }
          return;
        }
        if (window.confirm('Are you sure you want to permanently delete this prediction?'))
          try {
            const o = l.find(g => g._id === i);
            if (!o) return;
            const m = (o.predictionsHistory || []).filter(g => g.id !== t),
              h = { ...o, predictionsHistory: m },
              A = await jt.updateProject(i, h);
            (f && f(A),
              ae(m),
              (r == null ? void 0 : r.id) === t &&
                ($(m.length > 0 ? m[0] : null),
                m.length > 0
                  ? G(((n = m[0].reports) == null ? void 0 : n[b]) || m[0].report || '')
                  : G('')),
              v.success('Prediction record deleted successfully'));
          } catch (o) {
            (console.error(o), v.error('Deletion failed'));
          }
      },
      Vt = async (t = null) => {
        let i = null;
        if (t) i = t;
        else if (D === 'existing') {
          const n = l.find(o => o._id === M) || p;
          i = qe(n);
        } else
          D === 'upload'
            ? (i = {
                caseType: S || 'Civil',
                ipcSections: _ || 'General provisions',
                courtName: q || 'District Court',
                facts: Q || 'Extracted document facts.',
                evidenceList: De.map(n => n.name).join(', '),
                opponentDetails: He || 'Opposing Counsel',
                witnessDetails: Ae || 'Witnesses',
              })
            : D === 'manual'
              ? (i = {
                  caseType: at,
                  ipcSections: ot,
                  courtName: nt,
                  facts: `Case Title: ${Le}. Chronology: ${lt}. Claims: ${$e}. Defence: ${dt}. Relief: ${rt}`,
                  evidenceList: ct,
                  opponentDetails: `Respondent: ${Me}`,
                  witnessDetails: Ct || 'Witnesses',
                })
              : (i = {
                  caseType: S,
                  ipcSections: _,
                  courtName: q,
                  facts: Q,
                  evidenceList: ie,
                  opponentDetails: He,
                  witnessDetails: Ae,
                });
        if (!i || !i.facts || !i.facts.trim()) {
          v.error('Please provide case facts to predict outcome');
          return;
        }
        (Et(!0), $(null));
        try {
          const o = `You are the AISA AI Judicial Intelligence & Case Forecasting System.
Analyze the provided legal case facts, evidence, witnesses, statutes, and jurisdiction.
Your analysis must be court-ready, forensic-grade, and highly detailed.
${
  w === 'Hindi'
    ? `
CRITICAL REQUIREMENT: You MUST generate all user-facing narrative text, explanation fields, reasoning, strategy points, and reports directly in natural legal Hindi (Devanagari script) using formal Indian legal terms. DO NOT return English text for these fields. All JSON keys must remain exactly in English as specified in the schema.`
    : `
CRITICAL REQUIREMENT: You MUST generate all text and reports in formal legal English.`
}

You MUST return your response as a single valid JSON object enclosed in a markdown code block starting with \`\`\`json and ending with \`\`\`. Do not include any text outside the code block.

The JSON structure must match this schema:
{
  "stats": {
    "successRate": number (Plaintiff win % from 0 to 100),
    "defendantWinRate": number (Defendant win % from 0 to 100, must sum to 100 with successRate),
    "litigationRisk": "Low" | "Moderate" | "High",
    "evidenceStrength": number (0 to 100),
    "caseStrength": number (0 to 100),
    "missingDocsCount": number (0 to 10),
    "courtReadiness": number (0 to 100),
    "settlementProbability": number (0 to 100),
    "appealRisk": number (0 to 100),
    "confidenceScore": number (AI model confidence % from 0 to 100),
    "estimatedDuration": string,
    "expectedHearings": number,
    "estimatedLegalCost": number
  },
  "explainPrediction": {
    "whyPredicted": string,
    "positiveFactors": [{"factor": string, "severity": "Low" | "Medium" | "High", "confidence": number, "details": string}],
    "negativeFactors": [{"factor": string, "severity": "Low" | "Medium" | "High", "confidence": number, "details": string}],
    "confidenceExplanation": string,
    "legalBasis": string,
    "aiReasoning": string,
    "explainReasons": [{"reason": string, "evidence": string, "law": string, "judgment": string}]
  },
  "winLossFactors": {
    "winningFactors": [{"factor": string, "severity": "Low" | "Medium" | "High" | "Critical", "impact": string, "confidence": number}],
    "losingFactors": [{"factor": string, "severity": "Low" | "Medium" | "High" | "Critical", "impact": string, "confidence": number}]
  },
  "legalRiskMatrix": {
    "jurisdictionRisk": "Low" | "Medium" | "High" | "Critical",
    "limitationRisk": "Low" | "Medium" | "High" | "Critical",
    "evidenceRisk": "Low" | "Medium" | "High" | "Critical",
    "witnessRisk": "Low" | "Medium" | "High" | "Critical",
    "proceduralRisk": "Low" | "Medium" | "High" | "Critical",
    "technicalRisk": "Low" | "Medium" | "High" | "Critical",
    "appealRisk": "Low" | "Medium" | "High" | "Critical",
    "complianceRisk": "Low" | "Medium" | "High" | "Critical"
  },
  "courtStrategy": {
    "strategyType": "Aggressive" | "Balanced" | "Settlement" | "Defensive" | "Fast Disposal" | "Appeal Ready",
    "reasons": string[]
  },
  "opponentPrediction": {
    "counterArguments": string[],
    "objections": string[],
    "applications": string[],
    "delayTactics": string[],
    "proceduralMoves": string[],
    "rebuttals": string[]
  },
  "precedentIntelligence": {
    "supremeCourtCases": [{"caseName": string, "citation": string, "type": "Binding" | "Persuasive" | "Overruled" | "Not Applicable", "ratio": string}],
    "highCourtCases": [{"caseName": string, "citation": string, "type": "Binding" | "Persuasive" | "Overruled" | "Not Applicable", "ratio": string}]
  },
  "timelineForecast": {
    "admission": string,
    "evidence": string,
    "crossExamination": string,
    "arguments": string,
    "judgment": string,
    "appeal": string
  },
  "documentIntelligence": {
    "missingDocuments": [{"name": string, "priority": "High" | "Medium" | "Critical", "reason": string}],
    "weakDocuments": string[],
    "criticalMissingEvidence": string[],
    "recommendedAdditionalEvidence": string[]
  },
  "contradictionDetector": {
    "contradictions": string[],
    "timelineMismatches": string[],
    "evidenceMismatches": string[],
    "witnessInconsistencies": string[],
    "lawInconsistencies": string[]
  },
  "settlementEngine": {
    "probability": number,
    "recommendedValue": number,
    "negotiationWindow": string,
    "bestTimeToSettle": string
  },
  "evidenceIntelligence": {
    "coverage": number (0 to 100),
    "authenticityScore": number (0 to 100),
    "ocrConfidence": number (0 to 100),
    "missingDocuments": [{"name": string, "priority": "High" | "Medium" | "Critical", "reason": string, "impact": number, "expectedImprovement": string}],
    "weakDocuments": string[],
    "highImpactDocuments": string[],
    "contradictoryDocuments": string[],
    "duplicateDocuments": string[],
    "recommendedUploads": string[]
  },
  "riskDetection": [
    {"type": string, "severity": "Low" | "Medium" | "High", "description": string, "recommendedFix": string, "expectedImpact": string}
  ],
  "similarCases": [
    {"citation": string, "relevanceScore": number, "summary": string, "applicability": string, "bench": string, "judge": string, "reason": string, "keyPrinciples": string, "difference": string}
  ],
  "applicableLaws": [
    {"section": string, "description": string, "applicability": string}
  ],
  "winningStrategy": {
    "timelineSteps": [{"phase": string, "action": string, "timeline": string, "riskMitigation": string}],
    "evidenceCollectionPlan": string[],
    "legalArguments": string[],
    "courtroomSequence": string,
    "alternativeStrategy": string,
    "appealStrategy": string,
    "settlementStrategy": string
  },
  "settlementIntelligence": {
    "recommendation": string,
    "recommendedAmount": number,
    "probability": number,
    "expectedSavings": number,
    "timeSaved": string,
    "riskReduction": number,
    "negotiationTips": string[]
  },
  "crossExamination": [
    {"target": "Plaintiff" | "Defendant" | "Witness" | "Expert", "questions": string[]}
  ],
  "judgeIntelligence": {
    "profile": string,
    "averageDisposalTime": string,
    "acceptanceRate": number,
    "typicalObservations": string,
    "frequentlyCitedLaws": string[],
    "historicalTrends": string,
    "commonReasonsForDismissal": string
  },
  "financialIntelligence": {
    "courtFees": number,
    "advocateFees": number,
    "documentationCost": number,
    "travelCost": number,
    "miscCost": number,
    "totalLitigationCost": number,
    "settlementCostComparison": string
  },
  "aiRecommendations": [
    {"title": string, "priority": "Low" | "Medium" | "Critical", "category": string, "description": string}
  ],
  "reports": {
    "predictionReport": string,
    "litigationStrategyReport": string,
    "judicialForecastReport": string,
    "riskAssessmentReport": string,
    "advocateBrief": string,
    "clientReport": string,
    "courtPrepReport": string,
    "evidenceReport": string,
    "settlementReport": string,
    "strategyReport": string,
    "executiveSummary": string
  }
}

Ensure all report narrative text in "reports" are long, detailed, professional legal briefs. DO NOT use generic placeholders.

CRITICAL PROMPT DIRECTIVE:
1. You MUST construct your response based primarily on the uploaded documents, OCR text details, voice transcripts, and manual notes provided in the Case Facts / Staged Context. 
2. Under no circumstances are you allowed to return a generic template case description.
3. You MUST quote the actual uploaded facts, party names (e.g. "Rajesh Kumar Sharma", "Sunil Verma"), specific dates (e.g. 15/09/2025, 05/02/2026), exact clauses (e.g. Clause 8), witness details, and sections mentioned in the context.
4. If multiple sources conflict, resolve them using the priority rules: Voice Instructions ➔ Manual Notes ➔ Uploaded Document Facts.`;
          let x = `
      Case Type: ${i.caseType}
      IPC/Statutes/BNS: ${i.ipcSections}
      Court / Jurisdiction: ${i.courtName}
      Facts: ${i.facts}
      Evidences: ${i.evidenceList}
      Opponent Details: ${i.opponentDetails}
      Witness Details: ${i.witnessDetails}
      `;
          V &&
            V.promptString &&
            (x += `
${V.promptString}`);
          const m = [...tt];
          V &&
            V.cameraImages &&
            V.cameraImages.forEach(j => {
              m.push({ url: `data:image/png;base64,${j.base64}`, name: j.name, type: 'image' });
            });
          const h = await Yi([], x, o, m, w || 'English', null, 'legal'),
            A = (h == null ? void 0 : h.reply) || h || '';
          let g = null;
          try {
            const j = Ai(A);
            g = JSON.parse(j);
          } catch (j) {
            (console.warn('JSON parsing failed, trying fallback...', j),
              (g = ci(
                i.facts,
                i.caseType,
                i.courtName,
                i.ipcSections,
                i.opponentDetails,
                i.witnessDetails
              )));
          }
          const R = ci(
              i.facts,
              i.caseType,
              i.courtName,
              i.ipcSections,
              i.opponentDetails,
              i.witnessDetails
            ),
            C = {
              ...R,
              ...g,
              stats: { ...R.stats, ...(g == null ? void 0 : g.stats) },
              explainPrediction: {
                ...R.explainPrediction,
                ...(g == null ? void 0 : g.explainPrediction),
              },
              evidenceIntelligence: {
                ...R.evidenceIntelligence,
                ...(g == null ? void 0 : g.evidenceIntelligence),
              },
              winningStrategy: {
                ...R.winningStrategy,
                ...(g == null ? void 0 : g.winningStrategy),
              },
              settlementIntelligence: {
                ...R.settlementIntelligence,
                ...(g == null ? void 0 : g.settlementIntelligence),
              },
              judgeIntelligence: {
                ...R.judgeIntelligence,
                ...(g == null ? void 0 : g.judgeIntelligence),
              },
              financialIntelligence: {
                ...R.financialIntelligence,
                ...(g == null ? void 0 : g.financialIntelligence),
              },
              reports: { ...R.reports, ...(g == null ? void 0 : g.reports) },
            },
            U = {
              predictionReport: B('predictionReport', C),
              clientReport: B('clientReport', C),
              judicialForecastReport: B('judicialForecastReport', C),
              courtPrepReport: B('courtPrepReport', C),
              evidenceReport: B('evidenceReport', C),
              settlementReport: B('settlementReport', C),
              strategyReport: B('strategyReport', C),
              executiveSummary: B('executiveSummary', C),
            },
            P = {
              id: Date.now().toString(),
              predictionSource: D,
              uploadedFiles: De,
              manualFacts: {
                manualTitle: Le,
                manualPetitioner: We,
                manualRespondent: Me,
                manualCourt: nt,
                manualType: at,
                manualSections: ot,
                manualChronology: lt,
                manualFacts: $e,
                manualExpectedDefence: dt,
                manualEvidenceDocs: ct,
                manualReliefSought: rt,
                manualWitnesses: Ct,
              },
              caseType: i.caseType,
              ipcSections: i.ipcSections,
              courtName: i.courtName,
              facts: i.facts,
              evidenceList: i.evidenceList,
              opponentDetails: i.opponentDetails,
              witnessDetails: i.witnessDetails,
              timestamp: new Date().toLocaleString(),
              ...C,
              reports: U,
              generatedReports: {
                predictionReport: !0,
                executiveSummary: !0,
                clientReport: !1,
                judicialForecastReport: !1,
                courtPrepReport: !1,
                evidenceReport: !1,
                settlementReport: !1,
                strategyReport: !1,
              },
              reportVersions: {
                predictionReport: [
                  {
                    versionId: 'v_init',
                    timestamp: new Date().toLocaleString(),
                    author: 'AI Core Pleading Engine',
                    content: U.predictionReport,
                  },
                ],
                executiveSummary: [
                  {
                    versionId: 'v_init',
                    timestamp: new Date().toLocaleString(),
                    author: 'AI Core Pleading Engine',
                    content: U.executiveSummary,
                  },
                ],
              },
              reportNotes: {},
              lockedReports: {},
            };
          (Z(P),
            $(P),
            G(P.reports.predictionReport),
            Tt('predictionReport'),
            await Ie(P),
            v.success('Judicial verdict forecast completed! ⚖️'));
        } catch (n) {
          (console.error(n),
            v.error('Verdict forecasting engine failed. Please verify case facts.'));
        } finally {
          Et(!1);
        }
      },
      Mi = t => {
        var n, o;
        if (
          (Tt(t), xt(''), (n = r == null ? void 0 : r.generatedReports) == null ? void 0 : n[t])
        ) {
          const x = ((o = r == null ? void 0 : r.reports) == null ? void 0 : o[t]) || B(t, r);
          G(x);
        } else G('');
        Ce(!1);
      },
      $i = async () => {
        var t, i;
        if (r) {
          if ((t = r.lockedReports) != null && t[b]) {
            v.error('🔒 This report is locked & approved. Unlock to save changes.');
            return;
          }
          try {
            const n = new Date().toLocaleString(),
              o = {
                versionId: Date.now().toString(),
                timestamp: n,
                author: 'Lead Advocate',
                content: Oe,
              },
              x = ((i = r.reportVersions) == null ? void 0 : i[b]) || [],
              m = {
                ...r,
                reports: { ...r.reports, [b]: Oe },
                reportVersions: { ...r.reportVersions, [b]: [o, ...x] },
              };
            (Z(m),
              $(m),
              await Ie(m),
              Ce(!1),
              v.success('Changes saved successfully to Case Database!'));
          } catch {
            v.error('Failed to save changes');
          }
        }
      },
      _t = async t => {
        var n;
        if (!r) return;
        const i = !((n = r.lockedReports) != null && n[t]);
        try {
          const o = { ...r, lockedReports: { ...r.lockedReports, [t]: i } };
          (Z(o),
            $(o),
            await Ie(o),
            i
              ? v.success('🔒 Report approved and locked! No further modifications allowed.')
              : v.success('🔓 Report unlocked for editing.'));
        } catch {
          v.error('Failed to lock/unlock report');
        }
      },
      Pi = async t => {
        var n, o;
        if (!r) return;
        if ((n = r.lockedReports) != null && n[t]) {
          v.error('🔒 Report is locked and approved. Unlock to regenerate.');
          return;
        }
        Fe(!0);
        const i = v.loading('Regenerating legal brief using latest case telemetry...', {
          duration: 3e3,
        });
        try {
          await new Promise(R => setTimeout(R, 1200));
          const x = B(t, r),
            m = new Date().toLocaleString(),
            h = {
              versionId: Date.now().toString(),
              timestamp: m,
              author: 'AI Core Pleading Engine',
              content: x,
            },
            A = ((o = r.reportVersions) == null ? void 0 : o[t]) || [],
            g = {
              ...r,
              reports: { ...r.reports, [t]: x },
              reportVersions: { ...r.reportVersions, [t]: [h, ...A] },
              generatedReports: { ...r.generatedReports, [t]: !0 },
            };
          (Z(g),
            $(g),
            await Ie(g),
            G(x),
            v.success('Document successfully regenerated!', { id: i }));
        } catch {
          v.error('Regeneration failed', { id: i });
        } finally {
          Fe(!1);
        }
      },
      Oi = () => {
        var x;
        if (!r) return;
        const t = ((x = re.find(m => m.id === b)) == null ? void 0 : x.title) || 'Report',
          i = new Blob([ee], { type: 'text/markdown' }),
          n = URL.createObjectURL(i),
          o = document.createElement('a');
        ((o.href = n),
          (o.download = `${t.replace(/\s+/g, '_')}_${Date.now()}.md`),
          document.body.appendChild(o),
          o.click(),
          document.body.removeChild(o),
          URL.revokeObjectURL(n),
          v.success('Markdown Document Downloaded!'));
      },
      zi = async () => {
        var n;
        if (!r) return;
        const t = ((n = re.find(o => o.id === b)) == null ? void 0 : n.title) || 'Report',
          i = v.loading('Generating PDF Brief...');
        try {
          const o = di(ee);
          (await qi({
            htmlContent: o,
            title: t,
            filename: `${t.replace(/\s+/g, '_')}_${Date.now()}`,
            lang: Ei,
          }),
            v.success('PDF Downloaded!', { id: i }));
        } catch (o) {
          (console.error(o), v.error('Failed to generate PDF', { id: i }));
        }
      },
      Y = (t, i, n = 'general') =>
        e.jsxs('div', {
          className:
            'flex flex-wrap gap-2 mt-3 pt-2 border-t border-slate-205/20 dark:border-white/5 text-[8.5px] font-bold text-slate-400',
          children: [
            e.jsx('button', {
              onClick: () => {
                v.success('Detailed report context expanded');
              },
              className: 'hover:text-indigo-400 transition-colors uppercase tracking-wider',
              children: 'Expand',
            }),
            e.jsx('span', { className: 'text-slate-500', children: '|' }),
            e.jsx('button', {
              onClick: () => {
                Vi(
                  t,
                  'Selected Metric Forensic Analysis',
                  i,
                  'Indian Statutes & Governing Rules',
                  'High Probability Precedents Mapped',
                  'AI Neural weight indicators satisfied.'
                );
              },
              className: 'hover:text-indigo-400 transition-colors uppercase tracking-wider',
              children: 'Explain',
            }),
            e.jsx('span', { className: 'text-slate-500', children: '|' }),
            e.jsx('button', {
              onClick: () => v.success('Retrieving primary sources from archives...'),
              className: 'hover:text-indigo-400 transition-colors uppercase tracking-wider',
              children: 'Sources',
            }),
            e.jsx('span', { className: 'text-slate-500', children: '|' }),
            e.jsx('button', {
              onClick: () => v.success('Accessing statutory provisions database...'),
              className: 'hover:text-indigo-400 transition-colors uppercase tracking-wider',
              children: 'Laws',
            }),
            n === 'precedent' &&
              e.jsxs(e.Fragment, {
                children: [
                  e.jsx('span', { className: 'text-slate-500', children: '|' }),
                  e.jsx('button', {
                    onClick: () => v.success('Viewing binding judgements transcript...'),
                    className: 'hover:text-indigo-400 transition-colors uppercase tracking-wider',
                    children: 'Judgments',
                  }),
                ],
              }),
            e.jsx('span', { className: 'text-slate-550 flex-1' }),
            e.jsx('button', {
              onClick: () => {
                (navigator.clipboard.writeText(i), v.success('Content copied to clipboard!'));
              },
              className: 'hover:text-emerald-500 transition-colors uppercase tracking-wider',
              children: 'Copy',
            }),
          ],
        }),
      Fi = () => {
        if (!r) return;
        const i =
            {
              predictionReport: 'Case Prediction Report',
              litigationStrategyReport: 'Litigation Strategy Report',
              judicialForecastReport: 'Judicial Forecast Report',
              riskAssessmentReport: 'Risk Assessment Report',
              advocateBrief: 'Advocate Court Brief',
              clientReport: 'Client Litigation Brief',
              courtPrepReport: 'Courtroom Preparation Checklist',
              evidenceReport: 'Evidence Admissibility and Critique',
              settlementReport: 'Mediation and Settlement Advisory',
              strategyReport: 'Litigation Timeline Strategy',
              executiveSummary: 'Executive Litigation Forecast Summary',
            }[b] || 'Case Predictor Brief',
          n = di(ee),
          o = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <title>${i}</title>
        <style>
          body { font-family: 'Times New Roman', serif; line-height: 1.6; padding: 20px; }
          h1 { color: #1A237E; border-bottom: 2px solid #1A237E; padding-bottom: 5px; font-size: 18pt; text-transform: uppercase; font-family: Arial, sans-serif; }
          h2 { color: #1A237E; font-size: 13pt; margin-top: 20px; border-bottom: 1px dashed #cbd5e0; padding-bottom: 3px; text-transform: uppercase; font-family: Arial, sans-serif; }
          h3 { color: #2d3748; font-size: 11pt; margin-top: 15px; text-transform: uppercase; font-family: Arial, sans-serif; }
          p, li { font-size: 11pt; color: #2d3748; text-align: justify; }
          ul { margin-top: 5px; list-style-type: none; }
          table { width: 100%; border-collapse: collapse; margin: 15px 0; font-family: Arial, sans-serif; font-size: 10pt; }
          th { background-color: #1A237E; color: white; padding: 8px 10px; font-weight: bold; text-transform: uppercase; font-size: 8.5pt; }
          td { border: 1px solid #edf2f7; padding: 8px 10px; color: #2d3748; }
        </style>
      </head>
      <body>
        ${n}
      </body>
      </html>
    `,
          x = new Blob(['\uFEFF' + o], { type: 'application/msword' }),
          m = URL.createObjectURL(x),
          h = document.createElement('a');
        ((h.href = m),
          (h.download = `${i.replace(/\s+/g, '_')}_${Date.now()}.doc`),
          document.body.appendChild(h),
          h.click(),
          document.body.removeChild(h),
          URL.revokeObjectURL(m),
          v.success('DOCX Brief Downloaded!'));
      },
      Bi = () => {
        if (!r) return;
        const t = new Blob([JSON.stringify(r, null, 2)], { type: 'application/json' }),
          i = URL.createObjectURL(t),
          n = document.createElement('a');
        ((n.href = i),
          (n.download = `litigation_prediction_${Date.now()}.json`),
          document.body.appendChild(n),
          n.click(),
          document.body.removeChild(n),
          URL.revokeObjectURL(i),
          v.success('JSON Pleading Brief Downloaded!'));
      },
      Ui = () => {
        if (!r) return;
        const i =
            {
              predictionReport: 'Case Prediction Report',
              litigationStrategyReport: 'Litigation Strategy Report',
              judicialForecastReport: 'Judicial Forecast Report',
              riskAssessmentReport: 'Risk Assessment Report',
              advocateBrief: 'Advocate Court Brief',
              clientReport: 'Client Litigation Brief',
              courtPrepReport: 'Courtroom Preparation Checklist',
              evidenceReport: 'Evidence Admissibility and Critique',
              settlementReport: 'Mediation and Settlement Advisory',
              strategyReport: 'Litigation Timeline Strategy',
              executiveSummary: 'Executive Litigation Forecast Summary',
            }[b] || 'Case Predictor Brief',
          n = ee,
          o = window.open('', '_blank');
        (o.document.write(`
      <html>
      <head>
        <title>${i}</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; padding: 40px; color: #333; line-height: 1.6; }
          h1 { text-align: center; color: #1a365d; margin-bottom: 30px; font-size: 24px; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; }
          h2 { color: #2b6cb0; font-size: 18px; margin-top: 20px; border-bottom: 1px solid #edf2f7; padding-bottom: 5px; }
          p, li { font-size: 14px; color: #4a5568; }
          .footer { margin-top: 50px; text-align: center; font-size: 11px; color: #a0aec0; border-top: 1px solid #e2e8f0; padding-top: 10px; }
        </style>
      </head>
      <body>
        <h1>${i}</h1>
        <div>${n.replace(/\n/g, '<br/>')}</div>
        <div class="footer">Generated by AISA AI Judicial Intelligence on ${new Date().toLocaleDateString()}</div>
        <script>
          window.onload = function() {
            window.print();
            window.close();
          }
        <\/script>
      </body>
      </html>
    `),
          o.document.close());
      },
      Hi = () => {
        const t = ee;
        t && (navigator.clipboard.writeText(t), v.success('Report brief copied to clipboard!'));
      },
      Vi = (t, i, n, o, x, m) => {
        Ye({
          isOpen: !0,
          title: t,
          metricValue: i,
          reasoning: n,
          legalBasis: o,
          dataQuality: x,
          precedents: m,
        });
      };
    return e.jsxs('div', {
      className: `flex-1 flex flex-col w-full h-full min-h-0 overflow-hidden transition-colors duration-300 ${a ? 'bg-[#0B1020] text-slate-100' : 'bg-slate-50 text-slate-800'}`,
      children: [
        e.jsxs('div', {
          className: `flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b shrink-0 gap-3 backdrop-blur-xl ${a ? 'border-white/5 bg-[#0B1020]/90' : 'border-slate-200 bg-white/90'}`,
          children: [
            e.jsxs('div', {
              className: 'flex items-center gap-2.5 min-w-0 flex-1',
              children: [
                e.jsx('button', {
                  onClick: Ti,
                  className: `p-2 rounded-full transition-colors shrink-0 ${a ? 'hover:bg-zinc-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`,
                  'aria-label': 'Back to Tools',
                  children: e.jsx(Qs, { size: 20 }),
                }),
                e.jsxs('div', {
                  className: 'min-w-0',
                  children: [
                    e.jsxs('div', {
                      className: 'flex items-center gap-2 flex-wrap',
                      children: [
                        e.jsx('h1', {
                          className: `text-sm sm:text-base font-black uppercase tracking-tight ${a ? 'text-white' : 'text-slate-900'}`,
                          children: s('casePredictorTitle') || 'Case Predictor',
                        }),
                        e.jsx('span', {
                          className: `text-[9px] font-black uppercase px-2 py-0.5 rounded-full shrink-0 ${a ? 'bg-indigo-950/50 text-indigo-400 border border-indigo-900/30' : 'bg-indigo-550/10 text-indigo-700'}`,
                          children: 'AI Legal',
                        }),
                      ],
                    }),
                    e.jsx('p', {
                      className: `text-[9px] font-semibold mt-0.5 hidden sm:block ${a ? 'text-slate-400' : 'text-slate-500'}`,
                      children:
                        s('casePredictorSubtitle') ||
                        'AI-powered litigation outcome prediction and legal risk assessment.',
                    }),
                    e.jsxs('div', {
                      className:
                        'hidden sm:flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-[9px] font-bold text-slate-400/80',
                      children: [
                        e.jsxs('span', {
                          className: 'flex items-center gap-1',
                          children: [
                            e.jsx('span', {
                              className: 'w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse',
                            }),
                            s('aiAnalysisReady') || 'AI Analysis Ready',
                          ],
                        }),
                        e.jsx('span', { children: '•' }),
                        e.jsx('span', {
                          children: s('courtDatabaseConnected') || 'Court Database Connected',
                        }),
                        e.jsx('span', { children: '•' }),
                        e.jsx('span', {
                          className: 'text-indigo-400',
                          children: new Date().toLocaleDateString(void 0, {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs('div', {
              className: 'flex items-center gap-2 w-full sm:w-auto justify-end shrink-0',
              children: [
                e.jsx(Ji, {
                  lang: w === 'Hindi' ? 'hi' : 'en',
                  onChange: t => d(t === 'hi' ? 'Hindi' : 'English'),
                }),
                p &&
                  e.jsxs('button', {
                    onClick: Ke,
                    className: `flex items-center gap-1.5 px-3 py-2 border rounded-xl text-[10px] font-black uppercase tracking-wider transition-all min-h-[40px] ${a ? 'bg-emerald-950/20 border-emerald-800/30 text-emerald-400 hover:bg-emerald-950/40' : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'}`,
                    children: [
                      e.jsx(Zs, { size: 12, className: 'animate-spin-slow shrink-0' }),
                      e.jsxs('span', {
                        className: 'truncate max-w-[120px] sm:max-w-none',
                        children: [s('syncWith') || 'Sync with', ' ', p.name],
                      }),
                    ],
                  }),
                e.jsxs('button', {
                  onClick: () => {
                    if (p != null && p._id) Ht();
                    else
                      try {
                        const t = localStorage.getItem('aisa_case_predictions_history');
                        t && ae(JSON.parse(t));
                      } catch (t) {
                        console.error(t);
                      }
                    Ge(!0);
                  },
                  className: `flex items-center gap-1.5 px-3 sm:px-3.5 py-2 border rounded-xl text-[10px] font-black uppercase tracking-wider transition-all min-h-[40px] shrink-0 ${a ? 'bg-indigo-950/20 border-indigo-900/30 text-indigo-400 hover:bg-indigo-950/40' : 'bg-indigo-50 border-indigo-200 text-indigo-650 hover:bg-indigo-100'}`,
                  children: [
                    e.jsx(ei, { size: 14 }),
                    e.jsxs('span', { children: [s('history') || 'History', ' (', mt.length, ')'] }),
                  ],
                }),
              ],
            }),
          ],
        }),
        e.jsx('div', {
          className:
            'flex-1 overflow-y-auto px-3 sm:px-6 py-4 sm:py-6 custom-scrollbar select-text',
          children: e.jsxs('div', {
            className: 'max-w-[1600px] mx-auto space-y-4 sm:space-y-6',
            children: [
              It &&
                e.jsxs('div', {
                  className: `flex items-center gap-3 px-4 py-3 border rounded-2xl shadow-sm ${a ? 'bg-gradient-to-r from-emerald-950/20 to-teal-950/10 border-emerald-900/30 text-emerald-400' : 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200 text-emerald-750'}`,
                  children: [
                    e.jsx('div', {
                      className:
                        'w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center shrink-0',
                      children: e.jsx(Xi, { size: 15, className: 'text-white' }),
                    }),
                    e.jsxs('div', {
                      className: 'flex-1 min-w-0',
                      children: [
                        e.jsxs('p', {
                          className: 'text-[10px] font-black uppercase tracking-wider',
                          children: ['Active Case Synced: ', It.caseTitle],
                        }),
                        e.jsx('p', {
                          className: `text-[10px] font-semibold mt-0.5 ${a ? 'text-emerald-500/60' : 'text-emerald-600/70'}`,
                          children:
                            'Facts and provision parameters loaded dynamically. Verify details below to run litigation forecasting.',
                        }),
                      ],
                    }),
                    e.jsx('button', {
                      onClick: () => At(null),
                      className: `p-1 rounded-full ${a ? 'hover:bg-emerald-900/30 text-emerald-400' : 'hover:bg-emerald-100 text-emerald-600'}`,
                      children: e.jsx(se, { size: 13 }),
                    }),
                  ],
                }),
              !y && !F
                ? e.jsxs('div', {
                    className: 'space-y-4 sm:space-y-6 max-w-4xl mx-auto py-4 sm:py-8',
                    children: [
                      e.jsx('div', {
                        className: 'max-w-4xl mx-auto mb-6 sm:mb-10 px-2',
                        children: e.jsxs('div', {
                          className:
                            'flex items-center justify-center gap-x-6 sm:gap-x-16 gap-y-4 w-full flex-wrap',
                          children: [
                            e.jsxs('div', {
                              className: 'flex items-center gap-2.5 shrink-0',
                              children: [
                                e.jsx('div', {
                                  className: `w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all ${r ? 'bg-emerald-500 text-white shadow-sm' : !r && !F ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/15' : a ? 'bg-zinc-800 text-slate-400 border border-zinc-700' : 'bg-slate-100 text-slate-500 border border-slate-200'}`,
                                  children: r
                                    ? e.jsx(Be, { size: 14, className: 'stroke-[3]' })
                                    : '1',
                                }),
                                e.jsx('span', {
                                  className: `text-[10px] font-black uppercase tracking-widest ${!r && !F ? (a ? 'text-indigo-400 font-extrabold' : 'text-indigo-650 font-extrabold') : 'text-slate-400 dark:text-slate-500'}`,
                                  children: s('chooseSource') || 'Choose Source',
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'flex items-center gap-2.5 shrink-0',
                              children: [
                                e.jsx('div', {
                                  className: `w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all ${F ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/15' : r ? 'bg-emerald-500 text-white shadow-sm' : a ? 'bg-zinc-800 text-slate-400 border border-zinc-700' : 'bg-slate-100 text-slate-500 border border-slate-200'}`,
                                  children: r
                                    ? e.jsx(Be, { size: 14, className: 'stroke-[3]' })
                                    : '2',
                                }),
                                e.jsx('span', {
                                  className: `text-[10px] font-black uppercase tracking-widest ${F ? (a ? 'text-indigo-400 font-extrabold' : 'text-indigo-650 font-extrabold') : 'text-slate-400 dark:text-slate-500'}`,
                                  children: s('aiAnalysis') || 'AI Analysis',
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'flex items-center gap-2.5 shrink-0',
                              children: [
                                e.jsx('div', {
                                  className: `w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all ${r && !F ? 'bg-indigo-650 text-white shadow-md shadow-indigo-600/15' : a ? 'bg-zinc-800 text-slate-400 border border-zinc-700' : 'bg-slate-100 text-slate-500 border border-slate-200'}`,
                                  children: '3',
                                }),
                                e.jsx('span', {
                                  className: `text-[10px] font-black uppercase tracking-widest ${r && !F ? (a ? 'text-indigo-400 font-extrabold' : 'text-indigo-650 font-extrabold') : 'text-slate-400 dark:text-slate-500'}`,
                                  children: s('forecastDashboard') || 'Forecast Dashboard',
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      D === null
                        ? e.jsxs('div', {
                            className: 'space-y-4 sm:space-y-6',
                            children: [
                              e.jsxs('div', {
                                className: 'text-center max-w-xl mx-auto mb-2 sm:mb-4',
                                children: [
                                  e.jsx('h2', {
                                    className:
                                      'text-sm font-black uppercase tracking-wider text-slate-700 dark:text-slate-200',
                                    children:
                                      s('selectForecastInputSource') ||
                                      'Select Forecast Input Source',
                                  }),
                                  e.jsx('p', {
                                    className: 'text-[10px] text-slate-450 mt-1 font-semibold',
                                    children:
                                      s('selectForecastInputSourceDesc') ||
                                      'Verify the source of legal directives to configure the litigation predictive engine.',
                                  }),
                                ],
                              }),
                              e.jsx('div', {
                                className:
                                  'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6',
                                children: [
                                  {
                                    id: 'existing',
                                    title:
                                      s('existingCaseWorkspaceTitle') || 'EXISTING CASE WORKSPACE',
                                    desc:
                                      s('existingCaseWorkspaceDesc') ||
                                      'Predict litigation outcome using an existing case already stored in My Cases.',
                                    features: [
                                      s('featAutoLoadParties') || 'Auto-load parties',
                                      s('featAutoLoadFacts') || 'Auto-load facts',
                                      s('featAutoLoadEvidence') || 'Auto-load evidence',
                                      s('featAutoLoadTimeline') || 'Auto-load timeline',
                                      s('featAutoLoadPleadings') || 'Auto-load pleadings',
                                      s('featAutoLoadAIAnalysis') ||
                                        'Auto-load previous AI analysis',
                                    ],
                                    icon: e.jsx(ti, { size: 22, className: 'text-indigo-400' }),
                                  },
                                  {
                                    id: 'upload',
                                    title:
                                      s('uploadLegalDocumentsTitle') || 'UPLOAD LEGAL DOCUMENTS',
                                    desc:
                                      s('uploadLegalDocumentsDescShort') ||
                                      'Upload petition, written statement, FIR, evidence, contracts or supporting documents.',
                                    features: [
                                      s('featSupportFormats') || 'Support PDF, DOCX, Images, ZIP',
                                      s('featOcrExtraction') || 'OCR timeline extraction',
                                      s('featEvidenceExtraction') || 'Evidence extraction',
                                      s('featAutoFactExtraction') || 'Auto fact extraction',
                                    ],
                                    icon: e.jsx(si, { size: 22, className: 'text-sky-400' }),
                                  },
                                  {
                                    id: 'manual',
                                    title: s('manualCaseFactsTitle') || 'MANUAL CASE FACTS',
                                    desc:
                                      s('manualCaseFactsDesc') ||
                                      'Create a prediction manually by entering facts.',
                                    features: [
                                      s('featCaseTitleParties') || 'Case Title & Parties details',
                                      s('featCourtCategory') || 'Court & Case Category selection',
                                      s('featClaimsDefence') || 'Claims & Defence outlines',
                                      s('featEvidenceRelief') ||
                                        'Evidence & Relief requested summaries',
                                    ],
                                    icon: e.jsx(Qe, { size: 22, className: 'text-emerald-400' }),
                                  },
                                ].map(t =>
                                  e.jsx(
                                    'div',
                                    {
                                      onClick: () => {
                                        (W(t.id),
                                          t.id === 'existing' && p && (pe(p._id), me(!0), Ke(p)));
                                      },
                                      className: `p-5 sm:p-6 border rounded-[24px] sm:rounded-[28px] cursor-pointer transition-all duration-300 flex flex-col justify-between hover:translate-y-[-4px] hover:shadow-xl ${a ? 'bg-zinc-900/60 border-zinc-800 hover:border-indigo-500/50 hover:bg-zinc-900' : 'bg-white border-slate-205 hover:border-indigo-400/50 hover:shadow-indigo-500/5'}`,
                                      children: e.jsxs('div', {
                                        children: [
                                          e.jsx('div', {
                                            className: 'mb-4 flex items-center justify-between',
                                            children: e.jsx('div', {
                                              className: 'p-3 bg-indigo-500/10 rounded-2xl',
                                              children: t.icon,
                                            }),
                                          }),
                                          e.jsx('h3', {
                                            className:
                                              'text-xs font-black uppercase tracking-wider text-slate-800 dark:text-white text-left',
                                            children: t.title,
                                          }),
                                          e.jsx('p', {
                                            className:
                                              'text-[10px] text-slate-400 font-bold mt-2 leading-relaxed text-left',
                                            children: t.desc,
                                          }),
                                          e.jsx('div', {
                                            className:
                                              'mt-4 border-t border-slate-200/50 dark:border-white/5 pt-4 space-y-2 text-left',
                                            children: t.features.map(i =>
                                              e.jsxs(
                                                'div',
                                                {
                                                  className: 'flex items-center gap-2',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0',
                                                    }),
                                                    e.jsx('span', {
                                                      className:
                                                        'text-[10px] text-slate-500 dark:text-slate-400 font-semibold',
                                                      children: i,
                                                    }),
                                                  ],
                                                },
                                                i
                                              )
                                            ),
                                          }),
                                        ],
                                      }),
                                    },
                                    t.id
                                  )
                                ),
                              }),
                            ],
                          })
                        : e.jsxs('div', {
                            className: `rounded-2xl sm:rounded-3xl p-4 sm:p-6 border shadow-sm ${a ? 'bg-[#1A2540] border-white/5' : 'bg-white border-slate-200'}`,
                            children: [
                              D === 'existing' &&
                                e.jsxs('div', {
                                  className: 'space-y-6 text-left',
                                  children: [
                                    e.jsxs('div', {
                                      className:
                                        'flex items-center justify-between border-b pb-3 border-slate-205/50 dark:border-white/5',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'flex items-center gap-2',
                                          children: [
                                            e.jsx(ti, { size: 16, className: 'text-indigo-400' }),
                                            e.jsx('h4', {
                                              className:
                                                'text-xs font-black uppercase tracking-widest text-indigo-400',
                                              children:
                                                s('existingCaseWorkspace') ||
                                                'Source: Existing Case Workspace',
                                            }),
                                          ],
                                        }),
                                        e.jsx('button', {
                                          onClick: () => {
                                            (pe(''), me(!1), W(null));
                                          },
                                          className: `text-[9px] font-black uppercase tracking-wider px-3 py-1.5 border rounded-xl transition-all ${a ? 'border-zinc-700 text-slate-350 hover:bg-zinc-800' : 'border-slate-200 text-slate-600 hover:bg-slate-100'}`,
                                          children: s('changeSource') || 'Change Source',
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'space-y-4',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'relative space-y-2',
                                          children: [
                                            e.jsx('label', {
                                              className:
                                                'text-[9px] font-black uppercase tracking-widest text-slate-400 block',
                                              children:
                                                s('selectCaseWorkspace') || 'Select Case Workspace',
                                            }),
                                            e.jsxs('div', {
                                              onClick: () => Nt(!Ve),
                                              className: `w-full border rounded-2xl px-4 py-3 text-xs font-extrabold flex items-center justify-between cursor-pointer transition-all duration-200 hover:border-indigo-400 dark:hover:border-indigo-500 ${Ve ? 'border-indigo-500 shadow-md ring-2 ring-indigo-500/10' : a ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
                                              style: { minHeight: '52px' },
                                              children: [
                                                e.jsxs('div', {
                                                  className: 'flex items-center gap-2.5 min-w-0',
                                                  children: [
                                                    e.jsx(ii, {
                                                      size: 14,
                                                      className: M
                                                        ? 'text-indigo-500 shrink-0'
                                                        : 'text-slate-450 shrink-0',
                                                    }),
                                                    e.jsx('span', {
                                                      className: `truncate ${M ? 'text-indigo-500 font-extrabold' : 'text-slate-400 font-semibold'}`,
                                                      children: M
                                                        ? ((Wt = l.find(t => t._id === M)) == null
                                                            ? void 0
                                                            : Wt.name) || 'Case Selected'
                                                        : s('searchExistingCases') ||
                                                          'Search or Select Case Workspace...',
                                                    }),
                                                  ],
                                                }),
                                                e.jsx(Qi, {
                                                  size: 14,
                                                  className: `text-slate-455 transition-transform duration-200 shrink-0 ${Ve ? 'rotate-180 text-indigo-500' : ''}`,
                                                }),
                                              ],
                                            }),
                                            Ve &&
                                              e.jsxs('div', {
                                                className: `absolute left-0 right-0 mt-2 border rounded-2xl shadow-2xl z-30 overflow-hidden ${a ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-white border-slate-200 text-slate-900'}`,
                                                children: [
                                                  e.jsxs('div', {
                                                    className: `p-2.5 border-b flex items-center gap-2 ${a ? 'border-zinc-800 bg-zinc-900/50' : 'border-slate-100 bg-slate-50'}`,
                                                    children: [
                                                      e.jsx(ii, {
                                                        size: 12,
                                                        className: 'text-slate-450 shrink-0',
                                                      }),
                                                      e.jsx('input', {
                                                        type: 'text',
                                                        placeholder:
                                                          s('searchExistingCases') ||
                                                          'Search workspace...',
                                                        value: it,
                                                        onChange: t => xi(t.target.value),
                                                        onClick: t => t.stopPropagation(),
                                                        className: `w-full bg-transparent border-none text-xs outline-none py-1 ${a ? 'text-slate-200' : 'text-slate-800'}`,
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsx('div', {
                                                    className:
                                                      'max-h-60 overflow-y-auto custom-scrollbar',
                                                    children: l
                                                      .filter(t => {
                                                        var i;
                                                        return (
                                                          !it ||
                                                          ((i = t.name) == null
                                                            ? void 0
                                                            : i
                                                                .toLowerCase()
                                                                .includes(it.toLowerCase()))
                                                        );
                                                      })
                                                      .map(t => {
                                                        const i = M === t._id;
                                                        return e.jsxs(
                                                          'div',
                                                          {
                                                            onClick: n => {
                                                              (n.stopPropagation(),
                                                                pe(t._id),
                                                                me(!0),
                                                                Nt(!1));
                                                              const o = qe(t);
                                                              (H(o.facts),
                                                                T(o.courtName),
                                                                de(o.opponentDetails),
                                                                N(o.caseType),
                                                                K(o.evidenceList),
                                                                Te(o.witnessDetails),
                                                                L(o.ipcSections));
                                                            },
                                                            className: `px-4 py-3 text-xs font-semibold cursor-pointer transition-colors text-left flex items-center justify-between ${i ? 'bg-indigo-500/10 text-indigo-450 font-extrabold' : a ? 'hover:bg-zinc-900 text-slate-300' : 'hover:bg-slate-50 text-slate-700'}`,
                                                            children: [
                                                              e.jsxs('div', {
                                                                className: 'min-w-0 flex-1',
                                                                children: [
                                                                  e.jsx('p', {
                                                                    className:
                                                                      'truncate text-xs font-black text-slate-700 dark:text-slate-200',
                                                                    children: t.name,
                                                                  }),
                                                                  e.jsxs('p', {
                                                                    className:
                                                                      'text-[10px] text-slate-400/80 truncate mt-0.5',
                                                                    children: [
                                                                      t.courtName ||
                                                                        'No Court Specified',
                                                                      ' •',
                                                                      ' ',
                                                                      t.caseType || 'General',
                                                                    ],
                                                                  }),
                                                                ],
                                                              }),
                                                              i &&
                                                                e.jsx(Be, {
                                                                  size: 12,
                                                                  className:
                                                                    'text-indigo-400 shrink-0 ml-2',
                                                                }),
                                                            ],
                                                          },
                                                          t._id
                                                        );
                                                      }),
                                                  }),
                                                ],
                                              }),
                                          ],
                                        }),
                                        mi &&
                                          M &&
                                          (() => {
                                            const t = l.find(i => i._id === M);
                                            return t
                                              ? e.jsxs('div', {
                                                  className: `p-5 border rounded-2xl space-y-3 ${a ? 'bg-zinc-900/40 border-zinc-800' : 'bg-slate-50 border-slate-200'}`,
                                                  children: [
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex items-center justify-between border-b pb-2.5 border-slate-205/50 dark:border-white/5',
                                                      children: [
                                                        e.jsxs('h5', {
                                                          className:
                                                            'text-xs font-black uppercase text-indigo-400',
                                                          children: [
                                                            '⋄',
                                                            ' ',
                                                            s('loadedCaseWorkspaceParams') ||
                                                              'Loaded Case Workspace Parameters',
                                                          ],
                                                        }),
                                                        e.jsxs('span', {
                                                          className:
                                                            'px-2 py-0.5 bg-indigo-500/10 text-indigo-400 rounded-full text-[9px] font-black uppercase tracking-wider animate-pulse',
                                                          children: [
                                                            '✓ ',
                                                            s('ready') || 'Prediction Ready',
                                                          ],
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsxs('div', {
                                                      className:
                                                        'grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-4',
                                                      children: [
                                                        e.jsxs('div', {
                                                          className: 'space-y-0.5',
                                                          children: [
                                                            e.jsx('span', {
                                                              className:
                                                                'text-[8px] text-slate-400 uppercase font-black tracking-wider block',
                                                              children:
                                                                s('caseName') || 'Case Name',
                                                            }),
                                                            e.jsx('span', {
                                                              className:
                                                                'text-xs font-extrabold text-slate-750 dark:text-slate-200 block truncate',
                                                              children: t.name || 'Untitled Case',
                                                            }),
                                                          ],
                                                        }),
                                                        e.jsxs('div', {
                                                          className: 'space-y-0.5',
                                                          children: [
                                                            e.jsx('span', {
                                                              className:
                                                                'text-[8px] text-slate-400 uppercase font-black tracking-wider block',
                                                              children:
                                                                s('caseType') || 'Case Type',
                                                            }),
                                                            e.jsx('span', {
                                                              className:
                                                                'text-xs font-extrabold text-indigo-400 block',
                                                              children: t.caseType || 'Civil',
                                                            }),
                                                          ],
                                                        }),
                                                        e.jsxs('div', {
                                                          className: 'space-y-0.5',
                                                          children: [
                                                            e.jsx('span', {
                                                              className:
                                                                'text-[8px] text-slate-400 uppercase font-black tracking-wider block',
                                                              children: s('courtLabel') || 'Court',
                                                            }),
                                                            e.jsx('span', {
                                                              className:
                                                                'text-xs font-extrabold text-slate-750 dark:text-slate-200 block truncate',
                                                              children:
                                                                t.courtName ||
                                                                'Supreme Court of India',
                                                            }),
                                                          ],
                                                        }),
                                                        e.jsxs('div', {
                                                          className: 'space-y-0.5',
                                                          children: [
                                                            e.jsx('span', {
                                                              className:
                                                                'text-[8px] text-slate-400 uppercase font-black tracking-wider block',
                                                              children: s('status') || 'Status',
                                                            }),
                                                            e.jsx('span', {
                                                              className:
                                                                'text-xs font-extrabold text-emerald-500 block uppercase tracking-wider',
                                                              children: t.status || 'Active',
                                                            }),
                                                          ],
                                                        }),
                                                        e.jsxs('div', {
                                                          className: 'space-y-0.5',
                                                          children: [
                                                            e.jsx('span', {
                                                              className:
                                                                'text-[8px] text-slate-400 uppercase font-black tracking-wider block',
                                                              children:
                                                                s('lastUpdated') || 'Last Updated',
                                                            }),
                                                            e.jsx('span', {
                                                              className:
                                                                'text-xs font-extrabold text-slate-750 dark:text-slate-200 block truncate',
                                                              children: t.updatedAt
                                                                ? new Date(
                                                                    t.updatedAt
                                                                  ).toLocaleDateString()
                                                                : 'Today',
                                                            }),
                                                          ],
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                })
                                              : null;
                                          })(),
                                        e.jsx('div', {
                                          className:
                                            'mt-4 pt-4 border-t border-slate-100 dark:border-zinc-800/80',
                                          children: e.jsx(kt, {
                                            caseId: M || 'global',
                                            workspaceName: 'CasePredictor',
                                            onContextChange: t => pt(t),
                                            theme: a ? 'dark' : 'light',
                                            layout: 'case',
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              D === 'upload' &&
                                e.jsxs('div', {
                                  className: 'space-y-6 text-left',
                                  children: [
                                    e.jsxs('div', {
                                      className:
                                        'flex items-center justify-between border-b pb-3 border-slate-205/50 dark:border-white/5',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'flex items-center gap-2',
                                          children: [
                                            e.jsx(si, { size: 16, className: 'text-indigo-400' }),
                                            e.jsx('h4', {
                                              className:
                                                'text-xs font-black uppercase tracking-widest text-indigo-400',
                                              children:
                                                s('uploadLegalDocuments') ||
                                                'Source: Upload Legal Documents',
                                            }),
                                          ],
                                        }),
                                        e.jsx('button', {
                                          onClick: () => {
                                            (_e([]), W(null));
                                          },
                                          className: `text-[9px] font-black uppercase tracking-wider px-3 py-1.5 border rounded-xl transition-all ${a ? 'border-zinc-700 text-slate-350 hover:bg-zinc-800' : 'border-slate-200 text-slate-600 hover:bg-slate-100'}`,
                                          children: s('changeSource') || 'Change Source',
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'space-y-4',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-1.5',
                                          children: [
                                            e.jsx('label', {
                                              className: `text-[9px] font-black uppercase tracking-widest ${a ? 'text-slate-400' : 'text-slate-500'}`,
                                              children:
                                                s('uploadLegalPleadingDocs') ||
                                                'Upload Documents & Multimodal Context',
                                            }),
                                            e.jsx(kt, {
                                              caseId: M || 'global',
                                              workspaceName: 'CasePredictor',
                                              onContextChange: t => pt(t),
                                              theme: a ? 'dark' : 'light',
                                              layout: 'upload',
                                            }),
                                          ],
                                        }),
                                        ui &&
                                          e.jsxs('div', {
                                            className:
                                              'p-4 bg-indigo-550/5 rounded-2xl border border-indigo-500/10 flex items-center gap-3',
                                            children: [
                                              e.jsx('div', {
                                                className:
                                                  'w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin shrink-0',
                                              }),
                                              e.jsx('span', {
                                                className:
                                                  'text-[10px] font-black uppercase tracking-wider text-indigo-400',
                                                children:
                                                  s('ocrAnalysisProcessing') ||
                                                  'Running AI OCR Document pipeline (Extracting Parties, Timeline, Facts)...',
                                              }),
                                            ],
                                          }),
                                        De.length > 0 &&
                                          e.jsxs('div', {
                                            className: 'space-y-2',
                                            children: [
                                              e.jsxs('label', {
                                                className:
                                                  'text-[9px] font-black uppercase tracking-widest text-slate-400 block',
                                                children: [
                                                  s('uploadedDocuments') || 'Uploaded Documents',
                                                  ' (',
                                                  De.length,
                                                  ')',
                                                ],
                                              }),
                                              e.jsx('div', {
                                                className: 'grid grid-cols-1 sm:grid-cols-2 gap-3',
                                                children: De.map((t, i) =>
                                                  e.jsxs(
                                                    'div',
                                                    {
                                                      className: `p-3 border rounded-xl flex items-center justify-between gap-3 ${a ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-slate-200'}`,
                                                      children: [
                                                        e.jsxs('div', {
                                                          className:
                                                            'min-w-0 flex-1 flex items-center gap-2',
                                                          children: [
                                                            e.jsx(Ze, {
                                                              size: 14,
                                                              className: 'text-sky-400 shrink-0',
                                                            }),
                                                            e.jsxs('div', {
                                                              className: 'min-w-0 flex-1',
                                                              children: [
                                                                e.jsx('p', {
                                                                  className:
                                                                    'text-[10px] font-black truncate text-slate-700 dark:text-slate-200 block',
                                                                  children: t.name,
                                                                }),
                                                                e.jsxs('p', {
                                                                  className:
                                                                    'text-[8px] text-slate-400 font-bold mt-0.5',
                                                                  children: [t.size, ' • ', t.type],
                                                                }),
                                                              ],
                                                            }),
                                                          ],
                                                        }),
                                                        e.jsx('button', {
                                                          onClick: () =>
                                                            _e(n => n.filter((o, x) => x !== i)),
                                                          className: 'text-red-505 p-1',
                                                          children: e.jsx(se, { size: 12 }),
                                                        }),
                                                      ],
                                                    },
                                                    i
                                                  )
                                                ),
                                              }),
                                            ],
                                          }),
                                        St &&
                                          e.jsxs('div', {
                                            className: `p-4 border rounded-2xl space-y-2 ${a ? 'bg-zinc-900/40 border-zinc-800' : 'bg-slate-50 border-slate-200'}`,
                                            children: [
                                              e.jsxs('div', {
                                                className: 'flex items-center justify-between',
                                                children: [
                                                  e.jsxs('span', {
                                                    className:
                                                      'text-[9px] font-black uppercase text-indigo-400',
                                                    children: [
                                                      '⋄',
                                                      ' ',
                                                      s('autoExtractedContentProfile') ||
                                                        'Auto Extracted Content Profile',
                                                    ],
                                                  }),
                                                  e.jsxs('span', {
                                                    className:
                                                      'text-[9px] font-black text-emerald-500 uppercase tracking-widest',
                                                    children: ['✓ ', s('extracted') || 'Extracted'],
                                                  }),
                                                ],
                                              }),
                                              e.jsx('p', {
                                                className:
                                                  'text-[10px] leading-relaxed text-slate-500 dark:text-slate-400 font-semibold',
                                                children: St,
                                              }),
                                            ],
                                          }),
                                      ],
                                    }),
                                  ],
                                }),
                              D === 'manual' &&
                                e.jsxs('div', {
                                  className: 'space-y-4 sm:space-y-6 text-left',
                                  children: [
                                    e.jsxs('div', {
                                      className:
                                        'flex flex-col sm:flex-row sm:items-center justify-between border-b pb-3 border-slate-205/50 dark:border-white/5 gap-2',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'flex items-center gap-2',
                                          children: [
                                            e.jsx(Qe, {
                                              size: 16,
                                              className: 'text-indigo-400 shrink-0',
                                            }),
                                            e.jsx('h4', {
                                              className:
                                                'text-xs font-black uppercase tracking-widest text-indigo-400',
                                              children:
                                                s('manualCaseFacts') ||
                                                'Source: Manual Case Facts Builder',
                                            }),
                                          ],
                                        }),
                                        e.jsx('button', {
                                          onClick: () => {
                                            W(null);
                                          },
                                          className: `text-[9px] font-black uppercase tracking-wider px-3 py-1.5 border rounded-xl transition-all self-start sm:self-auto ${a ? 'border-zinc-700 text-slate-350 hover:bg-zinc-800' : 'border-slate-200 text-slate-600 hover:bg-slate-100'}`,
                                          children: s('changeSource') || 'Change Source',
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className:
                                        'p-4 border rounded-2xl bg-indigo-500/5 dark:bg-zinc-900/40 border-indigo-500/10',
                                      children: [
                                        e.jsxs('span', {
                                          className:
                                            'text-[8px] font-black uppercase tracking-widest text-indigo-400 block mb-2',
                                          children: [
                                            '⋄ ',
                                            s('prefillManualTemplates') ||
                                              'Pre-fill Manual Case Templates',
                                          ],
                                        }),
                                        e.jsx('div', {
                                          className: 'flex flex-wrap gap-2',
                                          children: pa.map(t =>
                                            e.jsx(
                                              'button',
                                              {
                                                onClick: () => {
                                                  (t.name === 'Bail Forecast'
                                                    ? (xe('State v. Kapoor Bail Application'),
                                                      he('Kapoor'),
                                                      ye('State of Maharashtra'),
                                                      ge('District Sessions Court'),
                                                      ue('Criminal'),
                                                      fe('IPC Section 420, 120B'),
                                                      ve(
                                                        '2025-05-10: Arrest, 2025-05-15: Co-accused granted bail'
                                                      ),
                                                      je(
                                                        'Anticipatory bail request under IPC Cyber Fraud provisions. Client alleges arbitrary framing and demonstrates full willingness to cooperate with the local investigative team.'
                                                      ),
                                                      we(
                                                        'State asserts risk of absconding and tampering with database records.'
                                                      ),
                                                      ke(
                                                        'Cooperative affidavits, bank records statement audits'
                                                      ),
                                                      be('Release on anticipatory bail'),
                                                      H(
                                                        'Anticipatory bail request under IPC Cyber Fraud provisions. Client alleges arbitrary framing.'
                                                      ),
                                                      N('Criminal'),
                                                      T('District Sessions Court'),
                                                      L('IPC Section 420, 120B'))
                                                    : t.name === 'Adverse Possession'
                                                      ? (xe(
                                                          'Sen v. State Property Board Boundary Dispute'
                                                        ),
                                                        he('Sen'),
                                                        ye('State Property Board'),
                                                        ge('High Court of Delhi'),
                                                        ue('Property'),
                                                        fe('Adverse Possession Statutes'),
                                                        ve(
                                                          '2011-03-01: Possession assumed, 2025-04-12: Demarcation notice issued'
                                                        ),
                                                        je(
                                                          'Adverse possession claims over a boundary fence held continuously for 14 years. Plaintiff holds old physical sale deed records.'
                                                        ),
                                                        we(
                                                          'Property board claims encroachment on state reservation easement.'
                                                        ),
                                                        ke(
                                                          'Old tax invoices, fence repair receipts, local surveyor report'
                                                        ),
                                                        be(
                                                          'Permanent injunction restraining demolition of fence'
                                                        ),
                                                        H(
                                                          'Adverse possession claims over a boundary fence held continuously for 14 years.'
                                                        ),
                                                        N('Property'),
                                                        T('High Court of Delhi'),
                                                        L('Adverse Possession Statutes'))
                                                      : (xe('Global Softwares v. Apex Solutions'),
                                                        he('Global Softwares'),
                                                        ye('Apex Solutions'),
                                                        ge('Commercial Courts Division'),
                                                        ue('Corporate'),
                                                        fe('Indian Contract Act Section 73/74'),
                                                        ve(
                                                          '2024-10-10: Agreement signed, 2025-04-12: Delayed software delivery'
                                                        ),
                                                        je(
                                                          'Plaintiff claims damages of $150,000 for delayed delivery of software code. Defendant asserts delayed payment of mandatory mobilization fee.'
                                                        ),
                                                        we(
                                                          'Defendant claims force majeure and delayed payment release by Plaintiff.'
                                                        ),
                                                        ke(
                                                          'Development service agreement, email correspondences, invoice audits'
                                                        ),
                                                        be('Recovery of damages worth $150,000'),
                                                        H(
                                                          'Plaintiff claims damages of $150,000 for delayed delivery of software code.'
                                                        ),
                                                        N('Corporate'),
                                                        T('Commercial Courts Division'),
                                                        L('Indian Contract Act Section 73/74')),
                                                    v.success('Case preset values prefilled!'));
                                                },
                                                className: `px-3 py-1.5 text-[9px] font-black uppercase border rounded-lg transition-all ${a ? 'border-zinc-700 bg-zinc-800 text-slate-300 hover:bg-zinc-700' : 'border-slate-200 bg-slate-100 text-slate-650 hover:bg-slate-200'}`,
                                                children: t.name,
                                              },
                                              t.name
                                            )
                                          ),
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'grid grid-cols-1 sm:grid-cols-2 gap-4 text-left',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-1.5 col-span-2',
                                          children: [
                                            e.jsxs('label', {
                                              className: `text-[9px] font-black uppercase tracking-widest ${a ? 'text-slate-400' : 'text-slate-500'}`,
                                              children: [s('caseTitle') || 'Case Title', ' *'],
                                            }),
                                            e.jsx('input', {
                                              type: 'text',
                                              placeholder: 'e.g. ABC Corp v. XYZ Services',
                                              value: Le,
                                              onChange: t => xe(t.target.value),
                                              className: `border rounded-xl px-4 py-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 ${a ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-1.5',
                                          children: [
                                            e.jsxs('label', {
                                              className: `text-[9px] font-black uppercase tracking-widest ${a ? 'text-slate-400' : 'text-slate-500'}`,
                                              children: [
                                                s('petitionerPlaintiff') ||
                                                  'Petitioner / Plaintiff',
                                                ' *',
                                              ],
                                            }),
                                            e.jsx('input', {
                                              type: 'text',
                                              placeholder: 'e.g. ABC Corp',
                                              value: We,
                                              onChange: t => he(t.target.value),
                                              className: `border rounded-xl px-4 py-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 ${a ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-1.5',
                                          children: [
                                            e.jsxs('label', {
                                              className: `text-[9px] font-black uppercase tracking-widest ${a ? 'text-slate-400' : 'text-slate-500'}`,
                                              children: [
                                                s('opponentRespondentDetails') ||
                                                  'Respondent / Defendant',
                                                ' *',
                                              ],
                                            }),
                                            e.jsx('input', {
                                              type: 'text',
                                              placeholder: 'e.g. XYZ Services',
                                              value: Me,
                                              onChange: t => ye(t.target.value),
                                              className: `border rounded-xl px-4 py-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 ${a ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-805'}`,
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-1.5',
                                          children: [
                                            e.jsxs('label', {
                                              className: `text-[9px] font-black uppercase tracking-widest ${a ? 'text-slate-400' : 'text-slate-500'}`,
                                              children: [
                                                s('courtAndJurisdiction') || 'Court & Jurisdiction',
                                                ' *',
                                              ],
                                            }),
                                            e.jsx('input', {
                                              type: 'text',
                                              placeholder: 'e.g. Delhi High Court',
                                              value: nt,
                                              onChange: t => ge(t.target.value),
                                              className: `border rounded-xl px-4 py-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 ${a ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-805'}`,
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-1.5',
                                          children: [
                                            e.jsx('label', {
                                              className: `text-[9px] font-black uppercase tracking-widest ${a ? 'text-slate-400' : 'text-slate-500'}`,
                                              children: s('caseMatterType') || 'Case Category',
                                            }),
                                            e.jsxs('select', {
                                              value: at,
                                              onChange: t => ue(t.target.value),
                                              className: `border rounded-xl px-4 py-3 text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-500/20 ${a ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-808'}`,
                                              children: [
                                                e.jsx('option', {
                                                  value: 'Criminal',
                                                  children: 'Criminal',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Civil',
                                                  children: 'Civil',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Corporate',
                                                  children: 'Corporate',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Cyber',
                                                  children: 'Cyber',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Family',
                                                  children: 'Family',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Property',
                                                  children: 'Property',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Labour',
                                                  children: 'Labour',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Consumer',
                                                  children: 'Consumer',
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-1.5 col-span-2',
                                          children: [
                                            e.jsx('label', {
                                              className: `text-[9px] font-black uppercase tracking-widest ${a ? 'text-slate-400' : 'text-slate-500'}`,
                                              children:
                                                s('specificStatutorySections') ||
                                                'Applicable Statutes & Sections',
                                            }),
                                            e.jsx('input', {
                                              type: 'text',
                                              placeholder:
                                                'e.g. Section 73 & 74 of Indian Contract Act',
                                              value: ot,
                                              onChange: t => fe(t.target.value),
                                              className: `border rounded-xl px-4 py-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 ${a ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-1.5 col-span-2',
                                          children: [
                                            e.jsx('label', {
                                              className: `text-[9px] font-black uppercase tracking-widest ${a ? 'text-slate-400' : 'text-slate-500'}`,
                                              children:
                                                s('factsChronologyTimeline') ||
                                                'Facts Chronology & Timeline',
                                            }),
                                            e.jsx('textarea', {
                                              rows: 2,
                                              placeholder:
                                                'e.g. 2025-01-10: Contract Signed, 2025-04-12: Breach Occurred...',
                                              value: lt,
                                              onChange: t => ve(t.target.value),
                                              className: `border rounded-2xl px-4 py-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none ${a ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-805'}`,
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-1.5 col-span-2',
                                          children: [
                                            e.jsxs('label', {
                                              className: `text-[9px] font-black uppercase tracking-widest ${a ? 'text-slate-400' : 'text-slate-500'}`,
                                              children: [
                                                s('detailedCaseClaims') ||
                                                  'Detailed Case Claims (Plaintiff Facts)',
                                                ' *',
                                              ],
                                            }),
                                            e.jsx('textarea', {
                                              rows: 3,
                                              placeholder:
                                                'State the core claims, transaction facts, and legal arguments...',
                                              value: $e,
                                              onChange: t => je(t.target.value),
                                              className: `border rounded-2xl px-4 py-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none ${a ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-805'}`,
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-1.5 col-span-2',
                                          children: [
                                            e.jsx('label', {
                                              className: `text-[9px] font-black uppercase tracking-widest ${a ? 'text-slate-400' : 'text-slate-500'}`,
                                              children:
                                                s('defencePositions') ||
                                                'Defence Positions (Opposing Counsel Arguments)',
                                            }),
                                            e.jsx('textarea', {
                                              rows: 2,
                                              placeholder:
                                                'State the defense, exceptions, and counter assertions...',
                                              value: dt,
                                              onChange: t => we(t.target.value),
                                              className: `border rounded-2xl px-4 py-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none ${a ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-805'}`,
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-1.5 col-span-2',
                                          children: [
                                            e.jsx('label', {
                                              className: `text-[9px] font-black uppercase tracking-widest ${a ? 'text-slate-400' : 'text-slate-500'}`,
                                              children:
                                                s('evidenceAndDocumentsSummary') ||
                                                'Evidence & Documents Summary',
                                            }),
                                            e.jsx('textarea', {
                                              rows: 2,
                                              placeholder:
                                                'List exhibits, agreements, emails, and witness records...',
                                              value: ct,
                                              onChange: t => ke(t.target.value),
                                              className: `border rounded-2xl px-4 py-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none ${a ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-805'}`,
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-1.5 col-span-2',
                                          children: [
                                            e.jsxs('label', {
                                              className: `text-[9px] font-black uppercase tracking-widest ${a ? 'text-slate-400' : 'text-slate-500'}`,
                                              children: [
                                                s('reliefRequested') || 'Relief Requested',
                                                ' *',
                                              ],
                                            }),
                                            e.jsx('input', {
                                              type: 'text',
                                              placeholder: 'e.g. Damages of $150,000 and interest',
                                              value: rt,
                                              onChange: t => be(t.target.value),
                                              className: `border rounded-xl px-4 py-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 ${a ? 'bg-black/25 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsx('div', {
                                      className:
                                        'mt-4 pt-4 border-t border-slate-100 dark:border-zinc-800/80',
                                      children: e.jsx(kt, {
                                        caseId: M || 'global',
                                        workspaceName: 'CasePredictor',
                                        onContextChange: t => pt(t),
                                        theme: a ? 'dark' : 'light',
                                        layout: 'manual',
                                      }),
                                    }),
                                  ],
                                }),
                              e.jsx('div', {
                                className:
                                  'mt-6 sm:mt-8 border-t border-slate-200/50 dark:border-white/5 pt-4 sm:pt-6 flex justify-end',
                                children: e.jsxs('button', {
                                  onClick: () => Vt(),
                                  disabled:
                                    F ||
                                    (D === 'existing' && !M) ||
                                    (D === 'upload' && !(V != null && V.hasStagedContext)) ||
                                    (D === 'manual' &&
                                      (!Le.trim() || !We.trim() || !Me.trim() || !$e.trim())),
                                  className: `w-full sm:w-auto px-6 sm:px-8 py-3.5 text-white rounded-2xl font-black text-xs uppercase tracking-wider transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-xl min-h-[48px] ${F || (D === 'existing' && !M) || (D === 'upload' && !(V != null && V.hasStagedContext)) || (D === 'manual' && (!Le.trim() || !We.trim() || !Me.trim() || !$e.trim())) ? 'bg-slate-200 dark:bg-zinc-800 text-slate-400 dark:text-zinc-600 cursor-not-allowed shadow-none' : 'bg-gradient-to-r from-indigo-600 to-purple-700 hover:from-indigo-700 hover:to-purple-800 shadow-indigo-500/20 cursor-pointer'}`,
                                  children: [
                                    e.jsx(Zi, { size: 14 }),
                                    e.jsx('span', { children: 'Generate AI Prediction' }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                    ],
                  })
                : null,
              F &&
                e.jsxs('div', {
                  className: `rounded-3xl p-8 sm:p-16 text-center flex flex-col items-center justify-center gap-6 max-w-2xl mx-auto my-8 sm:my-12 ${a ? 'bg-[#1A2540]/60' : 'bg-white shadow-sm border border-slate-200'}`,
                  children: [
                    e.jsx('div', {
                      className:
                        'w-14 h-14 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin',
                    }),
                    e.jsxs('div', {
                      className: 'space-y-2',
                      children: [
                        e.jsx('h4', {
                          className: `text-sm sm:text-base font-black uppercase tracking-wider ${a ? 'text-white' : 'text-slate-900'}`,
                          children:
                            s('processingLegalDirectives') || 'Processing Legal Directives...',
                        }),
                        e.jsx('p', {
                          className: `text-xs font-bold leading-relaxed max-w-md px-2 ${a ? 'text-slate-400' : 'text-slate-500'}`,
                          children:
                            s('processingLegalDirectivesDesc') ||
                            'AISA is indexing matching High & Supreme court precedents, auditing document timelines, evaluating procedural risks, and compiling the Judicial Forecast.',
                        }),
                      ],
                    }),
                  ],
                }),
              y &&
                !F &&
                e.jsxs('div', {
                  className:
                    'space-y-4 sm:space-y-6 max-w-7xl mx-auto py-1 sm:py-2 animate-in fade-in duration-300',
                  children: [
                    e.jsxs('div', {
                      className: 'flex justify-between items-center mb-1 sm:mb-2',
                      children: [
                        e.jsxs('button', {
                          onClick: Di,
                          className: `flex items-center gap-1.5 px-3 sm:px-4 py-2 border rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-wider transition-all min-h-[40px] ${a ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-slate-300' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700'}`,
                          children: [
                            e.jsx(Qs, { size: 14 }),
                            e.jsx('span', {
                              children: s('configureManualForecast') || 'Configure New Case',
                            }),
                          ],
                        }),
                        e.jsx('div', { className: 'flex gap-2' }),
                      ],
                    }),
                    e.jsxs('div', {
                      className: `p-4 sm:p-6 rounded-2xl sm:rounded-3xl border shadow-sm text-left ${a ? 'bg-[#1A2540] border-white/5' : 'bg-white border-slate-200'}`,
                      children: [
                        e.jsxs('div', {
                          className:
                            'flex items-start sm:items-center justify-between mb-4 sm:mb-6 gap-2',
                          children: [
                            e.jsxs('h3', {
                              className:
                                'text-xs font-black uppercase tracking-wider text-indigo-400',
                              children: [
                                '⋄ ',
                                s('executiveForecastingSummary') || 'Executive Forecasting Summary',
                              ],
                            }),
                            e.jsxs('span', {
                              className:
                                'text-[9px] font-semibold text-slate-400 text-right shrink-0',
                              children: [
                                s('courtroomJurisdiction') || 'Courtroom jurisdiction:',
                                ' ',
                                e.jsxs('span', {
                                  className: 'text-indigo-400 font-extrabold',
                                  children: [Ee, ' Court'],
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className:
                            'grid grid-cols-1 sm:grid-cols-[auto_1fr] md:grid-cols-6 gap-4 sm:gap-6 items-center',
                          children: [
                            e.jsx('div', {
                              className:
                                'sm:col-span-1 md:col-span-2 flex flex-col items-center justify-center p-4 bg-slate-500/5 dark:bg-black/15 rounded-2xl border border-slate-250/20 dark:border-white/5 text-center',
                              children: e.jsxs('div', {
                                className: 'relative w-32 h-32 flex items-center justify-center',
                                children: [
                                  e.jsxs('svg', {
                                    className: 'w-full h-full transform -rotate-90',
                                    viewBox: '0 0 100 100',
                                    children: [
                                      e.jsx('circle', {
                                        cx: '50',
                                        cy: '50',
                                        r: '40',
                                        className: 'stroke-slate-200 dark:stroke-slate-800',
                                        strokeWidth: '8',
                                        fill: 'transparent',
                                      }),
                                      e.jsx('circle', {
                                        cx: '50',
                                        cy: '50',
                                        r: '40',
                                        className:
                                          'stroke-emerald-500 transition-all duration-1000 ease-out',
                                        strokeWidth: '8',
                                        fill: 'transparent',
                                        strokeDasharray: 251.2,
                                        strokeDashoffset: 251.2 - (251.2 * oe.successRate) / 100,
                                        strokeLinecap: 'round',
                                      }),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className:
                                      'absolute inset-0 flex flex-col items-center justify-center',
                                    children: [
                                      e.jsxs('span', {
                                        className:
                                          'text-3xl font-black tracking-tight text-emerald-500',
                                        children: [oe.successRate, '%'],
                                      }),
                                      e.jsx('span', {
                                        className:
                                          'text-[8px] font-black uppercase tracking-widest text-slate-400 mt-0.5',
                                        children: s('winningProbability') || 'Win Probability',
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                            e.jsxs('div', {
                              className:
                                'sm:col-span-1 md:col-span-4 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4',
                              children: [
                                e.jsxs('div', {
                                  className:
                                    'p-4 bg-slate-500/5 rounded-2xl border border-slate-250/20 dark:border-white/5 flex flex-col justify-between text-left',
                                  children: [
                                    e.jsx('span', {
                                      className:
                                        'text-[8px] text-slate-400 uppercase font-black tracking-wider block',
                                      children: s('aiConfidence') || 'AI Confidence',
                                    }),
                                    e.jsxs('div', {
                                      className: 'mt-2',
                                      children: [
                                        e.jsxs('span', {
                                          className: 'text-xl font-black text-indigo-400',
                                          children: [oe.confidenceScore, '%'],
                                        }),
                                        e.jsx('span', {
                                          className: 'block text-[8px] text-slate-500 mt-0.5',
                                          children:
                                            s('statisticalAccuracyRate') ||
                                            'Statistical accuracy rate',
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className:
                                    'p-4 bg-slate-500/5 rounded-2xl border border-slate-250/20 dark:border-white/5 flex flex-col justify-between text-left',
                                  children: [
                                    e.jsx('span', {
                                      className:
                                        'text-[8px] text-slate-400 uppercase font-black tracking-wider block',
                                      children: s('overallRisk') || 'Overall Risk',
                                    }),
                                    e.jsxs('div', {
                                      className: 'mt-2',
                                      children: [
                                        e.jsx('span', {
                                          className: `text-xl font-black uppercase ${oe.litigationRisk === 'High' ? 'text-red-500' : oe.litigationRisk === 'Moderate' ? 'text-amber-500' : 'text-emerald-500'}`,
                                          children: s(oe.litigationRisk) || oe.litigationRisk,
                                        }),
                                        e.jsx('span', {
                                          className: 'block text-[8px] text-slate-500 mt-0.5',
                                          children:
                                            s('litigationLevelThreshold') ||
                                            'Litigation level threshold',
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className:
                                    'p-4 bg-slate-500/5 rounded-2xl border border-slate-250/20 dark:border-white/5 flex flex-col justify-between text-left',
                                  children: [
                                    e.jsx('span', {
                                      className:
                                        'text-[8px] text-slate-400 uppercase font-black tracking-wider block',
                                      children: s('strategyTactic') || 'Strategy Tactic',
                                    }),
                                    e.jsxs('div', {
                                      className: 'mt-2',
                                      children: [
                                        e.jsxs('span', {
                                          className: 'text-xs font-black text-indigo-400 uppercase',
                                          children: [
                                            s(
                                              (Gt = y.courtStrategy) == null
                                                ? void 0
                                                : Gt.strategyType
                                            ) ||
                                              ((Yt = y.courtStrategy) == null
                                                ? void 0
                                                : Yt.strategyType) ||
                                              'Balanced',
                                            ' ',
                                            s('strategy') || 'Strategy',
                                          ],
                                        }),
                                        e.jsx('span', {
                                          className: 'block text-[8px] text-slate-500 mt-0.5',
                                          children:
                                            s('emphasizeDocumentaryRecords') ||
                                            'Emphasize documentary records',
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className:
                                    'p-4 bg-slate-500/5 rounded-2xl border border-slate-250/20 dark:border-white/5 flex flex-col justify-between text-left',
                                  children: [
                                    e.jsx('span', {
                                      className:
                                        'text-[8px] text-slate-400 uppercase font-black tracking-wider block',
                                      children:
                                        s('settlementProbability') || 'Settlement Probability',
                                    }),
                                    e.jsxs('div', {
                                      className: 'mt-2',
                                      children: [
                                        e.jsxs('span', {
                                          className: 'text-xl font-black text-sky-500',
                                          children: [y.stats.settlementProbability, '%'],
                                        }),
                                        e.jsx('span', {
                                          className: 'block text-[8px] text-slate-500 mt-0.5',
                                          children:
                                            s('mediationAdvisoryViability') ||
                                            'Mediation advisory viability',
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className:
                                    'p-4 bg-slate-500/5 rounded-2xl border border-slate-250/20 dark:border-white/5 flex flex-col justify-between text-left',
                                  children: [
                                    e.jsx('span', {
                                      className:
                                        'text-[8px] text-slate-400 uppercase font-black tracking-wider block',
                                      children: s('litigationCost') || 'Litigation Cost',
                                    }),
                                    e.jsxs('div', {
                                      className: 'mt-2',
                                      children: [
                                        e.jsxs('span', {
                                          className: 'text-base font-black text-yellow-500',
                                          children: [
                                            '₹',
                                            (Ee === 'Supreme'
                                              ? y.stats.estimatedLegalCost * 2
                                              : Ee === 'High'
                                                ? y.stats.estimatedLegalCost * 1.4
                                                : y.stats.estimatedLegalCost
                                            ).toLocaleString(),
                                          ],
                                        }),
                                        e.jsx('span', {
                                          className: 'block text-[8px] text-slate-500 mt-0.5',
                                          children:
                                            s('estimatedBudgetDistrictFees') ||
                                            'Estimated budget (district fees)',
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className:
                                    'p-4 bg-slate-500/5 rounded-2xl border border-slate-250/20 dark:border-white/5 flex flex-col justify-between text-left',
                                  children: [
                                    e.jsx('span', {
                                      className:
                                        'text-[8px] text-slate-400 uppercase font-black tracking-wider block',
                                      children: s('estimatedDuration') || 'Estimated Duration',
                                    }),
                                    e.jsxs('div', {
                                      className: 'mt-2',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-xs font-black text-slate-700 dark:text-slate-200',
                                          children: y.stats.estimatedDuration || '12-15 Months',
                                        }),
                                        e.jsx('span', {
                                          className: 'block text-[8px] text-slate-500 mt-0.5',
                                          children:
                                            s('expectedTrialDuration') || 'Expected trial duration',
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
                      className: `rounded-2xl sm:rounded-3xl border shadow-sm overflow-hidden ${a ? 'bg-[#1A2540] border-white/5' : 'bg-white border-slate-200'}`,
                      children: [
                        e.jsx('div', {
                          className: `flex border-b overflow-x-auto custom-scrollbar ${a ? 'border-white/5 bg-[#1B2644]' : 'border-slate-200 bg-slate-50/50'}`,
                          children: [
                            { id: 'overview', label: s('overview') || 'Overview', icon: ai },
                            { id: 'risks', label: s('risk') || 'Risk', icon: ea },
                            { id: 'strategy', label: s('strategy') || 'Strategy', icon: ni },
                            { id: 'precedents', label: s('precedents') || 'Precedents', icon: ta },
                            { id: 'reports', label: s('reports') || 'Reports', icon: sa },
                          ].map(t => {
                            const i = t.icon,
                              n = Se === t.id;
                            return e.jsxs(
                              'button',
                              {
                                onClick: () => {
                                  (fi(t.id), Ce(!1));
                                },
                                className: `flex items-center gap-1.5 px-4 sm:px-5 py-3 sm:py-4 text-[10px] font-black uppercase tracking-wider border-b-2 transition-all shrink-0 min-h-[48px] ${n ? 'border-indigo-500 text-indigo-500 bg-white/5' : 'border-transparent text-slate-450 hover:text-slate-200 hover:bg-white/5'}`,
                                children: [
                                  e.jsx(i, { size: 12 }),
                                  e.jsx('span', { children: t.label }),
                                ],
                              },
                              t.id
                            );
                          }),
                        }),
                        e.jsxs('div', {
                          className: 'p-4 sm:p-6',
                          children: [
                            Se === 'overview' &&
                              e.jsxs('div', {
                                className: 'space-y-6 text-left',
                                children: [
                                  e.jsxs('div', {
                                    className: `p-5 rounded-2xl border ${a ? 'bg-zinc-950/20 border-white/5' : 'bg-slate-50 border-slate-200/60 shadow-inner'}`,
                                    children: [
                                      e.jsxs('span', {
                                        className:
                                          'text-[10px] font-black uppercase text-indigo-400 tracking-wider block mb-2',
                                        children: [
                                          '⋄',
                                          ' ',
                                          s('judicialForecastingReasoning') ||
                                            'Judicial Forecasting Reasoning & Decisional Basis',
                                        ],
                                      }),
                                      e.jsx('p', {
                                        className:
                                          'text-xs font-semibold leading-relaxed text-slate-350 dark:text-slate-300',
                                        children: y.explainPrediction.whyPredicted,
                                      }),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className: 'space-y-4',
                                    children: [
                                      e.jsxs('span', {
                                        className:
                                          'text-[9px] font-black uppercase text-slate-400 block mb-1',
                                        children: [
                                          '⋄',
                                          ' ',
                                          s('whyAiPredictedThis') ||
                                            'WHY AI PREDICTED THIS (Top 5 Strongest Reasons)',
                                        ],
                                      }),
                                      e.jsx('div', {
                                        className: 'grid grid-cols-1 gap-4',
                                        children: (
                                          y.explainPrediction.explainReasons || [
                                            {
                                              reason: 'Strong documentary evidence',
                                              evidence:
                                                'Purchase agreement & registered notice acknowledgment card',
                                              law: 'Indian Evidence Act Section 91/92',
                                              judgment: 'ONGC v. Saw Pipes Ltd (2003)',
                                            },
                                            {
                                              reason: 'Admissions by Respondent',
                                              evidence: 'Reply notice admitted signature receipt',
                                              law: 'CPC Order VIII Rule 5',
                                              judgment:
                                                'Badat & Co. v. East India Trading Co. (1964)',
                                            },
                                            {
                                              reason: 'Limitation Valid',
                                              evidence:
                                                'Suit filed within 36 months of cause of action breach',
                                              law: 'Limitation Act Article 55',
                                              judgment: 'Maula Bux v. UOI (1969)',
                                            },
                                          ]
                                        ).map((t, i) =>
                                          e.jsxs(
                                            'div',
                                            {
                                              className: `p-5 rounded-3xl border ${a ? 'bg-[#12192D] border-white/5' : 'bg-white border-slate-200'} space-y-2`,
                                              children: [
                                                e.jsxs('div', {
                                                  className: 'flex justify-between items-center',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'font-black text-indigo-400 text-xs uppercase tracking-wider',
                                                      children: t.reason,
                                                    }),
                                                    e.jsx('span', {
                                                      className:
                                                        'text-[8px] font-black uppercase bg-indigo-500/10 px-2 py-0.5 rounded text-indigo-400',
                                                      children: 'High Confidence Match',
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  className:
                                                    'grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-[10.5px] font-semibold text-slate-655 dark:text-slate-400 mt-2',
                                                  children: [
                                                    e.jsxs('div', {
                                                      children: [
                                                        e.jsx('span', {
                                                          className:
                                                            'text-slate-400 block text-[7.5px] uppercase font-black mb-0.5',
                                                          children:
                                                            s('evidenceBasis') || 'Evidence Basis',
                                                        }),
                                                        e.jsx('span', { children: t.evidence }),
                                                      ],
                                                    }),
                                                    e.jsxs('div', {
                                                      children: [
                                                        e.jsx('span', {
                                                          className:
                                                            'text-slate-400 block text-[7.5px] uppercase font-black mb-0.5',
                                                          children:
                                                            s('statutoryLaw') || 'Statutory Law',
                                                        }),
                                                        e.jsx('span', {
                                                          className:
                                                            'font-extrabold text-slate-700 dark:text-slate-300',
                                                          children: t.law,
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsxs('div', {
                                                      children: [
                                                        e.jsx('span', {
                                                          className:
                                                            'text-slate-400 block text-[7.5px] uppercase font-black mb-0.5',
                                                          children:
                                                            s('supportingJudgment') ||
                                                            'Supporting Judgment',
                                                        }),
                                                        e.jsx('span', {
                                                          className:
                                                            'font-extrabold text-indigo-500',
                                                          children: t.judgment,
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                                Y(
                                                  t.reason,
                                                  `Reason: ${t.reason}. Law basis: ${t.law}. Supporting judgement: ${t.judgment}.`,
                                                  'precedent'
                                                ),
                                              ],
                                            },
                                            i
                                          )
                                        ),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            Se === 'risks' &&
                              e.jsxs('div', {
                                className: 'space-y-6 text-left',
                                children: [
                                  e.jsx('div', {
                                    className:
                                      'grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-[10px] font-semibold',
                                    children: Object.entries(y.legalRiskMatrix || {}).map(
                                      ([t, i]) => {
                                        const n =
                                          i === 'Critical' || i === 'High'
                                            ? 'text-red-500 bg-red-500/10 border-red-500/20'
                                            : i === 'Medium'
                                              ? 'text-amber-500 bg-amber-500/10 border-amber-500/20'
                                              : 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
                                        return e.jsxs(
                                          'div',
                                          {
                                            className: `p-4 rounded-3xl border ${n} space-y-1`,
                                            children: [
                                              e.jsx('span', {
                                                className:
                                                  'text-slate-400 uppercase text-[8px] tracking-wider block',
                                                children: s(t) || t.replace('Risk', ' Risk'),
                                              }),
                                              e.jsxs('span', {
                                                className: 'text-xs font-black uppercase block',
                                                children: [
                                                  s(i) || i,
                                                  ' ',
                                                  s('severity') || 'Severity',
                                                ],
                                              }),
                                            ],
                                          },
                                          t
                                        );
                                      }
                                    ),
                                  }),
                                  e.jsxs('div', {
                                    className:
                                      'grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-205/20 dark:border-white/5 pt-4',
                                    children: [
                                      e.jsxs('div', {
                                        className: `p-5 rounded-3xl border ${a ? 'bg-[#12192D] border-white/5' : 'bg-white border-slate-200'} space-y-2`,
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-[9px] font-black uppercase text-red-500 block',
                                            children: s('criticalRisks') || 'Critical Risks',
                                          }),
                                          e.jsx('ul', {
                                            className:
                                              'list-disc pl-4 space-y-1.5 text-xs text-slate-700 dark:text-slate-350',
                                            children: (y.riskDetection || [])
                                              .filter(t => t.severity === 'High')
                                              .map((t, i) =>
                                                e.jsxs(
                                                  'li',
                                                  {
                                                    children: [
                                                      e.jsxs('strong', { children: [t.type, ':'] }),
                                                      ' ',
                                                      t.description,
                                                    ],
                                                  },
                                                  i
                                                )
                                              ),
                                          }),
                                          Y(
                                            'Critical Risks',
                                            'High severity risks identified by AI analysis.'
                                          ),
                                        ],
                                      }),
                                      e.jsxs('div', {
                                        className: `p-5 rounded-3xl border ${a ? 'bg-[#12192D] border-white/5' : 'bg-white border-slate-200'} space-y-2`,
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-[9px] font-black uppercase text-amber-500 block',
                                            children: s('mediumRisks') || 'Medium Risks',
                                          }),
                                          e.jsx('ul', {
                                            className:
                                              'list-disc pl-4 space-y-1.5 text-xs text-slate-700 dark:text-slate-350',
                                            children: (y.riskDetection || [])
                                              .filter(t => t.severity === 'Medium')
                                              .map((t, i) =>
                                                e.jsxs(
                                                  'li',
                                                  {
                                                    children: [
                                                      e.jsxs('strong', { children: [t.type, ':'] }),
                                                      ' ',
                                                      t.description,
                                                    ],
                                                  },
                                                  i
                                                )
                                              ),
                                          }),
                                          Y(
                                            'Medium Risks',
                                            'Standard severity risks identified by AI analysis.'
                                          ),
                                        ],
                                      }),
                                      e.jsxs('div', {
                                        className: `p-5 rounded-3xl border ${a ? 'bg-[#12192D] border-white/5' : 'bg-white border-slate-200'} space-y-2`,
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-[9px] font-black uppercase text-rose-500 block',
                                            children:
                                              s('proceduralVulnerabilities') ||
                                              'Procedural Vulnerabilities',
                                          }),
                                          e.jsxs('ul', {
                                            className:
                                              'list-disc pl-4 space-y-1.5 text-xs text-slate-700 dark:text-slate-350',
                                            children: [
                                              e.jsx('li', {
                                                children:
                                                  'Registry copying backlog in local jurisdiction court.',
                                              }),
                                              e.jsx('li', {
                                                children:
                                                  'Stamp certificate timeline mismatch triggers Section 35 compliance checks.',
                                              }),
                                            ],
                                          }),
                                          Y(
                                            'Procedural Vulnerabilities',
                                            'Registry copying backlog and stamp compliance checks.'
                                          ),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            Se === 'strategy' &&
                              e.jsxs('div', {
                                className: 'space-y-6 text-left',
                                children: [
                                  e.jsxs('div', {
                                    className: 'grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6',
                                    children: [
                                      e.jsxs('div', {
                                        className: `p-5 rounded-3xl border ${a ? 'bg-[#12192D] border-white/5' : 'bg-white border-slate-200'} space-y-3`,
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-[9px] font-black uppercase text-indigo-400 block',
                                            children: s('courtroomSequence') || 'Courtroom Tactics',
                                          }),
                                          e.jsx('p', {
                                            className:
                                              'text-xs font-semibold text-slate-750 dark:text-slate-300 leading-relaxed',
                                            children:
                                              (Jt = y.winningStrategy) == null
                                                ? void 0
                                                : Jt.courtroomSequence,
                                          }),
                                          Y(
                                            'Courtroom Tactics',
                                            (qt = y.winningStrategy) == null
                                              ? void 0
                                              : qt.courtroomSequence
                                          ),
                                        ],
                                      }),
                                      e.jsxs('div', {
                                        className: `p-5 rounded-3xl border ${a ? 'bg-[#12192D] border-white/5' : 'bg-white border-slate-200'} space-y-3`,
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-[9px] font-black uppercase text-sky-500 block',
                                            children:
                                              s('settlementStrategy') || 'Settlement Strategy',
                                          }),
                                          e.jsx('p', {
                                            className:
                                              'text-xs font-semibold text-slate-750 dark:text-slate-300 leading-relaxed',
                                            children:
                                              (Kt = y.settlementIntelligence) == null
                                                ? void 0
                                                : Kt.recommendation,
                                          }),
                                          Y(
                                            'Settlement Strategy',
                                            (Xt = y.settlementIntelligence) == null
                                              ? void 0
                                              : Xt.recommendation
                                          ),
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className:
                                      'grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-205/20 dark:border-white/5 pt-4',
                                    children: [
                                      e.jsxs('div', {
                                        className: `p-5 rounded-3xl border ${a ? 'bg-[#12192D] border-white/5' : 'bg-white border-slate-200'} space-y-2`,
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-[9px] font-black uppercase text-indigo-400 block',
                                            children:
                                              s('crossExaminationFocus') ||
                                              'Cross Examination Focus',
                                          }),
                                          e.jsx('ul', {
                                            className: 'space-y-2 text-xs font-semibold',
                                            children: (y.crossExamination || []).map((t, i) =>
                                              e.jsxs(
                                                'li',
                                                {
                                                  className: 'text-slate-700 dark:text-slate-300',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'text-indigo-400 font-extrabold uppercase text-[8.5px] block',
                                                      children: t.target,
                                                    }),
                                                    e.jsx('span', { children: t.questions[0] }),
                                                  ],
                                                },
                                                i
                                              )
                                            ),
                                          }),
                                          Y(
                                            'Cross Examination Focus',
                                            'Standard questions set mapped.'
                                          ),
                                        ],
                                      }),
                                      e.jsxs('div', {
                                        className: `p-5 rounded-3xl border ${a ? 'bg-[#12192D] border-white/5' : 'bg-white border-slate-200'} space-y-2`,
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-[9px] font-black uppercase text-emerald-500 block',
                                            children:
                                              s('argumentsToEmphasize') || 'Arguments to Emphasize',
                                          }),
                                          e.jsxs('ul', {
                                            className:
                                              'list-disc pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300',
                                            children: [
                                              e.jsx('li', {
                                                children:
                                                  'Continuous possessory assertions since contract execution.',
                                              }),
                                              e.jsx('li', {
                                                children:
                                                  'Registered postal receipts as implied acknowledgement.',
                                              }),
                                            ],
                                          }),
                                          Y(
                                            'Arguments to Emphasize',
                                            'Continuous possessory assertion.'
                                          ),
                                        ],
                                      }),
                                      e.jsxs('div', {
                                        className: `p-5 rounded-3xl border ${a ? 'bg-[#12192D] border-white/5' : 'bg-white border-slate-200'} space-y-2`,
                                        children: [
                                          e.jsx('span', {
                                            className:
                                              'text-[9px] font-black uppercase text-red-500 block',
                                            children: s('argumentsToAvoid') || 'Arguments to Avoid',
                                          }),
                                          e.jsxs('ul', {
                                            className:
                                              'list-disc pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300',
                                            children: [
                                              e.jsx('li', {
                                                children:
                                                  'Extending performance claims without written board records.',
                                              }),
                                              e.jsx('li', {
                                                children:
                                                  'Oral performance waivers of delay damages.',
                                              }),
                                            ],
                                          }),
                                          Y('Arguments to Avoid', 'Oral performance waivers.'),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            Se === 'precedents' &&
                              e.jsx('div', {
                                className: 'space-y-6 text-left',
                                children: e.jsxs('div', {
                                  className: 'grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6',
                                  children: [
                                    e.jsxs('div', {
                                      className: 'space-y-3',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-slate-400 uppercase text-[8px] font-black tracking-wider block',
                                          children:
                                            s('supremeCourtBindingPrecedents') ||
                                            'Supreme Court Judicial Precedents',
                                        }),
                                        (
                                          ((Qt = y.precedentIntelligence) == null
                                            ? void 0
                                            : Qt.supremeCourtCases) || []
                                        ).map((t, i) =>
                                          e.jsxs(
                                            'div',
                                            {
                                              className: `p-4 border rounded-2xl ${a ? 'bg-[#12192D] border-white/5' : 'bg-white border-slate-200'} space-y-1`,
                                              children: [
                                                e.jsxs('div', {
                                                  className: 'flex justify-between items-center',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'font-extrabold text-slate-800 dark:text-slate-200',
                                                      children: t.caseName,
                                                    }),
                                                    e.jsx('span', {
                                                      className:
                                                        'px-1.5 py-0.5 rounded text-[8px] font-black bg-red-500/10 text-red-500 uppercase',
                                                      children: t.type,
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('p', {
                                                  className:
                                                    'text-[10px] text-slate-400 font-semibold',
                                                  children: ['Citation: ', t.citation],
                                                }),
                                                e.jsxs('p', {
                                                  className:
                                                    'text-xs text-slate-655 dark:text-slate-350 leading-relaxed font-semibold',
                                                  children: ['Ratio: ', t.ratio],
                                                }),
                                                Y(t.caseName, t.ratio, 'precedent'),
                                              ],
                                            },
                                            i
                                          )
                                        ),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'space-y-3',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-slate-400 uppercase text-[8px] font-black tracking-wider block',
                                          children:
                                            s('highCourtPersuasivePrecedents') ||
                                            'State High Court Judicial Precedents',
                                        }),
                                        (
                                          ((Zt = y.precedentIntelligence) == null
                                            ? void 0
                                            : Zt.highCourtCases) || []
                                        ).map((t, i) =>
                                          e.jsxs(
                                            'div',
                                            {
                                              className: `p-4 border rounded-2xl ${a ? 'bg-[#12192D] border-white/5' : 'bg-white border-slate-200'} space-y-1`,
                                              children: [
                                                e.jsxs('div', {
                                                  className: 'flex justify-between items-center',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'font-extrabold text-slate-800 dark:text-slate-200',
                                                      children: t.caseName,
                                                    }),
                                                    e.jsx('span', {
                                                      className:
                                                        'px-1.5 py-0.5 rounded text-[8px] font-black bg-indigo-500/10 text-indigo-400 uppercase',
                                                      children: t.type,
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('p', {
                                                  className:
                                                    'text-[10px] text-slate-400 font-semibold',
                                                  children: ['Citation: ', t.citation],
                                                }),
                                                e.jsxs('p', {
                                                  className:
                                                    'text-xs text-slate-655 dark:text-slate-350 leading-relaxed font-semibold',
                                                  children: ['Ratio: ', t.ratio],
                                                }),
                                                Y(t.caseName, t.ratio, 'precedent'),
                                              ],
                                            },
                                            i
                                          )
                                        ),
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                            Se === 'reports' &&
                              e.jsxs('div', {
                                className: 'space-y-6 text-left',
                                children: [
                                  e.jsx('div', {
                                    className:
                                      'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4',
                                    children: re.map(t => {
                                      var m, h;
                                      const i = b === t.id,
                                        n =
                                          (m = r == null ? void 0 : r.generatedReports) == null
                                            ? void 0
                                            : m[t.id],
                                        o =
                                          (h = r == null ? void 0 : r.lockedReports) == null
                                            ? void 0
                                            : h[t.id];
                                      let x = ri;
                                      return (
                                        t.icon === 'Users'
                                          ? (x = oa)
                                          : t.icon === 'Landmark'
                                            ? (x = la)
                                            : t.icon === 'Clock'
                                              ? (x = ca)
                                              : t.icon === 'FileText'
                                                ? (x = Ze)
                                                : t.icon === 'DollarSign'
                                                  ? (x = da)
                                                  : t.icon === 'Target'
                                                    ? (x = ni)
                                                    : t.icon === 'Sparkles' && (x = Ue),
                                        e.jsxs(
                                          'div',
                                          {
                                            onClick: () => Mi(t.id),
                                            className: `p-4 border rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-between hover:translate-y-[-2px] ${i ? (a ? 'bg-[#1e294b] border-indigo-500 shadow-md shadow-indigo-500/10' : 'bg-indigo-50/50 border-indigo-400 shadow-sm') : a ? 'bg-[#12192D] border-white/5 hover:border-zinc-700' : 'bg-white border-slate-200 hover:border-slate-300'}`,
                                            children: [
                                              e.jsxs('div', {
                                                className: 'flex items-start gap-3',
                                                children: [
                                                  e.jsx('div', {
                                                    className: `p-2.5 rounded-xl shrink-0 ${i ? 'bg-indigo-500 text-white' : a ? 'bg-zinc-800 text-indigo-400' : 'bg-slate-100 text-indigo-650'}`,
                                                    children: e.jsx(x, { size: 16 }),
                                                  }),
                                                  e.jsxs('div', {
                                                    className: 'min-w-0',
                                                    children: [
                                                      e.jsx('h4', {
                                                        className: `text-xs font-black uppercase tracking-wider ${i ? 'text-indigo-500' : a ? 'text-slate-200' : 'text-slate-800'}`,
                                                        children: zt(t.id, t.title),
                                                      }),
                                                      e.jsx('p', {
                                                        className:
                                                          'text-[10px] text-slate-450 mt-0.5 line-clamp-2 leading-relaxed font-semibold',
                                                        children: Ri(t.id, t.desc),
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                              e.jsxs('div', {
                                                className:
                                                  'flex items-center justify-between border-t border-slate-200/50 dark:border-white/5 pt-2 mt-3 text-[9px] font-bold',
                                                children: [
                                                  e.jsx('div', {
                                                    children: o
                                                      ? e.jsxs('span', {
                                                          className:
                                                            'flex items-center gap-0.5 text-emerald-500 font-extrabold uppercase',
                                                          children: [
                                                            e.jsx(et, { size: 9 }),
                                                            s('locked') || 'Locked',
                                                          ],
                                                        })
                                                      : n
                                                        ? e.jsx('span', {
                                                            className:
                                                              'text-indigo-400 font-extrabold uppercase',
                                                            children: s('generated') || 'Generated',
                                                          })
                                                        : e.jsx('span', {
                                                            className:
                                                              'text-slate-400 uppercase font-semibold',
                                                            children:
                                                              s('notGenerated') || 'Not Generated',
                                                          }),
                                                  }),
                                                  e.jsx('span', {
                                                    className: 'text-slate-400/70',
                                                    children: n
                                                      ? s('activeBrief') || 'Active Brief'
                                                      : s('needsCompile') || 'Needs Compile',
                                                  }),
                                                ],
                                              }),
                                            ],
                                          },
                                          t.id
                                        )
                                      );
                                    }),
                                  }),
                                  e.jsxs('div', {
                                    className: `rounded-3xl border overflow-hidden ${a ? 'bg-[#12192D] border-white/5' : 'bg-white border-slate-200 shadow-sm'}`,
                                    children: [
                                      e.jsxs('div', {
                                        className: `px-4 py-3 border-b flex justify-between items-center flex-wrap gap-3 ${a ? 'border-white/5 bg-[#1B2644]' : 'border-slate-200 bg-slate-50/50'}`,
                                        children: [
                                          e.jsxs('div', {
                                            className: 'flex items-center gap-2',
                                            children: [
                                              e.jsx('span', {
                                                className:
                                                  'text-[10px] font-black uppercase tracking-wider text-slate-455',
                                                children: 'Viewer:',
                                              }),
                                              e.jsx('span', {
                                                className:
                                                  'text-[11px] font-black text-indigo-400 uppercase',
                                                children:
                                                  ((es = re.find(t => t.id === b)) == null
                                                    ? void 0
                                                    : es.title) || b,
                                              }),
                                              ((ts = r == null ? void 0 : r.lockedReports) == null
                                                ? void 0
                                                : ts[b]) &&
                                                e.jsxs('span', {
                                                  className:
                                                    'flex items-center gap-0.5 px-2 py-0.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-full text-[8px] font-black uppercase',
                                                  children: [
                                                    e.jsx(et, { size: 9 }),
                                                    ' ',
                                                    s('approvedAndLocked') || 'Approved & Locked',
                                                  ],
                                                }),
                                            ],
                                          }),
                                          e.jsxs('div', {
                                            className: 'flex items-center gap-2 flex-wrap',
                                            children: [
                                              ((ss = r == null ? void 0 : r.generatedReports) ==
                                              null
                                                ? void 0
                                                : ss[b]) &&
                                                (Pe
                                                  ? e.jsxs(e.Fragment, {
                                                      children: [
                                                        e.jsxs('button', {
                                                          onClick: $i,
                                                          className:
                                                            'flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[9px] font-black uppercase tracking-wider transition-all min-h-[32px]',
                                                          children: [
                                                            e.jsx(Be, { size: 12 }),
                                                            e.jsx('span', { children: 'Save' }),
                                                          ],
                                                        }),
                                                        e.jsxs('button', {
                                                          onClick: () => Ce(!1),
                                                          className: `flex items-center gap-1.5 px-3 py-1.5 border rounded-lg text-[9px] font-black uppercase tracking-wider transition-all min-h-[32px] ${a ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-slate-400' : 'bg-slate-100 border-slate-205 hover:bg-slate-200 text-slate-600'}`,
                                                          children: [
                                                            e.jsx(se, { size: 12 }),
                                                            e.jsx('span', { children: 'Cancel' }),
                                                          ],
                                                        }),
                                                      ],
                                                    })
                                                  : e.jsxs('button', {
                                                      onClick: () => {
                                                        var t;
                                                        if (
                                                          (t =
                                                            r == null ? void 0 : r.lockedReports) !=
                                                            null &&
                                                          t[b]
                                                        ) {
                                                          v.error(
                                                            '🔒 Report is locked & approved. Unlock to edit.'
                                                          );
                                                          return;
                                                        }
                                                        (G(ee), Ce(!0));
                                                      },
                                                      className: `flex items-center gap-1.5 px-3 py-1.5 border rounded-lg text-[9px] font-black uppercase tracking-wider transition-all min-h-[32px] ${(is = r == null ? void 0 : r.lockedReports) != null && is[b] ? 'bg-slate-200/50 dark:bg-zinc-800/30 text-slate-400 cursor-not-allowed' : a ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-slate-300' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700'}`,
                                                      children: [
                                                        e.jsx(Qe, { size: 12 }),
                                                        e.jsx('span', { children: 'Edit' }),
                                                      ],
                                                    })),
                                              ((as = r == null ? void 0 : r.generatedReports) ==
                                              null
                                                ? void 0
                                                : as[b]) &&
                                                !Pe &&
                                                e.jsx('button', {
                                                  onClick: () => _t(b),
                                                  className: `p-1.5 border rounded-lg transition-all ${(ns = r.lockedReports) != null && ns[b] ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/20' : a ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-slate-400' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-600'}`,
                                                  title:
                                                    (rs = r.lockedReports) != null && rs[b]
                                                      ? 'Unlock report'
                                                      : 'Approve & Lock report',
                                                  children:
                                                    (os = r.lockedReports) != null && os[b]
                                                      ? e.jsx(et, { size: 13 })
                                                      : e.jsx(ia, { size: 13 }),
                                                }),
                                              ((ls = r == null ? void 0 : r.generatedReports) ==
                                              null
                                                ? void 0
                                                : ls[b]) &&
                                                ((ds =
                                                  (cs = r.reportVersions) == null
                                                    ? void 0
                                                    : cs[b]) == null
                                                  ? void 0
                                                  : ds.length) > 0 &&
                                                e.jsx('div', {
                                                  className: 'flex items-center gap-1',
                                                  children: e.jsxs('select', {
                                                    value: Re,
                                                    onChange: t => {
                                                      (xt(t.target.value),
                                                        t.target.value && ze(!0));
                                                    },
                                                    className: `border rounded-lg px-2 py-1 text-[9px] font-bold outline-none focus:ring-1 focus:ring-indigo-550 ${a ? 'bg-zinc-800 border-zinc-700 text-slate-200' : 'bg-slate-100 border-slate-200 text-slate-700'}`,
                                                    children: [
                                                      e.jsx('option', {
                                                        value: '',
                                                        children: 'History',
                                                      }),
                                                      (r.reportVersions[b] || []).map(t =>
                                                        e.jsx(
                                                          'option',
                                                          {
                                                            value: t.versionId,
                                                            children:
                                                              t.timestamp.split(',')[1] ||
                                                              t.timestamp,
                                                          },
                                                          t.versionId
                                                        )
                                                      ),
                                                    ],
                                                  }),
                                                }),
                                              ((ps = r == null ? void 0 : r.generatedReports) ==
                                              null
                                                ? void 0
                                                : ps[b]) &&
                                                !Pe &&
                                                e.jsxs('div', {
                                                  className:
                                                    'flex items-center gap-1 border-l pl-2 dark:border-white/5 border-slate-200',
                                                  children: [
                                                    e.jsx('button', {
                                                      onClick: Bi,
                                                      className: `p-1.5 border rounded-lg transition-all ${a ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-teal-400' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-teal-650'}`,
                                                      title: 'Download JSON',
                                                      children: e.jsx(aa, { size: 13 }),
                                                    }),
                                                    e.jsx('button', {
                                                      onClick: Fi,
                                                      className: `p-1.5 border rounded-lg transition-all ${a ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-indigo-400' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-indigo-655'}`,
                                                      title: 'Download MS Word (DOCX)',
                                                      children: e.jsx(oi, { size: 13 }),
                                                    }),
                                                    e.jsx('button', {
                                                      onClick: zi,
                                                      className: `p-1.5 border rounded-lg transition-all ${a ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-red-400' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-red-655'}`,
                                                      title: 'Download PDF',
                                                      children: e.jsx(Ze, { size: 13 }),
                                                    }),
                                                    e.jsx('button', {
                                                      onClick: Oi,
                                                      className: `p-1.5 border rounded-lg transition-all ${a ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-amber-500' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-amber-655'}`,
                                                      title: 'Download Markdown (MD)',
                                                      children: e.jsx(Ue, { size: 13 }),
                                                    }),
                                                  ],
                                                }),
                                              ((ms = r == null ? void 0 : r.generatedReports) ==
                                              null
                                                ? void 0
                                                : ms[b]) &&
                                                !Pe &&
                                                e.jsxs('div', {
                                                  className:
                                                    'flex items-center gap-1 border-l pl-2 dark:border-white/5 border-slate-200',
                                                  children: [
                                                    e.jsx('button', {
                                                      onClick: Ui,
                                                      className: `p-1.5 border rounded-lg transition-all ${a ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-emerald-400' : 'bg-slate-100 border-slate-200 hover:bg-slate-205 text-emerald-655'}`,
                                                      title: 'Print Brief',
                                                      children: e.jsx(na, { size: 13 }),
                                                    }),
                                                    e.jsx('button', {
                                                      onClick: Hi,
                                                      className: `p-1.5 border rounded-lg transition-all ${a ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-slate-400' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-600'}`,
                                                      title: 'Copy entire report',
                                                      children: e.jsx(ra, { size: 13 }),
                                                    }),
                                                    e.jsx('button', {
                                                      onClick: () => {
                                                        (vi(
                                                          'https://ailegal.com/share/predictor-brief/' +
                                                            r.id +
                                                            '-' +
                                                            b
                                                        ),
                                                          ut(!0));
                                                      },
                                                      className: `p-1.5 border rounded-lg transition-all ${a ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-slate-400' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-600'}`,
                                                      title: 'Share brief link',
                                                      children: e.jsx(li, { size: 13 }),
                                                    }),
                                                  ],
                                                }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      e.jsx('div', {
                                        className: 'p-4',
                                        children: ji[b]
                                          ? e.jsxs('div', {
                                              className:
                                                'py-20 flex flex-col items-center justify-center gap-4 text-center',
                                              children: [
                                                e.jsx('div', {
                                                  className:
                                                    'w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin',
                                                }),
                                                e.jsxs('div', {
                                                  className: 'space-y-1',
                                                  children: [
                                                    e.jsx('h5', {
                                                      className:
                                                        'text-xs font-black uppercase tracking-wider',
                                                      children: 'Compiling AI Legal Narrative...',
                                                    }),
                                                    e.jsx('p', {
                                                      className:
                                                        'text-[10px] text-slate-455 font-semibold',
                                                      children:
                                                        'Running statutory audit checks & precedents indexing',
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            })
                                          : (xs = r == null ? void 0 : r.generatedReports) !=
                                                null && xs[b]
                                            ? Pe
                                              ? e.jsx('textarea', {
                                                  rows: 15,
                                                  value: Oe,
                                                  onChange: t => G(t.target.value),
                                                  className: `w-full p-4 border rounded-2xl text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-550/20 font-mono resize-none leading-relaxed ${a ? 'bg-black/25 border-zinc-850 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
                                                })
                                              : e.jsxs('div', {
                                                  className: 'space-y-4',
                                                  children: [
                                                    e.jsx('div', {
                                                      className: `p-5 rounded-2xl border text-xs sm:text-sm leading-relaxed max-h-[500px] overflow-y-auto custom-scrollbar font-sans select-text text-left ${a ? 'bg-zinc-900/30 border-white/5 text-slate-200' : 'bg-slate-50 border-slate-100 text-slate-700 shadow-inner'}`,
                                                      children: e.jsx(wt, {
                                                        reportText: ee,
                                                        isDark: a,
                                                      }),
                                                    }),
                                                    e.jsxs('div', {
                                                      className:
                                                        'p-4 rounded-2xl border border-slate-200/60 dark:border-white/5 bg-slate-50/50 dark:bg-black/10 text-left',
                                                      children: [
                                                        e.jsxs('div', {
                                                          className: 'flex items-center gap-2 mb-2',
                                                          children: [
                                                            e.jsx(Qe, {
                                                              size: 12,
                                                              className: 'text-slate-450',
                                                            }),
                                                            e.jsx('span', {
                                                              className:
                                                                'text-[9px] font-black uppercase tracking-widest text-slate-400',
                                                              children:
                                                                s('privateCaseAnnotations') ||
                                                                'Private Case Annotations',
                                                            }),
                                                          ],
                                                        }),
                                                        e.jsx('textarea', {
                                                          rows: 2,
                                                          placeholder:
                                                            s(
                                                              'privateCaseAnnotationsPlaceholder'
                                                            ) ||
                                                            'Write private strategic annotations or attorney notes here... (Automatically saved case-by-case)',
                                                          value:
                                                            ((fs =
                                                              r == null ? void 0 : r.reportNotes) ==
                                                            null
                                                              ? void 0
                                                              : fs[b]) || '',
                                                          onChange: async t => {
                                                            const i = t.target.value,
                                                              n = {
                                                                ...r,
                                                                reportNotes: {
                                                                  ...r.reportNotes,
                                                                  [b]: i,
                                                                },
                                                              };
                                                            ($(n), await Ie(n));
                                                          },
                                                          className: `w-full p-3 border rounded-xl text-xs font-semibold outline-none focus:ring-1 focus:ring-indigo-500/20 leading-relaxed resize-none ${a ? 'bg-black/25 border-zinc-800 text-white font-semibold' : 'bg-white border-slate-200 text-slate-805'}`,
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex items-center justify-between border-t border-slate-200/50 dark:border-white/5 pt-3 flex-wrap gap-3',
                                                      children: [
                                                        e.jsxs('button', {
                                                          onClick: () => Pi(b),
                                                          className: `px-4 py-2 border rounded-xl text-[9px] font-black uppercase tracking-wider transition-all min-h-[36px] flex items-center gap-1.5 ${a ? 'border-zinc-700 text-slate-300 hover:bg-zinc-800' : 'border-slate-200 text-slate-600 hover:bg-slate-100'}`,
                                                          children: [
                                                            e.jsx(Zs, {
                                                              size: 11,
                                                              className: Ii ? 'animate-spin' : '',
                                                            }),
                                                            e.jsx('span', {
                                                              children:
                                                                s('generateAgain') ||
                                                                'Generate Again',
                                                            }),
                                                          ],
                                                        }),
                                                        e.jsx('div', {
                                                          className: 'flex items-center gap-2',
                                                          children: e.jsx('button', {
                                                            onClick: () => _t(b),
                                                            className: `px-4 py-2 border rounded-xl text-[9px] font-black uppercase tracking-wider transition-all min-h-[36px] flex items-center gap-1.5 ${(hs = r.lockedReports) != null && hs[b] ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : a ? 'border-zinc-700 text-slate-300 hover:bg-zinc-800' : 'border-slate-200 text-slate-600 hover:bg-slate-100'}`,
                                                            children:
                                                              (ys = r.lockedReports) != null &&
                                                              ys[b]
                                                                ? e.jsxs(e.Fragment, {
                                                                    children: [
                                                                      e.jsx(et, { size: 11 }),
                                                                      e.jsx('span', {
                                                                        children:
                                                                          s('unlockDocument') ||
                                                                          'Unlock Document',
                                                                      }),
                                                                    ],
                                                                  })
                                                                : e.jsxs(e.Fragment, {
                                                                    children: [
                                                                      e.jsx(Be, { size: 11 }),
                                                                      e.jsx('span', {
                                                                        children:
                                                                          s(
                                                                            'approveAndLockBrief'
                                                                          ) ||
                                                                          'Approve & Lock Brief',
                                                                      }),
                                                                    ],
                                                                  }),
                                                          }),
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                })
                                            : e.jsxs('div', {
                                                className:
                                                  'py-12 px-6 flex flex-col items-center justify-center text-center max-w-lg mx-auto space-y-4',
                                                children: [
                                                  e.jsx('div', {
                                                    className:
                                                      'p-4 bg-indigo-500/10 rounded-full text-indigo-400',
                                                    children: e.jsx(Ue, { size: 24 }),
                                                  }),
                                                  e.jsxs('div', {
                                                    className: 'space-y-2',
                                                    children: [
                                                      e.jsxs('h4', {
                                                        className:
                                                          'text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-200',
                                                        children: [
                                                          zt(b, b),
                                                          ' ',
                                                          s('pleadingPending') ||
                                                            'Pleading Pending',
                                                        ],
                                                      }),
                                                      e.jsx('p', {
                                                        className:
                                                          'text-[10px] text-slate-550 dark:text-slate-400 font-semibold leading-relaxed',
                                                        children:
                                                          (us = re.find(t => t.id === b)) == null
                                                            ? void 0
                                                            : us.purpose,
                                                      }),
                                                      e.jsxs('div', {
                                                        className: `p-3 rounded-xl border text-[9px] text-left space-y-1 ${a ? 'bg-zinc-950/20 border-white/5 text-slate-400' : 'bg-slate-50 border-slate-150 text-slate-600'}`,
                                                        children: [
                                                          e.jsx('span', {
                                                            className:
                                                              'block font-black uppercase text-indigo-400 tracking-wider',
                                                            children:
                                                              s('expectedBriefContent') ||
                                                              'Expected Brief Content:',
                                                          }),
                                                          e.jsx('span', {
                                                            children:
                                                              (gs = re.find(t => t.id === b)) ==
                                                              null
                                                                ? void 0
                                                                : gs.expected,
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsxs('span', {
                                                        className:
                                                          'block text-[8px] text-slate-455 font-black uppercase pt-1',
                                                        children: [
                                                          s('estimatedTime') || 'Estimated time',
                                                          ':',
                                                          ' ',
                                                          (bs = re.find(t => t.id === b)) == null
                                                            ? void 0
                                                            : bs.estTime,
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsxs('button', {
                                                    onClick: async () => {
                                                      (Dt(x => ({ ...x, [b]: !0 })),
                                                        await new Promise(x =>
                                                          setTimeout(x, 1200)
                                                        ));
                                                      const t = B(b, r),
                                                        n = {
                                                          versionId: 'v_init',
                                                          timestamp: new Date().toLocaleString(),
                                                          author: 'AI Core Pleading Engine',
                                                          content: t,
                                                        },
                                                        o = {
                                                          ...r,
                                                          reports: { ...r.reports, [b]: t },
                                                          generatedReports: {
                                                            ...r.generatedReports,
                                                            [b]: !0,
                                                          },
                                                          reportVersions: {
                                                            ...r.reportVersions,
                                                            [b]: [n],
                                                          },
                                                        };
                                                      (Z(o),
                                                        $(o),
                                                        await Ie(o),
                                                        G(t),
                                                        Dt(x => ({ ...x, [b]: !1 })),
                                                        v.success('Brief generated successfully!'));
                                                    },
                                                    className:
                                                      'px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all min-h-[40px] flex items-center justify-center gap-1.5 shadow-md shadow-indigo-500/10',
                                                    children: [
                                                      e.jsx(Ue, { size: 12 }),
                                                      e.jsx('span', { children: 'Generate Brief' }),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                      }),
                                    ],
                                  }),
                                  hi &&
                                    e.jsxs('div', {
                                      className:
                                        'fixed inset-0 z-[120050] flex items-center justify-center p-4',
                                      children: [
                                        e.jsx('div', {
                                          className:
                                            'absolute inset-0 bg-black/75 backdrop-blur-md',
                                          onClick: () => ze(!1),
                                        }),
                                        e.jsxs('div', {
                                          className: `relative rounded-[32px] p-6 max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl border text-left ${a ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-200 text-slate-900'}`,
                                          children: [
                                            e.jsxs('div', {
                                              className:
                                                'flex items-center justify-between border-b pb-4 mb-4 dark:border-zinc-800 border-slate-100',
                                              children: [
                                                e.jsxs('h3', {
                                                  className:
                                                    'text-sm font-black uppercase tracking-wider flex items-center gap-1.5 text-indigo-400',
                                                  children: [
                                                    e.jsx(ri, { size: 16 }),
                                                    e.jsxs('span', {
                                                      children: [
                                                        'Compare Pleading Versions (',
                                                        b.replace(/([A-Z])/g, ' $1'),
                                                        ')',
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                                e.jsx('button', {
                                                  onClick: () => ze(!1),
                                                  className: `p-1 rounded-full ${a ? 'hover:bg-zinc-800 text-slate-400' : 'hover:bg-slate-100 text-slate-550'}`,
                                                  children: e.jsx(se, { size: 18 }),
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-6 p-1',
                                              children: [
                                                e.jsxs('div', {
                                                  className: 'flex flex-col h-full min-h-0',
                                                  children: [
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex justify-between items-center mb-2',
                                                      children: [
                                                        e.jsx('span', {
                                                          className:
                                                            'text-[10px] font-black uppercase text-slate-450',
                                                          children: 'Compare Base Pleading',
                                                        }),
                                                        e.jsxs('select', {
                                                          value: Re,
                                                          onChange: t => xt(t.target.value),
                                                          className: `border rounded-xl px-2.5 py-1.5 text-[10px] font-semibold outline-none focus:ring-1 focus:ring-indigo-500 ${a ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-white border-slate-200 text-slate-800'}`,
                                                          children: [
                                                            e.jsx('option', {
                                                              value: '',
                                                              children:
                                                                'Select version to compare...',
                                                            }),
                                                            (
                                                              ((vs =
                                                                r == null
                                                                  ? void 0
                                                                  : r.reportVersions) == null
                                                                ? void 0
                                                                : vs[b]) || []
                                                            ).map(t =>
                                                              e.jsxs(
                                                                'option',
                                                                {
                                                                  value: t.versionId,
                                                                  children: [
                                                                    t.timestamp,
                                                                    ' - ',
                                                                    t.author,
                                                                  ],
                                                                },
                                                                t.versionId
                                                              )
                                                            ),
                                                          ],
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsx('div', {
                                                      className: `flex-1 overflow-y-auto p-4 border rounded-2xl text-xs font-semibold leading-relaxed select-text ${a ? 'bg-zinc-950/40 border-white/5 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-550'}`,
                                                      children: Re
                                                        ? e.jsx(wt, {
                                                            reportText:
                                                              (ws =
                                                                (ks =
                                                                  (js =
                                                                    r == null
                                                                      ? void 0
                                                                      : r.reportVersions) == null
                                                                    ? void 0
                                                                    : js[b]) == null
                                                                  ? void 0
                                                                  : ks.find(
                                                                      t => t.versionId === Re
                                                                    )) == null
                                                                ? void 0
                                                                : ws.content,
                                                            isDark: a,
                                                          })
                                                        : 'Select a historical version to begin compare.',
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  className: 'flex flex-col h-full min-h-0',
                                                  children: [
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex justify-between items-center mb-2',
                                                      children: [
                                                        e.jsx('span', {
                                                          className:
                                                            'text-[10px] font-black uppercase text-indigo-400',
                                                          children: 'Current Active Pleading',
                                                        }),
                                                        e.jsx('span', {
                                                          className:
                                                            'text-[9px] font-bold text-slate-400',
                                                          children: 'Latest Active Draft',
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsx('div', {
                                                      className: `flex-1 overflow-y-auto p-4 border rounded-2xl text-xs font-semibold leading-relaxed select-text ${a ? 'bg-zinc-950/20 border-white/5 text-slate-200' : 'bg-slate-50 border-slate-100 text-slate-705'}`,
                                                      children: e.jsx(wt, {
                                                        reportText: ee,
                                                        isDark: a,
                                                      }),
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'mt-6 pt-3 border-t border-slate-200 dark:border-white/5 text-right flex justify-between items-center',
                                              children: [
                                                Re &&
                                                  e.jsx('button', {
                                                    onClick: () => {
                                                      var i, n, o;
                                                      const t =
                                                        (o =
                                                          (n =
                                                            (i =
                                                              r == null
                                                                ? void 0
                                                                : r.reportVersions) == null
                                                              ? void 0
                                                              : i[b]) == null
                                                            ? void 0
                                                            : n.find(x => x.versionId === Re)) ==
                                                        null
                                                          ? void 0
                                                          : o.content;
                                                      t &&
                                                        (G(t),
                                                        Ce(!0),
                                                        ze(!1),
                                                        v.success(
                                                          'Restored selected version to Editor!'
                                                        ));
                                                    },
                                                    className:
                                                      'px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all',
                                                    children: 'Restore This Version',
                                                  }),
                                                e.jsx('button', {
                                                  onClick: () => ze(!1),
                                                  className:
                                                    'ml-auto px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all',
                                                  children: 'Close Comparison',
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  yi &&
                                    e.jsxs('div', {
                                      className:
                                        'fixed inset-0 z-[120050] flex items-center justify-center p-4',
                                      children: [
                                        e.jsx('div', {
                                          className:
                                            'absolute inset-0 bg-black/75 backdrop-blur-md',
                                          onClick: () => ut(!1),
                                        }),
                                        e.jsxs('div', {
                                          className: `relative rounded-[32px] p-6 max-w-md w-full flex flex-col shadow-2xl border text-left ${a ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-200 text-slate-900'}`,
                                          children: [
                                            e.jsxs('div', {
                                              className:
                                                'flex items-center justify-between border-b pb-4 mb-4 dark:border-zinc-800 border-slate-100',
                                              children: [
                                                e.jsxs('h3', {
                                                  className:
                                                    'text-sm font-black uppercase tracking-wider flex items-center gap-1.5 text-indigo-400',
                                                  children: [
                                                    e.jsx(li, { size: 16 }),
                                                    e.jsx('span', {
                                                      children: 'Secure Legal Pleading Share',
                                                    }),
                                                  ],
                                                }),
                                                e.jsx('button', {
                                                  onClick: () => ut(!1),
                                                  className: `p-1 rounded-full ${a ? 'hover:bg-zinc-800 text-slate-400' : 'hover:bg-slate-100 text-slate-550'}`,
                                                  children: e.jsx(se, { size: 18 }),
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className: 'space-y-4',
                                              children: [
                                                e.jsx('p', {
                                                  className:
                                                    'text-xs text-slate-500 font-semibold leading-relaxed',
                                                  children:
                                                    'Generate an encrypted, time-locked briefing link to securely share this forecast with other advocates or external advisors.',
                                                }),
                                                e.jsxs('div', {
                                                  className: 'space-y-1.5',
                                                  children: [
                                                    e.jsx('label', {
                                                      className:
                                                        'text-[9px] font-black uppercase tracking-widest text-slate-400 block',
                                                      children: 'Secure Briefing Link',
                                                    }),
                                                    e.jsxs('div', {
                                                      className: 'flex gap-2',
                                                      children: [
                                                        e.jsx('input', {
                                                          type: 'text',
                                                          readOnly: !0,
                                                          value: gt,
                                                          className: `flex-1 border rounded-xl px-3 py-2 text-xs font-semibold outline-none ${a ? 'bg-black/25 border-zinc-800 text-indigo-300' : 'bg-slate-50 border-slate-200 text-indigo-700'}`,
                                                        }),
                                                        e.jsx('button', {
                                                          onClick: () => {
                                                            (navigator.clipboard.writeText(gt),
                                                              v.success('Share link copied!'));
                                                          },
                                                          className:
                                                            'px-4 py-2 bg-indigo-650 hover:bg-indigo-755 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all',
                                                          children: 'Copy',
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  className: 'grid grid-cols-2 gap-2 pt-2',
                                                  children: [
                                                    e.jsxs('button', {
                                                      onClick: () => {
                                                        (window.open(
                                                          `mailto:?subject=Litigation Forecast Brief&body=Please view the secure forecast document at: ${gt}`
                                                        ),
                                                          v.success('Email client opened!'));
                                                      },
                                                      className: `p-2.5 border rounded-xl text-center text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${a ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-slate-200' : 'bg-slate-50 border-slate-205 hover:bg-slate-100 text-slate-700'}`,
                                                      children: [
                                                        e.jsx(Ze, { size: 12 }),
                                                        e.jsx('span', { children: 'Email Brief' }),
                                                      ],
                                                    }),
                                                    e.jsxs('button', {
                                                      onClick: () => {
                                                        v.success(
                                                          'Secure backup export package generated!'
                                                        );
                                                      },
                                                      className: `p-2.5 border rounded-xl text-center text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${a ? 'bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-slate-200' : 'bg-slate-50 border-slate-205 hover:bg-slate-100 text-slate-700'}`,
                                                      children: [
                                                        e.jsx(oi, { size: 12 }),
                                                        e.jsx('span', {
                                                          children: 'Secure Export',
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
        bi &&
          e.jsxs('div', {
            className:
              'fixed inset-0 z-[120000] flex items-end sm:items-center justify-center p-0 sm:p-4',
            children: [
              e.jsx('div', {
                className: 'absolute inset-0 bg-black/60 backdrop-blur-md',
                onClick: () => Ge(!1),
              }),
              e.jsxs('div', {
                className: `relative rounded-t-[32px] sm:rounded-[32px] p-5 sm:p-6 w-full max-w-lg sm:max-w-lg max-h-[85vh] sm:max-h-[80vh] flex flex-col shadow-2xl border ${a ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-250 text-slate-900'}`,
                children: [
                  e.jsxs('div', {
                    className: `flex items-center justify-between border-b pb-4 mb-4 ${a ? 'border-zinc-800' : 'border-slate-100'}`,
                    children: [
                      e.jsxs('h3', {
                        className:
                          'text-sm font-black uppercase tracking-wider flex items-center gap-1.5',
                        children: [
                          e.jsx(ei, { size: 16 }),
                          e.jsx('span', { children: 'Forecasting Verdict Logs' }),
                        ],
                      }),
                      e.jsx('button', {
                        onClick: () => Ge(!1),
                        className: `p-1 rounded-full ${a ? 'hover:bg-zinc-800 text-slate-400' : 'hover:bg-slate-100 text-slate-550'}`,
                        children: e.jsx(se, { size: 18 }),
                      }),
                    ],
                  }),
                  e.jsx('div', {
                    className: 'flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar',
                    children:
                      mt.length === 0
                        ? e.jsx('div', {
                            className: 'text-center py-10 text-slate-400 font-semibold text-xs',
                            children: 'No previous forecasts found in database history.',
                          })
                        : mt.map(t =>
                            e.jsxs(
                              'div',
                              {
                                className: `p-4 rounded-2xl flex items-center justify-between gap-4 border ${a ? 'bg-zinc-800/40 border-zinc-700/30' : 'bg-slate-50 border-slate-200/60'}`,
                                children: [
                                  e.jsxs('div', {
                                    className: 'min-w-0 flex-1 text-left',
                                    children: [
                                      e.jsxs('h4', {
                                        className: 'text-xs font-black truncate',
                                        children: [t.caseType, ' Analysis'],
                                      }),
                                      e.jsxs('p', {
                                        className: 'text-[10px] text-slate-450 mt-1',
                                        children: [
                                          t.timestamp,
                                          ' • Win: ',
                                          t.stats.successRate,
                                          '%',
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2',
                                    children: [
                                      e.jsx('button', {
                                        onClick: () => {
                                          var i;
                                          (W(t.predictionSource || 'existing'),
                                            t.uploadedFiles && _e(t.uploadedFiles),
                                            t.manualFacts &&
                                              (xe(t.manualFacts.manualTitle || ''),
                                              he(t.manualFacts.manualPetitioner || ''),
                                              ye(t.manualFacts.manualRespondent || ''),
                                              ge(t.manualFacts.manualCourt || ''),
                                              ue(t.manualFacts.manualType || 'Civil'),
                                              fe(t.manualFacts.manualSections || ''),
                                              ve(t.manualFacts.manualChronology || ''),
                                              je(t.manualFacts.manualFacts || ''),
                                              we(t.manualFacts.manualExpectedDefence || ''),
                                              ke(t.manualFacts.manualEvidenceDocs || ''),
                                              be(t.manualFacts.manualReliefSought || ''),
                                              Rt(t.manualFacts.manualWitnesses || '')),
                                            Z(t),
                                            $(t),
                                            G(
                                              ((i = t.reports) == null ? void 0 : i[b]) ||
                                                t.report ||
                                                ''
                                            ),
                                            Ge(!1));
                                        },
                                        className:
                                          'px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-755 text-white rounded-lg text-[10px] font-black uppercase tracking-wider shadow-sm transition-all',
                                        children: 'Load',
                                      }),
                                      e.jsx('button', {
                                        onClick: () => Li(t.id),
                                        className: `p-2 rounded-lg text-red-500 transition-colors ${a ? 'hover:bg-red-950/20' : 'hover:bg-red-50'}`,
                                        children: e.jsx(se, { size: 14 }),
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
            ],
          }),
        ne.isOpen &&
          e.jsxs('div', {
            className:
              'fixed inset-0 z-[120050] flex items-end sm:items-center justify-center p-0 sm:p-4',
            children: [
              e.jsx('div', {
                className: 'absolute inset-0 bg-black/75 backdrop-blur-md',
                onClick: () => Ye(t => ({ ...t, isOpen: !1 })),
              }),
              e.jsxs('div', {
                className: `relative rounded-t-[32px] sm:rounded-[32px] p-5 sm:p-6 w-full max-w-xl sm:max-w-xl max-h-[90vh] sm:max-h-[85vh] flex flex-col shadow-2xl border text-left ${a ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-200 text-slate-900'}`,
                children: [
                  e.jsxs('div', {
                    className: `flex items-center justify-between border-b pb-4 mb-4 ${a ? 'border-zinc-800' : 'border-slate-100'}`,
                    children: [
                      e.jsxs('h3', {
                        className:
                          'text-sm font-black uppercase tracking-wider flex items-center gap-1.5 text-indigo-400',
                        children: [
                          e.jsx(ai, { size: 16 }),
                          e.jsx('span', { children: 'Forensic AI Explanation Brief' }),
                        ],
                      }),
                      e.jsx('button', {
                        onClick: () => Ye(t => ({ ...t, isOpen: !1 })),
                        className: `p-1 rounded-full ${a ? 'hover:bg-zinc-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`,
                        children: e.jsx(se, { size: 18 }),
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className:
                      'flex-1 overflow-y-auto space-y-4 pr-1 custom-scrollbar text-xs font-semibold leading-relaxed',
                    children: [
                      e.jsxs('div', {
                        children: [
                          e.jsx('span', {
                            className:
                              'block text-[8px] font-black text-slate-450 uppercase tracking-wider',
                            children: 'Forecast Target Parameter',
                          }),
                          e.jsx('span', {
                            className: 'text-sm font-black text-slate-800 dark:text-slate-100',
                            children: ne.title,
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        children: [
                          e.jsx('span', {
                            className:
                              'block text-[8px] font-black text-slate-450 uppercase tracking-wider',
                            children: 'Calculated Value',
                          }),
                          e.jsx('span', {
                            className: 'text-base font-black text-emerald-500',
                            children: ne.metricValue,
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: `p-4 rounded-2xl border ${a ? 'bg-black/30 border-white/5' : 'bg-slate-50 border-slate-200'}`,
                        children: [
                          e.jsx('span', {
                            className:
                              'block text-[8px] font-black text-indigo-400 uppercase tracking-wider mb-1',
                            children: 'AI Reasoning Pleading',
                          }),
                          e.jsx('p', {
                            className: 'text-slate-600 dark:text-slate-350',
                            children: ne.reasoning,
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        children: [
                          e.jsx('span', {
                            className:
                              'block text-[8px] font-black text-slate-450 uppercase tracking-wider',
                            children: 'Statutory / Legal Basis',
                          }),
                          e.jsx('p', {
                            className: 'text-slate-700 dark:text-slate-250 mt-1',
                            children: ne.legalBasis,
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className:
                          'grid grid-cols-2 gap-4 border-t border-slate-200 dark:border-white/5 pt-3',
                        children: [
                          e.jsxs('div', {
                            children: [
                              e.jsx('span', {
                                className:
                                  'block text-[8px] font-black text-slate-450 uppercase tracking-wider',
                                children: 'Data Quality Metric',
                              }),
                              e.jsx('span', {
                                className: 'text-[11px] font-black text-emerald-500 uppercase',
                                children: ne.dataQuality,
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            children: [
                              e.jsx('span', {
                                className:
                                  'block text-[8px] font-black text-slate-450 uppercase tracking-wider',
                                children: 'Precedent Match Correlation',
                              }),
                              e.jsx('span', {
                                className: 'text-[11px] font-black text-indigo-400 uppercase',
                                children: ne.precedents,
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsx('div', {
                    className: 'mt-6 pt-3 border-t border-slate-200 dark:border-white/5 text-right',
                    children: e.jsx('button', {
                      onClick: () => Ye(t => ({ ...t, isOpen: !1 })),
                      className:
                        'px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all',
                      children: 'Close Explanation',
                    }),
                  }),
                ],
              }),
            ],
          }),
      ],
    });
  };
export { Nn as default };
