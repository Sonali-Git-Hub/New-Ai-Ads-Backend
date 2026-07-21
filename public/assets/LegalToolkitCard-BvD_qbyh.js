import { r as m, Q as y, a as e, a1 as j } from './vendor-core-CQEPDqS3.js';
import { u as N } from './index-BI8F-Wud.js';
import {
  bU as _,
  bb as z,
  bV as C,
  bW as A,
  al as E,
  aL as L,
  br as W,
  bX as P,
  b8 as S,
  a as T,
  o as u,
  bg as D,
  bh as H,
  X as b,
  aY as B,
  Z as w,
} from './vendor-icons-BFUnkxgD.js';
import { A as f, m as a } from './vendor-animation-BxjMrqk0.js';
import './vendor-file-parsers-DQ4sFpHz.js';
const F = s => [
    {
      id: 'legal_my_case',
      name: s('myCase'),
      icon: _,
      desc: s('myCaseDesc'),
      price: '₹1299',
      workflow: s('myCaseWorkflow'),
    },
    {
      id: 'legal_precedents',
      name: s('legalPrecedents'),
      icon: z,
      desc: s('legalPrecedentsDesc'),
      price: '₹999',
      workflow: s('legalPrecedentsWorkflow'),
    },
    {
      id: 'legal_draft_maker',
      name: s('draftMaker'),
      icon: C,
      desc: s('draftMakerDesc'),
      price: '₹599',
      workflow: s('draftMakerWorkflow'),
    },
    {
      id: 'legal_evidence_checker',
      name: s('evidenceAnalyst'),
      icon: A,
      desc: s('evidenceAnalystDesc'),
      price: '₹599',
      workflow: s('evidenceAnalystWorkflow'),
    },
    {
      id: 'legal_argument_builder',
      name: s('argumentBuilder'),
      icon: E,
      desc: s('argumentBuilderDesc'),
      price: '₹999',
      workflow: s('argumentBuilderWorkflow'),
    },
    {
      id: 'legal_case_predictor',
      name: s('casePredictor'),
      icon: L,
      desc: s('casePredictorDesc'),
      price: '₹999',
      workflow: s('casePredictorWorkflow'),
    },
    {
      id: 'legal_contract_analyzer',
      name: s('contractAnalyzer'),
      icon: W,
      desc: s('contractAnalyzerDesc'),
      price: '₹799',
      workflow: s('contractAnalyzerWorkflow'),
    },
    {
      id: 'legal_strategy_engine',
      name: s('strategyEngine'),
      icon: P,
      desc: s('strategyEngineDesc'),
      price: '₹899',
      workflow: s('strategyEngineWorkflow'),
    },
    {
      id: 'legal_research_assistant',
      name: s('researchAssistant'),
      icon: S,
      desc: s('researchAssistantDesc'),
      price: '₹699',
      workflow: s('researchAssistantWorkflow'),
    },
  ],
  M = ({ tool: s, isPrimary: o = !1, size: h = 'md', onClose: k, onSelect: p, t: c }) => {
    const t = s.icon,
      [r, n] = m.useState(!1);
    return e.jsxs(a.div, {
      whileHover: { y: -4, scale: 1.01 },
      onClick: () => {
        p(s, !0);
      },
      className: `group relative cursor-pointer rounded-[1rem] sm:rounded-[1.4rem] p-3 sm:p-4 transition-colors duration-300 border overflow-hidden
        bg-white/65 border-white/75 backdrop-blur-[12px] shadow-[0_4px_16px_rgba(99,102,241,0.06)]
        dark:bg-[#1A2540]/60 dark:border-white/5 dark:shadow-none`,
      children: [
        e.jsx(f, {
          children:
            r &&
            e.jsxs(a.div, {
              initial: { opacity: 0, backdropFilter: 'blur(0px)' },
              animate: { opacity: 1, backdropFilter: 'blur(8px)' },
              exit: { opacity: 0, backdropFilter: 'blur(0px)' },
              className:
                'absolute inset-0 z-20 bg-indigo-600/95 rounded-[1.4rem] p-6 flex flex-col justify-start overflow-y-auto custom-scrollbar overscroll-contain',
              style: { WebkitOverflowScrolling: 'touch', scrollBehavior: 'smooth' },
              children: [
                e.jsxs('div', {
                  className: 'space-y-3',
                  children: [
                    e.jsxs('div', {
                      className: 'flex items-center justify-between',
                      children: [
                        e.jsxs('h6', {
                          className:
                            'text-white font-black text-[12px] uppercase tracking-widest flex items-center gap-2',
                          children: [
                            e.jsx(w, { className: 'w-4 h-4 fill-white' }),
                            ' ',
                            c('workflow'),
                          ],
                        }),
                        e.jsx('button', {
                          onClick: l => {
                            (l.stopPropagation(), n(!1));
                          },
                          className: 'p-1 hover:bg-white/20 rounded-lg transition-colors',
                          children: e.jsx(b, { className: 'w-4 h-4 text-white' }),
                        }),
                      ],
                    }),
                    e.jsx('div', {
                      className: 'space-y-2.5',
                      children:
                        Array.isArray(s.workflow) &&
                        s.workflow.map((l, d) =>
                          e.jsxs(
                            'div',
                            {
                              className: 'flex gap-3',
                              children: [
                                e.jsx('span', {
                                  className:
                                    'w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-black text-white shrink-0',
                                  children: d + 1,
                                }),
                                e.jsx('p', {
                                  className:
                                    'text-white/90 text-[11px] leading-snug font-medium pt-0.5',
                                  children: l,
                                }),
                              ],
                            },
                            d
                          )
                        ),
                    }),
                  ],
                }),
                e.jsx('button', {
                  onClick: l => {
                    (l.stopPropagation(), p(s, !0));
                  },
                  className:
                    'w-full py-2 bg-white text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-50 transition-colors shadow-lg mt-4',
                  children: c('launchNow'),
                }),
              ],
            }),
        }),
        e.jsx(a.div, {
          className:
            'absolute inset-0 rounded-[1.4rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300',
          style: {
            background:
              'linear-gradient(135deg, rgba(99,102,241,0.06) 0%, rgba(139,92,246,0.04) 100%)',
          },
        }),
        e.jsxs('div', {
          className: 'flex flex-col gap-2.5 sm:gap-4 relative z-10',
          children: [
            e.jsxs('div', {
              className: 'flex items-start justify-between',
              children: [
                e.jsxs('div', {
                  className: 'flex flex-col items-center gap-1',
                  children: [
                    e.jsx('div', {
                      className:
                        'w-9 h-9 sm:w-12 sm:h-12 rounded-[14px] flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_8px_24px_rgba(99,102,241,0.22)]',
                      style: {
                        backgroundColor: '#F5F4FF',
                        color: '#5B5FEF',
                        border: '1px solid rgba(99,102,241,0.14)',
                        boxShadow: '0 4px 12px rgba(99,102,241,0.10)',
                      },
                      children: e.jsx(t, { className: 'w-4 h-4 sm:w-5 sm:h-5', strokeWidth: 1.8 }),
                    }),
                    s.id === 'legal_case_predictor' &&
                      e.jsx('span', {
                        className:
                          'text-[6px] font-black uppercase tracking-[0.1em] transition-colors text-indigo-600 dark:text-indigo-400',
                        children: 'सत्यमेव जयते',
                      }),
                  ],
                }),
                e.jsx('button', {
                  onClick: l => {
                    (l.stopPropagation(), n(!0));
                  },
                  className:
                    'p-2 transition-all text-slate-300 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-white/5 rounded-lg',
                  title: 'How it works',
                  children: e.jsx(u, { className: 'w-4 h-4' }),
                }),
              ],
            }),
            e.jsxs('div', {
              className: 'space-y-1',
              children: [
                e.jsxs('div', {
                  className: 'flex items-center justify-between',
                  children: [
                    e.jsx('h5', {
                      className:
                        'font-bold text-slate-900 dark:text-white group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors tracking-tight text-[12px] sm:text-[14px]',
                      children: s.name,
                    }),
                    e.jsx('span', {
                      className:
                        'text-[7.5px] font-black text-indigo-600 bg-indigo-50/80 dark:bg-indigo-500/20 px-1.5 py-0.5 rounded-full border border-indigo-100 dark:border-indigo-500/30 uppercase tracking-tighter',
                      children: 'Unlocked',
                    }),
                  ],
                }),
                e.jsx('p', {
                  className:
                    'text-slate-500 dark:text-slate-400 text-[9px] sm:text-[11px] leading-relaxed font-medium line-clamp-2',
                  children: s.desc,
                }),
              ],
            }),
            !1,
          ],
        }),
      ],
    });
  },
  X = ({ isOpen: s, onClose: o, onSelect: h, unlockedTools: k = [], isAdmin: p = !1 }) => {
    const { toolkitLanguage: c, setToolkitLanguage: g, tLegal: t } = N(),
      [r, n] = m.useState(!1);
    (m.useEffect(() => {
      const i = x => {
        x.key === 'Escape' && (r ? n(!1) : o());
      };
      return (
        window.addEventListener('keydown', i),
        () => window.removeEventListener('keydown', i)
      );
    }, [o, r]),
      m.useEffect(() => {
        s || n(!1);
      }, [s]),
      m.useEffect(
        () => (
          s ? (document.body.style.overflow = 'hidden') : (document.body.style.overflow = 'unset'),
          () => {
            document.body.style.overflow = 'unset';
          }
        ),
        [s]
      ));
    const l = ({ children: i }) =>
        e.jsxs('div', {
          className: 'flex items-center gap-4 mb-5 mt-8 first:mt-0',
          children: [
            e.jsx('div', { className: 'w-1 h-1 rounded-full bg-slate-500' }),
            e.jsx('h4', {
              className:
                'text-[8px] sm:text-[9px] font-black text-slate-500 dark:text-[#94A3B8] uppercase tracking-[0.28em] whitespace-nowrap',
              children: i,
            }),
            e.jsx('div', { className: 'h-[1px] flex-1 bg-black/[0.06] dark:bg-white/5' }),
          ],
        }),
      d = i => {
        g(i);
        const x = {
          Auto: 'Auto Language Detection Active 🌐',
          Hindi: 'भाषा बदलकर हिंदी कर दी गई है 🇮🇳',
          English: 'Language switched to English 🇺🇸',
          Hinglish: 'Language switched to Hinglish 🇮🇳',
        };
        j.success(x[i] || `Language set to ${i}`, {
          icon: '🌐',
          style: { borderRadius: '12px', background: '#333', color: '#fff', fontSize: '12px' },
        });
      },
      v = F(t);
    return y.createPortal(
      e.jsx(f, {
        mode: 'wait',
        children:
          s &&
          e.jsxs(
            a.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              exit: { opacity: 0, transition: { duration: 0.15 } },
              className: 'fixed inset-0 z-[110000] flex items-center justify-center p-4 sm:p-6',
              children: [
                e.jsx('div', {
                  onClick: o,
                  className: 'absolute inset-0 bg-black/60 backdrop-blur-[12px]',
                }),
                e.jsx('div', {
                  className: `relative z-10 w-full flex items-center justify-center ${r ? 'h-full' : 'max-w-5xl'}`,
                  children: e.jsxs(a.div, {
                    initial: { scale: 0.9, opacity: 0, y: 20 },
                    animate: { scale: 1, opacity: 1, y: 0 },
                    exit: { scale: 0.94, opacity: 0, transition: { duration: 0.12 } },
                    transition: { opacity: { duration: 0.15 }, scale: { duration: 0.15 } },
                    className: `relative z-[2] flex flex-col overflow-hidden w-full ${r ? 'modal-maximized rounded-[27px]' : 'modal-default rounded-[28px]'}`,
                    style: {
                      boxShadow:
                        '0 40px 80px -15px rgba(0,0,0,0.4), inset 0 2px 4px rgba(255,255,255,0.1)',
                      maxHeight: '90vh',
                    },
                    children: [
                      e.jsx('div', {
                        className:
                          'absolute inset-0 bg-white/95 dark:bg-[#0B1020]/98 backdrop-blur-[40px] z-0 rounded-[28px]',
                      }),
                      e.jsxs('div', {
                        className:
                          'relative z-[8] flex items-center justify-between px-4 sm:px-10 py-4 sm:py-5 border-b border-black/[0.05] dark:border-white/5 bg-white/40 dark:bg-[#131C31]/50 backdrop-blur-md cursor-default select-none',
                        onDoubleClick: () => n(!r),
                        children: [
                          e.jsxs('div', {
                            className: 'flex items-center gap-2 sm:gap-3.5',
                            children: [
                              e.jsx('div', {
                                className: 'flex flex-col items-center gap-1.5',
                                children: e.jsx(a.div, {
                                  whileHover: { scale: 1.08 },
                                  className:
                                    'w-[42px] h-[42px] rounded-[14px] flex items-center justify-center shadow-[0_6px_15px_rgba(99,102,241,0.30)] border border-white/20',
                                  style: {
                                    background: 'linear-gradient(135deg, #6366f1 0%, #7c3aed 100%)',
                                  },
                                  children: e.jsx(T, {
                                    size: 20,
                                    strokeWidth: 1.8,
                                    className: 'text-white',
                                  }),
                                }),
                              }),
                              e.jsxs('div', {
                                children: [
                                  e.jsx('h1', {
                                    className:
                                      'text-[17px] font-black text-slate-900 dark:text-white leading-tight tracking-tight',
                                    children: t('legalToolkitTitle'),
                                  }),
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-1',
                                    children: [
                                      e.jsx(u, {
                                        className: 'w-2.5 h-2.5 text-indigo-500 animate-pulse',
                                      }),
                                      e.jsx('span', {
                                        className:
                                          'text-[7.5px] sm:text-[9px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.22em]',
                                        children: t('legalProfessionalToolkit'),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'flex items-center gap-2 sm:gap-4',
                            children: [
                              e.jsxs('div', {
                                className:
                                  'flex items-center gap-1 bg-slate-100/50 dark:bg-[#131C31] p-1 rounded-xl border border-black/5 dark:border-white/5 mr-1 sm:mr-2',
                                children: [
                                  e.jsx('button', {
                                    onClick: () => d('English'),
                                    className: `px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[9px] sm:text-[10px] font-black uppercase tracking-widest transition-all ${c === 'English' ? 'bg-white dark:bg-zinc-700 text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`,
                                    children: 'EN',
                                  }),
                                  e.jsx('button', {
                                    onClick: () => d('Hindi'),
                                    className: `px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[9px] sm:text-[10px] font-black transition-all ${c === 'Hindi' ? 'bg-white dark:bg-zinc-700 text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`,
                                    children: 'हिंदी',
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                className: 'flex items-center gap-2.5',
                                children: [
                                  e.jsx(a.button, {
                                    whileHover: { scale: 1.1 },
                                    whileTap: { scale: 0.9 },
                                    onClick: () => n(!r),
                                    title: r ? 'Restore' : 'Maximize',
                                    className:
                                      'w-8 h-8 rounded-full bg-slate-100 dark:bg-[#131C31] flex items-center justify-center text-slate-500 dark:text-[#94A3B8] hover:text-slate-900 dark:hover:text-white hover:shadow-md transition-all shadow-sm border border-black/5 dark:border-white/5',
                                    children: r
                                      ? e.jsx(D, { className: 'w-4 h-4' })
                                      : e.jsx(H, { className: 'w-4 h-4' }),
                                  }),
                                  e.jsx(a.button, {
                                    whileHover: { scale: 1.1, rotate: 90 },
                                    whileTap: { scale: 0.9 },
                                    onClick: o,
                                    title: 'Close',
                                    className:
                                      'w-8 h-8 rounded-full bg-slate-100 dark:bg-[#131C31] flex items-center justify-center text-slate-500 dark:text-[#94A3B8] hover:text-rose-500 hover:shadow-md transition-all shadow-sm border border-black/5 dark:border-white/5',
                                    children: e.jsx(b, { size: 18, strokeWidth: 2.5 }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className:
                          'relative z-[8] flex-1 overflow-y-auto px-5 sm:px-11 py-5 sm:py-7 custom-scrollbar min-h-0 overscroll-contain',
                        style: { WebkitOverflowScrolling: 'touch', scrollBehavior: 'smooth' },
                        children: [
                          !r &&
                            e.jsx('div', {
                              className: 'mb-6',
                              children: e.jsx('p', {
                                className:
                                  'text-[13px] text-slate-500 dark:text-slate-400 font-semibold',
                                children: t('advancedSuitesDesc'),
                              }),
                            }),
                          e.jsxs(a.div, {
                            initial: { opacity: 0, y: 20 },
                            animate: { opacity: 1, y: 0 },
                            onClick: () => {
                              (h({ id: 'legal_general_chat', name: t('generalLegalChat') }, !0),
                                o());
                            },
                            className:
                              'group relative cursor-pointer rounded-[1.4rem] sm:rounded-[1.8rem] p-4 sm:p-7 mb-5 sm:mb-8 overflow-hidden',
                            style: {
                              background:
                                'linear-gradient(135deg, #4f46e5 0%, #6366f1 40%, #7c3aed 100%)',
                              boxShadow: '0 25px 60px -10px rgba(79,70,229,0.5)',
                            },
                            whileHover: { scale: 1.015, y: -3 },
                            whileTap: { scale: 0.985 },
                            children: [
                              e.jsx(a.div, {
                                animate: { x: ['-100%', '200%'] },
                                transition: {
                                  duration: 3.5,
                                  repeat: 1 / 0,
                                  ease: 'easeInOut',
                                  repeatDelay: 2.5,
                                },
                                className:
                                  'absolute top-0 bottom-0 w-[45%] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none',
                              }),
                              e.jsx('div', {
                                className:
                                  'absolute top-0 right-0 w-60 h-60 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl animate-pulse',
                              }),
                              e.jsx('div', {
                                className:
                                  'absolute bottom-0 left-0 w-48 h-48 bg-violet-400/25 rounded-full -ml-10 -mb-10 blur-2xl',
                              }),
                              e.jsxs('div', {
                                className:
                                  'relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6',
                                children: [
                                  e.jsxs('div', {
                                    className:
                                      'flex items-center gap-3.5 sm:gap-6 w-full sm:w-auto',
                                    children: [
                                      e.jsx('div', {
                                        className:
                                          'w-12 h-12 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-xl rounded-[1rem] sm:rounded-[1.4rem] flex items-center justify-center border border-white/25 shadow-xl group-hover:scale-105 transition-transform duration-500 shrink-0',
                                        children: e.jsx(B, {
                                          className: 'w-6 h-6 sm:w-8 sm:h-8 text-white',
                                        }),
                                      }),
                                      e.jsxs('div', {
                                        className: 'flex-1 text-left space-y-0.5 sm:space-y-1.5',
                                        children: [
                                          e.jsxs('div', {
                                            className:
                                              'flex items-center justify-start gap-1.5 sm:gap-2',
                                            children: [
                                              e.jsx('span', {
                                                className:
                                                  'px-2 sm:px-2.5 py-0.5 sm:py-1 bg-white/15 backdrop-blur-md border border-white/20 rounded-full text-[7px] sm:text-[8px] font-black text-white uppercase tracking-widest',
                                                children: t('basicStatus'),
                                              }),
                                              e.jsx(w, {
                                                className:
                                                  'w-2.5 h-2.5 sm:w-3 sm:h-3 text-yellow-400 fill-yellow-400',
                                              }),
                                            ],
                                          }),
                                          e.jsxs('h2', {
                                            className:
                                              'text-[17px] leading-tight sm:text-2xl font-extrabold text-white tracking-tight',
                                            children: ['💬 ', t('generalLegalChat')],
                                          }),
                                          e.jsx('p', {
                                            className:
                                              'text-indigo-100 text-[10px] sm:text-[12px] font-medium leading-tight sm:leading-relaxed',
                                            children: t('generalLegalChatDesc'),
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  e.jsx(a.button, {
                                    whileHover: { scale: 1.05 },
                                    whileTap: { scale: 0.95 },
                                    className:
                                      'w-full sm:w-auto mt-0 sm:mt-0 px-4 py-2.5 sm:px-6 sm:py-3 bg-white text-indigo-700 font-black rounded-xl sm:rounded-2xl shadow-xl hover:shadow-2xl transition-all text-[10px] sm:text-[11px] uppercase tracking-[0.15em] shrink-0',
                                    children: t('startChatBtn'),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsx(l, { children: t('professionalLegalEngines') }),
                          e.jsx('div', {
                            className:
                              'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5',
                            children: v.map((i, x) =>
                              e.jsx(M, { tool: i, index: x, onClose: o, onSelect: h, t }, i.id)
                            ),
                          }),
                          !p &&
                            e.jsxs(a.div, {
                              initial: { opacity: 0, y: 15 },
                              animate: { opacity: 1, y: 0 },
                              transition: { delay: 0.4 },
                              className:
                                'mt-10 sm:mt-12 p-6 sm:p-8 rounded-[1.8rem] sm:rounded-[2rem] flex flex-col sm:flex-row items-center justify-between gap-6 bg-white/5 dark:bg-[#131C31]/40 border border-black/5 dark:border-white/5 backdrop-blur-2xl shadow-lg',
                              children: [
                                e.jsxs('div', {
                                  className: 'flex items-center gap-5',
                                  children: [
                                    e.jsx('div', {
                                      className:
                                        'w-14 h-14 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-[1.2rem] flex items-center justify-center shadow-lg',
                                      children: e.jsx(Shield, { className: 'w-7 h-7 text-white' }),
                                    }),
                                    e.jsxs('div', {
                                      children: [
                                        e.jsx('h6', {
                                          className:
                                            'font-extrabold text-slate-900 dark:text-white text-[15px] sm:text-[17px]',
                                          children: t('fullLegalSuiteAccess'),
                                        }),
                                        e.jsx('p', {
                                          className:
                                            'text-[11px] sm:text-[12px] text-slate-500 dark:text-slate-400 font-semibold',
                                          children: t('unlockAdvancedTools'),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsxs(a.button, {
                                  whileHover: { scale: 1.03, y: -1 },
                                  whileTap: { scale: 0.97 },
                                  className:
                                    'relative px-8 py-3.5 rounded-2.5xl font-black text-[12px] uppercase tracking-[0.2em] text-white overflow-hidden shrink-0 shadow-lg',
                                  style: {
                                    background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
                                  },
                                  children: [
                                    e.jsx(a.div, {
                                      animate: { backgroundPosition: ['0% center', '200% center'] },
                                      transition: { duration: 4, repeat: 1 / 0, ease: 'linear' },
                                      className:
                                        'absolute inset-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500 bg-[length:200%_auto]',
                                    }),
                                    e.jsx('span', {
                                      className: 'relative z-10',
                                      children: t('accessProSuite'),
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
              ],
            },
            'legal-toolkit-overlay'
          ),
      }),
      document.body
    );
  };
export { F as PREMIUM_TOOLS, X as default };
