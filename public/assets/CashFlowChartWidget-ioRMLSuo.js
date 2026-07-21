import { r as u, a as e } from './vendor-core-CQEPDqS3.js';
import { T as y, cb as S, c3 as C, c8 as A } from './vendor-icons-BFUnkxgD.js';
import {
  R as g,
  A as P,
  X as B,
  Y as D,
  T as j,
  b as $,
  P as M,
  a as R,
  C as F,
} from './vendor-charts-BQ4FDyXH.js';
const k = {
    Bullish: '#10b981',
    'Somewhat-Bullish': '#34d399',
    Neutral: '#94a3b8',
    'Somewhat-Bearish': '#fb7185',
    Bearish: '#e11d48',
    Positive: '#10b981',
    Negative: '#e11d48',
  },
  L = ({ active: p, payload: i, label: d }) =>
    p && i && i.length
      ? e.jsxs('div', {
          className:
            'bg-white dark:bg-[#1a1a24] border border-black/10 dark:border-white/10 p-3 rounded-xl shadow-xl backdrop-blur-md',
          children: [
            e.jsx('p', {
              className: 'text-xs font-bold text-subtext mb-1 uppercase opacity-80',
              children: d,
            }),
            e.jsxs('p', {
              className: 'text-lg font-black text-maintext',
              children: ['$', Number(i[0].value).toFixed(2)],
            }),
          ],
        })
      : null,
  E = ({ data: p }) => {
    var f;
    if (!p) return null;
    const { historical: i = [], news: d = [], overview: a = {}, symbol: b } = p,
      l = u.useMemo(() => {
        let t = i && i.length > 0 ? i : null,
          r = !1;
        if (!t) {
          ((r = !0), (t = []));
          const s = b ? b.split('').reduce((m, c) => m + c.charCodeAt(0), 0) : 150;
          let x = (s % 300) + 20;
          const w = s % 2 === 0 ? 1 : -1;
          for (let m = 30; m >= 1; m--) {
            const c = new Date();
            c.setDate(c.getDate() - m);
            const v = Math.random() * 8 - 4 + w * Math.random() * 2;
            ((x = Math.max(1, x + v)),
              t.push({
                date: `${c.getFullYear()}-${String(c.getMonth() + 1).padStart(2, '0')}-${String(c.getDate()).padStart(2, '0')}`,
                close: x.toFixed(2),
              }));
          }
          t.reverse();
        }
        return [...t]
          .reverse()
          .map(s => ({
            date: s.date.split('-').slice(1).join('/'),
            price: parseFloat(s.close),
            isSimulated: r,
          }));
      }, [i, b]),
      n = u.useMemo(() => (l.length < 2 ? !0 : l[l.length - 1].price >= l[0].price), [l]),
      h = u.useMemo(() => {
        let t = d && d.length > 0 ? d : null;
        if (!t) {
          t = [];
          const o = n
            ? ['Bullish', 'Bullish', 'Somewhat-Bullish', 'Neutral', 'Neutral']
            : ['Bearish', 'Bearish', 'Somewhat-Bearish', 'Neutral', 'Neutral'];
          for (let s = 0; s < 5; s++) {
            const x = Math.random() > 0.8 ? (n ? 'Somewhat-Bullish' : 'Somewhat-Bearish') : o[s];
            t.push({ overall_sentiment_label: x });
          }
        }
        const r = {};
        return (
          t.forEach(o => {
            const s = o.overall_sentiment_label || 'Neutral';
            r[s] = (r[s] || 0) + 1;
          }),
          Object.entries(r).map(([o, s]) => ({ name: o, value: s }))
        );
      }, [d]),
      N = (f = l[0]) == null ? void 0 : f.isSimulated;
    return e.jsxs('div', {
      className: 'w-full mt-4 space-y-4 font-sans select-none relative',
      children: [
        N &&
          e.jsx('div', {
            className:
              'absolute top-0 right-0 z-10 -mt-2 -mr-2 bg-amber-500/10 text-amber-500 border border-amber-500/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest animate-pulse',
            children: '⚠️ AI Simulated Data (API Limit Hit)',
          }),
        l.length > 0 &&
          e.jsxs('div', {
            className:
              'bg-white/50 dark:bg-black/20 border border-black/5 dark:border-white/5 rounded-3xl p-5 overflow-hidden backdrop-blur-xl relative group',
            children: [
              e.jsxs('div', {
                className: 'flex items-center justify-between mb-4',
                children: [
                  e.jsxs('div', {
                    className: 'flex items-center gap-2',
                    children: [
                      e.jsx('div', {
                        className: `p-2 rounded-xl ${n ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`,
                        children: n ? e.jsx(y, { size: 18 }) : e.jsx(S, { size: 18 }),
                      }),
                      e.jsx('h4', {
                        className: 'text-sm font-black text-maintext uppercase tracking-wider',
                        children: '30-Day Price Action',
                      }),
                    ],
                  }),
                  (a == null ? void 0 : a.marketCap) &&
                    e.jsxs('span', {
                      className:
                        'text-xs font-bold text-subtext bg-black/5 dark:bg-white/5 px-2.5 py-1 rounded-lg',
                      children: ['MCap: $', (a.marketCap / 1e9).toFixed(1), 'B'],
                    }),
                ],
              }),
              e.jsx('div', {
                className: 'h-[200px] w-[100%] ml-[-15px]',
                children: e.jsx(g, {
                  width: '100%',
                  height: '100%',
                  children: e.jsxs(P, {
                    data: l,
                    children: [
                      e.jsx('defs', {
                        children: e.jsxs('linearGradient', {
                          id: 'colorPrice',
                          x1: '0',
                          y1: '0',
                          x2: '0',
                          y2: '1',
                          children: [
                            e.jsx('stop', {
                              offset: '5%',
                              stopColor: n ? '#10b981' : '#e11d48',
                              stopOpacity: 0.3,
                            }),
                            e.jsx('stop', {
                              offset: '95%',
                              stopColor: n ? '#10b981' : '#e11d48',
                              stopOpacity: 0,
                            }),
                          ],
                        }),
                      }),
                      e.jsx(B, {
                        dataKey: 'date',
                        axisLine: !1,
                        tickLine: !1,
                        tick: { fontSize: 10, fill: '#94a3b8' },
                        dy: 10,
                        minTickGap: 20,
                      }),
                      e.jsx(D, {
                        domain: ['auto', 'auto'],
                        axisLine: !1,
                        tickLine: !1,
                        tick: { fontSize: 10, fill: '#94a3b8' },
                        tickFormatter: t => `$${t}`,
                      }),
                      e.jsx(j, { content: e.jsx(L, {}) }),
                      e.jsx($, {
                        type: 'monotone',
                        dataKey: 'price',
                        stroke: n ? '#10b981' : '#e11d48',
                        strokeWidth: 3,
                        fillOpacity: 1,
                        fill: 'url(#colorPrice)',
                        animationDuration: 1500,
                      }),
                    ],
                  }),
                }),
              }),
            ],
          }),
        e.jsxs('div', {
          className: 'grid grid-cols-1 md:grid-cols-2 gap-4',
          children: [
            h.length > 0 &&
              e.jsxs('div', {
                className:
                  'bg-white/50 dark:bg-black/20 border border-black/5 dark:border-white/5 rounded-3xl p-5 backdrop-blur-xl',
                children: [
                  e.jsxs('div', {
                    className: 'flex items-center gap-2 mb-2',
                    children: [
                      e.jsx(C, { size: 16, className: 'text-blue-500' }),
                      e.jsx('h4', {
                        className: 'text-sm font-black text-maintext uppercase tracking-wider',
                        children: 'News Sentiment',
                      }),
                    ],
                  }),
                  e.jsx('div', {
                    className: 'h-[140px] w-full flex items-center justify-center',
                    children: e.jsx(g, {
                      width: '100%',
                      height: '100%',
                      children: e.jsxs(M, {
                        children: [
                          e.jsx(R, {
                            data: h,
                            cx: '50%',
                            cy: '50%',
                            innerRadius: 45,
                            outerRadius: 65,
                            paddingAngle: 5,
                            dataKey: 'value',
                            animationDuration: 1500,
                            children: h.map((t, r) =>
                              e.jsx(F, { fill: k[t.name] || '#3b82f6' }, `cell-${r}`)
                            ),
                          }),
                          e.jsx(j, {
                            contentStyle: {
                              borderRadius: '12px',
                              border: 'none',
                              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                              background: 'var(--tw-bg-opacity, #fff)',
                            },
                            itemStyle: { fontWeight: 'bold' },
                            formatter: t => [t + ' Articles', null],
                          }),
                        ],
                      }),
                    }),
                  }),
                  e.jsx('div', {
                    className: 'flex flex-wrap justify-center gap-2 mt-2',
                    children: h.map((t, r) =>
                      e.jsxs(
                        'div',
                        {
                          className:
                            'flex items-center gap-1.5 text-[10px] font-bold text-subtext uppercase',
                          children: [
                            e.jsx('div', {
                              className: 'w-2.5 h-2.5 rounded-full',
                              style: { backgroundColor: k[t.name] || '#3b82f6' },
                            }),
                            t.name,
                            ' (',
                            t.value,
                            ')',
                          ],
                        },
                        r
                      )
                    ),
                  }),
                ],
              }),
            a &&
              Object.keys(a).length > 2 &&
              e.jsxs('div', {
                className:
                  'bg-white/50 dark:bg-black/20 border border-black/5 dark:border-white/5 rounded-3xl p-5 backdrop-blur-xl flex flex-col justify-center',
                children: [
                  e.jsxs('div', {
                    className: 'flex items-center gap-2 mb-4',
                    children: [
                      e.jsx(A, { size: 16, className: 'text-orange-500' }),
                      e.jsx('h4', {
                        className: 'text-sm font-black text-maintext uppercase tracking-wider',
                        children: 'Key Fundamentals',
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'grid grid-cols-2 gap-y-4 gap-x-2',
                    children: [
                      e.jsxs('div', {
                        children: [
                          e.jsx('p', {
                            className:
                              'text-[10px] font-bold text-subtext uppercase tracking-widest opacity-70 mb-0.5',
                            children: 'P/E Ratio',
                          }),
                          e.jsx('p', {
                            className: 'text-sm font-black text-maintext',
                            children: a.peRatio || 'N/A',
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        children: [
                          e.jsx('p', {
                            className:
                              'text-[10px] font-bold text-subtext uppercase tracking-widest opacity-70 mb-0.5',
                            children: 'EPS',
                          }),
                          e.jsxs('p', {
                            className: 'text-sm font-black text-maintext',
                            children: ['$', a.eps || 'N/A'],
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        children: [
                          e.jsx('p', {
                            className:
                              'text-[10px] font-bold text-subtext uppercase tracking-widest opacity-70 mb-0.5',
                            children: '52W High',
                          }),
                          e.jsxs('p', {
                            className: 'text-sm font-black text-emerald-500',
                            children: ['$', a.weekHigh52 || 'N/A'],
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        children: [
                          e.jsx('p', {
                            className:
                              'text-[10px] font-bold text-subtext uppercase tracking-widest opacity-70 mb-0.5',
                            children: '52W Low',
                          }),
                          e.jsxs('p', {
                            className: 'text-sm font-black text-rose-500',
                            children: ['$', a.weekLow52 || 'N/A'],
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
export { E as default };
