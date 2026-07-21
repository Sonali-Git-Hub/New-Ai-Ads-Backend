import { r as n, a as e, a1 as r, a2 as L } from './vendor-core-CQEPDqS3.js';
import { A as M, m as _ } from './vendor-animation-BxjMrqk0.js';
import {
  W as R,
  X as z,
  aK as P,
  ae as C,
  i as B,
  aN as F,
  c5 as $,
} from './vendor-icons-BFUnkxgD.js';
var S;
const q =
    ((S = window._env_) == null ? void 0 : S.VITE_AISA_BACKEND_API) || 'http://127.0.0.1:8080/api',
  O = ({ isOpen: u, onClose: U, onCreditDeduction: g }) => {
    const [o, h] = n.useState(null),
      [p, f] = n.useState(null),
      [c, w] = n.useState(''),
      [l, j] = n.useState(!1),
      [d, b] = n.useState(null),
      m = n.useRef(null);
    n.useEffect(
      () => (
        u && (document.body.style.overflow = 'hidden'),
        () => {
          document.querySelectorAll('.modal-open-indicator').length <= 1 &&
            (document.body.style.overflow = '');
        }
      ),
      [u]
    );
    const A = t => {
        const a = t.target.files[0];
        if (a) {
          if (!['image/jpeg', 'image/png', 'image/webp'].includes(a.type)) {
            r.error('Please select a valid image (JPG, PNG, WEBP)');
            return;
          }
          if (a.size > 5 * 1024 * 1024) {
            r.error('Image size must be less than 5MB');
            return;
          }
          (h(a), f(URL.createObjectURL(a)), b(null));
        }
      },
      v = async () => {
        var x, s, k, N, y, I, E;
        if (!o) {
          r.error('Please select an image first');
          return;
        }
        if (!c.trim()) {
          r.error('Please describe what to edit');
          return;
        }
        (j(!0), b(null));
        const t = new FormData();
        (t.append('image', o), t.append('prompt', c));
        const a = (x = JSON.parse(localStorage.getItem('user') || '{}')) == null ? void 0 : x.token;
        try {
          const i = await L.post(`${q}/edit-image`, t, {
            headers: { Authorization: `Bearer ${a}`, 'Content-Type': 'multipart/form-data' },
          });
          i.data.success && (b(i.data.data), g && g(20), r.success('Image edited successfully!'));
        } catch (i) {
          (console.error('Image Edit Error:', i),
            ((k = (s = i.response) == null ? void 0 : s.data) == null ? void 0 : k.error) ===
            'Insufficient credits'
              ? r.error('Usage limit reached. Please upgrade your plan.')
              : r.error(
                  ((y = (N = i.response) == null ? void 0 : N.data) == null ? void 0 : y.message) ||
                    ((E = (I = i.response) == null ? void 0 : I.data) == null ? void 0 : E.error) ||
                    'Failed to edit image'
                ));
        } finally {
          j(!1);
        }
      },
      G = async () => {
        if (d)
          try {
            const a = await (await fetch(d)).blob(),
              x = window.URL.createObjectURL(a),
              s = document.createElement('a');
            ((s.style.display = 'none'),
              (s.href = x),
              (s.download = `aisa-edited-${Date.now()}.png`),
              document.body.appendChild(s),
              s.click(),
              window.URL.revokeObjectURL(x));
          } catch {
            r.error('Failed to download image');
          }
      },
      D = () => {
        (h(null), f(null), w(''), b(null), m.current && (m.current.value = ''));
      };
    return e.jsx(M, {
      children:
        u &&
        e.jsx('div', {
          className:
            'fixed inset-0 z-[1200] flex items-center justify-center p-3 sm:p-4 bg-slate-950/40 dark:bg-black/60 backdrop-blur-[6px] sm:backdrop-blur-[8px] overflow-y-auto lg:!left-[280px] modal-open-indicator',
          children: e.jsxs(_.div, {
            initial: { opacity: 0, scale: 0.95, y: 20 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: { opacity: 0, scale: 0.95, y: 20 },
            className:
              'relative w-full max-w-2xl bg-white dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] my-auto',
            children: [
              e.jsxs('div', {
                className:
                  'px-6 py-4 border-b border-black/5 dark:border-white/5 flex items-center justify-between bg-white/50 dark:bg-black/20 backdrop-blur-xl z-10 shrink-0',
                children: [
                  e.jsxs('div', {
                    className: 'flex items-center gap-3',
                    children: [
                      e.jsx('div', {
                        className:
                          'w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center',
                        children: e.jsx(R, { className: 'w-5 h-5 text-amber-500' }),
                      }),
                      e.jsxs('div', {
                        children: [
                          e.jsx('h2', {
                            className: 'text-lg font-bold text-maintext',
                            children: 'AI Image Editor',
                          }),
                          e.jsx('p', {
                            className: 'text-xs text-subtext font-medium',
                            children: 'Google Vertex AI Magic ⚡ Intelligent Image Editing',
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsx('button', {
                    onClick: U,
                    className:
                      'w-8 h-8 rounded-full flex items-center justify-center text-subtext hover:bg-black/5 dark:hover:bg-white/5 hover:text-maintext transition-colors',
                    children: e.jsx(z, { className: 'w-5 h-5' }),
                  }),
                ],
              }),
              e.jsxs('div', {
                className: 'flex-1 overflow-y-auto px-6 py-6 custom-scrollbar flex flex-col gap-6',
                children: [
                  e.jsxs('div', {
                    className: 'grid grid-cols-1 md:grid-cols-2 gap-4',
                    children: [
                      e.jsxs('div', {
                        className: 'flex flex-col gap-2',
                        children: [
                          e.jsx('span', {
                            className: 'text-xs font-bold text-subtext uppercase tracking-wider',
                            children: 'Source Image',
                          }),
                          p
                            ? e.jsxs('div', {
                                className:
                                  'relative group w-full aspect-square bg-black/5 dark:bg-white/5 rounded-2xl overflow-hidden border border-border',
                                children: [
                                  e.jsx('img', {
                                    src: p,
                                    alt: 'Original',
                                    className: 'w-full h-full object-contain',
                                  }),
                                  e.jsx('div', {
                                    className:
                                      'absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center',
                                    children: e.jsxs('button', {
                                      onClick: () => {
                                        var t;
                                        return (t = m.current) == null ? void 0 : t.click();
                                      },
                                      className:
                                        'opacity-0 group-hover:opacity-100 flex items-center gap-2 px-4 py-2 bg-white/90 text-black rounded-full font-semibold text-sm transform scale-95 group-hover:scale-100 transition-all shadow-lg',
                                      children: [
                                        e.jsx(P, { className: 'w-4 h-4' }),
                                        ' Change Image',
                                      ],
                                    }),
                                  }),
                                ],
                              })
                            : e.jsxs('div', {
                                onClick: () => {
                                  var t;
                                  return (t = m.current) == null ? void 0 : t.click();
                                },
                                className:
                                  'w-full aspect-square bg-black/5 dark:bg-white/5 border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-amber-500/50 hover:bg-amber-500/5 transition-all text-subtext hover:text-amber-500 group',
                                children: [
                                  e.jsx('div', {
                                    className:
                                      'w-12 h-12 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform',
                                    children: e.jsx(P, { className: 'w-6 h-6' }),
                                  }),
                                  e.jsxs('div', {
                                    className: 'text-center px-4',
                                    children: [
                                      e.jsx('p', {
                                        className: 'text-sm font-semibold text-maintext',
                                        children: 'Upload Image',
                                      }),
                                      e.jsx('p', {
                                        className: 'text-xs mt-1',
                                        children: 'JPG, PNG, WEBP (Max 5MB)',
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'flex flex-col gap-2',
                        children: [
                          e.jsx('span', {
                            className: 'text-xs font-bold text-subtext uppercase tracking-wider',
                            children: 'Edited Result',
                          }),
                          e.jsx('div', {
                            className: `relative w-full aspect-square rounded-2xl overflow-hidden border ${l ? 'border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.2)]' : 'border-border'} flex items-center justify-center bg-black/5 dark:bg-white/5`,
                            children: l
                              ? e.jsxs('div', {
                                  className:
                                    'flex flex-col items-center gap-4 text-amber-500 animate-in fade-in duration-500',
                                  children: [
                                    e.jsx(C, { className: 'w-8 h-8 animate-spin' }),
                                    e.jsx('p', {
                                      className: 'text-sm font-semibold animate-pulse',
                                      children: 'Vertex AI is editing...',
                                    }),
                                  ],
                                })
                              : d
                                ? e.jsx('img', {
                                    src: d,
                                    alt: 'Edited Result',
                                    className:
                                      'w-full h-full object-contain animate-in zoom-in-95 duration-500',
                                  })
                                : e.jsxs('div', {
                                    className: 'flex flex-col items-center gap-3 text-subtext/50',
                                    children: [
                                      e.jsx(B, { className: 'w-8 h-8' }),
                                      e.jsx('p', {
                                        className: 'text-xs font-semibold',
                                        children: 'Ready for magic',
                                      }),
                                    ],
                                  }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'flex flex-col gap-2 shrink-0',
                    children: [
                      e.jsx('label', {
                        className: 'text-xs font-bold text-subtext uppercase tracking-wider',
                        children: 'Editing Prompt',
                      }),
                      e.jsx('div', {
                        className: 'relative flex items-center',
                        children: e.jsx('input', {
                          type: 'text',
                          value: c,
                          onChange: t => w(t.target.value),
                          disabled: !o || l,
                          placeholder: 'e.g. Turn the background into a snowy mountain',
                          className:
                            'w-full bg-black/5 dark:bg-white/5 border border-border rounded-2xl py-3.5 pl-4 pr-12 text-sm text-maintext outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed',
                          onKeyDown: t => {
                            t.key === 'Enter' && !l && o && c.trim() && (t.preventDefault(), v());
                          },
                        }),
                      }),
                      e.jsx('p', {
                        className: 'text-[11px] text-subtext ml-1',
                        children:
                          'Be descriptive. Use phrases like "replace the sky with...", "make it look like an anime", "add sunglasses".',
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs('div', {
                className:
                  'px-6 py-4 border-t border-black/5 dark:border-white/5 bg-black/5 dark:bg-[#1a1a1a] flex items-center justify-between shrink-0',
                children: [
                  e.jsx('button', {
                    onClick: D,
                    className:
                      'text-sm font-semibold text-subtext hover:text-maintext transition-colors',
                    children: 'Reset',
                  }),
                  e.jsxs('div', {
                    className: 'flex items-center gap-3',
                    children: [
                      d &&
                        e.jsxs('button', {
                          onClick: G,
                          className:
                            'flex items-center gap-2 px-4 py-2.5 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-maintext rounded-xl font-semibold text-sm transition-all',
                          children: [e.jsx(F, { className: 'w-4 h-4' }), ' Download'],
                        }),
                      e.jsx('button', {
                        onClick: v,
                        disabled: !o || !c.trim() || l,
                        className: `flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm shadow-lg transition-all ${!o || !c.trim() || l ? 'bg-amber-500/50 text-white/70 cursor-not-allowed shadow-none' : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-orange-500/30 hover:scale-[1.02] active:scale-[0.98]'}`,
                        children: l
                          ? e.jsxs(e.Fragment, {
                              children: [
                                e.jsx(C, { className: 'w-4 h-4 animate-spin' }),
                                ' Generating...',
                              ],
                            })
                          : d
                            ? e.jsxs(e.Fragment, {
                                children: [e.jsx($, { className: 'w-4 h-4' }), ' Regenerate'],
                              })
                            : e.jsxs(e.Fragment, {
                                children: [e.jsx(R, { className: 'w-4 h-4' }), ' Edit Image'],
                              }),
                      }),
                    ],
                  }),
                ],
              }),
              e.jsx('input', {
                type: 'file',
                ref: m,
                accept: 'image/jpeg, image/png, image/webp',
                className: 'hidden',
                onChange: A,
              }),
            ],
          }),
        }),
    });
  };
export { O as default };
