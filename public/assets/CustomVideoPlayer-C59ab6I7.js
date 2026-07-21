import { r as o, a as e } from './vendor-core-CQEPDqS3.js';
import { l as Y, e as G } from './index-BI8F-Wud.js';
import {
  ae as H,
  bD as _,
  bE as M,
  aN as J,
  bp as K,
  aM as Q,
  bF as Z,
  bx as ee,
  cp as te,
  c9 as se,
} from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
import './vendor-animation-BxjMrqk0.js';
const ce = ({ src: x, compact: n = !1 }) => {
  const s = o.useRef(null),
    c = o.useRef(null),
    [d, i] = o.useState(!0),
    [b, f] = o.useState(0),
    [h, A] = o.useState(0),
    [g, P] = o.useState(!1),
    [T, v] = o.useState(!1),
    [k, p] = o.useState(!0),
    [E, j] = o.useState(null),
    [y, N] = o.useState('aspect-video'),
    [U, F] = o.useState(!0),
    u = o.useRef(null),
    C = o.useRef(0);
  o.useEffect(() => {
    s.current &&
      s.current.play().catch(t => {
        (console.log('Auto-play prevented', t), i(!1));
      });
  }, [x]);
  const L = () => {
      s.current && (s.current.paused ? (s.current.play(), i(!0)) : (s.current.pause(), i(!1)));
    },
    O = t => {
      const r = Date.now();
      if (r - C.current < 300) {
        s.current && (s.current.paused ? (s.current.play(), i(!0)) : (s.current.pause(), i(!1)));
        const a = s.current.getBoundingClientRect();
        (t.clientX - a.left < a.width / 2 ? (S(t), j('left')) : (R(t), j('right')),
          setTimeout(() => j(null), 500),
          (C.current = 0));
      } else (L(), (C.current = r));
    },
    q = () => {
      s.current && f(s.current.currentTime);
    },
    z = () => {
      if (s.current) {
        A(s.current.duration);
        const t = s.current.videoWidth,
          r = s.current.videoHeight;
        t && r && (r > t ? N('aspect-[9/16]') : N(r === t ? 'aspect-square' : 'aspect-video'));
      }
    },
    I = t => {
      const r = parseFloat(t.target.value);
      s.current && ((s.current.currentTime = r), f(r));
    },
    B = () => {
      s.current && ((s.current.muted = !g), P(!g));
    },
    R = t => {
      var r;
      if (((r = t == null ? void 0 : t.stopPropagation) == null || r.call(t), s.current)) {
        const l = Math.min(s.current.currentTime + 2, h);
        ((s.current.currentTime = l), f(l));
      }
    },
    S = t => {
      var r;
      if (((r = t == null ? void 0 : t.stopPropagation) == null || r.call(t), s.current)) {
        const l = Math.max(s.current.currentTime - 2, 0);
        ((s.current.currentTime = l), f(l));
      }
    },
    V = () => {
      document.fullscreenElement
        ? (document.exitFullscreen
            ? document.exitFullscreen()
            : document.webkitExitFullscreen
              ? document.webkitExitFullscreen()
              : document.msExitFullscreen && document.msExitFullscreen(),
          v(!1))
        : (c.current.requestFullscreen
            ? c.current.requestFullscreen()
            : c.current.webkitRequestFullscreen
              ? c.current.webkitRequestFullscreen()
              : c.current.msRequestFullscreen && c.current.msRequestFullscreen(),
          v(!0));
    },
    D = t => {
      if (isNaN(t)) return '00:00';
      const r = Math.floor(t / 60)
          .toString()
          .padStart(2, '0'),
        l = Math.floor(t % 60)
          .toString()
          .padStart(2, '0');
      return `${r}:${l}`;
    },
    w = () => {
      (p(!0),
        u.current && clearTimeout(u.current),
        (u.current = setTimeout(() => {
          p(!1);
        }, 1500)));
    },
    W = () => {
      p(!1);
    };
  (o.useEffect(() => {
    d ? w() : (p(!0), u.current && clearTimeout(u.current));
  }, [d]),
    o.useEffect(() => {
      const t = () => {
        v(!!document.fullscreenElement);
      };
      return (
        document.addEventListener('fullscreenchange', t),
        () => {
          (document.removeEventListener('fullscreenchange', t),
            u.current && clearTimeout(u.current));
        }
      );
    }, []));
  const [m, $] = o.useState(!1),
    X = async t => {
      if ((t.stopPropagation(), !m)) {
        $(!0);
        try {
          const r = await G.downloadVideo(x),
            l = window.URL.createObjectURL(r),
            a = document.createElement('a');
          ((a.style.display = 'none'),
            (a.href = l),
            (a.download = 'aisa-generated-video.mp4'),
            document.body.appendChild(a),
            a.click(),
            window.URL.revokeObjectURL(l),
            document.body.removeChild(a));
        } catch (r) {
          console.error('Download failed via proxy, falling back to direct link', r);
          const l = document.createElement('a');
          ((l.href = x),
            (l.download = 'aisa-generated-video.mp4'),
            (l.target = '_blank'),
            document.body.appendChild(l),
            l.click(),
            document.body.removeChild(l));
        } finally {
          $(!1);
        }
      }
    };
  return e.jsxs('div', {
    ref: c,
    className: `relative overflow-hidden bg-black/95 rounded-2xl border border-white/5 shadow-2xl group flex flex-col justify-center ${T ? 'w-full h-full rounded-none border-none' : n ? `w-full max-w-[500px] max-h-[400px] ${y}` : `${y} ${y.includes('video') ? 'w-full max-h-[70vh]' : 'w-auto mx-auto max-h-[550px] px-2'}`}`,
    onMouseMove: w,
    onMouseLeave: W,
    onTouchStart: w,
    onClick: w,
    children: [
      e.jsx('video', {
        ref: s,
        src: x,
        className: 'w-full h-full object-contain cursor-pointer',
        onTimeUpdate: q,
        onLoadedMetadata: z,
        onClick: O,
        onPlay: () => i(!0),
        onPause: () => i(!1),
        onEnded: () => i(!1),
        onWaiting: () => F(!0),
        onCanPlay: () => F(!1),
        onLoadedData: () => F(!1),
        controlsList: 'nodownload',
        playsInline: !0,
      }),
      U &&
        e.jsx('div', {
          className:
            'absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#2A2B32]/80 backdrop-blur-md',
          children: e.jsx(H, {
            className:
              'w-12 h-12 sm:w-16 sm:h-16 text-primary animate-spin shadow-2xl drop-shadow-[0_0_15px_rgba(var(--primary-rgb),0.8)]',
          }),
        }),
      E === 'left' &&
        e.jsxs('div', {
          className:
            'absolute left-[25%] top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 pointer-events-none flex flex-col items-center animate-pulse',
          children: [
            e.jsx('div', {
              className: 'bg-black/40 backdrop-blur-md rounded-full p-2 sm:p-5 mb-0.5 sm:mb-1',
              children: e.jsx(_, { className: 'w-5 h-5 sm:w-10 sm:h-10 text-white fill-current' }),
            }),
            e.jsx('span', {
              className:
                'text-white font-bold text-xs sm:text-base drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]',
              children: '-2s',
            }),
          ],
        }),
      E === 'right' &&
        e.jsxs('div', {
          className:
            'absolute right-[25%] top-1/2 -translate-y-1/2 translate-x-1/2 z-20 pointer-events-none flex flex-col items-center animate-pulse',
          children: [
            e.jsx('div', {
              className: 'bg-black/40 backdrop-blur-md rounded-full p-2 sm:p-5 mb-0.5 sm:mb-1',
              children: e.jsx(M, { className: 'w-5 h-5 sm:w-10 sm:h-10 text-white fill-current' }),
            }),
            e.jsx('span', {
              className:
                'text-white font-bold text-xs sm:text-base drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]',
              children: '+2s',
            }),
          ],
        }),
      e.jsx('img', {
        src: Y,
        alt: 'AISA Watermark',
        className: `absolute transition-all duration-300 pointer-events-none z-[15] opacity-60 select-none drop-shadow-2xl ${n ? `right-2 w-6 ${k || !d ? 'bottom-12' : 'bottom-2'}` : `right-4 sm:right-6 md:right-8 w-8 sm:w-10 md:w-12 ${k || !d ? 'bottom-16 sm:bottom-20 md:bottom-24' : 'bottom-2 sm:bottom-4 md:bottom-6'}`}`,
      }),
      e.jsx('div', {
        className: `absolute transition-all duration-300 transform ${n ? 'bottom-2 left-2 right-2' : 'bottom-3 sm:bottom-4 md:bottom-5 left-3 right-3 sm:left-4 sm:right-4 md:left-6 md:right-6'} ${k || !d ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'}`,
        children: e.jsxs('div', {
          className: `bg-[#2A2B32]/90 backdrop-blur-xl border border-white/10 ${n ? 'rounded-lg px-2 py-2 flex items-center gap-2' : 'rounded-lg sm:rounded-xl px-2 py-2 sm:px-4 sm:py-3 flex items-center gap-2 sm:gap-4 md:gap-5'} shadow-[0_8px_32px_rgba(0,0,0,0.5)]`,
          children: [
            e.jsxs('button', {
              onClick: X,
              disabled: m,
              className: `flex items-center bg-primary hover:bg-primary/90 transition-all rounded text-white font-bold tracking-wide shrink-0 ${n ? 'gap-1 px-1.5 py-1 text-[9px]' : 'gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1.5 text-[8px] sm:text-[10px]'} ${m ? 'opacity-70 scale-95 cursor-wait animate-pulse' : 'active:scale-95'}`,
              title: m ? 'Downloading...' : 'Download Video',
              children: [
                m
                  ? e.jsx('div', {
                      className: `border-2 border-white/30 border-t-white rounded-full animate-spin ${n ? 'w-3 h-3' : 'w-3 h-3 sm:w-3.5 sm:h-3.5'}`,
                    })
                  : e.jsx(J, { className: n ? 'w-3 h-3' : 'w-3 h-3 sm:w-3.5 sm:h-3.5' }),
                !n && e.jsx('span', { children: m ? 'DOWNLOADING...' : 'DOWNLOAD' }),
              ],
            }),
            !n &&
              e.jsxs('button', {
                onClick: S,
                className:
                  'text-white hover:text-[#8C52FF] transition-colors shrink-0 hidden sm:flex items-center gap-0.5',
                title: 'Skip backward 2s',
                children: [
                  e.jsx(_, { className: 'w-3 h-3 sm:w-4 sm:h-4 fill-current' }),
                  e.jsx('span', {
                    className: 'text-[8px] sm:text-[10px] font-bold font-mono',
                    children: '-2s',
                  }),
                ],
              }),
            e.jsx('button', {
              onClick: L,
              className: `text-white hover:text-[#8C52FF] transition-colors shrink-0 ${n ? 'block' : 'hidden sm:block'}`,
              children: d
                ? e.jsx(K, {
                    className: n ? 'w-4 h-4 fill-current' : 'w-4 h-4 sm:w-5 sm:h-5 fill-current',
                  })
                : e.jsx(Q, {
                    className: n ? 'w-4 h-4 fill-current' : 'w-4 h-4 sm:w-5 sm:h-5 fill-current',
                  }),
            }),
            !n &&
              e.jsxs('button', {
                onClick: R,
                className:
                  'text-white hover:text-[#8C52FF] transition-colors shrink-0 hidden sm:flex items-center gap-0.5',
                title: 'Skip forward 2s',
                children: [
                  e.jsx(M, { className: 'w-3 h-3 sm:w-4 sm:h-4 fill-current' }),
                  e.jsx('span', {
                    className: 'text-[8px] sm:text-[10px] font-bold font-mono',
                    children: '+2s',
                  }),
                ],
              }),
            e.jsxs('div', {
              className: 'flex-1 flex items-center group/progress relative h-6 cursor-pointer',
              children: [
                e.jsx('input', {
                  type: 'range',
                  min: '0',
                  max: h || 100,
                  value: b,
                  onChange: I,
                  className: 'absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10',
                }),
                e.jsx('div', {
                  className: 'w-full h-1 bg-white/20 rounded-full relative overflow-hidden',
                  children: e.jsx('div', {
                    className:
                      'absolute top-0 left-0 bottom-0 bg-white group-hover/progress:bg-[#8C52FF] transition-colors rounded-full',
                    style: { width: `${(h > 0 ? b / h : 0) * 100}%` },
                  }),
                }),
              ],
            }),
            !n &&
              e.jsxs('div', {
                className:
                  'text-white/80 text-[10px] sm:text-sm font-medium tracking-wide shrink-0 tabular-nums',
                children: [D(b), ' / ', D(h)],
              }),
            e.jsx('button', {
              onClick: B,
              className: `text-white/80 hover:text-white transition-colors shrink-0 ${n ? 'block' : 'hidden sm:block'}`,
              children: g
                ? e.jsx(Z, { className: n ? 'w-3.5 h-3.5' : 'w-4 h-4 sm:w-5 sm:h-5' })
                : e.jsx(ee, { className: n ? 'w-3.5 h-3.5' : 'w-4 h-4 sm:w-5 sm:h-5' }),
            }),
            e.jsx('button', {
              onClick: V,
              className: 'text-white/80 hover:text-white transition-colors shrink-0',
              children: T
                ? e.jsx(te, { className: n ? 'w-3.5 h-3.5' : 'w-4 h-4 sm:w-5 sm:h-5' })
                : e.jsx(se, { className: n ? 'w-3.5 h-3.5' : 'w-4 h-4 sm:w-5 sm:h-5' }),
            }),
          ],
        }),
      }),
    ],
  });
};
export { ce as default };
