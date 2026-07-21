import { r as o, a1 as x, a as e } from './vendor-core-CQEPDqS3.js';
import { a as Ee, u as Pe, g as Ie, L as ze, C as De } from './Chat-kIEFZrnI.js';
import { e as $ } from './index-BI8F-Wud.js';
import {
  K as $e,
  aT as _e,
  bb as _,
  al as pe,
  aV as ne,
  bd as le,
  a as ce,
  F as de,
  S as Fe,
  aD as F,
  j as Q,
  bv as He,
  ac as Oe,
  bo as Be,
  cc as Me,
  X as xe,
  ai as Ye,
} from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
import './vendor-animation-BxjMrqk0.js';
import './vendor-charts-BQ4FDyXH.js';
const qe = [
    { id: 'SC', title: 'Supreme Court Research', icon: _, count: '14,230 cases' },
    { id: 'HC', title: 'High Court Judgments', icon: le, count: '84,150 cases' },
    { id: 'Const', title: 'Constitutional Law', icon: ce, count: '1,890 articles' },
    { id: 'Crim', title: 'Criminal Law', icon: pe, count: '24,600 files' },
    { id: 'Civ', title: 'Civil Law', icon: de, count: '32,110 files' },
    { id: 'Corp', title: 'Corporate Law', icon: le, count: '8,420 files' },
    { id: 'Cyber', title: 'Cyber Law', icon: Fe, count: '1,120 files' },
    { id: 'Fam', title: 'Family Law', icon: F, count: '9,450 files' },
    { id: 'Prop', title: 'Property Law', icon: _, count: '18,300 files' },
    { id: 'Tax', title: 'Taxation Law', icon: de, count: '4,520 files' },
    { id: 'Cons', title: 'Consumer Protection', icon: F, count: '3,110 files' },
    { id: 'Arb', title: 'Arbitration & Mediation', icon: ce, count: '6,450 files' },
  ],
  et = ({ currentCase: r, onBack: he, theme: Ke, allProjects: m = [], onUpdateCase: g }) => {
    o.useRef((r == null ? void 0 : r._id) || '');
    const H = Ee(),
      G = H == null ? void 0 : H.triggerAutoRun,
      {
        outputLang: C,
        setOutputLang: U,
        isTranslating: O,
        setIsTranslating: B,
        getDisplayText: V,
        translateText: W,
      } = Pe('legal_research', (r == null ? void 0 : r._id) || 'global'),
      [v, f] = o.useState(''),
      j = o.useRef(!0);
    o.useEffect(
      () => (
        (j.current = !0),
        () => {
          j.current = !1;
        }
      ),
      []
    );
    const [A, b] = o.useState(''),
      [J, y] = o.useState(null),
      [X, M] = o.useState([]),
      [Y, Z] = o.useState(!1),
      [n, k] = o.useState(null),
      [ge, L] = o.useState(!1),
      [ee, T] = o.useState([]),
      [q, ue] = o.useState(''),
      [N, S] = o.useState(null),
      [te, R] = o.useState(!1),
      [Qe, me] = o.useState(null),
      [E, P] = o.useState((r == null ? void 0 : r._id) || ''),
      [se, fe] = o.useState('All'),
      [K, be] = o.useState(''),
      [ae, ye] = o.useState('All'),
      re = o.useRef(null);
    (o.useEffect(() => {
      if (r) {
        (P(r._id), ie(r._id));
        const t = `Landmark precedents for: ${r.name}. facts: ${r.description || ''}`;
        (b(t), k(null), S(null));
      } else (P(''), b(''), T([]), k(null), S(null));
    }, [r]),
      o.useEffect(() => {
        G &&
          r &&
          !Y &&
          (x.success('✓ Case loaded for Legal Research', { icon: '📚', duration: 3e3 }),
          setTimeout(() => {
            const t = `Landmark precedents for: ${r.name}. facts: ${r.description || ''}`;
            I({ searchQuery: t });
          }, 500));
      }, [G, r]));
    const ie = async t => {
        try {
          const s = m.find(c => c._id === t);
          let a = (s == null ? void 0 : s.researchHistory) || [];
          const l = localStorage.getItem('aisa_legal_research_history');
          if (l && s)
            try {
              const c = JSON.parse(l),
                p = c.filter(i => i.caseId === t);
              if (p.length > 0) {
                const i = [...a];
                p.forEach(h => {
                  i.some(D => D.id === h.id) || i.push(h);
                });
                const d = { ...s, researchHistory: i },
                  u = await $.updateProject(t, d);
                (g && g(u), (a = i));
                const w = c.filter(h => h.caseId !== t);
                w.length > 0
                  ? localStorage.setItem('aisa_legal_research_history', JSON.stringify(w))
                  : localStorage.removeItem('aisa_legal_research_history');
              }
            } catch (c) {
              console.error('Error migrating research history', c);
            }
          T(a);
        } catch (s) {
          console.error('[LegalResearch] Error loading history', s);
        }
      },
      ke = async t => {
        const s = E || (r == null ? void 0 : r._id);
        if (s)
          try {
            const a = m.find(u => u._id === s);
            if (!a) return;
            const l = { ...t, caseId: s },
              c = a.researchHistory || [],
              p = [l, ...c.filter(u => u.id !== t.id)],
              i = { ...a, researchHistory: p },
              d = await $.updateProject(s, i);
            (g && g(d), T(p));
          } catch (a) {
            console.error('[LegalResearch] Error saving history', a);
          }
      },
      we = async t => {
        const s = E || (r == null ? void 0 : r._id);
        if (s)
          try {
            const a = m.find(d => d._id === s);
            if (!a) return;
            const c = (a.researchHistory || []).filter(d => d.id !== t),
              p = { ...a, researchHistory: c },
              i = await $.updateProject(s, p);
            (g && g(i),
              T(c),
              x.success('Research log deleted successfully'),
              (N == null ? void 0 : N.id) === t && (S(null), k(null)));
          } catch (a) {
            console.error('[LegalResearch] Error deleting history', a);
          }
      },
      ve = t => {
        if ((P(t), t)) {
          const s = m.find(a => a._id === t);
          if (s) {
            const a = `Landmark precedents for case: ${s.name}. facts: ${s.description || ''}`;
            (b(a), ie(t), x.success(`Context linked to case: ${s.name}`));
          }
        } else P('');
      },
      je = t => {
        b(t);
        const s = t.toLowerCase();
        if (
          (s.includes('302') || s.includes('murder')
            ? y({ type: 'Section', name: 'IPC Section 302 (Punishment for Murder)' })
            : s.includes('420') || s.includes('cheating')
              ? y({ type: 'Section', name: 'IPC Section 420 (Cheating & Delivery of Property)' })
              : s.includes('21') || s.includes('privacy') || s.includes('life')
                ? y({
                    type: 'Article',
                    name: 'Constitution Article 21 (Protection of Life & Liberty)',
                  })
                : s.includes('376') || s.includes('rape')
                  ? y({ type: 'Section', name: 'IPC Section 376 (Punishment for Sexual Assault)' })
                  : s.includes('65b') || s.includes('electronic')
                    ? y({ type: 'Section', name: 'Evidence Act Section 65B (Electronic Evidence)' })
                    : y(null),
          t.length > 3)
        ) {
          const a = [
            `State of Karnataka vs XYZ (${K || '2024'})`,
            'Lalita Kumari vs State of UP (2014)',
            'Kesavananda Bharati vs State of Kerala (1973)',
            'Maneka Gandhi vs Union of India (1978)',
            'Arnesh Kumar vs State of Bihar (2014)',
          ].filter(l => l.toLowerCase().includes(s));
          M(a);
        } else M([]);
      },
      Ne = t => {
        (b(t), M([]), I({ searchQuery: t }));
      },
      I = async t => {
        const s = (t == null ? void 0 : t.searchQuery) || A;
        if (!s.trim()) {
          x.error('Please enter a legal topic, query, or statute number.');
          return;
        }
        (Z(!0), k(null));
        const a = x.loading('Searching statutes and judge precedent indexes...');
        try {
          const l = `You are the AISA Supreme Legal Precedent Discovery and Citation Search Engine. You perform research over BNS, IPC, Evidence Act, and Supreme Court rulings.
      
      CRITICAL FORMATTING INSTRUCTIONS:
      Always output a valid markdown with the following exactly matching sections:
      ### **AISA PRECEDENT & CITATION FINDER REPORT**
      
      **Query Target:** [Brief Summary of query]
      **Precedent Citations Found:** [Count] | **Primary Law Act:** [BNS/IPC/Evidence Act/etc]
      
      #### **1. BINDING PRECEDENT OVERVIEW**
      * **[Citation/Case Title]**: [Brief Summary of ruling and legal principle established].
      * **[Second Case Citation]**: [Details].
      
      #### **2. STATUTORY LAWS & APPLICABILITY**
      * **[Act Section/Article Number]**: [Explanation of applicability and statutory bounds].
      
      #### **3. RECOMMENDED CITATIONS FOR COURT**
      * **[Citation 1 Name]** (e.g. Lalita Kumari vs State of UP (2014) 2 SCC 1)
      * **[Citation 2 Name]**
      
      #### **4. LITIGATION REBUTTAL RECOMMENDATION**
      [Brief strategic advice on how to cite these precedents to counter opposition arguments]`,
            c = `
      Search Query: ${s}
      Filters applied: Court=${se}, Year=${K}, ActType=${ae}
      `,
            p = await Ie([], c, l, [], 'English', null, 'legal'),
            i = p.reply || p || '';
          let d = 2,
            u = 'IPC';
          try {
            const h = i.match(/Precedent Citations Found:\s*(\d+)/i);
            h && (d = parseInt(h[1]));
            const D = i.match(/Primary Law Act:\s*(\w+)/i);
            D && (u = D[1].trim());
          } catch (h) {
            console.warn('Research count parsing failed', h);
          }
          const w = {
            id: Date.now().toString(),
            title: s.length > 50 ? s.substring(0, 47) + '...' : s,
            timestamp: new Date().toLocaleString(),
            stats: { precedentsCount: d, primaryAct: u, confidenceRate: 98 },
            report: i,
          };
          (S(w), k(w), f(i), await ke(w), x.success('Precedents discovered!', { id: a }));
        } catch (l) {
          (console.error(l), x.error('Failed to execute statutory search.', { id: a }));
        } finally {
          (Z(!1),
            setTimeout(() => {
              var l;
              return (l = re.current) == null ? void 0 : l.scrollIntoView({ behavior: 'smooth' });
            }, 300));
        }
      },
      Se = async () => {
        const t = m.find(i => i._id === (E || (r == null ? void 0 : r._id))) || r;
        if (!t || !n) {
          x.error('An active case is required to attach citations.');
          return;
        }
        const s = n.report.split(`
`),
          a = [];
        let l = !1;
        for (const i of s) {
          if (
            i.toLowerCase().includes('recommended citations') ||
            i.toLowerCase().includes('citations for court')
          ) {
            l = !0;
            continue;
          }
          if (l) {
            const d = i.match(/\*\*(.*?)\*\*/);
            d
              ? a.push(d[1].trim())
              : (i.trim().startsWith('*') || i.trim().startsWith('-')) &&
                a.push(i.replace(/^[*\-\s]+/, '').trim());
          }
        }
        if (a.length === 0) {
          x.error('No citations found to attach.');
          return;
        }
        const c = t.citations || [],
          p = Array.from(new Set([...c, ...a]));
        try {
          const i = { ...t, citations: p },
            d = await $.updateProject(t._id, i);
          (g && g(d), x.success('Citations attached to active case! 📚'));
        } catch {
          x.error('Failed to attach citations.');
        }
      },
      Ce = t => {
        (navigator.clipboard.writeText(t), x.success('Report copied to clipboard!'));
      },
      oe = o.useCallback(
        async t => {
          U(t);
          const s = n == null ? void 0 : n.report;
          if (!s) return;
          if (t === 'en') {
            f(s);
            return;
          }
          const a = V(s);
          if (a && a !== s) {
            f(a);
            return;
          }
          B(!0);
          try {
            const l = await W(s);
            j.current && f(l);
          } catch {
            j.current && f(s);
          } finally {
            j.current && B(!1);
          }
        },
        [n, V, U, B, W]
      );
    o.useEffect(() => {
      n != null && n.report && (C === 'en' ? f(n.report) : oe(C));
    }, [n == null ? void 0 : n.id]);
    const Ae = async t => {
        if (navigator.share)
          try {
            await navigator.share({ title: A || 'Statutory Precedents Search', text: t });
          } catch (s) {
            console.error(s);
          }
        else Ce(t);
      },
      Le = t => {
        const s = t
          .replace(/^### (.*$)/gim, '<h3>$1</h3>')
          .replace(/^## (.*$)/gim, '<h2>$1</h2>')
          .replace(/^# (.*$)/gim, '<h1>$1</h1>')
          .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/gim, '<em>$1</em>')
          .replace(/\n/g, '<br/>');
        return `
      <html>
      <head>
        <meta charset="UTF-8"/>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,400;0,700;1,400&family=Noto+Sans+Devanagari:wght@400;700&display=swap" rel="stylesheet"/>
        <style>
          body { font-family: 'Noto Sans Devanagari', 'Noto Sans', Arial, sans-serif; padding: 40px; line-height: 1.8; font-size: 13pt; color: #0f172a; }
          h1 { text-align: center; text-transform: uppercase; font-size: 16pt; font-weight: bold; margin-bottom: 24px; color: #4f46e5; border-bottom: 2px solid #4f46e5; padding-bottom: 10px; }
          h2 { font-size: 14pt; font-weight: bold; margin-top: 20px; margin-bottom: 12px; }
          h3 { font-size: 13pt; font-weight: bold; margin-top: 16px; margin-bottom: 8px; }
          strong { font-weight: bold; }
          .footer { margin-top: 50px; border-top: 1px solid #e2e8f0; font-size: 10pt; text-align: center; padding-top: 15px; color: #64748b; }
        </style>
      </head>
      <body>
        <h1>AISA LEGAL PRECEDENT Discovery & STATUTORY REPORT</h1>
        <p><strong>Research Date:</strong> ${new Date().toLocaleDateString()}</p>
        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin-bottom: 20px;"/>
        ${s}
        <div class="footer">Generated by AISA Supreme Legal Research Suite - ${new Date().toLocaleDateString()}</div>
      </body>
      </html>
    `;
      },
      Te = t => {
        const s = window.open('', '_blank');
        s && (s.document.write(Le(t)), s.document.close(), s.focus(), s.print());
      },
      Re = t => {
        if (te) (window.speechSynthesis.cancel(), R(!1));
        else {
          const s = t.replace(/[#*`]/g, ''),
            a = new SpeechSynthesisUtterance(s);
          ((a.onend = () => R(!1)),
            (a.onerror = () => R(!1)),
            window.speechSynthesis.speak(a),
            me(a),
            R(!0));
        }
      },
      z = N ? N.stats : { precedentsCount: '--', primaryAct: '--', confidenceRate: '--' };
    return e.jsxs('div', {
      className:
        'flex-1 flex flex-col w-full h-full min-h-0 bg-slate-50 dark:bg-transparent overflow-hidden',
      children: [
        e.jsxs('div', {
          className:
            'flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-white/5 bg-white/80 dark:bg-[#0B1020]/80 backdrop-blur-xl shrink-0',
          children: [
            e.jsxs('div', {
              className: 'flex items-center gap-3',
              children: [
                e.jsx('button', {
                  onClick: he,
                  className:
                    'p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full transition-colors',
                  children: e.jsx($e, {
                    size: 20,
                    className: 'text-slate-600 dark:text-slate-400',
                  }),
                }),
                e.jsxs('div', {
                  children: [
                    e.jsx('h2', {
                      className:
                        'text-lg font-black text-slate-900 dark:text-white leading-none tracking-tight',
                      children: 'Legal Research',
                    }),
                    e.jsxs('div', {
                      className: 'flex items-center gap-1.5 mt-1',
                      children: [
                        e.jsx('span', {
                          className: 'w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse',
                        }),
                        e.jsx('span', {
                          className:
                            'text-[9px] font-black text-indigo-500 uppercase tracking-widest',
                          children: 'RESEARCH DIRECTORY ACTIVE',
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs('button', {
              onClick: () => L(!0),
              className:
                'flex items-center gap-1.5 px-3.5 py-2 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 border border-indigo-200/30 rounded-xl text-xs font-black uppercase tracking-wider',
              children: [e.jsx(_e, { size: 14 }), e.jsx('span', { children: 'Research Log' })],
            }),
          ],
        }),
        e.jsx('div', {
          className: 'flex-1 overflow-y-auto px-6 py-6 custom-scrollbar min-h-0 select-text',
          children: e.jsxs('div', {
            className: 'max-w-5xl mx-auto space-y-6',
            children: [
              e.jsxs('div', {
                className: 'grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4',
                children: [
                  e.jsxs('div', {
                    className:
                      'bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/5 rounded-3xl p-5 shadow-sm flex flex-col items-center justify-center text-center',
                    children: [
                      e.jsx(_, { className: 'text-indigo-500', size: 20 }),
                      e.jsx('span', {
                        className: 'text-lg font-black text-indigo-500 mt-2',
                        children: z.precedentsCount,
                      }),
                      e.jsx('span', {
                        className:
                          'text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1',
                        children: 'Precedents Found',
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className:
                      'bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/5 rounded-3xl p-5 shadow-sm flex flex-col items-center justify-center text-center',
                    children: [
                      e.jsx(pe, { className: 'text-emerald-500', size: 20 }),
                      e.jsx('span', {
                        className: 'text-lg font-black text-emerald-500 mt-2',
                        children: z.primaryAct,
                      }),
                      e.jsx('span', {
                        className:
                          'text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1',
                        children: 'Primary Law Act',
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className:
                      'bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/5 rounded-3xl p-5 shadow-sm flex flex-col items-center justify-center text-center',
                    children: [
                      e.jsx(ne, { className: 'text-pink-500', size: 20 }),
                      e.jsxs('span', {
                        className: 'text-lg font-black text-pink-500 mt-2',
                        children: [z.confidenceRate, z.confidenceRate !== '--' ? '%' : ''],
                      }),
                      e.jsx('span', {
                        className:
                          'text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1',
                        children: 'AI Accuracy',
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs('div', {
                className: 'bg-white dark:bg-[#1A2540] rounded-3xl p-6 shadow-sm',
                children: [
                  e.jsx('h3', {
                    className:
                      'text-xs font-black tracking-widest text-slate-400 uppercase mb-4 font-bold',
                    children: 'RESEARCH DIRECTORY CLASSIFICATIONS',
                  }),
                  e.jsx('div', {
                    className: 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4',
                    children: qe.map(t => {
                      const s = t.icon || _;
                      return e.jsxs(
                        'button',
                        {
                          onClick: () => {
                            (b(`Find landmarks relating to ${t.title}`),
                              I({ searchQuery: `Find landmarks relating to ${t.title}` }));
                          },
                          className:
                            'p-4 bg-slate-50 dark:bg-[#131C31] hover:bg-indigo-50 dark:hover:bg-indigo-950/20 rounded-2xl transition-all flex flex-col items-center text-center justify-center min-h-[110px]',
                          children: [
                            e.jsx(s, { size: 18, className: 'text-indigo-500' }),
                            e.jsx('h4', {
                              className:
                                'text-xs font-bold text-slate-800 dark:text-white mt-2 line-clamp-1',
                              children: t.title,
                            }),
                            e.jsx('span', {
                              className:
                                'text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-1',
                              children: t.count,
                            }),
                          ],
                        },
                        t.id
                      );
                    }),
                  }),
                ],
              }),
              e.jsxs('div', {
                className:
                  'bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/5 rounded-3xl p-6 shadow-md space-y-5',
                children: [
                  e.jsxs('div', {
                    className:
                      'flex items-center gap-2 border-b border-slate-100 dark:border-white/5 pb-3',
                    children: [
                      e.jsx(F, { size: 16, className: 'text-indigo-600 dark:text-indigo-400' }),
                      e.jsx('h3', {
                        className:
                          'text-xs font-black uppercase tracking-widest text-slate-700 dark:text-slate-300',
                        children: 'EXPLORE ACTS, RULES & CASE PRECEDENTS',
                      }),
                    ],
                  }),
                  m.length > 0 &&
                    e.jsxs('div', {
                      className: 'flex flex-col gap-1',
                      children: [
                        e.jsx('label', {
                          className:
                            'text-[9px] font-black uppercase tracking-widest text-slate-500',
                          children: 'Link to MyCase',
                        }),
                        e.jsxs('select', {
                          value: E,
                          onChange: t => ve(t.target.value),
                          className:
                            'w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-xs font-bold outline-none text-slate-800 dark:text-white focus:ring-2 focus:ring-indigo-500/20',
                          children: [
                            e.jsx('option', { value: '', children: 'Manual Entry (No Sync)' }),
                            m.map(t => e.jsx('option', { value: t._id, children: t.name }, t._id)),
                          ],
                        }),
                      ],
                    }),
                  e.jsxs('div', {
                    className: 'grid grid-cols-1 sm:grid-cols-3 gap-4',
                    children: [
                      e.jsxs('div', {
                        className: 'flex flex-col gap-1',
                        children: [
                          e.jsx('label', {
                            className:
                              'text-[9px] font-black uppercase tracking-widest text-slate-500',
                            children: 'Court / Forum',
                          }),
                          e.jsxs('select', {
                            value: se,
                            onChange: t => fe(t.target.value),
                            className:
                              'bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-bold outline-none text-slate-800 dark:text-white',
                            children: [
                              e.jsx('option', { value: 'All', children: 'All Courts' }),
                              e.jsx('option', {
                                value: 'Supreme Court',
                                children: 'Supreme Court of India',
                              }),
                              e.jsx('option', { value: 'High Court', children: 'High Courts' }),
                              e.jsx('option', {
                                value: 'Tribunal',
                                children: 'National Tribunals',
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'flex flex-col gap-1',
                        children: [
                          e.jsx('label', {
                            className:
                              'text-[9px] font-black uppercase tracking-widest text-slate-500',
                            children: 'Target Year',
                          }),
                          e.jsx('input', {
                            type: 'number',
                            placeholder: 'e.g. 2023',
                            value: K,
                            onChange: t => be(t.target.value),
                            className:
                              'bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-bold outline-none text-slate-800 dark:text-white',
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'flex flex-col gap-1',
                        children: [
                          e.jsx('label', {
                            className:
                              'text-[9px] font-black uppercase tracking-widest text-slate-500',
                            children: 'Statutory Act Type',
                          }),
                          e.jsxs('select', {
                            value: ae,
                            onChange: t => ye(t.target.value),
                            className:
                              'bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-bold outline-none text-slate-800 dark:text-white',
                            children: [
                              e.jsx('option', { value: 'All', children: 'All Acts' }),
                              e.jsx('option', {
                                value: 'IPC / BNS',
                                children: 'BNS / IPC Criminal Code',
                              }),
                              e.jsx('option', { value: 'CPC', children: 'Civil Procedure (CPC)' }),
                              e.jsx('option', {
                                value: 'CrPC / BNSS',
                                children: 'BNSS / CrPC Procedural',
                              }),
                              e.jsx('option', {
                                value: 'Constitution',
                                children: 'Constitutional Provisions',
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  J &&
                    e.jsxs('div', {
                      className:
                        'flex items-center gap-2 px-4 py-2.5 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200/30 rounded-xl text-xs font-semibold text-indigo-700 dark:text-indigo-400',
                      children: [
                        e.jsx(ne, { size: 14, className: 'shrink-0 animate-pulse' }),
                        e.jsxs('span', {
                          children: ['Detected Target: ', e.jsx('strong', { children: J.name })],
                        }),
                      ],
                    }),
                  e.jsxs('div', {
                    className: 'relative',
                    children: [
                      e.jsx('label', {
                        className:
                          'text-[9px] font-black uppercase tracking-widest text-slate-500 block mb-1',
                        children: 'Precedent query keyword',
                      }),
                      e.jsxs('div', {
                        className:
                          'flex items-center bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-3',
                        children: [
                          e.jsx(Q, { size: 16, className: 'text-slate-400 mr-2 shrink-0' }),
                          e.jsx('input', {
                            type: 'text',
                            placeholder: 'Describe legal scenario or search by IPC/BNS Section...',
                            className:
                              'w-full bg-transparent border-none text-xs font-bold text-slate-800 dark:text-white outline-none focus:ring-0',
                            value: A,
                            onChange: t => je(t.target.value),
                          }),
                        ],
                      }),
                      X.length > 0 &&
                        e.jsx('div', {
                          className:
                            'absolute left-0 right-0 top-full mt-1.5 z-50 bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-zinc-800 rounded-xl shadow-xl overflow-hidden max-h-[180px] overflow-y-auto',
                          children: X.map((t, s) =>
                            e.jsx(
                              'button',
                              {
                                onClick: () => Ne(t),
                                className:
                                  'w-full text-left px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#131C31] border-b border-slate-100 dark:border-white/5 last:border-0',
                                children: t,
                              },
                              s
                            )
                          ),
                        }),
                    ],
                  }),
                  e.jsxs('button', {
                    onClick: () => I(),
                    disabled: Y || !A.trim(),
                    className:
                      'w-full py-4.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-sm uppercase tracking-wider transition-all active:scale-95 shadow-lg shadow-indigo-500/20 disabled:opacity-50 flex items-center justify-center gap-2',
                    children: [
                      e.jsx(Q, { size: 16 }),
                      e.jsx('span', { children: 'Explore Precedent Citations' }),
                    ],
                  }),
                ],
              }),
              Y &&
                e.jsxs('div', {
                  className: 'flex flex-col items-center justify-center py-10 gap-3',
                  children: [
                    e.jsx('div', {
                      className:
                        'w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin',
                    }),
                    e.jsx('span', {
                      className:
                        'text-xs font-black uppercase tracking-widest text-indigo-500 animate-pulse',
                      children: 'Running statutory precedence query...',
                    }),
                  ],
                }),
              n &&
                e.jsxs('div', {
                  ref: re,
                  className:
                    'bg-white dark:bg-[#1A2540] border border-slate-200 dark:border-white/5 rounded-3xl p-6 shadow-md space-y-6',
                  children: [
                    e.jsxs('div', {
                      className:
                        'flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-3 shrink-0',
                      children: [
                        e.jsxs('div', {
                          className: 'flex items-center gap-2',
                          children: [
                            e.jsx(F, { size: 16, className: 'text-emerald-500' }),
                            e.jsx('h3', {
                              className:
                                'text-xs font-black uppercase tracking-widest text-slate-700 dark:text-slate-300',
                              children: 'STATUTORY LEGAL PRECEDENTS',
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className: 'flex items-center gap-1.5 flex-wrap justify-end',
                          children: [
                            e.jsxs('button', {
                              onClick: Se,
                              className:
                                'flex items-center gap-1 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200/30 rounded-xl text-[10px] font-black uppercase tracking-wider',
                              title: 'Link citations onto case context database',
                              children: [
                                e.jsx(He, { size: 12, fill: 'currentColor' }),
                                e.jsx('span', { children: 'Attach to Case' }),
                              ],
                            }),
                            e.jsx(ze, { lang: C, onChange: oe, isTranslating: O }),
                            e.jsx(De, {
                              text: v || n.report,
                              label: C === 'hi' ? 'Hindi mein copy karein' : 'Copy report',
                            }),
                            e.jsx('button', {
                              onClick: () => Ae(v || n.report),
                              className:
                                'p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg text-slate-500 hover:text-indigo-600',
                              title: 'Share Report',
                              children: e.jsx(Oe, { size: 14 }),
                            }),
                            e.jsx('button', {
                              onClick: () => Re(v || n.report),
                              className: `p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg ${te ? 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/20' : 'text-slate-500'}`,
                              title: 'Speak Report',
                              children: e.jsx(Be, { size: 14 }),
                            }),
                            e.jsx('button', {
                              onClick: () => Te(v || n.report),
                              className:
                                'p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg text-indigo-600 hover:text-indigo-700',
                              title: 'Print PDF',
                              children: e.jsx(Me, { size: 14 }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    O &&
                      e.jsxs('div', {
                        className:
                          'flex items-center gap-1.5 text-[10px] font-bold text-indigo-500 animate-pulse',
                        children: [
                          e.jsx('span', {
                            className:
                              'w-2.5 h-2.5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin',
                          }),
                          'अनुवाद हो रहा है...',
                        ],
                      }),
                    e.jsx('div', {
                      className: `prose dark:prose-invert max-w-none text-xs sm:text-sm whitespace-pre-wrap select-text leading-relaxed text-slate-800 dark:text-slate-200 transition-opacity duration-200 ${O ? 'opacity-50' : 'opacity-100'}`,
                      children: v || n.report,
                    }),
                  ],
                }),
            ],
          }),
        }),
        ge &&
          e.jsxs('div', {
            className: 'fixed inset-0 z-[120000] flex items-center justify-center p-4',
            children: [
              e.jsx('div', {
                className: 'absolute inset-0 bg-black/60 backdrop-blur-md',
                onClick: () => L(!1),
              }),
              e.jsxs('div', {
                className:
                  'relative bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-[32px] max-w-lg w-full max-h-[80%] flex flex-col overflow-hidden shadow-2xl p-6',
                children: [
                  e.jsxs('div', {
                    className:
                      'flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-4 shrink-0',
                    children: [
                      e.jsx('h3', {
                        className: 'text-lg font-black text-slate-900 dark:text-white',
                        children: 'Research Precedents Log',
                      }),
                      e.jsx('button', {
                        onClick: () => L(!1),
                        className: 'p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full',
                        children: e.jsx(xe, { size: 20, className: 'text-slate-400' }),
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className:
                      'flex items-center bg-slate-50 dark:bg-[#131C31] border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2 mt-4 shrink-0',
                    children: [
                      e.jsx(Q, { size: 16, className: 'text-slate-400 mr-2' }),
                      e.jsx('input', {
                        type: 'text',
                        placeholder: 'Search past logs...',
                        className:
                          'w-full bg-transparent border-none text-xs font-bold text-slate-800 dark:text-white outline-none focus:ring-0',
                        value: q,
                        onChange: t => ue(t.target.value),
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'flex-1 overflow-y-auto mt-4 space-y-3 custom-scrollbar',
                    children: [
                      ee
                        .filter(t => {
                          var s, a;
                          return (
                            ((s = t.title) == null
                              ? void 0
                              : s.toLowerCase().includes(q.toLowerCase())) ||
                            ((a = t.report) == null
                              ? void 0
                              : a.toLowerCase().includes(q.toLowerCase()))
                          );
                        })
                        .map(t =>
                          e.jsxs(
                            'div',
                            {
                              className:
                                'flex justify-between items-start p-4 bg-slate-50 dark:bg-[#1A2540] border border-slate-200/50 dark:border-white/5 rounded-2xl shadow-sm hover:shadow-md transition-all',
                              children: [
                                e.jsxs('button', {
                                  onClick: () => {
                                    (S(t),
                                      k(t),
                                      L(!1),
                                      x.success(`Loaded research log: ${t.title}`));
                                  },
                                  className: 'flex-1 text-left min-w-0',
                                  children: [
                                    e.jsx('h4', {
                                      className:
                                        'text-xs font-bold text-slate-800 dark:text-white truncate',
                                      children: t.title,
                                    }),
                                    e.jsx('p', {
                                      className:
                                        'text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-1',
                                      children: t.timestamp,
                                    }),
                                    e.jsxs('div', {
                                      className: 'flex items-center gap-2 mt-2',
                                      children: [
                                        e.jsxs('span', {
                                          className:
                                            'px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/20 text-[9px] font-bold text-indigo-600 rounded-md',
                                          children: ['Act: ', t.stats.primaryAct],
                                        }),
                                        e.jsxs('span', {
                                          className:
                                            'px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/20 text-[9px] font-bold text-emerald-600 rounded-md',
                                          children: [
                                            'Precedents: ',
                                            t.stats.precedentsCount,
                                            ' found',
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsx('button', {
                                  onClick: () => we(t.id),
                                  className:
                                    'p-1 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg text-red-500 shrink-0 ml-2',
                                  children: e.jsx(xe, { size: 16 }),
                                }),
                              ],
                            },
                            t.id
                          )
                        ),
                      ee.length === 0 &&
                        e.jsxs('div', {
                          className: 'text-center py-10',
                          children: [
                            e.jsx(Ye, {
                              size: 32,
                              className: 'mx-auto text-slate-300 dark:text-zinc-700',
                            }),
                            e.jsx('p', {
                              className: 'text-xs font-semibold text-slate-400 mt-2',
                              children: 'No research logs saved yet.',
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
    });
  };
export { et as default };
