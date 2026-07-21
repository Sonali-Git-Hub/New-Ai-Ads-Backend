const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/OverviewTab-CN1-TsCH.js',
      'assets/vendor-core-CQEPDqS3.js',
      'assets/vendor-core-DvB2Xm2x.css',
      'assets/index-BI8F-Wud.js',
      'assets/vendor-file-parsers-DQ4sFpHz.js',
      'assets/vendor-icons-BFUnkxgD.js',
      'assets/vendor-animation-BxjMrqk0.js',
      'assets/index-Uz9vGLen.css',
      'assets/UsersTab-Br4NMLmk.js',
      'assets/PlansTab-BeD-OH72.js',
      'assets/ToolLimitTab-Ddh3kPCM.js',
      'assets/SettingsTab-BvO89Nbr.js',
      'assets/LegalPagesTab-DyMkOtXf.js',
      'assets/KnowledgeBaseTab-Dn6apDep.js',
      'assets/ChatSessionsTab-Bnmp6pAS.js',
      'assets/AnalyticsTab-D68wU4pi.js',
      'assets/AdminHelpDesk-s-PdTHV1.js',
      'assets/FinanceTab-t0MgwdYZ.js',
    ])
) => i.map(i => d[i]);
import { _ as a } from './vendor-file-parsers-DQ4sFpHz.js';
import { a as e, r as c, a6 as p, a3 as i } from './vendor-core-CQEPDqS3.js';
import { u, g, l as _ } from './index-BI8F-Wud.js';
import { m as x, A as v } from './vendor-animation-BxjMrqk0.js';
import {
  h as j,
  be as w,
  y as f,
  c3 as y,
  aq as k,
  T as N,
  S as T,
  F as E,
  H as A,
  b8 as L,
  z as D,
  ay as P,
} from './vendor-icons-BFUnkxgD.js';
const O = 'admin@uwo24.com',
  S = () =>
    e.jsx('div', {
      className: 'flex items-center justify-center py-16',
      children: e.jsx('div', {
        className: 'w-8 h-8 border-3 border-primary/30 border-t-primary rounded-full animate-spin',
      }),
    }),
  z = ({ active: s, icon: r, label: n, onClick: o }) =>
    e.jsxs('button', {
      onClick: o,
      title: n,
      className: `flex items-center gap-2 px-3 py-2.5 sm:px-5 sm:py-3 rounded-xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${s ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-subtext hover:bg-white/20 dark:hover:bg-white/10 hover:text-maintext'}`,
      children: [
        e.jsx(r, { className: 'w-4 h-4 shrink-0' }),
        e.jsx('span', {
          className: 'text-[11px] sm:text-xs md:text-sm font-semibold',
          children: n,
        }),
      ],
    }),
  X = ({ icon: s, label: r, value: n, color: o = 'primary', trend: t }) =>
    e.jsxs(x.div, {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      className:
        'bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-2xl p-5 relative overflow-hidden group hover:border-primary/30 transition-all',
      children: [
        e.jsx('div', {
          className:
            'absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity',
        }),
        e.jsxs('div', {
          className: 'relative z-10',
          children: [
            e.jsxs('div', {
              className: 'flex items-center justify-between mb-3',
              children: [
                e.jsx('div', {
                  className: `w-10 h-10 rounded-xl bg-${o}/10 flex items-center justify-center`,
                  children: e.jsx(s, { className: `w-5 h-5 text-${o}` }),
                }),
                t &&
                  e.jsx('span', {
                    className:
                      'text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-lg',
                    children: t,
                  }),
              ],
            }),
            e.jsx('p', { className: 'text-2xl font-black text-maintext', children: n }),
            e.jsx('p', {
              className: 'text-xs font-semibold text-subtext uppercase tracking-wider mt-1',
              children: r,
            }),
          ],
        }),
      ],
    }),
  Y = ({ title: s, children: r, action: n }) =>
    e.jsxs('div', {
      className:
        'bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-2xl overflow-hidden',
      children: [
        e.jsxs('div', {
          className:
            'flex items-center justify-between p-5 border-b border-white/20 dark:border-white/10',
          children: [e.jsx('h3', { className: 'font-bold text-maintext text-lg', children: s }), n],
        }),
        e.jsx('div', { className: 'p-5', children: r }),
      ],
    }),
  m = i.lazy(() =>
    a(() => import('./OverviewTab-CN1-TsCH.js'), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]))
  ),
  I = i.lazy(() =>
    a(() => import('./UsersTab-Br4NMLmk.js'), __vite__mapDeps([8, 1, 2, 3, 4, 5, 6, 7]))
  ),
  C = i.lazy(() =>
    a(() => import('./PlansTab-BeD-OH72.js'), __vite__mapDeps([9, 1, 2, 3, 4, 5, 6, 7]))
  ),
  R = i.lazy(() =>
    a(() => import('./ToolLimitTab-Ddh3kPCM.js'), __vite__mapDeps([10, 1, 2, 3, 4, 5, 6, 7]))
  ),
  V = i.lazy(() =>
    a(() => import('./SettingsTab-BvO89Nbr.js'), __vite__mapDeps([11, 1, 2, 3, 4, 5, 6, 7]))
  ),
  M = i.lazy(() =>
    a(() => import('./LegalPagesTab-DyMkOtXf.js'), __vite__mapDeps([12, 1, 2, 3, 4, 5, 6, 7]))
  ),
  F = i.lazy(() =>
    a(() => import('./KnowledgeBaseTab-Dn6apDep.js'), __vite__mapDeps([13, 4, 1, 2, 3, 5, 6, 7]))
  ),
  U = i.lazy(() =>
    a(() => import('./ChatSessionsTab-Bnmp6pAS.js'), __vite__mapDeps([14, 1, 2, 3, 4, 5, 6, 7]))
  ),
  $ = i.lazy(() =>
    a(() => import('./AnalyticsTab-D68wU4pi.js'), __vite__mapDeps([15, 1, 2, 3, 4, 5, 6, 7]))
  ),
  B = i.lazy(() =>
    a(() => import('./AdminHelpDesk-s-PdTHV1.js'), __vite__mapDeps([16, 1, 2, 3, 4, 5, 6, 7]))
  ),
  H = i.lazy(() =>
    a(() => import('./FinanceTab-t0MgwdYZ.js'), __vite__mapDeps([17, 4, 1, 2, 3, 5, 6, 7]))
  ),
  q = () => {
    const { t: s } = u(),
      [r, n] = c.useState('overview'),
      o = p(),
      t = g(),
      d =
        (t == null ? void 0 : t.token) &&
        ((t == null ? void 0 : t.email) === O || (t == null ? void 0 : t.role) === 'admin');
    if (
      (c.useEffect(() => {
        d || o('/dashboard/chat', { replace: !0 });
      }, [d, o]),
      !d)
    )
      return null;
    const h = [
        { id: 'overview', label: s('overview'), icon: j },
        { id: 'users', label: s('users'), icon: w },
        { id: 'chat-sessions', label: 'Chat Sessions', icon: f },
        { id: 'analytics', label: 'Analytics', icon: y },
        { id: 'plans', label: s('plans'), icon: k },
        { id: 'finance', label: 'Finance', icon: N },
        { id: 'tool-limit', label: s('toolLimit') || 'Tool Limit', icon: T },
        { id: 'legal', label: s('legalPages'), icon: E },
        { id: 'helpdesk', label: s('helpDesk'), icon: A },
        { id: 'knowledge', label: s('knowledge'), icon: L },
        { id: 'settings', label: s('settings'), icon: D },
      ],
      b = () => {
        switch (r) {
          case 'overview':
            return e.jsx(m, {});
          case 'users':
            return e.jsx(I, {});
          case 'chat-sessions':
            return e.jsx(U, {});
          case 'analytics':
            return e.jsx($, {});
          case 'plans':
            return e.jsx(C, {});
          case 'finance':
            return e.jsx(H, {});
          case 'tool-limit':
            return e.jsx(R, {});
          case 'legal':
            return e.jsx(M, {});
          case 'helpdesk':
            return e.jsx(B, { isOpen: !0, isEmbedded: !0 });
          case 'knowledge':
            return e.jsx(F, {});
          case 'settings':
            return e.jsx(V, {});
          default:
            return e.jsx(m, {});
        }
      };
    return e.jsx('div', {
      className: 'w-full min-h-full',
      children: e.jsxs('div', {
        className: 'max-w-7xl mx-auto p-3 sm:p-5 lg:p-8 space-y-4 sm:space-y-6',
        children: [
          e.jsxs('div', {
            className: 'flex items-center justify-between flex-wrap gap-3',
            children: [
              e.jsxs('div', {
                className: 'flex items-center gap-4',
                children: [
                  e.jsx('div', {
                    className:
                      'w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/5 backdrop-blur-xl flex items-center justify-center shadow-lg border border-white/10 overflow-hidden shrink-0',
                    children: e.jsx('img', {
                      src: _,
                      alt: 'AISA',
                      className: 'w-7 h-7 sm:w-9 sm:h-9 object-contain',
                    }),
                  }),
                  e.jsxs('div', {
                    children: [
                      e.jsx('h1', {
                        className: 'text-xl sm:text-2xl font-black text-maintext tracking-tight',
                        children: s('adminDashboard'),
                      }),
                      e.jsx('p', {
                        className:
                          'text-[10px] sm:text-xs text-subtext font-semibold uppercase tracking-wider hidden sm:block',
                        children: s('platformManagementConsole'),
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs('button', {
                onClick: () => o('/dashboard/chat'),
                className:
                  'flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-subtext hover:text-maintext hover:bg-white/20 dark:hover:bg-white/10 transition-all border border-white/20 dark:border-white/10 shrink-0',
                children: [
                  e.jsx(P, { className: 'w-4 h-4' }),
                  ' ',
                  e.jsx('span', {
                    className: 'hidden xs:inline sm:inline',
                    children: s('backToChat'),
                  }),
                ],
              }),
            ],
          }),
          e.jsx('div', {
            className:
              'flex items-center gap-1 sm:gap-2 overflow-x-auto pb-2 admin-horizontal-scrollbar scrollbar-hide',
            children: h.map(l =>
              e.jsx(
                z,
                { active: r === l.id, icon: l.icon, label: l.label, onClick: () => n(l.id) },
                l.id
              )
            ),
          }),
          e.jsx(c.Suspense, {
            fallback: e.jsx(S, {}),
            children: e.jsx(v, {
              mode: 'wait',
              children: e.jsx(
                x.div,
                {
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: -10 },
                  transition: { duration: 0.2 },
                  children: b(),
                },
                r
              ),
            }),
          }),
        ],
      }),
    });
  },
  Z = Object.freeze(
    Object.defineProperty({ __proto__: null, default: q }, Symbol.toStringTag, { value: 'Module' })
  );
export { Z as A, S as L, X as S, Y as a };
