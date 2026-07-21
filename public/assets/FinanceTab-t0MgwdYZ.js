const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/vendor-file-parsers-DQ4sFpHz.js',
      'assets/vendor-core-CQEPDqS3.js',
      'assets/vendor-core-DvB2Xm2x.css',
    ])
) => i.map(i => d[i]);
import { _ as te } from './vendor-file-parsers-DQ4sFpHz.js';
import { r as f, a as e } from './vendor-core-CQEPDqS3.js';
import { e as D } from './index-BI8F-Wud.js';
import {
  T as B,
  cA as H,
  a_ as K,
  c8 as F,
  ah as V,
  ax as W,
  b3 as se,
  at as P,
  X,
  b as z,
  h as ae,
  s as re,
  cB as le,
  aq as ne,
  be as oe,
  aN as Z,
  j as ie,
  K as ce,
  A as de,
  bT as xe,
  cC as he,
} from './vendor-icons-BFUnkxgD.js';
import { A as Q, m as E } from './vendor-animation-BxjMrqk0.js';
const h = (a = 0) =>
    `₹${Number(a).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
  A = (a = 0) => Number(a).toLocaleString('en-IN'),
  O = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  L = {
    razorpay: {
      bg: 'bg-blue-500/10',
      text: 'text-blue-400',
      border: 'border-blue-500/20',
      hex: '#60a5fa',
    },
    paypal: {
      bg: 'bg-amber-500/10',
      text: 'text-amber-400',
      border: 'border-amber-500/20',
      hex: '#fbbf24',
    },
    apple_pay: {
      bg: 'bg-gray-400/10',
      text: 'text-gray-300',
      border: 'border-gray-400/20',
      hex: '#9ca3af',
    },
    play_store: {
      bg: 'bg-green-500/10',
      text: 'text-green-400',
      border: 'border-green-500/20',
      hex: '#34d399',
    },
    app_store: {
      bg: 'bg-purple-500/10',
      text: 'text-purple-400',
      border: 'border-purple-500/20',
      hex: '#a78bfa',
    },
  },
  J = {
    captured: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', dot: 'bg-emerald-400' },
    success: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', dot: 'bg-emerald-400' },
    pending: { bg: 'bg-amber-500/10', text: 'text-amber-400', dot: 'bg-amber-400' },
    failed: { bg: 'bg-red-500/10', text: 'text-red-400', dot: 'bg-red-400' },
    refunded: { bg: 'bg-blue-500/10', text: 'text-blue-400', dot: 'bg-blue-400' },
  },
  ee = (a, c) => {
    const m = a && a.data !== void 0 ? a.data : a,
      u = m instanceof Blob ? m : new Blob([m]),
      n = window.URL.createObjectURL(u),
      l = document.createElement('a');
    ((l.href = n),
      (l.download = c),
      document.body.appendChild(l),
      l.click(),
      l.remove(),
      window.URL.revokeObjectURL(n));
  },
  U = () =>
    e.jsx('div', {
      className: 'flex items-center justify-center py-16',
      children: e.jsx('div', {
        className: 'w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin',
      }),
    }),
  T = ({ label: a, value: c, sub: m, icon: u, color: n = 'primary', trend: l, trendUp: g }) =>
    e.jsxs(E.div, {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      className:
        'relative bg-white/5 dark:bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-4 overflow-hidden group hover:border-primary/30 transition-all',
      children: [
        e.jsx('div', {
          className:
            'absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl',
        }),
        e.jsxs('div', {
          className: 'relative z-10',
          children: [
            e.jsxs('div', {
              className: 'flex items-start justify-between mb-3',
              children: [
                e.jsx('div', {
                  className: `w-9 h-9 rounded-xl flex items-center justify-center bg-${n}/10`,
                  children: e.jsx(u, { className: `w-4 h-4 text-${n}` }),
                }),
                l !== void 0 &&
                  e.jsxs('span', {
                    className: `flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-lg ${g ? 'text-emerald-400 bg-emerald-400/10' : 'text-red-400 bg-red-400/10'}`,
                    children: [
                      g ? e.jsx(xe, { className: 'w-3 h-3' }) : e.jsx(he, { className: 'w-3 h-3' }),
                      Math.abs(l),
                      '%',
                    ],
                  }),
              ],
            }),
            e.jsx('p', {
              className: 'text-xl font-black text-maintext tracking-tight',
              children: c,
            }),
            e.jsx('p', {
              className: 'text-[10px] font-semibold text-subtext uppercase tracking-wider mt-0.5',
              children: a,
            }),
            m && e.jsx('p', { className: 'text-[10px] text-subtext/70 mt-1', children: m }),
          ],
        }),
      ],
    }),
  pe = ({ id: a, label: c, icon: m, active: u, onClick: n }) =>
    e.jsxs('button', {
      onClick: () => n(a),
      className: `flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap border ${u ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' : 'text-subtext hover:text-maintext border-white/10 hover:border-white/20 hover:bg-white/5'}`,
      children: [e.jsx(m, { className: 'w-3.5 h-3.5' }), c],
    }),
  me = ({ data: a, height: c = 120 }) => {
    if (!a || a.length === 0)
      return e.jsx('div', {
        className: 'flex items-center justify-center h-32 text-subtext text-xs',
        children: 'No chart data yet',
      });
    const m = 60,
      u = 20,
      n = 10,
      l = 30,
      g = 600,
      y = Math.max(...a.map(b => b.revenue), 1),
      x = b => m + (b / (a.length - 1 || 1)) * (g - m - u),
      w = b => n + (1 - b / y) * (c - n - l),
      d = a.map((b, p) => `${p === 0 ? 'M' : 'L'} ${x(p)} ${w(b.revenue)}`).join(' '),
      v = `${d} L ${x(a.length - 1)} ${w(0)} L ${x(0)} ${w(0)} Z`,
      o = b => {
        var k, S, $;
        return `${((S = O[(((k = b._id) == null ? void 0 : k.month) || 1) - 1]) == null ? void 0 : S.slice(0, 3)) || ''} '${String((($ = b._id) == null ? void 0 : $.year) || '').slice(2)}`;
      };
    return e.jsxs('svg', {
      viewBox: `0 0 ${g} ${c}`,
      className: 'w-full',
      style: { height: c },
      children: [
        e.jsx('defs', {
          children: e.jsxs('linearGradient', {
            id: 'lineGrad',
            x1: '0',
            y1: '0',
            x2: '0',
            y2: '1',
            children: [
              e.jsx('stop', { offset: '0%', stopColor: '#6366f1', stopOpacity: '0.3' }),
              e.jsx('stop', { offset: '100%', stopColor: '#6366f1', stopOpacity: '0' }),
            ],
          }),
        }),
        [0, 0.25, 0.5, 0.75, 1].map(b => {
          const p = w(y * b);
          return e.jsxs(
            'g',
            {
              children: [
                e.jsx('line', {
                  x1: m,
                  y1: p,
                  x2: g - u,
                  y2: p,
                  stroke: 'rgba(255,255,255,0.05)',
                  strokeWidth: '1',
                }),
                e.jsx('text', {
                  x: m - 6,
                  y: p + 4,
                  textAnchor: 'end',
                  fill: 'rgba(255,255,255,0.3)',
                  fontSize: '9',
                  children:
                    y * b >= 1e3 ? `₹${((y * b) / 1e3).toFixed(0)}k` : `₹${(y * b).toFixed(0)}`,
                }),
              ],
            },
            b
          );
        }),
        e.jsx('path', { d: v, fill: 'url(#lineGrad)' }),
        e.jsx('path', {
          d,
          fill: 'none',
          stroke: '#6366f1',
          strokeWidth: '2.5',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
        a.map((b, p) =>
          e.jsxs(
            'g',
            {
              children: [
                e.jsx('circle', {
                  cx: x(p),
                  cy: w(b.revenue),
                  r: '4',
                  fill: '#6366f1',
                  stroke: 'rgba(255,255,255,0.2)',
                  strokeWidth: '1.5',
                }),
                p % Math.max(1, Math.floor(a.length / 6)) === 0 &&
                  e.jsx('text', {
                    x: x(p),
                    y: c - 4,
                    textAnchor: 'middle',
                    fill: 'rgba(255,255,255,0.35)',
                    fontSize: '9',
                    children: o(b),
                  }),
              ],
            },
            p
          )
        ),
      ],
    });
  },
  be = ({ data: a, size: c = 120, colors: m }) => {
    if (!a || a.length === 0)
      return e.jsx('div', {
        className: 'flex items-center justify-center',
        style: { width: c, height: c },
        children: e.jsx('div', {
          className:
            'w-12 h-12 rounded-full border-2 border-dashed border-white/10 flex items-center justify-center',
          children: e.jsx('span', { className: 'text-[9px] text-subtext', children: 'No data' }),
        }),
      });
    const u = a.reduce((d, v) => d + (v.revenue || v.count || 0), 0),
      n = c / 2,
      l = c / 2,
      g = c * 0.38,
      y = c * 0.22;
    let x = -Math.PI / 2;
    const w = a.map((d, v) => {
      const o = d.revenue || d.count || 0,
        b = u > 0 ? o / u : 0,
        p = b * 2 * Math.PI,
        k = n + g * Math.cos(x),
        S = l + g * Math.sin(x);
      x += p;
      const $ = n + g * Math.cos(x),
        s = l + g * Math.sin(x),
        t = n + y * Math.cos(x - p),
        i = l + y * Math.sin(x - p),
        r = n + y * Math.cos(x),
        j = l + y * Math.sin(x),
        N = p > Math.PI ? 1 : 0,
        C = m ? m[v % m.length] : `hsl(${(v * 60 + 220) % 360}, 70%, 65%)`;
      return {
        d: `M ${k} ${S} A ${g} ${g} 0 ${N} 1 ${$} ${s} L ${r} ${j} A ${y} ${y} 0 ${N} 0 ${t} ${i} Z`,
        color: C,
        frac: b,
        val: o,
      };
    });
    return e.jsxs('svg', {
      width: c,
      height: c,
      children: [
        w.map((d, v) => e.jsx('path', { d: d.d, fill: d.color, opacity: '0.85' }, v)),
        e.jsx('text', {
          x: n,
          y: l + 4,
          textAnchor: 'middle',
          fill: 'white',
          fontSize: c * 0.1,
          fontWeight: '800',
          children: A(u),
        }),
      ],
    });
  },
  ue = ({ data: a, height: c = 80 }) => {
    if (!a || a.length === 0)
      return e.jsx('div', {
        className: 'flex items-center justify-center h-20 text-xs text-subtext',
        children: 'No data',
      });
    const m = Math.max(...a.map(n => n.revenue), 1),
      u = Math.max(2, Math.floor(580 / (a.length + 1)));
    return e.jsx('svg', {
      viewBox: `0 0 600 ${c}`,
      className: 'w-full',
      style: { height: c },
      children: a.map((n, l) => {
        const g = Math.max(2, (n.revenue / m) * (c - 20)),
          y = 10 + l * (u + 2),
          x = c - g - 4;
        return e.jsx(
          'rect',
          { x: y, y: x, width: u, height: g, rx: '2', fill: '#6366f1', opacity: '0.7' },
          l
        );
      }),
    });
  },
  q = () => {
    const [a, c] = f.useState(null),
      [m, u] = f.useState(!0),
      [n, l] = f.useState(!1),
      [g, y] = f.useState(!1),
      [x, w] = f.useState(null),
      d = f.useCallback(async (s = !1) => {
        s && l(!0);
        try {
          const t = await D.getFinanceStats();
          c(t.stats);
        } catch (t) {
          console.error('Finance stats fetch error:', t);
        } finally {
          (u(!1), l(!1));
        }
      }, []),
      v = f.useCallback(async () => {
        var s, t;
        (y(!0), w(null));
        try {
          const i = await D.syncRazorpayPayments(90);
          (w(i.stats), await d(!1));
        } catch (i) {
          (console.error('Razorpay sync error:', i),
            w({
              error:
                ((t = (s = i == null ? void 0 : i.response) == null ? void 0 : s.data) == null
                  ? void 0
                  : t.message) || i.message,
            }));
        } finally {
          y(!1);
        }
      }, [d]);
    if (
      (f.useEffect(() => {
        d();
      }, [d]),
      m)
    )
      return e.jsx(U, {});
    const o = a || {},
      b = o.revenueGrowth ?? 0,
      p = b >= 0,
      S = (() => {
        const s = new Date(),
          t = [];
        for (let i = 11; i >= 0; i--) {
          const r = new Date(s.getFullYear(), s.getMonth() - i, 1),
            j = (o.monthlyRevenueSeries || []).find(
              N => N._id.year === r.getFullYear() && N._id.month === r.getMonth() + 1
            );
          t.push({
            _id: { year: r.getFullYear(), month: r.getMonth() + 1 },
            revenue: (j == null ? void 0 : j.revenue) || 0,
            count: (j == null ? void 0 : j.count) || 0,
          });
        }
        return t;
      })(),
      $ = (o.gatewayDistribution || []).map(s => {
        var t;
        return ((t = L[s._id]) == null ? void 0 : t.hex) || '#6366f1';
      });
    return e.jsxs('div', {
      className: 'space-y-5',
      children: [
        e.jsxs('div', {
          className: 'flex items-center justify-between gap-3 flex-wrap',
          children: [
            e.jsxs('div', {
              children: [
                e.jsxs('p', {
                  className:
                    'text-xs font-bold text-subtext uppercase tracking-widest flex items-center gap-2',
                  children: [
                    e.jsx(F, { className: 'w-3.5 h-3.5 text-primary' }),
                    'Live Finance Overview',
                  ],
                }),
                (a == null ? void 0 : a.dataSource) === 'subscriptions_fallback' &&
                  e.jsxs('p', {
                    className: 'text-[10px] text-amber-400 mt-1 flex items-center gap-1',
                    children: [
                      e.jsx(V, { className: 'w-3 h-3' }),
                      'Showing estimated data from subscriptions. Click "Sync Razorpay" for accurate amounts.',
                    ],
                  }),
                (a == null ? void 0 : a.dataSource) === 'invoices' &&
                  e.jsxs('p', {
                    className: 'text-[10px] text-emerald-400 mt-1 flex items-center gap-1',
                    children: [
                      e.jsx(W, { className: 'w-3 h-3' }),
                      'Showing verified data synced from Razorpay.',
                    ],
                  }),
              ],
            }),
            e.jsxs('div', {
              className: 'flex items-center gap-2',
              children: [
                e.jsxs('button', {
                  onClick: v,
                  disabled: g || n,
                  className:
                    'flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-indigo-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed',
                  title: 'Sync payment data from Razorpay API',
                  children: [
                    e.jsx(se, { className: `w-3.5 h-3.5 ${g ? 'animate-spin' : ''}` }),
                    g ? 'Syncing…' : 'Sync Razorpay',
                  ],
                }),
                e.jsx('button', {
                  onClick: () => d(!0),
                  disabled: n || g,
                  className:
                    'p-1.5 rounded-lg text-subtext hover:text-primary hover:bg-primary/10 transition-all disabled:opacity-50',
                  title: 'Refresh dashboard data',
                  children: e.jsx(P, { className: `w-4 h-4 ${n ? 'animate-spin' : ''}` }),
                }),
              ],
            }),
          ],
        }),
        e.jsx(Q, {
          children:
            x &&
            e.jsxs(E.div, {
              initial: { opacity: 0, y: -8 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -8 },
              className: `flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border text-xs font-medium ${x.error ? 'bg-red-500/10 border-red-500/20 text-red-400' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'}`,
              children: [
                e.jsxs('div', {
                  className: 'flex items-center gap-2',
                  children: [
                    x.error
                      ? e.jsx(V, { className: 'w-4 h-4 flex-shrink-0' })
                      : e.jsx(W, { className: 'w-4 h-4 flex-shrink-0' }),
                    x.error
                      ? `Sync failed: ${x.error}`
                      : `✓ Synced ${x.synced} new payment${x.synced !== 1 ? 's' : ''} · Skipped ${x.skipped} (already synced) · ${x.errors} error${x.errors !== 1 ? 's' : ''}`,
                  ],
                }),
                e.jsx('button', {
                  onClick: () => w(null),
                  className: 'p-0.5 hover:opacity-70',
                  children: e.jsx(X, { className: 'w-3.5 h-3.5' }),
                }),
              ],
            }),
        }),
        e.jsxs('div', {
          className: 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3',
          children: [
            e.jsx(T, {
              icon: z,
              label: 'Total Revenue',
              value: h(o.totalRevenue),
              color: 'primary',
            }),
            e.jsx(T, {
              icon: B,
              label: "Today's Revenue",
              value: h(o.todayRevenue),
              sub: `${A(o.todayTransactions)} txns`,
              color: 'emerald-400',
            }),
            e.jsx(T, { icon: ae, label: 'This Week', value: h(o.weekRevenue), color: 'blue-400' }),
            e.jsx(T, {
              icon: re,
              label: 'This Month',
              value: h(o.monthRevenue),
              sub: `${A(o.monthTransactions)} txns`,
              color: 'violet-400',
              trend: b,
              trendUp: p,
            }),
            e.jsx(T, { icon: B, label: 'This Year', value: h(o.yearRevenue), color: 'amber-400' }),
          ],
        }),
        e.jsxs('div', {
          className: 'grid grid-cols-2 sm:grid-cols-4 gap-3',
          children: [
            e.jsx(T, {
              icon: le,
              label: 'Total GST Collected',
              value: h(o.totalGst),
              sub: '18% CGST+SGST / IGST',
              color: 'amber-400',
            }),
            e.jsx(T, {
              icon: H,
              label: 'Net Revenue (Base)',
              value: h(o.netRevenue),
              sub: 'Excl. GST',
              color: 'emerald-400',
            }),
            e.jsx(T, {
              icon: z,
              label: 'Avg Order Value',
              value: h(o.avgOrderValue),
              color: 'primary',
            }),
            e.jsx(T, {
              icon: B,
              label: 'Revenue Growth',
              value: `${p ? '+' : ''}${b}%`,
              sub: 'vs last month',
              color: p ? 'emerald-400' : 'red-400',
            }),
          ],
        }),
        e.jsxs('div', {
          className: 'grid grid-cols-2 sm:grid-cols-4 gap-3',
          children: [
            e.jsx(T, {
              icon: F,
              label: 'Total Transactions',
              value: A(o.totalTransactions),
              color: 'primary',
            }),
            e.jsx(T, {
              icon: ne,
              label: 'Active Subscriptions',
              value: A(o.activeSubscriptions),
              color: 'emerald-400',
            }),
            e.jsx(T, {
              icon: oe,
              label: 'Total Customers',
              value: A(o.totalUsers),
              sub: `+${o.newUsersThisMonth || 0} this month`,
              color: 'blue-400',
            }),
            e.jsx(T, {
              icon: F,
              label: 'Cancelled Subs',
              value: A(o.cancelledSubscriptions),
              color: 'red-400',
            }),
          ],
        }),
        e.jsxs('div', {
          className: 'grid grid-cols-1 lg:grid-cols-3 gap-4',
          children: [
            e.jsxs('div', {
              className: 'lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-4',
              children: [
                e.jsxs('div', {
                  className: 'flex items-center justify-between mb-3',
                  children: [
                    e.jsx('h3', {
                      className: 'text-sm font-bold text-maintext',
                      children: 'Monthly Revenue (12 Months)',
                    }),
                    e.jsx('span', {
                      className: 'text-[10px] text-subtext bg-white/5 px-2 py-0.5 rounded-lg',
                      children: 'Line Chart',
                    }),
                  ],
                }),
                e.jsx(me, { data: S, height: 130 }),
              ],
            }),
            e.jsxs('div', {
              className: 'bg-white/5 border border-white/10 rounded-2xl p-4',
              children: [
                e.jsx('h3', {
                  className: 'text-sm font-bold text-maintext mb-3',
                  children: 'Gateway Distribution',
                }),
                e.jsxs('div', {
                  className: 'flex items-center gap-4',
                  children: [
                    e.jsx(be, { data: o.gatewayDistribution || [], size: 100, colors: $ }),
                    e.jsxs('div', {
                      className: 'space-y-1.5 flex-1 min-w-0',
                      children: [
                        (o.gatewayDistribution || []).map((s, t) => {
                          const i = L[s._id] || { text: 'text-primary', hex: '#6366f1' };
                          return e.jsxs(
                            'div',
                            {
                              className: 'flex items-center justify-between gap-2',
                              children: [
                                e.jsxs('div', {
                                  className: 'flex items-center gap-1.5 min-w-0',
                                  children: [
                                    e.jsx('div', {
                                      className: 'w-2 h-2 rounded-full flex-shrink-0',
                                      style: { background: i.hex },
                                    }),
                                    e.jsx('span', {
                                      className: `text-[10px] font-bold ${i.text} truncate uppercase`,
                                      children: s._id,
                                    }),
                                  ],
                                }),
                                e.jsxs('span', {
                                  className: 'text-[10px] text-subtext whitespace-nowrap',
                                  children: [s.count, ' txns'],
                                }),
                              ],
                            },
                            t
                          );
                        }),
                        (!o.gatewayDistribution || o.gatewayDistribution.length === 0) &&
                          e.jsx('p', {
                            className: 'text-[10px] text-subtext',
                            children: 'No payment data yet',
                          }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        e.jsxs('div', {
          className: 'grid grid-cols-1 lg:grid-cols-2 gap-4',
          children: [
            e.jsxs('div', {
              className: 'bg-white/5 border border-white/10 rounded-2xl p-4',
              children: [
                e.jsx('h3', {
                  className: 'text-sm font-bold text-maintext mb-3',
                  children: 'Daily Revenue (Last 30 Days)',
                }),
                e.jsx(ue, { data: o.dailyRevenueSeries || [], height: 80 }),
              ],
            }),
            e.jsxs('div', {
              className: 'bg-white/5 border border-white/10 rounded-2xl p-4',
              children: [
                e.jsx('h3', {
                  className: 'text-sm font-bold text-maintext mb-3',
                  children: 'Subscription Plan Revenue',
                }),
                e.jsxs('div', {
                  className: 'space-y-2',
                  children: [
                    (o.planDistribution || []).slice(0, 5).map((s, t) => {
                      const i = (o.planDistribution || []).reduce((j, N) => j + N.revenue, 0),
                        r = i > 0 ? Math.round((s.revenue / i) * 100) : 0;
                      return e.jsxs(
                        'div',
                        {
                          className: 'space-y-1',
                          children: [
                            e.jsxs('div', {
                              className: 'flex items-center justify-between text-[10px]',
                              children: [
                                e.jsx('span', {
                                  className: 'font-bold text-maintext truncate max-w-[120px]',
                                  children: s._id || 'Unknown Plan',
                                }),
                                e.jsxs('span', {
                                  className: 'text-subtext ml-2',
                                  children: [h(s.revenue), ' · ', s.count, ' subs'],
                                }),
                              ],
                            }),
                            e.jsx('div', {
                              className: 'h-1.5 bg-white/5 rounded-full overflow-hidden',
                              children: e.jsx('div', {
                                className: 'h-full bg-primary rounded-full transition-all',
                                style: { width: `${r}%` },
                              }),
                            }),
                          ],
                        },
                        t
                      );
                    }),
                    (!o.planDistribution || o.planDistribution.length === 0) &&
                      e.jsx('p', {
                        className: 'text-xs text-subtext py-4 text-center',
                        children: 'No plan data yet',
                      }),
                  ],
                }),
              ],
            }),
          ],
        }),
        e.jsxs('div', {
          className: 'bg-white/5 border border-white/10 rounded-2xl p-4',
          children: [
            e.jsx('h3', {
              className: 'text-sm font-bold text-maintext mb-4',
              children: 'GST Breakdown (CA Report)',
            }),
            e.jsx('div', {
              className: 'grid grid-cols-2 sm:grid-cols-4 gap-3',
              children: [
                { label: 'Taxable Base Amount', value: h(o.netRevenue), sub: 'Pre-tax revenue' },
                { label: 'CGST Collected (9%)', value: h(o.totalCgst), sub: 'Central GST' },
                { label: 'SGST Collected (9%)', value: h(o.totalSgst), sub: 'State GST' },
                { label: 'IGST Collected (18%)', value: h(o.totalIgst), sub: 'Integrated GST' },
              ].map((s, t) =>
                e.jsxs(
                  'div',
                  {
                    className: 'bg-white/5 rounded-xl p-3 border border-white/5',
                    children: [
                      e.jsx('p', {
                        className: 'text-[10px] text-subtext uppercase tracking-wider',
                        children: s.label,
                      }),
                      e.jsx('p', {
                        className: 'text-base font-black text-maintext mt-1',
                        children: s.value,
                      }),
                      e.jsx('p', {
                        className: 'text-[10px] text-subtext/60 mt-0.5',
                        children: s.sub,
                      }),
                    ],
                  },
                  t
                )
              ),
            }),
          ],
        }),
      ],
    });
  },
  ge = () => {
    const [a, c] = f.useState([]),
      [m, u] = f.useState(null),
      [n, l] = f.useState({ total: 0, page: 1, pages: 1 }),
      [g, y] = f.useState(!0),
      [x, w] = f.useState(!1),
      [d, v] = f.useState({
        search: '',
        gateway: '',
        status: '',
        month: '',
        year: '',
        startDate: '',
        endDate: '',
        sortBy: 'createdAt',
        sortOrder: 'desc',
        page: 1,
        limit: 20,
      }),
      o = f.useRef(null),
      b = f.useCallback(async (t = d) => {
        y(!0);
        try {
          const i = {};
          Object.entries(t).forEach(([j, N]) => {
            N !== '' && (i[j] = N);
          });
          const r = await D.getFinanceInvoices(i);
          (c(r.invoices || []),
            u(r.filterTotals),
            l(r.pagination || { total: 0, page: 1, pages: 1 }));
        } catch (i) {
          console.error('Invoice fetch error:', i);
        } finally {
          y(!1);
        }
      }, []);
    f.useEffect(() => {
      b(d);
    }, [d]);
    const p = (t, i) => {
        const r = { ...d, [t]: i, page: t === 'page' ? i : 1 };
        v(r);
      },
      k = t => {
        (clearTimeout(o.current),
          (o.current = setTimeout(() => {
            p('search', t);
          }, 400)));
      },
      S = async () => {
        w(!0);
        try {
          const t = {};
          ['gateway', 'status', 'month', 'year', 'startDate', 'endDate'].forEach(C => {
            d[C] && (t[C] = d[C]);
          });
          const i = await D.exportFinanceCSV(t),
            r = d.month ? String(d.month).padStart(2, '0') : '',
            j = d.year || '',
            N =
              r && j
                ? `AISA_Invoices_${j}_${r}.csv`
                : `AISA_Invoices_${new Date().toISOString().split('T')[0]}.csv`;
          ee(i, N);
        } catch (t) {
          (console.error('Export failed:', t), alert('Export failed. Please try again.'));
        } finally {
          w(!1);
        }
      },
      $ = new Date().getFullYear(),
      s = Array.from({ length: 5 }, (t, i) => $ - i);
    return e.jsxs('div', {
      className: 'space-y-4',
      children: [
        e.jsxs('div', {
          className: 'bg-white/5 border border-white/10 rounded-2xl p-4 space-y-3',
          children: [
            e.jsxs('div', {
              className: 'flex items-center gap-2 flex-wrap',
              children: [
                e.jsxs('div', {
                  className: 'relative flex-1 min-w-[180px]',
                  children: [
                    e.jsx(ie, {
                      className:
                        'absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-subtext',
                    }),
                    e.jsx('input', {
                      type: 'text',
                      placeholder: 'Search invoice, name, email, ID...',
                      onChange: t => k(t.target.value),
                      className:
                        'w-full pl-9 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-maintext placeholder-subtext focus:outline-none focus:border-primary transition-all',
                    }),
                  ],
                }),
                e.jsxs('select', {
                  value: d.gateway,
                  onChange: t => p('gateway', t.target.value),
                  className:
                    'px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-maintext focus:outline-none focus:border-primary transition-all',
                  children: [
                    e.jsx('option', { value: '', children: 'All Gateways' }),
                    e.jsx('option', { value: 'razorpay', children: 'Razorpay' }),
                    e.jsx('option', { value: 'paypal', children: 'PayPal' }),
                    e.jsx('option', { value: 'apple_pay', children: 'Apple Pay' }),
                    e.jsx('option', { value: 'play_store', children: 'Play Store' }),
                    e.jsx('option', { value: 'app_store', children: 'App Store' }),
                  ],
                }),
                e.jsxs('select', {
                  value: d.status,
                  onChange: t => p('status', t.target.value),
                  className:
                    'px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-maintext focus:outline-none focus:border-primary transition-all',
                  children: [
                    e.jsx('option', { value: '', children: 'All Statuses' }),
                    e.jsx('option', { value: 'captured', children: 'Captured' }),
                    e.jsx('option', { value: 'success', children: 'Success' }),
                    e.jsx('option', { value: 'pending', children: 'Pending' }),
                    e.jsx('option', { value: 'failed', children: 'Failed' }),
                    e.jsx('option', { value: 'refunded', children: 'Refunded' }),
                  ],
                }),
                e.jsxs('select', {
                  value: d.month,
                  onChange: t => p('month', t.target.value),
                  className:
                    'px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-maintext focus:outline-none focus:border-primary transition-all',
                  children: [
                    e.jsx('option', { value: '', children: 'All Months' }),
                    O.map((t, i) => e.jsx('option', { value: i + 1, children: t }, i)),
                  ],
                }),
                e.jsxs('select', {
                  value: d.year,
                  onChange: t => p('year', t.target.value),
                  className:
                    'px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-maintext focus:outline-none focus:border-primary transition-all',
                  children: [
                    e.jsx('option', { value: '', children: 'All Years' }),
                    s.map(t => e.jsx('option', { value: t, children: t }, t)),
                  ],
                }),
                (d.gateway || d.status || d.month || d.year || d.search) &&
                  e.jsxs('button', {
                    onClick: () =>
                      v({
                        search: '',
                        gateway: '',
                        status: '',
                        month: '',
                        year: '',
                        startDate: '',
                        endDate: '',
                        sortBy: 'createdAt',
                        sortOrder: 'desc',
                        page: 1,
                        limit: 20,
                      }),
                    className:
                      'flex items-center gap-1 px-3 py-2 text-xs font-bold text-red-400 hover:bg-red-400/10 rounded-xl border border-red-400/20 transition-all',
                    children: [e.jsx(X, { className: 'w-3 h-3' }), ' Clear'],
                  }),
                e.jsxs('button', {
                  onClick: S,
                  disabled: x,
                  className:
                    'ml-auto flex items-center gap-1.5 px-3 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-bold transition-all disabled:opacity-50',
                  children: [
                    x
                      ? e.jsx(P, { className: 'w-3 h-3 animate-spin' })
                      : e.jsx(Z, { className: 'w-3 h-3' }),
                    'Export CSV',
                  ],
                }),
              ],
            }),
            m &&
              e.jsxs('div', {
                className: 'flex items-center gap-4 pt-2 border-t border-white/5 text-[10px]',
                children: [
                  e.jsxs('span', {
                    className: 'text-subtext',
                    children: [A(n.total), ' invoices found'],
                  }),
                  e.jsxs('span', {
                    className: 'text-maintext font-bold',
                    children: ['Revenue: ', h(m.totalRevenue)],
                  }),
                  e.jsxs('span', {
                    className: 'text-subtext',
                    children: ['Base: ', h(m.totalBase)],
                  }),
                  e.jsxs('span', {
                    className: 'text-amber-400 font-semibold',
                    children: ['GST: ', h(m.totalGst)],
                  }),
                ],
              }),
          ],
        }),
        e.jsxs('div', {
          className: 'bg-white/5 border border-white/10 rounded-2xl overflow-hidden',
          children: [
            e.jsx('div', {
              className: 'overflow-x-auto',
              children: e.jsxs('table', {
                className: 'w-full text-left border-collapse text-xs min-w-[950px]',
                children: [
                  e.jsx('thead', {
                    children: e.jsxs('tr', {
                      className: 'border-b border-white/10 text-subtext uppercase tracking-wider',
                      children: [
                        e.jsx('th', { className: 'py-3 px-3 font-bold', children: 'Invoice #' }),
                        e.jsx('th', { className: 'py-3 px-3 font-bold', children: 'Date' }),
                        e.jsx('th', { className: 'py-3 px-3 font-bold', children: 'Customer' }),
                        e.jsx('th', { className: 'py-3 px-3 font-bold', children: 'Plan' }),
                        e.jsx('th', {
                          className: 'py-3 px-3 font-bold text-right',
                          children: 'Base',
                        }),
                        e.jsx('th', {
                          className: 'py-3 px-3 font-bold text-right',
                          children: 'GST',
                        }),
                        e.jsx('th', {
                          className: 'py-3 px-3 font-bold text-right',
                          children: 'Total',
                        }),
                        e.jsx('th', { className: 'py-3 px-3 font-bold', children: 'Gateway' }),
                        e.jsx('th', { className: 'py-3 px-3 font-bold', children: 'Status' }),
                      ],
                    }),
                  }),
                  e.jsx('tbody', {
                    children: g
                      ? e.jsx('tr', {
                          children: e.jsx('td', { colSpan: 9, children: e.jsx(U, {}) }),
                        })
                      : a.length === 0
                        ? e.jsx('tr', {
                            children: e.jsx('td', {
                              colSpan: 9,
                              className: 'py-12 text-center text-subtext',
                              children: 'No invoices found.',
                            }),
                          })
                        : a.map(t => {
                            var R, I, G, _, M, Y;
                            const i = t.gstAmount || (t.cgst || 0) + (t.sgst || 0) + (t.igst || 0),
                              r =
                                ((I = (R = t.subscriptionId) == null ? void 0 : R.planId) == null
                                  ? void 0
                                  : I.planName) || '—',
                              j = t.paymentStatus || 'captured',
                              N = J[j] || J.captured,
                              C = L[t.paymentGateway] || {
                                bg: 'bg-primary/10',
                                text: 'text-primary',
                                border: 'border-primary/20',
                              };
                            return e.jsxs(
                              'tr',
                              {
                                className:
                                  'border-b border-white/5 hover:bg-white/[0.02] transition-colors',
                                children: [
                                  e.jsxs('td', {
                                    className: 'py-3 px-3',
                                    children: [
                                      e.jsx('span', {
                                        className: 'font-mono font-bold text-primary text-[10px]',
                                        children: t.invoiceNumber,
                                      }),
                                      e.jsx('div', {
                                        className:
                                          'text-[9px] text-subtext font-mono truncate max-w-[90px] mt-0.5',
                                        title: t.paymentId,
                                        children: t.paymentId,
                                      }),
                                    ],
                                  }),
                                  e.jsx('td', {
                                    className: 'py-3 px-3 text-subtext whitespace-nowrap',
                                    children: new Date(
                                      t.invoiceDate || t.createdAt
                                    ).toLocaleDateString('en-IN', {
                                      day: '2-digit',
                                      month: 'short',
                                      year: 'numeric',
                                    }),
                                  }),
                                  e.jsxs('td', {
                                    className: 'py-3 px-3',
                                    children: [
                                      e.jsx('div', {
                                        className: 'font-semibold text-maintext',
                                        children:
                                          ((G = t.billingDetails) == null ? void 0 : G.name) ||
                                          ((_ = t.userId) == null ? void 0 : _.name) ||
                                          'N/A',
                                      }),
                                      e.jsx('div', {
                                        className: 'text-[10px] text-subtext',
                                        children:
                                          ((M = t.userId) == null ? void 0 : M.email) || '—',
                                      }),
                                      ((Y = t.billingDetails) == null ? void 0 : Y.companyName) &&
                                        e.jsx('div', {
                                          className: 'text-[9px] text-subtext/60',
                                          children: t.billingDetails.companyName,
                                        }),
                                    ],
                                  }),
                                  e.jsx('td', {
                                    className: 'py-3 px-3',
                                    children: e.jsx('span', {
                                      className:
                                        'px-2 py-0.5 rounded-full text-[9px] font-black bg-primary/10 text-primary border border-primary/10',
                                      children: r,
                                    }),
                                  }),
                                  e.jsx('td', {
                                    className: 'py-3 px-3 text-right font-medium text-maintext',
                                    children: h(t.baseAmount),
                                  }),
                                  e.jsxs('td', {
                                    className: 'py-3 px-3 text-right text-subtext',
                                    children: [
                                      h(i),
                                      e.jsx('div', {
                                        className: 'text-[9px] opacity-60',
                                        children: (t.igst || 0) > 0 ? 'IGST' : 'C+S GST',
                                      }),
                                    ],
                                  }),
                                  e.jsx('td', {
                                    className: 'py-3 px-3 text-right font-black text-maintext',
                                    children: h(t.totalAmount),
                                  }),
                                  e.jsx('td', {
                                    className: 'py-3 px-3',
                                    children: e.jsx('span', {
                                      className: `px-2 py-0.5 rounded-lg text-[9px] font-black uppercase ${C.bg} ${C.text} border ${C.border}`,
                                      children: t.paymentGateway,
                                    }),
                                  }),
                                  e.jsx('td', {
                                    className: 'py-3 px-3',
                                    children: e.jsxs('span', {
                                      className: `flex items-center gap-1 text-[10px] font-semibold ${N.text}`,
                                      children: [
                                        e.jsx('span', {
                                          className: `w-1.5 h-1.5 rounded-full ${N.dot}`,
                                        }),
                                        j,
                                      ],
                                    }),
                                  }),
                                ],
                              },
                              t._id
                            );
                          }),
                  }),
                ],
              }),
            }),
            n.pages > 1 &&
              e.jsxs('div', {
                className:
                  'flex items-center justify-between px-4 py-3 border-t border-white/10 text-xs',
                children: [
                  e.jsxs('span', {
                    className: 'text-subtext',
                    children: ['Page ', n.page, ' of ', n.pages, ' · ', A(n.total), ' records'],
                  }),
                  e.jsxs('div', {
                    className: 'flex items-center gap-2',
                    children: [
                      e.jsx('button', {
                        disabled: n.page <= 1,
                        onClick: () => p('page', n.page - 1),
                        className:
                          'p-1.5 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-40 transition-all',
                        children: e.jsx(ce, { className: 'w-4 h-4' }),
                      }),
                      e.jsx('button', {
                        disabled: n.page >= n.pages,
                        onClick: () => p('page', n.page + 1),
                        className:
                          'p-1.5 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-40 transition-all',
                        children: e.jsx(de, { className: 'w-4 h-4' }),
                      }),
                    ],
                  }),
                ],
              }),
          ],
        }),
      ],
    });
  },
  ye = () => {
    var $;
    const a = new Date(),
      [c, m] = f.useState(a.getMonth() + 1),
      [u, n] = f.useState(a.getFullYear()),
      [l, g] = f.useState(null),
      [y, x] = f.useState(!1),
      [w, d] = f.useState(!1),
      v = f.useCallback(async () => {
        x(!0);
        try {
          const s = await D.getMonthlyReport(c, u);
          g(s.report);
        } catch (s) {
          console.error('Monthly report error:', s);
        } finally {
          x(!1);
        }
      }, [c, u]);
    f.useEffect(() => {
      v();
    }, [v]);
    const o = async () => {
        d(!0);
        try {
          const s = await D.exportFinanceCSV({ month: c, year: u });
          ee(s, `AISA_Report_${u}_${String(c).padStart(2, '0')}.csv`);
        } catch (s) {
          console.error('Export failed:', s);
        } finally {
          d(!1);
        }
      },
      b = () => {
        if (!(!l || !l.invoices))
          try {
            const s = window.XLSX || require('xlsx'),
              t = [
                'Invoice #',
                'Date',
                'Customer',
                'Email',
                'Company',
                'GSTIN',
                'Plan',
                'Gateway',
                'Payment ID',
                'Base (₹)',
                'CGST (₹)',
                'SGST (₹)',
                'IGST (₹)',
                'GST Total (₹)',
                'Total (₹)',
                'Status',
              ],
              i = l.invoices.map(r => {
                var N, C, R, I, G, _, M;
                const j = r.gstAmount || (r.cgst || 0) + (r.sgst || 0) + (r.igst || 0);
                return [
                  r.invoiceNumber,
                  new Date(r.invoiceDate || r.createdAt).toLocaleDateString('en-IN'),
                  ((N = r.billingDetails) == null ? void 0 : N.name) ||
                    ((C = r.userId) == null ? void 0 : C.name) ||
                    'N/A',
                  ((R = r.userId) == null ? void 0 : R.email) || 'N/A',
                  ((I = r.billingDetails) == null ? void 0 : I.companyName) || '',
                  ((G = r.billingDetails) == null ? void 0 : G.gstin) || '',
                  ((M = (_ = r.subscriptionId) == null ? void 0 : _.planId) == null
                    ? void 0
                    : M.planName) || 'N/A',
                  r.paymentGateway,
                  r.paymentId,
                  r.baseAmount || 0,
                  r.cgst || 0,
                  r.sgst || 0,
                  r.igst || 0,
                  j,
                  r.totalAmount || 0,
                  r.paymentStatus || 'captured',
                ];
              });
            te(
              () => import('./vendor-file-parsers-DQ4sFpHz.js').then(r => r.x),
              __vite__mapDeps([0, 1, 2])
            ).then(r => {
              const j = r.utils.aoa_to_sheet([t, ...i]),
                N = r.utils.book_new();
              (r.utils.book_append_sheet(N, j, l.period),
                r.writeFile(N, `AISA_Report_${u}_${String(c).padStart(2, '0')}.xlsx`));
            });
          } catch (s) {
            (console.error('XLSX export failed:', s), o());
          }
      },
      p = a.getFullYear(),
      k = Array.from({ length: 5 }, (s, t) => p - t),
      S = (l == null ? void 0 : l.summary) || {};
    return e.jsxs('div', {
      className: 'space-y-4',
      children: [
        e.jsxs('div', {
          className: 'flex items-center gap-3 flex-wrap',
          children: [
            e.jsxs('div', {
              className: 'flex items-center gap-2',
              children: [
                e.jsx('select', {
                  value: c,
                  onChange: s => m(parseInt(s.target.value)),
                  className:
                    'px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-maintext font-bold focus:outline-none focus:border-primary transition-all',
                  children: O.map((s, t) => e.jsx('option', { value: t + 1, children: s }, t)),
                }),
                e.jsx('select', {
                  value: u,
                  onChange: s => n(parseInt(s.target.value)),
                  className:
                    'px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-maintext font-bold focus:outline-none focus:border-primary transition-all',
                  children: k.map(s => e.jsx('option', { value: s, children: s }, s)),
                }),
                e.jsxs('button', {
                  onClick: v,
                  disabled: y,
                  className:
                    'flex items-center gap-1.5 px-3 py-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 rounded-xl text-sm font-bold transition-all disabled:opacity-50',
                  children: [
                    e.jsx(P, { className: `w-3.5 h-3.5 ${y ? 'animate-spin' : ''}` }),
                    'Load',
                  ],
                }),
              ],
            }),
            l &&
              e.jsxs('div', {
                className: 'flex items-center gap-2 ml-auto',
                children: [
                  e.jsxs('button', {
                    onClick: o,
                    disabled: w,
                    className:
                      'flex items-center gap-1.5 px-3 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-bold transition-all disabled:opacity-50',
                    children: [
                      w
                        ? e.jsx(P, { className: 'w-3 h-3 animate-spin' })
                        : e.jsx(Z, { className: 'w-3 h-3' }),
                      'CSV',
                    ],
                  }),
                  e.jsxs('button', {
                    onClick: b,
                    className:
                      'flex items-center gap-1.5 px-3 py-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 rounded-xl text-xs font-bold transition-all',
                    children: [e.jsx(K, { className: 'w-3 h-3' }), 'Excel'],
                  }),
                ],
              }),
          ],
        }),
        y && e.jsx(U, {}),
        !y &&
          l &&
          e.jsxs('div', {
            className: 'space-y-4',
            id: 'finance-monthly-report',
            children: [
              e.jsx('div', {
                className:
                  'bg-gradient-to-r from-primary/10 via-violet-500/10 to-primary/5 border border-primary/20 rounded-2xl p-5',
                children: e.jsxs('div', {
                  className: 'flex items-start justify-between flex-wrap gap-3',
                  children: [
                    e.jsxs('div', {
                      children: [
                        e.jsxs('h2', {
                          className: 'text-xl font-black text-maintext',
                          children: [l.period, ' — Monthly Report'],
                        }),
                        e.jsxs('p', {
                          className: 'text-xs text-subtext mt-1',
                          children: [
                            'Generated at ',
                            new Date(l.generatedAt).toLocaleString('en-IN'),
                            ' · For Chartered Accountant',
                          ],
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className: 'text-right',
                      children: [
                        e.jsx('p', {
                          className: 'text-2xl font-black text-primary',
                          children: h(S.totalRevenue),
                        }),
                        e.jsxs('p', {
                          className: 'text-xs text-subtext',
                          children: ['Total Revenue · ', S.count, ' transactions'],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              e.jsx('div', {
                className: 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3',
                children: [
                  { label: 'Total Sales', value: h(S.totalRevenue), color: 'primary' },
                  { label: 'Taxable Base', value: h(S.totalBase), color: 'emerald-400' },
                  { label: 'GST Collected', value: h(S.totalGst), color: 'amber-400' },
                  { label: 'CGST (9%)', value: h(S.totalCgst), color: 'blue-400' },
                  { label: 'SGST (9%)', value: h(S.totalSgst), color: 'violet-400' },
                  { label: 'IGST (18%)', value: h(S.totalIgst), color: 'pink-400' },
                ].map((s, t) =>
                  e.jsxs(
                    'div',
                    {
                      className: 'bg-white/5 border border-white/10 rounded-xl p-3 text-center',
                      children: [
                        e.jsx('p', {
                          className: 'text-[10px] text-subtext uppercase tracking-wide',
                          children: s.label,
                        }),
                        e.jsx('p', {
                          className: `text-sm font-black mt-1 text-${s.color}`,
                          children: s.value,
                        }),
                      ],
                    },
                    t
                  )
                ),
              }),
              e.jsxs('div', {
                className: 'grid grid-cols-1 md:grid-cols-2 gap-4',
                children: [
                  e.jsxs('div', {
                    className: 'bg-white/5 border border-white/10 rounded-2xl overflow-hidden',
                    children: [
                      e.jsx('div', {
                        className: 'px-4 py-3 border-b border-white/10',
                        children: e.jsx('h3', {
                          className: 'text-sm font-bold text-maintext',
                          children: 'Payment Gateway Breakdown',
                        }),
                      }),
                      e.jsxs('table', {
                        className: 'w-full text-xs',
                        children: [
                          e.jsx('thead', {
                            children: e.jsxs('tr', {
                              className: 'border-b border-white/5',
                              children: [
                                e.jsx('th', {
                                  className: 'py-2 px-4 text-left text-subtext font-semibold',
                                  children: 'Gateway',
                                }),
                                e.jsx('th', {
                                  className: 'py-2 px-4 text-right text-subtext font-semibold',
                                  children: 'Txns',
                                }),
                                e.jsx('th', {
                                  className: 'py-2 px-4 text-right text-subtext font-semibold',
                                  children: 'Revenue',
                                }),
                                e.jsx('th', {
                                  className: 'py-2 px-4 text-right text-subtext font-semibold',
                                  children: 'GST',
                                }),
                              ],
                            }),
                          }),
                          e.jsxs('tbody', {
                            children: [
                              (l.gatewayBreakdown || []).map((s, t) => {
                                const i = L[s._id] || { text: 'text-primary' };
                                return e.jsxs(
                                  'tr',
                                  {
                                    className: 'border-b border-white/5',
                                    children: [
                                      e.jsx('td', {
                                        className: `py-2.5 px-4 font-bold uppercase text-[10px] ${i.text}`,
                                        children: s._id,
                                      }),
                                      e.jsx('td', {
                                        className: 'py-2.5 px-4 text-right text-subtext',
                                        children: s.count,
                                      }),
                                      e.jsx('td', {
                                        className:
                                          'py-2.5 px-4 text-right font-semibold text-maintext',
                                        children: h(s.revenue),
                                      }),
                                      e.jsx('td', {
                                        className: 'py-2.5 px-4 text-right text-amber-400',
                                        children: h(s.gst),
                                      }),
                                    ],
                                  },
                                  t
                                );
                              }),
                              (!l.gatewayBreakdown || l.gatewayBreakdown.length === 0) &&
                                e.jsx('tr', {
                                  children: e.jsx('td', {
                                    colSpan: 4,
                                    className: 'py-6 text-center text-subtext',
                                    children: 'No data',
                                  }),
                                }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'bg-white/5 border border-white/10 rounded-2xl overflow-hidden',
                    children: [
                      e.jsx('div', {
                        className: 'px-4 py-3 border-b border-white/10',
                        children: e.jsx('h3', {
                          className: 'text-sm font-bold text-maintext',
                          children: 'Subscription Plan Breakdown',
                        }),
                      }),
                      e.jsxs('table', {
                        className: 'w-full text-xs',
                        children: [
                          e.jsx('thead', {
                            children: e.jsxs('tr', {
                              className: 'border-b border-white/5',
                              children: [
                                e.jsx('th', {
                                  className: 'py-2 px-4 text-left text-subtext font-semibold',
                                  children: 'Plan',
                                }),
                                e.jsx('th', {
                                  className: 'py-2 px-4 text-right text-subtext font-semibold',
                                  children: 'Subs',
                                }),
                                e.jsx('th', {
                                  className: 'py-2 px-4 text-right text-subtext font-semibold',
                                  children: 'Revenue',
                                }),
                                e.jsx('th', {
                                  className: 'py-2 px-4 text-right text-subtext font-semibold',
                                  children: 'GST',
                                }),
                              ],
                            }),
                          }),
                          e.jsxs('tbody', {
                            children: [
                              (l.planBreakdown || []).map((s, t) =>
                                e.jsxs(
                                  'tr',
                                  {
                                    className: 'border-b border-white/5',
                                    children: [
                                      e.jsx('td', {
                                        className:
                                          'py-2.5 px-4 font-bold text-maintext text-[11px]',
                                        children: s._id || 'Unknown',
                                      }),
                                      e.jsx('td', {
                                        className: 'py-2.5 px-4 text-right text-subtext',
                                        children: s.count,
                                      }),
                                      e.jsx('td', {
                                        className:
                                          'py-2.5 px-4 text-right font-semibold text-primary',
                                        children: h(s.revenue),
                                      }),
                                      e.jsx('td', {
                                        className: 'py-2.5 px-4 text-right text-amber-400',
                                        children: h(s.gst),
                                      }),
                                    ],
                                  },
                                  t
                                )
                              ),
                              (!l.planBreakdown || l.planBreakdown.length === 0) &&
                                e.jsx('tr', {
                                  children: e.jsx('td', {
                                    colSpan: 4,
                                    className: 'py-6 text-center text-subtext',
                                    children: 'No data',
                                  }),
                                }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs('div', {
                className: 'bg-white/5 border border-white/10 rounded-2xl overflow-hidden',
                children: [
                  e.jsxs('div', {
                    className:
                      'px-4 py-3 border-b border-white/10 flex items-center justify-between',
                    children: [
                      e.jsxs('h3', {
                        className: 'text-sm font-bold text-maintext',
                        children: ['All Invoices — ', l.period],
                      }),
                      e.jsxs('span', {
                        className: 'text-xs text-subtext',
                        children: [
                          (($ = l.invoices) == null ? void 0 : $.length) || 0,
                          ' invoices',
                        ],
                      }),
                    ],
                  }),
                  e.jsx('div', {
                    className: 'overflow-x-auto',
                    children: e.jsxs('table', {
                      className: 'w-full text-left text-xs',
                      children: [
                        e.jsx('thead', {
                          children: e.jsxs('tr', {
                            className:
                              'border-b border-white/5 text-subtext uppercase tracking-wider',
                            children: [
                              e.jsx('th', {
                                className: 'py-2.5 px-4 font-semibold',
                                children: 'Invoice #',
                              }),
                              e.jsx('th', {
                                className: 'py-2.5 px-4 font-semibold',
                                children: 'Date',
                              }),
                              e.jsx('th', {
                                className: 'py-2.5 px-4 font-semibold',
                                children: 'Customer',
                              }),
                              e.jsx('th', {
                                className: 'py-2.5 px-4 font-semibold',
                                children: 'Plan',
                              }),
                              e.jsx('th', {
                                className: 'py-2.5 px-4 text-right font-semibold',
                                children: 'Base',
                              }),
                              e.jsx('th', {
                                className: 'py-2.5 px-4 text-right font-semibold',
                                children: 'GST',
                              }),
                              e.jsx('th', {
                                className: 'py-2.5 px-4 text-right font-semibold',
                                children: 'Total',
                              }),
                              e.jsx('th', {
                                className: 'py-2.5 px-4 font-semibold',
                                children: 'Gateway',
                              }),
                            ],
                          }),
                        }),
                        e.jsxs('tbody', {
                          children: [
                            (l.invoices || []).map(s => {
                              var r, j, N, C, R;
                              const t =
                                  s.gstAmount || (s.cgst || 0) + (s.sgst || 0) + (s.igst || 0),
                                i = L[s.paymentGateway] || { text: 'text-primary' };
                              return e.jsxs(
                                'tr',
                                {
                                  className:
                                    'border-b border-white/5 hover:bg-white/[0.02] transition-colors',
                                  children: [
                                    e.jsx('td', {
                                      className:
                                        'py-2.5 px-4 font-mono font-bold text-primary text-[10px]',
                                      children: s.invoiceNumber,
                                    }),
                                    e.jsx('td', {
                                      className: 'py-2.5 px-4 text-subtext whitespace-nowrap',
                                      children: new Date(
                                        s.invoiceDate || s.createdAt
                                      ).toLocaleDateString('en-IN'),
                                    }),
                                    e.jsxs('td', {
                                      className: 'py-2.5 px-4',
                                      children: [
                                        e.jsx('div', {
                                          className: 'font-semibold text-maintext',
                                          children:
                                            ((r = s.billingDetails) == null ? void 0 : r.name) ||
                                            ((j = s.userId) == null ? void 0 : j.name) ||
                                            'N/A',
                                        }),
                                        e.jsx('div', {
                                          className: 'text-[9px] text-subtext',
                                          children: (N = s.userId) == null ? void 0 : N.email,
                                        }),
                                      ],
                                    }),
                                    e.jsx('td', {
                                      className: 'py-2.5 px-4 text-subtext',
                                      children:
                                        ((R = (C = s.subscriptionId) == null ? void 0 : C.planId) ==
                                        null
                                          ? void 0
                                          : R.planName) || '—',
                                    }),
                                    e.jsx('td', {
                                      className: 'py-2.5 px-4 text-right',
                                      children: h(s.baseAmount),
                                    }),
                                    e.jsx('td', {
                                      className: 'py-2.5 px-4 text-right text-amber-400',
                                      children: h(t),
                                    }),
                                    e.jsx('td', {
                                      className: 'py-2.5 px-4 text-right font-bold text-maintext',
                                      children: h(s.totalAmount),
                                    }),
                                    e.jsx('td', {
                                      className: `py-2.5 px-4 font-bold uppercase text-[9px] ${i.text}`,
                                      children: s.paymentGateway,
                                    }),
                                  ],
                                },
                                s._id
                              );
                            }),
                            (!l.invoices || l.invoices.length === 0) &&
                              e.jsx('tr', {
                                children: e.jsx('td', {
                                  colSpan: 8,
                                  className: 'py-8 text-center text-subtext',
                                  children: 'No invoices for this period',
                                }),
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
      ],
    });
  },
  Se = () => {
    const [a, c] = f.useState('dashboard'),
      m = [
        { id: 'dashboard', label: 'Finance Dashboard', icon: B },
        { id: 'invoices', label: 'Invoice Ledger', icon: H },
        { id: 'reports', label: 'Monthly Reports', icon: K },
      ],
      u = () => {
        switch (a) {
          case 'dashboard':
            return e.jsx(q, {});
          case 'invoices':
            return e.jsx(ge, {});
          case 'reports':
            return e.jsx(ye, {});
          default:
            return e.jsx(q, {});
        }
      };
    return e.jsxs('div', {
      className: 'space-y-4',
      children: [
        e.jsx('div', {
          className: 'flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide',
          children: m.map(n =>
            e.jsx(
              pe,
              { id: n.id, label: n.label, icon: n.icon, active: a === n.id, onClick: c },
              n.id
            )
          ),
        }),
        e.jsx(Q, {
          mode: 'wait',
          children: e.jsx(
            E.div,
            {
              initial: { opacity: 0, y: 8 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -8 },
              transition: { duration: 0.15 },
              children: u(),
            },
            a
          ),
        }),
      ],
    });
  };
export { Se as default };
