import { r as s, a1 as d, a as e, a2 as D } from './vendor-core-CQEPDqS3.js';
import { i as ve } from './index-BI8F-Wud.js';
import we from './CustomVideoPlayer-C59ab6I7.js';
import { P as ye } from './PromptLibraryModal-DE_1p7Ti.js';
import { u as Q, a as je, A as ae, m as g } from './vendor-animation-BxjMrqk0.js';
import {
  W as L,
  aT as ke,
  ay as Ne,
  X as ze,
  ae as P,
  V as Z,
  aN as ee,
  aK as te,
  c5 as Ce,
  p as Se,
  q as Ie,
} from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
var se;
const E =
    ((se = window._env_) == null ? void 0 : se.VITE_AISA_BACKEND_API) ||
    'http://127.0.0.1:8080/api',
  U = ({ value: c, onChange: _, options: v, disabled: m }) => {
    const [o, w] = s.useState(!1),
      p = s.useRef(null);
    s.useEffect(() => {
      const a = k => {
        p.current && !p.current.contains(k.target) && w(!1);
      };
      return (
        document.addEventListener('mousedown', a),
        () => document.removeEventListener('mousedown', a)
      );
    }, []);
    const y = v.find(a => a.value === c) || v[0];
    return e.jsxs('div', {
      ref: p,
      className: 'relative w-full',
      children: [
        e.jsxs('button', {
          type: 'button',
          onClick: () => !m && w(!o),
          className: `w-full flex items-center justify-between bg-white dark:bg-zinc-900 border ${o ? 'border-primary ring-1 ring-primary/30' : 'border-slate-200 dark:border-zinc-800'} rounded-xl px-4 py-2.5 text-sm text-slate-700 dark:text-slate-200 outline-none transition-all shadow-sm ${m ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-primary/40 hover:bg-slate-50 dark:hover:bg-zinc-800'}`,
          disabled: m,
          children: [
            e.jsx('span', { className: 'truncate', children: (y == null ? void 0 : y.label) || c }),
            e.jsx(Se, {
              className: `w-4 h-4 text-slate-400 transition-transform duration-200 ${o ? 'rotate-180' : ''}`,
            }),
          ],
        }),
        e.jsx(ae, {
          children:
            o &&
            e.jsx(g.div, {
              initial: { opacity: 0, y: -10, scale: 0.95 },
              animate: { opacity: 1, y: 0, scale: 1 },
              exit: { opacity: 0, y: -10, scale: 0.95 },
              transition: { duration: 0.15, ease: 'easeOut' },
              className:
                'absolute z-50 w-full mt-2 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl shadow-[0_10px_30px_-10px_rgba(0,0,0,0.15)] overflow-y-auto custom-scrollbar max-h-[135px]',
              children: v.map(a =>
                e.jsxs(
                  'button',
                  {
                    onClick: () => {
                      a.disabled || (_(a.value), w(!1));
                    },
                    disabled: a.disabled,
                    className: `w-full flex items-center justify-between px-4 py-2.5 text-sm text-left transition-colors ${a.disabled ? 'opacity-40 cursor-not-allowed text-slate-400' : 'text-slate-700 dark:text-slate-350 hover:bg-primary/5 cursor-pointer'} ${c === a.value ? 'bg-primary/10 text-primary font-bold' : ''}`,
                    children: [
                      e.jsx('span', { className: 'truncate block pr-4', children: a.label }),
                      c === a.value && e.jsx(Ie, { className: 'w-4 h-4 shrink-0' }),
                    ],
                  },
                  a.value
                )
              ),
            }),
        }),
      ],
    });
  },
  Ee = ({ isOpen: c, onClose: _, onCreditDeduction: v }) => {
    const m = ve();
    s.useEffect(
      () => (
        c && (document.body.style.overflow = 'hidden'),
        () => {
          document.querySelectorAll('.modal-open-indicator').length <= 1 &&
            (document.body.style.overflow = '');
        }
      ),
      [c]
    );
    const [o, w] = s.useState(null),
      [p, y] = s.useState(null),
      [a, k] = s.useState(''),
      [i, F] = s.useState(!1),
      [u, C] = s.useState(null),
      [h, A] = s.useState(!1),
      [f, M] = s.useState('1080p'),
      [O, re] = s.useState('16:9'),
      [n, le] = s.useState('veo-3.1-fast-generate-001'),
      [H, oe] = s.useState([]),
      [ie, T] = s.useState(!1),
      [S, R] = s.useState(!1),
      [ne, V] = s.useState(!1),
      N = s.useRef(null),
      B = Q(0),
      G = Q(0),
      [de, q] = s.useState(!1),
      $ = s.useRef(null),
      ce = t => {
        if (!$.current || (typeof window < 'u' && window.innerWidth < 768)) return;
        const r = $.current.getBoundingClientRect();
        (B.set(t.clientX - r.left), G.set(t.clientY - r.top));
      },
      me = je`radial-gradient(
      600px circle at ${B}px ${G}px,
      rgba(139, 92, 246, 0.15),
      transparent 80%
    )`,
      xe = async () => {
        var t;
        T(!0);
        try {
          const r =
              (t = JSON.parse(localStorage.getItem('user') || '{}')) == null ? void 0 : t.token,
            l = await D.get(`${E}/video/history?type=imageToVideo`, {
              headers: { Authorization: `Bearer ${r}` },
            });
          l.data.success && oe(l.data.data);
        } catch (r) {
          (console.error('Failed to fetch history:', r), d.error('Failed to load history.'));
        } finally {
          T(!1);
        }
      };
    (s.useEffect(() => {
      h && xe();
    }, [h]),
      s.useEffect(() => {
        n.includes('fast') &&
          f === '4k' &&
          (M('1080p'),
          d('4K resolution requires Veo 3.1 Pro', {
            icon: 'ℹ️',
            style: { borderRadius: '10px', background: '#333', color: '#fff' },
          }));
      }, [n, f]));
    const j = (t = n, r = f) => {
        let l = 525;
        return (
          t === 'veo-3.1-fast-generate-001'
            ? (l = r === '4k' ? 525 : 225)
            : (l = r === '4k' ? 900 : 600),
          l * 5
        );
      },
      pe = t => {
        const r = t.target.files[0];
        X(r);
      },
      X = t => {
        if (t) {
          if (!['image/jpeg', 'image/png'].includes(t.type)) {
            d.error('Please select a valid image (JPG, PNG)');
            return;
          }
          if (t.size > 5 * 1024 * 1024) {
            d.error('Image size must be less than 5MB');
            return;
          }
          (w(t), y(URL.createObjectURL(t)), C(null));
        }
      },
      ue = t => {
        (t.preventDefault(), R(!0));
      },
      he = t => {
        (t.preventDefault(), R(!1));
      },
      fe = t => {
        var l;
        (t.preventDefault(), R(!1));
        const r = (l = t.dataTransfer.files) == null ? void 0 : l[0];
        r && X(r);
      },
      K = async () => {
        var l, I, z, x, W, J, Y;
        if (!o) {
          d.error('Please select an image first');
          return;
        }
        if (!a.trim()) {
          d.error('Please describe what to animate');
          return;
        }
        (F(!0), C(null));
        const t = new FormData();
        (t.append('image', o),
          t.append('prompt', a),
          t.append('resolution', f),
          t.append('aspectRatio', O),
          t.append('modelId', n),
          t.append('isImageToVideo', 'true'));
        const r = (l = JSON.parse(localStorage.getItem('user') || '{}')) == null ? void 0 : l.token;
        try {
          const b = await D.post(`${E}/video/generate`, t, {
            headers: { Authorization: `Bearer ${r}`, 'Content-Type': 'multipart/form-data' },
          });
          b.data.success &&
            (C(b.data.videoUrl), v && v(j()), d.success('Video generated successfully!'));
        } catch (b) {
          (console.error('Video Generation Error:', b),
            ((z = (I = b.response) == null ? void 0 : I.data) == null ? void 0 : z.error) ===
            'Insufficient credits'
              ? d.error('Usage limit reached. Please upgrade your plan.')
              : d.error(
                  ((W = (x = b.response) == null ? void 0 : x.data) == null ? void 0 : W.message) ||
                    ((Y = (J = b.response) == null ? void 0 : J.data) == null ? void 0 : Y.error) ||
                    'Failed to generate video'
                ));
        } finally {
          F(!1);
        }
      },
      be = async () => {
        var t;
        if (u)
          try {
            const r =
                (t = JSON.parse(localStorage.getItem('user') || '{}')) == null ? void 0 : t.token,
              l = await D.post(
                `${E}/video/download`,
                { videoUrl: u },
                { headers: { Authorization: `Bearer ${r}` }, responseType: 'blob' }
              ),
              I = new Blob([l.data], { type: 'video/mp4' }),
              z = window.URL.createObjectURL(I),
              x = document.createElement('a');
            ((x.style.display = 'none'),
              (x.href = z),
              (x.download = `aisa-animated-${Date.now()}.mp4`),
              document.body.appendChild(x),
              x.click(),
              window.URL.revokeObjectURL(z));
          } catch {
            d.error('Failed to download video');
          }
      },
      ge = () => {
        (w(null), y(null), k(''), C(null), N.current && (N.current.value = ''));
      };
    return e.jsxs(ae, {
      children: [
        c &&
          e.jsx('div', {
            className:
              'fixed inset-0 z-[1200] flex items-center justify-center p-2 sm:p-4 bg-slate-950/40 dark:bg-black/60 backdrop-blur-[6px] sm:backdrop-blur-[8px] overflow-y-auto lg:!left-[280px] modal-open-indicator',
            children: e.jsx('div', {
              className: 'relative w-full max-w-3xl my-auto',
              children: e.jsxs(g.div, {
                ref: $,
                onMouseMove: ce,
                onMouseEnter: () => q(!0),
                onMouseLeave: () => q(!1),
                initial: { opacity: 0, scale: 0.9, y: 40, rotateX: 10 },
                animate: { opacity: 1, scale: 1, y: 0, rotateX: 0 },
                exit: { opacity: 0, scale: 0.95, y: 20, rotateX: -10 },
                transition: { type: 'spring', stiffness: 300, damping: 25 },
                className:
                  'relative w-full rounded-[24px] sm:rounded-[32px] overflow-hidden flex flex-col max-h-[94vh] sm:max-h-[90vh] z-[2] border border-slate-200 dark:border-zinc-800',
                style: {
                  transformStyle: 'preserve-3d',
                  boxShadow: m
                    ? '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                    : '0 20px 50px rgba(0, 0, 0, 0.08)',
                },
                children: [
                  e.jsx('div', {
                    className: `absolute inset-0 z-0 rounded-[32px] ${m ? 'bg-zinc-950' : 'bg-white'}`,
                  }),
                  e.jsx(g.div, {
                    className:
                      'pointer-events-none hidden md:block absolute inset-0 z-[6] rounded-[32px] mix-blend-soft-light',
                    style: {
                      background:
                        de && typeof window < 'u' && window.innerWidth >= 768 ? me : 'transparent',
                    },
                  }),
                  e.jsx('div', {
                    className: 'absolute inset-0 z-[2] opacity-[0.015] pointer-events-none',
                    style: {
                      backgroundImage:
                        'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
                    },
                  }),
                  e.jsx('div', {
                    className: `absolute inset-0 rounded-[32px] border ${m ? 'border-white/10' : 'border-slate-100'} z-[3] pointer-events-none`,
                  }),
                  e.jsxs('div', {
                    className: `relative z-[8] px-3 sm:px-6 py-3 sm:py-5 border-b border-slate-100 dark:border-zinc-800 flex items-center justify-between shrink-0 ${m ? 'bg-zinc-900' : 'bg-slate-50'}`,
                    children: [
                      e.jsx('div', {
                        className:
                          'absolute top-0 right-10 w-[200px] h-full bg-gradient-to-l from-white/10 to-transparent pointer-events-none blur-xl',
                      }),
                      e.jsxs('div', {
                        className: 'flex items-center gap-3.5 relative',
                        children: [
                          e.jsxs('div', {
                            className: 'relative',
                            children: [
                              e.jsx(g.div, {
                                animate: { rotate: 360 },
                                transition: { duration: 15, repeat: 1 / 0, ease: 'linear' },
                                className:
                                  'absolute inset-0 bg-primary/20 rounded-full blur-md opacity-70',
                              }),
                              e.jsx(g.div, {
                                whileHover: { rotate: 180, scale: 1.08 },
                                className:
                                  'w-[38px] h-[38px] relative z-10 rounded-[12px] bg-gradient-to-br from-primary via-[#4F46E5] to-[#3B82F6] flex items-center justify-center shadow-[0_6px_15px_rgba(99,102,241,0.35)] border border-white/30',
                                children: e.jsx(L, { className: 'w-5 h-5 text-white' }),
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            children: [
                              e.jsx('h2', {
                                className:
                                  'text-[13px] sm:text-[16px] font-black text-slate-900 dark:text-white tracking-tight leading-none mb-0.5 sm:mb-1',
                                children: h ? 'Your Video History' : 'Image to Video Magic',
                              }),
                              e.jsx('p', {
                                className:
                                  'text-[8px] sm:text-[9px] text-slate-500 font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em]',
                                children: h
                                  ? 'Previously generated videos'
                                  : 'Google Vertex AI Veo ⚡ Cinematic Video Synthesis',
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'flex items-center gap-1.5 sm:gap-2 relative',
                        children: [
                          h
                            ? e.jsxs('button', {
                                onClick: () => A(!1),
                                className:
                                  'flex items-center gap-2 px-3 py-1.5 text-[12px] font-semibold text-slate-500 hover:text-slate-800 hover:bg-white/60 rounded-lg transition-colors',
                                children: [
                                  e.jsx(Ne, { className: 'w-4 h-4' }),
                                  ' Back to Generator',
                                ],
                              })
                            : e.jsxs('button', {
                                onClick: () => A(!0),
                                className:
                                  'flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 text-[11px] sm:text-[12px] font-semibold text-slate-500 hover:text-slate-800 hover:bg-white/60 rounded-lg transition-colors',
                                children: [
                                  e.jsx(ke, { className: 'w-3.5 h-3.5 sm:w-4 sm:h-4' }),
                                  e.jsx('span', {
                                    className: 'hidden sm:inline',
                                    children: 'History',
                                  }),
                                ],
                              }),
                          e.jsx(g.button, {
                            whileHover: {
                              scale: 1.1,
                              backgroundColor: 'rgba(255,255,255,0.7)',
                              rotate: 90,
                            },
                            whileTap: { scale: 0.9 },
                            onClick: _,
                            className:
                              'w-7 h-7 rounded-full bg-white/50 flex items-center justify-center text-slate-500 hover:text-slate-800 hover:shadow-md transition-all shadow-sm border border-white/50',
                            children: e.jsx(ze, { size: 15, strokeWidth: 2.5 }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  h
                    ? e.jsx('div', {
                        className:
                          'flex-1 overflow-y-auto px-6 py-6 custom-scrollbar relative z-[8]',
                        children: ie
                          ? e.jsx('div', {
                              className: 'flex justify-center items-center h-40',
                              children: e.jsx(P, {
                                className: 'w-8 h-8 animate-spin text-primary',
                              }),
                            })
                          : H.length > 0
                            ? e.jsx('div', {
                                className: 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4',
                                children: H.map(t =>
                                  e.jsxs(
                                    'div',
                                    {
                                      className:
                                        'bg-white/60 rounded-xl overflow-hidden border border-white/70 shadow-sm flex flex-col group',
                                      children: [
                                        e.jsx('div', {
                                          className:
                                            'relative aspect-video bg-white/40 flex items-center justify-center overflow-hidden',
                                          children: t.videoUrl
                                            ? e.jsx('video', {
                                                src: t.videoUrl,
                                                className: 'w-full h-full object-cover',
                                                autoPlay: !0,
                                                muted: !0,
                                                loop: !0,
                                                playsInline: !0,
                                                preload: 'metadata',
                                              })
                                            : e.jsx(Z, { className: 'w-8 h-8 text-slate-400' }),
                                        }),
                                        e.jsxs('div', {
                                          className: 'p-3 flex-1 flex flex-col justify-between',
                                          children: [
                                            e.jsx('p', {
                                              className:
                                                'text-xs font-medium text-slate-700 line-clamp-2',
                                              title: t.prompt,
                                              children: t.prompt,
                                            }),
                                            e.jsxs('div', {
                                              className: 'flex justify-between items-center mt-3',
                                              children: [
                                                e.jsx('span', {
                                                  className: 'text-[10px] text-slate-400',
                                                  children: new Date(
                                                    t.createdAt
                                                  ).toLocaleDateString(),
                                                }),
                                                e.jsx('a', {
                                                  href: t.videoUrl,
                                                  download: !0,
                                                  target: '_blank',
                                                  rel: 'noreferrer',
                                                  className:
                                                    'text-primary hover:opacity-80 transition-opacity p-1 bg-primary/10 rounded-md',
                                                  children: e.jsx(ee, { className: 'w-3.5 h-3.5' }),
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    },
                                    t._id
                                  )
                                ),
                              })
                            : e.jsxs('div', {
                                className:
                                  'flex flex-col items-center justify-center h-40 text-slate-400',
                                children: [
                                  e.jsx(Z, { className: 'w-10 h-10 mb-2 opacity-50' }),
                                  e.jsx('p', { children: 'No generated videos yet.' }),
                                ],
                              }),
                      })
                    : e.jsxs('div', {
                        className:
                          'flex-1 overflow-y-auto px-3 sm:px-6 py-3 sm:py-4 custom-scrollbar flex flex-col gap-3 sm:gap-4 relative z-[8]',
                        children: [
                          e.jsxs('div', {
                            className:
                              'max-w-[320px] sm:max-w-[360px] mx-auto w-full flex flex-col gap-2',
                            children: [
                              e.jsx('span', {
                                className:
                                  'text-[9px] font-black text-slate-700 dark:text-slate-300 uppercase tracking-[0.25em] self-start ml-1',
                                children: u ? 'Video Result' : 'Source Image',
                              }),
                              u
                                ? e.jsx('div', {
                                    className:
                                      'relative w-full aspect-square bg-black rounded-[20px] overflow-hidden border border-slate-200 dark:border-zinc-800 shadow-sm flex items-center justify-center',
                                    children: e.jsx(we, { src: u, compact: !0 }),
                                  })
                                : p
                                  ? e.jsxs('div', {
                                      className:
                                        'relative group w-full aspect-square bg-slate-50 dark:bg-zinc-950 rounded-[20px] overflow-hidden border border-slate-200 dark:border-zinc-800 shadow-sm',
                                      children: [
                                        e.jsx('img', {
                                          src: p,
                                          alt: 'Original',
                                          className: `w-full h-full object-contain transition-all duration-350 ${i ? 'blur-sm scale-[0.98]' : ''}`,
                                        }),
                                        i
                                          ? e.jsxs('div', {
                                              className:
                                                'absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px] text-white p-4',
                                              children: [
                                                e.jsx(P, {
                                                  className: 'w-8 h-8 animate-spin text-white mb-2',
                                                }),
                                                e.jsxs('p', {
                                                  className: 'text-sm font-semibold text-center',
                                                  children: [
                                                    'Veo is animating...',
                                                    e.jsx('br', {}),
                                                    e.jsx('span', {
                                                      className: 'text-xs font-medium opacity-75',
                                                      children: 'This usually takes ~30 seconds',
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            })
                                          : e.jsx('div', {
                                              className:
                                                'absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100',
                                              children: e.jsxs('button', {
                                                onClick: () => {
                                                  var t;
                                                  return (t = N.current) == null
                                                    ? void 0
                                                    : t.click();
                                                },
                                                className:
                                                  'flex items-center gap-2 px-4 py-2 bg-white/90 text-slate-800 rounded-full font-semibold text-sm transform scale-95 group-hover:scale-100 transition-all shadow-lg',
                                                children: [
                                                  e.jsx(te, { className: 'w-4 h-4' }),
                                                  ' Change Frame',
                                                ],
                                              }),
                                            }),
                                      ],
                                    })
                                  : e.jsxs('div', {
                                      onClick: () => {
                                        var t;
                                        return (t = N.current) == null ? void 0 : t.click();
                                      },
                                      onDragOver: ue,
                                      onDragLeave: he,
                                      onDrop: fe,
                                      className: `w-full aspect-video sm:aspect-square bg-slate-50 dark:bg-zinc-950 border-2 border-dashed ${S ? 'border-primary bg-primary/10' : 'border-slate-200 dark:border-zinc-800 hover:border-primary/40'} rounded-[16px] sm:rounded-[20px] flex flex-col items-center justify-center gap-2 sm:gap-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-zinc-900 transition-all text-slate-650 dark:text-slate-400 group shadow-sm`,
                                      children: [
                                        e.jsx('div', {
                                          className: `w-12 h-12 rounded-full ${S ? 'bg-primary/20' : 'bg-white dark:bg-zinc-900'} flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm border border-slate-200 dark:border-zinc-800`,
                                          children: e.jsx(te, {
                                            className: `w-6 h-6 ${S ? 'text-primary' : 'text-slate-500'}`,
                                          }),
                                        }),
                                        e.jsxs('div', {
                                          className: 'text-center px-4',
                                          children: [
                                            e.jsx('p', {
                                              className:
                                                'text-sm font-bold text-slate-700 dark:text-slate-200',
                                              children: S
                                                ? 'Drop Image Here'
                                                : 'Click or Drag Image',
                                            }),
                                            e.jsx('p', {
                                              className:
                                                'text-xs mt-1 text-slate-400 dark:text-slate-500',
                                              children: 'First frame of the video',
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                            ],
                          }),
                          e.jsxs('div', {
                            className:
                              'grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-3 shrink-0',
                            children: [
                              e.jsxs('div', {
                                className: 'flex flex-col gap-2 w-full sm:w-auto flex-1 text-left',
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2 ml-1',
                                    children: [
                                      e.jsx('div', {
                                        className:
                                          'w-1 h-1 rounded-full bg-slate-500 dark:bg-slate-400 shadow-[0_0_6px_rgba(0,0,0,0.1)]',
                                      }),
                                      e.jsx('label', {
                                        className:
                                          'text-[9px] font-black uppercase tracking-[0.25em] text-slate-700 dark:text-slate-300',
                                        children: 'Quality Core',
                                      }),
                                    ],
                                  }),
                                  e.jsx(U, {
                                    value: n,
                                    onChange: le,
                                    disabled: i,
                                    options: [
                                      {
                                        value: 'veo-3.1-fast-generate-001',
                                        label: `Veo 3.1 Fast (${j('veo-3.1-fast-generate-001', f)}/gen)`,
                                      },
                                      {
                                        value: 'veo-3.1-generate-001',
                                        label: `Veo 3.1 Pro (${j('veo-3.1-generate-001', f)}/gen)`,
                                      },
                                    ],
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                className: 'flex flex-col gap-2 w-full sm:w-auto flex-1 text-left',
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2 ml-1',
                                    children: [
                                      e.jsx('div', {
                                        className:
                                          'w-1 h-1 rounded-full bg-slate-500 dark:bg-slate-400 shadow-[0_0_6px_rgba(0,0,0,0.1)]',
                                      }),
                                      e.jsx('label', {
                                        className:
                                          'text-[9px] font-black uppercase tracking-[0.25em] text-slate-700 dark:text-slate-300',
                                        children: 'Resolution',
                                      }),
                                    ],
                                  }),
                                  e.jsx(U, {
                                    value: f,
                                    onChange: M,
                                    disabled: i,
                                    options: [
                                      { value: '720p', label: `720p (${j(n, '720p')} cr)` },
                                      { value: '1080p', label: `1080p (${j(n, '1080p')} cr)` },
                                      {
                                        value: '4k',
                                        label: `4K ${n.includes('fast') ? '(Pro Only)' : '(' + j(n, '4k') + ' cr)'}`,
                                        disabled: n.includes('fast'),
                                      },
                                    ],
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                className: 'flex flex-col gap-2 w-full sm:w-auto flex-1 text-left',
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2 ml-1',
                                    children: [
                                      e.jsx('div', {
                                        className:
                                          'w-1 h-1 rounded-full bg-slate-500 dark:bg-slate-400 shadow-[0_0_6px_rgba(0,0,0,0.1)]',
                                      }),
                                      e.jsx('label', {
                                        className:
                                          'text-[9px] font-black uppercase tracking-[0.25em] text-slate-700 dark:text-slate-300',
                                        children: 'Video Ratio',
                                      }),
                                    ],
                                  }),
                                  e.jsx(U, {
                                    value: O,
                                    onChange: re,
                                    disabled: i,
                                    options: [
                                      { value: '16:9', label: '16:9 (Landscape)' },
                                      { value: '9:16', label: '9:16 (Portrait)' },
                                      { value: '1:1', label: '1:1 (Square)' },
                                      { value: '4:3', label: '4:3 (Classic)' },
                                      { value: '3:4', label: '3:4 (Vertical)' },
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'flex flex-col gap-1.5 shrink-0',
                            children: [
                              e.jsxs('div', {
                                className: 'flex items-center gap-2 ml-1',
                                children: [
                                  e.jsx('div', {
                                    className:
                                      'w-1 h-1 rounded-full bg-slate-500 dark:bg-slate-400 shadow-[0_0_6px_rgba(0,0,0,0.1)]',
                                  }),
                                  e.jsx('label', {
                                    className:
                                      'text-[9px] font-black uppercase tracking-[0.25em] text-slate-700 dark:text-slate-300',
                                    children: 'Animation Prompt',
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                className: 'relative flex items-center gap-2',
                                children: [
                                  e.jsx('div', {
                                    className: 'relative flex-1',
                                    children: e.jsx('input', {
                                      type: 'text',
                                      value: a,
                                      onChange: t => k(t.target.value),
                                      disabled: !o || i,
                                      placeholder:
                                        'e.g. A cluster of vibrant wildflowers swaying gently in a sun-drenched meadow',
                                      className:
                                        'w-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl py-3.5 pl-4 pr-12 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-450 outline-none focus:border-primary focus:ring-1 focus:ring-primary/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm',
                                      onKeyDown: t => {
                                        t.key === 'Enter' &&
                                          !i &&
                                          o &&
                                          a.trim() &&
                                          (t.preventDefault(), K());
                                      },
                                    }),
                                  }),
                                  e.jsxs('button', {
                                    onClick: () => V(!0),
                                    disabled: !o || i,
                                    className:
                                      'h-[50px] px-4 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-500 hover:text-primary transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed shadow-sm',
                                    title: 'Open Prompt Library',
                                    children: [
                                      e.jsx(L, {
                                        className:
                                          'w-4 h-4 group-hover:rotate-12 transition-transform',
                                      }),
                                      e.jsx('span', {
                                        className:
                                          'text-[10px] font-black uppercase tracking-widest hidden sm:inline',
                                        children: 'Prompt Library',
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              e.jsx('p', {
                                className: 'text-[11px] text-slate-400 dark:text-slate-500 ml-1',
                                children:
                                  'Be descriptive. Use phrases like "swaying gently", "camera pans left", "zooms in slowly".',
                              }),
                            ],
                          }),
                        ],
                      }),
                  !h &&
                    e.jsxs('div', {
                      className:
                        'px-3 sm:px-6 py-3 sm:py-4 border-t border-slate-100 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 flex flex-row items-center justify-between gap-2 shrink-0 relative z-[8]',
                      children: [
                        e.jsx('button', {
                          onClick: ge,
                          className:
                            'text-xs sm:text-sm font-semibold text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-350 transition-colors shrink-0',
                          children: 'Reset',
                        }),
                        e.jsxs('div', {
                          className: 'flex items-center gap-2 sm:gap-3 flex-1 justify-end',
                          children: [
                            u &&
                              e.jsxs('button', {
                                onClick: be,
                                className:
                                  'flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-700 dark:text-slate-300 rounded-xl font-semibold text-xs sm:text-sm transition-all border border-slate-200 dark:border-zinc-800 shadow-sm',
                                children: [
                                  e.jsx(ee, { className: 'w-3.5 h-3.5 sm:w-4 sm:h-4' }),
                                  ' Download',
                                ],
                              }),
                            e.jsxs('button', {
                              onClick: K,
                              disabled: !o || !a.trim() || i,
                              className: `relative flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm overflow-hidden transition-all duration-300 ${!o || !a.trim() || i ? 'bg-white/50 text-slate-400 cursor-not-allowed border border-white/60 shadow-sm' : 'text-white border border-transparent shadow-[0_8px_20px_rgba(99,102,241,0.35)] hover:shadow-[0_12px_30px_rgba(99,102,241,0.5)] transform hover:scale-[1.02] active:scale-[0.98]'}`,
                              children: [
                                !(!o || !a.trim() || i) &&
                                  e.jsx(g.div, {
                                    className:
                                      'absolute inset-0 z-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 bg-[length:200%_auto]',
                                    animate: { backgroundPosition: ['0% center', '200% center'] },
                                    transition: { duration: 4, repeat: 1 / 0, ease: 'linear' },
                                  }),
                                e.jsx('div', {
                                  className: 'relative z-10 flex items-center gap-1.5 sm:gap-2',
                                  children: i
                                    ? e.jsxs(e.Fragment, {
                                        children: [
                                          e.jsx(P, {
                                            className:
                                              'w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin text-white',
                                          }),
                                          ' ',
                                          e.jsx('span', {
                                            className: 'hidden sm:inline',
                                            children: 'Generating...',
                                          }),
                                          e.jsx('span', {
                                            className: 'sm:hidden',
                                            children: '...',
                                          }),
                                        ],
                                      })
                                    : u
                                      ? e.jsxs(e.Fragment, {
                                          children: [
                                            e.jsx(Ce, { className: 'w-3.5 h-3.5 sm:w-4 sm:h-4' }),
                                            ' Regenerate',
                                          ],
                                        })
                                      : e.jsxs(e.Fragment, {
                                          children: [
                                            e.jsx(L, { className: 'w-3.5 h-3.5 sm:w-4 sm:h-4' }),
                                            ' Generate Video',
                                          ],
                                        }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  e.jsx('input', {
                    type: 'file',
                    ref: N,
                    accept: 'image/jpeg, image/png',
                    className: 'hidden',
                    onChange: pe,
                  }),
                ],
              }),
            }),
          }),
        e.jsx(ye, {
          isOpen: ne,
          mode: 'i2v',
          referenceImage: p,
          onClose: () => V(!1),
          onSelect: t => {
            (k(t), V(!1));
          },
        }),
      ],
    });
  };
export { Ee as default };
