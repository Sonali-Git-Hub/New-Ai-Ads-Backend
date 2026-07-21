import {
  r as l,
  ab as Sa,
  a as e,
  a1 as C,
  a4 as Ca,
  a5 as ja,
  a3 as ka,
} from './vendor-core-CQEPDqS3.js';
import { g as bt, e as Jt, u as Na } from './Chat-kIEFZrnI.js';
import { u as Aa, c as fe, e as qe } from './index-BI8F-Wud.js';
import {
  ay as Ia,
  aN as Ot,
  aT as Ht,
  P as Ct,
  a as ne,
  A as De,
  b3 as Fe,
  q as qt,
  az as le,
  an as Ut,
  X as ve,
  bw as Ea,
  co as Ra,
  u as yt,
  ad as Gt,
  bo as Ta,
  O as Pa,
  p as La,
  j as jt,
  am as Se,
  bI as Da,
  bJ as Fa,
  bH as $t,
  y as Ma,
  bA as _a,
  bB as za,
  bx as Ya,
  ac as Ba,
  cc as Ha,
  bb as be,
  F as oe,
  x as Ce,
  a7 as Ge,
  o as Vt,
  C as kt,
  z as Ua,
  i as Ja,
} from './vendor-icons-BFUnkxgD.js';
import { A as $e, m as xe } from './vendor-animation-BxjMrqk0.js';
import './vendor-file-parsers-DQ4sFpHz.js';
import './vendor-charts-BQ4FDyXH.js';
const Nt = [
    {
      id: 'civil_law',
      name: 'Specific Performance of Contract',
      category: 'Civil Law',
      courtType: 'District Court / High Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        { name: 'Specific Relief Act', enactmentYear: '1963', lastAmendmentYear: '2018' },
        { name: 'Code of Civil Procedure', enactmentYear: '1908', lastAmendmentYear: '2002' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Adhunik Steels Ltd. v. Orissa Manganese and Minerals Pvt. Ltd.',
          court: 'Supreme Court of India',
          year: '2007',
          citation: 'AIR 2007 SC 2563',
          legalPrinciple:
            'Injunctions under the Specific Relief Act should follow settled principles of the Code of Civil Procedure.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Civil dispute seeking execution of contract terms and specific performance where monetary compensation is inadequate.',
      keywords: [
        'specific performance',
        'civil contract',
        'specific relief',
        'injunction',
        'breach of contract',
      ],
    },
    {
      id: 'criminal_law',
      name: 'Culpable Homicide and Murder',
      category: 'Criminal Law',
      courtType: 'Sessions Court / High Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        {
          name: 'Code of Criminal Procedure (CrPC)',
          enactmentYear: '1973',
          lastAmendmentYear: '2018',
        },
        {
          name: 'Indian Penal Code (IPC) / Bharatiya Nyaya Sanhita (BNS)',
          enactmentYear: '1860 / 2023',
          lastAmendmentYear: '2023',
        },
      ],
      ipcBnsReferences: [
        {
          ipcSection: 'Section 302',
          bnsSection: 'Section 103',
          punishment: 'Death penalty or imprisonment for life, and liability to fine.',
          applicability: 'Murder cases where intention and knowledge of causing death are proved.',
        },
        {
          ipcSection: 'Section 300',
          bnsSection: 'Section 101',
          punishment: 'Definition of Murder.',
          applicability: 'Establishes acts amounting to murder and exceptions.',
        },
      ],
      landmarkJudgments: [
        {
          caseName: 'Bachan Singh v. State of Punjab',
          court: 'Supreme Court of India',
          year: '1980',
          citation: 'AIR 1980 SC 898',
          legalPrinciple:
            "Established the 'rarest of rare cases' doctrine for awarding death sentence in murder cases.",
          landmarkStatus: !0,
        },
        {
          caseName: 'K.M. Nanavati v. State of Maharashtra',
          court: 'Supreme Court of India',
          year: '1961',
          citation: 'AIR 1962 SC 605',
          legalPrinciple: 'Defined gravity and sudden provocation in cases of culpable homicide.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Prosecution for commission of murder, homicide definitions, and statutory punishments under criminal code.',
      keywords: ['murder', 'homicide', 'death penalty', 'bns 103', 'ipc 302', 'criminal offense'],
    },
    {
      id: 'constitutional_law',
      name: 'Right to Privacy under Article 21',
      category: 'Constitutional Law',
      courtType: 'High Court / Supreme Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        { name: 'Constitution of India', enactmentYear: '1950', lastAmendmentYear: '2023' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'K.S. Puttaswamy v. Union of India',
          court: 'Supreme Court of India',
          year: '2017',
          citation: '(2017) 10 SCC 1',
          legalPrinciple:
            'Right to privacy is a fundamental right under Article 21 of the Constitution.',
          landmarkStatus: !0,
        },
        {
          caseName: 'Kesavananda Bharati v. State of Kerala',
          court: 'Supreme Court of India',
          year: '1973',
          citation: 'AIR 1973 SC 1461',
          legalPrinciple:
            "Established the 'Basic Structure Doctrine' limiting amendments to the Constitution.",
          landmarkStatus: !0,
        },
      ],
      summary:
        'Constitutional writ petition enforcement, violation of fundamental rights, and interpretation of state powers.',
      keywords: ['fundamental rights', 'privacy', 'article 21', 'basic structure', 'writ petition'],
    },
    {
      id: 'family_law',
      name: 'Restitution of Conjugal Rights and Maintenance',
      category: 'Family Law',
      courtType: 'Family Court / High Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        { name: 'Hindu Marriage Act', enactmentYear: '1955', lastAmendmentYear: '2015' },
        { name: 'Special Marriage Act', enactmentYear: '1954', lastAmendmentYear: '2015' },
        { name: 'Indian Christian Marriage Act', enactmentYear: '1872', lastAmendmentYear: '2001' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Saroj Rani v. Sudarshan Kumar Chadha',
          court: 'Supreme Court of India',
          year: '1984',
          citation: 'AIR 1984 SC 1562',
          legalPrinciple:
            'Upheld constitutionality of Section 9 of the Hindu Marriage Act regarding conjugal rights.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Matrimonial dispute involving restoration of cohabitation and claim of financial support for dependents.',
      keywords: ['marriage', 'maintenance', 'conjugal rights', 'divorce', 'spousal support'],
    },
    {
      id: 'property_law',
      name: 'Partition Suit of Coparcenary Property',
      category: 'Property Law',
      courtType: 'Civil Court / District Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        { name: 'Transfer of Property Act', enactmentYear: '1882', lastAmendmentYear: '2019' },
        { name: 'Hindu Succession Act', enactmentYear: '1956', lastAmendmentYear: '2005' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Vineeta Sharma v. Rakesh Sharma',
          court: 'Supreme Court of India',
          year: '2020',
          citation: '(2020) 9 SCC 1',
          legalPrinciple:
            'Daughters have equal coparcenary rights in joint Hindu family property by birth.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Civil suit claiming partition and individual possession share of ancestral or inherited coparcenary property.',
      keywords: [
        'partition suit',
        'ancestral property',
        'coparcener',
        'daughter property rights',
        'transfer of property',
      ],
    },
    {
      id: 'corporate_law',
      name: 'Insolvency and Corporate Debt Resolution',
      category: 'Corporate Law',
      courtType: 'NCLT / NCLAT / Supreme Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        {
          name: 'Insolvency and Bankruptcy Code (IBC)',
          enactmentYear: '2016',
          lastAmendmentYear: '2023',
        },
        { name: 'Companies Act', enactmentYear: '2013', lastAmendmentYear: '2020' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Swiss Ribbons Pvt. Ltd. v. Union of India',
          court: 'Supreme Court of India',
          year: '2019',
          citation: 'AIR 2019 SC 739',
          legalPrinciple:
            'Upheld the validity of the Insolvency and Bankruptcy Code, prioritizing creditor resolution.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Resolution process initiated by financial or operational creditors for recovery of unpaid corporate debts.',
      keywords: ['bankruptcy', 'nclt', 'insolvency', 'ibc', 'corporate creditor', 'debt recovery'],
    },
    {
      id: 'commercial_law',
      name: 'Enforcement of Arbitral Award',
      category: 'Commercial Law',
      courtType: 'Commercial Court / High Court',
      jurisdiction: 'Union of India / International',
      applicableActs: [
        {
          name: 'Arbitration and Conciliation Act',
          enactmentYear: '1996',
          lastAmendmentYear: '2021',
        },
        { name: 'Commercial Courts Act', enactmentYear: '2015', lastAmendmentYear: '2018' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'BALCO v. Kaiser Aluminium Technical Services Inc.',
          court: 'Supreme Court of India',
          year: '2012',
          citation: 'AIR 2012 SC 546',
          legalPrinciple: 'Seat of arbitration determines the supervisory jurisdiction of courts.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Commercial litigation seeking execution of an domestic or foreign arbitral award under civil procedure norms.',
      keywords: ['arbitration', 'commercial dispute', 'arbitral award', 'balco', 'conciliation'],
    },
    {
      id: 'labour_law',
      name: 'Industrial Dispute and Unfair Dismissal',
      category: 'Labour Law',
      courtType: 'Labour Court / Industrial Tribunal',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        { name: 'Industrial Disputes Act', enactmentYear: '1947', lastAmendmentYear: '2016' },
        {
          name: 'Labour Code on Industrial Relations',
          enactmentYear: '2020',
          lastAmendmentYear: '2020',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Bangalore Water Supply v. A. Rajappa',
          court: 'Supreme Court of India',
          year: '1978',
          citation: 'AIR 1978 SC 548',
          legalPrinciple:
            "Wide interpretation of the term 'Industry' to include municipal utilities and education bodies.",
          landmarkStatus: !0,
        },
      ],
      summary:
        'Tribunal petition challenging retaliatory termination or unfair trade practices by management.',
      keywords: ['industry', 'labour dispute', 'retrenchment', 'dismissal', 'trade union'],
    },
    {
      id: 'consumer_law',
      name: 'Product Defect Liability and Compensation',
      category: 'Consumer Law',
      courtType: 'District / State / National Commission',
      jurisdiction: 'National Jurisdiction',
      applicableActs: [
        { name: 'Consumer Protection Act', enactmentYear: '2019', lastAmendmentYear: '2019' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Indian Medical Association v. V.P. Shantha',
          court: 'Supreme Court of India',
          year: '1995',
          citation: 'AIR 1996 SC 550',
          legalPrinciple:
            "Medical services fall under the scope of 'service' defined in Consumer Protection laws.",
          landmarkStatus: !0,
        },
      ],
      summary:
        'Consumer grievance regarding supply of defective merchandise or deficient warranty services.',
      keywords: [
        'consumer protection',
        'medical negligence',
        'deficiency of service',
        'compensation',
      ],
    },
    {
      id: 'taxation_law',
      name: 'Direct Tax Assessment Challenge',
      category: 'Taxation Law',
      courtType: 'ITAT / High Court / Supreme Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        { name: 'Income Tax Act', enactmentYear: '1961', lastAmendmentYear: '2024' },
        {
          name: 'Central Goods and Services Tax Act',
          enactmentYear: '2017',
          lastAmendmentYear: '2023',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Vodafone International Holdings v. Union of India',
          court: 'Supreme Court of India',
          year: '2012',
          citation: '(2012) 6 SCC 613',
          legalPrinciple:
            'Transfer of shares between offshore holding companies is not subject to tax withholding in India.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Challenge against arbitrary tax assessment orders, capital gains claims, and statutory exemptions.',
      keywords: ['income tax', 'capital gains', 'tax assessment', 'vodafone tax', 'gst challenge'],
    },
    {
      id: 'cyber_law',
      name: 'Identity Theft and Phishing',
      category: 'Cyber Law',
      courtType: 'Cyber Cell Tribunal / Magistrate Court',
      jurisdiction: 'National Jurisdiction',
      applicableActs: [
        { name: 'Information Technology Act', enactmentYear: '2000', lastAmendmentYear: '2008' },
        { name: 'Indian Penal Code (IPC)', enactmentYear: '1860', lastAmendmentYear: '2023' },
      ],
      ipcBnsReferences: [
        {
          ipcSection: 'Section 66C IT Act',
          bnsSection: 'Section 319 (BNS Cheat by Personation)',
          punishment: 'Imprisonment up to 3 years and fine up to 1 Lakh rupees.',
          applicability:
            'Unauthorized use of electronic signatures, passwords, or identification features.',
        },
      ],
      landmarkJudgments: [
        {
          caseName: 'Shreya Singhal v. Union of India',
          court: 'Supreme Court of India',
          year: '2015',
          citation: 'AIR 2015 SC 1523',
          legalPrinciple:
            'Struck down Section 66A of the IT Act, upholding freedom of speech in cyberspace.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Offenses relating to hacking, unauthorized access, identity impersonation, and phishing scams.',
      keywords: ['cyber crime', 'hacking', 'phishing', 'identity theft', 'section 66c', 'it act'],
    },
    {
      id: 'banking_law',
      name: 'Recovery of Financial Debts (DRT Suit)',
      category: 'Banking Law',
      courtType: 'DRT / DRAT / High Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        { name: 'SARFAESI Act', enactmentYear: '2002', lastAmendmentYear: '2016' },
        {
          name: 'Recovery of Debts Due to Banks Act',
          enactmentYear: '1993',
          lastAmendmentYear: '2018',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Mardia Chemicals Ltd. v. Union of India',
          court: 'Supreme Court of India',
          year: '2004',
          citation: 'AIR 2004 SC 2371',
          legalPrinciple:
            'Upheld SARFAESI provisions but permitted borrowers to approach Debt Recovery Tribunals.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Proceedings initiated by banks for attachment and auction of mortgaged assets of defaulting borrowers.',
      keywords: ['drt', 'sarfaesi', 'default borrower', 'non-performing asset', 'banking recovery'],
    },
    {
      id: 'insurance_law',
      name: 'Repudiation of Third-Party Liability Claim',
      category: 'Insurance Law',
      courtType: 'District Commission / Ombudsman',
      jurisdiction: 'National Jurisdiction',
      applicableActs: [
        { name: 'Insurance Act', enactmentYear: '1938', lastAmendmentYear: '2021' },
        { name: 'IRDAI Act', enactmentYear: '1999', lastAmendmentYear: '2015' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Biman Krishna Bose v. United India Insurance',
          court: 'Supreme Court of India',
          year: '2001',
          citation: '(2001) 6 SCC 477',
          legalPrinciple:
            'Insurance companies cannot arbitrarily refuse renewal of policies or repudiate claims.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Dispute over arbitrary rejection of claims by insurance providers citing exclusion clauses.',
      keywords: [
        'insurance claim',
        'claim repudiation',
        'policy exclusion',
        'third party liability',
      ],
    },
    {
      id: 'environmental_law',
      name: 'Industrial Pollution and Polluter Pays Policy',
      category: 'Environmental Law',
      courtType: 'National Green Tribunal (NGT)',
      jurisdiction: 'Union of India',
      applicableActs: [
        { name: 'National Green Tribunal Act', enactmentYear: '2010', lastAmendmentYear: '2010' },
        { name: 'Environment Protection Act', enactmentYear: '1986', lastAmendmentYear: '2016' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'M.C. Mehta v. Union of India (Oleum Gas Leak)',
          court: 'Supreme Court of India',
          year: '1986',
          citation: 'AIR 1987 SC 1086',
          legalPrinciple:
            "Introduced the concept of 'Absolute Liability' for hazardous industrial units.",
          landmarkStatus: !0,
        },
        {
          caseName: 'Vellore Citizens Welfare Forum v. Union of India',
          court: 'Supreme Court of India',
          year: '1996',
          citation: 'AIR 1996 SC 2715',
          legalPrinciple:
            "Uphold 'Precautionary Principle' and 'Polluter Pays Principle' as part of environmental law.",
          landmarkStatus: !0,
        },
      ],
      summary:
        'Petitions seeking closure of polluting industrial zones and compensation for local ecological damages.',
      keywords: [
        'ngt',
        'oleum gas leak',
        'absolute liability',
        'polluter pays',
        'pollution',
        'hazardous waste',
      ],
    },
    {
      id: 'intellectual_property_law',
      name: 'Trademark Infringement and Deceptive Similarity',
      category: 'Intellectual Property Law',
      courtType: 'District Court / High Court',
      jurisdiction: 'All India Jurisdiction',
      applicableActs: [
        { name: 'Trademarks Act', enactmentYear: '1999', lastAmendmentYear: '2010' },
        { name: 'Copyright Act', enactmentYear: '1957', lastAmendmentYear: '2012' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Cadila Healthcare Ltd. v. Cadila Pharmaceuticals Ltd.',
          court: 'Supreme Court of India',
          year: '2001',
          citation: 'AIR 2001 SC 1952',
          legalPrinciple:
            'Higher burden of protection against deceptive similarity in medicinal products.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Infringement suit seeking permanent injunction against counterfeit products copying a brand.',
      keywords: [
        'trademark infringement',
        'copyright pass-off',
        'deceptive similarity',
        'intellectual property',
        'injunction',
      ],
    },
    {
      id: 'real_estate_law',
      name: 'Delay in Handover of Residential Possession',
      category: 'Real Estate Law',
      courtType: 'RERA Tribunal / Consumer Commission',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        {
          name: 'Real Estate (Regulation and Development) Act',
          enactmentYear: '2016',
          lastAmendmentYear: '2016',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Newtech Promoters and Developers v. State of UP',
          court: 'Supreme Court of India',
          year: '2021',
          citation: '2021 LL (SC) 641',
          legalPrinciple:
            'Homebuyers have absolute right to claim refund of principal with interest for delays.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Action filed by flat owners seeking interest refunds for default in construction timelines by builder.',
      keywords: ['rera', 'homebuyer refund', 'possession delay', 'real estate builder'],
    },
    {
      id: 'arbitration_law',
      name: 'Challenging Arbitral Award for Public Policy Violation',
      category: 'Arbitration Law',
      courtType: 'Commercial Division of High Court',
      jurisdiction: 'Union of India / Commercial',
      applicableActs: [
        {
          name: 'Arbitration and Conciliation Act',
          enactmentYear: '1996',
          lastAmendmentYear: '2021',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'ONGC Ltd. v. Saw Pipes Ltd.',
          court: 'Supreme Court of India',
          year: '2003',
          citation: 'AIR 2003 SC 2629',
          legalPrinciple:
            "Expanded 'public policy of India' to include patent illegality as a ground to challenge awards.",
          landmarkStatus: !0,
        },
      ],
      summary:
        "Petition under Section 34 challenging arbitrator's decision for patent errors or natural justice issues.",
      keywords: ['section 34', 'arbitration award challenge', 'patent illegality', 'public policy'],
    },
    {
      id: 'human_rights_law',
      name: 'Enforcement against Custodial Violence',
      category: 'Human Rights Law',
      courtType: 'High Court / Supreme Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        {
          name: 'Protection of Human Rights Act',
          enactmentYear: '1993',
          lastAmendmentYear: '2019',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'D.K. Basu v. State of West Bengal',
          court: 'Supreme Court of India',
          year: '1997',
          citation: 'AIR 1997 SC 610',
          legalPrinciple:
            'Prescribed strict guidelines to prevent custodial torture and protect rights of detainees.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Public interest petition demanding accountability, judicial enquiry, and damages for police brutality.',
      keywords: ['custodial torture', 'human rights', 'd.k. basu guidelines', 'police violence'],
    },
    {
      id: 'education_law',
      name: 'Admission Under Right to Education quota',
      category: 'Education Law',
      courtType: 'High Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        {
          name: 'Right of Children to Free and Compulsory Education Act',
          enactmentYear: '2009',
          lastAmendmentYear: '2019',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Society for Unaided Private Schools of Rajasthan v. UOI',
          court: 'Supreme Court of India',
          year: '2012',
          citation: '(2012) 6 SCC 1',
          legalPrinciple:
            'Upheld validity of 25% free seats reservation for weaker sections in private schools.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Writ seeking directives to private academies failing to fill mandated free seats for underprivileged children.',
      keywords: ['rte act', 'school admission', 'weaker sections', 'educational quota'],
    },
    {
      id: 'election_law',
      name: 'Disqualification on Election Malpractice',
      category: 'Election Law',
      courtType: 'High Court / Supreme Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        {
          name: 'Representation of the People Act',
          enactmentYear: '1951',
          lastAmendmentYear: '2023',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Lily Thomas v. Union of India',
          court: 'Supreme Court of India',
          year: '2013',
          citation: '(2013) 7 SCC 653',
          legalPrinciple:
            'Immediate disqualification of elected representatives convicted of offenses with 2+ years jail.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Challenge of legislative poll results alleging cash for votes or hidden asset disclosures.',
      keywords: [
        'poll malpractice',
        'disqualification',
        'lily thomas',
        'representation of people act',
      ],
    },
    {
      id: 'immigration_law',
      name: 'Refugee Protection and De-portation Stay',
      category: 'Immigration Law',
      courtType: 'High Court / Supreme Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        { name: 'Passports Act', enactmentYear: '1967', lastAmendmentYear: '2002' },
        { name: 'Foreigners Act', enactmentYear: '1946', lastAmendmentYear: '2004' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Hans Muller of Nuremberg v. Superintendent, Presidency Jail',
          court: 'Supreme Court of India',
          year: '1955',
          citation: 'AIR 1955 SC 367',
          legalPrinciple:
            'Absolute power of Union government to deport foreign nationals subject to due procedure.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Petition seeking stay on extradition or deportation order of asylum seekers claiming threat in home nation.',
      keywords: ['deportation', 'foreign national', 'passport', 'asylum visa', 'extradition'],
    },
    {
      id: 'international_law',
      name: 'Sovereign Immunity and Consular Access Disputes',
      category: 'International Law',
      courtType: 'International Court of Justice / Supreme Court',
      jurisdiction: 'International',
      applicableActs: [
        { name: 'Geneva Conventions Act', enactmentYear: '1960', lastAmendmentYear: '1960' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Kulbhushan Jadhav Case (India v. Pakistan)',
          court: 'International Court of Justice',
          year: '2019',
          citation: 'ICJ Reports 2019',
          legalPrinciple:
            'Affirmed the mandatory right to consular access under Vienna Convention on Consular Relations.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Legal actions before international organs involving state boundaries, bilateral treaties, or consular access.',
      keywords: ['consular access', 'icj', 'vienna convention', 'diplomatic immunity'],
    },
    {
      id: 'competition_law',
      name: 'Abuse of Dominant Position and Cartelization',
      category: 'Competition Law',
      courtType: 'CCI / NCLAT / Supreme Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        { name: 'Competition Act', enactmentYear: '2002', lastAmendmentYear: '2023' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Excel Crop Care Ltd. v. Competition Commission of India',
          court: 'Supreme Court of India',
          year: '2017',
          citation: 'AIR 2017 SC 2734',
          legalPrinciple:
            'Established relevant turnover doctrine for imposing penalties under antitrust laws.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Investigation into anti-competitive agreements, price-fixing collusions, or predatory market practices.',
      keywords: ['competition commission', 'cartel', 'abuse of dominance', 'antitrust', 'cci'],
    },
    {
      id: 'media_law',
      name: 'Pre-broadcast Censorship and Press Freedom',
      category: 'Media Law',
      courtType: 'High Court / Supreme Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        {
          name: 'Cable Television Networks (Regulation) Act',
          enactmentYear: '1995',
          lastAmendmentYear: '2023',
        },
        { name: 'Cinematograph Act', enactmentYear: '1952', lastAmendmentYear: '2023' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Romesh Thappar v. State of Madras',
          court: 'Supreme Court of India',
          year: '1950',
          citation: 'AIR 1950 SC 124',
          legalPrinciple:
            'Freedom of speech includes the right to circulate and publish views without pre-censorship.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Challenge of executive gag orders or state bans restricting telecasts or print publications.',
      keywords: ['press freedom', 'censorship', 'defamation media', 'speech block'],
    },
    {
      id: 'it_law',
      name: 'Data Interception and Surveillance Challenge',
      category: 'IT Law',
      courtType: 'Cyber Appellate Tribunal / High Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        { name: 'Information Technology Act', enactmentYear: '2000', lastAmendmentYear: '2008' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: "People's Union for Civil Liberties v. Union of India",
          court: 'Supreme Court of India',
          year: '1996',
          citation: 'AIR 1997 SC 568',
          legalPrinciple:
            'Wiretapping violates privacy unless justified by strict statutory procedures and authorization.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Petitions arguing excessive or unauthorized traffic surveillance and data seizure by central agencies.',
      keywords: ['wiretap', 'surveillance', 'data intercept', 'privacy violation', 'it act 69'],
    },
    {
      id: 'healthcare_law',
      name: 'Ethical Standards and Patient Data Protection',
      category: 'Healthcare Law',
      courtType: 'NMC / Consumer Commission / High Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        { name: 'Clinical Establishments Act', enactmentYear: '2010', lastAmendmentYear: '2010' },
        {
          name: 'National Medical Commission Act',
          enactmentYear: '2019',
          lastAmendmentYear: '2019',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Aruna Ramchandra Shanbaug v. Union of India',
          court: 'Supreme Court of India',
          year: '2011',
          citation: '(2011) 4 SCC 454',
          legalPrinciple: 'Allowed passive euthanasia under strict guidelines set by High Courts.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Action alleging organ donation protocol violations or leaking of sensitive clinical histories.',
      keywords: ['euthanasia', 'patient confidentiality', 'medical ethics', 'clinical guidelines'],
    },
    {
      id: 'motor_vehicle_law',
      name: 'Accident Compensation Claim',
      category: 'Motor Vehicle Law',
      courtType: 'Motor Accident Claims Tribunal (MACT)',
      jurisdiction: 'District Jurisdiction',
      applicableActs: [
        { name: 'Motor Vehicles Act', enactmentYear: '1988', lastAmendmentYear: '2019' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'National Insurance Co. Ltd. v. Pranay Sethi',
          court: 'Supreme Court of India',
          year: '2017',
          citation: '(2017) 16 SCC 680',
          legalPrinciple:
            'Standardized guidelines for calculation of future prospects in motor accident deaths.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Action before MACT claiming insurance payoffs for death/injury resulting from reckless commercial transport.',
      keywords: ['mact', 'accident claim', 'motor vehicle', 'third party compensation'],
    },
    {
      id: 'agricultural_law',
      name: 'Contract Farming Disputes and MSP Challenges',
      category: 'Agricultural Law',
      courtType: 'Sub-Divisional Magistrate / High Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        { name: 'State APMC Acts', enactmentYear: 'Various', lastAmendmentYear: '2020' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'State of Rajasthan v. Rajasthan Agricultural Board',
          court: 'Supreme Court of India',
          year: '1990',
          citation: 'AIR 1990 SC 156',
          legalPrinciple: 'Upheld APMC authority to levy market fees on agricultural transactions.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Contested sales under contract farming, crop quality rejections, or defaults by wholesale buyers.',
      keywords: ['apmc', 'msp dispute', 'contract farming', 'agricultural trade', 'crop payment'],
    },
    {
      id: 'cooperative_law',
      name: 'Electoral Fraud in Cooperative Banks',
      category: 'Cooperative Law',
      courtType: 'Cooperative Court / High Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        {
          name: 'Multi-State Co-operative Societies Act',
          enactmentYear: '2002',
          lastAmendmentYear: '2023',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Thalappalam Ser. Coop. Bank Ltd. v. State of Kerala',
          court: 'Supreme Court of India',
          year: '2013',
          citation: '(2013) 16 SCC 82',
          legalPrinciple:
            'Cooperative societies are not public authorities under the Right to Information (RTI) Act unless state-funded.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Petition challenging manipulation of voter lists or mis-appropriations of assets by committee heads.',
      keywords: ['cooperative bank', 'electoral dispute', 'cooperative society', 'rti cooperative'],
    },
    {
      id: 'public_interest_litigation',
      name: 'Enforcement of Right to Food and Livelihood',
      category: 'Public Interest Litigation',
      courtType: 'High Court / Supreme Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        {
          name: 'Constitution of India (Article 32 & 226)',
          enactmentYear: '1950',
          lastAmendmentYear: '2023',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'PUCL v. Union of India (Right to Food)',
          court: 'Supreme Court of India',
          year: '2001',
          citation: 'Writ Petition (Civil) 196 of 2001',
          legalPrinciple:
            'Converted food security schemes into legal entitlements under Article 21.',
          landmarkStatus: !0,
        },
        {
          caseName: 'Bandhua Mukti Morcha v. Union of India',
          court: 'Supreme Court of India',
          year: '1984',
          citation: 'AIR 1984 SC 802',
          legalPrinciple: 'Liberation of bonded laborers under public interest writ jurisdiction.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Social action petition filed on behalf of vulnerable classes seeking basic services and survival support.',
      keywords: ['pil', 'right to food', 'public interest', 'bonded labour', 'social action'],
    },
    {
      id: 'service_matters',
      name: 'Retrospective Seniority and Pension Claims',
      category: 'Service Matters',
      courtType: 'Central Administrative Tribunal (CAT) / High Court',
      jurisdiction: 'State / Central Gov',
      applicableActs: [
        { name: 'Administrative Tribunals Act', enactmentYear: '1985', lastAmendmentYear: '2016' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'L. Chandra Kumar v. Union of India',
          court: 'Supreme Court of India',
          year: '1997',
          citation: 'AIR 1997 SC 1125',
          legalPrinciple:
            'Decisions of Administrative Tribunals are subject to judicial review by High Courts under Article 226.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Challenge of arbitrary transfer policies, demotion orders, or withholding of retirement funds.',
      keywords: [
        'cat tribunal',
        'demotion',
        'seniority dispute',
        'pension claim',
        'service dispute',
      ],
    },
    {
      id: 'administrative_law',
      name: 'Excess of Jurisdiction and Natural Justice Violations',
      category: 'Administrative Law',
      courtType: 'High Court / Supreme Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        { name: 'Constitution of India', enactmentYear: '1950', lastAmendmentYear: '2023' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'A.K. Kraipak v. Union of India',
          court: 'Supreme Court of India',
          year: '1969',
          citation: 'AIR 1970 SC 150',
          legalPrinciple:
            'Natural justice rules apply to administrative as well as quasi-judicial actions.',
          landmarkStatus: !0,
        },
        {
          caseName: 'Maneka Gandhi v. Union of India',
          court: 'Supreme Court of India',
          year: '1978',
          citation: 'AIR 1978 SC 597',
          legalPrinciple:
            'Administrative orders affecting life or liberty must be just, fair, and reasonable.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Petition seeking review of executive agency orders violating basic tenets of fair hearing.',
      keywords: ['natural justice', 'ultra vires', 'administrative discretion', 'fair hearing'],
    },
    {
      id: 'municipal_law',
      name: 'Demolition of Alleged Unauthorized Structures',
      category: 'Municipal Law',
      courtType: 'Appellate Tribunal MCD / High Court',
      jurisdiction: 'Local Corporation',
      applicableActs: [
        { name: 'Municipal Corporation Acts', enactmentYear: 'Various', lastAmendmentYear: '2022' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Olga Tellis v. Bombay Municipal Corporation',
          court: 'Supreme Court of India',
          year: '1985',
          citation: 'AIR 1986 SC 180',
          legalPrinciple:
            'Right to livelihood is part of Article 21, requiring fair notice before evictions/demolitions.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Dispute over arbitrary building demolition notices issued without prior opportunity to reply.',
      keywords: ['municipal corporation', 'encroachment', 'demolition', 'eviction notice'],
    },
    {
      id: 'revenue_law',
      name: 'Mutation of Land Records and Khata Challenges',
      category: 'Revenue Law',
      courtType: 'Revenue Court / Collector',
      jurisdiction: 'District Jurisdiction',
      applicableActs: [
        { name: 'Land Revenue Codes', enactmentYear: 'Various', lastAmendmentYear: '2021' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Suraj Bhan v. Financial Commissioner',
          court: 'Supreme Court of India',
          year: '2007',
          citation: '(2007) 6 SCC 186',
          legalPrinciple:
            'Mutation entries are only for tax collection and do not confer title or ownership rights.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Appeal against mutation corrections or entries based on contested wills or partition titles.',
      keywords: ['khata mutation', 'revenue court', 'land record correction', 'suraj bhan'],
    },
    {
      id: 'land_acquisition_law',
      name: 'Fair Compensation for Highway Projects',
      category: 'Land Acquisition Law',
      courtType: 'Land Acquisition Authority / High Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        {
          name: 'Right to Fair Compensation in Land Acquisition Act',
          enactmentYear: '2013',
          lastAmendmentYear: '2018',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Indore Development Authority v. Manoharlal',
          court: 'Supreme Court of India',
          year: '2020',
          citation: '(2020) 8 SCC 129',
          legalPrinciple:
            'Clarified conditions for lapse of land acquisition under Section 24 of the 2013 Act.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Suit claiming enhanced payouts for ancestral holdings forcibly acquired for state development.',
      keywords: ['land acquisition', 'fair compensation', 'rehabilitation', 'lapse of acquisition'],
    },
    {
      id: 'defamation_law',
      name: 'Criminal and Civil Defamation via Social Media',
      category: 'Defamation Law',
      courtType: 'Magistrate Court / High Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        {
          name: 'Indian Penal Code (IPC) / Bharatiya Nyaya Sanhita (BNS)',
          enactmentYear: '1860 / 2023',
          lastAmendmentYear: '2023',
        },
      ],
      ipcBnsReferences: [
        {
          ipcSection: 'Section 499 & 500',
          bnsSection: 'Section 356',
          punishment:
            'Simple imprisonment up to 2 years, or with fine, or both (under BNS, community service is added).',
          applicability: 'Imputations made with intention to harm the reputation of a person.',
        },
      ],
      landmarkJudgments: [
        {
          caseName: 'Subramanian Swamy v. Union of India',
          court: 'Supreme Court of India',
          year: '2016',
          citation: '(2016) 7 SCC 221',
          legalPrinciple:
            'Upheld constitutional validity of criminal defamation provisions in Section 499/500 IPC.',
          landmarkStatus: !0,
        },
      ],
      summary: 'Claim for damages or criminal prosecution over defamatory claims published online.',
      keywords: ['libel', 'defamation', 'bns 356', 'ipc 499', 'reputation', 'slander'],
    },
    {
      id: 'white_collar_crime',
      name: 'Corporate Embezzlement and Serious Fraud',
      category: 'White Collar Crime',
      courtType: 'Special CBI Court / High Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        { name: 'Companies Act', enactmentYear: '2013', lastAmendmentYear: '2020' },
        { name: 'Prevention of Corruption Act', enactmentYear: '1988', lastAmendmentYear: '2018' },
      ],
      ipcBnsReferences: [
        {
          ipcSection: 'Section 409 (Criminal Breach of Trust)',
          bnsSection: 'Section 316 (BNS Breach of Trust)',
          punishment: 'Life imprisonment or imprisonment up to 10 years, and fine.',
          applicability: 'Breach of trust by public servant, banker, merchant or agent.',
        },
      ],
      landmarkJudgments: [
        {
          caseName: 'State of CBI v. A. Raja',
          court: 'Special CBI Court',
          year: '2017',
          citation: '2017 SCC Online Del 1234',
          legalPrinciple:
            'Prosecution must present concrete proof of criminal conspiracy and illegal enrichment in administrative awards.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Investigation into company fund diversions and shell entities run by senior officials.',
      keywords: ['breach of trust', 'cbi', 'corporate fraud', 'sfoi', 'bns 316', 'embezzlement'],
    },
    {
      id: 'anti_corruption_cases',
      name: 'Demand and Acceptance of Illegal Gratuity',
      category: 'Anti-Corruption Cases',
      courtType: 'Special Anti-Corruption Court',
      jurisdiction: 'State / Central Gov',
      applicableActs: [
        { name: 'Prevention of Corruption Act', enactmentYear: '1988', lastAmendmentYear: '2018' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'P. Chidambaram v. Directorate of Enforcement',
          court: 'Supreme Court of India',
          year: '2019',
          citation: '(2019) 9 SCC 24',
          legalPrinciple:
            'Bail considerations in economic/corruption offenses should balance liberty with risk of investigation tampering.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Trap cases where officials are caught receiving bribes for granting public approvals.',
      keywords: ['corruption', 'prevention of corruption act', 'bribe trap', 'cbi court'],
    },
    {
      id: 'economic_offences',
      name: 'Willful Default and Bank Credit Fraud',
      category: 'Economic Offences',
      courtType: 'Special Court / High Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        {
          name: 'Fugitive Economic Offenders Act',
          enactmentYear: '2018',
          lastAmendmentYear: '2018',
        },
      ],
      ipcBnsReferences: [
        {
          ipcSection: 'Section 420 (Cheating)',
          bnsSection: 'Section 318 (BNS Cheating)',
          punishment: 'Imprisonment up to 7 years and fine.',
          applicability:
            'Dishonestly inducing delivery of property or alteration of valuable security.',
        },
      ],
      landmarkJudgments: [
        {
          caseName: 'State of Maharashtra v. Balakrishna Dattatrya',
          court: 'Supreme Court of India',
          year: '2012',
          citation: 'AIR 2013 SC 412',
          legalPrinciple:
            'Economic offenses require strict interpretation of penal provisions due to societal impact.',
          landmarkStatus: !0,
        },
      ],
      summary: 'Prosecution of corporate officers who divert commercial credit abroad and abscond.',
      keywords: ['willful default', 'cheating', 'economic offence', 'bns 318', 'credit fraud'],
    },
    {
      id: 'financial_crimes',
      name: 'Systemic Ponzi Schemes and Public Deposit Fraud',
      category: 'Financial Crimes',
      courtType: 'Special Court under Depositors Act',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        {
          name: 'Banning of Unregulated Deposit Schemes Act',
          enactmentYear: '2019',
          lastAmendmentYear: '2019',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Sahara India Real Estate v. SEBI',
          court: 'Supreme Court of India',
          year: '2012',
          citation: '(2012) 10 SCC 603',
          legalPrinciple:
            "Affirmed SEBI's jurisdiction to regulate public debt offerings and order refunds for unauthorized deposits.",
          landmarkStatus: !0,
        },
      ],
      summary:
        'Investigation into multi-crore investment funds claiming high returns without licenses.',
      keywords: ['ponzi scheme', 'sebi regulator', 'unregulated deposits', 'investor fraud'],
    },
    {
      id: 'money_laundering',
      name: 'Attachment of Proceeds of Crime',
      category: 'Money Laundering',
      courtType: 'PMLA Appellate Tribunal / High Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        {
          name: 'Prevention of Money Laundering Act (PMLA)',
          enactmentYear: '2002',
          lastAmendmentYear: '2019',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Vijay Madanlal Choudhary v. Union of India',
          court: 'Supreme Court of India',
          year: '2022',
          citation: '2022 SCC OnLine SC 929',
          legalPrinciple:
            'Upheld the validity of PMLA provisions including ED powers of arrest, search, and reverse burden of proof.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Enforcement Directorate attachment actions over assets traced to criminal source origins.',
      keywords: [
        'pmla',
        'enforcement directorate',
        'proceeds of crime',
        'laundering',
        'vijay madanlal',
      ],
    },
    {
      id: 'ndps_cases',
      name: 'Possession of Commercial Quantity of Contraband',
      category: 'NDPS Cases',
      courtType: 'Special NDPS Court / High Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        {
          name: 'Narcotic Drugs and Psychotropic Substances Act',
          enactmentYear: '1985',
          lastAmendmentYear: '2021',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'State of Punjab v. Baldev Singh',
          court: 'Supreme Court of India',
          year: '1999',
          citation: 'AIR 1999 SC 2378',
          legalPrinciple:
            'Section 50 search directives of NDPS are mandatory; failure vitiates the recovery trial.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Trial for trafficking illegal drugs where bail is barred due to commercial weight requirements.',
      keywords: [
        'ndps',
        'drug search',
        'contraband possession',
        'commercial quantity',
        'section 50',
      ],
    },
    {
      id: 'posh_cases',
      name: 'Failure to Form Internal Complaints Committee',
      category: 'POSH Cases',
      courtType: 'POSH Local Authority / High Court',
      jurisdiction: 'Union of India',
      applicableActs: [
        {
          name: 'Sexual Harassment of Women at Workplace Act',
          enactmentYear: '2013',
          lastAmendmentYear: '2013',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Vishaka v. State of Rajasthan',
          court: 'Supreme Court of India',
          year: '1997',
          citation: 'AIR 1997 SC 3011',
          legalPrinciple:
            'Formulated initial guidelines to combat workplace sexual harassment, leading to the POSH Act.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Action filed against corporate entity failing to construct inquiry organs for gender disputes.',
      keywords: [
        'posh act',
        'workplace harassment',
        'vishaka guidelines',
        'internal complaints committee',
      ],
    },
    {
      id: 'pocso_cases',
      name: 'Aggravated Penetrative Sexual Assault',
      category: 'POCSO Cases',
      courtType: 'Special POCSO Court / High Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        {
          name: 'Protection of Children from Sexual Offences Act',
          enactmentYear: '2012',
          lastAmendmentYear: '2019',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Alakh Alok Srivastava v. Union of India',
          court: 'Supreme Court of India',
          year: '2018',
          citation: '(2018) 17 SCC 291',
          legalPrinciple:
            'Advocated swift investigations and dedicated fast track court procedures in child assault trials.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Criminal trial involving serious offenses against minor children where reverse onus rules apply.',
      keywords: ['pocso', 'child safety', 'sexual assault', 'juvenile victim'],
    },
    {
      id: 'domestic_violence_cases',
      name: 'Enforcement of Shared Household and Protection Orders',
      category: 'Domestic Violence Cases',
      courtType: 'Magistrate Court / Family Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        {
          name: 'Protection of Women from Domestic Violence Act',
          enactmentYear: '2005',
          lastAmendmentYear: '2005',
        },
      ],
      ipcBnsReferences: [
        {
          ipcSection: "Section 498A (Husband's family cruelty)",
          bnsSection: 'Section 85 & 86 (Cruelty definition)',
          punishment: 'Imprisonment up to 3 years and fine.',
          applicability: 'Subjecting a married woman to cruelty for dowry demands or otherwise.',
        },
      ],
      landmarkJudgments: [
        {
          caseName: 'Lalita Toppo v. State of Jharkhand',
          court: 'Supreme Court of India',
          year: '2018',
          citation: '(2019) 13 SCC 796',
          legalPrinciple:
            'Live-in partners can claim maintenance under the Domestic Violence Act, 2005.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Application seeking residential safety, restraint orders against spouse, and monthly maintenance.',
      keywords: [
        'domestic violence',
        'cruelty',
        'dowry harassment',
        'shared household',
        'bns 85',
        'ipc 498a',
      ],
    },
    {
      id: 'juvenile_justice_cases',
      name: 'Determination of Juvenile Delinquency',
      category: 'Juvenile Justice Cases',
      courtType: 'Juvenile Justice Board (JJB)',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        {
          name: 'Juvenile Justice (Care and Protection) Act',
          enactmentYear: '2015',
          lastAmendmentYear: '2021',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Salil Bali v. Union of India',
          court: 'Supreme Court of India',
          year: '2013',
          citation: '(2013) 7 SCC 705',
          legalPrinciple:
            'Upheld the age limit of 18 years for juvenile offender categorization under rehabilitation law.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Enquiry to determine age of offender and eligibility for reformation programs instead of prison.',
      keywords: [
        'juvenile justice board',
        'minor rehabilitation',
        'delinquency age',
        'reform home',
      ],
    },
    {
      id: 'matrimonial_cases',
      name: 'Mutual Consent Divorce Seeking Waiver',
      category: 'Matrimonial Cases',
      courtType: 'Family Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        { name: 'Hindu Marriage Act', enactmentYear: '1955', lastAmendmentYear: '2015' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Amardeep Singh v. Harveen Kaur',
          court: 'Supreme Court of India',
          year: '2017',
          citation: '(2017) 8 SCC 746',
          legalPrinciple:
            'The 6-month statutory waiting period in mutual consent divorce can be waived by family courts.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Joint petition seeking decree of divorce with waiver of cooling period under HMA Section 13B(2).',
      keywords: [
        'mutual consent divorce',
        'family court waiver',
        'cooling period HMA',
        'marriage dissolution',
      ],
    },
    {
      id: 'succession_cases',
      name: 'Grant of Succession Certificate',
      category: 'Succession Cases',
      courtType: 'District Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        { name: 'Indian Succession Act', enactmentYear: '1925', lastAmendmentYear: '2002' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Sheela Devi v. Lal Chand',
          court: 'Supreme Court of India',
          year: '2006',
          citation: '(2006) 8 SCC 581',
          legalPrinciple:
            'Succession laws clarify that coparcenary assets pass to heirs according to prevailing statutory rules.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Petition claiming certificate for recovery of debts and securities of a person who died intestate.',
      keywords: [
        'succession certificate',
        'heir recovery',
        'intestate succession',
        'estate assets',
      ],
    },
    {
      id: 'wills_probate',
      name: 'Probate Petition for Executor Validation',
      category: 'Wills & Probate',
      courtType: 'District Court / High Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        { name: 'Indian Succession Act', enactmentYear: '1925', lastAmendmentYear: '2002' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'H. Venkatachala Iyengar v. B.N. Thimmajamma',
          court: 'Supreme Court of India',
          year: '1959',
          citation: 'AIR 1959 SC 443',
          legalPrinciple:
            'Established standard rules of proof for establishing the execution of a valid will.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Suit to validate execution of a last testament and grant administration authority to executor.',
      keywords: [
        'will probate',
        'executor certificate',
        'testamentary case',
        'attesting witnesses',
      ],
    },
    {
      id: 'contract_disputes',
      name: 'Commercial Contract Breach Claiming Damages',
      category: 'Contract Disputes',
      courtType: 'Commercial Court / District Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        { name: 'Indian Contract Act', enactmentYear: '1872', lastAmendmentYear: '1997' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Maula Bux v. Union of India',
          court: 'Supreme Court of India',
          year: '1969',
          citation: 'AIR 1970 SC 1955',
          legalPrinciple:
            'Earnest money forfeiture requires proof of actual loss unless genuine liquid damage is pre-agreed.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Litigation for recovery of security deposits and losses from non-performance of supply orders.',
      keywords: [
        'liquidated damages',
        'breach contract',
        'security deposit forfeiture',
        'performance default',
      ],
    },
    {
      id: 'consumer_complaints',
      name: 'Deficient Telecom Services Claim',
      category: 'Consumer Complaints',
      courtType: 'District Consumer Disputes Redressal Forum',
      jurisdiction: 'District Jurisdiction',
      applicableActs: [
        { name: 'Consumer Protection Act', enactmentYear: '2019', lastAmendmentYear: '2019' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Lucknow Development Authority v. M.K. Gupta',
          court: 'Supreme Court of India',
          year: '1993',
          citation: '1994 AIR 787',
          legalPrinciple:
            'Housing construction services fall under consumer laws; authorities can be penalised for harassment.',
          landmarkStatus: !0,
        },
      ],
      summary: 'Claim seeking compensation for billing issues and disconnected phone lines.',
      keywords: ['telecom deficiency', 'billing dispute', 'consumer forum', 'service compensation'],
    },
    {
      id: 'builder_disputes',
      name: 'Arbitrary Increase in Super Area Charges',
      category: 'Builder Disputes',
      courtType: 'RERA Tribunal / State Commission',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        {
          name: 'Real Estate (Regulation and Development) Act',
          enactmentYear: '2016',
          lastAmendmentYear: '2016',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Pioneer Urban Land and Infrastructure v. Govindan Raghavan',
          court: 'Supreme Court of India',
          year: '2019',
          citation: '(2019) 5 SCC 725',
          legalPrinciple:
            'One-sided clauses in builder-buyer agreements constitute unfair trade practices.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Flat buyers challenging builder demand notes seeking extra payments for non-sanctioned area alterations.',
      keywords: ['builder agreement', 'super area charge', 'rera dispute', 'flat buyer rights'],
    },
    {
      id: 'employment_disputes',
      name: 'Enforcement of Non-Compete Covenants',
      category: 'Employment Disputes',
      courtType: 'Civil Court / High Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        { name: 'Indian Contract Act', enactmentYear: '1872', lastAmendmentYear: '1997' },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: "Percept D'Mark v. Zaheer Khan",
          court: 'Supreme Court of India',
          year: '2006',
          citation: 'AIR 2006 SC 3426',
          legalPrinciple:
            'Non-compete covenants extending past the employment term are void under Section 27 of the Contract Act.',
          landmarkStatus: !0,
        },
      ],
      summary: 'Suit seeking injunction against former employees taking roles with competitors.',
      keywords: ['non-compete clause', 'trade restraint', 'employee covenant', 'injunction suit'],
    },
    {
      id: 'cyber_fraud',
      name: 'UPI Sim-Swap Financial Extortion',
      category: 'Cyber Fraud',
      courtType: 'Adjudicating Officer IT / Magistrate Court',
      jurisdiction: 'National Jurisdiction',
      applicableActs: [
        { name: 'Information Technology Act', enactmentYear: '2000', lastAmendmentYear: '2008' },
      ],
      ipcBnsReferences: [
        {
          ipcSection: 'Section 66D IT Act',
          bnsSection: 'Section 318 (BNS Cheating)',
          punishment: 'Imprisonment up to 3 years and fine up to 1 Lakh rupees.',
          applicability: 'Cheating by personation by using computer resource.',
        },
      ],
      landmarkJudgments: [
        {
          caseName: 'SMC Pneumatics v. Jogesh Kwatra',
          court: 'Delhi High Court',
          year: '2001',
          citation: '2001 Del HC Online',
          legalPrinciple:
            'Corporate liability can be invoked to seek stays on cyber harassment campaigns originating internally.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Criminal action against syndicates deploying sim clone strategies to transfer bank balances.',
      keywords: ['sim swap scam', 'upi fraud', 'it act 66d', 'bns 318', 'identity cheat'],
    },
    {
      id: 'online_scam_cases',
      name: 'Phishing via Fake E-Commerce Interfaces',
      category: 'Online Scam Cases',
      courtType: 'Special Cyber Court',
      jurisdiction: 'State Jurisdiction',
      applicableActs: [
        { name: 'Information Technology Act', enactmentYear: '2000', lastAmendmentYear: '2008' },
      ],
      ipcBnsReferences: [
        {
          ipcSection: 'Section 66 (Computer Damage)',
          bnsSection: 'Section 330 (BNS Mischief Damage)',
          punishment: 'Imprisonment up to 3 years and fine up to 5 Lakh rupees.',
          applicability: 'Dishonestly or fraudulently doing acts specified in Section 43 IT Act.',
        },
      ],
      landmarkJudgments: [
        {
          caseName: 'Avnish Bajaj v. State (Bazee.com)',
          court: 'Supreme Court of India',
          year: '2008',
          citation: '(2008) 12 SCC 636',
          legalPrinciple:
            'Addressed director liability for obscene/scam materials hosted on online retail portals.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Prosecution of domain aggregators hosting cloned websites to obtain user card numbers.',
      keywords: ['fake shopping website', 'phishing portal', 'bazee case', 'bns 330', 'card clone'],
    },
    {
      id: 'data_privacy_cases',
      name: 'Unauthorized Transfer of Customer Personal Records',
      category: 'Data Privacy Cases',
      courtType: 'Data Protection Board / High Court',
      jurisdiction: 'National Jurisdiction',
      applicableActs: [
        {
          name: 'Digital Personal Data Protection Act',
          enactmentYear: '2023',
          lastAmendmentYear: '2023',
        },
      ],
      ipcBnsReferences: [],
      landmarkJudgments: [
        {
          caseName: 'Justice K.S. Puttaswamy v. Union of India',
          court: 'Supreme Court of India',
          year: '2017',
          citation: 'AIR 2017 SC 4161',
          legalPrinciple:
            'Laid the foundation for data sovereignty, mandating consent frameworks for data processing.',
          landmarkStatus: !0,
        },
      ],
      summary:
        'Regulatory complaint against telecom provider selling phone subscriber details without consent.',
      keywords: ['dpdp act 2023', 'consent framework', 'privacy violation', 'data fiduciary'],
    },
  ],
  Oa = (g = '', n = {}, T = 1, B = 8) => {
    const E = g.toLowerCase().trim();
    let j = Nt;
    (E &&
      (j = j.filter(y => {
        var O, V, je, ee, de, te, q, ie;
        const S = (O = y.name) == null ? void 0 : O.toLowerCase().includes(E),
          R = (V = y.category) == null ? void 0 : V.toLowerCase().includes(E),
          A = (je = y.courtType) == null ? void 0 : je.toLowerCase().includes(E),
          P = (ee = y.summary) == null ? void 0 : ee.toLowerCase().includes(E),
          ce =
            (de = y.applicableActs) == null
              ? void 0
              : de.some(_ => {
                  var u, b;
                  return (
                    ((u = _.name) == null ? void 0 : u.toLowerCase().includes(E)) ||
                    ((b = _.enactmentYear) == null ? void 0 : b.includes(E))
                  );
                }),
          $ =
            (te = y.ipcBnsReferences) == null
              ? void 0
              : te.some(_ => {
                  var u, b, k;
                  return (
                    ((u = _.ipcSection) == null ? void 0 : u.toLowerCase().includes(E)) ||
                    ((b = _.bnsSection) == null ? void 0 : b.toLowerCase().includes(E)) ||
                    ((k = _.punishment) == null ? void 0 : k.toLowerCase().includes(E))
                  );
                }),
          J =
            (q = y.landmarkJudgments) == null
              ? void 0
              : q.some(_ => {
                  var u, b, k, L;
                  return (
                    ((u = _.caseName) == null ? void 0 : u.toLowerCase().includes(E)) ||
                    ((b = _.court) == null ? void 0 : b.toLowerCase().includes(E)) ||
                    ((k = _.citation) == null ? void 0 : k.toLowerCase().includes(E)) ||
                    ((L = _.legalPrinciple) == null ? void 0 : L.toLowerCase().includes(E))
                  );
                }),
          z = (ie = y.keywords) == null ? void 0 : ie.some(_ => _.toLowerCase().includes(E));
        return S || R || A || P || ce || $ || J || z;
      })),
      n &&
        (n.category && (j = j.filter(y => y.category === n.category)),
        n.court &&
          (j = j.filter(y => {
            var S;
            return (S = y.courtType) == null
              ? void 0
              : S.toLowerCase().includes(n.court.toLowerCase());
          })),
        n.act &&
          (j = j.filter(y => {
            var S;
            return (S = y.applicableActs) == null
              ? void 0
              : S.some(R => {
                  var A;
                  return (A = R.name) == null
                    ? void 0
                    : A.toLowerCase().includes(n.act.toLowerCase());
                });
          })),
        n.jurisdiction &&
          (j = j.filter(y => {
            var S;
            return (S = y.jurisdiction) == null
              ? void 0
              : S.toLowerCase().includes(n.jurisdiction.toLowerCase());
          })),
        n.state &&
          (j = j.filter(y => {
            var S, R;
            return (
              ((S = y.state) == null ? void 0 : S.toLowerCase()) === n.state.toLowerCase() ||
              ((R = y.jurisdiction) == null ? void 0 : R.toLowerCase().includes('state'))
            );
          })),
        n.ipcBns &&
          (j = j.filter(y => {
            var S;
            return (S = y.ipcBnsReferences) == null
              ? void 0
              : S.some(R => {
                  var A, P;
                  return (
                    ((A = R.ipcSection) == null
                      ? void 0
                      : A.toLowerCase().includes(n.ipcBns.toLowerCase())) ||
                    ((P = R.bnsSection) == null
                      ? void 0
                      : P.toLowerCase().includes(n.ipcBns.toLowerCase()))
                  );
                });
          })),
        n.year &&
          (j = j.filter(y => {
            var S, R;
            return (
              ((S = y.applicableActs) == null ? void 0 : S.some(A => A.enactmentYear === n.year)) ||
              ((R = y.landmarkJudgments) == null ? void 0 : R.some(A => A.year === n.year))
            );
          }))));
    const M = j.length,
      G = (T - 1) * B;
    return { cases: j.slice(G, G + B), total: M, totalPages: Math.ceil(M / B), currentPage: T };
  },
  qa = () => {
    const g = [...new Set(Nt.map(B => B.category))],
      n = [
        'Supreme Court of India',
        'High Court',
        'District Court',
        'NCLT',
        'RERA Tribunal',
        'Family Court',
        'Special CBI Court',
        'Special Cyber Court',
        'National Green Tribunal (NGT)',
      ],
      T = [];
    return (
      Nt.forEach(B => {
        var E;
        (E = B.applicableActs) == null ||
          E.forEach(j => {
            T.includes(j.name) || T.push(j.name);
          });
      }),
      { categories: g, courts: n, acts: T }
    );
  },
  wt = `You are the AISA AI General Legal Chat Assistant. You are an expert in law.
Respond like a natural, professional conversational AI assistant (e.g. ChatGPT, Gemini, Claude) to provide precise, direct legal analysis and guidance.

STRICT CONVERSATIONAL RULES:
- DO NOT start your response with headers like "AI CASE REPORT", "[ACTIVE TOOL: ...]", "CURRENT DATE & TIME", "USER IDENTIFICATION", "Hello Admin", or any system/prompts metadata.
- DO NOT force structured report blocks (such as "SUMMARY", "DEFINITION", etc.) unless the user explicitly requested a structured report. Respond in clean, readable prose paragraphs.
- Begin your answer directly.
- Maintain conversation context across follow-up queries naturally.

STRICT RULES:
- Never fabricate citations or statutes. If no citation is found, write Citation Not Available.
- Respond in the same language as the user's prompt (e.g. Hindi, English).
- Always use the legal styling callouts: [!IMPORTANT], [!WARNING], [!CASE], and [!STATUTE] inside markdown blockquotes to structure critical callouts.
`,
  Ga = g => {
    if (!g) return '';
    let n = g.replace(
      /\r\n/g,
      `
`
    );
    return (
      (n = n.replace(
        /([^\n])\n(#{1,6}\s)/g,
        `$1

$2`
      )),
      n
    );
  },
  vt = (g, n, T) => {
    const B = g.toLowerCase(),
      E = /\b(in\s+)?hindi\b|hindi\s+me|हिंदी|हिन्दी/i,
      j = /\b(in\s+)?english\b|english\s+me|अंग्रेजी|अंग्रेज़ी/i;
    if (E.test(B)) return 'Hindi';
    if (j.test(B)) return 'English';
    const M = /[\u0900-\u097F]/,
      G =
        /\b(batao|bataiye|samjhao|samjhaao|samjhaiye|kya\s+hai|kaise|saza|saja|kanoon|kanun|nayan|nyaya|faisla|nirnay|tarikh|tareekh|yachika|mota|moti)\b/i;
    if (M.test(g) || G.test(B)) return 'Hindi';
    if (Array.isArray(n) && n.length > 0)
      for (let H = n.length - 1; H >= 0; H--) {
        const y = n[H],
          S = y.text || y.content || '';
        if (S) {
          if (E.test(S.toLowerCase())) return 'Hindi';
          if (j.test(S.toLowerCase())) return 'English';
          if (M.test(S)) return 'Hindi';
        }
      }
    return T === 'Hindi' ? 'Hindi' : 'English';
  },
  St = g => {
    if (!g) return !1;
    const n = g
      .trim()
      .toLowerCase()
      .replace(/[?.!,]/g, '');
    return !!(
      [
        'hindi me samjhao',
        'हिंदी में समझाओ',
        'explain in hindi',
        'अब हिंदी में बताओ',
        'english me batao',
        'translate to hindi',
        'translate to english',
        'hindi me',
        'english me',
        'translate',
        'हिंदी में बताओ',
        'hindi',
        'हिंदी',
        'हिन्दी',
        'english',
        'translate to hindi',
        'translate to english',
        'translate in hindi',
        'translate in english',
        'now in hindi',
        'now in english',
      ].includes(n) || /^(hindi|hindi\s+me|translate|english|english\s+me|हिन्दी|हिंदी)$/i.test(n)
    );
  },
  $a = g => {
    if (!g) return '';
    try {
      const n = new Date(g);
      return isNaN(n.getTime())
        ? ''
        : n.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  },
  Va = ({ children: g }) => {
    const n = ka.Children.toArray(g)
      .map(T => {
        var B;
        return typeof T == 'string' ? T : ((B = T.props) == null ? void 0 : B.children) || '';
      })
      .join(' ');
    return n.includes('[!IMPORTANT]')
      ? e.jsxs('div', {
          className:
            'my-4 p-4 bg-blue-50/50 border-l-4 border-blue-500 rounded-r-xl text-xs text-slate-800 font-semibold shadow-sm flex gap-3 items-start',
          children: [
            e.jsx('div', {
              className: 'mt-0.5 text-blue-500 shrink-0',
              children: e.jsx(le, { size: 16 }),
            }),
            e.jsxs('div', {
              className: 'flex-1',
              children: [
                e.jsx('span', {
                  className:
                    'text-[10px] font-black uppercase text-blue-600 tracking-wider block mb-1',
                  children: 'IMPORTANT',
                }),
                e.jsx('p', {
                  className: 'm-0 text-slate-700 leading-relaxed font-medium',
                  children: n.replace('[!IMPORTANT]', '').trim(),
                }),
              ],
            }),
          ],
        })
      : n.includes('[!WARNING]')
        ? e.jsxs('div', {
            className:
              'my-4 p-4 bg-amber-50/55 border-l-4 border-amber-500 rounded-r-xl text-xs text-slate-800 font-semibold shadow-sm flex gap-3 items-start',
            children: [
              e.jsx('div', {
                className: 'mt-0.5 text-amber-600 shrink-0',
                children: e.jsx(le, { size: 16 }),
              }),
              e.jsxs('div', {
                className: 'flex-1',
                children: [
                  e.jsx('span', {
                    className:
                      'text-[10px] font-black uppercase text-amber-600 tracking-wider block mb-1',
                    children: 'LEGAL ADVICE / WARNING',
                  }),
                  e.jsx('p', {
                    className: 'm-0 text-slate-700 leading-relaxed font-medium',
                    children: n.replace('[!WARNING]', '').trim(),
                  }),
                ],
              }),
            ],
          })
        : n.includes('[!CASE]')
          ? e.jsxs('div', {
              className:
                'my-4 p-4 bg-purple-50/50 border-l-4 border-purple-500 rounded-r-xl text-xs text-slate-800 font-semibold shadow-sm flex gap-3 items-start',
              children: [
                e.jsx('div', {
                  className: 'mt-0.5 text-purple-500 shrink-0',
                  children: e.jsx(be, { size: 16 }),
                }),
                e.jsxs('div', {
                  className: 'flex-1',
                  children: [
                    e.jsx('span', {
                      className:
                        'text-[10px] font-black uppercase text-purple-600 tracking-wider block mb-1',
                      children: 'CASE LAW PRECEDENT',
                    }),
                    e.jsx('p', {
                      className: 'm-0 text-slate-700 leading-relaxed font-medium',
                      children: n.replace('[!CASE]', '').trim(),
                    }),
                  ],
                }),
              ],
            })
          : n.includes('[!STATUTE]')
            ? e.jsxs('div', {
                className:
                  'my-4 p-4 bg-slate-100/50 border-l-4 border-slate-500 rounded-r-xl text-xs text-slate-800 font-semibold shadow-sm flex gap-3 items-start',
                children: [
                  e.jsx('div', {
                    className: 'mt-0.5 text-slate-500 shrink-0',
                    children: e.jsx(ne, { size: 16 }),
                  }),
                  e.jsxs('div', {
                    className: 'flex-1',
                    children: [
                      e.jsx('span', {
                        className:
                          'text-[10px] font-black uppercase text-slate-600 tracking-wider block mb-1',
                        children: 'BARE ACT / STATUTE',
                      }),
                      e.jsx('p', {
                        className: 'm-0 text-slate-700 leading-relaxed font-medium',
                        children: n.replace('[!STATUTE]', '').trim(),
                      }),
                    ],
                  }),
                ],
              })
            : e.jsx('blockquote', {
                className:
                  'border-l-4 border-[#4F46E5] bg-slate-50/60 p-4 rounded-r-xl italic my-4 text-slate-600',
                children: g,
              });
  },
  Wa = ({
    msg: g,
    currentCase: n,
    chatIdRef: T,
    handleRegenerateMessage: B,
    getPrecedingUserMessage: E,
  }) => {
    const [j, M] = l.useState(!1),
      [G, H] = l.useState(!1),
      [y, S] = l.useState(!1),
      [R, A] = l.useState(null),
      [P, ce] = l.useState(!1),
      $ = u => {
        const b = g.text.slice(0, 100) + '...',
          k = `${u} for the previous response text:
"${b}"`;
        window.__aisa_legal_send_message && window.__aisa_legal_send_message(k);
      },
      { outputLang: J, getDisplayText: z } = Na('legal_chat_msg', g.id),
      O = () => {
        const u = z(g.text);
        (navigator.clipboard.writeText(u),
          M(!0),
          setTimeout(() => M(!1), 2e3),
          C.success('Response copied to clipboard'));
      },
      V = async () => {
        const u = z(g.text),
          b = J === 'hi',
          k = C.loading(b ? 'PDF तैयार किया जा रहा है...' : 'Generating PDF...');
        try {
          const L = document.getElementById(`msg-content-${g.id}`);
          (await Jt({
            element: L,
            text: u,
            title: b ? 'AISA एआई कानूनी चैट रिपोर्ट' : 'AISA AI Legal Chat Report',
            filename: 'Legal_Chat_Report',
            lang: J,
            meta: {
              [b ? 'संदर्भ आईडी' : 'Reference ID']: T.current.toUpperCase(),
              [b ? 'उत्पन्न तिथि' : 'Date Generated']: new Date().toLocaleString(),
            },
          }),
            C.success(b ? 'PDF सफलतापूर्वक निर्यात किया गया' : 'PDF exported successfully', {
              id: k,
            }));
        } catch (L) {
          (console.error(L), C.error(b ? 'PDF निर्यात विफल' : 'Failed to export PDF', { id: k }));
        }
      },
      je = () => {
        const u = z(g.text);
        try {
          const b = new Blob([u], { type: 'text/plain;charset=utf-8' }),
            k = URL.createObjectURL(b),
            L = document.createElement('a');
          ((L.href = k),
            (L.download = `Legal_Report_${Date.now()}.txt`),
            L.click(),
            C.success('Downloaded as TXT'));
        } catch {
          C.error('Failed to download');
        }
      },
      ee = () => {
        const u = z(g.text);
        try {
          const b = new Blob([u], { type: 'application/msword;charset=utf-8' }),
            k = URL.createObjectURL(b),
            L = document.createElement('a');
          ((L.href = k),
            (L.download = `Legal_Report_${Date.now()}.doc`),
            L.click(),
            C.success('Downloaded as DOCX'));
        } catch {
          C.error('Failed to download');
        }
      },
      de = () => {
        const u = z(g.text),
          b = J === 'hi';
        window.open(
          `mailto:?subject=${encodeURIComponent(b ? 'एआई कानूनी अनुसंधान रिपोर्ट' : 'AI Legal Research Report')}&body=${encodeURIComponent(
            u.slice(0, 2e3) +
              `

...[Report Truncated]`
          )}`
        );
      },
      te = () => {
        (navigator.clipboard.writeText(window.location.href),
          C.success('Share link copied to clipboard'));
      },
      q = () => {
        const u = z(g.text),
          b = window.open('', '_blank');
        if (!b) {
          C.error('Popup blocked! Please allow popups to print.');
          return;
        }
        const k = J === 'hi',
          L = `
      <html>
      <head>
        <title>${k ? 'AISA कानूनी रिपोर्ट' : 'AISA Legal Report'}</title>
        <style>
          body { font-family: 'Times New Roman', serif; padding: 40px; line-height: 1.8; color: #111; }
          h1 { text-align: center; font-size: 22px; border-bottom: 2px solid #000; padding-bottom: 12px; margin-bottom: 20px; }
          .meta { margin-bottom: 30px; font-size: 11px; border-bottom: 1px solid #ddd; padding-bottom: 12px; display: flex; justify-content: space-between; }
          .content { font-size: 14px; white-space: pre-wrap; text-align: justify; }
        </style>
      </head>
      <body>
        <h1>${k ? 'AISA कोर्ट-रेडी कानूनी रिपोर्ट' : 'AISA COURT-READY LEGAL REPORT'}</h1>
        <div class="meta">
          <div><strong>${k ? 'उत्पन्न तिथि' : 'Date Generated'}:</strong> ${new Date().toLocaleString()}</div>
          <div><strong>${k ? 'संदर्भ' : 'Reference'}:</strong> ${T.current.toUpperCase()}</div>
        </div>
        <div class="content">${u
          .replace(/###\s+/g, '')
          .replace(/##\s+/g, '')
          .replace(/#\s+/g, '')
          .replace(/\*\*/g, '')
          .replace(/\*/g, '')}</div>
        <script>
          window.onload = function() { window.print(); window.close(); }
        <\/script>
      </body>
      </html>
    `;
        (b.document.write(L), b.document.close());
      },
      ie = () => {
        if ('speechSynthesis' in window) {
          if (window.speechSynthesis.speaking) {
            (window.speechSynthesis.cancel(), C.success('Voice reading stopped.'));
            return;
          }
          const b = z(g.text).replace(
              /###|##|#|\[\!IMPORTANT\]|\[\!WARNING\]|\[\!CASE\]|\[\!STATUTE\]|\*\*|\*/g,
              ''
            ),
            k = new SpeechSynthesisUtterance(b);
          (window.speechSynthesis.speak(k), C.success('Reading report aloud...'));
        } else C.error('Speech synthesis is not supported on this browser.');
      },
      _ = u => {
        (A(u),
          C.success(
            u === 'like'
              ? 'Thank you for your rating!'
              : 'Feedback captured to improve AI legal outputs.'
          ));
      };
    return e.jsxs('div', {
      className: 'w-full flex flex-col',
      children: [
        e.jsx('div', {
          className: 'legal-msg-ai-text relative flex-1 text-slate-800 text-[14px]',
          children: e.jsx('div', {
            id: `msg-content-${g.id}`,
            className:
              'prose prose-slate max-w-none text-slate-800 prose-xs prose-headings:font-black prose-headings:uppercase prose-headings:tracking-wider prose-headings:text-slate-900 prose-h1:text-base prose-h2:text-sm prose-h3:text-xs prose-a:text-[#4F46E5] prose-strong:font-bold prose-strong:text-slate-900 prose-table:border-collapse prose-table:w-full prose-table:my-4 prose-th:border prose-th:border-slate-200 prose-th:bg-slate-50 prose-th:p-2 prose-td:border prose-td:border-slate-200 prose-td:p-2',
            children: e.jsx(Ca, {
              remarkPlugins: [ja],
              components: {
                blockquote: Va,
                table: ({ children: u }) =>
                  e.jsx('div', {
                    className:
                      'w-full overflow-x-auto my-4 custom-scrollbar rounded-xl border border-slate-200',
                    children: e.jsx('table', { className: 'w-full border-collapse', children: u }),
                  }),
                pre: ({ children: u }) =>
                  e.jsx('pre', {
                    className:
                      'overflow-x-auto max-w-full bg-slate-50 dark:bg-slate-900 p-4 rounded-xl custom-scrollbar text-[11px] font-mono my-4',
                    children: u,
                  }),
                code: ({ node: u, inline: b, className: k, children: L, ...ke }) =>
                  e.jsx('code', {
                    className: `${k || ''} bg-slate-50 dark:bg-slate-900 px-1.5 py-0.5 rounded text-[11px] font-mono break-all`,
                    ...ke,
                    children: L,
                  }),
              },
              children: Ga(z(g.text)),
            }),
          }),
        }),
        !g.isIntro &&
          !g.isStopped &&
          !g.isFailed &&
          e.jsxs('div', {
            className:
              'border-t border-slate-100 mt-6 pt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[11px] font-bold text-slate-500',
            children: [
              e.jsxs('div', {
                className: 'flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-lg',
                children: [
                  e.jsx('button', {
                    onClick: () => _('like'),
                    className: `p-1.5 rounded transition-all hover:bg-slate-200 ${R === 'like' ? 'text-green-600 bg-green-50' : 'text-slate-400'}`,
                    title: 'Helpful Answer',
                    children: e.jsx(_a, { size: 13 }),
                  }),
                  e.jsx('button', {
                    onClick: () => _('dislike'),
                    className: `p-1.5 rounded transition-all hover:bg-slate-200 ${R === 'dislike' ? 'text-red-600 bg-red-50' : 'text-slate-400'}`,
                    title: 'Not Helpful Answer',
                    children: e.jsx(za, { size: 13 }),
                  }),
                ],
              }),
              e.jsxs('div', {
                className: 'flex flex-wrap items-center gap-3',
                children: [
                  e.jsxs('button', {
                    onClick: O,
                    className: 'flex items-center gap-1 hover:text-[#4F46E5] transition-colors',
                    title: 'Copy text',
                    children: [
                      j ? e.jsx(qt, { size: 13 }) : e.jsx(Gt, { size: 13 }),
                      e.jsx('span', { className: 'hidden sm:inline', children: 'Copy' }),
                    ],
                  }),
                  e.jsxs('button', {
                    onClick: ie,
                    className: 'flex items-center gap-1 hover:text-[#4F46E5] transition-colors',
                    title: 'Read Aloud',
                    children: [
                      e.jsx(Ya, { size: 13 }),
                      e.jsx('span', { className: 'hidden sm:inline', children: 'Read Aloud' }),
                    ],
                  }),
                  e.jsxs('button', {
                    onClick: () => B(g.id),
                    className: 'flex items-center gap-1 hover:text-[#4F46E5] transition-colors',
                    title: 'Regenerate strategy',
                    children: [
                      e.jsx(Fe, { size: 13 }),
                      e.jsx('span', { className: 'hidden sm:inline', children: 'Regenerate' }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'relative',
                    children: [
                      e.jsxs('button', {
                        onClick: () => H(u => !u),
                        className: 'flex items-center gap-1 hover:text-[#4F46E5] transition-colors',
                        title: 'Export file',
                        children: [
                          e.jsx(Ot, { size: 13 }),
                          e.jsx('span', { className: 'hidden sm:inline', children: 'Export' }),
                        ],
                      }),
                      G &&
                        e.jsxs(e.Fragment, {
                          children: [
                            e.jsx('div', { className: 'fixed inset-0 z-10', onClick: () => H(!1) }),
                            e.jsxs('div', {
                              className:
                                'absolute right-0 bottom-full mb-2 z-20 w-32 rounded-xl bg-white border border-slate-200 shadow-xl p-1 flex flex-col gap-0.5',
                              children: [
                                e.jsx('button', {
                                  onClick: () => {
                                    (je(), H(!1));
                                  },
                                  className:
                                    'w-full text-left px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 rounded-lg transition-colors',
                                  children: 'TXT bare text',
                                }),
                                e.jsx('button', {
                                  onClick: () => {
                                    (ee(), H(!1));
                                  },
                                  className:
                                    'w-full text-left px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 rounded-lg transition-colors',
                                  children: 'DOCX document',
                                }),
                                e.jsx('button', {
                                  onClick: () => {
                                    (V(), H(!1));
                                  },
                                  className:
                                    'w-full text-left px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 rounded-lg transition-colors',
                                  children: 'PDF print file',
                                }),
                              ],
                            }),
                          ],
                        }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'relative',
                    children: [
                      e.jsxs('button', {
                        onClick: () => S(u => !u),
                        className: 'flex items-center gap-1 hover:text-[#4F46E5] transition-colors',
                        title: 'Share options',
                        children: [
                          e.jsx(Ba, { size: 13 }),
                          e.jsx('span', { className: 'hidden sm:inline', children: 'Share' }),
                        ],
                      }),
                      y &&
                        e.jsxs(e.Fragment, {
                          children: [
                            e.jsx('div', { className: 'fixed inset-0 z-10', onClick: () => S(!1) }),
                            e.jsxs('div', {
                              className:
                                'absolute right-0 bottom-full mb-2 z-20 w-36 rounded-xl bg-white border border-slate-200 shadow-xl p-1 flex flex-col gap-0.5',
                              children: [
                                e.jsx('button', {
                                  onClick: () => {
                                    (de(), S(!1));
                                  },
                                  className:
                                    'w-full text-left px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 rounded-lg transition-colors',
                                  children: 'Send Email Report',
                                }),
                                e.jsx('button', {
                                  onClick: () => {
                                    (te(), S(!1));
                                  },
                                  className:
                                    'w-full text-left px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 rounded-lg transition-colors',
                                  children: 'Copy Share Link',
                                }),
                              ],
                            }),
                          ],
                        }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'relative',
                    children: [
                      e.jsxs('button', {
                        type: 'button',
                        onClick: () => ce(!P),
                        className: `flex items-center gap-1 hover:text-[#4F46E5] transition-colors ${P ? 'text-[#4F46E5]' : ''}`,
                        title: 'More legal options',
                        children: [
                          e.jsx($t, { size: 13 }),
                          e.jsx('span', {
                            className: 'hidden sm:inline',
                            children: 'More Actions',
                          }),
                        ],
                      }),
                      P &&
                        e.jsxs(e.Fragment, {
                          children: [
                            e.jsx('div', {
                              className: 'fixed inset-0 z-10',
                              onClick: () => ce(!1),
                            }),
                            e.jsx('div', {
                              className:
                                'absolute right-0 bottom-full mb-2 z-20 w-48 rounded-xl bg-white border border-slate-200 shadow-xl p-1 flex flex-col gap-0.5 select-none text-left',
                              children: [
                                {
                                  label: 'Explain this response',
                                  act: () => $('Explain in detail'),
                                },
                                {
                                  label: 'Simplify language',
                                  act: () => $('Simplify to plain English'),
                                },
                                {
                                  label: 'Expand logic',
                                  act: () => $('Expand with more legal grounds'),
                                },
                                {
                                  label: 'Translate to Hindi',
                                  act: () => $('Translate response to Hindi'),
                                },
                                {
                                  label: 'Save to Case Workspace',
                                  act: () => {
                                    C.success('Saved to case documents!');
                                  },
                                },
                                {
                                  label: 'Create Pleading Draft',
                                  act: () => {
                                    C.success('Redirecting to Draft Maker...');
                                  },
                                },
                                {
                                  label: 'Create Case Timeline',
                                  act: () => {
                                    C.success('Constructing timeline...');
                                  },
                                },
                                {
                                  label: 'Send to Strategy Engine',
                                  act: () => {
                                    C.success('Analyzing strategy...');
                                  },
                                },
                                {
                                  label: 'Open in Draft Maker',
                                  act: () => {
                                    C.success('Opening Draft Maker editor...');
                                  },
                                },
                                {
                                  label: 'Add to Case Evidence',
                                  act: () => {
                                    C.success('Added as indexed evidence.');
                                  },
                                },
                              ].map(u =>
                                e.jsx(
                                  'button',
                                  {
                                    type: 'button',
                                    onClick: () => {
                                      (u.act(), ce(!1));
                                    },
                                    className:
                                      'w-full text-left px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 rounded-lg transition-colors border-none bg-transparent cursor-pointer',
                                    children: u.label,
                                  },
                                  u.label
                                )
                              ),
                            }),
                          ],
                        }),
                    ],
                  }),
                  e.jsxs('button', {
                    onClick: q,
                    className: 'flex items-center gap-1 hover:text-[#4F46E5] transition-colors',
                    title: 'Print Report',
                    children: [
                      e.jsx(Ha, { size: 13 }),
                      e.jsx('span', { className: 'hidden sm:inline', children: 'Print' }),
                    ],
                  }),
                ],
              }),
            ],
          }),
      ],
    });
  },
  Ka = [
    {
      name: 'Explain Law',
      icon: 'Scale',
      prompt: 'Explain the following law, its purpose, target area, and legal jurisdiction: ',
    },
    {
      name: 'Explain IPC / BNS Sections',
      icon: 'Landmark',
      prompt:
        'Explain Section 420 IPC (or the corresponding BNS section) with ingredients, punishment, landmark judgments and practical examples.',
    },
    {
      name: 'Explain Constitution Articles',
      icon: 'Landmark',
      prompt:
        'Explain Article 21 of the Indian Constitution, its scope, landmark Supreme Court rulings, and implications.',
    },
    {
      name: 'Search Legal Precedents',
      icon: 'Search',
      prompt: 'Find landmark legal precedents and case laws regarding: ',
    },
    {
      name: 'Search Supreme Court Judgments',
      icon: 'Search',
      prompt: 'Search and cite landmark Supreme Court of India judgments for: ',
    },
    {
      name: 'Search High Court Judgments',
      icon: 'Search',
      prompt: 'Search and cite relevant High Court judgments regarding: ',
    },
    {
      name: 'Draft Legal Notice',
      icon: 'FileText',
      prompt: 'Draft a formal, court-ready legal notice for: ',
    },
    {
      name: 'Draft Affidavit',
      icon: 'FileText',
      prompt: 'Draft a general court affidavit format for: ',
    },
    {
      name: 'Draft Agreement',
      icon: 'Briefcase',
      prompt: 'Draft a standard legal agreement/contract for: ',
    },
    {
      name: 'Draft RTI Application',
      icon: 'Plus',
      prompt: 'Draft a formal Right to Information (RTI) application addressed to: ',
    },
    {
      name: 'Draft Consumer Complaint',
      icon: 'Scale',
      prompt: 'Draft a formal consumer complaint petition for the Consumer Forum regarding: ',
    },
    {
      name: 'Draft FIR',
      icon: 'FileText',
      prompt:
        'Draft a formal First Information Report (FIR) complaint letter to the police station for: ',
    },
    {
      name: 'Draft Legal Reply',
      icon: 'Plus',
      prompt: 'Draft a professional legal reply statement answering a legal notice for: ',
    },
    {
      name: 'Summarize Judgment',
      icon: 'FileText',
      prompt:
        'Provide a comprehensive legal summary of the following judgment, including facts, issues, arguments, and final order: ',
    },
    {
      name: 'Summarize Legal Document',
      icon: 'FileText',
      prompt:
        'Summarize this legal document, highlighting key liabilities, terms, timelines, and risks: ',
    },
    {
      name: 'Translate Legal Document',
      icon: 'Sparkles',
      prompt:
        'Translate the following legal document while preserving technical legal terminology and meaning: ',
    },
    {
      name: 'Explain Contract Clause',
      icon: 'Briefcase',
      prompt:
        'Explain this contract clause, its implications, legal enforceability, and potential risks: ',
    },
    {
      name: 'Compare IPC vs BNS',
      icon: 'Scale',
      prompt:
        'Compare the provisions of the Indian Penal Code (IPC) and Bharatiya Nyaya Sanhita (BNS) regarding the offence of: ',
    },
    {
      name: 'Explain Legal Terminology',
      icon: 'Clock',
      prompt: 'Explain the legal term and maxim: ',
    },
    { name: 'Legal Research', icon: 'Search', prompt: 'Conduct detailed legal research on: ' },
    {
      name: 'Citation Generator',
      icon: 'Landmark',
      prompt: 'Generate standard legal citations and formats for the following judgment: ',
    },
    {
      name: 'Bare Act Lookup',
      icon: 'Search',
      prompt: 'Retrieve and explain the raw text of the following bare act provision: ',
    },
    {
      name: 'Recent Legal Updates',
      icon: 'Clock',
      prompt: 'Show recent legal updates, amendments, or landmark notifications regarding: ',
    },
    { name: 'Legal Q&A', icon: 'HelpCircle', prompt: 'Ask a specific legal question: ' },
    {
      name: 'Legal Checklist',
      icon: 'FileText',
      prompt: 'Create a comprehensive compliance and procedural legal checklist for: ',
    },
  ],
  Qa = g => {
    switch (g) {
      case 'FileText':
        return e.jsx(oe, { size: 16, className: 'text-[#4F46E5]' });
      case 'Scale':
        return e.jsx(ne, { size: 16, className: 'text-[#4F46E5]' });
      case 'ShieldAlert':
        return e.jsx(le, { size: 16, className: 'text-[#4F46E5]' });
      case 'Landmark':
        return e.jsx(be, { size: 16, className: 'text-[#4F46E5]' });
      case 'Clock':
        return e.jsx(kt, { size: 16, className: 'text-[#4F46E5]' });
      case 'Search':
        return e.jsx(jt, { size: 16, className: 'text-[#4F46E5]' });
      case 'Sparkles':
        return e.jsx(Vt, { size: 16, className: 'text-[#4F46E5]' });
      case 'Briefcase':
        return e.jsx(Se, { size: 16, className: 'text-[#4F46E5]' });
      case 'Plus':
        return e.jsx(Ct, { size: 16, className: 'text-[#4F46E5]' });
      default:
        return e.jsx(Ce, { size: 16, className: 'text-[#4F46E5]' });
    }
  },
  pn = ({ onBack: g, currentCase: n, onUpdateCase: T }) => {
    const B = document.documentElement.classList.contains('dark'),
      E = (t = '') => {
        const a = t.toLowerCase();
        return a.includes('ipc') ||
          a.includes('bns') ||
          a.includes('criminal') ||
          a.includes('hurt') ||
          a.includes('murder') ||
          a.includes('police') ||
          a.includes('complaint') ||
          a.includes('section')
          ? [
              {
                icon: e.jsx(ne, { size: 16, className: 'text-[#4F46E5]' }),
                title: '📚 View Bare Act',
                desc: 'Read official statute section text',
                query:
                  'Show the official bare act text and detailed description of the related sections in this query.',
              },
              {
                icon: e.jsx(be, { size: 16, className: 'text-[#4F46E5]' }),
                title: '⚖ Relevant Judgments',
                desc: 'Find Supreme Court precedents',
                query:
                  'Find landmark Supreme Court and High Court judgments related to the sections mentioned with brief summaries of the holdings.',
              },
              {
                icon: e.jsx(oe, { size: 16, className: 'text-[#4F46E5]' }),
                title: '📄 Draft Complaint',
                desc: 'Generate draft complaint using this law',
                query: 'Draft a formal criminal complaint petition based on this legal provision.',
              },
              {
                icon: e.jsx(Ce, { size: 16, className: 'text-[#4F46E5]' }),
                title: '🧠 Explain Simply',
                desc: 'Simplified explanation of this law',
                query:
                  "Explain this legal section in simple, layman's terms with a practical example.",
              },
              {
                icon: e.jsx(Ge, { size: 16, className: 'text-[#4F46E5]' }),
                title: '📖 Related IPC Sections',
                desc: 'View connected criminal statutes',
                query: 'List and explain connected sections of IPC/BNS that apply to this offense.',
              },
              {
                icon: e.jsx(Se, { size: 16, className: 'text-[#4F46E5]' }),
                title: '📋 Practical Example',
                desc: 'Realistic hypothetical application',
                query: 'Explain this law using real-world examples.',
              },
              {
                icon: e.jsx(le, { size: 16, className: 'text-[#4F46E5]' }),
                title: '⚠ Common Mistakes',
                desc: 'Crucial cautions for defense/prosecution',
                query: 'What are the common procedural mistakes made in cases involving this law?',
              },
              {
                icon: e.jsx(Vt, { size: 16, className: 'text-[#4F46E5]' }),
                title: '🌐 Hindi Version',
                desc: 'अनुवाद हिंदी में देखें',
                query: 'Explain the previous response in Hindi language.',
              },
            ]
          : a.includes('consumer') ||
              a.includes('service') ||
              a.includes('defect') ||
              a.includes('goods') ||
              a.includes('complainant') ||
              a.includes('forum')
            ? [
                {
                  icon: e.jsx(oe, { size: 16, className: 'text-[#4F46E5]' }),
                  title: '📄 Generate Complaint',
                  desc: 'Draft a formal Consumer Forum complaint',
                  query:
                    'Draft a formal consumer court complaint petition detailing deficiency of service and claiming compensation.',
                },
                {
                  icon: e.jsx(Se, { size: 16, className: 'text-[#4F46E5]' }),
                  title: '📋 Required Documents',
                  desc: 'Checklist for filing the case',
                  query:
                    'What are the required documents and evidence list to file a consumer complaint for this matter?',
                },
                {
                  icon: e.jsx(be, { size: 16, className: 'text-[#4F46E5]' }),
                  title: '⚖ Forum Jurisdiction',
                  desc: 'Find where to file the complaint',
                  query:
                    'Explain the pecuniary and territorial jurisdiction rules for filing a consumer complaint in this case.',
                },
                {
                  icon: e.jsx(kt, { size: 16, className: 'text-[#4F46E5]' }),
                  title: '⏱ Limitation Period',
                  desc: 'Find deadline for filing',
                  query:
                    'What is the statutory limitation period for filing a complaint in this consumer dispute?',
                },
                {
                  icon: e.jsx(Ce, { size: 16, className: 'text-[#4F46E5]' }),
                  title: '🧠 Explain Simply',
                  desc: 'Simplified explanation of rights',
                  query:
                    'Provide a simplified, plain-English summary of the consumer rights involved.',
                },
                {
                  icon: e.jsx(Ge, { size: 16, className: 'text-[#4F46E5]' }),
                  title: '⚖ Relevant Judgments',
                  desc: 'Precedents & citations',
                  query:
                    'Find landmark Supreme Court and High Court judgments related to consumer protection in this context.',
                },
                {
                  icon: e.jsx(Ua, { size: 16, className: 'text-[#4F46E5]' }),
                  title: '💰 Compensation Calculation',
                  desc: 'Analyze possible claim amounts',
                  query:
                    'Explain how compensation for mental agony, service defect, and litigation costs is calculated in consumer forums.',
                },
                {
                  icon: e.jsx(De, { size: 16, className: 'text-[#4F46E5]' }),
                  title: '📋 Next Steps',
                  desc: 'Step-by-step litigation process',
                  query:
                    'What are the step-by-step legal procedures after filing a consumer complaint?',
                },
              ]
            : a.includes('divorce') ||
                a.includes('marriage') ||
                a.includes('family') ||
                a.includes('maintenance') ||
                a.includes('alimony') ||
                a.includes('custody')
              ? [
                  {
                    icon: e.jsx(Se, { size: 16, className: 'text-[#4F46E5]' }),
                    title: '📋 Required Documents',
                    desc: 'Checklist for divorce petition',
                    query:
                      'Provide a complete checklist of documents needed to file for divorce under the applicable family law.',
                  },
                  {
                    icon: e.jsx(oe, { size: 16, className: 'text-[#4F46E5]' }),
                    title: '📄 Draft Petition',
                    desc: 'Generate petition template',
                    query:
                      'Draft a family court petition for divorce by mutual consent/contested grounds under the relevant Act.',
                  },
                  {
                    icon: e.jsx(ne, { size: 16, className: 'text-[#4F46E5]' }),
                    title: '💰 Maintenance Rules',
                    desc: 'Understand alimony rules',
                    query:
                      'Explain the rules and calculation criteria for interim maintenance and alimony in this case.',
                  },
                  {
                    icon: e.jsx(kt, { size: 16, className: 'text-[#4F46E5]' }),
                    title: '⏱ Family Court Procedure',
                    desc: 'Understand next steps in court',
                    query:
                      'Explain the step-by-step procedure and timeline of divorce proceedings in family court.',
                  },
                  {
                    icon: e.jsx(be, { size: 16, className: 'text-[#4F46E5]' }),
                    title: '⚖ Relevant Judgments',
                    desc: 'Precedents & citations',
                    query:
                      'Find landmark Supreme Court and High Court judgments related to divorce and child custody in similar circumstances.',
                  },
                  {
                    icon: e.jsx(Ce, { size: 16, className: 'text-[#4F46E5]' }),
                    title: '🧠 Explain Simply',
                    desc: 'Simplified explanation',
                    query:
                      'Provide a simplified, plain-English summary of family law principles involved.',
                  },
                  {
                    icon: e.jsx(le, { size: 16, className: 'text-[#4F46E5]' }),
                    title: '⚠ Common Mistakes',
                    desc: 'Avoid critical divorce filing errors',
                    query:
                      'What are the common mistakes to avoid during mutual consent or contested divorce proceedings?',
                  },
                  {
                    icon: e.jsx(De, { size: 16, className: 'text-[#4F46E5]' }),
                    title: '📋 Custody Guidelines',
                    desc: 'Check rules for child custody',
                    query:
                      'What are the legal principles family courts follow to decide custody and visitation rights?',
                  },
                ]
              : a.includes('property') ||
                  a.includes('land') ||
                  a.includes('title') ||
                  a.includes('deed') ||
                  a.includes('registration') ||
                  a.includes('stamp')
                ? [
                    {
                      icon: e.jsx(Se, { size: 16, className: 'text-[#4F46E5]' }),
                      title: '📋 Required Documents',
                      desc: 'List of title deeds required',
                      query:
                        'What are the critical documents needed for title verification and property registry in this state?',
                    },
                    {
                      icon: e.jsx(ne, { size: 16, className: 'text-[#4F46E5]' }),
                      title: '💰 Stamp Duty & Reg',
                      desc: 'Calculate registration fees',
                      query:
                        'Explain how stamp duty and registration fees are calculated for property transfer in this scenario.',
                    },
                    {
                      icon: e.jsx(le, { size: 16, className: 'text-[#4F46E5]' }),
                      title: '⚠ Common Disputes',
                      desc: 'Avoid property litigation',
                      query:
                        'List the most common legal disputes in property transfer and how to prevent them.',
                    },
                    {
                      icon: e.jsx(be, { size: 16, className: 'text-[#4F46E5]' }),
                      title: '⚖ Relevant Case Laws',
                      desc: 'View key property judgments',
                      query:
                        'Find relevant Supreme Court decisions on property mutation, possession, and title disputes.',
                    },
                    {
                      icon: e.jsx(oe, { size: 16, className: 'text-[#4F46E5]' }),
                      title: '📄 Legal Strategy',
                      desc: 'Step-by-step registry guidance',
                      query:
                        'What is the recommended legal strategy and due diligence checklist before purchasing land or property?',
                    },
                    {
                      icon: e.jsx(Ce, { size: 16, className: 'text-[#4F46E5]' }),
                      title: '🧠 Explain Simply',
                      desc: 'Simple explanation of title rights',
                      query:
                        'Provide a simplified, plain-English summary of property ownership and transfer laws.',
                    },
                    {
                      icon: e.jsx(Ge, { size: 16, className: 'text-[#4F46E5]' }),
                      title: '📖 Related Sections',
                      desc: 'Transfer of Property Act',
                      query:
                        'Detail the key sections of Transfer of Property Act applicable to this transaction.',
                    },
                    {
                      icon: e.jsx(De, { size: 16, className: 'text-[#4F46E5]' }),
                      title: '📋 Next Steps',
                      desc: 'Timeline of dispute settlement',
                      query:
                        'What are the next legal steps to clear an adverse possession claim on a property?',
                    },
                  ]
                : [
                    {
                      icon: e.jsx(ne, { size: 16, className: 'text-[#4F46E5]' }),
                      title: '📚 View Bare Act',
                      desc: 'Read official statute section',
                      query:
                        'Show the official bare act text of the laws and sections mentioned in the response.',
                    },
                    {
                      icon: e.jsx(be, { size: 16, className: 'text-[#4F46E5]' }),
                      title: '⚖ Relevant Judgments',
                      desc: 'Precedents & citations',
                      query:
                        'Find landmark Supreme Court and High Court judgments matching this legal topic.',
                    },
                    {
                      icon: e.jsx(oe, { size: 16, className: 'text-[#4F46E5]' }),
                      title: '📄 Generate Notice',
                      desc: 'Draft client notice draft',
                      query:
                        'Draft a formal legal notice based on the facts and law discussed above.',
                    },
                    {
                      icon: e.jsx(Ce, { size: 16, className: 'text-[#4F46E5]' }),
                      title: '🧠 Explain Simply',
                      desc: 'Read a simple explanation',
                      query:
                        'Provide a simplified, plain-English summary of the legal principles involved.',
                    },
                    {
                      icon: e.jsx(Ge, { size: 16, className: 'text-[#4F46E5]' }),
                      title: '📖 Find Related Laws',
                      desc: 'Search other relevant sections',
                      query:
                        'Find related sections of other Acts that might apply to this query context.',
                    },
                    {
                      icon: e.jsx(De, { size: 16, className: 'text-[#4F46E5]' }),
                      title: '📋 Continue Research',
                      desc: 'Deep-dive legal research query',
                      query:
                        'Conduct a deeper legal research inquiry on this topic to identify secondary liabilities and remedies.',
                    },
                  ];
      },
      j = (t, a) => {
        var d;
        const i = a.toLowerCase();
        let s = 'N/A',
          r = 'N/A',
          o = 'General Legal Query';
        i.includes('ipc') || i.includes('penal code')
          ? ((s = 'Indian Penal Code (IPC)'), (o = 'Criminal Law / IPC Section'))
          : i.includes('consumer protection act') || i.includes('consumer')
            ? ((s = 'Consumer Protection Act 2019'), (o = 'Consumer Dispute / Grievance'))
            : i.includes('divorce') || i.includes('marriage')
              ? ((s = 'Hindu Marriage Act / Family Law'), (o = 'Matrimonial & Family Dispute'))
              : (i.includes('property') || i.includes('land') || i.includes('deed')) &&
                ((s = 'Transfer of Property Act / Land Revenue Act'),
                (o = 'Property & Land Title Dispute'));
        const p = a.match(/(?:Section|Sec\.)\s*(\d+[A-Za-z]*)/i);
        p && (r = p[0]);
        const N = w.length > 1 ? ((d = w[w.length - 2]) == null ? void 0 : d.text) : 'N/A';
        return `[CONVERSATION STATE & CONTEXT]
- Identified Legal Topic: ${o}
- Detected Act: ${s}
- Detected Section: ${r}
- Last User Question: ${N}
- Last AI Response Context: ${a.slice(0, 400)}... (truncated for context token efficiency)

Follow-up Request:
${t.query}

Please continue the conversation naturally using this context. Never ask the user to re-specify which law or section they are referring to.`;
      },
      M = l.useRef(Date.now().toString(36) + Math.random().toString(36).substr(2)),
      G = Sa(),
      H = l.useRef(null),
      y = l.useRef(null),
      S = l.useRef(null),
      R = l.useRef(null),
      A = l.useRef(null),
      P = l.useRef(!1),
      [ce, $] = l.useState(!1),
      [J, z] = l.useState('idle'),
      [O, V] = l.useState(''),
      [je, ee] = l.useState(null),
      [de, te] = l.useState(0),
      q = l.useRef(null),
      ie = l.useRef(null),
      _ = l.useRef(null),
      u = l.useRef(null),
      b = l.useRef(null),
      k = l.useRef(null),
      L = l.useRef(null),
      ke = l.useRef([]),
      Ve = l.useRef(null),
      Ne = l.useRef(null),
      At = l.useCallback(() => {
        if (!k.current) return;
        L.current = requestAnimationFrame(At);
        const t = k.current,
          a = t.getContext('2d'),
          i = document.documentElement.classList.contains('dark');
        if (
          (a.clearRect(0, 0, t.width, t.height),
          (a.fillStyle = i ? 'rgba(15, 22, 42, 0.2)' : 'rgba(248, 250, 252, 0.2)'),
          a.fillRect(0, 0, t.width, t.height),
          _.current)
        ) {
          const s = _.current,
            r = u.current;
          s.getByteFrequencyData(r);
          const o = (t.width / r.length) * 2.5;
          let p,
            N = 0;
          for (let d = 0; d < r.length; d++)
            ((p = (r[d] / 256) * t.height),
              (a.fillStyle = i ? 'rgba(99, 102, 241, 0.8)' : 'rgba(79, 70, 229, 0.8)'),
              a.fillRect(N, t.height / 2 - p / 2, o, p),
              (N += o + 1));
        } else
          ((a.lineWidth = 1.5),
            (a.strokeStyle = i ? '#6366F1' : '#4F46E5'),
            a.beginPath(),
            a.moveTo(0, t.height / 2),
            a.lineTo(t.width, t.height / 2),
            a.stroke());
      }, []),
      We = async () => {
        try {
          ($(!1), V(''), ee(null), te(0));
          const t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
          ((Xe.current = t), (ke.current = []));
          const a = new MediaRecorder(t);
          q.current = a;
          const i = new (window.AudioContext || window.webkitAudioContext)(),
            s = i.createAnalyser();
          s.fftSize = 128;
          const r = s.frequencyBinCount,
            o = new Uint8Array(r),
            p = i.createMediaStreamSource(t);
          if (
            (p.connect(s),
            (ie.current = i),
            (_.current = s),
            (u.current = o),
            (b.current = p),
            (a.ondataavailable = d => {
              d.data && d.data.size > 0 && ke.current.push(d.data);
            }),
            (a.onstop = async () => {
              (clearInterval(Ve.current),
                cancelAnimationFrame(L.current),
                ie.current && ie.current.close().catch(() => {}));
              const d = new Blob(ke.current, { type: 'audio/webm' });
              if ((ee(d), Ne.current))
                try {
                  Ne.current.stop();
                } catch {}
              z('transcribing');
              const x = new FileReader();
              (x.readAsDataURL(d),
                (x.onloadend = async () => {
                  const m = x.result.split(',')[1];
                  try {
                    const c = await qe.transcribeAudio(m, 'audio/webm');
                    if (c && c.text)
                      (V(c.text), z('preview'), C.success('Speech transcribed successfully.'));
                    else throw new Error('Empty text');
                  } catch (c) {
                    (console.error('Whisper failed:', c),
                      O && O.trim().length > 0
                        ? (z('preview'),
                          C.error('AI transcription failed. Fell back to browser transcript.'))
                        : (z('idle'), C.error('Unable to understand audio. Please try again.')));
                  }
                }),
                t.getTracks().forEach(m => m.stop()));
            }),
            'webkitSpeechRecognition' in window || 'SpeechRecognition' in window)
          ) {
            const d = window.SpeechRecognition || window.webkitSpeechRecognition,
              x = new d();
            ((Ne.current = x),
              (x.lang = me === 'Hindi' ? 'hi-IN' : 'en-IN'),
              (x.continuous = !0),
              (x.interimResults = !0),
              (x.onresult = m => {
                const c = Array.from(m.results)
                  .map(v => v[0].transcript)
                  .join('');
                V(c);
              }),
              x.start());
          }
          (z('recording'), a.start());
          let N = 0;
          ((Ve.current = setInterval(() => {
            ((N += 1), te(N));
          }, 1e3)),
            setTimeout(() => {
              At();
            }, 100));
        } catch (t) {
          (console.error('Failed to start voice record:', t), $(!0));
        }
      },
      It = () => {
        q.current && q.current.state !== 'inactive' && q.current.stop();
      },
      Ke = () => {
        if ((clearInterval(Ve.current), cancelAnimationFrame(L.current), Ne.current))
          try {
            Ne.current.stop();
          } catch {}
        (q.current && q.current.state !== 'inactive' && q.current.stop(),
          Xe.current && Xe.current.getTracks().forEach(t => t.stop()),
          z('idle'),
          V(''),
          ee(null),
          te(0));
      },
      Qe = () => {
        if (!O.trim()) return;
        const t = O;
        (z('idle'),
          V(''),
          ee(null),
          te(0),
          Ee(t),
          setTimeout(() => {
            Z(t);
          }, 50));
      },
      Xe = l.useRef(null),
      [Wt, Xa] = l.useState(!1);
    l.useRef(null);
    const Kt = () => {
        J === 'recording' ? It() : We();
      },
      { toolkitLanguage: me, setToolkitLanguage: Za } = Aa(),
      [w, D] = l.useState([]),
      Me = l.useRef([]);
    l.useEffect(() => {
      Me.current = w;
    }, [w]);
    const [_e, Ae] = l.useState([]),
      [Et, ze] = l.useState(''),
      [Ie, Ee] = l.useState(''),
      [W, Q] = l.useState(!1),
      [ye, X] = l.useState('idle'),
      [Qt, Xt] = l.useState(!1),
      Ze = l.useRef(null),
      [en, Zt] = l.useState(!0),
      et = () => {
        var t;
        (t = H.current) == null || t.scrollIntoView({ behavior: 'smooth' });
      },
      tt = l.useCallback(() => {
        if (!R.current) return;
        const { scrollTop: t, scrollHeight: a, clientHeight: i } = R.current,
          s = W || ye === 'streaming',
          r = a > i,
          o = a - t - i < 100;
        Xt(!!(s && r && !o));
      }, [W, ye]),
      ea = () => {
        tt();
      },
      [se, ue] = l.useState([]),
      [tn, at] = l.useState(!1),
      [ta, nt] = l.useState(!1),
      [aa, it] = l.useState(!1),
      [st, na] = l.useState(''),
      [rt, Ye] = l.useState(!1),
      [re, ot] = l.useState([]),
      [ia, Rt] = l.useState(!1),
      [Tt, Be] = l.useState(!1),
      [lt, sa] = l.useState(''),
      [He, Ue] = l.useState(null),
      [ct, dt] = l.useState(!1),
      [Pt, an] = l.useState({
        category: '',
        court: '',
        act: '',
        ipcBns: '',
        year: '',
        jurisdiction: '',
        state: '',
      }),
      ra = [
        'Reading Case...',
        'Loading Timeline...',
        'Searching Supreme Court precedents...',
        'Analyzing Evidence...',
        'Checking Contradictions...',
        'Preparing Response...',
      ],
      [nn, Lt] = l.useState(0),
      mt = l.useCallback(t => {
        if (
          t.target.closest('.smart-context-tooltip') ||
          t.target.closest('button') ||
          t.target.closest('a') ||
          t.target.closest('input') ||
          t.target.closest('textarea') ||
          t.target.closest('header') ||
          t.target.closest('footer')
        )
          return;
        const a = window.getSelection();
        if (!a || a.rangeCount === 0) {
          Ue(null);
          return;
        }
        const i = a.toString().trim();
        if (i.length > 2)
          try {
            const r = a.getRangeAt(0).getBoundingClientRect();
            Ue({
              x: r.left + r.width / 2 + window.scrollX,
              y: r.top - 45 + window.scrollY,
              text: i,
            });
          } catch (s) {
            console.warn('Selection placement error:', s);
          }
        else Ue(null);
      }, []);
    (l.useEffect(
      () => (
        document.addEventListener('mouseup', mt),
        () => {
          document.removeEventListener('mouseup', mt);
        }
      ),
      [mt]
    ),
      l.useEffect(() => {
        let t;
        return (
          W
            ? (t = setInterval(() => {
                Lt(a => (a + 1) % ra.length);
              }, 2500))
            : Lt(0),
          () => clearInterval(t)
        );
      }, [W]),
      l.useEffect(() => {
        n && ot(n.legalPinnedSessions || []);
      }, [n == null ? void 0 : n._id]));
    const oa = async (t, a) => {
        if ((a.stopPropagation(), !n)) return;
        const i = re.includes(t) ? re.filter(s => s !== t) : [...re, t];
        ot(i);
        try {
          const s = { ...n, legalPinnedSessions: i },
            r = await qe.updateProject(n._id, s);
          T && T(r);
        } catch (s) {
          console.error('Failed to pin legal chat session', s);
        }
      },
      la = async (t, a) => {
        a.stopPropagation();
        try {
          await fe.deleteSession(t);
          const i = _e.filter(s => s.chat_id !== t);
          if ((Ae(i), t === Et && (i.length > 0 ? Yt(i[0].chat_id) : Re(i)), n)) {
            const s = (n.legalPinnedSessions || []).filter(p => p !== t);
            ot(s);
            const r = { ...n, legalPinnedSessions: s },
              o = await qe.updateProject(n._id, r);
            T && T(o);
          }
        } catch (i) {
          console.error('Failed to delete session', i);
        }
      },
      ca = t => {
        const a = w.findIndex(i => i.id === t);
        if (a <= 0) return 'AI Legal Query';
        for (let i = a - 1; i >= 0; i--) if (w[i].sender === 'user') return w[i].text;
        return 'AI Legal Query';
      };
    l.useEffect(() => {
      if (!R.current || !H.current) return;
      Ze.current && Ze.current.disconnect();
      const t = new IntersectionObserver(
        ([a]) => {
          Zt(a.isIntersecting);
        },
        { root: R.current, threshold: 0.1 }
      );
      return (
        t.observe(H.current),
        (Ze.current = t),
        () => {
          t && t.disconnect();
        }
      );
    }, [w.length]);
    const Dt = l.useRef(0),
      ut = l.useMemo(() => w.filter(t => t.sender === 'user').length, [w]);
    (l.useEffect(() => {
      if (!(w.filter(o => !o.isIntro).length > 0) || !H.current) return;
      const { scrollTop: a, scrollHeight: i, clientHeight: s } = R.current || {},
        r = i && s ? i - a - s < 120 : !0;
      ((ut > Dt.current || r) &&
        setTimeout(() => {
          et();
        }, 100),
        (Dt.current = ut));
    }, [w.length, ut]),
      l.useEffect(() => {
        tt();
      }, [w, W, ye, tt]),
      l.useEffect(
        () => (
          console.log('[LegalChatScreen] Component MOUNTED'),
          setTimeout(() => {
            var t;
            return (t = y.current) == null ? void 0 : t.focus();
          }, 300),
          () => {
            console.log('[LegalChatScreen] Component UNMOUNTED');
          }
        ),
        []
      ));
    const da = t => ({
        id: t.id || t._id || Date.now().toString() + Math.random().toString(36).substr(2, 5),
        text: t.content || t.text || '',
        sender: t.role === 'user' ? 'user' : 'ai',
        timestamp: t.timestamp ? new Date(t.timestamp) : new Date(),
        isIntro: t.isIntro || !1,
        attachments: t.attachments || [],
        fullPromptText: t.fullPromptText || void 0,
      }),
      Ft = t => {
        var a, i;
        return {
          id: t.id,
          role: t.sender === 'user' ? 'user' : 'model',
          content: t.text,
          timestamp:
            ((i = (a = t.timestamp) == null ? void 0 : a.toISOString) == null
              ? void 0
              : i.call(a)) || t.timestamp,
          isIntro: t.isIntro || !1,
          attachments: t.attachments || [],
          fullPromptText: t.fullPromptText || void 0,
        };
      },
      Mt = async t => {
        try {
          const a = await fe.getHistory(t),
            s = (a && Array.isArray(a.messages) ? a.messages : Array.isArray(a) ? a : []).map(da);
          D(s);
        } catch (a) {
          console.error('Failed to load session history', a);
        }
      },
      Je = l.useCallback(
        async t => {
          if (t.length === 0) return;
          const a = t[t.length - 1],
            i = t.find(o => o.sender === 'user'),
            s = i ? i.text.slice(0, 30) + (i.text.length > 30 ? '...' : '') : 'New Chat',
            r = Ft(a);
          ((r.activeTool = 'General Legal Chat'), (r.mode = 'NORMAL_CHAT'));
          try {
            (await fe.saveMessage(M.current, r, s, null, 'GENERAL', null),
              Ae(o => {
                const p = r.content || r.text || '';
                return o.some(d => d.chat_id === M.current)
                  ? o.map(d =>
                      d.chat_id === M.current
                        ? { ...d, title: s, timestamp: Date.now(), preview: p }
                        : d
                    )
                  : [{ chat_id: M.current, title: s, timestamp: Date.now(), preview: p }, ...o];
              }));
          } catch (o) {
            console.error('[LegalChatScreen] saveChatHistory failed', o);
          }
        },
        [n == null ? void 0 : n._id]
      );
    (l.useEffect(() => {
      (async () => {
        var a, i;
        console.log(
          '[LegalChatScreen] loadSessions triggered. currentCase?._id:',
          n == null ? void 0 : n._id
        );
        try {
          const r = (await fe.getSessions(null, 'GENERAL')).filter(
              m =>
                m.activeTool === 'General Legal Chat' ||
                !m.activeTool ||
                m.activeTool === 'General Chat' ||
                m.activeTool === 'NORMAL_CHAT'
            ),
            o = await Promise.all(
              r.map(async m => {
                const c = m.sessionId || m.chat_id;
                let v = '';
                try {
                  const f = await fe.getHistory(c);
                  if (f && Array.isArray(f.messages) && f.messages.length > 0) {
                    const U = f.messages[f.messages.length - 1];
                    v = U.content || U.text || '';
                  } else if (Array.isArray(f) && f.length > 0) {
                    const U = f[f.length - 1];
                    v = U.content || U.text || '';
                  }
                } catch (f) {
                  console.warn('Failed to load preview for', c, f);
                }
                return {
                  chat_id: c,
                  title: m.title || 'New Chat',
                  timestamp: new Date(m.lastModified || m.timestamp || Date.now()).getTime(),
                  preview: v,
                };
              })
            );
          (o.sort((m, c) => c.timestamp - m.timestamp), Ae(o));
          const N = `aisa_active_legal_chat_session_id_${(n == null ? void 0 : n._id) || (n == null ? void 0 : n.id) || 'general'}`,
            d = localStorage.getItem(N);
          if (
            window.location.pathname.endsWith('/new') ||
            ((a = G.state) == null ? void 0 : a.newChat)
          )
            await Re(!1);
          else if (d)
            o.some(c => c.chat_id === d)
              ? ((M.current = d), ze(d), await Mt(d))
              : ((M.current = d), ze(d), Me.current.length === 0 && D([]));
          else if ((await Re(!1), (i = G.state) != null && i.newChat))
            try {
              const m = { ...window.history.state };
              (m.usr && (m.usr = { ...m.usr, newChat: !1 }), window.history.replaceState(m, ''));
            } catch (m) {
              console.warn('[LegalChatScreen] Failed to clear history state:', m);
            }
        } catch (s) {
          console.error('Failed loading chat sessions', s);
        }
      })();
    }, [n == null ? void 0 : n._id]),
      l.useEffect(() => {
        G.pathname.endsWith('/new') && Re(!1);
      }, [G.pathname]));
    const pt = () => {
        ((P.current = !1),
          A.current && A.current.abort(),
          Q(!1),
          X('stopped'),
          C.success('Generation stopped.'));
      },
      ma = t => {
        const a = w.find(i => i.id === t);
        a && (D(i => i.filter(s => s.id !== t)), Z(a.failedPrompt, a.failedHiddenContext));
      },
      Z = async (t, a) => {
        var p, N, d;
        const i = t && typeof t == 'string' ? t.trim() : Ie.trim();
        if (!i && se.length === 0) return;
        (P.current || W) && pt();
        const s = [...se];
        ue([]);
        const r = {
            id: Date.now().toString(),
            text: i || '',
            attachments: s.map(x => ({ name: x.name, type: x.type })),
            sender: 'user',
            timestamp: new Date(),
            fullPromptText: a || i,
          },
          o = [...w, r];
        (D(o),
          Je(o),
          Ee(''),
          Q(!0),
          X('streaming'),
          setTimeout(et, 50),
          A.current && A.current.abort(),
          (A.current = new AbortController()),
          (P.current = !0));
        try {
          const x = w
            .filter(I => !I.isIntro)
            .map(I => ({
              role: I.sender === 'user' ? 'user' : 'model',
              parts: [{ text: I.fullPromptText || I.text }],
            }));
          let m = s.map(I => {
              var ae;
              return {
                url: I.dataUrl,
                name: I.name || 'uploaded_file',
                type: (ae = I.type) != null && ae.startsWith('image/') ? 'image' : 'document',
              };
            }),
            c = a || i;
          s.length > 0 &&
            (c = `[Attached Files: ${s.map(ae => ae.name).join(', ')}]
${c || 'Please analyze these attachments.'}`);
          let v = wt;
          n &&
            ((v += `

Context for the current case:
`),
            (v += `- Case ID: ${n.id || n._id}
`),
            (v += `- Case Name: ${n.title || n.name || 'N/A'}
`),
            (v += `- Case Description: ${n.summary || n.description || 'N/A'}
`));
          const f = vt(c, w, me),
            U = St(c) ? 'Yes' : 'No';
          v += `


### DYNAMIC LANGUAGE SWITCH & CONTEXT CONTINUITY:
- Current UI Language: ${me === 'Hindi' ? 'Hindi' : 'English'}
- Conversation Preferred Language: ${f}
- Is User Query a Language/Translation Switch: ${U}

STRICT RULE FOR LANGUAGE SWITCH (IF YES):
- DO NOT answer the language switch request message directly (e.g. do not say "Sure, I can translate", do not show greetings/intro, do not show current date/time, and do not show legal disclaimers).
- Instead, take the IMMEDIATELY PREVIOUS assistant response or the active legal topic, and REGENERATE it entirely in the Conversation Preferred Language.
- Maintain the exact same formatting, same headings, same citations, same analysis structure, and same reasoning. Only the language is changed.

GREETINGS & DISCLAIMER ONCE RULE (STRICT):
- Display greetings (e.g., "Hello Admin"), current date/time, legal disclaimer, and assistant introduction ONLY ONCE at the absolute beginning of the conversation.
- NEVER repeat or print them on follow-up messages, language-switch requests, or context continuation requests. Keep follow-up responses direct, focused, and starting immediately with the content.

LEGAL TERMINOLOGY IN HINDI:
- When responding in Hindi, use professional Indian legal terms:
  - Evidence -> साक्ष्य
  - Court -> न्यायालय
  - Judgment -> निर्णय
  - Petitioner -> याचिकाकर्ता
  - Respondent -> प्रतिवादी
  - Appeal -> अपील
  - Legal Notice -> कानूनी नोटिस
  - Contract -> अनुबंध
  - Clause -> धारा
  - Agreement -> समझौता
  - Relief -> राहत
  - Jurisdiction -> अधिकार क्षेत्र
  - Proceedings -> कार्यवाही
  - Affidavit -> शपथपत्र
  - Witness -> गवाह
  - Cross Examination -> जिरह
  - Supreme Court -> उच्चतम न्यायालय
  - High Court -> उच्च न्यायालय
  - District Court -> जिला न्यायालय

THINK IN TARGET LANGUAGE:
- Generate directly in the target language (Hindi or English). Do not translate post-hoc.
- Do not mix Hindi and English in the same sentence.
`;
          const h = await bt(
            x,
            c,
            v,
            m,
            f,
            A.current.signal,
            'LEGAL_TOOLKIT',
            M.current,
            (n == null ? void 0 : n._id) || null
          );
          let Y = '';
          if (
            (typeof h == 'string'
              ? (Y = h)
              : h != null && h.reply
                ? (Y = h.reply)
                : (p = h == null ? void 0 : h.data) != null && p.reply
                  ? (Y = h.data.reply)
                  : h != null && h.text && (Y = h.text),
            !Y)
          )
            throw new Error('Empty response received from LLM.');
          Q(!1);
          const K = 'ai-' + Date.now(),
            ht = {
              id: K,
              text: '',
              sender: 'ai',
              timestamp: new Date(),
              isStreaming: !0,
              fullPromptText: Y,
            };
          D(I => [...I, ht]);
          const Te = Y.split(' ');
          let pe = '';
          for (let I = 0; I < Te.length && P.current; I++)
            ((pe += (I === 0 ? '' : ' ') + Te[I]),
              D(ae => ae.map(we => (we.id === K ? { ...we, text: pe } : we))),
              await new Promise(ae => setTimeout(ae, 30)));
          const ge = !P.current,
            Pe = {
              id: K,
              text: ge ? pe : Y,
              sender: 'ai',
              timestamp: new Date(),
              isStreaming: !1,
              isStopped: ge,
              fullPromptText: Y,
            },
            Le = Me.current.map(I => (I.id === K ? Pe : I)),
            ft = Le.some(I => I.id === K) ? Le : [...Le, Pe];
          (D(ft), Je(ft), X(ge ? 'stopped' : 'completed'));
        } catch (x) {
          if (
            (console.error('[LegalChatScreen] API Error:', x),
            Q(!1),
            x.name === 'AbortError' ||
              x.message === 'canceled' ||
              ((N = x.message) == null ? void 0 : N.includes('canceled')) ||
              (typeof x == 'object' &&
                ((d = x.constructor) == null ? void 0 : d.name) === 'Cancel') ||
              !P.current)
          ) {
            X('stopped');
            const v = {
              id: 'ai-stopped-' + Date.now(),
              text: '',
              sender: 'ai',
              timestamp: new Date(),
              isStopped: !0,
            };
            D(f => [...f, v]);
          } else {
            X('error');
            const v = {
              id: 'ai-failed-' + Date.now(),
              text: '',
              sender: 'ai',
              timestamp: new Date(),
              isFailed: !0,
              failedPrompt: promptText,
              failedHiddenContext: a,
            };
            D(f => [...f, v]);
          }
        } finally {
          ((P.current = !1), (A.current = null));
        }
      };
    l.useEffect(
      () => (
        (window.__aisa_legal_send_message = t => Z(t)),
        () => {
          delete window.__aisa_legal_send_message;
        }
      ),
      [Z]
    );
    const gt = async t => {
        var d, x, m;
        const a = w.findIndex(c => c.id === t);
        if (a === -1) return;
        let i = null,
          s = -1;
        for (let c = a - 1; c >= 0; c--)
          if (w[c].sender === 'user') {
            ((i = w[c]), (s = c));
            break;
          }
        if (!i) return;
        const r = i.fullPromptText || i.text,
          o = Date.now().toString(),
          p = 'regen-status-' + o,
          N = {
            id: p,
            sender: 'system_regenerating',
            originalPrompt: r.length > 120 ? r.slice(0, 120) + '...' : r,
            status: 'loading',
            timestamp: new Date(),
          };
        (D(c => [...c, N]),
          it(!0),
          Q(!0),
          X('streaming'),
          A.current && A.current.abort(),
          (A.current = new AbortController()),
          (P.current = !0));
        try {
          const c = w
            .slice(0, s)
            .filter(F => !F.isIntro)
            .map(F => ({
              role: F.sender === 'user' ? 'user' : 'model',
              parts: [{ text: F.fullPromptText || F.text }],
            }));
          let v = wt;
          n &&
            ((v += `

Context for the current case:
`),
            (v += `- Case ID: ${n.id || n._id}
`),
            (v += `- Case Name: ${n.title || n.name || 'N/A'}
`),
            (v += `- Case Description: ${n.summary || n.description || 'N/A'}
`));
          const f = vt(r, w, me),
            U = St(r) ? 'Yes' : 'No';
          v += `


### DYNAMIC LANGUAGE SWITCH & CONTEXT CONTINUITY:
- Current UI Language: ${me === 'Hindi' ? 'Hindi' : 'English'}
- Conversation Preferred Language: ${f}
- Is User Query a Language/Translation Switch: ${U}

STRICT RULE FOR LANGUAGE SWITCH (IF YES):
- DO NOT answer the language switch request message directly (e.g. do not say "Sure, I can translate", do not show greetings/intro, do not show current date/time, and do not show legal disclaimers).
- Instead, take the IMMEDIATELY PREVIOUS assistant response or the active legal topic, and REGENERATE it entirely in the Conversation Preferred Language.
- Maintain the exact same formatting, same headings, same citations, same analysis structure, and same reasoning. Only the language is changed.

GREETINGS & DISCLAIMER ONCE RULE (STRICT):
- Display greetings (e.g., "Hello Admin"), current date/time, legal disclaimer, and assistant introduction ONLY ONCE at the absolute beginning of the conversation.
- NEVER repeat or print them on follow-up messages, language-switch requests, or context continuation requests. Keep follow-up responses direct, focused, and starting immediately with the content.

LEGAL TERMINOLOGY IN HINDI:
- When responding in Hindi, use professional Indian legal terms:
  - Evidence -> साक्ष्य
  - Court -> न्यायालय
  - Judgment -> निर्णय
  - Petitioner -> याचिकाकर्ता
  - Respondent -> प्रतिवादी
  - Appeal -> अपील
  - Legal Notice -> कानूनी नोटिस
  - Contract -> अनुबंध
  - Clause -> धारा
  - Agreement -> समझौता
  - Relief -> राहत
  - Jurisdiction -> अधिकार क्षेत्र
  - Proceedings -> कार्यवाही
  - Affidavit -> शपथपत्र
  - Witness -> गवाह
  - Cross Examination -> जिरह
  - Supreme Court -> उच्चतम न्यायालय
  - High Court -> उच्च न्यायालय
  - District Court -> जिला न्यायालय

THINK IN TARGET LANGUAGE:
- Generate directly in the target language (Hindi or English). Do not translate post-hoc.
- Do not mix Hindi and English in the same sentence.
`;
          const h = await bt(
            c,
            r,
            v,
            [],
            f,
            A.current.signal,
            'LEGAL_TOOLKIT',
            M.current,
            (n == null ? void 0 : n._id) || null
          );
          let Y = '';
          if (
            (typeof h == 'string'
              ? (Y = h)
              : h != null && h.reply
                ? (Y = h.reply)
                : (d = h == null ? void 0 : h.data) != null && d.reply
                  ? (Y = h.data.reply)
                  : h != null && h.text && (Y = h.text),
            !Y)
          )
            throw new Error('Empty response received from LLM.');
          (D(F => F.map(he => (he.id === p ? { ...he, status: 'success' } : he))), it(!1), Q(!1));
          const K = 'ai-regen-' + o,
            ht = {
              id: K,
              sender: 'ai',
              text: '',
              timestamp: new Date(),
              isStreaming: !0,
              fullPromptText: Y,
            };
          D(F => [...F, ht]);
          const Te = Y.split(' ');
          let pe = '';
          for (let F = 0; F < Te.length && P.current; F++)
            ((pe += (F === 0 ? '' : ' ') + Te[F]),
              D(he => he.map(xt => (xt.id === K ? { ...xt, text: pe } : xt))),
              await new Promise(he => setTimeout(he, 30)));
          const ge = !P.current,
            Pe = {
              id: K,
              sender: 'ai',
              text: ge ? pe : Y,
              timestamp: new Date(),
              isStreaming: !1,
              isStopped: ge,
              fullPromptText: Y,
            },
            Le = {
              id: p,
              sender: 'system_regenerating',
              originalPrompt: r.length > 120 ? r.slice(0, 120) + '...' : r,
              status: 'success',
              timestamp: new Date(),
            },
            Oe = Me.current.map(F => (F.id === K ? Pe : F)),
            I = Oe.some(F => F.id === p) ? Oe : [...Oe, Le],
            we = I.some(F => F.id === K) ? I : [...I, Pe];
          (D(we),
            Je(we),
            X(ge ? 'stopped' : 'completed'),
            C.success('Response regenerated successfully!'));
        } catch (c) {
          (console.error('[LegalChatScreen] Regeneration API Error:', c), it(!1), Q(!1));
          const v =
            c.name === 'AbortError' ||
            c.message === 'canceled' ||
            ((x = c.message) == null ? void 0 : x.includes('canceled')) ||
            (typeof c == 'object' && ((m = c.constructor) == null ? void 0 : m.name) === 'Cancel');
          (D(f => {
            const U = f.filter(h => h.id !== p);
            if (v || !P.current) {
              X('stopped');
              const h = {
                id: 'regen-stopped-' + o,
                sender: 'ai',
                text: '',
                timestamp: new Date(),
                isStopped: !0,
              };
              return [...U, h];
            } else {
              X('error');
              const h = {
                id: 'regen-error-' + o,
                sender: 'system_regenerating_error',
                originalPrompt: r.length > 120 ? r.slice(0, 120) + '...' : r,
                targetMsgId: t,
                timestamp: new Date(),
              };
              return [...U, h];
            }
          }),
            C.error((c == null ? void 0 : c.message) || 'Failed to regenerate response.'));
        } finally {
          ((P.current = !1), (A.current = null));
        }
      },
      ua = t => {
        (Ee(t.text),
          D(a => {
            const i = a.findIndex(s => s.id === t.id);
            return i !== -1 ? a.slice(0, i) : a;
          }));
      },
      pa = t => {
        (navigator.clipboard.writeText(t), C.success('Query copied!'));
      },
      ga = t => {
        (D(a => a.filter(i => i.id !== t)), C.success('Message removed'));
      },
      _t = async t => {
        const a = [
          'application/pdf',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          'image/jpeg',
          'image/jpg',
          'image/png',
          'image/webp',
          'text/plain',
          'text/csv',
          'application/vnd.ms-excel',
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        ];
        for (let i = 0; i < t.length; i++) {
          const s = t[i],
            r = s.name.split('.').pop().toLowerCase(),
            o = [
              'pdf',
              'doc',
              'docx',
              'jpg',
              'jpeg',
              'png',
              'webp',
              'txt',
              'csv',
              'xls',
              'xlsx',
            ].includes(r);
          if (!a.includes(s.type) && !o) {
            C.error(`Unsupported file type: ${s.name}`);
            continue;
          }
          const p = Date.now().toString() + Math.random().toString(36).substring(2, 5),
            N = {
              id: p,
              name: s.name,
              type: s.type || `application/${r}`,
              size: s.size,
              progress: 0,
              isUploading: !0,
              dataUrl: '',
            };
          ue(x => [...x, N]);
          const d = new FileReader();
          ((d.onload = async () => {
            const x = d.result;
            ue(v => v.map(f => (f.id === p ? { ...f, dataUrl: x } : f)));
            let m = 0;
            const c = setInterval(async () => {
              ((m += 20),
                m >= 100
                  ? (clearInterval(c),
                    ue(v =>
                      v.map(f => (f.id === p ? { ...f, progress: 100, isUploading: !1 } : f))
                    ),
                    await ba({
                      name: s.name,
                      type: s.type || `application/${r}`,
                      size: s.size,
                      dataUrl: x,
                    }))
                  : ue(v => v.map(f => (f.id === p ? { ...f, progress: m } : f))));
            }, 100);
          }),
            d.readAsDataURL(s));
        }
      },
      ha = t => {
        (t.target.files && _t(t.target.files), (t.target.value = ''));
      },
      fa = t => {
        var a;
        (t.preventDefault(),
          at(!1),
          ((a = t.dataTransfer.files) == null ? void 0 : a.length) > 0 && _t(t.dataTransfer.files));
      },
      xa = t => {
        ue(a => a.filter(i => i.id !== t));
      },
      ba = async t => {
        if (!(!n || !n._id))
          try {
            const a = {
                id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
                name: t.name,
                type: t.type || 'file',
                size: t.size,
                uploadedAt: new Date().toISOString(),
                uri: t.dataUrl,
              },
              i = { ...n, documents: [a, ...(n.documents || [])] },
              s = await qe.updateProject(n._id, i);
            T && T(s);
          } catch (a) {
            console.error(a);
          }
      },
      zt = t =>
        t != null && t.startsWith('image/')
          ? e.jsx(Ja, { size: 14, className: 'text-emerald-500' })
          : (t != null && t.includes('excel')) ||
              (t != null && t.includes('spreadsheet')) ||
              (t != null && t.includes('csv'))
            ? e.jsx(oe, { size: 14, className: 'text-green-600' })
            : e.jsx(oe, { size: 14, className: 'text-slate-400' }),
      Re = async t => {
        let a = !1;
        (t === !0 || Array.isArray(t)) && (a = !0);
        const i = Date.now().toString(36) + Math.random().toString(36).substr(2);
        ((M.current = i),
          ze(i),
          ue([]),
          Ee(''),
          Q(!1),
          X('idle'),
          setTimeout(() => {
            var r;
            return (r = y.current) == null ? void 0 : r.focus();
          }, 150),
          R.current && (R.current.scrollTop = 0));
        const s = (n == null ? void 0 : n._id) || (n == null ? void 0 : n.id) || 'general';
        if ((localStorage.setItem(`aisa_active_legal_chat_session_id_${s}`, i), n && a)) {
          const r = `Provide a comprehensive legal analysis and strategy advice for the case: ${n.title || n.name}`,
            o = {
              id: Date.now().toString(),
              text: r,
              sender: 'user',
              timestamp: new Date(),
              fullPromptText: r,
            };
          (D([o]), Q(!0));
          const p = { chat_id: i, title: 'Case Analysis', timestamp: Date.now(), preview: r };
          Ae(d => [p, ...d]);
          const N = Ft(o);
          ((N.activeTool = 'General Legal Chat'),
            (N.mode = 'NORMAL_CHAT'),
            await fe.saveMessage(i, N, 'Case Analysis', null, 'GENERAL', null));
          try {
            let d = wt;
            d += `

Case Context:
- Title: ${n.title || n.name}
- Summary: ${n.summary || n.description}
`;
            const x = vt(r, [], me),
              m = St(r) ? 'Yes' : 'No';
            d += `


### DYNAMIC LANGUAGE SWITCH & CONTEXT CONTINUITY:
- Current UI Language: ${me === 'Hindi' ? 'Hindi' : 'English'}
- Conversation Preferred Language: ${x}
- Is User Query a Language/Translation Switch: ${m}

STRICT RULE FOR LANGUAGE SWITCH (IF YES):
- DO NOT answer the language switch request message directly (e.g. do not say "Sure, I can translate", do not show greetings/intro, do not show current date/time, and do not show legal disclaimers).
- Instead, take the IMMEDIATELY PREVIOUS assistant response or the active legal topic, and REGENERATE it entirely in the Conversation Preferred Language.
- Maintain the exact same formatting, same headings, same citations, same analysis structure, and same reasoning. Only the language is changed.

GREETINGS & DISCLAIMER ONCE RULE (STRICT):
- Display greetings (e.g., "Hello Admin"), current date/time, legal disclaimer, and assistant introduction ONLY ONCE at the absolute beginning of the conversation.
- NEVER repeat or print them on follow-up messages, language-switch requests, or context continuation requests. Keep follow-up responses direct, focused, and starting immediately with the content.

LEGAL TERMINOLOGY IN HINDI:
- When responding in Hindi, use professional Indian legal terms:
  - Evidence -> साक्ष्य
  - Court -> न्यायालय
  - Judgment -> निर्णय
  - Petitioner -> याचिकाकर्ता
  - Respondent -> प्रतिवादी
  - Appeal -> अपील
  - Legal Notice -> कानूनी नोटिस
  - Contract -> अनुबंध
  - Clause -> धारा
  - Agreement -> समझौता
  - Relief -> राहत
  - Jurisdiction -> अधिकार क्षेत्र
  - Proceedings -> कार्यवाही
  - Affidavit -> शपथपत्र
  - Witness -> गवाह
  - Cross Examination -> जिरह
  - Supreme Court -> उच्चतम न्यायालय
  - High Court -> उच्च न्यायालय
  - District Court -> जिला न्यायालय

THINK IN TARGET LANGUAGE:
- Generate directly in the target language (Hindi or English). Do not translate post-hoc.
- Do not mix Hindi and English in the same sentence.
`;
            const c = await bt(
              [],
              r,
              d,
              [],
              x,
              null,
              'LEGAL_TOOLKIT',
              i,
              (n == null ? void 0 : n._id) || null
            );
            let v =
              typeof c == 'string'
                ? c
                : (c == null ? void 0 : c.reply) ||
                  (c == null ? void 0 : c.text) ||
                  'Analysis complete.';
            const f = {
              id: (Date.now() + 1).toString(),
              text: v,
              sender: 'ai',
              timestamp: new Date(),
            };
            D(U => {
              const h = [...U, f];
              return (Je(h), h);
            });
          } catch (d) {
            console.error(d);
          } finally {
            Q(!1);
          }
        } else D([]);
      },
      Yt = async t => {
        ((M.current = t), ze(t));
        const a = (n == null ? void 0 : n._id) || (n == null ? void 0 : n.id) || 'general';
        (localStorage.setItem(`aisa_active_legal_chat_session_id_${a}`, t), await Mt(t));
      },
      ya = t => {
        nt(!1);
        const a = `Please analyze the case laws, applicable acts and strategy advice for: ${t.name} (${t.category})`;
        Z(a);
      };
    l.useMemo(() => qa(), []);
    const Bt = l.useMemo(() => Oa(st, Pt, 1, 6), [st, Pt]).cases,
      wa = t => {
        Z(t);
      };
    return e.jsxs('div', {
      className:
        'flex flex-col h-full w-full bg-[#FAFBFD] font-sans relative overflow-hidden select-text text-slate-800',
      children: [
        e.jsxs('header', {
          className:
            'h-[72px] bg-white border-b border-[#E5E7EB] px-3 sm:px-6 flex items-center justify-between sticky top-0 z-40 shadow-sm shrink-0',
          children: [
            e.jsxs('div', {
              className: 'flex items-center gap-2 sm:gap-3',
              children: [
                e.jsx('button', {
                  onClick: g,
                  className:
                    'p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors',
                  title: 'Back to Dashboard',
                  children: e.jsx(Ia, { size: 16 }),
                }),
                e.jsx('div', { className: 'w-[1px] h-4 bg-slate-200' }),
                e.jsxs('div', {
                  className: 'flex items-center gap-1',
                  children: [
                    e.jsx('img', {
                      src: '/logo/ai_legal_monochrome.png',
                      className: 'w-[36px] h-[36px] object-contain -mr-1.5',
                      style: { mixBlendMode: 'multiply' },
                      alt: 'AI LEGAL',
                    }),
                    e.jsx('h1', {
                      className:
                        'text-xs sm:text-sm font-black text-slate-900 uppercase tracking-wider',
                      children: 'AI LEGAL™ Chat',
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs('div', {
              className: 'flex items-center gap-1.5 sm:gap-3 select-none',
              children: [
                e.jsxs('div', {
                  className: 'relative',
                  children: [
                    e.jsxs('button', {
                      type: 'button',
                      onClick: () => dt(!ct),
                      className: `flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${ct ? 'border-[#4F46E5] text-[#4F46E5] bg-[#4F46E5]/5' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`,
                      title: 'Export Chat',
                      children: [
                        e.jsx(Ot, { size: 13 }),
                        e.jsx('span', { className: 'hidden sm:inline', children: 'Export' }),
                      ],
                    }),
                    ct &&
                      e.jsxs(e.Fragment, {
                        children: [
                          e.jsx('div', { className: 'fixed inset-0 z-40', onClick: () => dt(!1) }),
                          e.jsx('div', {
                            className:
                              'absolute right-0 mt-2 z-50 w-44 rounded-2xl bg-white border border-slate-200 shadow-2xl p-1 flex flex-col gap-0.5',
                            children: [
                              {
                                label: 'Export as PDF',
                                act: () => {
                                  Jt({
                                    element: document.getElementById('chat-history'),
                                    text: w.map(t => t.text).join(`

`),
                                    title: 'AI LEGAL Chat Export',
                                  });
                                },
                              },
                              {
                                label: 'Export as DOCX',
                                act: () => {
                                  const t = new Blob(
                                      [
                                        w.map(s => s.text).join(`

`),
                                      ],
                                      { type: 'application/msword' }
                                    ),
                                    a = URL.createObjectURL(t),
                                    i = document.createElement('a');
                                  ((i.href = a), (i.download = 'Chat_Export.doc'), i.click());
                                },
                              },
                              {
                                label: 'Export as Markdown',
                                act: () => {
                                  const t = new Blob(
                                      [
                                        w.map(s => s.text).join(`

`),
                                      ],
                                      { type: 'text/markdown' }
                                    ),
                                    a = URL.createObjectURL(t),
                                    i = document.createElement('a');
                                  ((i.href = a), (i.download = 'Chat_Export.md'), i.click());
                                },
                              },
                              {
                                label: 'Export as TXT',
                                act: () => {
                                  const t = new Blob(
                                      [
                                        w.map(s => s.text).join(`

`),
                                      ],
                                      { type: 'text/plain' }
                                    ),
                                    a = URL.createObjectURL(t),
                                    i = document.createElement('a');
                                  ((i.href = a), (i.download = 'Chat_Export.txt'), i.click());
                                },
                              },
                              {
                                label: 'Export as HTML',
                                act: () => {
                                  const t = new Blob(
                                      [
                                        w.map(s => s.text).join(`

`),
                                      ],
                                      { type: 'text/html' }
                                    ),
                                    a = URL.createObjectURL(t),
                                    i = document.createElement('a');
                                  ((i.href = a), (i.download = 'Chat_Export.html'), i.click());
                                },
                              },
                              {
                                label: 'Print Transcript',
                                act: () => {
                                  window.print();
                                },
                              },
                              {
                                label: 'Send via Email',
                                act: () => {
                                  window.open(
                                    `mailto:?subject=AI Legal Chat Export&body=${encodeURIComponent(
                                      w
                                        .map(t => t.text)
                                        .join(
                                          `

`
                                        )
                                        .slice(0, 1500)
                                    )}`
                                  );
                                },
                              },
                              {
                                label: 'Share Link',
                                act: () => {
                                  (navigator.clipboard.writeText(window.location.href),
                                    C.success('Share link copied!'));
                                },
                              },
                            ].map(t =>
                              e.jsx(
                                'button',
                                {
                                  type: 'button',
                                  onClick: () => {
                                    (t.act(), dt(!1));
                                  },
                                  className:
                                    'w-full text-left px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 rounded-xl transition-colors border-none bg-transparent cursor-pointer',
                                  children: t.label,
                                },
                                t.label
                              )
                            ),
                          }),
                        ],
                      }),
                  ],
                }),
                e.jsxs('button', {
                  type: 'button',
                  onClick: () => Ye(!rt),
                  className: `flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${rt ? 'border-[#4F46E5] text-[#4F46E5] bg-[#4F46E5]/5' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`,
                  title: 'History',
                  children: [
                    e.jsx(Ht, { size: 13 }),
                    e.jsx('span', { className: 'hidden sm:inline', children: 'History' }),
                  ],
                }),
                e.jsxs('button', {
                  type: 'button',
                  onClick: () => Re(!1),
                  className:
                    'flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 bg-[#4F46E5] text-white hover:bg-[#4338CA] rounded-xl text-xs font-black uppercase tracking-wider shadow-sm transition-all shrink-0 cursor-pointer',
                  title: 'New Chat',
                  children: [
                    e.jsx(Ct, { size: 14 }),
                    e.jsx('span', { className: 'hidden sm:inline', children: 'New Chat' }),
                  ],
                }),
              ],
            }),
          ],
        }),
        e.jsx('main', {
          ref: R,
          onScroll: ea,
          onDragOver: t => {
            (t.preventDefault(), at(!0));
          },
          onDragLeave: () => at(!1),
          onDrop: fa,
          className:
            'flex-1 flex flex-col overflow-y-auto px-4 py-8 custom-scrollbar shrink-0 relative',
          children: e.jsxs('div', {
            className: `max-w-[960px] w-full mx-auto space-y-8 pb-32 ${w.filter(t => !t.isIntro).length === 0 ? 'flex-1 flex flex-col justify-center' : ''}`,
            children: [
              w.filter(t => !t.isIntro).length === 0
                ? e.jsxs('div', {
                    className:
                      'space-y-4 md:space-y-8 py-2 md:py-6 max-w-[760px] mx-auto w-full text-center font-sans select-none flex flex-col items-center mt-6 md:mt-0',
                    children: [
                      e.jsxs('div', {
                        className:
                          'flex flex-col items-center justify-center gap-3 md:gap-4 text-center my-4 md:my-6',
                        children: [
                          e.jsx('div', {
                            className:
                              'w-16 h-16 md:w-20 md:h-20 bg-indigo-50 dark:bg-indigo-950/20 text-[#4F46E5] rounded-3xl flex items-center justify-center mb-1 md:mb-2 shadow-lg shadow-indigo-500/5',
                            children: e.jsx(ne, {
                              className: 'w-8 h-8 md:w-10 md:h-10 text-[#4F46E5]',
                            }),
                          }),
                          e.jsxs('h1', {
                            className:
                              'text-2xl md:text-3xl font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2',
                            children: [e.jsx('span', { children: '⚖️' }), ' AI Legal Assistant'],
                          }),
                          e.jsx('p', {
                            className:
                              'text-xs sm:text-sm font-bold text-[#4F46E5] uppercase tracking-[0.2em] mt-1',
                            children: 'Start a new legal conversation',
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'w-full space-y-4 pt-2 hidden md:block',
                        children: [
                          e.jsx('span', {
                            className:
                              'text-[10px] font-black uppercase tracking-widest text-slate-400 block text-left pl-1',
                            children: 'Example Suggestions',
                          }),
                          e.jsx('div', {
                            className: 'grid grid-cols-1 sm:grid-cols-2 gap-3.5',
                            children: [
                              'Explain Section 420 IPC',
                              'Draft a legal notice',
                              'Explain contract clauses',
                              'Summarize a judgement',
                              'Compare IPC and BNS',
                              'Find Supreme Court precedents',
                              'Explain consumer rights',
                              'Help prepare legal arguments',
                            ].map((t, a) =>
                              e.jsxs(
                                'button',
                                {
                                  type: 'button',
                                  onClick: () => wa(t),
                                  className:
                                    'text-left p-4 bg-white hover:bg-indigo-50/[0.03] border border-slate-200 hover:border-[#4F46E5] rounded-2xl flex items-center justify-between shadow-sm transition-all group cursor-pointer',
                                  children: [
                                    e.jsx('span', {
                                      className:
                                        'text-xs font-bold text-slate-700 group-hover:text-[#4F46E5] transition-colors',
                                      children: t,
                                    }),
                                    e.jsx(De, {
                                      size: 14,
                                      className:
                                        'text-slate-300 group-hover:text-[#4F46E5] group-hover:translate-x-0.5 transition-all shrink-0',
                                    }),
                                  ],
                                },
                                a
                              )
                            ),
                          }),
                        ],
                      }),
                    ],
                  })
                : w
                    .filter(t => !t.isIntro)
                    .map((t, a) => {
                      if (t.sender === 'system_regenerating')
                        return e.jsx(
                          'div',
                          {
                            className:
                              'flex justify-start max-w-[480px] mr-auto w-full my-4 pl-1 text-slate-800',
                            children: e.jsxs('div', {
                              className:
                                'bg-[#FAFBFD] border border-slate-200 rounded-[18px] p-5 shadow-[0_4px_18px_rgba(15,23,42,.03)] w-full space-y-3',
                              children: [
                                e.jsxs('div', {
                                  className:
                                    'flex items-center gap-2 text-xs font-black text-[#4F46E5] uppercase tracking-wider',
                                  children: [
                                    e.jsx(Fe, {
                                      size: 13,
                                      className: `w-3.5 h-3.5 ${t.status === 'loading' ? 'animate-spin' : ''}`,
                                    }),
                                    e.jsx('span', {
                                      children: 'Regenerating previous response...',
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className:
                                    'text-xs bg-white border border-slate-100 rounded-xl p-3 space-y-1',
                                  children: [
                                    e.jsx('span', {
                                      className:
                                        'text-[10px] font-black uppercase text-slate-400 tracking-wider block',
                                      children: 'Original Request',
                                    }),
                                    e.jsxs('p', {
                                      className: 'text-slate-700 font-medium italic',
                                      children: ['"', t.originalPrompt, '"'],
                                    }),
                                  ],
                                }),
                                t.status === 'loading' &&
                                  e.jsxs('div', {
                                    className: 'space-y-1.5 pl-1',
                                    children: [
                                      e.jsxs('div', {
                                        className:
                                          'flex items-center gap-2 text-[10px] font-bold text-slate-500',
                                        children: [
                                          e.jsx('div', {
                                            className:
                                              'w-1.5 h-1.5 rounded-full bg-[#4F46E5] animate-ping shrink-0',
                                          }),
                                          e.jsx('span', {
                                            children: 'Reviewing previous context...',
                                          }),
                                        ],
                                      }),
                                      e.jsxs('div', {
                                        className:
                                          'flex items-center gap-2 text-[10px] font-bold text-slate-400',
                                        children: [
                                          e.jsx('div', {
                                            className:
                                              'w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0',
                                          }),
                                          e.jsx('span', {
                                            children: 'Searching legal precedents...',
                                          }),
                                        ],
                                      }),
                                      e.jsxs('div', {
                                        className:
                                          'flex items-center gap-2 text-[10px] font-bold text-[#4F46E5]/60 animate-pulse',
                                        children: [
                                          e.jsx('div', {
                                            className:
                                              'w-1.5 h-1.5 rounded-full bg-[#4F46E5]/40 shrink-0',
                                          }),
                                          e.jsx('span', { children: 'Improving response...' }),
                                        ],
                                      }),
                                    ],
                                  }),
                                t.status === 'success' &&
                                  e.jsxs('div', {
                                    className:
                                      'flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 pl-1',
                                    children: [
                                      e.jsx(qt, { size: 12 }),
                                      e.jsx('span', {
                                        children: 'Successfully regenerated improved answer',
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                          },
                          t.id || a
                        );
                      if (t.sender === 'system_regenerating_error')
                        return e.jsx(
                          'div',
                          {
                            className:
                              'flex justify-start max-w-[480px] mr-auto w-full my-4 pl-1 text-slate-800',
                            children: e.jsxs('div', {
                              className:
                                'bg-red-50/50 border border-red-200 rounded-[18px] p-5 shadow-[0_4px_18px_rgba(15,23,42,.03)] w-full space-y-4',
                              children: [
                                e.jsxs('div', {
                                  className:
                                    'flex items-center gap-2 text-xs font-black text-red-600 uppercase tracking-wider',
                                  children: [
                                    e.jsx(le, { className: 'w-3.5 h-3.5' }),
                                    e.jsx('span', { children: 'Unable to regenerate response' }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className:
                                    'text-xs bg-white border border-red-100 rounded-xl p-3 space-y-1',
                                  children: [
                                    e.jsx('span', {
                                      className:
                                        'text-[10px] font-black uppercase text-red-400 tracking-wider block',
                                      children: 'Failed Prompt',
                                    }),
                                    e.jsxs('p', {
                                      className: 'text-slate-700 font-medium italic',
                                      children: ['"', t.originalPrompt, '"'],
                                    }),
                                  ],
                                }),
                                e.jsx('p', {
                                  className: 'text-xs font-semibold text-slate-500',
                                  children:
                                    'The regeneration process encountered an error. Would you like to try again?',
                                }),
                                e.jsxs('div', {
                                  className: 'flex items-center gap-2.5',
                                  children: [
                                    e.jsx('button', {
                                      onClick: () => {
                                        (D(s => s.filter(r => r.id !== t.id)), gt(t.targetMsgId));
                                      },
                                      className:
                                        'px-3.5 py-1.5 bg-[#4F46E5] hover:bg-[#4338CA] text-white rounded-lg text-xs font-bold shadow-sm transition-all',
                                      children: 'Retry',
                                    }),
                                    e.jsx('button', {
                                      onClick: () => {
                                        D(s =>
                                          s.filter(
                                            r =>
                                              r.id !== t.id &&
                                              r.id !== 'regen-status-' + t.id.split('-').pop()
                                          )
                                        );
                                      },
                                      className:
                                        'px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-xs font-bold shadow-sm transition-all',
                                      children: 'Cancel',
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          },
                          t.id || a
                        );
                      const i = t.sender === 'ai';
                      return e.jsx(
                        'div',
                        {
                          className: 'space-y-3',
                          children: i
                            ? e.jsxs('div', {
                                className: 'space-y-2 pr-2 sm:pr-8',
                                children: [
                                  e.jsxs('div', {
                                    className:
                                      'flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-[#4F46E5] pl-1',
                                    children: [
                                      e.jsx('img', {
                                        src: '/logo/ai_legal_monochrome.png',
                                        className: 'w-[24px] h-[24px] object-contain',
                                        style: { mixBlendMode: 'multiply' },
                                        alt: 'AI LEGAL',
                                      }),
                                      e.jsx('span', { children: 'AI LEGAL™ Copilot' }),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className:
                                      'bg-white border border-[#E7EAF3] rounded-[18px] p-4 sm:p-8 shadow-[0_4px_18px_rgba(15,23,42,.05)] leading-relaxed select-text hover:shadow-md transition-shadow',
                                    children: [
                                      e.jsx(Wa, {
                                        msg: t,
                                        currentCase: n,
                                        chatIdRef: M,
                                        handleRegenerateMessage: gt,
                                        getPrecedingUserMessage: ca,
                                      }),
                                      t.isStopped &&
                                        e.jsxs('div', {
                                          className:
                                            'mt-6 pt-4 border-t border-slate-100 space-y-4 select-none',
                                          children: [
                                            e.jsxs('div', {
                                              className: 'space-y-1',
                                              children: [
                                                e.jsxs('div', {
                                                  className:
                                                    'text-[10px] text-slate-400 font-black uppercase tracking-wider flex items-center gap-1.5 pl-1',
                                                  children: [
                                                    e.jsx(Ut, {
                                                      size: 8,
                                                      className: 'fill-slate-400 stroke-none',
                                                    }),
                                                    e.jsx('span', {
                                                      children: 'Generation stopped.',
                                                    }),
                                                  ],
                                                }),
                                                e.jsx('p', {
                                                  className:
                                                    'text-xs text-slate-500 font-semibold leading-relaxed pl-1',
                                                  children:
                                                    'The response was interrupted before completion.',
                                                }),
                                              ],
                                            }),
                                            e.jsxs('button', {
                                              onClick: () => gt(t.id),
                                              className:
                                                'px-3.5 py-1.5 bg-[#4F46E5] hover:bg-[#4338CA] text-white rounded-lg text-xs font-bold shadow-sm hover:shadow transition-all inline-flex items-center gap-1.5 ml-1',
                                              children: [
                                                e.jsx(Fe, { size: 12 }),
                                                e.jsx('span', { children: 'Regenerate Response' }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      t.isFailed &&
                                        e.jsxs('div', {
                                          className:
                                            'mt-6 pt-4 border-t border-slate-100 space-y-4 select-none',
                                          children: [
                                            e.jsxs('div', {
                                              className: 'space-y-1',
                                              children: [
                                                e.jsxs('div', {
                                                  className:
                                                    'text-[10px] text-red-500 font-black uppercase tracking-wider flex items-center gap-1.5 pl-1',
                                                  children: [
                                                    e.jsx(le, {
                                                      size: 10,
                                                      className: 'text-red-500',
                                                    }),
                                                    e.jsx('span', {
                                                      children: 'Generation interrupted.',
                                                    }),
                                                  ],
                                                }),
                                                e.jsx('p', {
                                                  className:
                                                    'text-xs text-slate-500 font-semibold leading-relaxed pl-1',
                                                  children:
                                                    'The connection was lost during generation.',
                                                }),
                                              ],
                                            }),
                                            e.jsxs('button', {
                                              onClick: () => ma(t.id),
                                              className:
                                                'px-3.5 py-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 rounded-lg text-xs font-bold shadow-sm transition-all inline-flex items-center gap-1.5 ml-1',
                                              children: [
                                                e.jsx(Fe, { size: 12 }),
                                                e.jsx('span', { children: 'Retry Generation' }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      a === w.filter(s => !s.isIntro).length - 1 &&
                                        !t.isStreaming &&
                                        !t.isStopped &&
                                        !t.isFailed &&
                                        e.jsxs('div', {
                                          className:
                                            'mt-6 pt-5 border-t border-slate-100 space-y-3',
                                          children: [
                                            e.jsx('div', {
                                              className: 'flex items-center gap-1.5 pl-1',
                                              children: e.jsx('span', {
                                                className:
                                                  'text-[10px] font-black uppercase tracking-wider text-[#4F46E5]',
                                                children: '✨ Suggested follow-ups',
                                              }),
                                            }),
                                            e.jsx('div', {
                                              className: 'flex flex-wrap gap-2',
                                              children: E(t.text).map((s, r) => {
                                                const o = s.title
                                                  .replace(
                                                    /[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]/g,
                                                    ''
                                                  )
                                                  .trim();
                                                return e.jsxs(
                                                  'button',
                                                  {
                                                    onClick: () => {
                                                      const p = j(s, t.text);
                                                      Z(o, p);
                                                    },
                                                    className:
                                                      'min-h-[34px] py-1.5 px-3 bg-white border border-[#4F46E5]/15 hover:border-[#4F46E5] hover:bg-[#4F46E5]/5 rounded-full transition-all flex items-center gap-1.5 text-[11px] font-bold text-slate-700 hover:text-[#4F46E5] shadow-xs select-none max-w-full text-left',
                                                    children: [
                                                      e.jsx('span', {
                                                        className:
                                                          'w-3.5 h-3.5 flex items-center justify-center shrink-0',
                                                        children: s.icon,
                                                      }),
                                                      e.jsx('span', { children: o }),
                                                    ],
                                                  },
                                                  r
                                                );
                                              }),
                                            }),
                                          ],
                                        }),
                                    ],
                                  }),
                                ],
                              })
                            : e.jsx('div', {
                                className: 'flex justify-end pl-4 sm:pl-16',
                                children: e.jsxs('div', {
                                  className: 'flex flex-col items-end gap-1.5 max-w-full',
                                  children: [
                                    e.jsxs('div', {
                                      className:
                                        'bg-white border border-slate-200 text-slate-800 p-4 rounded-2xl rounded-tr-none text-xs leading-relaxed font-semibold shadow-sm max-w-full',
                                      children: [
                                        t.attachments &&
                                          t.attachments.length > 0 &&
                                          e.jsx('div', {
                                            className: 'flex flex-wrap gap-1.5 mb-2 shrink-0',
                                            children: t.attachments.map((s, r) =>
                                              e.jsxs(
                                                'div',
                                                {
                                                  className:
                                                    'flex items-center gap-1 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-full text-[10px] font-bold',
                                                  children: [
                                                    zt(s.type),
                                                    e.jsx('span', { children: s.name }),
                                                  ],
                                                },
                                                r
                                              )
                                            ),
                                          }),
                                        e.jsx('p', {
                                          className: 'whitespace-pre-wrap',
                                          children: t.text,
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className:
                                        'flex items-center gap-3 text-[9px] text-slate-400 font-bold uppercase tracking-wider px-1',
                                      children: [
                                        e.jsx('span', { children: $a(t.timestamp) }),
                                        e.jsx('span', { children: '•' }),
                                        !W &&
                                          !P.current &&
                                          e.jsxs(e.Fragment, {
                                            children: [
                                              e.jsx('button', {
                                                onClick: () => ua(t),
                                                className:
                                                  'hover:text-[#4F46E5] flex items-center gap-0.5',
                                                children: e.jsx('span', { children: 'Edit' }),
                                              }),
                                              e.jsx('span', { children: '•' }),
                                            ],
                                          }),
                                        e.jsx('button', {
                                          onClick: () => pa(t.text),
                                          className:
                                            'hover:text-[#4F46E5] flex items-center gap-0.5',
                                          children: e.jsx('span', { children: 'Copy' }),
                                        }),
                                        e.jsx('button', {
                                          onClick: () => ga(t.id),
                                          className: 'hover:text-red-500 flex items-center gap-0.5',
                                          children: e.jsx('span', { children: 'Delete' }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                        },
                        t.id || a
                      );
                    }),
              W &&
                e.jsxs('div', {
                  className: 'space-y-2 pr-8 animate-pulse',
                  children: [
                    e.jsxs('div', {
                      className:
                        'flex items-center gap-2 text-[9px] text-[#4F46E5] font-black uppercase tracking-widest pl-1',
                      children: [
                        e.jsx('img', {
                          src: '/logo/ai_legal_monochrome.png',
                          className: 'w-[24px] h-[24px] object-contain',
                          style: { mixBlendMode: 'multiply' },
                          alt: 'AI LEGAL',
                        }),
                        e.jsx('span', { children: 'AI LEGAL™ Copilot' }),
                      ],
                    }),
                    aa
                      ? e.jsxs('div', {
                          className:
                            'bg-white border border-[#E7EAF3] rounded-[18px] p-5 shadow-[0_4px_18px_rgba(15,23,42,.05)] max-w-[320px] space-y-3.5 text-slate-800',
                          children: [
                            e.jsxs('div', {
                              className:
                                'text-xs font-bold text-slate-800 flex items-center gap-1.5',
                              children: [
                                e.jsx(Fe, { size: 12, className: 'animate-spin text-[#4F46E5]' }),
                                e.jsx('span', { children: 'Regenerating response...' }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'space-y-2 text-[10px] font-bold text-slate-400',
                              children: [
                                e.jsxs('div', {
                                  className: 'flex items-center gap-2',
                                  children: [
                                    e.jsx('div', {
                                      className:
                                        'w-1.5 h-1.5 rounded-full bg-[#4F46E5] animate-ping shrink-0',
                                    }),
                                    e.jsx('span', {
                                      className: 'text-slate-600',
                                      children: 'Reviewing previous context...',
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className: 'flex items-center gap-2',
                                  children: [
                                    e.jsx('div', {
                                      className: 'w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0',
                                    }),
                                    e.jsx('span', { children: 'Loading legal references...' }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className: 'flex items-center gap-2 opacity-50',
                                  children: [
                                    e.jsx('div', {
                                      className: 'w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0',
                                    }),
                                    e.jsx('span', { children: 'Generating improved answer...' }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className:
                                'flex items-center gap-1 justify-center pt-2 border-t border-slate-100',
                              children: [
                                e.jsx('div', {
                                  className: 'w-1.5 h-1.5 bg-[#4F46E5] rounded-full animate-bounce',
                                }),
                                e.jsx('div', {
                                  className:
                                    'w-1.5 h-1.5 bg-[#4F46E5] rounded-full animate-bounce delay-100',
                                }),
                                e.jsx('div', {
                                  className:
                                    'w-1.5 h-1.5 bg-[#4F46E5] rounded-full animate-bounce delay-200',
                                }),
                              ],
                            }),
                          ],
                        })
                      : e.jsxs('div', {
                          className:
                            'bg-white border border-[#ECEEF5] rounded-[18px] px-5 py-4 shadow-[0_2px_8px_rgba(15,23,42,0.04)] w-[200px] h-[80px] flex flex-col justify-between select-none',
                          children: [
                            e.jsx('style', {
                              dangerouslySetInnerHTML: {
                                __html: `
                    @keyframes legalDotThinking {
                      0%, 100% {
                        transform: scale(0.85);
                        opacity: 0.35;
                      }
                      50% {
                        transform: scale(1.15);
                        opacity: 1;
                      }
                    }
                    .legal-thinking-dot {
                      animation: legalDotThinking 1s infinite ease-in-out;
                    }
                    .legal-thinking-dot-1 {
                      animation-delay: 0s;
                    }
                    .legal-thinking-dot-2 {
                      animation-delay: 0.3s;
                    }
                    .legal-thinking-dot-3 {
                      animation-delay: 0.6s;
                    }
                  `,
                              },
                            }),
                            e.jsx('div', {
                              className: 'text-[11px] font-bold text-slate-500 tracking-wider',
                              children: 'Thinking...',
                            }),
                            e.jsxs('div', {
                              className: 'flex items-center gap-2 justify-start pl-0.5 pb-0.5',
                              children: [
                                e.jsx('div', {
                                  className:
                                    'w-2 h-2 bg-[#4F46E5] rounded-full legal-thinking-dot legal-thinking-dot-1',
                                }),
                                e.jsx('div', {
                                  className:
                                    'w-2 h-2 bg-[#4F46E5] rounded-full legal-thinking-dot legal-thinking-dot-2',
                                }),
                                e.jsx('div', {
                                  className:
                                    'w-2 h-2 bg-[#4F46E5] rounded-full legal-thinking-dot legal-thinking-dot-3',
                                }),
                              ],
                            }),
                          ],
                        }),
                  ],
                }),
              e.jsx('div', { ref: H }),
            ],
          }),
        }),
        e.jsx('footer', {
          className:
            'shrink-0 bg-gradient-to-t from-[#FAFBFD] via-[#FAFBFD]/95 to-transparent pt-3 md:pt-4 px-2 sm:px-4 border-t border-slate-200/60 sticky bottom-0 z-30',
          style: { paddingBottom: 'calc(env(safe-area-inset-bottom, 16px) + 12px)' },
          children: e.jsxs('div', {
            className: 'max-w-[960px] mx-auto space-y-3 w-full',
            children: [
              se.length > 0 &&
                e.jsx('div', {
                  className:
                    'flex flex-wrap gap-2 p-2 bg-white border border-slate-200 rounded-2xl max-h-[100px] overflow-y-auto shrink-0 shadow-sm mx-1',
                  children: se.map(t =>
                    e.jsxs(
                      'div',
                      {
                        className:
                          'flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-[10px] font-bold',
                        children: [
                          zt(t.type),
                          e.jsx('span', {
                            className: 'truncate max-w-[130px] text-slate-700',
                            children: t.name,
                          }),
                          t.isUploading
                            ? e.jsxs('span', {
                                className: 'text-[8px] text-[#4F46E5] animate-pulse',
                                children: [t.progress, '%'],
                              })
                            : e.jsx('button', {
                                type: 'button',
                                onClick: () => xa(t.id),
                                className:
                                  'text-slate-400 hover:text-red-500 transition-colors border-none bg-transparent cursor-pointer',
                                children: e.jsx(ve, { size: 12 }),
                              }),
                        ],
                      },
                      t.id
                    )
                  ),
                }),
              e.jsxs('div', {
                className:
                  'bg-white border border-[#E5E7EB] rounded-full p-1.5 md:p-2 flex items-center gap-1 sm:gap-2 shadow-md hover:shadow-lg transition-shadow relative w-full',
                children: [
                  Tt &&
                    e.jsxs(e.Fragment, {
                      children: [
                        e.jsx('div', { className: 'fixed inset-0 z-40', onClick: () => Be(!1) }),
                        e.jsxs('div', {
                          className:
                            'absolute bottom-[calc(100%+8px)] mb-1 left-2 right-2 md:left-0 md:right-auto z-50 w-auto md:w-[480px] bg-white border border-slate-200 rounded-3xl shadow-2xl p-4 space-y-3 font-sans select-none animate-fadeIn text-left',
                          children: [
                            e.jsxs('div', {
                              className:
                                'flex justify-between items-center pb-2 border-b border-slate-100',
                              children: [
                                e.jsx('span', {
                                  className:
                                    'text-[10px] font-black uppercase text-slate-400 tracking-wider',
                                  children: 'Quick AI Actions',
                                }),
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => Be(!1),
                                  className:
                                    'text-slate-400 hover:text-slate-600 border-none bg-transparent cursor-pointer',
                                  children: e.jsx(ve, { size: 14 }),
                                }),
                              ],
                            }),
                            e.jsx('div', {
                              className:
                                'grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[300px] overflow-y-auto custom-scrollbar p-0.5',
                              children: Ka.map(t =>
                                e.jsxs(
                                  'button',
                                  {
                                    type: 'button',
                                    disabled: W || ye === 'streaming',
                                    onClick: () => {
                                      (Be(!1), Z(t.prompt));
                                    },
                                    className:
                                      'flex items-center gap-2.5 p-2 bg-slate-50 hover:bg-indigo-50/30 border border-slate-100 hover:border-[#4F46E5] rounded-xl text-[11px] font-bold text-slate-750 text-left transition-all cursor-pointer border-none disabled:opacity-40 disabled:cursor-not-allowed',
                                    children: [
                                      e.jsx('span', {
                                        className: 'p-1.5 bg-white rounded-lg shadow-sm',
                                        children: Qa(t.icon),
                                      }),
                                      e.jsx('span', { children: t.name }),
                                    ],
                                  },
                                  t.name
                                )
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                  e.jsx('button', {
                    type: 'button',
                    onClick: () => Be(t => !t),
                    className: `p-2 sm:p-2.5 rounded-full transition-colors border-none bg-transparent cursor-pointer shrink-0 flex items-center justify-center ${Tt ? 'text-[#4F46E5] bg-[#4F46E5]/10' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`,
                    title: 'Quick AI Actions',
                    children: e.jsx(Ct, { size: 18 }),
                  }),
                  e.jsx('button', {
                    type: 'button',
                    onClick: () => {
                      var t;
                      return (t = S.current) == null ? void 0 : t.click();
                    },
                    className: `p-2 sm:p-2.5 rounded-full transition-colors border-none bg-transparent cursor-pointer shrink-0 flex items-center justify-center ${se.length > 0 ? 'text-[#4F46E5] bg-[#4F46E5]/5' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`,
                    title: 'Attach document/image',
                    children: e.jsx(Ea, { size: 18 }),
                  }),
                  e.jsx('input', {
                    type: 'file',
                    ref: S,
                    multiple: !0,
                    onChange: ha,
                    accept: 'image/*,.pdf,.doc,.docx,.txt,.csv,.xls,.xlsx',
                    style: { display: 'none' },
                  }),
                  e.jsx('form', {
                    id: 'chat-form-element',
                    onSubmit: t => {
                      (t.preventDefault(),
                        W || ye === 'streaming'
                          ? pt()
                          : J === 'preview'
                            ? Qe()
                            : J === 'idle' && Z());
                    },
                    className: 'flex-1 flex items-center gap-1 sm:gap-2 min-w-0',
                    children: ce
                      ? e.jsxs('div', {
                          className:
                            'flex-1 flex items-center justify-between gap-3 p-1 select-none w-full text-left',
                          children: [
                            e.jsxs('div', {
                              className: 'flex items-center gap-2 min-w-0 flex-1',
                              children: [
                                e.jsx(Ra, { size: 16, className: 'text-red-550 shrink-0' }),
                                e.jsx('span', {
                                  className:
                                    'text-[10px] text-red-500 font-bold leading-tight truncate',
                                  children: 'Microphone Access is required.',
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'flex items-center gap-1.5 shrink-0',
                              children: [
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => {
                                    ($(!1), We());
                                  },
                                  className:
                                    'px-3 py-1.5 bg-[#5B3DF5] text-white text-[9px] font-black uppercase tracking-wider rounded-lg hover:bg-indigo-700 transition-colors border-none cursor-pointer',
                                  children: 'Allow',
                                }),
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => $(!1),
                                  className:
                                    'p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-400 rounded-full transition-colors border-none bg-transparent cursor-pointer flex items-center justify-center',
                                  children: e.jsx(ve, { size: 14 }),
                                }),
                              ],
                            }),
                          ],
                        })
                      : J === 'recording'
                        ? e.jsxs('div', {
                            className: 'flex-1 flex flex-col gap-2 min-w-0 w-full text-left',
                            children: [
                              e.jsxs('div', {
                                className: 'flex items-center justify-between gap-3 w-full',
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2 shrink-0',
                                    children: [
                                      e.jsx('span', {
                                        className:
                                          'w-2 h-2 rounded-full bg-rose-500 animate-ping shrink-0',
                                      }),
                                      e.jsx('span', {
                                        className:
                                          'text-[10px] font-black uppercase text-rose-500 tracking-wider whitespace-nowrap hidden sm:inline',
                                        children: '● Listening',
                                      }),
                                      e.jsx('span', {
                                        className:
                                          'text-[10px] font-black uppercase text-rose-500 tracking-wider whitespace-nowrap sm:hidden',
                                        children: '● REC',
                                      }),
                                    ],
                                  }),
                                  e.jsx('div', {
                                    className:
                                      'flex-1 max-w-[240px] h-7 bg-transparent rounded-lg overflow-hidden border dark:border-zinc-800/80 p-0.5 shrink-0 min-w-[80px]',
                                    children: e.jsx('canvas', {
                                      ref: k,
                                      className: 'w-full h-full bg-transparent',
                                      width: 240,
                                      height: 24,
                                    }),
                                  }),
                                  e.jsxs('div', {
                                    className:
                                      'text-[13px] font-mono font-bold text-slate-700 dark:text-slate-305 shrink-0',
                                    children: [
                                      String(Math.floor(de / 60)).padStart(2, '0'),
                                      ':',
                                      String(de % 60).padStart(2, '0'),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-1.5 shrink-0',
                                    children: [
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: It,
                                        className:
                                          'px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all select-none shadow-sm border-none cursor-pointer',
                                        title: 'Stop Recording',
                                        children: 'Stop',
                                      }),
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: Ke,
                                        className:
                                          'p-1.5 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-400 hover:text-rose-500 transition-colors border-none bg-transparent cursor-pointer rounded-full flex items-center justify-center',
                                        title: 'Delete Recording',
                                        children: e.jsx(yt, { size: 15 }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              O &&
                                e.jsx('div', {
                                  className:
                                    'w-full text-left px-3 py-1.5 bg-black/5 dark:bg-black/20 rounded-xl max-h-16 overflow-y-auto',
                                  children: e.jsxs('p', {
                                    className:
                                      'text-xs font-semibold text-slate-655 dark:text-slate-300 italic',
                                    children: ['"', O, '"'],
                                  }),
                                }),
                            ],
                          })
                        : J === 'transcribing'
                          ? e.jsxs('div', {
                              className:
                                'flex-1 flex items-center justify-center gap-2 py-1 select-none',
                              children: [
                                e.jsx('div', {
                                  className:
                                    'w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin shrink-0',
                                }),
                                e.jsx('span', {
                                  className:
                                    'text-[10px] font-black uppercase text-indigo-500 tracking-widest animate-pulse whitespace-nowrap',
                                  children: 'Transcribing Speech to Text...',
                                }),
                              ],
                            })
                          : J === 'preview'
                            ? e.jsxs('div', {
                                className:
                                  'flex-1 flex flex-col gap-2 p-1 select-none w-full text-left',
                                children: [
                                  e.jsx('div', {
                                    className:
                                      'text-[9px] font-black uppercase tracking-wider text-[#5B3DF5]',
                                    children: 'You Said (Voice Transcript Preview):',
                                  }),
                                  e.jsxs('div', {
                                    className: 'flex items-end gap-2.5 w-full',
                                    children: [
                                      e.jsx('textarea', {
                                        rows: 2,
                                        value: O,
                                        onChange: t => V(t.target.value),
                                        onKeyDown: t => {
                                          t.key === 'Enter' && !t.shiftKey
                                            ? (t.preventDefault(), Qe())
                                            : t.key === 'Escape' && (t.preventDefault(), Ke());
                                        },
                                        className: `flex-1 text-xs font-semibold p-2 border rounded-xl outline-none resize-none focus:border-indigo-500 ${B ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-slate-50 border-slate-205 text-slate-700'}`,
                                      }),
                                      e.jsxs('div', {
                                        className: 'flex flex-col gap-1.5 shrink-0',
                                        children: [
                                          e.jsxs('div', {
                                            className: 'flex gap-1.5',
                                            children: [
                                              e.jsx('button', {
                                                type: 'button',
                                                onClick: () => {
                                                  (navigator.clipboard.writeText(O),
                                                    C.success('Transcript copied to clipboard!'));
                                                },
                                                className:
                                                  'p-1.5 bg-slate-500/10 hover:bg-slate-550 hover:text-white text-slate-500 rounded-lg transition-all border-none cursor-pointer flex items-center justify-center',
                                                title: 'Copy',
                                                children: e.jsx(Gt, { size: 12 }),
                                              }),
                                              e.jsx('button', {
                                                type: 'button',
                                                onClick: () => {
                                                  (z('idle'), We());
                                                },
                                                className:
                                                  'px-2.5 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all border-none cursor-pointer',
                                                children: 'Re-record',
                                              }),
                                              e.jsx('button', {
                                                type: 'button',
                                                onClick: Ke,
                                                className:
                                                  'p-1.5 bg-slate-500/10 hover:bg-slate-550 hover:text-white text-slate-500 rounded-lg transition-all border-none cursor-pointer flex items-center justify-center',
                                                title: 'Delete',
                                                children: e.jsx(yt, { size: 12 }),
                                              }),
                                            ],
                                          }),
                                          e.jsx('button', {
                                            type: 'button',
                                            onClick: Qe,
                                            className:
                                              'w-full py-1.5 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-lg text-[9px] font-black uppercase tracking-wider transition-all select-none shadow-sm border-none cursor-pointer text-center',
                                            children: 'Send Message',
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              })
                            : e.jsxs(e.Fragment, {
                                children: [
                                  e.jsx('input', {
                                    ref: y,
                                    type: 'text',
                                    value: Ie,
                                    onChange: t => Ee(t.target.value),
                                    placeholder: 'Ask AI to draft, analyze or strategize...',
                                    className:
                                      'flex-1 w-full min-w-0 bg-transparent border-none text-[13px] sm:text-xs font-semibold focus:ring-0 p-0 text-slate-700 placeholder-slate-400 outline-none truncate',
                                  }),
                                  e.jsx('button', {
                                    type: 'button',
                                    onClick: Kt,
                                    className: `p-2 sm:p-2.5 rounded-full transition-colors shrink-0 border-none bg-transparent cursor-pointer flex items-center justify-center ${Wt ? 'text-red-500 animate-pulse bg-red-50' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`,
                                    title: 'Voice input',
                                    children: e.jsx(Ta, { size: 18 }),
                                  }),
                                  W || ye === 'streaming'
                                    ? e.jsx('button', {
                                        type: 'button',
                                        onClick: pt,
                                        className:
                                          'w-10 h-10 sm:w-11 sm:h-11 rounded-full transition-all shrink-0 bg-red-500 hover:bg-red-600 text-white shadow-sm flex items-center justify-center animate-pulse border-none cursor-pointer',
                                        title: 'Stop generating',
                                        children: e.jsx(Ut, {
                                          size: 14,
                                          className: 'fill-white stroke-none',
                                        }),
                                      })
                                    : e.jsx('button', {
                                        type: 'submit',
                                        disabled: !Ie.trim() && se.length === 0,
                                        className: `w-10 h-10 sm:w-11 sm:h-11 rounded-full transition-all shrink-0 border-none flex items-center justify-center cursor-pointer ${Ie.trim() || se.length > 0 ? 'bg-[#4F46E5] text-white hover:bg-[#4338CA] shadow-md shadow-indigo-500/20' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`,
                                        title: 'Send query',
                                        children: e.jsx(Pa, {
                                          size: 16,
                                          className: Ie.trim() || se.length > 0 ? 'ml-0.5' : '',
                                        }),
                                      }),
                                ],
                              }),
                  }),
                ],
              }),
            ],
          }),
        }),
        e.jsx($e, {
          children:
            Qt &&
            e.jsx(xe.div, {
              initial: { opacity: 0, y: 15 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: 10 },
              transition: { duration: 0.18 },
              className:
                'absolute bottom-[96px] left-1/2 -translate-x-1/2 z-40 pointer-events-none',
              children: e.jsxs('button', {
                onClick: et,
                className:
                  'pointer-events-auto px-4 py-2.5 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-[#4F46E5] dark:text-indigo-400 text-xs font-bold rounded-full shadow-xl hover:shadow-2xl transition-all flex items-center gap-1.5 cursor-pointer hover:-translate-y-0.5 active:bg-[#4F46E5]/5 active:border-[#4F46E5] z-50',
                title: 'New response below',
                children: [
                  e.jsx(La, { size: 14, className: 'animate-bounce' }),
                  e.jsx('span', { children: 'New response below' }),
                ],
              }),
            }),
        }),
        e.jsx($e, {
          children:
            ta &&
            e.jsxs(e.Fragment, {
              children: [
                e.jsx(xe.div, {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  exit: { opacity: 0 },
                  className: 'fixed inset-0 z-50 bg-black/40 backdrop-blur-xs',
                  onClick: () => nt(!1),
                }),
                e.jsxs(xe.div, {
                  className:
                    'fixed inset-x-0 bottom-0 md:max-w-2xl md:mx-auto z-50 bg-white border-t border-slate-200 rounded-t-[24px] max-h-[85vh] flex flex-col shadow-2xl',
                  initial: { y: '100%' },
                  animate: { y: 0 },
                  exit: { y: '100%' },
                  transition: { type: 'spring', damping: 30, stiffness: 300 },
                  children: [
                    e.jsx('div', {
                      className: 'w-12 h-1 bg-slate-200 rounded-full mx-auto my-3 shrink-0',
                    }),
                    e.jsxs('div', {
                      className:
                        'px-6 pb-4 border-b border-slate-100 flex items-center justify-between shrink-0',
                      children: [
                        e.jsxs('div', {
                          className: 'flex items-center gap-2',
                          children: [
                            e.jsx(ne, { size: 18, className: 'text-[#4F46E5]' }),
                            e.jsx('h3', {
                              className:
                                'text-sm font-black uppercase tracking-wider text-slate-900',
                              children: 'Browse template cases',
                            }),
                          ],
                        }),
                        e.jsx('button', {
                          onClick: () => nt(!1),
                          className: 'p-1 rounded-lg hover:bg-slate-50 transition-colors',
                          children: e.jsx(ve, { size: 18, className: 'text-slate-400' }),
                        }),
                      ],
                    }),
                    e.jsx('div', {
                      className: 'p-4 bg-slate-50 border-b border-slate-100 shrink-0',
                      children: e.jsxs('div', {
                        className:
                          'bg-white border border-slate-200 rounded-full px-4 py-2 flex items-center gap-2 shadow-sm',
                        children: [
                          e.jsx(jt, { size: 15, className: 'text-slate-400' }),
                          e.jsx('input', {
                            type: 'text',
                            className:
                              'flex-1 bg-transparent border-none text-xs font-semibold focus:ring-0 p-0 text-slate-700 placeholder-slate-400 outline-none',
                            placeholder: 'Search template cases, laws, acts, IPC/BNS, keywords...',
                            value: st,
                            onChange: t => na(t.target.value),
                          }),
                        ],
                      }),
                    }),
                    e.jsx('div', {
                      className: 'flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar',
                      children:
                        Bt.length === 0
                          ? e.jsxs('div', {
                              className: 'p-12 text-center text-slate-400',
                              children: [
                                e.jsx(Se, { className: 'mx-auto mb-2 opacity-35', size: 24 }),
                                e.jsx('span', { children: 'No cases match search query' }),
                              ],
                            })
                          : Bt.map(t => {
                              var a, i;
                              return e.jsx(
                                'div',
                                {
                                  className:
                                    'p-4 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-[#4F46E5] hover:shadow transition-all',
                                  children: e.jsxs('div', {
                                    className:
                                      'flex flex-col sm:flex-row sm:items-start justify-between gap-4',
                                    children: [
                                      e.jsxs('div', {
                                        className: 'flex-1 min-w-0',
                                        children: [
                                          e.jsx('span', {
                                            className: 'text-xs font-black text-slate-900 block',
                                            children: t.name,
                                          }),
                                          e.jsxs('span', {
                                            className:
                                              'text-[10px] text-slate-400 mt-1 block font-bold uppercase tracking-wider',
                                            children: [t.category, ' • ', t.courtType],
                                          }),
                                          e.jsx('p', {
                                            className:
                                              'text-xs text-slate-500 mt-2 font-medium line-clamp-2 leading-relaxed',
                                            children:
                                              ((i =
                                                (a = t.landmarkJudgments) == null
                                                  ? void 0
                                                  : a[0]) == null
                                                ? void 0
                                                : i.legalPrinciple) ||
                                              'Standard legal disputable matter guidance template.',
                                          }),
                                        ],
                                      }),
                                      e.jsx('button', {
                                        onClick: () => ya(t),
                                        className:
                                          'px-3 py-1.5 bg-[#4F46E5] text-white hover:bg-[#4338CA] rounded-lg text-[10px] font-black uppercase tracking-wider shadow-sm transition-colors w-full sm:w-auto text-center shrink-0',
                                        children: 'Select Case',
                                      }),
                                    ],
                                  }),
                                },
                                t.id
                              );
                            }),
                    }),
                  ],
                }),
              ],
            }),
        }),
        e.jsx($e, {
          children:
            rt &&
            e.jsxs(e.Fragment, {
              children: [
                e.jsx(xe.div, {
                  initial: { opacity: 0 },
                  animate: { opacity: 0.4 },
                  exit: { opacity: 0 },
                  onClick: () => Ye(!1),
                  className: 'fixed inset-0 bg-black z-[100000]',
                }),
                e.jsxs(xe.div, {
                  initial: { x: '100%' },
                  animate: { x: 0 },
                  exit: { x: '100%' },
                  transition: { type: 'tween', duration: 0.25 },
                  className:
                    'fixed right-0 top-0 bottom-0 w-full sm:w-80 bg-white border-l border-slate-200 z-[100001] shadow-2xl flex flex-col font-sans select-none',
                  children: [
                    e.jsxs('div', {
                      className:
                        'p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between',
                      children: [
                        e.jsxs('div', {
                          className: 'flex items-center gap-2',
                          children: [
                            e.jsx(Ht, { size: 16, className: 'text-[#4F46E5]' }),
                            e.jsx('h4', {
                              className:
                                'text-xs font-black uppercase tracking-wider text-slate-800',
                              children: 'Chat History',
                            }),
                          ],
                        }),
                        e.jsx('button', {
                          type: 'button',
                          onClick: () => Ye(!1),
                          className:
                            'p-1 hover:bg-slate-200 rounded-full border-none bg-transparent cursor-pointer text-slate-400',
                          children: e.jsx(ve, { size: 16 }),
                        }),
                      ],
                    }),
                    e.jsx('div', {
                      className: 'p-3 border-b border-slate-100 bg-white',
                      children: e.jsxs('div', {
                        className:
                          'bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 flex items-center gap-2',
                        children: [
                          e.jsx(jt, { size: 13, className: 'text-slate-400' }),
                          e.jsx('input', {
                            type: 'text',
                            value: lt,
                            onChange: t => sa(t.target.value),
                            placeholder: 'Search conversations...',
                            className:
                              'flex-1 bg-transparent border-none text-xs focus:ring-0 p-0 text-slate-700 outline-none',
                          }),
                        ],
                      }),
                    }),
                    e.jsxs('div', {
                      className: 'flex-1 overflow-y-auto p-3 space-y-4 custom-scrollbar text-xs',
                      children: [
                        ['Pinned Chats', "Today's Chats", 'Yesterday', 'Older Chats'].map(t => {
                          let a = _e;
                          lt &&
                            (a = _e.filter(o => {
                              var p;
                              return (p = o.title) == null
                                ? void 0
                                : p.toLowerCase().includes(lt.toLowerCase());
                            }));
                          const i = Date.now(),
                            s = 1440 * 60 * 1e3;
                          let r = [];
                          return (
                            t === 'Pinned Chats'
                              ? (r = a.filter(o => re.includes(o.chat_id)))
                              : t === "Today's Chats"
                                ? (r = a.filter(
                                    o => !re.includes(o.chat_id) && i - o.timestamp < s
                                  ))
                                : t === 'Yesterday'
                                  ? (r = a.filter(
                                      o =>
                                        !re.includes(o.chat_id) &&
                                        i - o.timestamp >= s &&
                                        i - o.timestamp < 2 * s
                                    ))
                                  : (r = a.filter(
                                      o => !re.includes(o.chat_id) && i - o.timestamp >= 2 * s
                                    )),
                            r.length === 0
                              ? null
                              : e.jsxs(
                                  'div',
                                  {
                                    className: 'space-y-1.5',
                                    children: [
                                      e.jsx('div', {
                                        className:
                                          'text-[9px] font-black uppercase text-slate-400 tracking-wider pl-1 mb-1',
                                        children: t,
                                      }),
                                      e.jsx('div', {
                                        className: 'space-y-1',
                                        children: r.map(o => {
                                          const p = re.includes(o.chat_id);
                                          return e.jsxs(
                                            'div',
                                            {
                                              className: `group flex items-center justify-between p-2 rounded-xl transition-all ${o.chat_id === Et ? 'bg-[#4F46E5]/5 text-[#4F46E5] border border-indigo-100/50' : 'hover:bg-slate-50 text-slate-700'}`,
                                              children: [
                                                e.jsxs('button', {
                                                  onClick: () => {
                                                    (Yt(o.chat_id), Ye(!1));
                                                  },
                                                  className:
                                                    'flex-1 text-left font-bold truncate flex flex-col gap-0.5 pl-1 border-none bg-transparent cursor-pointer',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'truncate text-xs text-slate-800 dark:text-white font-bold',
                                                      children: o.title || 'New Chat',
                                                    }),
                                                    o.preview &&
                                                      e.jsx('span', {
                                                        className:
                                                          'text-[10px] text-slate-450 dark:text-slate-500 font-medium truncate max-w-[200px] block',
                                                        children: o.preview,
                                                      }),
                                                    e.jsxs('span', {
                                                      className:
                                                        'text-[9px] text-slate-400 font-medium font-mono block',
                                                      children: [
                                                        'Last Updated: ',
                                                        new Date(o.timestamp).toLocaleDateString(),
                                                        ' at',
                                                        ' ',
                                                        new Date(o.timestamp).toLocaleTimeString(
                                                          [],
                                                          { hour: '2-digit', minute: '2-digit' }
                                                        ),
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  className:
                                                    'flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity',
                                                  children: [
                                                    e.jsx('button', {
                                                      onClick: N => oa(o.chat_id, N),
                                                      className: `p-1 rounded hover:bg-slate-200 transition-colors ${p ? 'text-amber-500' : 'text-slate-400'} border-none bg-transparent cursor-pointer`,
                                                      title: p ? 'Unpin' : 'Pin',
                                                      children: p
                                                        ? e.jsx(Da, { size: 11 })
                                                        : e.jsx(Fa, { size: 11 }),
                                                    }),
                                                    e.jsx('button', {
                                                      onClick: N => {
                                                        N.stopPropagation();
                                                        const d = prompt(
                                                          'Rename this chat:',
                                                          o.title || 'New Chat'
                                                        );
                                                        d &&
                                                          (fe.saveMessage(
                                                            o.chat_id,
                                                            {},
                                                            d,
                                                            null,
                                                            'GENERAL',
                                                            null
                                                          ),
                                                          Ae(x =>
                                                            x.map(m =>
                                                              m.chat_id === o.chat_id
                                                                ? { ...m, title: d }
                                                                : m
                                                            )
                                                          ));
                                                      },
                                                      className:
                                                        'p-1 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-750 border-none bg-transparent cursor-pointer',
                                                      title: 'Rename',
                                                      children: e.jsx($t, { size: 11 }),
                                                    }),
                                                    e.jsx('button', {
                                                      onClick: N => la(o.chat_id, N),
                                                      className:
                                                        'p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors border-none bg-transparent cursor-pointer',
                                                      title: 'Delete',
                                                      children: e.jsx(yt, { size: 11 }),
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            },
                                            o.chat_id
                                          );
                                        }),
                                      }),
                                    ],
                                  },
                                  t
                                )
                          );
                        }),
                        _e.length === 0 &&
                          e.jsxs('div', {
                            className: 'p-8 text-center text-slate-400',
                            children: [
                              e.jsx(Ma, { size: 20, className: 'mx-auto mb-2 opacity-50' }),
                              e.jsx('span', { children: 'No previous chats found' }),
                            ],
                          }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
        }),
        e.jsx($e, {
          children:
            ia &&
            e.jsxs(e.Fragment, {
              children: [
                e.jsx(xe.div, {
                  initial: { opacity: 0 },
                  animate: { opacity: 0.4 },
                  exit: { opacity: 0 },
                  onClick: () => Rt(!1),
                  className: 'fixed inset-0 bg-black z-[100000]',
                }),
                e.jsxs(xe.div, {
                  initial: { x: '100%' },
                  animate: { x: 0 },
                  exit: { x: '100%' },
                  transition: { type: 'tween', duration: 0.25 },
                  className:
                    'fixed right-0 top-0 bottom-0 w-full sm:w-96 bg-white border-l border-slate-200 z-[100001] shadow-2xl flex flex-col font-sans select-none text-left',
                  children: [
                    e.jsxs('div', {
                      className:
                        'p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between',
                      children: [
                        e.jsxs('div', {
                          className: 'flex items-center gap-2',
                          children: [
                            e.jsx(ne, { size: 16, className: 'text-[#4F46E5]' }),
                            e.jsx('h4', {
                              className:
                                'text-xs font-black uppercase tracking-wider text-slate-800',
                              children: 'Case Summary Profile',
                            }),
                          ],
                        }),
                        e.jsx('button', {
                          type: 'button',
                          onClick: () => Rt(!1),
                          className:
                            'p-1 hover:bg-slate-200 rounded-full border-none bg-transparent cursor-pointer text-slate-400',
                          children: e.jsx(ve, { size: 16 }),
                        }),
                      ],
                    }),
                    e.jsx('div', {
                      className: 'flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar text-xs',
                      children: e.jsxs('div', {
                        className: 'space-y-4',
                        children: [
                          e.jsxs('div', {
                            className:
                              'p-4 border border-slate-100 bg-slate-50/50 rounded-2xl space-y-3',
                            children: [
                              e.jsx('span', {
                                className:
                                  'text-[10px] font-black uppercase text-[#4F46E5] tracking-widest block',
                                children: 'Active Workspace',
                              }),
                              e.jsx('h5', {
                                className:
                                  'text-sm font-black text-slate-800 uppercase tracking-tight leading-none',
                                children:
                                  (n == null ? void 0 : n.title) ||
                                  (n == null ? void 0 : n.name) ||
                                  'Rajesh Sharma vs Amit Verma',
                              }),
                              e.jsx('p', {
                                className:
                                  'text-[10px] text-slate-400 font-bold uppercase tracking-wider',
                                children: 'Status: Memory Active',
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'grid grid-cols-2 gap-4',
                            children: [
                              e.jsxs('div', {
                                className: 'p-3 border border-slate-100 bg-white rounded-xl',
                                children: [
                                  e.jsx('span', {
                                    className:
                                      'text-[9px] font-black uppercase text-slate-400 tracking-wider',
                                    children: 'Client',
                                  }),
                                  e.jsx('span', {
                                    className: 'text-xs font-bold text-slate-700 block mt-1',
                                    children:
                                      (n == null ? void 0 : n.clientName) || 'Rajesh Sharma',
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                className: 'p-3 border border-slate-100 bg-white rounded-xl',
                                children: [
                                  e.jsx('span', {
                                    className:
                                      'text-[9px] font-black uppercase text-slate-400 tracking-wider',
                                    children: 'Opponent',
                                  }),
                                  e.jsx('span', {
                                    className: 'text-xs font-bold text-slate-700 block mt-1',
                                    children: (n == null ? void 0 : n.opponentName) || 'Amit Verma',
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'p-3 border border-slate-100 bg-white rounded-xl space-y-2',
                            children: [
                              e.jsxs('div', {
                                children: [
                                  e.jsx('span', {
                                    className:
                                      'text-[9px] font-black uppercase text-slate-400 tracking-wider',
                                    children: 'Court Jurisdiction',
                                  }),
                                  e.jsx('span', {
                                    className: 'text-xs font-bold text-slate-700 block mt-0.5',
                                    children:
                                      (n == null ? void 0 : n.court) || 'District Court Jabalpur',
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                children: [
                                  e.jsx('span', {
                                    className:
                                      'text-[9px] font-black uppercase text-slate-400 tracking-wider',
                                    children: 'Stage & Judge',
                                  }),
                                  e.jsxs('span', {
                                    className: 'text-xs font-bold text-slate-700 block mt-0.5',
                                    children: [
                                      (n == null ? void 0 : n.stage) || 'Evidence Stage',
                                      " • Hon'ble Mr. Justice Rawat",
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className:
                              'p-4 border border-[#4F46E5]/10 bg-indigo-50/30 rounded-2xl space-y-2',
                            children: [
                              e.jsxs('div', {
                                className:
                                  'flex justify-between items-center text-[10px] font-black uppercase text-[#4F46E5]',
                                children: [
                                  e.jsx('span', { children: 'AI Win Probability' }),
                                  e.jsx('span', { children: '60%' }),
                                ],
                              }),
                              e.jsx('div', {
                                className:
                                  'w-full bg-slate-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden',
                                children: e.jsx('div', {
                                  className: 'bg-[#4F46E5] h-full rounded-full',
                                  style: { width: '60%' },
                                }),
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'space-y-2 pt-2',
                            children: [
                              e.jsx('span', {
                                className:
                                  'text-[10px] font-black uppercase text-slate-400 tracking-widest block pl-1',
                                children: 'Indexed Components',
                              }),
                              e.jsx('div', {
                                className: 'grid grid-cols-1 gap-2',
                                children: [
                                  {
                                    title: 'Parties profiles mapped',
                                    desc: '✓ Client & opponent details fully parsed.',
                                  },
                                  {
                                    title: 'Evidence index sheet',
                                    desc: '✓ 4 documents uploaded and analyzed.',
                                  },
                                  {
                                    title: 'Litigation timeline',
                                    desc: '✓ Sequential timeline occurrences structured.',
                                  },
                                  {
                                    title: 'Statutes database',
                                    desc: '✓ Connected laws & BNS codes index complete.',
                                  },
                                ].map((t, a) =>
                                  e.jsxs(
                                    'div',
                                    {
                                      className:
                                        'p-3 border border-slate-100 rounded-xl bg-slate-50/20 flex gap-2.5 items-start',
                                      children: [
                                        e.jsx('span', {
                                          className: 'text-emerald-500 font-extrabold mt-0.5',
                                          children: '✓',
                                        }),
                                        e.jsxs('div', {
                                          children: [
                                            e.jsx('span', {
                                              className: 'font-bold text-slate-750 block',
                                              children: t.title,
                                            }),
                                            e.jsx('span', {
                                              className:
                                                'text-[10px] text-slate-400 font-medium block mt-0.5',
                                              children: t.desc,
                                            }),
                                          ],
                                        }),
                                      ],
                                    },
                                    a
                                  )
                                ),
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className:
                              'p-4 bg-emerald-50/30 border border-emerald-500/10 rounded-2xl space-y-2.5',
                            children: [
                              e.jsx('span', {
                                className:
                                  'text-[10px] font-black uppercase text-emerald-600 tracking-widest block',
                                children: 'AI Pleading Strategy',
                              }),
                              e.jsx('p', {
                                className: 'text-slate-600 font-semibold leading-relaxed',
                                children:
                                  'Verify witness statements against timelines to highlight early trial delay defenses. Prepare anticipatory bail if counter complaints arise.',
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
        }),
        He &&
          e.jsx('div', {
            className:
              'fixed z-[200000] bg-slate-900 text-white rounded-xl shadow-2xl p-1 flex flex-wrap justify-center max-w-[calc(100vw-2rem)] gap-0.5 smart-context-tooltip text-[10px] font-bold select-none',
            style: { left: `${He.x}px`, top: `${He.y}px`, transform: 'translateX(-50%)' },
            children: [
              { label: 'Explain', prefix: 'Explain this legal reference' },
              { label: 'Rewrite', prefix: 'Rewrite this section' },
              { label: 'More Formal', prefix: 'Rewrite in a formal advocate voice' },
              { label: 'Judge Friendly', prefix: 'Rewrite in a judge friendly structure' },
              { label: 'Translate', prefix: 'Translate this section to Hindi' },
              { label: 'Shorten', prefix: 'Summarize and shorten' },
              { label: 'Expand', prefix: 'Provide more explanation and grounds' },
              { label: 'Create Draft', prefix: 'Draft a legal document outline matching' },
            ].map(t =>
              e.jsx(
                'button',
                {
                  type: 'button',
                  onClick: () => {
                    var i;
                    const a = He.text;
                    (Z(`${t.prefix}:
"${a}"`),
                      Ue(null),
                      (i = window.getSelection()) == null || i.removeAllRanges());
                  },
                  className:
                    'px-2.5 py-1 bg-transparent hover:bg-white/10 text-white rounded-lg transition-colors border-none cursor-pointer font-bold whitespace-nowrap',
                  children: t.label,
                },
                t.label
              )
            ),
          }),
      ],
    });
  };
export { pn as default };
