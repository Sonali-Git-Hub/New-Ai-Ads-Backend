import { r, a as t } from './vendor-core-CQEPDqS3.js';
import { u as g, e as f } from './index-BI8F-Wud.js';
import { S as l, a as h } from './AdminDashboard-CsJ68KyX.js';
import { at as m, c8 as d, be as v, b, H as j } from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
import './vendor-animation-BxjMrqk0.js';
const k = () => {
  const { t: s } = g(),
    [e, x] = r.useState(null),
    [p, u] = r.useState(!0),
    [c, o] = r.useState(!1),
    n = async (a = !1) => {
      a && o(!0);
      try {
        const i = await f.getAdminOverviewStats();
        x(i.stats || i);
      } catch (i) {
        console.error('Failed to fetch stats:', i);
      } finally {
        (u(!1), o(!1));
      }
    };
  return (
    r.useEffect(() => {
      n();
      const a = setInterval(() => n(), 1e4);
      return () => clearInterval(a);
    }, []),
    p
      ? t.jsxs('div', {
          className: 'flex flex-col items-center justify-center py-20 gap-4',
          children: [
            t.jsx(m, { className: 'w-8 h-8 text-primary animate-spin' }),
            t.jsx('p', {
              className: 'text-subtext text-sm',
              children: s('loadingRealTimeOverview'),
            }),
          ],
        })
      : t.jsxs('div', {
          className: 'space-y-6',
          children: [
            t.jsxs('div', {
              className: 'flex items-center justify-between',
              children: [
                t.jsxs('h2', {
                  className:
                    'text-sm font-bold text-subtext uppercase tracking-widest flex items-center gap-2',
                  children: [
                    t.jsx(d, { className: 'w-4 h-4 text-primary' }),
                    ' ',
                    s('livePlatformActivity'),
                  ],
                }),
                t.jsx('button', {
                  onClick: () => n(!0),
                  disabled: c,
                  className:
                    'p-2 rounded-lg hover:bg-primary/10 text-primary transition-all disabled:opacity-50',
                  title: 'Manual Refresh',
                  children: t.jsx(m, { className: `w-4 h-4 ${c ? 'animate-spin' : ''}` }),
                }),
              ],
            }),
            t.jsxs('div', {
              className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4',
              children: [
                t.jsx(l, {
                  icon: v,
                  label: s('totalUsers'),
                  value: (e == null ? void 0 : e.totalUsers) ?? 0,
                }),
                t.jsx(l, {
                  icon: d,
                  label: s('activeSubscriptions'),
                  value: (e == null ? void 0 : e.activeSubscriptions) ?? 0,
                  color: 'emerald-500',
                }),
                t.jsx(l, {
                  icon: b,
                  label: s('totalRevenue'),
                  value: `₹${Number((e == null ? void 0 : e.totalRevenue) ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                  color: 'amber-500',
                }),
                t.jsx(l, {
                  icon: j,
                  label: s('support'),
                  value: (e == null ? void 0 : e.pendingTickets) ?? 0,
                  color: 'primary',
                  trend:
                    (e == null ? void 0 : e.pendingTickets) > 0 ? 'Action Required' : 'All Clear',
                }),
              ],
            }),
            (e == null ? void 0 : e.toolUsage) &&
              e.toolUsage.length > 0 &&
              t.jsx(h, {
                title: s('toolUsageAnalytics'),
                children: t.jsx('div', {
                  className: 'space-y-3',
                  children: e.toolUsage.map((a, i) =>
                    t.jsxs(
                      'div',
                      {
                        className:
                          'flex items-center justify-between p-3 bg-white/20 dark:bg-white/5 rounded-xl border border-white/10',
                        children: [
                          t.jsx('span', {
                            className: 'font-semibold text-maintext text-sm',
                            children: a._id || 'Unknown',
                          }),
                          t.jsx('div', {
                            className: 'flex items-center gap-4 text-xs text-subtext',
                            children: t.jsxs('span', {
                              className: 'font-bold text-primary',
                              children: [a.count, ' uses'],
                            }),
                          }),
                        ],
                      },
                      i
                    )
                  ),
                }),
              }),
          ],
        })
  );
};
export { k as default };
