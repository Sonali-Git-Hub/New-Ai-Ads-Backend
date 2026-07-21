import { r as n, a as e } from './vendor-core-CQEPDqS3.js';
import { P } from './PromptLibraryModal-DE_1p7Ti.js';
import { i as F, l as B } from './index-BI8F-Wud.js';
import { u as j, a as W, A as k, m as r, L as q } from './vendor-animation-BxjMrqk0.js';
import {
  W as D,
  o as V,
  X as Z,
  _ as y,
  g as N,
  bc as h,
  aZ as G,
  Z as O,
  q as X,
  S as K,
} from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
const Y = () => e.jsx('div', { className: 'absolute inset-0 bg-primary z-0 pointer-events-none' }),
  ae = ({
    isOpen: c,
    onClose: o,
    toolType: s,
    config: d,
    onChange: m,
    pricing: z,
    onContentSelect: b,
    referenceImage: S,
  }) => {
    const [C, J] = n.useState(null),
      [M, u] = n.useState(!1),
      [_, x] = n.useState(!1),
      l = F();
    n.useEffect(
      () => (
        c && (document.body.style.overflow = 'hidden'),
        () => {
          document.querySelectorAll('.modal-open-indicator').length <= 1 &&
            (document.body.style.overflow = '');
        }
      ),
      [c]
    );
    let g = j(0),
      v = j(0);
    function E({ currentTarget: t, clientX: a, clientY: i }) {
      let { left: p, top: L } = t.getBoundingClientRect();
      (g.set(a - p), v.set(i - L));
    }
    W`
        radial-gradient(
            350px circle at ${g}px ${v}px,
            rgba(0,0,0,0.12),
            transparent 80%
        )
    `;
    const A =
        s === 'edit'
          ? 'image'
          : ['deepsearch', 'websearch', 'coding', 'chat'].includes(s)
            ? 'chat'
            : s,
      w = z[A] || { models: [], editModels: [] },
      I = { models: s === 'edit' ? w.editModels || [] : w.models || [] },
      $ =
        s === 'video'
          ? [
              { id: '16:9', label: '16:9', icon: y, w: 14, h: 8 },
              { id: '9:16', label: '9:16', icon: N, w: 8, h: 14 },
              { id: '1:1', label: '1:1', icon: h, w: 1, h: 1 },
            ]
          : [
              { id: '1:1', label: '1:1', icon: h, w: 1, h: 1 },
              { id: '16:9', label: '16:9', icon: y, w: 14, h: 8 },
              { id: '9:16', label: '9:16', icon: N, w: 8, h: 14 },
              { id: '4:5', label: '4:5', icon: h, w: 4, h: 5 },
            ],
      H = ['image', 'video', 'edit'].includes(s),
      R = () => {
        switch (s) {
          case 'video':
            return 'Video Settings';
          case 'edit':
            return 'Image Editing';
          case 'deepsearch':
            return 'Deep Search Settings';
          case 'websearch':
            return 'Web Search Settings';
          case 'coding':
            return 'Code Builder Settings';
          case 'chat':
            return 'Chat Settings';
          default:
            return 'Image Generation';
        }
      },
      f = ['bg-blue-50/90', 'bg-indigo-50/90', 'bg-violet-50/90', 'bg-purple-50/90'];
    return e.jsxs(k, {
      children: [
        c &&
          e.jsx('div', {
            className:
              'fixed inset-0 z-[1200] flex items-center justify-center p-3 sm:p-4 bg-slate-950/40 dark:bg-black/60 backdrop-blur-[6px] sm:backdrop-blur-[8px] overflow-y-auto lg:!left-[280px] modal-open-indicator',
            onClick: t => t.target === t.currentTarget && o(),
            children: e.jsx(r.div, {
              onMouseMove: E,
              onHoverStart: () => u(!0),
              onHoverEnd: () => u(!1),
              initial: { opacity: 0, scale: 0.95, y: 20 },
              animate: { opacity: 1, scale: M ? 1.005 : [1, 1.01, 1], y: 0 },
              exit: { opacity: 0, scale: 0.95, y: 20 },
              className:
                'relative w-full max-w-[320px] sm:max-w-[340px] rounded-[28px] shadow-2xl bg-white/95 dark:bg-zinc-900/95 border border-white/20 my-auto',
              children: e.jsxs('div', {
                className:
                  'relative z-10 w-full h-full rounded-[27px] flex flex-col overflow-hidden',
                children: [
                  e.jsx('div', {
                    className: 'absolute inset-0 z-0 opacity-[0.015] pointer-events-none',
                    style: {
                      backgroundImage:
                        'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
                    },
                  }),
                  e.jsxs('div', {
                    className:
                      'relative z-20 px-5 sm:px-6 pt-6 pb-4 border-b border-black/[0.04] bg-white/40',
                    children: [
                      e.jsx('div', {
                        className:
                          'absolute top-0 right-8 w-[150px] h-full bg-gradient-to-l from-white/30 to-transparent pointer-events-none blur-xl',
                      }),
                      e.jsxs('div', {
                        className: 'flex items-center justify-between relative',
                        children: [
                          e.jsxs('div', {
                            className: 'flex items-center gap-3.5',
                            children: [
                              e.jsx('div', {
                                className:
                                  'w-[34px] sm:w-[38px] h-[34px] sm:h-[38px] relative z-10 rounded-[10px] sm:rounded-xl bg-gradient-to-br from-primary via-[#4F46E5] to-[#3B82F6] flex items-center justify-center shadow-lg border border-white/30',
                                children: e.jsx(D, {
                                  className: 'w-[16px] sm:w-[18px] h-[16px] sm:h-[18px] text-white',
                                }),
                              }),
                              e.jsxs('div', {
                                children: [
                                  e.jsx('h3', {
                                    className:
                                      'text-[15px] sm:text-[16px] font-black text-slate-900 dark:text-white tracking-tight leading-none mb-1 shadow-sm',
                                    children: R(),
                                  }),
                                  e.jsxs('p', {
                                    className:
                                      'text-[8.5px] sm:text-[9px] text-slate-500 font-bold uppercase tracking-[0.2em] flex items-center gap-1 opacity-90',
                                    children: [
                                      e.jsx(V, {
                                        className: 'w-2.5 h-2.5 text-primary animate-pulse',
                                      }),
                                      'Advanced Engine',
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'flex items-center gap-2 relative z-10',
                            children: [
                              (s === 'image' || s === 'edit' || s === 'video') &&
                                e.jsxs(r.button, {
                                  whileHover: {
                                    scale: 1.1,
                                    backgroundColor: 'rgba(var(--primary-rgb), 0.1)',
                                  },
                                  whileTap: { scale: 0.9 },
                                  onClick: () => x(!0),
                                  className:
                                    'px-3 py-1.5 rounded-xl bg-primary/5 border border-primary/20 flex items-center gap-1.5 text-primary transition-all hover:shadow-lg hover:shadow-primary/10',
                                  title: 'Prompt Library',
                                  children: [
                                    e.jsx('img', {
                                      src: B,
                                      alt: 'AISA',
                                      className: 'w-3.5 h-3.5 object-contain',
                                    }),
                                    e.jsx('span', {
                                      className: 'text-[10px] font-black uppercase tracking-wider',
                                      children: 'Prompt Library',
                                    }),
                                  ],
                                }),
                              e.jsx(r.button, {
                                whileHover: {
                                  scale: 1.1,
                                  backgroundColor: l
                                    ? 'rgba(255,255,255,0.2)'
                                    : 'rgba(255,255,255,0.7)',
                                  rotate: 90,
                                },
                                whileTap: { scale: 0.9 },
                                onClick: o,
                                className:
                                  'w-7 h-7 rounded-full bg-white/50 dark:bg-white/10 flex items-center justify-center text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-white hover:shadow-md transition-all shadow-sm border border-white/50 dark:border-white/10 relative z-10',
                                children: e.jsx(Z, { size: 16, strokeWidth: 2.5 }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className:
                      'relative z-20 px-5 sm:px-6 py-5 space-y-5 sm:space-y-6 max-h-[45dvh] overflow-y-auto scrollbar-hide scroll-smooth will-change-transform',
                    children: [
                      d.aspectRatio !== void 0 &&
                        H &&
                        s !== 'edit' &&
                        e.jsxs('div', {
                          children: [
                            s === 'video' &&
                              e.jsxs('div', {
                                className: 'flex items-center gap-2 mb-3 ml-1',
                                children: [
                                  e.jsx('div', {
                                    className:
                                      'w-1 h-1 rounded-full bg-slate-800 shadow-[0_0_6px_rgba(0,0,0,0.5)]',
                                  }),
                                  e.jsx('p', {
                                    className:
                                      'text-[9px] font-black uppercase tracking-[0.25em] text-slate-800/80 dark:text-white/80 drop-shadow-sm',
                                    children: 'Aspect Ratio',
                                  }),
                                ],
                              }),
                            e.jsx('div', {
                              className: `relative grid ${s === 'video' ? 'grid-cols-3' : 'grid-cols-4'} gap-1.5 bg-white/50 dark:bg-white/5 p-1.5 rounded-[16px] border border-white/60 dark:border-white/10 shadow-[inset_0_2px_12px_rgba(0,0,0,0.03)] backdrop-blur-xl`,
                              children: e.jsx(q, {
                                id: 'aspectSwitch',
                                children: $.map(t => {
                                  const a = d.aspectRatio === t.id;
                                  return e.jsxs(
                                    r.button,
                                    {
                                      onClick: () => m('aspectRatio', t.id),
                                      whileHover: a ? {} : { scale: 1.05 },
                                      whileTap: { scale: 0.95 },
                                      className:
                                        'relative h-12 rounded-[10px] flex flex-col items-center justify-center transition-colors outline-none overflow-hidden group shadow-sm',
                                      children: [
                                        a
                                          ? e.jsx(Y, {})
                                          : e.jsx('div', {
                                              className:
                                                'absolute inset-0 bg-white/60 dark:bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-[10px]',
                                            }),
                                        e.jsxs('div', {
                                          className: `relative z-10 flex flex-col items-center transition-all duration-300 ${a ? 'scale-105' : 'scale-100 opacity-70 group-hover:opacity-100'}`,
                                          children: [
                                            e.jsx('div', {
                                              className:
                                                'flex items-center justify-center mb-1 drop-shadow-sm',
                                              children: e.jsx('div', {
                                                className: `border-[1.5px] rounded-[2px] transition-colors ${a ? 'border-white' : 'border-slate-500 group-hover:border-slate-800'}`,
                                                style: {
                                                  width: t.w > t.h ? 12 : t.w === t.h ? 9 : 6,
                                                  height: t.h > t.w ? 12 : t.h === t.w ? 9 : 6,
                                                },
                                              }),
                                            }),
                                            e.jsx('span', {
                                              className: `text-[9.5px] font-black tracking-tighter ${a ? 'text-white' : 'text-slate-600 dark:text-zinc-400 group-hover:text-slate-900 dark:group-hover:text-white'}`,
                                              children: t.label,
                                            }),
                                          ],
                                        }),
                                      ],
                                    },
                                    t.id
                                  );
                                }),
                              }),
                            }),
                          ],
                        }),
                      d.modelId !== void 0 &&
                        e.jsxs('div', {
                          className: 'space-y-3.5',
                          children: [
                            e.jsxs('div', {
                              className: 'flex items-center gap-2 mb-3 ml-1',
                              children: [
                                e.jsx('div', {
                                  className:
                                    'w-1 h-1 rounded-full bg-slate-800 shadow-[0_0_6px_rgba(0,0,0,0.5)]',
                                }),
                                e.jsx('p', {
                                  className:
                                    'text-[9px] font-black uppercase tracking-[0.25em] text-slate-800/80 dark:text-white/80 drop-shadow-sm',
                                  children: 'Synthesis Core',
                                }),
                              ],
                            }),
                            e.jsx('div', {
                              className: 'space-y-3 relative',
                              children: e.jsx(k, {
                                children: I.models.map((t, a) => {
                                  const i = d.modelId === t.id;
                                  t.id;
                                  const p = f[a % f.length];
                                  return e.jsxs(
                                    r.div,
                                    {
                                      initial: { opacity: 0, x: -10 },
                                      animate: { opacity: 1, x: 0 },
                                      transition: {
                                        delay: a * 0.08,
                                        type: 'spring',
                                        stiffness: 300,
                                        damping: 25,
                                      },
                                      className: 'relative',
                                      children: [
                                        i &&
                                          e.jsx(r.div, {
                                            layoutId: 'activeModelRing',
                                            className:
                                              'absolute -inset-[1px] rounded-[20px] bg-gradient-to-r from-primary via-[#8b5cf6] to-[#0ea5e9] opacity-[0.35] blur-[5px] z-0',
                                          }),
                                        e.jsx('button', {
                                          onClick: () => m('modelId', t.id),
                                          className: `w-full relative p-[14px] rounded-[18px] text-left transition-all duration-300 z-10 overflow-hidden ${i ? 'bg-white dark:bg-zinc-800 shadow-lg border-2 border-primary/40' : `bg-white/60 dark:bg-white/5 border border-white/50 dark:border-white/5 hover:${p} shadow-sm backdrop-blur-md`}`,
                                          children: e.jsxs('div', {
                                            className:
                                              'flex items-center gap-3.5 relative z-10 w-full',
                                            children: [
                                              e.jsx(r.div, {
                                                animate: { scale: i ? 1.1 : 1 },
                                                className: `w-[36px] h-[36px] rounded-[12px] flex items-center justify-center transition-all duration-500 shadow-inner shrink-0 ${i ? 'bg-gradient-to-br from-primary to-blue-600 text-white shadow-[0_8px_20px_rgba(var(--primary-rgb),0.4)] border border-primary/50' : 'bg-white dark:bg-zinc-700 text-slate-400 dark:text-zinc-400 group-hover:text-primary'}`,
                                                children:
                                                  t.speed === 'Fast'
                                                    ? e.jsx(G, {
                                                        size: 18,
                                                        className: i ? 'drop-shadow-md' : '',
                                                      })
                                                    : e.jsx(O, {
                                                        size: 18,
                                                        className: i ? 'drop-shadow-md' : '',
                                                      }),
                                              }),
                                              e.jsxs('div', {
                                                className: 'flex-1 min-w-0',
                                                children: [
                                                  e.jsxs('div', {
                                                    className:
                                                      'flex items-center justify-between mb-1',
                                                    children: [
                                                      e.jsx('span', {
                                                        className: `text-[14px] font-black truncate pr-2 transition-colors ${i ? (l ? 'text-white' : 'text-slate-900') : l ? 'text-zinc-300' : 'text-slate-700'}`,
                                                        children: t.name,
                                                      }),
                                                      i &&
                                                        e.jsx('div', {
                                                          className:
                                                            'flex items-center gap-1.5 shrink-0',
                                                          children: e.jsx(r.div, {
                                                            initial: { scale: 0, rotate: -90 },
                                                            animate: { scale: 1, rotate: 0 },
                                                            transition: {
                                                              type: 'spring',
                                                              stiffness: 400,
                                                              damping: 20,
                                                            },
                                                            className:
                                                              'bg-primary/10 rounded-full p-0.5',
                                                            children: e.jsx(X, {
                                                              size: 12,
                                                              className: 'text-primary',
                                                              strokeWidth: 4,
                                                            }),
                                                          }),
                                                        }),
                                                    ],
                                                  }),
                                                  e.jsx('p', {
                                                    className: `text-[10.5px] font-medium leading-snug transition-colors line-clamp-2 ${i ? (l ? 'text-zinc-400' : 'text-slate-500') : l ? 'text-zinc-500' : 'text-slate-400 group-hover:text-slate-600'}`,
                                                    children: t.description,
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        }),
                                      ],
                                    },
                                    t.id || t.name || a
                                  );
                                }),
                              }),
                            }),
                          ],
                        }),
                    ],
                  }),
                  e.jsx('div', {
                    className:
                      'p-4 relative z-20 border-t border-black/[0.04] bg-white/40 dark:bg-zinc-800/40 backdrop-blur-md',
                    children: e.jsx('button', {
                      onClick: o,
                      className:
                        'relative w-full flex items-center justify-center py-2.5 rounded-[12px] bg-primary text-white font-bold shadow-lg hover:opacity-90 transition-opacity',
                      children: e.jsxs('div', {
                        className: 'relative z-10 flex items-center justify-center gap-1.5',
                        children: [
                          e.jsx(K, { className: 'w-3.5 h-3.5', strokeWidth: 2.5 }),
                          e.jsx('span', {
                            className: 'text-[11.5px] font-black uppercase tracking-[0.2em]',
                            children: 'Activate Core',
                          }),
                        ],
                      }),
                    }),
                  }),
                ],
              }),
            }),
          }),
        e.jsx(P, {
          isOpen: _,
          mode: s === 'edit' ? 'edit' : s === 'video' ? 'video' : 'generate',
          referenceImage: S,
          onClose: () => x(!1),
          onSelect: t => {
            (b && b(t), x(!1), o());
          },
        }),
        e.jsx('style', {
          jsx: !0,
          children: `
        @keyframes shine {
          100% {
            background-position:
              -200% 0,
              0 0;
          }
        }
      `,
        }),
      ],
    });
  };
export { ae as default };
