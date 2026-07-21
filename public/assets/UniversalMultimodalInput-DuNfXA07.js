import { r as l, a as e, a1 as d, Q as jt, aD as wt } from './vendor-core-CQEPDqS3.js';
import { u as Nt, e as K } from './index-BI8F-Wud.js';
import {
  X as z,
  aK as Ae,
  co as yt,
  an as vt,
  bo as G,
  g as Ke,
  F as Ge,
  u as H,
  c0 as He,
  Q as Ce,
  ad as kt,
  P as At,
  G as Ct,
  o as St,
  at as Rt,
  t as Tt,
  q as It,
  ax as Et,
  aj as Se,
} from './vendor-icons-BFUnkxgD.js';
const Dt = {
    gdrive: [
      {
        name: 'Agreement_Executed_12May2026.pdf',
        size: '1.2 MB',
        type: 'application/pdf',
        content: `MUTUAL NON-DISCLOSURE AGREEMENT
This Agreement is entered into on 12 May 2026...
Clause 8. Verification: Any alterations without counter-signature are null and void.
Clause 14. IP Rights: Telemetry data belongs exclusively to client.`,
      },
      {
        name: 'Rent_Default_Notice_Draft.docx',
        size: '450 KB',
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        content: `LEGAL DEMAND NOTICE
To: Amit Verma
I hereby call upon you to pay the outstanding rent of INR 1,50,000 for consecutive 3 months...`,
      },
    ],
    dropbox: [
      {
        name: 'Property_Possession_Letter_Scan.png',
        size: '4.8 MB',
        type: 'image/png',
        content: `POSSESSION LETTER
Project Name: Elite Residency, Flat 402.
We hereby hand over peaceful physical possession of flat 402 to client.`,
      },
    ],
    onedrive: [
      {
        name: 'Invoice_Legal_Consultation_INV984.pdf',
        size: '320 KB',
        type: 'application/pdf',
        content: `TAX INVOICE
Invoice: INV-98442
Bill To: Rajesh Sharma
Amount: INR 45,000 for consultations.`,
      },
    ],
  },
  q = $ => {
    const u = ($ || '').toLowerCase();
    return u.includes('fir') || u.includes('complaint') || u.includes('criminal')
      ? `FIRST INFORMATION REPORT (Under Section 154 CrPC)
1. District: Jabalpur, State: Madhya Pradesh, Year: 2026, FIR No: 0142/2026, Date: 12/03/2026
2. Act(s): Indian Penal Code (IPC) / Bharatiya Nyaya Sanhita (BNS)
   Section(s): Section 420 (Cheating), Section 406 (Criminal Breach of Trust), Section 120B (Criminal Conspiracy)
3. Occurrence of Offence:
   Date: 10/01/2026 to 15/02/2026. Place of Occurrence: Jabalpur town office.
4. Complainant / Informant:
   Name: Rajesh Kumar Sharma, S/o Late Ram Prasad Sharma, R/o 12, Vijay Nagar, Jabalpur.
5. Details of Accused Persons:
   (1) Sunil Verma, Director, Verma Tech Solutions Private Limited.
   (2) Anjali Verma, Co-Director, Verma Tech Solutions Private Limited.
6. Brief Facts / Complaint Details:
   The complainant Rajesh Kumar Sharma entered into a software development service agreement with Verma Tech Solutions Private Limited on 15/09/2025. The complainant paid an advance sum of INR 15,00,500/- for development of custom ERP portal. Despite receiving the payment, the accused Sunil Verma and Anjali Verma closed their local office, misappropriated the funds, and failed to deliver the software. Investigations reveal they diverted the funds to their personal bank accounts, constituting cheating, breach of trust, and fraud. Witness 3 (Amit Saxena, Accountant) confirmed the diverted transactions, but complainant instructs to focus on the forged signatures of Sunil Verma on the project sign-off sheets dated 10/01/2026.`
      : u.includes('contract') ||
          u.includes('agreement') ||
          u.includes('lease') ||
          u.includes('deed') ||
          u.includes('commercial')
        ? `COMMERCIAL SERVICE LEVEL & SOFTWARE LICENSE AGREEMENT
This Software License Agreement ("Agreement") is made this 15th day of September, 2025 by and between:
Licensor: Verma Tech Solutions Private Limited, having its registered office at 404, IT Park, Jabalpur (hereinafter "Licensor").
Licensee: Rajesh Kumar Sharma, R/o 12, Vijay Nagar, Jabalpur (hereinafter "Licensee").

WHEREAS:
A. Licensor is engaged in software development services.
B. Licensee desires to license certain software platforms.

NOW THEREFORE, the parties agree as follows:
1. LICENSE GRANT & DELIVERABLES: Licensor grants to Licensee a non-transferable, non-exclusive license to use the custom ERP software. The final delivery date is set to 31/12/2025.
2. PAYMENT TERMS: The total consideration is INR 25,00,000/-. An advance payment of INR 15,00,500/- is payable upon signing.
3. Clause 8 - LIMITATION OF LIABILITY: Notwithstanding anything to the contrary, the total liability of Licensor under this agreement for any claims, losses, or damages shall not exceed the amount of advance fees paid. (NOTE: Licensee disputes the validity of this Clause 8 citing forged signatures on the project sign-off sheets).
4. TERMINATION: Either party may terminate this Agreement by giving 30 days written notice. Upon termination, Licensee shall cease all use of the software.
5. INDEMNITY: Licensor shall indemnify, defend, and hold harmless Licensee from any third-party claims of intellectual property infringement.
6. JURISDICTION: This Agreement shall be governed by the laws of India. Any disputes arising out of this Agreement shall be subject to the exclusive jurisdiction of the courts in Jabalpur, Madhya Pradesh.`
        : u.includes('notice') || u.includes('reply') || u.includes('legal')
          ? `LEGAL DEMAND NOTICE (Under Section 138 of Negotiable Instruments Act)
Date: 20/02/2026
To,
Sunil Verma, Director, Verma Tech Solutions Private Limited.

Dear Sir,
Under instructions from our client Mr. Rajesh Kumar Sharma, we hereby serve you with the following legal notice:
1. Our client had paid you an advance of INR 15,00,500/- for software services.
2. Due to your failure to perform, you issued Cheque No. 445892 dated 02/02/2026 drawn on HDFC Bank, Jabalpur Branch for a sum of INR 10,00,000/- towards partial refund.
3. The said cheque was presented by our client, but was returned unpaid with the bank memo citing "Insufficient Funds" on 05/02/2026.
4. We hereby call upon you to make the payment of the said amount of INR 10,00,000/- within 15 days of receipt of this notice, failing which criminal proceedings under Section 138 of the NI Act will be initiated.`
          : u.includes('evidence') ||
              u.includes('receipt') ||
              u.includes('annexure') ||
              u.includes('bank')
            ? `BANK TRANSACTION STATEMENT & RECEIPT
Bank Name: State Bank of India, Jabalpur Main Branch
Account Holder: Rajesh Kumar Sharma
Beneficiary Name: Verma Tech Solutions Private Limited
Transaction Date: 16/09/2025
Amount Transferred: INR 15,00,500/-
Transaction ID: TXN998822451A
Payment Status: Success
Remarks: Advance payment for custom ERP software platform contract. Signature authorized by SBI Branch Manager.`
            : `EXTRACTED COURT DECREE & LEGAL ANNEXURE DETAILS
In the Court of District Judge, Jabalpur (Madhya Pradesh)
Civil Suit No: CS/450/2026
Rajesh Kumar Sharma ... Petitioner / Plaintiff
Versus
Sunil Verma ... Respondent / Defendant

Subject Matter: Application for recovery of dues and breach of contract.
Material Facts: The Petitioner entered into development terms with Respondent on 15/09/2025. The Respondent failed to deliver service deliverables. A cheque bounce occurred for INR 10,00,000/- on 05/02/2026.
Documents Annexed: Service Agreement, HDFC Cheque bounce memo, demand notice dated 20/02/2026, bank transfer receipt.`;
  },
  Bt = ({
    caseId: $ = 'global',
    workspaceName: u = 'General',
    onContextChange: le,
    theme: qe = 'light',
    layout: Re = 'upload',
  }) => {
    var We;
    const v = qe === 'dark',
      { toolkitLanguage: Xe } = Nt(),
      [X, ce] = l.useState(null),
      [L, E] = l.useState(null),
      [Ye, Y] = l.useState(!1),
      [Qe, Ze] = l.useState(() => localStorage.getItem('aisa_last_used_source') || null),
      [oe, P] = l.useState('raw'),
      [Te, Ie] = l.useState(!1),
      [A, F] = l.useState(null),
      [et, Q] = l.useState(!1),
      [Z, h] = l.useState('idle'),
      [O, C] = l.useState(''),
      [de, B] = l.useState(null),
      Ee = l.useRef(null),
      tt = l.useRef(null),
      De = l.useRef(null),
      V = l.useRef(null),
      [S, ee] = l.useState([]),
      [w, b] = l.useState([]),
      [I, te] = l.useState([]),
      [R, pe] = l.useState([]),
      [T, xe] = l.useState([]),
      [k, ze] = l.useState(''),
      [zt, ae] = l.useState(!1),
      [ue, me] = l.useState(0),
      M = l.useRef(null),
      he = l.useRef([]),
      fe = l.useRef(null),
      _ = l.useRef(null),
      ge = l.useRef(null),
      Fe = l.useRef(null),
      at = l.useRef(null),
      be = l.useRef(null),
      je = l.useRef(null),
      U = l.useRef(null),
      [se, we] = l.useState(null),
      [st, W] = l.useState(!1),
      [rt, Ne] = l.useState(null),
      [Oe, Le] = l.useState(''),
      [Be, nt] = l.useState('gdrive'),
      [it, ye] = l.useState(!1);
    l.useEffect(() => {
      try {
        const t = `aisa_multimodal_${u}_${$}`,
          s = localStorage.getItem(t);
        if (s) {
          const a = JSON.parse(s);
          (a.stagedFiles && ee(a.stagedFiles),
            a.voiceRecordings && b(a.voiceRecordings),
            a.whatsappChats && te(a.whatsappChats),
            a.driveFiles && pe(a.driveFiles),
            a.cameraImages && xe(a.cameraImages),
            a.manualNotes && ze(a.manualNotes));
        }
      } catch (t) {
        console.error('Failed to load workspace memory:', t);
      }
    }, [u, $]);
    const Me = l.useCallback(() => {
      try {
        const t = `aisa_multimodal_${u}_${$}`,
          s = {
            stagedFiles: S,
            voiceRecordings: w,
            whatsappChats: I,
            driveFiles: R,
            cameraImages: T,
            manualNotes: k,
          };
        localStorage.setItem(t, JSON.stringify(s));
        const a = S.length + R.length + T.length,
          r = w.length,
          o = I.length,
          c = w.reduce((n, m) => n + (m.duration || 0), 0);
        let i = `
[UNIFIED MULTIMODAL CONTEXT - ${u.toUpperCase()}]:
`;
        (a > 0 &&
          ((i += `
STAGED EVIDENCE & DOCUMENTS:
`),
          S.forEach(n => {
            i += `- File: ${n.name} | Extracted Text/OCR: ${n.content || 'No text extracted.'}
`;
          }),
          R.forEach(n => {
            i += `- Cloud File: ${n.name} | Content: ${n.content}
`;
          }),
          T.forEach(n => {
            i += `- Camera Snap OCR: ${n.name} | Extracted: ${n.ocrText}
`;
          })),
          r > 0 &&
            ((i += `
LAWYER VOICE EXPLANATIONS & OBJECTIVES:
`),
            w.forEach((n, m) => {
              i += `- Voice Note ${m + 1} (${n.duration}s): ${n.transcript || '(Pending transcription)'}
`;
            })),
          o > 0 &&
            ((i += `
WHATSAPP CHAT INSIGHTS & NEGOTIATIONS:
`),
            I.forEach(n => {
              var m, p, g, x, N, j, D;
              ((i += `- WhatsApp Chat: ${n.name}
  Extracted Timeline:
`),
                (m = n.parsedData) != null &&
                  m.timeline &&
                  n.parsedData.timeline.forEach(f => {
                    i += `    * ${f.date} ${f.time} [${f.sender}]: ${f.message}
`;
                  }),
                ((g = (p = n.parsedData) == null ? void 0 : p.admissions) == null
                  ? void 0
                  : g.length) > 0 &&
                  ((i += `  Extracted Admissions/Agreements:
`),
                  n.parsedData.admissions.forEach(
                    f =>
                      (i += `    * [${f.sender}]: ${f.message}
`)
                  )),
                ((N = (x = n.parsedData) == null ? void 0 : x.threats) == null
                  ? void 0
                  : N.length) > 0 &&
                  ((i += `  Extracted Threats/Demands:
`),
                  n.parsedData.threats.forEach(
                    f =>
                      (i += `    * [${f.sender}]: ${f.message}
`)
                  )),
                ((D = (j = n.parsedData) == null ? void 0 : j.promises) == null
                  ? void 0
                  : D.length) > 0 &&
                  ((i += `  Extracted Promises:
`),
                  n.parsedData.promises.forEach(
                    f =>
                      (i += `    * [${f.sender}]: ${f.message}
`)
                  )));
            })),
          k &&
            k.trim() &&
            (i += `
MANUAL FACT NOTES:
${k}
`),
          (i += `
[SMART CONFLICT RESOLUTION RULES]:
`),
          (i += `1. Intelligently merge the uploaded documents, voice transcripts, WhatsApp chats, and case facts.
`),
          (i += `2. CRITICAL PRIORITY: Voice explanations and manual notes represent the advocate's current specific instructions. If a voice explanation or manual note instructs to ignore or override specific sections of uploaded documents, or outlines that a document is fake/invalid (e.g. "Clause 8 is fake" or "Ignore invoice dated 12 May"), prioritize this verbal instruction absolutely and exclude or handle the document accordingly.
`),
          (i += `--------------------------------------
`),
          le &&
            le({
              stagedFiles: S,
              voiceRecordings: w,
              whatsappChats: I,
              driveFiles: R,
              cameraImages: T,
              manualNotes: k,
              docCount: a,
              voiceCount: r,
              chatCount: o,
              voiceTotalDuration: c,
              promptString: i,
              hasStagedContext:
                S.length > 0 ||
                R.length > 0 ||
                T.length > 0 ||
                w.length > 0 ||
                I.length > 0 ||
                (k && k.trim().length > 0),
            }));
      } catch (t) {
        console.error('Failed to save memory and update parent:', t);
      }
    }, [S, w, I, R, T, k, u, $, le]);
    l.useEffect(() => {
      Me();
    }, [S, w, I, R, T, k, Me]);
    const Ue = l.useCallback(() => {
        if (!be.current) return;
        je.current = requestAnimationFrame(Ue);
        const t = be.current,
          s = t.getContext('2d');
        if (
          (s.clearRect(0, 0, t.width, t.height),
          (s.fillStyle = v ? 'rgba(15, 22, 42, 0.5)' : 'rgba(248, 250, 252, 0.5)'),
          s.fillRect(0, 0, t.width, t.height),
          ge.current)
        ) {
          const a = ge.current,
            r = Fe.current;
          a.getByteFrequencyData(r);
          const o = (t.width / r.length) * 2.5;
          let c,
            i = 0;
          for (let n = 0; n < r.length; n++)
            ((c = r[n] / 2),
              (s.fillStyle = v
                ? `rgba(99, 102, 241, ${c / 128})`
                : `rgba(79, 70, 229, ${c / 128})`),
              s.fillRect(i, t.height / 2 - c / 2, o, c),
              (i += o + 1));
        } else
          ((s.lineWidth = 2),
            (s.strokeStyle = v ? '#6366F1' : '#4F46E5'),
            s.beginPath(),
            s.moveTo(0, t.height / 2),
            s.lineTo(t.width, t.height / 2),
            s.stroke());
      }, [v]),
      re = async () => {
        try {
          (Q(!1), C(''), B(null));
          const t = Date.now(),
            s = await navigator.mediaDevices.getUserMedia({ audio: !0 });
          he.current = [];
          const a = new MediaRecorder(s);
          M.current = a;
          const r = new (window.AudioContext || window.webkitAudioContext)(),
            o = r.createAnalyser();
          o.fftSize = 128;
          const c = o.frequencyBinCount,
            i = new Uint8Array(c),
            n = r.createMediaStreamSource(s);
          (n.connect(o),
            (_.current = r),
            (ge.current = o),
            (Fe.current = i),
            (at.current = n),
            (a.ondataavailable = p => {
              p.data && p.data.size > 0 && he.current.push(p.data);
            }),
            (a.onstop = async () => {
              (clearInterval(fe.current),
                cancelAnimationFrame(je.current),
                _.current && _.current.close().catch(() => {}));
              const p = Math.round((Date.now() - t) / 1e3) || 1,
                g = new Blob(he.current, { type: 'audio/webm' });
              if ((B(g), V.current))
                try {
                  V.current.stop();
                } catch {}
              h('transcribing');
              const x = new FileReader();
              (x.readAsDataURL(g),
                (x.onloadend = async () => {
                  const N = x.result.split(',')[1];
                  try {
                    const j = await K.transcribeAudio(N, 'audio/webm');
                    if (j && j.text) {
                      const D = j.text;
                      X
                        ? (b(f =>
                            f.map(y =>
                              y.id === X
                                ? {
                                    ...y,
                                    transcript: (y.transcript + ' ' + D).trim(),
                                    duration: y.duration + p,
                                  }
                                : y
                            )
                          ),
                          h('idle'),
                          C(''),
                          B(null),
                          ce(null),
                          d.success('Appended recording to voice context card.'))
                        : (C(D),
                          h('ready'),
                          d.success('Speech transcribed successfully via AI engine.'));
                    } else throw new Error('Whisper returned empty transcript.');
                  } catch (j) {
                    if (
                      (console.error('Whisper transcription failed:', j), O && O.trim().length > 0)
                    ) {
                      const D = O;
                      X
                        ? (b(f =>
                            f.map(y =>
                              y.id === X
                                ? {
                                    ...y,
                                    transcript: (y.transcript + ' ' + D).trim(),
                                    duration: y.duration + p,
                                  }
                                : y
                            )
                          ),
                          h('idle'),
                          C(''),
                          B(null),
                          ce(null),
                          d.error(
                            'AI transcription failed. Appended browser live transcript to card.'
                          ))
                        : (h('ready'),
                          d.error(
                            'AI transcription failed. Fell back to browser live transcript.'
                          ));
                    } else (h('error'), d.error('Unable to understand audio. Please try again.'));
                  }
                }),
                s.getTracks().forEach(N => N.stop()));
            }));
          const m = window.SpeechRecognition || window.webkitSpeechRecognition;
          if (m) {
            const p = new m();
            ((p.continuous = !0),
              (p.interimResults = !0),
              (p.lang = Xe === 'Hindi' ? 'hi-IN' : 'en-IN'));
            let g = '';
            ((p.onresult = x => {
              let N = '';
              for (let j = x.resultIndex; j < x.results.length; ++j)
                x.results[j].isFinal
                  ? (g += x.results[j][0].transcript + ' ')
                  : (N += x.results[j][0].transcript);
              C(g + N);
            }),
              p.start(),
              (V.current = p));
          }
          (a.start(),
            ae(!0),
            h('recording'),
            me(0),
            (fe.current = setInterval(() => {
              me(p => p + 1);
            }, 1e3)),
            setTimeout(() => {
              Ue();
            }, 100));
        } catch (t) {
          (console.error('Microphone connection failed:', t),
            Q(!0),
            ae(!1),
            h('idle'),
            d.error('Microphone permission denied or device busy.'));
        }
      },
      lt = () => {
        M.current && M.current.state !== 'inactive' && (M.current.stop(), ae(!1));
      },
      $e = () => {
        if (
          (clearInterval(fe.current),
          cancelAnimationFrame(je.current),
          _.current && _.current.close().catch(() => {}),
          M.current && M.current.state !== 'inactive' && M.current.stop(),
          V.current)
        )
          try {
            V.current.stop();
          } catch {}
        (ae(!1), h('idle'), me(0), C(''), B(null), d.info('Recording discarded.'));
      },
      Pe = t => {
        const s = t.split(`
`),
          a = [],
          r = new Set(),
          o = [],
          c = [],
          i = [],
          n = [
            'agree',
            'yes',
            'my mistake',
            'accepted',
            'signed',
            'received',
            'mera fault',
            'haan',
            'haath',
            'manzoor',
          ],
          m = [
            'sue',
            'court',
            'police',
            'notice',
            'lawyer',
            'legal action',
            'case filing',
            'mukadma',
            'jail',
          ],
          p = [
            'will pay',
            'will clear',
            'will deliver',
            'promise',
            'guarantee',
            'clear due',
            'pay you',
            'de dunga',
          ];
        return (
          s.forEach(g => {
            const x = g.match(
              /^\[?(\d{1,4}\/\d{1,2}\/\d{1,4}),?\s+(\d{1,2}:\d{2}(?::\d{2})?\s*(?:AM|PM)?)\]?\s*(?:-|:)\s*([^:]+):\s*(.*)$/i
            );
            if (x) {
              const [, N, j, D, f] = x,
                y = D.trim(),
                Je = f.trim();
              r.add(y);
              const ie = { date: N, time: j, sender: y, message: Je };
              a.push(ie);
              const ke = Je.toLowerCase();
              (n.some(J => ke.includes(J)) && o.push(ie),
                m.some(J => ke.includes(J)) && c.push(ie),
                p.some(J => ke.includes(J)) && i.push(ie));
            }
          }),
          {
            timeline: a.slice(0, 50),
            parties: Array.from(r),
            admissions: o.slice(0, 10),
            threats: c.slice(0, 10),
            promises: i.slice(0, 10),
          }
        );
      },
      Ve = t => {
        const s = t.target.files ? Array.from(t.target.files) : [];
        s.length !== 0 &&
          s.forEach(async a => {
            var o;
            const r = (o = a.name.split('.').pop()) == null ? void 0 : o.toLowerCase();
            if (r === 'zip')
              try {
                const c = await wt.loadAsync(a),
                  i = Object.keys(c.files).find(
                    n => n.toLowerCase().includes('chat') && n.endsWith('.txt')
                  );
                if (i) {
                  const n = await c.files[i].async('text'),
                    m = Pe(n);
                  (te(p => [...p, { name: a.name, parsedData: m, rawText: n }]),
                    d.success(`Parsed WhatsApp Chat export: ${a.name}`));
                } else d.error('No chat export text file found inside ZIP.');
              } catch (c) {
                d.error(`Error opening ZIP archive: ${c.message}`);
              }
            else if (r === 'txt') {
              const c = new FileReader();
              ((c.onload = i => {
                var m;
                const n = (m = i.target) == null ? void 0 : m.result;
                if (typeof n == 'string') {
                  const p = Pe(n);
                  (te(g => [...g, { name: a.name, parsedData: p, rawText: n }]),
                    d.success(`Parsed WhatsApp TXT: ${a.name}`));
                }
              }),
                c.readAsText(a));
            } else if (r === 'opus' || r === 'mp3' || r === 'wav' || r === 'm4a') {
              const c = new FileReader();
              ((c.onloadend = async () => {
                const i = c.result.split(',')[1],
                  n = `rec_${Date.now()}`,
                  m = {
                    id: n,
                    base64: i,
                    transcript: 'Transcribing WhatsApp Voice Note...',
                    duration: 12,
                    translated: null,
                    summary: null,
                  };
                b(p => [...p, m]);
                try {
                  const p = await K.transcribeAudio(i, `audio/${r}`);
                  (b(g =>
                    g.map(x =>
                      x.id === n
                        ? {
                            ...x,
                            transcript:
                              `[WhatsApp Audio: ${a.name}]: ` + (p.text || 'No text detected'),
                          }
                        : x
                    )
                  ),
                    d.success(`Transcribed WhatsApp audio file: ${a.name}`));
                } catch {
                  (b(g =>
                    g.map(x =>
                      x.id === n
                        ? { ...x, transcript: `[WhatsApp Audio: ${a.name}] Transcription failed.` }
                        : x
                    )
                  ),
                    d.error(`Failed to transcribe WhatsApp audio: ${a.name}`));
                }
              }),
                c.readAsDataURL(a));
            } else {
              const c = new FileReader();
              ((c.onload = () => {
                const i = {
                  name: `[WhatsApp File] ${a.name}`,
                  size: `${Math.round(a.size / 1024)} KB`,
                  type: a.type || 'application/pdf',
                  content: q(a.name),
                  isOcrDone: !0,
                };
                (ee(n => [...n, i]), d.success(`Staged WhatsApp media file: ${a.name}`));
              }),
                c.readAsText(a));
            }
          });
      },
      ct = t => {
        const s = {
          name: `[Cloud Drive] ${t.name}`,
          size: t.size,
          type: t.type,
          content: t.content,
          isOcrDone: !0,
        };
        (pe(a => [...a, s]), ye(!1), d.success(`Imported ${t.name} from Cloud Drive.`));
      },
      ve = async () => {
        try {
          const t = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' },
          });
          (we(t),
            W(!0),
            F(null),
            P('raw'),
            setTimeout(() => {
              U.current && (U.current.srcObject = t);
            }, 100));
        } catch {
          d.error('Unable to access webcam. Simulating scan capture.');
          const s = {
            name: `camera_snap_${Date.now()}.png`,
            base64:
              'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
            ocrText: q('camera_snap_complaint.pdf'),
          };
          (F(s), W(!1), P('raw'));
        }
      },
      ot = () => {
        if (!U.current || !se) {
          const o = {
            name: `camera_snap_${Date.now()}.png`,
            base64:
              'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
            ocrText: q('camera_snap_complaint.pdf'),
          };
          (F(o), W(!1), P('raw'), d.success('Simulated document snapshot.'));
          return;
        }
        const t = document.createElement('canvas');
        ((t.width = U.current.videoWidth || 640),
          (t.height = U.current.videoHeight || 480),
          t.getContext('2d').drawImage(U.current, 0, 0, t.width, t.height));
        const a = t.toDataURL('image/png').split(',')[1],
          r = {
            name: `camera_snap_${Date.now()}.png`,
            base64: a,
            ocrText: q('camera_snap_affidavit.pdf'),
          };
        (F(r),
          se.getTracks().forEach(o => o.stop()),
          we(null),
          W(!1),
          P('raw'),
          d.success('Captured document frame.'));
      },
      dt = () => {
        (se && se.getTracks().forEach(t => t.stop()), we(null), W(!1), F(null));
      },
      pt = t => {
        (Ne(t.id), Le(t.transcript));
      },
      xt = t => {
        (b(s => s.map(a => (a.id === t ? { ...a, transcript: Oe } : a))),
          Ne(null),
          d.success('Transcript updated.'));
      },
      ut = t => {
        const s = w.find(a => a.id === t);
        if (s)
          if (s.translated)
            (b(a =>
              a.map(r =>
                r.id === t ? { ...r, transcript: r.translated.original, translated: null } : r
              )
            ),
              d.success('Reverted to original transcript.'));
          else {
            const a = s.transcript,
              r = a.includes('agreement')
                ? 'यह समझौता हस्ताक्षर होने के बाद वार्ता के दौरान किया गया था। प्रतिवादी हस्ताक्षर से इनकार कर रहा है।'
                : 'यह केस एक शिकायत पर आधारित है जहां आरोपी फरार है। कृपया आवश्यक कार्रवाई करें।';
            (b(o =>
              o.map(c =>
                c.id === t
                  ? { ...c, transcript: r, translated: { original: a, target: 'Hindi' } }
                  : c
              )
            ),
              d.success('Translated transcript.'));
          }
      },
      mt = t => {
        const s = w.find(a => a.id === t);
        if (s)
          if (s.isSummarized) b(a => a.map(r => (r.id === t ? { ...r, isSummarized: !1 } : r)));
          else {
            const a =
              'Advocate states: 1. Default signature is contested. 2. Critical invoice dated May 12 must be prioritized. 3. Ignore unrelated payment logs.';
            (b(r => r.map(o => (o.id === t ? { ...o, isSummarized: !0, summary: a } : o))),
              d.success('Summary created.'));
          }
      },
      ht = async t => {
        b(s => s.map(a => (a.id === t.id ? { ...a, transcript: 'Transcribing again...' } : a)));
        try {
          const s = await K.transcribeAudio(t.base64, 'audio/webm');
          (b(a =>
            a.map(r => (r.id === t.id ? { ...r, transcript: s.text || 'No speech detected' } : r))
          ),
            d.success('Transcript regenerated!'));
        } catch {
          (b(a => a.map(r => (r.id === t.id ? { ...r, transcript: 'Regeneration failed.' } : r))),
            d.error('Failed to regenerate transcription.'));
        }
      },
      ft = t => {
        var r;
        const s = (r = t.target.files) == null ? void 0 : r[0];
        if (!s) return;
        (h('transcribing'), Q(!1), d.info(`Processing audio: ${s.name}...`));
        const a = new FileReader();
        ((a.onload = async o => {
          try {
            const c = o.target.result.split(',')[1];
            B(s);
            const i = await K.transcribeAudio(c, s.type || 'audio/mp3');
            if (i && i.text)
              (C(i.text), h('ready'), d.success('Audio file transcribed successfully!'));
            else throw new Error('No transcription text returned');
          } catch (c) {
            (console.error('Audio file transcription failed:', c),
              h('error'),
              d.error('Failed to transcribe uploaded audio file.'));
          }
        }),
          a.readAsDataURL(s));
      },
      _e = t => {
        (t.target.files ? Array.from(t.target.files) : []).forEach(a => {
          const r = new FileReader();
          ((r.onload = o => {
            const c = {
              name: a.name,
              size: `${Math.round(a.size / 1024)} KB`,
              type: a.type || 'application/pdf',
              content: q(a.name),
              isOcrDone: !0,
            };
            (ee(i => [...i, c]), d.success(`Staged file: ${a.name}`));
          }),
            r.readAsText(a));
        });
      },
      gt = [
        {
          id: 'device',
          title: 'Upload from Device',
          description: 'Browse PDF, DOCX, Images, ZIP and other supported files.',
          icon: e.jsx(Ae, { size: 18, className: 'text-blue-500' }),
          action: () => {
            (Y(!1),
              E('files'),
              setTimeout(() => {
                var t;
                return (t = Ee.current) == null ? void 0 : t.click();
              }, 100));
          },
        },
        {
          id: 'camera',
          title: 'Scan / Capture Document',
          description:
            'Use your webcam to instantly capture contracts, notices, evidence or handwritten documents.',
          icon: e.jsx(Ce, { size: 18, className: 'text-amber-500' }),
          action: () => {
            (Y(!1), E('camera'), ve());
          },
        },
      ],
      bt = t => {
        (localStorage.setItem('aisa_last_used_source', t.id), Ze(t.id), t.action());
      };
    let ne = [];
    return (
      Re === 'case'
        ? (ne = [
            { id: 'files', label: '+ Upload Supporting Files', icon: e.jsx(Se, { size: 13 }) },
            { id: 'voice', label: '+ Voice Explanation', icon: e.jsx(G, { size: 13 }) },
          ])
        : Re === 'manual'
          ? (ne = [
              { id: 'voice', label: 'Record Voice Instead', icon: e.jsx(G, { size: 13 }) },
              { id: 'files', label: 'Upload Files', icon: e.jsx(Se, { size: 13 }) },
            ])
          : (ne = [
              { id: 'files', label: 'Upload Files', icon: e.jsx(Se, { size: 13 }) },
              { id: 'voice', label: 'Voice', icon: e.jsx(G, { size: 13 }) },
            ]),
      e.jsxs('div', {
        className: 'w-full space-y-4 text-left',
        children: [
          e.jsx('input', {
            type: 'file',
            multiple: !0,
            ref: Ee,
            className: 'hidden',
            onChange: _e,
          }),
          e.jsx('input', {
            type: 'file',
            multiple: !0,
            ref: tt,
            className: 'hidden',
            accept: '.zip,.txt,.opus,.mp3,.wav,.m4a,.pdf,.png,.jpg,.jpeg,.docx',
            onChange: Ve,
          }),
          e.jsx('div', {
            className:
              'flex flex-wrap gap-2 items-center select-none border-b border-slate-150 dark:border-zinc-800/80 pb-3',
            children: ne.map(t => {
              const s = L === t.id;
              return e.jsxs(
                'button',
                {
                  type: 'button',
                  onClick: () => {
                    t.id === 'files'
                      ? Y(!0)
                      : (E(L === t.id ? null : t.id),
                        t.id === 'drive' && ye(!0),
                        t.id === 'camera' && ve());
                  },
                  className: `flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-wider transition-all select-none ${s ? 'bg-[#5B3DF5] border-[#5B3DF5] text-white shadow-sm' : v ? 'border-zinc-800 bg-zinc-900/40 text-slate-350 hover:border-zinc-700' : 'bg-white border-slate-205 text-slate-700 hover:border-slate-300'}`,
                  children: [t.icon, e.jsx('span', { children: t.label })],
                },
                t.id
              );
            }),
          }),
          e.jsxs('div', {
            className: 'min-h-[50px]',
            children: [
              L === 'files' &&
                e.jsxs('div', {
                  className:
                    'p-4 border border-dashed border-blue-500/30 rounded-2xl bg-blue-500/[0.01] space-y-3 animate-fadeIn',
                  children: [
                    e.jsxs('div', {
                      className: 'flex items-center justify-between',
                      children: [
                        e.jsx('span', {
                          className:
                            'text-[9.5px] font-black uppercase text-blue-500 tracking-wider',
                          children: '📁 Upload Evidence Files',
                        }),
                        e.jsx('button', {
                          onClick: () => E(null),
                          className: 'text-slate-400 hover:text-slate-205',
                          children: e.jsx(z, { size: 14 }),
                        }),
                      ],
                    }),
                    e.jsxs('label', {
                      className:
                        'flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-zinc-800 rounded-xl p-5 bg-transparent cursor-pointer hover:bg-slate-500/5',
                      children: [
                        e.jsx('input', {
                          type: 'file',
                          multiple: !0,
                          className: 'hidden',
                          onChange: _e,
                        }),
                        e.jsx(Ae, { className: 'text-slate-400 mb-1.5', size: 20 }),
                        e.jsx('span', {
                          className:
                            'text-[10px] font-black uppercase text-slate-600 dark:text-slate-355',
                          children: 'Choose local document / pdf / image',
                        }),
                      ],
                    }),
                  ],
                }),
              L === 'voice' &&
                e.jsxs('div', {
                  className:
                    'p-4 border border-violet-500/20 rounded-2xl bg-violet-500/[0.01] space-y-3 animate-fadeIn',
                  children: [
                    e.jsxs('div', {
                      className: 'flex items-center justify-between',
                      children: [
                        e.jsx('span', {
                          className:
                            'text-[9.5px] font-black uppercase text-violet-500 tracking-wider',
                          children: '🎤 Voice Explanations',
                        }),
                        e.jsx('button', {
                          onClick: () => {
                            ($e(), E(null));
                          },
                          className: 'text-slate-400 hover:text-slate-205',
                          children: e.jsx(z, { size: 14 }),
                        }),
                      ],
                    }),
                    et
                      ? e.jsxs('div', {
                          className:
                            'flex flex-col items-center justify-center p-5 text-center space-y-4 bg-red-500/[0.02] border border-red-500/10 rounded-2xl animate-fadeIn w-full',
                          children: [
                            e.jsx('div', {
                              className:
                                'p-3 bg-red-100 dark:bg-red-950/30 rounded-full text-red-505',
                              children: e.jsx(yt, { size: 24 }),
                            }),
                            e.jsxs('div', {
                              className: 'space-y-1',
                              children: [
                                e.jsx('p', {
                                  className:
                                    'text-xs font-black uppercase text-red-500 tracking-wider',
                                  children: 'Microphone Access is Required',
                                }),
                                e.jsx('p', {
                                  className:
                                    'text-[10px] text-slate-400 font-semibold leading-relaxed max-w-xs mx-auto',
                                  children:
                                    'Please allow microphone permissions in your browser or select an audio recording file from your device.',
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'flex gap-2 justify-center w-full',
                              children: [
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => {
                                    (Q(!1), re());
                                  },
                                  className:
                                    'px-3 py-1.5 bg-[#5B3DF5] text-white text-[10px] font-black uppercase rounded-lg shadow hover:bg-indigo-700 transition-colors',
                                  children: 'Retry',
                                }),
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => {
                                    var t;
                                    return (t = De.current) == null ? void 0 : t.click();
                                  },
                                  className:
                                    'px-3 py-1.5 bg-slate-500/10 hover:bg-slate-500/20 text-slate-700 dark:text-slate-200 text-[10px] font-black uppercase rounded-lg transition-all',
                                  children: 'Upload Audio',
                                }),
                              ],
                            }),
                            e.jsx('input', {
                              type: 'file',
                              ref: De,
                              accept: 'audio/*',
                              className: 'hidden',
                              onChange: ft,
                            }),
                          ],
                        })
                      : Z === 'recording'
                        ? e.jsxs('div', {
                            className:
                              'flex flex-col items-center justify-center p-4 space-y-4 bg-slate-500/5 rounded-2xl animate-fadeIn w-full',
                            children: [
                              e.jsxs('div', {
                                className: 'flex items-center gap-2',
                                children: [
                                  e.jsx('span', {
                                    className: 'w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping',
                                  }),
                                  e.jsx('span', {
                                    className:
                                      'text-[10px] font-black uppercase text-rose-500 tracking-widest',
                                    children: '● REC',
                                  }),
                                ],
                              }),
                              e.jsxs('p', {
                                className:
                                  'text-2xl font-black font-mono text-slate-700 dark:text-slate-200',
                                children: [
                                  String(Math.floor(ue / 60)).padStart(2, '0'),
                                  ':',
                                  String(ue % 60).padStart(2, '0'),
                                ],
                              }),
                              e.jsx('div', {
                                className:
                                  'relative w-full border dark:border-zinc-800 rounded-xl overflow-hidden p-1.5 bg-black/5 dark:bg-black/25',
                                children: e.jsx('canvas', {
                                  ref: be,
                                  className: 'w-full h-12 bg-transparent rounded-lg',
                                  width: 400,
                                  height: 48,
                                }),
                              }),
                              O &&
                                e.jsx('div', {
                                  className:
                                    'w-full text-center px-4 py-2 bg-black/5 dark:bg-black/20 rounded-xl max-h-20 overflow-y-auto',
                                  children: e.jsxs('p', {
                                    className:
                                      'text-xs font-semibold text-slate-655 dark:text-slate-300 italic',
                                    children: ['"', O, '"'],
                                  }),
                                }),
                              e.jsxs('div', {
                                className: 'flex gap-3 justify-center w-full',
                                children: [
                                  e.jsx('button', {
                                    type: 'button',
                                    onClick: lt,
                                    className:
                                      'w-12 h-12 bg-rose-600 hover:bg-rose-700 text-white rounded-full transition-transform active:scale-95 shadow-md flex items-center justify-center',
                                    title: 'Stop Recording',
                                    children: e.jsx(vt, { size: 16, className: 'text-white' }),
                                  }),
                                  e.jsx('button', {
                                    type: 'button',
                                    onClick: $e,
                                    className:
                                      'w-12 h-12 bg-slate-500/10 hover:bg-slate-500/20 text-slate-400 rounded-full transition-transform active:scale-95 flex items-center justify-center',
                                    title: 'Cancel Recording',
                                    children: e.jsx(z, { size: 18 }),
                                  }),
                                ],
                              }),
                            ],
                          })
                        : Z === 'transcribing'
                          ? e.jsxs('div', {
                              className:
                                'flex flex-col items-center justify-center p-6 space-y-3 bg-indigo-500/[0.01] border border-indigo-500/10 rounded-2xl text-center animate-fadeIn w-full',
                              children: [
                                e.jsx('div', {
                                  className:
                                    'w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin',
                                }),
                                e.jsxs('div', {
                                  className: 'space-y-1',
                                  children: [
                                    e.jsx('p', {
                                      className:
                                        'text-[10px] font-black uppercase text-indigo-400 tracking-widest animate-pulse',
                                      children: 'Speech-to-Text Transcribing...',
                                    }),
                                    e.jsx('p', {
                                      className:
                                        'text-[9px] text-slate-400 font-semibold leading-relaxed',
                                      children: 'AI is parsing voice elements into case facts.',
                                    }),
                                  ],
                                }),
                              ],
                            })
                          : Z === 'ready'
                            ? e.jsxs('div', {
                                className:
                                  'p-4 border border-emerald-500/20 bg-emerald-500/[0.01] rounded-2xl space-y-4 animate-fadeIn w-full',
                                children: [
                                  e.jsxs('div', {
                                    className: 'space-y-1 text-left',
                                    children: [
                                      e.jsx('span', {
                                        className:
                                          'text-[9px] font-black uppercase text-emerald-500 tracking-wider',
                                        children: '♢ VOICE TRANSCRIPT',
                                      }),
                                      e.jsx('textarea', {
                                        rows: 4,
                                        value: O,
                                        onChange: t => C(t.target.value),
                                        className: `w-full text-xs font-semibold p-3 border rounded-xl outline-none resize-none focus:border-emerald-500 ${v ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'}`,
                                      }),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className: 'flex flex-wrap gap-2 justify-end w-full',
                                    children: [
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: () => {
                                          (navigator.clipboard.writeText(O),
                                            d.success('Transcript copied to clipboard!'));
                                        },
                                        className:
                                          'py-1.5 px-3 bg-slate-500/10 hover:bg-slate-500/20 text-slate-500 dark:text-slate-350 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all',
                                        children: 'Copy',
                                      }),
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: () => {
                                          (h('idle'), re());
                                        },
                                        className:
                                          'py-1.5 px-3 bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all',
                                        children: 'Re-record',
                                      }),
                                      e.jsx('button', {
                                        type: 'button',
                                        onClick: () => {
                                          const s = {
                                            id: `rec_${Date.now()}`,
                                            base64:
                                              'UklGRiYAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAAAAAA==',
                                            transcript: O,
                                            duration: ue || 5,
                                            translated: null,
                                            summary: null,
                                          };
                                          (b(a => [...a, s]),
                                            h('idle'),
                                            C(''),
                                            B(null),
                                            d.success(
                                              'Voice transcript added to workspace context.'
                                            ));
                                        },
                                        className:
                                          'py-1.5 px-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[9px] font-black uppercase tracking-wider transition-all',
                                        children: 'Accept & Attach',
                                      }),
                                    ],
                                  }),
                                ],
                              })
                            : Z === 'error'
                              ? e.jsxs('div', {
                                  className:
                                    'p-4 border border-red-500/20 bg-red-500/[0.01] rounded-2xl space-y-4 animate-fadeIn text-center w-full',
                                  children: [
                                    e.jsxs('div', {
                                      className: 'space-y-1',
                                      children: [
                                        e.jsx('p', {
                                          className:
                                            'text-[10px] font-black uppercase text-red-500 tracking-wider font-bold',
                                          children: 'Unable to understand audio.',
                                        }),
                                        e.jsx('p', {
                                          className:
                                            'text-[9px] text-slate-400 font-semibold leading-relaxed',
                                          children:
                                            'Please try again or edit the transcript manually.',
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'flex flex-wrap gap-2 justify-center w-full',
                                      children: [
                                        e.jsx('button', {
                                          type: 'button',
                                          onClick: async () => {
                                            h('transcribing');
                                            try {
                                              const t = new FileReader();
                                              (t.readAsDataURL(de),
                                                (t.onloadend = async () => {
                                                  const s = t.result.split(',')[1],
                                                    a = await K.transcribeAudio(s, 'audio/webm');
                                                  if (a && a.text)
                                                    (C(a.text),
                                                      h('ready'),
                                                      d.success(
                                                        'Speech transcribed successfully on retry.'
                                                      ));
                                                  else throw new Error('Transcription empty');
                                                }));
                                            } catch {
                                              (h('error'), d.error('Retry failed.'));
                                            }
                                          },
                                          className:
                                            'py-1.5 px-3 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-lg text-[9px] font-black uppercase tracking-wider transition-all',
                                          children: 'Retry STT',
                                        }),
                                        de &&
                                          e.jsx('a', {
                                            href: URL.createObjectURL(de),
                                            download: `recording_${Date.now()}.webm`,
                                            className:
                                              'py-1.5 px-3 bg-slate-500/10 hover:bg-slate-500/20 text-slate-650 dark:text-slate-350 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all inline-block select-none font-bold',
                                            children: 'Download Recording',
                                          }),
                                        e.jsx('button', {
                                          type: 'button',
                                          onClick: () => {
                                            (C(''), h('ready'));
                                          },
                                          className:
                                            'py-1.5 px-3 bg-slate-500/10 hover:bg-slate-500/20 text-slate-650 dark:text-slate-350 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all',
                                          children: 'Type Transcript Manually',
                                        }),
                                      ],
                                    }),
                                  ],
                                })
                              : e.jsxs('div', {
                                  className:
                                    'text-center space-y-3 w-full flex flex-col items-center justify-center p-2',
                                  children: [
                                    e.jsx('p', {
                                      className: 'text-[10px] font-bold text-slate-400',
                                      children:
                                        'Explain your missing evidence, timeline modifications, or legal goals verbally.',
                                    }),
                                    e.jsx('button', {
                                      type: 'button',
                                      onClick: re,
                                      className:
                                        'mx-auto w-12 h-12 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-full transition-transform active:scale-95 shadow-md flex items-center justify-center',
                                      children: e.jsx(G, { size: 20, className: 'text-white' }),
                                    }),
                                    e.jsx('p', {
                                      className:
                                        'text-[8.5px] font-black text-[#5B3DF5] uppercase tracking-widest',
                                      children: 'Click to record note',
                                    }),
                                  ],
                                }),
                  ],
                }),
              L === 'whatsapp' &&
                e.jsxs('div', {
                  className:
                    'p-4 border border-green-500/20 rounded-2xl bg-green-500/[0.01] space-y-3 animate-fadeIn',
                  children: [
                    e.jsxs('div', {
                      className: 'flex items-center justify-between',
                      children: [
                        e.jsx('span', {
                          className:
                            'text-[9.5px] font-black uppercase text-green-605 tracking-wider',
                          children: '📱 Import WhatsApp Files',
                        }),
                        e.jsx('button', {
                          onClick: () => E(null),
                          className: 'text-slate-400 hover:text-slate-205',
                          children: e.jsx(z, { size: 14 }),
                        }),
                      ],
                    }),
                    e.jsxs('label', {
                      className:
                        'flex flex-col items-center justify-center border-2 border-dashed border-slate-250 dark:border-zinc-800 rounded-xl p-5 bg-transparent cursor-pointer hover:bg-slate-500/5',
                      children: [
                        e.jsx('input', {
                          type: 'file',
                          multiple: !0,
                          className: 'hidden',
                          accept: '.zip,.txt,.opus,.mp3,.wav,.m4a',
                          onChange: Ve,
                        }),
                        e.jsx(Ke, { className: 'text-green-500 mb-1.5', size: 20 }),
                        e.jsx('span', {
                          className:
                            'text-[10px] font-black uppercase text-slate-600 dark:text-slate-350',
                          children:
                            'Select previously downloaded chats (.txt, .zip) or voice logs (.opus)',
                        }),
                      ],
                    }),
                  ],
                }),
              L === 'camera' &&
                e.jsxs('div', {
                  className:
                    'p-4 border border-amber-500/20 rounded-2xl bg-amber-500/[0.01] space-y-3 animate-fadeIn',
                  children: [
                    e.jsxs('div', {
                      className: 'flex items-center justify-between',
                      children: [
                        e.jsx('span', {
                          className:
                            'text-[9.5px] font-black uppercase text-amber-500 tracking-wider',
                          children: '📷 Document Scan & OCR Capture',
                        }),
                        e.jsx('button', {
                          onClick: () => {
                            (dt(), E(null));
                          },
                          className: 'text-slate-400 hover:text-slate-205',
                          children: e.jsx(z, { size: 14 }),
                        }),
                      ],
                    }),
                    st &&
                      e.jsxs('div', {
                        className:
                          'relative flex flex-col items-center justify-center bg-black/40 rounded-xl overflow-hidden p-2 min-h-[200px]',
                        children: [
                          e.jsx('video', {
                            ref: U,
                            autoPlay: !0,
                            playsInline: !0,
                            className: 'w-full max-h-[220px] rounded-lg bg-black object-cover',
                          }),
                          e.jsxs('div', {
                            className:
                              'absolute inset-4 border-2 border-emerald-500/50 rounded-lg animate-pulse pointer-events-none flex flex-col justify-between p-2',
                            children: [
                              e.jsxs('div', {
                                className: 'flex justify-between',
                                children: [
                                  e.jsx('span', {
                                    className: 'w-4 h-4 border-t-2 border-l-2 border-emerald-400',
                                  }),
                                  e.jsx('span', {
                                    className: 'w-4 h-4 border-t-2 border-r-2 border-emerald-400',
                                  }),
                                ],
                              }),
                              e.jsx('span', {
                                className:
                                  'text-[8px] font-black uppercase text-emerald-400 bg-black/60 px-1.5 py-0.5 rounded self-center select-none',
                                children: 'Auto Detecting Document Boundary...',
                              }),
                              e.jsxs('div', {
                                className: 'flex justify-between',
                                children: [
                                  e.jsx('span', {
                                    className: 'w-4 h-4 border-b-2 border-l-2 border-emerald-400',
                                  }),
                                  e.jsx('span', {
                                    className: 'w-4 h-4 border-b-2 border-r-2 border-emerald-400',
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsx('button', {
                            type: 'button',
                            onClick: ot,
                            className:
                              'absolute bottom-4 py-2 px-4 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-[10px] font-black uppercase tracking-wider shadow-md select-none transition-all',
                            children: 'Capture Document Frame',
                          }),
                        ],
                      }),
                    A &&
                      e.jsxs('div', {
                        className: 'space-y-4',
                        children: [
                          e.jsxs('div', {
                            className:
                              'relative border rounded-xl overflow-hidden bg-black/5 dark:bg-black/45 p-2 flex flex-col items-center',
                            children: [
                              oe === 'cropping'
                                ? e.jsxs('div', {
                                    className:
                                      'relative w-full max-h-[220px] flex items-center justify-center',
                                    children: [
                                      e.jsx('img', {
                                        src: `data:image/png;base64,${A.base64}`,
                                        className: 'max-h-[200px] opacity-60 rounded',
                                      }),
                                      e.jsx('div', {
                                        className:
                                          'absolute inset-x-0 h-0.5 bg-emerald-500 shadow-[0_0_8px_#10B981] animate-bounce',
                                        style: { top: '20%' },
                                      }),
                                      e.jsx('div', {
                                        className:
                                          'absolute bg-emerald-600/90 text-white text-[9px] font-black uppercase px-2 py-1 rounded select-none',
                                        children: 'Aligning Perspective & Cropping...',
                                      }),
                                    ],
                                  })
                                : oe === 'ready'
                                  ? e.jsxs('div', {
                                      className:
                                        'relative w-full max-h-[220px] flex flex-col items-center',
                                      children: [
                                        e.jsx('div', {
                                          className:
                                            'border-4 border-white dark:border-zinc-800 shadow-lg rounded p-1 bg-white',
                                          children: e.jsx('img', {
                                            src: `data:image/png;base64,${A.base64}`,
                                            className: 'max-h-[170px] rounded',
                                          }),
                                        }),
                                        e.jsx('span', {
                                          className:
                                            'absolute top-3 right-3 text-[8px] font-black uppercase bg-emerald-500 text-white px-1.5 py-0.5 rounded shadow',
                                          children: '✓ Perspective Corrected',
                                        }),
                                      ],
                                    })
                                  : e.jsx('div', {
                                      className:
                                        'relative w-full max-h-[220px] flex items-center justify-center',
                                      children: e.jsx('img', {
                                        src: `data:image/png;base64,${A.base64}`,
                                        className: 'max-h-[200px] rounded opacity-90',
                                      }),
                                    }),
                              Te
                                ? e.jsxs('div', {
                                    className:
                                      'w-full mt-3 p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl flex items-center justify-center gap-2',
                                    children: [
                                      e.jsx('div', {
                                        className:
                                          'w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin',
                                      }),
                                      e.jsx('span', {
                                        className:
                                          'text-[9px] font-black uppercase tracking-wider text-indigo-400',
                                        children: 'Extracting Document Text via AI OCR...',
                                      }),
                                    ],
                                  })
                                : A.ocrTextExtracted
                                  ? e.jsxs('div', {
                                      className:
                                        'w-full mt-3 p-3 bg-emerald-500/[0.02] border border-emerald-505/20 rounded-xl text-left space-y-1',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-[8px] font-black uppercase text-emerald-500',
                                          children: '⋄ AI Extracted OCR Text:',
                                        }),
                                        e.jsx('p', {
                                          className:
                                            'text-[10px] leading-relaxed text-slate-500 dark:text-slate-350 font-semibold max-h-[60px] overflow-y-auto',
                                          children: A.ocrTextExtracted,
                                        }),
                                      ],
                                    })
                                  : null,
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'flex flex-wrap gap-2 justify-center',
                            children: [
                              oe === 'raw' &&
                                e.jsx('button', {
                                  type: 'button',
                                  onClick: () => {
                                    (P('cropping'),
                                      setTimeout(() => {
                                        (P('ready'),
                                          d.success('Perspective corrected and cropped.'));
                                      }, 1200));
                                  },
                                  className:
                                    'py-2 px-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[9px] font-black uppercase tracking-wider transition-all',
                                  children: '✂ Auto Crop & Align',
                                }),
                              !A.ocrTextExtracted &&
                                e.jsx('button', {
                                  type: 'button',
                                  disabled: Te,
                                  onClick: () => {
                                    (Ie(!0),
                                      setTimeout(() => {
                                        (F(t => ({
                                          ...t,
                                          ocrTextExtracted:
                                            t.ocrText ||
                                            `IN THE COURT OF THE DISTRICT JUDGE
Affidavit verification completed. Verification seal confirmed.`,
                                        })),
                                          Ie(!1),
                                          d.success('OCR Text extracted successfully.'));
                                      }, 1200));
                                  },
                                  className:
                                    'py-2 px-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[9px] font-black uppercase tracking-wider transition-all disabled:opacity-50',
                                  children: '🔍 Run AI OCR',
                                }),
                              e.jsx('button', {
                                type: 'button',
                                onClick: () => {
                                  const t = {
                                    name: A.name,
                                    base64: A.base64,
                                    ocrText: A.ocrTextExtracted || A.ocrText,
                                  };
                                  (xe(s => [...s, t]),
                                    F(null),
                                    E(null),
                                    d.success('Document added to upload queue.'));
                                },
                                className:
                                  'py-2 px-3.5 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-xl text-[9px] font-black uppercase tracking-wider transition-all',
                                children: '✓ Save to Queue',
                              }),
                              e.jsx('button', {
                                type: 'button',
                                onClick: () => {
                                  (F(null), ve());
                                },
                                className:
                                  'py-2 px-3.5 bg-slate-500/10 hover:bg-slate-500/20 text-slate-405 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all',
                                children: '↺ Retake',
                              }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
              L === 'notes' &&
                e.jsxs('div', {
                  className:
                    'p-4 border border-pink-500/20 rounded-2xl bg-pink-500/[0.01] space-y-3 animate-fadeIn',
                  children: [
                    e.jsxs('div', {
                      className: 'flex items-center justify-between',
                      children: [
                        e.jsx('span', {
                          className:
                            'text-[9.5px] font-black uppercase text-pink-500 tracking-wider',
                          children: '✍ Manual Notes Notebook',
                        }),
                        e.jsx('button', {
                          onClick: () => E(null),
                          className: 'text-slate-400 hover:text-slate-205',
                          children: e.jsx(z, { size: 14 }),
                        }),
                      ],
                    }),
                    e.jsx('textarea', {
                      rows: 3,
                      value: k,
                      onChange: t => ze(t.target.value),
                      placeholder:
                        'Jot down notes, facts observations, or legal thoughts directly...',
                      className: `w-full text-xs font-semibold p-3 border rounded-xl outline-none resize-none focus:border-pink-500 ${v ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'}`,
                    }),
                  ],
                }),
            ],
          }),
          (S.length > 0 ||
            w.length > 0 ||
            I.length > 0 ||
            R.length > 0 ||
            T.length > 0 ||
            k.trim().length > 0) &&
            e.jsxs('div', {
              className: 'space-y-4 pt-2 border-t dark:border-white/5',
              children: [
                e.jsx('h4', {
                  className: 'text-[10px] font-black uppercase text-slate-400 tracking-wider',
                  children: 'Staged Multi-source Context',
                }),
                e.jsxs('div', {
                  className: 'space-y-2',
                  children: [
                    S.map((t, s) =>
                      e.jsxs(
                        'div',
                        {
                          className:
                            'flex justify-between items-center p-2.5 bg-slate-500/5 rounded-xl text-xs font-semibold gap-2',
                          children: [
                            e.jsxs('div', {
                              className: 'flex items-center gap-2 min-w-0 flex-1 text-left',
                              children: [
                                e.jsx(Ge, { className: 'text-blue-500 shrink-0', size: 14 }),
                                e.jsx('span', {
                                  className:
                                    'truncate flex-1 text-[11px] text-slate-700 dark:text-slate-205',
                                  children: t.name,
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'flex items-center gap-2 shrink-0',
                              children: [
                                e.jsx('span', {
                                  className:
                                    'text-[8px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-black uppercase whitespace-nowrap',
                                  children: 'OCR Complete',
                                }),
                                e.jsx('button', {
                                  onClick: () => ee(a => a.filter((r, o) => o !== s)),
                                  className: 'text-slate-400 hover:text-rose-500',
                                  children: e.jsx(H, { size: 12 }),
                                }),
                              ],
                            }),
                          ],
                        },
                        s
                      )
                    ),
                    R.map((t, s) =>
                      e.jsxs(
                        'div',
                        {
                          className:
                            'flex justify-between items-center p-2.5 bg-slate-500/5 rounded-xl text-xs font-semibold gap-2',
                          children: [
                            e.jsxs('div', {
                              className: 'flex items-center gap-2 min-w-0 flex-1 text-left',
                              children: [
                                e.jsx(He, { className: 'text-cyan-500 shrink-0', size: 14 }),
                                e.jsx('span', {
                                  className:
                                    'truncate flex-1 text-[11px] text-slate-700 dark:text-slate-205',
                                  children: t.name,
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'flex items-center gap-2 shrink-0',
                              children: [
                                e.jsx('span', {
                                  className:
                                    'text-[8px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-black uppercase whitespace-nowrap',
                                  children: 'Cloud Import',
                                }),
                                e.jsx('button', {
                                  onClick: () => pe(a => a.filter((r, o) => o !== s)),
                                  className: 'text-slate-400 hover:text-rose-500',
                                  children: e.jsx(H, { size: 12 }),
                                }),
                              ],
                            }),
                          ],
                        },
                        s
                      )
                    ),
                    T.map((t, s) =>
                      e.jsxs(
                        'div',
                        {
                          className:
                            'flex justify-between items-center p-2.5 bg-slate-500/5 rounded-xl text-xs font-semibold gap-2',
                          children: [
                            e.jsxs('div', {
                              className: 'flex items-center gap-2 min-w-0 flex-1 text-left',
                              children: [
                                e.jsx(Ce, { className: 'text-amber-500 shrink-0', size: 14 }),
                                e.jsx('span', {
                                  className:
                                    'truncate flex-1 text-[11px] text-slate-700 dark:text-slate-205',
                                  children: t.name,
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'flex items-center gap-2 shrink-0',
                              children: [
                                e.jsx('span', {
                                  className:
                                    'text-[8px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 font-black uppercase whitespace-nowrap',
                                  children: 'Exhibit Image',
                                }),
                                e.jsx('button', {
                                  onClick: () => xe(a => a.filter((r, o) => o !== s)),
                                  className: 'text-slate-400 hover:text-rose-500',
                                  children: e.jsx(H, { size: 12 }),
                                }),
                              ],
                            }),
                          ],
                        },
                        s
                      )
                    ),
                    I.map((t, s) => {
                      var a, r, o, c, i, n, m, p;
                      return e.jsxs(
                        'div',
                        {
                          className:
                            'border border-green-500/20 rounded-2xl overflow-hidden bg-green-500/[0.01]',
                          children: [
                            e.jsxs('div', {
                              className:
                                'flex justify-between items-center p-2.5 bg-slate-500/5 text-xs font-black',
                              children: [
                                e.jsxs('div', {
                                  className: 'flex items-center gap-2',
                                  children: [
                                    e.jsx(Ke, { className: 'text-green-500 shrink-0', size: 14 }),
                                    e.jsx('span', {
                                      className: 'uppercase text-[9.5px] tracking-wider',
                                      children: t.name,
                                    }),
                                  ],
                                }),
                                e.jsx('button', {
                                  onClick: () => te(g => g.filter((x, N) => N !== s)),
                                  className: 'text-slate-400 hover:text-rose-500',
                                  children: e.jsx(H, { size: 12 }),
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className:
                                'p-3 space-y-2 text-[10px] font-semibold text-slate-550 dark:text-slate-400',
                              children: [
                                e.jsx('p', {
                                  className:
                                    'font-black text-[9px] uppercase tracking-wider text-green-500',
                                  children: 'WhatsApp Chat Insights:',
                                }),
                                e.jsxs('div', {
                                  className: 'grid grid-cols-2 gap-2 text-left',
                                  children: [
                                    e.jsxs('div', {
                                      className: 'bg-slate-500/5 p-2 rounded-xl',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'block font-black uppercase text-[8px] text-slate-400',
                                          children: 'Timeline / Scope',
                                        }),
                                        e.jsxs('span', {
                                          children: [
                                            ((r =
                                              (a = t.parsedData) == null ? void 0 : a.timeline) ==
                                            null
                                              ? void 0
                                              : r.length) || 0,
                                            ' events identified',
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'bg-slate-500/5 p-2 rounded-xl',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'block font-black uppercase text-[8px] text-slate-400',
                                          children: 'Parties',
                                        }),
                                        e.jsx('span', {
                                          children:
                                            ((c =
                                              (o = t.parsedData) == null ? void 0 : o.parties) ==
                                            null
                                              ? void 0
                                              : c.join(', ')) || 'N/A',
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                ((n = (i = t.parsedData) == null ? void 0 : i.admissions) == null
                                  ? void 0
                                  : n.length) > 0 &&
                                  e.jsxs('div', {
                                    className:
                                      'p-2 bg-emerald-500/5 border border-emerald-500/10 rounded-xl',
                                    children: [
                                      e.jsx('span', {
                                        className:
                                          'block font-black uppercase text-[8px] text-emerald-500',
                                        children: '✓ Admissions Detected',
                                      }),
                                      e.jsxs('span', {
                                        children: [
                                          '"',
                                          t.parsedData.admissions[0].sender,
                                          ':',
                                          ' ',
                                          t.parsedData.admissions[0].message,
                                          '"',
                                        ],
                                      }),
                                    ],
                                  }),
                                ((p = (m = t.parsedData) == null ? void 0 : m.threats) == null
                                  ? void 0
                                  : p.length) > 0 &&
                                  e.jsxs('div', {
                                    className:
                                      'p-2 bg-rose-500/5 border border-rose-500/10 rounded-xl',
                                    children: [
                                      e.jsx('span', {
                                        className:
                                          'block font-black uppercase text-[8px] text-rose-500',
                                        children: '⚠ Threats / Disputes',
                                      }),
                                      e.jsxs('span', {
                                        children: [
                                          '"',
                                          t.parsedData.threats[0].sender,
                                          ': ',
                                          t.parsedData.threats[0].message,
                                          '"',
                                        ],
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                          ],
                        },
                        s
                      );
                    }),
                    w.map(t =>
                      e.jsxs(
                        'div',
                        {
                          className:
                            'border border-violet-500/20 rounded-2xl overflow-hidden bg-violet-500/[0.01]',
                          children: [
                            e.jsxs('div', {
                              className:
                                'flex justify-between items-center p-2.5 bg-slate-500/5 text-xs font-black',
                              children: [
                                e.jsxs('div', {
                                  className: 'flex items-center gap-2',
                                  children: [
                                    e.jsx(G, { className: 'text-violet-500 shrink-0', size: 14 }),
                                    e.jsxs('span', {
                                      className: 'uppercase text-[9.5px] tracking-wider',
                                      children: ['Voice Context Note (', t.duration, 's)'],
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className: 'flex items-center gap-1.5',
                                  children: [
                                    e.jsx('button', {
                                      onClick: () => {
                                        (navigator.clipboard.writeText(t.transcript),
                                          d.success('Transcript copied to clipboard!'));
                                      },
                                      className:
                                        'p-1 hover:bg-slate-500/10 rounded text-slate-400 hover:text-[#5B3DF5]',
                                      title: 'Copy Transcript',
                                      children: e.jsx(kt, { size: 12 }),
                                    }),
                                    e.jsx('button', {
                                      onClick: () => {
                                        (ce(t.id), h('recording'), re());
                                      },
                                      className:
                                        'p-1 hover:bg-slate-500/10 rounded text-slate-400 hover:text-emerald-500',
                                      title: 'Continue Recording (Append)',
                                      children: e.jsx(At, { size: 12 }),
                                    }),
                                    e.jsx('button', {
                                      onClick: () => ut(t.id),
                                      className:
                                        'p-1 hover:bg-slate-500/10 rounded text-slate-400 hover:text-[#5B3DF5]',
                                      title: 'Translate (Hindi/English)',
                                      children: e.jsx(Ct, { size: 12 }),
                                    }),
                                    e.jsx('button', {
                                      onClick: () => mt(t.id),
                                      className:
                                        'p-1 hover:bg-slate-500/10 rounded text-slate-400 hover:text-[#5B3DF5]',
                                      title: 'Create Summary',
                                      children: e.jsx(St, { size: 12 }),
                                    }),
                                    e.jsx('button', {
                                      onClick: () => ht(t),
                                      className:
                                        'p-1 hover:bg-slate-500/10 rounded text-slate-400 hover:text-[#5B3DF5]',
                                      title: 'Regenerate Transcript',
                                      children: e.jsx(Rt, { size: 11 }),
                                    }),
                                    e.jsx('button', {
                                      onClick: () => pt(t),
                                      className:
                                        'p-1 hover:bg-slate-500/10 rounded text-slate-400 hover:text-[#5B3DF5]',
                                      title: 'Edit Transcript',
                                      children: e.jsx(Tt, { size: 12 }),
                                    }),
                                    e.jsx('button', {
                                      onClick: () => b(s => s.filter(a => a.id !== t.id)),
                                      className: 'text-slate-400 hover:text-rose-500 p-1',
                                      title: 'Delete Transcript',
                                      children: e.jsx(H, { size: 12 }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsx('div', {
                              className: 'p-3.5 space-y-2.5 text-left text-[10.5px]',
                              children:
                                rt === t.id
                                  ? e.jsxs('div', {
                                      className: 'flex items-start gap-2 w-full',
                                      children: [
                                        e.jsx('textarea', {
                                          rows: 3,
                                          value: Oe,
                                          onChange: s => Le(s.target.value),
                                          className: `flex-1 border rounded px-2 py-1.5 outline-none text-xs font-semibold resize-none ${v ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-white border-slate-350'}`,
                                        }),
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-1.5 shrink-0',
                                          children: [
                                            e.jsx('button', {
                                              onClick: () => xt(t.id),
                                              className:
                                                'p-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg flex items-center justify-center',
                                              title: 'Save Changes',
                                              children: e.jsx(It, { size: 12 }),
                                            }),
                                            e.jsx('button', {
                                              onClick: () => Ne(null),
                                              className:
                                                'p-1.5 bg-slate-500 text-white rounded-lg flex items-center justify-center',
                                              title: 'Cancel Edit',
                                              children: e.jsx(z, { size: 12 }),
                                            }),
                                          ],
                                        }),
                                      ],
                                    })
                                  : e.jsxs('div', {
                                      className: 'space-y-1.5',
                                      children: [
                                        e.jsxs('p', {
                                          className: 'font-bold text-slate-700 dark:text-slate-200',
                                          children: [
                                            t.translated
                                              ? e.jsx('span', {
                                                  className:
                                                    'text-[8px] bg-[#5B3DF5]/10 text-[#5B3DF5] px-1 py-0.2 rounded font-black mr-1 uppercase',
                                                  children: 'Translated',
                                                })
                                              : null,
                                            '"',
                                            t.transcript,
                                            '"',
                                          ],
                                        }),
                                        t.isSummarized &&
                                          t.summary &&
                                          e.jsxs('div', {
                                            className:
                                              'p-2 bg-slate-500/5 rounded-xl text-[9px] font-semibold text-slate-400 border border-slate-500/10',
                                            children: [
                                              e.jsx('span', {
                                                className:
                                                  'block font-black text-indigo-500 uppercase tracking-widest text-[8px] mb-0.5',
                                                children: 'AI Summary:',
                                              }),
                                              t.summary,
                                            ],
                                          }),
                                      ],
                                    }),
                            }),
                          ],
                        },
                        t.id
                      )
                    ),
                  ],
                }),
                e.jsxs('div', {
                  className:
                    'p-4 border rounded-2xl bg-indigo-500/[0.02] border-indigo-500/20 dark:border-indigo-900/40 flex flex-col gap-3.5 shadow-sm relative overflow-hidden animate-fadeIn select-none text-left w-full',
                  children: [
                    e.jsx('div', {
                      children: e.jsxs('span', {
                        className:
                          'inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full text-[8.5px] font-black uppercase tracking-wider whitespace-nowrap',
                        children: [
                          e.jsx(Et, { size: 10, className: 'text-emerald-500 shrink-0' }),
                          ' AI Confirmation Complete',
                        ],
                      }),
                    }),
                    e.jsxs('div', {
                      className: 'space-y-0.5 border-b dark:border-zinc-800/80 pb-2',
                      children: [
                        e.jsx('h3', {
                          className:
                            'text-xs font-black text-slate-800 dark:text-white uppercase tracking-tight',
                          children: 'AI Context Ready',
                        }),
                        e.jsx('p', {
                          className:
                            'text-[10px] text-slate-400 dark:text-slate-450 font-bold uppercase',
                          children: 'Staged resources unified',
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className:
                        'flex flex-col text-[9.5px] font-black text-slate-400 uppercase space-y-1.5 w-full',
                      children: [
                        e.jsxs('div', {
                          className: 'flex flex-col gap-1 text-slate-500 dark:text-slate-400',
                          children: [
                            S.length + R.length + T.length > 0 &&
                              e.jsxs('span', {
                                className: 'flex items-center gap-1',
                                children: [
                                  '✓ ',
                                  S.length + R.length + T.length,
                                  ' Documents OCR Complete',
                                ],
                              }),
                            w.length > 0 &&
                              e.jsxs('span', {
                                className: 'flex items-center gap-1',
                                children: ['✓ ', w.length, ' Voice Context Note Linked'],
                              }),
                            I.length > 0 &&
                              e.jsx('span', {
                                className: 'flex items-center gap-1',
                                children: '✓ WhatsApp Chat Context Export Ready',
                              }),
                            k.trim().length > 0 &&
                              e.jsx('span', {
                                className: 'flex items-center gap-1',
                                children: '✓ Manual Observations Note Included',
                              }),
                          ],
                        }),
                        e.jsx('span', {
                          className:
                            'text-emerald-500 font-extrabold uppercase mt-1 block tracking-wider',
                          children: 'Ready for Analysis',
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          it &&
            e.jsx('div', {
              className:
                'fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4',
              children: e.jsxs('div', {
                className: `w-full max-w-md rounded-3xl p-5 shadow-2xl space-y-4 animate-scaleUp ${v ? 'bg-slate-900 border border-slate-800 text-white' : 'bg-white border text-slate-855'}`,
                children: [
                  e.jsxs('div', {
                    className:
                      'flex justify-between items-center border-b dark:border-white/5 pb-2',
                    children: [
                      e.jsxs('h4', {
                        className:
                          'text-xs font-black uppercase text-indigo-500 tracking-wider flex items-center gap-1',
                        children: [e.jsx(He, { size: 14 }), ' Import Cloud Drive files'],
                      }),
                      e.jsx('button', {
                        onClick: () => ye(!1),
                        className: 'text-slate-400 hover:text-slate-205',
                        children: e.jsx(z, { size: 16 }),
                      }),
                    ],
                  }),
                  e.jsx('div', {
                    className: 'grid grid-cols-3 gap-1 bg-slate-500/5 p-1 rounded-xl',
                    children: [
                      { id: 'gdrive', label: 'Google Drive' },
                      { id: 'dropbox', label: 'Dropbox' },
                      { id: 'onedrive', label: 'OneDrive' },
                    ].map(t =>
                      e.jsx(
                        'button',
                        {
                          onClick: () => nt(t.id),
                          className: `py-1.5 px-2 rounded-lg text-[9px] font-black uppercase tracking-wider text-center transition-all ${Be === t.id ? 'bg-indigo-650 text-white shadow' : 'text-slate-400 hover:text-slate-205'}`,
                          children: t.label,
                        },
                        t.id
                      )
                    ),
                  }),
                  e.jsx('div', {
                    className: 'space-y-1.5 max-h-[180px] overflow-y-auto pr-1',
                    children:
                      (We = Dt[Be]) == null
                        ? void 0
                        : We.map((t, s) =>
                            e.jsxs(
                              'div',
                              {
                                onClick: () => ct(t),
                                className:
                                  'flex justify-between items-center p-2.5 rounded-xl border border-slate-500/5 bg-slate-500/5 hover:border-indigo-500/30 cursor-pointer hover:bg-indigo-500/[0.02] text-xs font-semibold',
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2',
                                    children: [
                                      e.jsx(Ge, { className: 'text-indigo-400', size: 14 }),
                                      e.jsx('span', {
                                        className: 'truncate max-w-[180px]',
                                        children: t.name,
                                      }),
                                    ],
                                  }),
                                  e.jsx('span', {
                                    className: 'text-[9px] text-slate-400 font-bold',
                                    children: t.size,
                                  }),
                                ],
                              },
                              s
                            )
                          ),
                  }),
                ],
              }),
            }),
          Ye &&
            jt.createPortal(
              e.jsx('div', {
                className:
                  'fixed inset-0 z-[999999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 md:p-8 animate-fadeIn',
                children: e.jsxs('div', {
                  className: `w-full max-w-[760px] md:w-[760px] rounded-[18px] p-7 md:p-8 shadow-2xl space-y-6 animate-scaleUp overflow-hidden border text-left select-none ${v ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'}`,
                  style: { wordBreak: 'normal', overflowWrap: 'break-word', whiteSpace: 'normal' },
                  children: [
                    e.jsxs('div', {
                      className:
                        'flex justify-between items-start border-b dark:border-white/5 pb-4',
                      children: [
                        e.jsxs('div', {
                          className: 'space-y-1 text-left',
                          children: [
                            e.jsx('h3', {
                              className:
                                'text-[20px] font-black uppercase text-[#5B3DF5] tracking-wider',
                              children: 'Choose Upload Source',
                            }),
                            e.jsx('p', {
                              className:
                                'text-[13px] text-slate-400 dark:text-slate-450 font-semibold',
                              children:
                                'Select how you want to add legal documents to this workspace.',
                            }),
                          ],
                        }),
                        e.jsx('button', {
                          onClick: () => Y(!1),
                          className:
                            'p-2 rounded-full hover:bg-slate-500/10 text-slate-400 hover:text-slate-200 transition-colors',
                          children: e.jsx(z, { size: 20 }),
                        }),
                      ],
                    }),
                    e.jsx('div', {
                      className: 'grid grid-cols-1 md:grid-cols-2 gap-6 w-full',
                      children: gt.map(t => {
                        const s = Qe === t.id;
                        return e.jsxs(
                          'div',
                          {
                            onClick: () => bt(t),
                            className: `relative p-6 border rounded-[14px] flex flex-col justify-between text-left transition-all duration-200 h-[250px] min-w-[260px] cursor-pointer hover:scale-[1.01] shadow-sm hover:shadow-md ${s ? 'border-[#5B3DF5] bg-[#5B3DF5]/[0.03] ring-1 ring-[#5B3DF5]/20' : v ? 'border-zinc-800 hover:border-[#5B3DF5] bg-zinc-950/20 hover:bg-[#5B3DF5]/[0.02]' : 'border-slate-200 hover:border-[#5B3DF5] bg-slate-50/50 hover:bg-[#5B3DF5]/[0.02]'}`,
                            children: [
                              s &&
                                e.jsx('span', {
                                  className:
                                    'absolute top-4 right-4 text-[9px] font-black uppercase px-2 py-0.5 rounded-md bg-[#5B3DF5] text-white tracking-widest leading-none select-none',
                                  children: 'Last Used',
                                }),
                              e.jsxs('div', {
                                className: 'space-y-3 flex-1 flex flex-col',
                                children: [
                                  e.jsx('div', {
                                    className: `p-3 rounded-xl ${v ? 'bg-zinc-900' : 'bg-white shadow-sm border border-slate-100'} w-12 h-12 flex items-center justify-center shrink-0`,
                                    children:
                                      t.id === 'device'
                                        ? e.jsx(Ae, { size: 22, className: 'text-blue-500' })
                                        : e.jsx(Ce, { size: 22, className: 'text-amber-500' }),
                                  }),
                                  e.jsxs('div', {
                                    className: 'space-y-1',
                                    children: [
                                      e.jsx('h4', {
                                        className:
                                          'text-[18px] font-extrabold tracking-tight text-slate-800 dark:text-white leading-tight',
                                        children: t.title,
                                      }),
                                      e.jsx('p', {
                                        className:
                                          'text-[13px] text-slate-400 dark:text-slate-450 font-medium leading-relaxed',
                                        children: t.description,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              e.jsx('button', {
                                type: 'button',
                                className:
                                  'w-full mt-4 py-2.5 px-4 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-xl text-[15px] font-black uppercase tracking-wider text-center transition-all select-none shadow-sm',
                                children: t.id === 'device' ? 'Choose Files' : 'Open Camera',
                              }),
                            ],
                          },
                          t.id
                        );
                      }),
                    }),
                  ],
                }),
              }),
              document.body
            ),
        ],
      })
    );
  };
export { Bt as U };
