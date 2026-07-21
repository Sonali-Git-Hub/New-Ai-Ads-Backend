import { r as o, a as s } from './vendor-core-CQEPDqS3.js';
import {
  X as J,
  q as V,
  c4 as q,
  c5 as G,
  t as K,
  by as Q,
  c6 as Z,
} from './vendor-icons-BFUnkxgD.js';
const T = [
    { name: 'Normal', filter: 'none' },
    { name: 'B&W', filter: 'grayscale(100%)' },
    { name: 'Sepia', filter: 'sepia(100%)' },
    { name: 'Warm', filter: 'sepia(50%) contrast(110%) brightness(110%)' },
    { name: 'Cool', filter: 'hue-rotate(180deg) opacity(90%)' },
    { name: 'Vintage', filter: 'sepia(40%) contrast(120%) brightness(90%)' },
    { name: 'Cyber', filter: 'contrast(150%) hue-rotate(190deg) saturate(200%)' },
  ],
  ee = [
    '#ef4444',
    '#f97316',
    '#eab308',
    '#22c55e',
    '#3b82f6',
    '#a855f7',
    '#ec4899',
    '#ffffff',
    '#000000',
  ],
  ie = ({ file: g, onClose: P, onSave: X }) => {
    const [a, z] = o.useState(null),
      [h, b] = o.useState('draw'),
      [f, Y] = o.useState(0),
      [d, B] = o.useState(T[0]),
      [te, se] = o.useState(1),
      [y, W] = o.useState('#ef4444'),
      [N, $] = o.useState(4),
      [F, C] = o.useState(!1),
      [c, v] = o.useState([]),
      [ae, ne] = o.useState(0),
      w = o.useRef(null),
      S = o.useRef(null);
    (o.useEffect(() => {
      if (g) {
        const t = new Image();
        ((t.src = URL.createObjectURL(g)),
          (t.onload = () => {
            (z(t), S.current);
          }));
      }
    }, [g]),
      o.useCallback(() => {
        const t = w.current;
        if (!t || !a) return;
        const e = t.getContext('2d'),
          n = (f * Math.PI) / 180,
          i = Math.abs(Math.sin(n)),
          u = Math.abs(Math.cos(n)),
          x = a.width * u + a.height * i,
          m = a.width * i + a.height * u;
        ((t.width = x),
          (t.height = m),
          e.save(),
          e.translate(x / 2, m / 2),
          e.rotate(n),
          d.filter !== 'none' && (e.filter = d.filter),
          e.drawImage(a, -a.width / 2, -a.height / 2),
          e.restore(),
          e.save(),
          e.translate(x / 2, m / 2),
          e.rotate(n),
          e.translate(-a.width / 2, -a.height / 2),
          (e.lineCap = 'round'),
          (e.lineJoin = 'round'),
          c.forEach((r, l) => {
            r.type === 'start'
              ? (e.beginPath(),
                (e.strokeStyle = r.color),
                (e.lineWidth = r.size),
                e.moveTo(r.x, r.y))
              : r.type === 'move'
                ? (e.lineTo(r.x, r.y), e.stroke())
                : r.type === 'end' && e.closePath();
          }),
          e.restore());
      }, [a, f, d, c]),
      o.useEffect(() => {
        const t = w.current;
        if (!t || !a) return;
        const e = t.getContext('2d'),
          n = (f * Math.PI) / 180,
          i = Math.abs(Math.sin(n)),
          u = Math.abs(Math.cos(n)),
          x = a.width * u + a.height * i,
          m = a.width * i + a.height * u;
        ((t.width = x),
          (t.height = m),
          e.save(),
          e.translate(x / 2, m / 2),
          e.rotate(n),
          d.filter !== 'none' && (e.filter = d.filter),
          e.drawImage(a, -a.width / 2, -a.height / 2),
          e.translate(-a.width / 2, -a.height / 2),
          (e.lineCap = 'round'),
          (e.lineJoin = 'round'));
        for (let r = 0; r < c.length; r++) {
          const l = c[r];
          l.type === 'start'
            ? (e.beginPath(), (e.strokeStyle = l.color), (e.lineWidth = l.size), e.moveTo(l.x, l.y))
            : l.type === 'move' &&
              (e.lineTo(l.x, l.y), (r === c.length - 1 || c[r + 1].type === 'start') && e.stroke());
        }
        (c.length > 0 && c[c.length - 1].type === 'move' && e.stroke(), e.restore());
      }, [a, f, d, c]));
    const k = t => {
        const e = w.current,
          n = e.getBoundingClientRect(),
          i = e.width / n.width,
          u = e.height / n.height,
          x = t.clientX || t.touches[0].clientX,
          m = t.clientY || t.touches[0].clientY,
          r = (x - n.left) * i,
          l = (m - n.top) * u,
          p = (f * Math.PI) / 180,
          U = e.width / 2,
          D = e.height / 2,
          I = r - U,
          E = l - D,
          H = I * Math.cos(-p) - E * Math.sin(-p),
          O = I * Math.sin(-p) + E * Math.cos(-p),
          _ = H + a.width / 2,
          A = O + a.height / 2;
        return { x: _, y: A };
      },
      M = t => {
        if (h !== 'draw') return;
        C(!0);
        const { x: e, y: n } = k(t);
        v(i => [...i, { x: e, y: n, color: y, size: N, type: 'start' }]);
      },
      R = t => {
        if (!F || h !== 'draw') return;
        const { x: e, y: n } = k(t);
        v(i => [...i, { x: e, y: n, type: 'move' }]);
      },
      j = () => {
        C(!1);
      },
      L = () => {
        w.current.toBlob(t => {
          const e = new File([t], g.name, { type: 'image/png' });
          X(e);
        }, 'image/png');
      };
    return s.jsxs('div', {
      className:
        'fixed inset-0 z-[60] bg-black/95 flex flex-col items-center select-none touch-none',
      children: [
        s.jsxs('div', {
          className:
            'w-full flex items-center justify-between p-4 bg-black border-b border-white/10 z-10',
          children: [
            s.jsx('button', {
              onClick: P,
              className: 'p-2 text-white/70 hover:text-white rounded-full hover:bg-white/10',
              children: s.jsx(J, { className: 'w-6 h-6' }),
            }),
            s.jsx('h3', { className: 'text-white font-medium', children: 'Image Editor' }),
            s.jsxs('button', {
              onClick: L,
              className:
                'p-2 bg-primary text-white rounded-lg hover:bg-primary/90 flex items-center gap-2 px-4 shadow-lg shadow-primary/20',
              children: [s.jsx(V, { className: 'w-4 h-4' }), ' Save'],
            }),
          ],
        }),
        s.jsx('div', {
          ref: S,
          className: 'flex-1 w-full flex items-center justify-center p-4 overflow-hidden relative',
          children: s.jsx('canvas', {
            ref: w,
            onMouseDown: M,
            onMouseMove: R,
            onMouseUp: j,
            onMouseLeave: j,
            onTouchStart: M,
            onTouchMove: R,
            onTouchEnd: j,
            className:
              "max-w-full max-h-full object-contain shadow-2xl border border-white/10 bg-[url('https://transparent-textures.patterns.veliovgroup.com/subtle-grey-patterns/subtle_grey_patterns.png')] bg-white/5",
            style: { cursor: h === 'draw' ? 'crosshair' : 'default' },
          }),
        }),
        s.jsxs('div', {
          className: 'w-full bg-black/90 border-t border-white/10 backdrop-blur-xl pb-safe',
          children: [
            s.jsxs('div', {
              className:
                'h-16 flex items-center justify-center border-b border-white/5 px-4 overflow-x-auto custom-scrollbar',
              children: [
                h === 'filter' &&
                  s.jsx('div', {
                    className: 'flex gap-4',
                    children: T.map(t =>
                      s.jsxs(
                        'button',
                        {
                          onClick: () => B(t),
                          className: `flex flex-col items-center gap-1 min-w-[60px] ${d.name === t.name ? 'text-primary' : 'text-subtext'}`,
                          children: [
                            s.jsx('div', {
                              className: `w-8 h-8 rounded-full bg-white/10 border-2 overflow-hidden ${d.name === t.name ? 'border-primary' : 'border-transparent'}`,
                              children: s.jsx('div', {
                                className: 'w-full h-full bg-gray-500',
                                style: { filter: t.filter },
                              }),
                            }),
                            s.jsx('span', {
                              className: 'text-[10px] whitespace-nowrap',
                              children: t.name,
                            }),
                          ],
                        },
                        t.name
                      )
                    ),
                  }),
                h === 'draw' &&
                  s.jsxs('div', {
                    className: 'flex items-center gap-4',
                    children: [
                      s.jsx('div', {
                        className: 'flex items-center gap-2 bg-white/5 p-1 rounded-lg',
                        children: ee.map(t =>
                          s.jsx(
                            'button',
                            {
                              onClick: () => W(t),
                              className: `w-6 h-6 rounded-full border-2 ${y === t ? 'border-white scale-110' : 'border-transparent hover:scale-110'} transition-transform`,
                              style: { backgroundColor: t },
                            },
                            t
                          )
                        ),
                      }),
                      s.jsx('div', { className: 'h-6 w-px bg-white/10 mx-2' }),
                      s.jsx('input', {
                        type: 'range',
                        min: '1',
                        max: '20',
                        value: N,
                        onChange: t => $(parseInt(t.target.value)),
                        className: 'w-24 accent-primary',
                      }),
                      s.jsxs('button', {
                        onClick: () => v([]),
                        className: 'p-2 text-white/50 hover:text-red-400',
                        children: [s.jsx(q, { className: 'w-4 h-4' }), ' '],
                      }),
                    ],
                  }),
                h === 'adjust' &&
                  s.jsx('div', {
                    className: 'flex gap-6 text-white',
                    children: s.jsxs('button', {
                      onClick: () => Y(t => (t + 90) % 360),
                      className: 'flex flex-col items-center gap-1 hover:text-primary',
                      children: [
                        s.jsx(G, { className: 'w-6 h-6' }),
                        s.jsx('span', { className: 'text-[10px]', children: 'Rotate' }),
                      ],
                    }),
                  }),
              ],
            }),
            s.jsxs('div', {
              className: 'flex items-center justify-around p-4 max-w-md mx-auto',
              children: [
                s.jsxs('button', {
                  onClick: () => b('draw'),
                  className: `flex flex-col items-center gap-1 transition-colors ${h === 'draw' ? 'text-primary' : 'text-white/50 hover:text-white'}`,
                  children: [
                    s.jsx(K, { className: 'w-6 h-6' }),
                    s.jsx('span', { className: 'text-xs', children: 'Draw' }),
                  ],
                }),
                s.jsxs('button', {
                  onClick: () => b('filter'),
                  className: `flex flex-col items-center gap-1 transition-colors ${h === 'filter' ? 'text-primary' : 'text-white/50 hover:text-white'}`,
                  children: [
                    s.jsx(Q, { className: 'w-6 h-6' }),
                    s.jsx('span', { className: 'text-xs', children: 'Filters' }),
                  ],
                }),
                s.jsxs('button', {
                  onClick: () => b('adjust'),
                  className: `flex flex-col items-center gap-1 transition-colors ${h === 'adjust' ? 'text-primary' : 'text-white/50 hover:text-white'}`,
                  children: [
                    s.jsx(Z, { className: 'w-6 h-6' }),
                    s.jsx('span', { className: 'text-xs', children: 'Adjust' }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });
  };
export { ie as default };
