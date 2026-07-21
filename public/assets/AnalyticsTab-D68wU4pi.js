import { r as n, a as e, a1 as f, a3 as xt } from './vendor-core-CQEPDqS3.js';
import { e as I } from './index-BI8F-Wud.js';
import { a as He } from './AdminDashboard-CsJ68KyX.js';
import {
  c8 as Se,
  ah as je,
  az as Ce,
  ax as ge,
  C as Ae,
  at as J,
  j as mt,
  T as at,
  c as Ge,
  X as ne,
  w as fe,
  q as rt,
  ad as lt,
  ce as qe,
  cm as Te,
  I as pt,
  b8 as ht,
  aM as Ve,
  k as Ke,
  cw as Je,
  cx as We,
  E as it,
  cy as Xe,
  G as Ne,
  aY as Ye,
  _ as Ie,
  A as Qe,
  a6 as bt,
  aR as ut,
  g as gt,
  aA as Re,
  a8 as ft,
  c3 as jt,
  y as Nt,
  aO as Ze,
  cz as yt,
  cb as wt,
} from './vendor-icons-BFUnkxgD.js';
import { A as oe, m as j } from './vendor-animation-BxjMrqk0.js';
import './vendor-file-parsers-DQ4sFpHz.js';
const et = ({ severity: r }) => {
    let d = 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    return (
      r === 'Critical'
        ? (d = 'bg-red-500/15 text-red-400 border-red-500/30')
        : r === 'High'
          ? (d = 'bg-orange-500/15 text-orange-400 border-orange-500/30')
          : r === 'Medium'
            ? (d = 'bg-amber-500/10 text-amber-400 border-amber-500/20')
            : r === 'Low'
              ? (d = 'bg-blue-500/10 text-blue-400 border-blue-500/20')
              : r === 'Info' && (d = 'bg-slate-500/10 text-slate-300 border-slate-500/20'),
      e.jsx('span', {
        className: `px-2 py-0.5 rounded-md text-[10px] font-bold uppercase border whitespace-nowrap ${d}`,
        children: r,
      })
    );
  },
  tt = ({ status: r }) => {
    let d = 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    return (
      r === 'New'
        ? (d = 'bg-red-500/10 text-red-400 border-red-500/20')
        : r === 'Open'
          ? (d = 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20')
          : r === 'Assigned'
            ? (d = 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20')
            : r === 'In Progress'
              ? (d = 'bg-orange-500/10 text-orange-400 border-orange-500/20')
              : r === 'Monitoring'
                ? (d = 'bg-blue-500/15 text-blue-400 border-blue-500/30')
                : r === 'Resolved'
                  ? (d = 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30')
                  : r === 'Closed'
                    ? (d = 'bg-slate-500/20 text-slate-400 border-slate-500/30')
                    : r === 'Ignored' && (d = 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'),
      e.jsx('span', {
        className: `px-2 py-0.5 rounded-md text-[10px] font-bold border whitespace-nowrap ${d}`,
        children: r,
      })
    );
  },
  st = ({ component: r }) => {
    let d = 'bg-slate-500/10 text-slate-300 border-slate-500/10';
    return (
      r === 'Database'
        ? (d = 'bg-amber-500/10 text-amber-300 border-amber-500/10')
        : r === 'Auth'
          ? (d = 'bg-indigo-500/10 text-indigo-300 border-indigo-500/10')
          : r === 'Payment'
            ? (d = 'bg-emerald-500/10 text-emerald-300 border-emerald-500/10')
            : r === 'Frontend' && (d = 'bg-blue-500/10 text-blue-300 border-blue-500/10'),
      e.jsx('span', {
        className: `px-1.5 py-0.5 rounded text-[9px] font-semibold border ${d}`,
        children: r,
      })
    );
  },
  vt = () => {
    var Ee, De, Oe, Le, Fe, $e, ze, Pe, Ue, _e, Be;
    const [r, d] = n.useState([]),
      [s, W] = n.useState(null),
      [u, _] = n.useState(null),
      [o, S] = n.useState(!0),
      [N, R] = n.useState(!0),
      [h, X] = n.useState(null),
      [B, Y] = n.useState(null),
      [m, H] = n.useState('active'),
      [G, Q] = n.useState(''),
      [O, q] = n.useState(''),
      [T, ye] = n.useState(''),
      [L, ce] = n.useState(''),
      [Z, Me] = n.useState(''),
      [M, we] = n.useState('7d'),
      [E, ee] = n.useState(1),
      [k, ve] = n.useState({ total: 0, page: 1, limit: 15, totalPages: 1 }),
      [de, D] = n.useState(null),
      [xe, te] = n.useState(!1),
      [l, F] = n.useState(null),
      [V, me] = n.useState([]),
      [$, se] = n.useState('overview'),
      [pe, ae] = n.useState(null),
      [y, re] = n.useState(null),
      [he, le] = n.useState(!1),
      [be, z] = n.useState(!1),
      [ue, P] = n.useState(!1),
      [U, ie] = n.useState(''),
      [p, C] = n.useState({
        rootCause: '',
        resolutionSummary: '',
        commitHash: '',
        pullRequest: '',
        releaseVersion: '1.0.1',
        notes: '',
      }),
      a = async () => {
        var t, i, x, w;
        (R(!0), X(null));
        try {
          const g = await I.getIncidentKPIs({ range: M });
          g.success ? (W(g.kpis), _(g.charts)) : X(g.message || 'Failed to fetch KPIs');
        } catch (g) {
          console.error('Failed to load KPIs:', g);
          const v =
            ((i = (t = g.response) == null ? void 0 : t.data) == null ? void 0 : i.message) ||
            ((w = (x = g.response) == null ? void 0 : x.data) == null ? void 0 : w.error) ||
            g.message ||
            'Connection failed';
          X(v);
        } finally {
          R(!1);
        }
      },
      c = async (t = 1) => {
        var i, x, w, g;
        (S(!0), Y(null));
        try {
          const v = await I.getIncidents({
            statusType: m,
            severity: O,
            status: T,
            module: L,
            environment: Z,
            search: G,
            range: M,
            page: t,
            limit: 10,
          });
          v.success
            ? (d(v.incidents), ve(v.pagination), ee(t))
            : Y(v.message || 'Failed to fetch incidents list');
        } catch (v) {
          console.error('Failed to fetch incidents:', v);
          const dt =
            ((x = (i = v.response) == null ? void 0 : i.data) == null ? void 0 : x.message) ||
            ((g = (w = v.response) == null ? void 0 : w.data) == null ? void 0 : g.error) ||
            v.message ||
            'Connection failed';
          Y(dt);
        } finally {
          S(!1);
        }
      },
      b = async t => {
        (te(!0), se('overview'), ae(null), re(null));
        try {
          const i = await I.getIncidentDetails(t);
          i.success && (F(i.incident), me(i.occurrences));
        } catch (i) {
          (console.error('Failed to fetch details:', i), f.error('Failed to load details'));
        } finally {
          te(!1);
        }
      },
      A = async () => {
        if (!U.trim()) {
          f.error('Please input developer name');
          return;
        }
        try {
          const t = await I.assignIncident(l._id, null, U.trim());
          t.success && (f.success(`Assigned to ${U}`), F(t.incident), c(E), z(!1), ie(''));
        } catch {
          f.error('Assignment failed');
        }
      },
      K = async () => {
        if (!p.rootCause.trim() || !p.resolutionSummary.trim()) {
          f.error('Root Cause and Resolution Summary are required');
          return;
        }
        try {
          const t = await I.resolveIncident(l._id, {
            rootCause: p.rootCause,
            resolutionSummary: p.resolutionSummary,
            commitHash: p.commitHash,
            pullRequest: p.pullRequest,
            releaseVersion: p.releaseVersion,
            notes: p.notes,
          });
          t.success &&
            (f.success('Incident resolved successfully!'),
            F(t.incident),
            c(E),
            a(),
            P(!1),
            D(null));
        } catch {
          f.error('Failed to resolve incident');
        }
      },
      nt = async t => {
        try {
          const i = prompt(`Enter notes for changing status to ${t}:`),
            x = await I.updateIncidentStatus(l._id, t, i || '');
          x.success && (f.success(`Status updated to ${t}`), F(x.incident), c(E), a());
        } catch {
          f.error('Status update failed');
        }
      },
      ot = async t => {
        (ae(t), le(!0));
        try {
          const i = await I.getSessionReplayDetails(t);
          i.success && re(i);
        } catch (i) {
          (console.error('Replay error:', i), f.error('Failed to load session history'));
        } finally {
          le(!1);
        }
      },
      ct = t => {
        (navigator.clipboard.writeText(t), f.success('Stack trace copied!'));
      };
    (n.useEffect(() => {
      a();
    }, [M]),
      n.useEffect(() => {
        c(1);
      }, [m, O, T, L, Z, G, M]));
    const ke = t =>
      t
        ? new Date(t).toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          })
        : '—';
    return e.jsxs('div', {
      className: 'space-y-6 text-maintext',
      children: [
        e.jsx('div', {
          className: 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3',
          children: [
            {
              label: 'Platform Health',
              value: N ? '…' : h ? 'N/A' : `${(s == null ? void 0 : s.platformHealth) ?? 100}%`,
              icon: Se,
              color: h
                ? 'text-slate-400 border-white/10 bg-white/5'
                : (s == null ? void 0 : s.platformHealth) > 90
                  ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                  : (s == null ? void 0 : s.platformHealth) > 75
                    ? 'text-orange-400 bg-orange-500/10 border-orange-500/20'
                    : 'text-red-400 bg-red-500/10 border-red-500/20',
              desc: 'Session success score',
            },
            {
              label: 'Active Incidents',
              value: N ? '…' : h ? 'N/A' : ((s == null ? void 0 : s.activeIncidents) ?? 0),
              icon: je,
              color: h
                ? 'text-slate-400 border-white/10 bg-white/5'
                : (s == null ? void 0 : s.activeIncidents) > 0
                  ? 'text-orange-400 bg-orange-500/10 border-orange-500/20'
                  : 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
              desc: 'Requires engineering attention',
            },
            {
              label: 'Critical / High',
              value: N ? '…' : h ? 'N/A' : ((s == null ? void 0 : s.criticalIncidents) ?? 0),
              icon: Ce,
              color: h
                ? 'text-slate-400 border-white/10 bg-white/5'
                : (s == null ? void 0 : s.criticalIncidents) > 0
                  ? 'text-red-400 bg-red-500/10 border-red-500/20 animate-pulse'
                  : 'text-slate-400 bg-slate-500/5 border-slate-500/10',
              desc: 'High severity active groups',
            },
            {
              label: 'Resolution Rate',
              value: N ? '…' : h ? 'N/A' : `${(s == null ? void 0 : s.resolutionRate) ?? 100}%`,
              icon: ge,
              color: h
                ? 'text-slate-400 border-white/10 bg-white/5'
                : 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
              desc: 'Incident fix ratio',
            },
            {
              label: 'Avg Detect Time (MTTD)',
              value: N ? '…' : h ? 'N/A' : (s == null ? void 0 : s.mttd) || '—',
              icon: Ae,
              color: h
                ? 'text-slate-400 border-white/10 bg-white/5'
                : 'text-blue-400 bg-blue-500/10 border-blue-500/20',
              desc: 'Heuristic discovery speed',
            },
            {
              label: 'Avg Resolve Time (MTTR)',
              value: N ? '…' : h ? 'N/A' : (s == null ? void 0 : s.mttr) || '—',
              icon: Ae,
              color: h
                ? 'text-slate-400 border-white/10 bg-white/5'
                : 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
              desc: 'Mean engineering fix rate',
            },
          ].map((t, i) =>
            e.jsxs(
              'div',
              {
                className:
                  'bg-white/40 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl p-4 flex flex-col justify-between hover:border-primary/20 transition-all group relative overflow-hidden',
                children: [
                  e.jsx('div', {
                    className:
                      'absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity',
                  }),
                  e.jsxs('div', {
                    className: 'flex items-center justify-between relative z-10',
                    children: [
                      e.jsx('span', {
                        className:
                          'text-[10px] font-extrabold text-subtext uppercase tracking-widest leading-none',
                        children: t.label,
                      }),
                      e.jsx('div', {
                        className: `w-8 h-8 rounded-lg flex items-center justify-center border ${t.color}`,
                        children: e.jsx(t.icon, { className: 'w-4 h-4' }),
                      }),
                    ],
                  }),
                  e.jsx('p', {
                    className:
                      'text-2xl font-black text-maintext tracking-tight mt-4 relative z-10 leading-none',
                    children: t.value,
                  }),
                  e.jsx('p', {
                    className: 'text-[9px] text-subtext/70 mt-1 relative z-10 leading-relaxed',
                    children: t.desc,
                  }),
                ],
              },
              i
            )
          ),
        }),
        e.jsxs('div', {
          className: 'grid grid-cols-1 xl:grid-cols-3 gap-6',
          children: [
            e.jsxs('div', {
              className:
                'xl:col-span-2 bg-white/40 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl p-4 flex flex-col space-y-4',
              children: [
                e.jsxs('div', {
                  className:
                    'flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-white/10 pb-3',
                  children: [
                    e.jsxs('div', {
                      className:
                        'flex bg-white/10 dark:bg-black/20 p-1 rounded-xl border border-white/10 self-start',
                      children: [
                        e.jsxs('button', {
                          onClick: () => H('active'),
                          className: `px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${m === 'active' ? 'bg-primary text-white shadow-md' : 'text-subtext hover:text-maintext'}`,
                          children: [
                            'Active Incidents',
                            e.jsx('span', {
                              className: `px-1.5 py-0.5 rounded-full text-[9px] ${m === 'active' ? 'bg-white/20 text-white' : 'bg-white/10 text-subtext'}`,
                              children: r.length,
                            }),
                          ],
                        }),
                        e.jsx('button', {
                          onClick: () => H('history'),
                          className: `px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${m === 'history' ? 'bg-primary text-white shadow-md' : 'text-subtext hover:text-maintext'}`,
                          children: 'Resolved & History',
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className: 'flex items-center gap-2 self-end sm:self-auto',
                      children: [
                        e.jsx('div', {
                          className:
                            'flex bg-white/10 dark:bg-black/20 p-0.5 rounded-lg border border-white/5',
                          children: [
                            { id: '24h', label: '24h' },
                            { id: '7d', label: '7d' },
                            { id: '30d', label: '30d' },
                            { id: 'all', label: 'All Time' },
                          ].map(t =>
                            e.jsx(
                              'button',
                              {
                                onClick: () => we(t.id),
                                className: `px-2.5 py-1 rounded text-[10px] font-bold uppercase transition-all ${M === t.id ? 'bg-primary/20 text-primary border border-primary/20' : 'text-subtext hover:text-maintext'}`,
                                children: t.label,
                              },
                              t.id
                            )
                          ),
                        }),
                        e.jsx('button', {
                          onClick: () => {
                            (c(E), a());
                          },
                          className:
                            'p-1.5 rounded bg-white/10 dark:bg-white/5 border border-white/10 hover:bg-primary/10 text-primary transition-all',
                          children: e.jsx(J, { className: 'w-3.5 h-3.5' }),
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs('div', {
                  className: 'flex flex-col md:flex-row gap-2',
                  children: [
                    e.jsxs('div', {
                      className: 'relative flex-1',
                      children: [
                        e.jsx(mt, {
                          className:
                            'absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-subtext',
                        }),
                        e.jsx('input', {
                          type: 'text',
                          placeholder: 'Search by Message, ID, Session, User or API route...',
                          value: G,
                          onChange: t => Q(t.target.value),
                          className:
                            'w-full bg-white/10 dark:bg-black/20 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs outline-none focus:border-primary/50 transition-all placeholder:text-subtext/40',
                        }),
                        G &&
                          e.jsx('button', {
                            onClick: () => Q(''),
                            className:
                              'absolute right-3 top-1/2 -translate-y-1/2 text-subtext hover:text-maintext text-[10px] font-black uppercase',
                            children: 'Clear',
                          }),
                      ],
                    }),
                    e.jsxs('div', {
                      className: 'flex flex-wrap gap-2',
                      children: [
                        e.jsxs('select', {
                          value: O,
                          onChange: t => q(t.target.value),
                          className:
                            'bg-white/10 dark:bg-black/20 border border-white/10 rounded-xl px-2 py-2 text-[11px] font-semibold focus:border-primary/50 outline-none text-maintext',
                          children: [
                            e.jsx('option', {
                              value: '',
                              className: 'dark:bg-zinc-900',
                              children: 'All Severity',
                            }),
                            e.jsx('option', {
                              value: 'Critical',
                              className: 'dark:bg-zinc-900 text-red-400',
                              children: 'Critical',
                            }),
                            e.jsx('option', {
                              value: 'High',
                              className: 'dark:bg-zinc-900 text-orange-400',
                              children: 'High',
                            }),
                            e.jsx('option', {
                              value: 'Medium',
                              className: 'dark:bg-zinc-900 text-amber-400',
                              children: 'Medium',
                            }),
                            e.jsx('option', {
                              value: 'Low',
                              className: 'dark:bg-zinc-900 text-blue-400',
                              children: 'Low',
                            }),
                            e.jsx('option', {
                              value: 'Info',
                              className: 'dark:bg-zinc-900 text-slate-300',
                              children: 'Info',
                            }),
                          ],
                        }),
                        e.jsxs('select', {
                          value: T,
                          onChange: t => ye(t.target.value),
                          className:
                            'bg-white/10 dark:bg-black/20 border border-white/10 rounded-xl px-2 py-2 text-[11px] font-semibold focus:border-primary/50 outline-none text-maintext',
                          children: [
                            e.jsx('option', {
                              value: '',
                              className: 'dark:bg-zinc-900',
                              children: 'All Status',
                            }),
                            m === 'active'
                              ? e.jsxs(e.Fragment, {
                                  children: [
                                    e.jsx('option', {
                                      value: 'New',
                                      className: 'dark:bg-zinc-900',
                                      children: 'New',
                                    }),
                                    e.jsx('option', {
                                      value: 'Open',
                                      className: 'dark:bg-zinc-900',
                                      children: 'Open',
                                    }),
                                    e.jsx('option', {
                                      value: 'Assigned',
                                      className: 'dark:bg-zinc-900',
                                      children: 'Assigned',
                                    }),
                                    e.jsx('option', {
                                      value: 'In Progress',
                                      className: 'dark:bg-zinc-900',
                                      children: 'In Progress',
                                    }),
                                    e.jsx('option', {
                                      value: 'Monitoring',
                                      className: 'dark:bg-zinc-900',
                                      children: 'Monitoring',
                                    }),
                                  ],
                                })
                              : e.jsxs(e.Fragment, {
                                  children: [
                                    e.jsx('option', {
                                      value: 'Resolved',
                                      className: 'dark:bg-zinc-900',
                                      children: 'Resolved',
                                    }),
                                    e.jsx('option', {
                                      value: 'Closed',
                                      className: 'dark:bg-zinc-900',
                                      children: 'Closed',
                                    }),
                                    e.jsx('option', {
                                      value: 'Ignored',
                                      className: 'dark:bg-zinc-900',
                                      children: 'Ignored',
                                    }),
                                  ],
                                }),
                          ],
                        }),
                        e.jsxs('select', {
                          value: L,
                          onChange: t => ce(t.target.value),
                          className:
                            'bg-white/10 dark:bg-black/20 border border-white/10 rounded-xl px-2 py-2 text-[11px] font-semibold focus:border-primary/50 outline-none text-maintext',
                          children: [
                            e.jsx('option', {
                              value: '',
                              className: 'dark:bg-zinc-900',
                              children: 'All Modules',
                            }),
                            e.jsx('option', {
                              value: 'General',
                              className: 'dark:bg-zinc-900',
                              children: 'General',
                            }),
                            e.jsx('option', {
                              value: 'LEGAL_TOOLKIT',
                              className: 'dark:bg-zinc-900',
                              children: 'AI Legal',
                            }),
                            e.jsx('option', {
                              value: 'AI_SOCIAL_MEDIA',
                              className: 'dark:bg-zinc-900',
                              children: 'Social Media',
                            }),
                            e.jsx('option', {
                              value: 'AI_PERSONAL_ASSISTANT',
                              className: 'dark:bg-zinc-900',
                              children: 'Personal Assistant',
                            }),
                            e.jsx('option', {
                              value: 'AI_BASE',
                              className: 'dark:bg-zinc-900',
                              children: 'AI Base',
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsx('div', {
                  className: 'overflow-x-auto rounded-xl border border-white/10',
                  children: e.jsxs('table', {
                    className: 'w-full text-left border-collapse text-xs min-w-[900px]',
                    children: [
                      e.jsx('thead', {
                        children: e.jsxs('tr', {
                          className:
                            'border-b border-white/10 bg-white/5 text-subtext uppercase tracking-wider text-[10px] font-bold',
                          children: [
                            e.jsx('th', {
                              className: 'py-2.5 px-3 w-[85px] whitespace-nowrap',
                              children: 'Severity',
                            }),
                            e.jsx('th', {
                              className: 'py-2.5 px-3 whitespace-nowrap',
                              children: 'Incident / Error Message',
                            }),
                            e.jsx('th', {
                              className: 'py-2.5 px-3 w-[100px] whitespace-nowrap',
                              children: 'Component',
                            }),
                            e.jsx('th', {
                              className: 'py-2.5 px-3 w-[120px] whitespace-nowrap',
                              children: 'Module/Route',
                            }),
                            e.jsx('th', {
                              className: 'py-2.5 px-3 text-center w-[80px] whitespace-nowrap',
                              children: 'Events',
                            }),
                            e.jsx('th', {
                              className: 'py-2.5 px-3 text-center w-[85px] whitespace-nowrap',
                              children: 'Sessions',
                            }),
                            e.jsx('th', {
                              className: 'py-2.5 px-3 w-[120px] whitespace-nowrap',
                              children: 'Last Seen',
                            }),
                            e.jsx('th', {
                              className: 'py-2.5 px-3 w-[90px] whitespace-nowrap',
                              children: 'Status',
                            }),
                            e.jsx('th', {
                              className: 'py-2.5 px-3 w-[110px] whitespace-nowrap',
                              children: 'Assignee',
                            }),
                          ],
                        }),
                      }),
                      e.jsx('tbody', {
                        children: o
                          ? Array.from({ length: 5 }).map((t, i) =>
                              e.jsx(
                                'tr',
                                {
                                  className: 'border-b border-white/5 animate-pulse',
                                  children: Array.from({ length: 9 }).map((x, w) =>
                                    e.jsx(
                                      'td',
                                      {
                                        className: 'py-4 px-3',
                                        children: e.jsx('div', {
                                          className: 'h-2.5 bg-white/10 rounded w-full',
                                        }),
                                      },
                                      w
                                    )
                                  ),
                                },
                                i
                              )
                            )
                          : B
                            ? e.jsx('tr', {
                                children: e.jsxs('td', {
                                  colSpan: 9,
                                  className: 'py-12 text-center text-red-400 font-bold',
                                  children: ['Failed to load active incidents: ', B],
                                }),
                              })
                            : r.length === 0
                              ? e.jsx('tr', {
                                  children: e.jsx('td', {
                                    colSpan: 9,
                                    className: 'py-12 text-center text-subtext italic',
                                    children:
                                      'No incidents found matching current filters. Uptime is healthy 🟢',
                                  }),
                                })
                              : r.map(t => {
                                  var x;
                                  const i = t.severity === 'Critical' || t.severity === 'High';
                                  return e.jsxs(
                                    'tr',
                                    {
                                      onClick: () => {
                                        (D(t._id), b(t._id));
                                      },
                                      className:
                                        'border-b border-white/5 hover:bg-primary/5 cursor-pointer transition-colors',
                                      children: [
                                        e.jsx('td', {
                                          className: 'py-3 px-3',
                                          children: e.jsx(et, { severity: t.severity }),
                                        }),
                                        e.jsxs('td', {
                                          className: 'py-3 px-3 min-w-[200px]',
                                          children: [
                                            e.jsx('div', {
                                              className: `font-bold text-xs truncate max-w-[250px] ${i ? 'text-red-400/90' : 'text-maintext'}`,
                                              title: t.title,
                                              children: t.title,
                                            }),
                                            e.jsx('div', {
                                              className:
                                                'text-[10px] text-subtext/70 truncate max-w-[250px] font-mono mt-0.5',
                                              title: t.errorMessage,
                                              children: t.errorMessage,
                                            }),
                                          ],
                                        }),
                                        e.jsx('td', {
                                          className: 'py-3 px-3',
                                          children: e.jsx(st, { component: t.component }),
                                        }),
                                        e.jsxs('td', {
                                          className: 'py-3 px-3',
                                          children: [
                                            e.jsx('div', {
                                              className:
                                                'text-[10px] text-maintext truncate font-semibold max-w-[100px]',
                                              children: t.toolModule,
                                            }),
                                            t.cardName
                                              ? e.jsxs('div', {
                                                  className:
                                                    'text-[9px] text-violet-400 font-bold truncate max-w-[100px] mt-0.5 flex items-center gap-0.5',
                                                  title: `Crashed Card: ${t.cardName}`,
                                                  children: [
                                                    e.jsx('span', {
                                                      className: 'text-[10px]',
                                                      children: '🎴',
                                                    }),
                                                    ' ',
                                                    t.cardName,
                                                  ],
                                                })
                                              : t.apiRoute &&
                                                e.jsxs('div', {
                                                  className:
                                                    'text-[9px] text-subtext/60 truncate max-w-[100px] font-mono mt-0.5',
                                                  title: `${t.apiMethod} ${t.apiRoute}`,
                                                  children: [t.apiMethod, ' ', t.apiRoute],
                                                }),
                                          ],
                                        }),
                                        e.jsx('td', {
                                          className:
                                            'py-3 px-3 text-center font-mono font-bold text-maintext',
                                          children: t.totalOccurrences,
                                        }),
                                        e.jsx('td', {
                                          className: 'py-3 px-3 text-center font-mono text-subtext',
                                          children:
                                            ((x = t.affectedSessions) == null
                                              ? void 0
                                              : x.length) || 0,
                                        }),
                                        e.jsxs('td', {
                                          className: 'py-3 px-3 text-subtext font-mono text-[10px]',
                                          children: [
                                            new Date(t.lastSeen).toLocaleDateString('en-IN', {
                                              day: '2-digit',
                                              month: 'short',
                                            }),
                                            e.jsx('div', {
                                              className: 'text-[9px] opacity-60',
                                              children: new Date(t.lastSeen).toLocaleTimeString(
                                                'en-IN',
                                                { hour: '2-digit', minute: '2-digit' }
                                              ),
                                            }),
                                          ],
                                        }),
                                        e.jsx('td', {
                                          className: 'py-3 px-3',
                                          children: e.jsx(tt, { status: t.status }),
                                        }),
                                        e.jsx('td', {
                                          className:
                                            'py-3 px-3 text-subtext truncate max-w-[100px] font-medium',
                                          children: t.assignedToName || 'Unassigned',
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
                k.totalPages > 1 &&
                  e.jsxs('div', {
                    className:
                      'flex items-center justify-between text-[11px] text-subtext border-t border-white/5 pt-3 mt-1',
                    children: [
                      e.jsxs('span', {
                        children: [
                          'Page ',
                          k.page,
                          ' of ',
                          k.totalPages,
                          ' · ',
                          k.total,
                          ' groups',
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'flex items-center gap-1.5',
                        children: [
                          e.jsx('button', {
                            disabled: k.page <= 1 || o,
                            onClick: () => c(k.page - 1),
                            className:
                              'p-1 px-2.5 rounded bg-white/5 hover:bg-primary/10 border border-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all',
                            children: 'Prev',
                          }),
                          e.jsx('span', {
                            className: 'font-bold text-maintext px-1',
                            children: k.page,
                          }),
                          e.jsx('button', {
                            disabled: k.page >= k.totalPages || o,
                            onClick: () => c(k.page + 1),
                            className:
                              'p-1 px-2.5 rounded bg-white/5 hover:bg-primary/10 border border-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all',
                            children: 'Next',
                          }),
                        ],
                      }),
                    ],
                  }),
              ],
            }),
            e.jsxs('div', {
              className:
                'bg-white/40 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl p-4 flex flex-col space-y-5',
              children: [
                e.jsxs('h3', {
                  className:
                    'font-bold text-sm text-maintext border-b border-white/10 pb-2.5 flex items-center gap-2',
                  children: [
                    e.jsx(at, { className: 'w-4 h-4 text-primary' }),
                    ' DevOps Metrics & Telemetry',
                  ],
                }),
                h
                  ? e.jsxs('div', {
                      className:
                        'py-16 text-center text-xs text-red-400/90 flex flex-col items-center gap-2 bg-white/5 border border-white/5 rounded-xl p-4',
                      children: [
                        e.jsx(Ge, { className: 'w-6 h-6 text-red-400' }),
                        e.jsx('p', {
                          className: 'font-bold text-[11px]',
                          children: 'Failed to load telemetry',
                        }),
                        e.jsx('span', {
                          className: 'text-[9px] text-subtext/60 font-mono break-all',
                          children: h,
                        }),
                      ],
                    })
                  : u
                    ? e.jsxs(e.Fragment, {
                        children: [
                          e.jsxs('div', {
                            className: 'space-y-2',
                            children: [
                              e.jsx('span', {
                                className:
                                  'text-[10px] font-bold text-subtext uppercase tracking-widest',
                                children: 'Incidents by Module',
                              }),
                              e.jsx('div', {
                                className:
                                  'space-y-1.5 bg-black/10 dark:bg-black/35 p-3 rounded-xl border border-white/5',
                                children:
                                  u.errorsByModule.length === 0
                                    ? e.jsx('p', {
                                        className: 'text-[10px] text-subtext italic',
                                        children: 'No data logged',
                                      })
                                    : u.errorsByModule.slice(0, 4).map((t, i) => {
                                        const x = u.errorsByModule.reduce((g, v) => g + v.value, 0),
                                          w = x > 0 ? (t.value / x) * 100 : 0;
                                        return e.jsxs(
                                          'div',
                                          {
                                            className: 'space-y-1',
                                            children: [
                                              e.jsxs('div', {
                                                className:
                                                  'flex justify-between text-[10px] font-semibold text-maintext',
                                                children: [
                                                  e.jsx('span', {
                                                    className: 'truncate max-w-[150px]',
                                                    children:
                                                      t.label === 'LEGAL_TOOLKIT'
                                                        ? 'AI Legal'
                                                        : t.label === 'AI_SOCIAL_MEDIA'
                                                          ? 'Social Agent'
                                                          : t.label,
                                                  }),
                                                  e.jsxs('span', {
                                                    className: 'font-mono text-subtext',
                                                    children: [t.value, ' (', Math.round(w), '%)'],
                                                  }),
                                                ],
                                              }),
                                              e.jsx('div', {
                                                className: 'w-full bg-white/5 rounded-full h-1',
                                                children: e.jsx('div', {
                                                  className: 'bg-primary h-full rounded-full',
                                                  style: { width: `${w}%` },
                                                }),
                                              }),
                                            ],
                                          },
                                          i
                                        );
                                      }),
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'space-y-2',
                            children: [
                              e.jsx('span', {
                                className:
                                  'text-[10px] font-bold text-subtext uppercase tracking-widest',
                                children: 'Top Affected API Routes',
                              }),
                              e.jsx('div', {
                                className:
                                  'space-y-1.5 bg-black/10 dark:bg-black/35 p-3 rounded-xl border border-white/5 font-mono text-[10px]',
                                children:
                                  u.errorsByApi.length === 0
                                    ? e.jsx('p', {
                                        className: 'text-[10px] text-subtext italic',
                                        children: 'No API errors logged',
                                      })
                                    : u.errorsByApi
                                        .slice(0, 4)
                                        .map((t, i) =>
                                          e.jsxs(
                                            'div',
                                            {
                                              className:
                                                'flex items-center justify-between gap-3 text-subtext',
                                              children: [
                                                e.jsx('span', {
                                                  className: 'truncate text-maintext',
                                                  title: t.label,
                                                  children: t.label,
                                                }),
                                                e.jsxs('span', {
                                                  className: 'font-bold text-orange-400 shrink-0',
                                                  children: [t.value, '×'],
                                                }),
                                              ],
                                            },
                                            i
                                          )
                                        ),
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'space-y-2',
                            children: [
                              e.jsx('span', {
                                className:
                                  'text-[10px] font-bold text-subtext uppercase tracking-widest',
                                children: 'Environment Analytics',
                              }),
                              e.jsxs('div', {
                                className: 'grid grid-cols-2 gap-3',
                                children: [
                                  e.jsxs('div', {
                                    className:
                                      'bg-black/10 dark:bg-black/35 p-3 rounded-xl border border-white/5 space-y-1',
                                    children: [
                                      e.jsx('p', {
                                        className:
                                          'text-[9px] font-extrabold text-subtext uppercase pb-1 border-b border-white/5',
                                        children: 'Browser',
                                      }),
                                      u.errorsByBrowser
                                        .slice(0, 3)
                                        .map((t, i) =>
                                          e.jsxs(
                                            'div',
                                            {
                                              className: 'flex justify-between text-[9px]',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-maintext truncate max-w-[60px] font-semibold',
                                                  children: t.label,
                                                }),
                                                e.jsx('span', {
                                                  className: 'font-mono text-subtext',
                                                  children: t.value,
                                                }),
                                              ],
                                            },
                                            i
                                          )
                                        ),
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className:
                                      'bg-black/10 dark:bg-black/35 p-3 rounded-xl border border-white/5 space-y-1',
                                    children: [
                                      e.jsx('p', {
                                        className:
                                          'text-[9px] font-extrabold text-subtext uppercase pb-1 border-b border-white/5',
                                        children: 'Device',
                                      }),
                                      u.errorsByDevice
                                        .slice(0, 3)
                                        .map((t, i) =>
                                          e.jsxs(
                                            'div',
                                            {
                                              className: 'flex justify-between text-[9px]',
                                              children: [
                                                e.jsx('span', {
                                                  className: 'text-maintext font-semibold',
                                                  children: t.label,
                                                }),
                                                e.jsx('span', {
                                                  className: 'font-mono text-subtext',
                                                  children: t.value,
                                                }),
                                              ],
                                            },
                                            i
                                          )
                                        ),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className:
                              'p-4 bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-xl flex items-center justify-between',
                            children: [
                              e.jsxs('div', {
                                className: 'space-y-0.5',
                                children: [
                                  e.jsx('h4', {
                                    className:
                                      'text-[10px] font-black text-primary uppercase tracking-widest leading-none',
                                    children: 'System Status',
                                  }),
                                  e.jsxs('p', {
                                    className: 'text-xs text-subtext mt-1',
                                    children: [
                                      'API Availability:',
                                      ' ',
                                      e.jsx('strong', {
                                        className: 'text-emerald-400',
                                        children: s == null ? void 0 : s.apiAvailability,
                                      }),
                                    ],
                                  }),
                                  e.jsxs('p', {
                                    className: 'text-xs text-subtext',
                                    children: [
                                      'Verified Uptime:',
                                      ' ',
                                      e.jsx('strong', {
                                        className: 'text-emerald-400',
                                        children: s == null ? void 0 : s.systemUptime,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              e.jsx(Se, { className: 'w-8 h-8 text-primary/30' }),
                            ],
                          }),
                        ],
                      })
                    : e.jsx('div', {
                        className: 'py-24 text-center text-xs text-subtext',
                        children: 'Loading dashboard telemetry...',
                      }),
              ],
            }),
          ],
        }),
        e.jsx(oe, {
          children:
            de &&
            e.jsxs(e.Fragment, {
              children: [
                e.jsx(j.div, {
                  initial: { opacity: 0 },
                  animate: { opacity: 0.5 },
                  exit: { opacity: 0 },
                  onClick: () => D(null),
                  className: 'fixed inset-0 z-[2030] bg-black/60 backdrop-blur-sm',
                }),
                e.jsx(j.div, {
                  initial: { x: '100%' },
                  animate: { x: 0 },
                  exit: { x: '100%' },
                  transition: { type: 'spring', damping: 26, stiffness: 200 },
                  className:
                    'fixed right-0 top-0 bottom-0 z-[2040] w-full max-w-3xl bg-[#0b0e14] border-l border-white/10 shadow-2xl flex flex-col overflow-hidden text-xs',
                  children: xe
                    ? e.jsxs('div', {
                        className: 'flex-1 flex flex-col items-center justify-center gap-3',
                        children: [
                          e.jsx(J, { className: 'w-6 h-6 text-primary animate-spin' }),
                          e.jsx('p', {
                            className: 'text-subtext',
                            children: 'Fetching incident details & timeline data...',
                          }),
                        ],
                      })
                    : l
                      ? e.jsxs(e.Fragment, {
                          children: [
                            e.jsxs('div', {
                              className: 'p-5 border-b border-white/10 bg-white/5 space-y-3',
                              children: [
                                e.jsxs('div', {
                                  className: 'flex items-center justify-between flex-wrap gap-2',
                                  children: [
                                    e.jsxs('div', {
                                      className: 'flex items-center gap-2',
                                      children: [
                                        e.jsx(et, { severity: l.severity }),
                                        e.jsx(tt, { status: l.status }),
                                        e.jsx(st, { component: l.component }),
                                      ],
                                    }),
                                    e.jsx('button', {
                                      onClick: () => D(null),
                                      className:
                                        'p-1.5 rounded-lg hover:bg-white/10 text-subtext hover:text-maintext transition-all',
                                      children: e.jsx(ne, { className: 'w-4 h-4' }),
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className: 'space-y-1',
                                  children: [
                                    e.jsx('h2', {
                                      className: 'text-base font-black text-maintext leading-tight',
                                      children: l.title,
                                    }),
                                    e.jsxs('p', {
                                      className: 'text-[10px] text-subtext/60 truncate font-mono',
                                      children: ['Incident ID: ', l._id],
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className: 'flex flex-wrap items-center gap-2 pt-2',
                                  children: [
                                    e.jsxs('button', {
                                      onClick: () => z(!0),
                                      className:
                                        'flex items-center gap-1.5 px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 rounded-xl font-bold transition-all text-[11px]',
                                      children: [
                                        e.jsx(fe, { className: 'w-3.5 h-3.5' }),
                                        l.assignedToName
                                          ? `Re-assign (${l.assignedToName})`
                                          : 'Assign to Dev',
                                      ],
                                    }),
                                    l.status !== 'Resolved'
                                      ? e.jsxs('button', {
                                          onClick: () => {
                                            (C({
                                              rootCause: l.rootCause || '',
                                              resolutionSummary: l.resolutionSummary || '',
                                              commitHash: l.commitHash || '',
                                              pullRequest: l.pullRequest || '',
                                              releaseVersion: l.releaseVersion || '1.0.1',
                                              notes: l.notes || '',
                                            }),
                                              P(!0));
                                          },
                                          className:
                                            'flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-xl font-bold transition-all text-[11px]',
                                          children: [
                                            e.jsx(rt, { className: 'w-3.5 h-3.5' }),
                                            'Resolve Incident',
                                          ],
                                        })
                                      : e.jsxs('span', {
                                          className:
                                            'px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 flex items-center gap-1.5 text-[11px]',
                                          children: [
                                            e.jsx(ge, { className: 'w-3.5 h-3.5' }),
                                            'Resolved by ',
                                            l.fixedByName,
                                          ],
                                        }),
                                    e.jsxs('select', {
                                      value: l.status,
                                      onChange: t => nt(t.target.value),
                                      className:
                                        'bg-white/5 border border-white/10 rounded-xl px-2.5 py-1.5 text-[11px] font-bold text-subtext focus:border-primary/50 outline-none',
                                      children: [
                                        e.jsx('option', {
                                          value: '',
                                          disabled: !0,
                                          children: 'Change Status',
                                        }),
                                        e.jsx('option', {
                                          value: 'Open',
                                          className: 'dark:bg-zinc-900',
                                          children: 'Open',
                                        }),
                                        e.jsx('option', {
                                          value: 'In Progress',
                                          className: 'dark:bg-zinc-900',
                                          children: 'In Progress',
                                        }),
                                        e.jsx('option', {
                                          value: 'Monitoring',
                                          className: 'dark:bg-zinc-900',
                                          children: 'Monitoring',
                                        }),
                                        e.jsx('option', {
                                          value: 'Closed',
                                          className: 'dark:bg-zinc-900',
                                          children: 'Closed',
                                        }),
                                        e.jsx('option', {
                                          value: 'Ignored',
                                          className: 'dark:bg-zinc-900',
                                          children: 'Ignored',
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsx('div', {
                              className: 'flex bg-white/5 border-b border-white/10 px-5 gap-4',
                              children: [
                                { id: 'overview', label: 'Error details' },
                                { id: 'timeline', label: 'Timeline & History' },
                                { id: 'replay', label: 'Session Replay' },
                              ].map(t => {
                                var i;
                                return e.jsxs(
                                  'button',
                                  {
                                    onClick: () => se(t.id),
                                    className: `py-3 font-bold text-xs border-b-2 transition-all relative ${$ === t.id ? 'text-primary border-primary' : 'text-subtext border-transparent hover:text-maintext'}`,
                                    children: [
                                      t.label,
                                      t.id === 'replay' &&
                                        ((i = l.affectedSessions) == null ? void 0 : i.length) >
                                          0 &&
                                        e.jsx('span', {
                                          className:
                                            'ml-1.5 px-1.5 py-0.5 rounded-full text-[9px] bg-primary/20 text-primary font-mono',
                                          children: l.affectedSessions.length,
                                        }),
                                    ],
                                  },
                                  t.id
                                );
                              }),
                            }),
                            e.jsxs('div', {
                              className: 'flex-1 overflow-y-auto p-5 custom-scrollbar',
                              children: [
                                $ === 'overview' &&
                                  e.jsxs('div', {
                                    className: 'space-y-5',
                                    children: [
                                      e.jsxs('div', {
                                        className:
                                          'bg-red-500/5 border border-red-500/10 rounded-xl p-4 space-y-1.5',
                                        children: [
                                          e.jsx('h4', {
                                            className:
                                              'text-[10px] font-black text-red-400 uppercase tracking-widest',
                                            children: 'Error Message',
                                          }),
                                          e.jsx('p', {
                                            className:
                                              'text-xs text-maintext font-mono whitespace-pre-wrap leading-relaxed select-all',
                                            children: l.errorMessage,
                                          }),
                                        ],
                                      }),
                                      l.stackTrace &&
                                        e.jsxs('div', {
                                          className: 'space-y-1.5 relative group/stack',
                                          children: [
                                            e.jsxs('div', {
                                              className: 'flex justify-between items-center',
                                              children: [
                                                e.jsx('h4', {
                                                  className:
                                                    'text-[10px] font-black text-subtext uppercase tracking-widest',
                                                  children: 'Stack Trace',
                                                }),
                                                e.jsxs('button', {
                                                  onClick: () => ct(l.stackTrace),
                                                  className:
                                                    'flex items-center gap-1 text-[10px] text-primary hover:underline font-bold',
                                                  children: [
                                                    e.jsx(lt, { className: 'w-3 h-3' }),
                                                    ' Copy trace',
                                                  ],
                                                }),
                                              ],
                                            }),
                                            e.jsx('pre', {
                                              className:
                                                'p-4 bg-[#05070a] border border-white/5 rounded-xl font-mono text-[10.5px] leading-relaxed text-subtext/90 overflow-x-auto select-text whitespace-pre max-h-[300px]',
                                              children: l.stackTrace,
                                            }),
                                          ],
                                        }),
                                      e.jsxs('div', {
                                        className: 'space-y-2',
                                        children: [
                                          e.jsx('h4', {
                                            className:
                                              'text-[10px] font-black text-subtext uppercase tracking-widest',
                                            children: 'Telemetry & Metadata',
                                          }),
                                          e.jsx('div', {
                                            className: 'grid grid-cols-2 sm:grid-cols-4 gap-3',
                                            children: [
                                              {
                                                label: 'OS',
                                                value:
                                                  ((Ee = l.latestOccurrence) == null
                                                    ? void 0
                                                    : Ee.os) || 'Unknown',
                                                icon: qe,
                                              },
                                              {
                                                label: 'Browser',
                                                value:
                                                  ((De = l.latestOccurrence) == null
                                                    ? void 0
                                                    : De.browser) || 'Unknown',
                                                icon: Te,
                                              },
                                              {
                                                label: 'Device',
                                                value:
                                                  ((Oe = l.latestOccurrence) == null
                                                    ? void 0
                                                    : Oe.device) || 'Desktop',
                                                icon: qe,
                                              },
                                              {
                                                label: 'Environment',
                                                value: l.environment || 'Production',
                                                icon: pt,
                                              },
                                              {
                                                label: 'Crashed Card',
                                                value:
                                                  l.cardName ||
                                                  ((Le = l.latestOccurrence) == null
                                                    ? void 0
                                                    : Le.cardName) ||
                                                  'N/A',
                                                icon: ht,
                                              },
                                              {
                                                label: 'Action Context',
                                                value:
                                                  l.actionName ||
                                                  ((Fe = l.latestOccurrence) == null
                                                    ? void 0
                                                    : Fe.actionName) ||
                                                  'N/A',
                                                icon: Ve,
                                              },
                                              {
                                                label: 'API Route',
                                                value: l.apiRoute || 'N/A',
                                                icon: Ke,
                                              },
                                              {
                                                label: 'API Method',
                                                value: l.apiMethod || 'N/A',
                                                icon: Ke,
                                              },
                                              {
                                                label: 'Error Code',
                                                value: l.errorCode || 'N/A',
                                                icon: Ge,
                                              },
                                              {
                                                label: 'Total Events',
                                                value: l.totalOccurrences,
                                                icon: Se,
                                              },
                                            ].map((t, i) =>
                                              e.jsxs(
                                                'div',
                                                {
                                                  className:
                                                    'bg-white/5 rounded-xl p-3 border border-white/5 space-y-1',
                                                  children: [
                                                    e.jsxs('span', {
                                                      className:
                                                        'text-[9px] text-subtext/60 uppercase font-extrabold tracking-wider leading-none flex items-center gap-1.5',
                                                      children: [
                                                        e.jsx(t.icon, {
                                                          className: 'w-3 h-3 text-primary/60',
                                                        }),
                                                        ' ',
                                                        t.label,
                                                      ],
                                                    }),
                                                    e.jsx('p', {
                                                      className:
                                                        'text-xs text-maintext font-bold leading-tight break-all',
                                                      children: t.value,
                                                    }),
                                                  ],
                                                },
                                                i
                                              )
                                            ),
                                          }),
                                        ],
                                      }),
                                      l.affectedUsersDetails &&
                                        l.affectedUsersDetails.length > 0 &&
                                        e.jsxs('div', {
                                          className: 'space-y-2',
                                          children: [
                                            e.jsxs('h4', {
                                              className:
                                                'text-[10px] font-black text-subtext uppercase tracking-widest',
                                              children: [
                                                'Affected Users (',
                                                l.affectedUsersDetails.length,
                                                ')',
                                              ],
                                            }),
                                            e.jsx('div', {
                                              className: 'grid grid-cols-1 sm:grid-cols-2 gap-2',
                                              children: l.affectedUsersDetails.map((t, i) => {
                                                var x, w;
                                                return e.jsxs(
                                                  'div',
                                                  {
                                                    className:
                                                      'flex items-center gap-2.5 p-2.5 bg-white/5 border border-white/5 rounded-xl',
                                                    children: [
                                                      e.jsx('div', {
                                                        className:
                                                          'w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border border-white/10 shrink-0',
                                                        children: t.avatar
                                                          ? e.jsx('img', {
                                                              src: t.avatar,
                                                              alt: t.name,
                                                              className:
                                                                'w-full h-full object-cover',
                                                              onError: g => {
                                                                ((g.currentTarget.onerror = null),
                                                                  (g.currentTarget.src =
                                                                    '/account.png'));
                                                              },
                                                            })
                                                          : e.jsx('span', {
                                                              className:
                                                                'font-bold text-primary text-[10px]',
                                                              children:
                                                                ((w =
                                                                  (x = t.name) == null
                                                                    ? void 0
                                                                    : x.charAt(0)) == null
                                                                  ? void 0
                                                                  : w.toUpperCase()) || 'U',
                                                            }),
                                                      }),
                                                      e.jsxs('div', {
                                                        className: 'min-w-0',
                                                        children: [
                                                          e.jsx('p', {
                                                            className:
                                                              'font-bold text-maintext text-xs truncate leading-tight',
                                                            children: t.name,
                                                          }),
                                                          e.jsx('p', {
                                                            className:
                                                              'text-[9px] text-subtext truncate mt-0.5',
                                                            children: t.email,
                                                          }),
                                                        ],
                                                      }),
                                                    ],
                                                  },
                                                  i
                                                );
                                              }),
                                            }),
                                          ],
                                        }),
                                      V &&
                                        V.length > 0 &&
                                        e.jsxs('div', {
                                          className: 'space-y-2',
                                          children: [
                                            e.jsx('h4', {
                                              className:
                                                'text-[10px] font-black text-subtext uppercase tracking-widest',
                                              children: 'Recent Event Occurrences',
                                            }),
                                            e.jsx('div', {
                                              className:
                                                'space-y-2 max-h-[220px] overflow-y-auto custom-scrollbar border border-white/5 rounded-xl p-2.5 bg-white/[0.01]',
                                              children: V.map((t, i) => {
                                                var x;
                                                return e.jsxs(
                                                  'div',
                                                  {
                                                    className:
                                                      'p-2.5 bg-white/5 border border-white/5 rounded-xl space-y-1.5 text-xs',
                                                    children: [
                                                      e.jsxs('div', {
                                                        className:
                                                          'flex justify-between items-center flex-wrap gap-1 text-[10px] text-subtext/60',
                                                        children: [
                                                          e.jsxs('span', {
                                                            className:
                                                              'font-mono text-primary font-bold',
                                                            children: [
                                                              '#',
                                                              V.length - i,
                                                              ' •',
                                                              ' ',
                                                              ke(t.timestamp || t.createdAt),
                                                            ],
                                                          }),
                                                          e.jsxs('span', {
                                                            children: [t.browser, ' • ', t.os],
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsxs('div', {
                                                        className: 'flex items-center gap-2',
                                                        children: [
                                                          e.jsx('div', {
                                                            className:
                                                              'w-5.5 h-5.5 rounded-full bg-white/10 flex items-center justify-center overflow-hidden border border-white/10 shrink-0',
                                                            children:
                                                              (x = t.userInfo) != null && x.avatar
                                                                ? e.jsx('img', {
                                                                    src: t.userInfo.avatar,
                                                                    alt: 'U',
                                                                    className:
                                                                      'w-full h-full object-cover',
                                                                  })
                                                                : e.jsx(fe, {
                                                                    className:
                                                                      'w-3 h-3 text-subtext/80',
                                                                  }),
                                                          }),
                                                          e.jsx('div', {
                                                            className: 'min-w-0 flex-1',
                                                            children: t.userInfo
                                                              ? e.jsxs('p', {
                                                                  className:
                                                                    'text-xs font-bold text-maintext truncate leading-none',
                                                                  children: [
                                                                    t.userInfo.name,
                                                                    ' ',
                                                                    e.jsxs('span', {
                                                                      className:
                                                                        'text-[10px] font-normal text-subtext',
                                                                      children: [
                                                                        '(',
                                                                        t.userInfo.email,
                                                                        ')',
                                                                      ],
                                                                    }),
                                                                  ],
                                                                })
                                                              : e.jsx('p', {
                                                                  className:
                                                                    'text-xs text-subtext/70 italic leading-none',
                                                                  children:
                                                                    'Anonymous / Guest User',
                                                                }),
                                                          }),
                                                        ],
                                                      }),
                                                      t.sessionId &&
                                                        e.jsxs('p', {
                                                          className:
                                                            'text-[9px] font-mono text-subtext/40 truncate',
                                                          children: ['Session ID: ', t.sessionId],
                                                        }),
                                                    ],
                                                  },
                                                  t._id || i
                                                );
                                              }),
                                            }),
                                          ],
                                        }),
                                      (($e = l.latestOccurrence) == null ? void 0 : $e.payload) &&
                                        Object.keys(l.latestOccurrence.payload).length > 0 &&
                                        e.jsxs('div', {
                                          className: 'space-y-1.5',
                                          children: [
                                            e.jsx('h4', {
                                              className:
                                                'text-[10px] font-black text-subtext uppercase tracking-widest',
                                              children: 'Request Payload',
                                            }),
                                            e.jsx('pre', {
                                              className:
                                                'p-3 bg-white/5 border border-white/5 rounded-xl font-mono text-[10.5px] text-subtext overflow-x-auto',
                                              children: JSON.stringify(
                                                l.latestOccurrence.payload,
                                                null,
                                                2
                                              ),
                                            }),
                                          ],
                                        }),
                                      l.status === 'Resolved' &&
                                        e.jsxs('div', {
                                          className:
                                            'bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4 space-y-3',
                                          children: [
                                            e.jsxs('h4', {
                                              className:
                                                'text-[10px] font-black text-emerald-400 uppercase tracking-widest flex items-center gap-1.5',
                                              children: [
                                                e.jsx(ge, { className: 'w-4 h-4' }),
                                                ' Resolution Details',
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className: 'grid grid-cols-2 gap-3 text-xs',
                                              children: [
                                                e.jsxs('div', {
                                                  children: [
                                                    e.jsx('span', {
                                                      className: 'text-subtext font-semibold',
                                                      children: 'Root Cause:',
                                                    }),
                                                    e.jsx('p', {
                                                      className: 'text-maintext font-bold mt-0.5',
                                                      children: l.rootCause,
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  children: [
                                                    e.jsx('span', {
                                                      className: 'text-subtext font-semibold',
                                                      children: 'Fix Summary:',
                                                    }),
                                                    e.jsx('p', {
                                                      className: 'text-maintext font-bold mt-0.5',
                                                      children: l.resolutionSummary,
                                                    }),
                                                  ],
                                                }),
                                                l.commitHash &&
                                                  e.jsxs('div', {
                                                    children: [
                                                      e.jsx('span', {
                                                        className: 'text-subtext font-semibold',
                                                        children: 'Commit Hash:',
                                                      }),
                                                      e.jsxs('p', {
                                                        className:
                                                          'text-maintext font-mono mt-0.5 flex items-center gap-1',
                                                        children: [
                                                          e.jsx(Je, {
                                                            className: 'w-3 h-3 text-primary',
                                                          }),
                                                          ' ',
                                                          l.commitHash.substring(0, 8),
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                l.pullRequest &&
                                                  e.jsxs('div', {
                                                    children: [
                                                      e.jsx('span', {
                                                        className: 'text-subtext font-semibold',
                                                        children: 'Pull Request:',
                                                      }),
                                                      e.jsxs('p', {
                                                        className:
                                                          'text-maintext font-mono mt-0.5 flex items-center gap-1',
                                                        children: [
                                                          e.jsx(We, {
                                                            className: 'w-3 h-3 text-primary',
                                                          }),
                                                          ' ',
                                                          l.pullRequest,
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                              ],
                                            }),
                                          ],
                                        }),
                                    ],
                                  }),
                                $ === 'timeline' &&
                                  e.jsxs('div', {
                                    className: 'space-y-6',
                                    children: [
                                      e.jsxs('div', {
                                        className: 'space-y-4',
                                        children: [
                                          e.jsx('h4', {
                                            className:
                                              'text-[10px] font-black text-subtext uppercase tracking-widest',
                                            children: 'Incident Event Timeline',
                                          }),
                                          e.jsx('div', {
                                            className:
                                              'relative border-l border-white/10 pl-5 ml-2.5 space-y-6',
                                            children:
                                              (ze = l.timeline) == null
                                                ? void 0
                                                : ze.map((t, i) =>
                                                    e.jsxs(
                                                      'div',
                                                      {
                                                        className: 'relative',
                                                        children: [
                                                          e.jsx('div', {
                                                            className:
                                                              'absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-[#0b0e14] border-2 border-primary flex items-center justify-center',
                                                          }),
                                                          e.jsxs('div', {
                                                            className: 'space-y-1',
                                                            children: [
                                                              e.jsxs('div', {
                                                                className:
                                                                  'flex items-center gap-2 flex-wrap',
                                                                children: [
                                                                  e.jsx('span', {
                                                                    className:
                                                                      'text-xs font-bold text-maintext',
                                                                    children: t.state,
                                                                  }),
                                                                  e.jsx('span', {
                                                                    className:
                                                                      'text-[10px] text-subtext font-mono',
                                                                    children: ke(t.timestamp),
                                                                  }),
                                                                ],
                                                              }),
                                                              e.jsx('p', {
                                                                className:
                                                                  'text-xs text-subtext/75',
                                                                children: t.notes,
                                                              }),
                                                            ],
                                                          }),
                                                        ],
                                                      },
                                                      i
                                                    )
                                                  ),
                                          }),
                                        ],
                                      }),
                                      e.jsxs('div', {
                                        className: 'space-y-3 pt-4 border-t border-white/5',
                                        children: [
                                          e.jsx('h4', {
                                            className:
                                              'text-[10px] font-black text-subtext uppercase tracking-widest',
                                            children: 'Activity Audit Log',
                                          }),
                                          e.jsx('div', {
                                            className:
                                              'space-y-2 max-h-[250px] overflow-y-auto custom-scrollbar',
                                            children:
                                              (Pe = l.auditLog) == null
                                                ? void 0
                                                : Pe.map((t, i) =>
                                                    e.jsxs(
                                                      'div',
                                                      {
                                                        className:
                                                          'bg-white/5 rounded-lg p-2.5 border border-white/5 text-[11px] space-y-1',
                                                        children: [
                                                          e.jsxs('div', {
                                                            className:
                                                              'flex justify-between items-center text-[10px] text-subtext font-mono',
                                                            children: [
                                                              e.jsx('span', {
                                                                className: 'font-bold text-primary',
                                                                children: t.action,
                                                              }),
                                                              e.jsx('span', {
                                                                children: ke(t.timestamp),
                                                              }),
                                                            ],
                                                          }),
                                                          e.jsx('p', {
                                                            className:
                                                              'text-maintext font-semibold',
                                                            children: t.details,
                                                          }),
                                                          e.jsxs('p', {
                                                            className: 'text-[9px] text-subtext/60',
                                                            children: ['Updated by: ', t.user],
                                                          }),
                                                        ],
                                                      },
                                                      i
                                                    )
                                                  ),
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                $ === 'replay' &&
                                  e.jsxs('div', {
                                    className: 'grid grid-cols-1 md:grid-cols-2 gap-4 h-full',
                                    children: [
                                      e.jsxs('div', {
                                        className: 'space-y-3 border-r border-white/5 pr-4',
                                        children: [
                                          e.jsx('h4', {
                                            className:
                                              'text-[10px] font-black text-subtext uppercase tracking-widest',
                                            children: 'Select Affected Session',
                                          }),
                                          e.jsx('div', {
                                            className:
                                              'space-y-2 max-h-[350px] overflow-y-auto custom-scrollbar',
                                            children:
                                              ((Ue = l.affectedSessions) == null
                                                ? void 0
                                                : Ue.length) === 0
                                                ? e.jsx('p', {
                                                    className: 'text-xs text-subtext italic',
                                                    children: 'No user session ID tracked.',
                                                  })
                                                : l.affectedSessions.map((t, i) =>
                                                    e.jsxs(
                                                      'button',
                                                      {
                                                        onClick: () => ot(t),
                                                        className: `w-full text-left p-3 rounded-xl border transition-all ${pe === t ? 'bg-primary/10 border-primary/40 text-primary' : 'bg-white/5 border-white/10 text-subtext hover:border-white/20 hover:text-maintext'}`,
                                                        children: [
                                                          e.jsxs('div', {
                                                            className:
                                                              'flex items-center justify-between text-[10px] mb-1 font-mono font-bold',
                                                            children: [
                                                              e.jsxs('span', {
                                                                children: ['Session ', i + 1],
                                                              }),
                                                              e.jsxs('span', {
                                                                className:
                                                                  'flex items-center gap-1 text-primary',
                                                                children: [
                                                                  e.jsx(Ve, {
                                                                    className: 'w-3 h-3',
                                                                  }),
                                                                  ' Replay',
                                                                ],
                                                              }),
                                                            ],
                                                          }),
                                                          e.jsx('p', {
                                                            className:
                                                              'truncate text-xs font-semibold select-all',
                                                            children: t,
                                                          }),
                                                        ],
                                                      },
                                                      i
                                                    )
                                                  ),
                                          }),
                                        ],
                                      }),
                                      e.jsx('div', {
                                        className: 'space-y-4',
                                        children: he
                                          ? e.jsxs('div', {
                                              className:
                                                'flex flex-col items-center justify-center py-20 gap-2',
                                              children: [
                                                e.jsx(J, {
                                                  className: 'w-6 h-6 text-primary animate-spin',
                                                }),
                                                e.jsx('p', {
                                                  className: 'text-subtext',
                                                  children:
                                                    'Loading replay logs & conversation records...',
                                                }),
                                              ],
                                            })
                                          : y
                                            ? e.jsxs('div', {
                                                className: 'space-y-4 flex flex-col h-full',
                                                children: [
                                                  y.userInfo &&
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex items-center gap-2.5 p-3 bg-primary/10 border border-primary/20 rounded-xl',
                                                      children: [
                                                        e.jsx('div', {
                                                          className:
                                                            'w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border border-primary/30 shrink-0',
                                                          children: y.userInfo.avatar
                                                            ? e.jsx('img', {
                                                                src: y.userInfo.avatar,
                                                                alt: 'U',
                                                                className:
                                                                  'w-full h-full object-cover',
                                                              })
                                                            : e.jsx(fe, {
                                                                className: 'w-4 h-4 text-primary',
                                                              }),
                                                        }),
                                                        e.jsxs('div', {
                                                          className: 'min-w-0',
                                                          children: [
                                                            e.jsx('p', {
                                                              className:
                                                                'font-bold text-maintext text-xs leading-none',
                                                              children: y.userInfo.name,
                                                            }),
                                                            e.jsx('p', {
                                                              className:
                                                                'text-[10px] text-subtext leading-none mt-1.5',
                                                              children: y.userInfo.email,
                                                            }),
                                                          ],
                                                        }),
                                                      ],
                                                    }),
                                                  e.jsxs('div', {
                                                    className:
                                                      'space-y-2 flex-1 flex flex-col min-h-[220px]',
                                                    children: [
                                                      e.jsxs('h4', {
                                                        className:
                                                          'text-[10px] font-black text-subtext uppercase tracking-widest flex items-center gap-1.5',
                                                        children: [
                                                          e.jsx(it, { className: 'w-3.5 h-3.5' }),
                                                          ' Replay: Chat Conversation',
                                                        ],
                                                      }),
                                                      e.jsx('div', {
                                                        className:
                                                          'bg-black/20 border border-white/10 rounded-xl p-3 flex-1 overflow-y-auto max-h-[220px] custom-scrollbar space-y-2',
                                                        children:
                                                          y.conversation.length === 0
                                                            ? e.jsx('p', {
                                                                className:
                                                                  'text-xs text-subtext italic text-center py-8',
                                                                children:
                                                                  'No chat messages in this session (API/Guest call only).',
                                                              })
                                                            : y.conversation.map((t, i) => {
                                                                const x =
                                                                  t.role === 'model' ||
                                                                  t.role === 'assistant';
                                                                return e.jsxs(
                                                                  'div',
                                                                  {
                                                                    className: `flex flex-col max-w-[85%] ${x ? 'self-start' : 'self-end ml-auto'}`,
                                                                    children: [
                                                                      e.jsx('span', {
                                                                        className: `text-[9px] uppercase font-bold tracking-wider mb-0.5 ${x ? 'text-primary/70' : 'text-subtext/70'}`,
                                                                        children: x
                                                                          ? 'AISA AI'
                                                                          : 'User',
                                                                      }),
                                                                      e.jsx('div', {
                                                                        className: `p-2 rounded-xl text-[11px] ${x ? 'bg-white/5 border border-white/5 text-maintext' : 'bg-primary text-white'}`,
                                                                        children: t.content,
                                                                      }),
                                                                    ],
                                                                  },
                                                                  i
                                                                );
                                                              }),
                                                      }),
                                                    ],
                                                  }),
                                                  ((Be =
                                                    (_e = y.occurrences) == null
                                                      ? void 0
                                                      : _e[0]) == null
                                                    ? void 0
                                                    : Be.breadcrumbs) &&
                                                    y.occurrences[0].breadcrumbs.length > 0 &&
                                                    e.jsxs('div', {
                                                      className: 'space-y-2',
                                                      children: [
                                                        e.jsx('h4', {
                                                          className:
                                                            'text-[10px] font-black text-subtext uppercase tracking-widest',
                                                          children: 'User Journey Sequence',
                                                        }),
                                                        e.jsx('div', {
                                                          className:
                                                            'space-y-1.5 max-h-[140px] overflow-y-auto custom-scrollbar font-mono text-[9.5px]',
                                                          children:
                                                            y.occurrences[0].breadcrumbs.map(
                                                              (t, i) =>
                                                                e.jsxs(
                                                                  'div',
                                                                  {
                                                                    className:
                                                                      'flex items-start gap-2 bg-white/5 p-2 rounded-lg border border-white/5 text-subtext',
                                                                    children: [
                                                                      e.jsx('span', {
                                                                        className:
                                                                          'font-bold text-primary text-[8px] uppercase tracking-wider',
                                                                        children: t.category,
                                                                      }),
                                                                      e.jsxs('div', {
                                                                        className: 'flex-1 min-w-0',
                                                                        children: [
                                                                          e.jsx('p', {
                                                                            className:
                                                                              'text-maintext font-semibold truncate',
                                                                            children: t.message,
                                                                          }),
                                                                          t.data &&
                                                                            Object.keys(t.data)
                                                                              .length > 0 &&
                                                                            e.jsx('p', {
                                                                              className:
                                                                                'text-[8px] opacity-60 truncate',
                                                                              children:
                                                                                JSON.stringify(
                                                                                  t.data
                                                                                ),
                                                                            }),
                                                                        ],
                                                                      }),
                                                                      e.jsx('span', {
                                                                        className:
                                                                          'opacity-45 text-[8px] font-light',
                                                                        children: new Date(
                                                                          t.timestamp
                                                                        ).toLocaleTimeString(),
                                                                      }),
                                                                    ],
                                                                  },
                                                                  i
                                                                )
                                                            ),
                                                        }),
                                                      ],
                                                    }),
                                                ],
                                              })
                                            : e.jsx('div', {
                                                className:
                                                  'h-full border border-dashed border-white/10 rounded-xl flex items-center justify-center p-8 text-center text-subtext italic',
                                                children:
                                                  'Select a session on the left to inspect conversation history and journey breadcrumbs.',
                                              }),
                                      }),
                                    ],
                                  }),
                              ],
                            }),
                          ],
                        })
                      : null,
                }),
              ],
            }),
        }),
        e.jsx(oe, {
          children:
            be &&
            e.jsx('div', {
              className:
                'fixed inset-0 z-[2060] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4',
              children: e.jsxs(j.div, {
                initial: { scale: 0.95, opacity: 0 },
                animate: { scale: 1, opacity: 1 },
                exit: { scale: 0.95, opacity: 0 },
                className:
                  'bg-zinc-900 border border-white/10 rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl text-xs',
                children: [
                  e.jsxs('div', {
                    className: 'flex items-center justify-between',
                    children: [
                      e.jsxs('h3', {
                        className: 'text-sm font-bold text-maintext flex items-center gap-1.5',
                        children: [
                          e.jsx(fe, { className: 'w-4 h-4 text-primary' }),
                          ' Assign Developer',
                        ],
                      }),
                      e.jsx('button', {
                        onClick: () => z(!1),
                        className: 'text-subtext hover:text-maintext',
                        children: e.jsx(ne, { size: 16 }),
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'space-y-1.5',
                    children: [
                      e.jsx('label', {
                        className: 'text-[10px] font-bold text-subtext uppercase tracking-wider',
                        children: 'Developer Name',
                      }),
                      e.jsx('input', {
                        type: 'text',
                        placeholder: 'e.g. Saksham (Lead Dev)',
                        value: U,
                        onChange: t => ie(t.target.value),
                        className:
                          'w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs outline-none focus:border-primary/50 text-maintext',
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'flex gap-2 justify-end pt-2',
                    children: [
                      e.jsx('button', {
                        onClick: () => z(!1),
                        className: 'px-4 py-2 text-subtext hover:text-maintext font-bold',
                        children: 'Cancel',
                      }),
                      e.jsx('button', {
                        onClick: A,
                        className:
                          'px-5 py-2 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20',
                        children: 'Assign',
                      }),
                    ],
                  }),
                ],
              }),
            }),
        }),
        e.jsx(oe, {
          children:
            ue &&
            e.jsx('div', {
              className:
                'fixed inset-0 z-[2060] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4',
              children: e.jsxs(j.div, {
                initial: { scale: 0.95, opacity: 0 },
                animate: { scale: 1, opacity: 1 },
                exit: { scale: 0.95, opacity: 0 },
                className:
                  'bg-zinc-900 border border-white/10 rounded-2xl p-6 max-w-lg w-full space-y-4 shadow-2xl text-xs overflow-y-auto max-h-[85vh] custom-scrollbar',
                children: [
                  e.jsxs('div', {
                    className: 'flex items-center justify-between',
                    children: [
                      e.jsxs('h3', {
                        className: 'text-sm font-bold text-maintext flex items-center gap-1.5',
                        children: [
                          e.jsx(ge, { className: 'w-4 h-4 text-emerald-400' }),
                          ' Resolve Workflow Checklist',
                        ],
                      }),
                      e.jsx('button', {
                        onClick: () => P(!1),
                        className: 'text-subtext hover:text-maintext',
                        children: e.jsx(ne, { size: 16 }),
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'grid grid-cols-1 sm:grid-cols-2 gap-4',
                    children: [
                      e.jsxs('div', {
                        className: 'space-y-1.5',
                        children: [
                          e.jsx('label', {
                            className:
                              'text-[10px] font-bold text-subtext uppercase tracking-wider',
                            children: 'Root Cause *',
                          }),
                          e.jsx('input', {
                            type: 'text',
                            placeholder: 'e.g. Unhandled Null Pointer Exception',
                            value: p.rootCause,
                            onChange: t => C({ ...p, rootCause: t.target.value }),
                            className:
                              'w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs outline-none focus:border-primary/50 text-maintext',
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'space-y-1.5',
                        children: [
                          e.jsx('label', {
                            className:
                              'text-[10px] font-bold text-subtext uppercase tracking-wider',
                            children: 'Resolution Summary *',
                          }),
                          e.jsx('input', {
                            type: 'text',
                            placeholder: 'e.g. Added optional chaining check',
                            value: p.resolutionSummary,
                            onChange: t => C({ ...p, resolutionSummary: t.target.value }),
                            className:
                              'w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs outline-none focus:border-primary/50 text-maintext',
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'space-y-1.5',
                        children: [
                          e.jsxs('label', {
                            className:
                              'text-[10px] font-bold text-subtext uppercase tracking-wider flex items-center gap-1',
                            children: [e.jsx(Je, { className: 'w-3.5 h-3.5' }), ' Commit Hash'],
                          }),
                          e.jsx('input', {
                            type: 'text',
                            placeholder: 'e.g. a7f3b58c',
                            value: p.commitHash,
                            onChange: t => C({ ...p, commitHash: t.target.value }),
                            className:
                              'w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs outline-none focus:border-primary/50 text-maintext font-mono',
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'space-y-1.5',
                        children: [
                          e.jsxs('label', {
                            className:
                              'text-[10px] font-bold text-subtext uppercase tracking-wider flex items-center gap-1',
                            children: [e.jsx(We, { className: 'w-3.5 h-3.5' }), ' Pull Request'],
                          }),
                          e.jsx('input', {
                            type: 'text',
                            placeholder: 'e.g. #318',
                            value: p.pullRequest,
                            onChange: t => C({ ...p, pullRequest: t.target.value }),
                            className:
                              'w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs outline-none focus:border-primary/50 text-maintext font-mono',
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'space-y-1.5',
                        children: [
                          e.jsx('label', {
                            className:
                              'text-[10px] font-bold text-subtext uppercase tracking-wider',
                            children: 'Release Version',
                          }),
                          e.jsx('input', {
                            type: 'text',
                            placeholder: 'e.g. 1.0.2',
                            value: p.releaseVersion,
                            onChange: t => C({ ...p, releaseVersion: t.target.value }),
                            className:
                              'w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs outline-none focus:border-primary/50 text-maintext',
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'space-y-1.5',
                    children: [
                      e.jsx('label', {
                        className: 'text-[10px] font-bold text-subtext uppercase tracking-wider',
                        children: 'Resolution Notes & Extra Info',
                      }),
                      e.jsx('textarea', {
                        rows: 3,
                        placeholder: 'Write extra debugging notes or resolution details here...',
                        value: p.notes,
                        onChange: t => C({ ...p, notes: t.target.value }),
                        className:
                          'w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs outline-none focus:border-primary/50 text-maintext resize-none',
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'flex gap-2 justify-end pt-2',
                    children: [
                      e.jsx('button', {
                        onClick: () => P(!1),
                        className: 'px-4 py-2 text-subtext hover:text-maintext font-bold',
                        children: 'Cancel',
                      }),
                      e.jsx('button', {
                        onClick: K,
                        className:
                          'px-6 py-2 bg-emerald-500 text-white rounded-xl font-bold shadow-lg shadow-emerald-500/20',
                        children: 'Mark Resolved',
                      }),
                    ],
                  }),
                ],
              }),
            }),
        }),
      ],
    });
  },
  Mt = () => {
    var me, $, se, pe, ae, y, re, he, le, be, z, ue, P, U, ie, p, C;
    const [r, d] = n.useState('usage'),
      [s, W] = n.useState(null),
      [u, _] = n.useState(!0),
      [o, S] = n.useState('7d'),
      [N, R] = n.useState(!1),
      [h, X] = n.useState(null),
      [B, Y] = n.useState(null),
      [m, H] = n.useState(null),
      [G, Q] = n.useState(!1),
      [O, q] = n.useState(!1),
      [T, ye] = n.useState(null),
      L = xt.useRef({}),
      [ce, Z] = n.useState(null),
      [Me, M] = n.useState(!1),
      we = n.useCallback(a => {
        (navigator.clipboard.writeText(a || ''), M(!0), setTimeout(() => M(!1), 2e3));
      }, []),
      E = async (a = !1) => {
        if (!(!a && s && h && Date.now() - h < 180 * 1e3)) {
          a ? R(!0) : _(!0);
          try {
            const c = await I.getAdminAnalytics(o);
            (W(c.analytics), X(Date.now()));
          } catch (c) {
            (console.error('Analytics fetch failed:', c), f.error('Failed to load analytics'));
          } finally {
            (_(!1), R(!1));
          }
        }
      },
      ee = async (a, c = null) => {
        const b = `${a}:${o}:${c || ''}`;
        (Y(a), ye(c), q(!0));
        const A = L.current[b];
        if (A && Date.now() - A.fetchedAt < 180 * 1e3) {
          H(A.data);
          return;
        }
        (Q(!0), H(null));
        try {
          const K = await I.getAdminErrorDrillDown(a, o, c || '');
          (H(K.drillDown), (L.current[b] = { data: K.drillDown, fetchedAt: Date.now() }));
        } catch (K) {
          (console.error('Drill-down fetch failed:', K), f.error('Failed to load error details'));
        } finally {
          Q(!1);
        }
      };
    (n.useEffect(
      () => (
        O ? (document.body.style.overflow = 'hidden') : (document.body.style.overflow = ''),
        () => {
          document.body.style.overflow = '';
        }
      ),
      [O]
    ),
      n.useEffect(() => {
        ((L.current = {}), E());
      }, [o]));
    const k = a => {
        if (!a) return null;
        const c = Math.floor((Date.now() - a) / 1e3);
        return c < 60
          ? 'just now'
          : c < 3600
            ? `${Math.floor(c / 60)} min ago`
            : `${Math.floor(c / 3600)}h ago`;
      },
      ve = {
        NORMAL_CHAT: 'AI Chat',
        LEGAL_TOOLKIT: 'Legal Toolkit',
        IMAGE_GENERATION: 'Image Generation',
        VIDEO_GENERATION: 'Video Generation',
        IMAGE_EDIT: 'Image Edit',
        AUDIO_CONVERT: 'Audio Convert',
        DOCUMENT_CONVERT: 'Document Convert',
        CODE_WRITER: 'Code Writer',
        CASHFLOW: 'Cashflow',
        RAG: 'RAG / Knowledge',
      },
      de = [
        '#6C63FF',
        '#FF6584',
        '#43D9B2',
        '#FFB347',
        '#4FC3F7',
        '#E57373',
        '#81C784',
        '#FFD54F',
        '#BA68C8',
        '#4DB6AC',
      ],
      D = a => ve[a] || a || 'Unknown',
      xe =
        (($ = (me = s == null ? void 0 : s.modeUsage) == null ? void 0 : me[0]) == null
          ? void 0
          : $.count) || 1,
      te =
        ((pe = (se = s == null ? void 0 : s.errorByMode) == null ? void 0 : se[0]) == null
          ? void 0
          : pe.errorCount) || 1;
    if (u)
      return e.jsxs('div', {
        className: 'flex flex-col items-center justify-center py-24 gap-4',
        children: [
          e.jsx(J, { className: 'w-8 h-8 text-primary animate-spin' }),
          e.jsx('p', { className: 'text-subtext text-sm', children: 'Loading analytics...' }),
        ],
      });
    const l = e.jsxs('div', {
        className: 'space-y-6',
        children: [
          e.jsxs('div', {
            className: 'flex items-center justify-between flex-wrap gap-3',
            children: [
              e.jsxs('div', {
                children: [
                  e.jsxs('h2', {
                    className: 'text-lg font-black text-maintext flex items-center gap-2',
                    children: [
                      e.jsx(jt, { className: 'w-5 h-5 text-primary' }),
                      ' Analytics Overview',
                    ],
                  }),
                  e.jsx('p', {
                    className: 'text-xs text-subtext mt-0.5',
                    children: 'Error rates, card usage & trends',
                  }),
                ],
              }),
              e.jsxs('div', {
                className: 'flex items-center gap-2',
                children: [
                  e.jsx('div', {
                    className:
                      'flex gap-1 bg-white/10 dark:bg-white/5 rounded-xl p-1 border border-white/20',
                    children: ['24h', '7d', '30d', '90d'].map(a =>
                      e.jsx(
                        'button',
                        {
                          onClick: () => S(a),
                          className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${o === a ? 'bg-primary text-white shadow-md' : 'text-subtext hover:text-maintext hover:bg-white/10'}`,
                          children: a,
                        },
                        a
                      )
                    ),
                  }),
                  h &&
                    e.jsxs('span', {
                      className: 'text-[10px] text-subtext/60 hidden sm:block',
                      children: ['Updated ', k(h)],
                    }),
                  e.jsx('button', {
                    onClick: () => E(!0),
                    disabled: N,
                    className:
                      'p-2 rounded-lg hover:bg-primary/10 text-primary transition-all disabled:opacity-50',
                    title: 'Force refresh (bypass cache)',
                    children: e.jsx(J, { className: `w-4 h-4 ${N ? 'animate-spin' : ''}` }),
                  }),
                ],
              }),
            ],
          }),
          e.jsxs('div', {
            className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3',
            children: [
              e.jsxs(j.div, {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0 },
                className:
                  'bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-2xl p-5 group hover:border-primary/30 transition-all',
                children: [
                  e.jsx('div', {
                    className: 'flex items-center justify-between mb-3',
                    children: e.jsx('div', {
                      className:
                        'w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center',
                      children: e.jsx(Nt, { className: 'w-5 h-5 text-primary' }),
                    }),
                  }),
                  e.jsx('p', {
                    className: 'text-2xl font-black text-maintext',
                    children:
                      ((ae = s == null ? void 0 : s.summary) == null ? void 0 : ae.totalSessions) ??
                      0,
                  }),
                  e.jsx('p', {
                    className: 'text-xs font-semibold text-subtext uppercase tracking-wider mt-1',
                    children: 'Total Sessions',
                  }),
                ],
              }),
              e.jsxs(j.div, {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.05 },
                className:
                  'bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-2xl p-5 group hover:border-red-500/30 transition-all',
                children: [
                  e.jsxs('div', {
                    className: 'flex items-center justify-between mb-3',
                    children: [
                      e.jsx('div', {
                        className:
                          'w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center',
                        children: e.jsx(je, { className: 'w-5 h-5 text-red-400' }),
                      }),
                      ((y = s == null ? void 0 : s.summary) == null ? void 0 : y.errorRate) > 0 &&
                        e.jsxs('span', {
                          className:
                            'text-[10px] font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded-lg border border-red-500/20',
                          children: [s.summary.errorRate, '% rate'],
                        }),
                    ],
                  }),
                  e.jsx('p', {
                    className: 'text-2xl font-black text-maintext',
                    children:
                      ((re = s == null ? void 0 : s.summary) == null ? void 0 : re.totalErrors) ??
                      0,
                  }),
                  e.jsx('p', {
                    className: 'text-xs font-semibold text-subtext uppercase tracking-wider mt-1',
                    children: 'Total Errors',
                  }),
                ],
              }),
              e.jsxs(j.div, {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.1 },
                className:
                  'bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-2xl p-5 group hover:border-emerald-500/30 transition-all',
                children: [
                  e.jsx('div', {
                    className: 'flex items-center justify-between mb-3',
                    children: e.jsx('div', {
                      className:
                        'w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center',
                      children: e.jsx(Te, { className: 'w-5 h-5 text-emerald-400' }),
                    }),
                  }),
                  e.jsx('p', {
                    className: 'text-2xl font-black text-maintext',
                    children:
                      ((he = s == null ? void 0 : s.summary) == null ? void 0 : he.apiHits) ?? 0,
                  }),
                  e.jsx('p', {
                    className: 'text-xs font-semibold text-subtext uppercase tracking-wider mt-1',
                    children: 'Backend API Hits',
                  }),
                ],
              }),
              e.jsxs(j.div, {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.15 },
                className:
                  'bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-2xl p-5 group hover:border-primary/30 transition-all',
                children: [
                  e.jsx('div', {
                    className: 'flex items-center justify-between mb-3',
                    children: e.jsx('div', {
                      className:
                        'w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center',
                      children: e.jsx(at, { className: 'w-5 h-5 text-primary' }),
                    }),
                  }),
                  e.jsxs('p', {
                    className: 'text-2xl font-black text-maintext',
                    children: [
                      (
                        ((le = s == null ? void 0 : s.summary) == null ? void 0 : le.avgLatency) ??
                        0
                      ).toFixed(0),
                      'ms',
                    ],
                  }),
                  e.jsx('p', {
                    className: 'text-xs font-semibold text-subtext uppercase tracking-wider mt-1',
                    children: 'Avg Response Latency',
                  }),
                ],
              }),
            ],
          }),
          e.jsxs('div', {
            className: 'grid grid-cols-1 lg:grid-cols-2 gap-6',
            children: [
              e.jsx(He, {
                title: 'Feature Usage Share',
                children: e.jsx('div', {
                  className: 'space-y-4',
                  children:
                    !(s != null && s.modeUsage) || s.modeUsage.length === 0
                      ? e.jsx('p', {
                          className: 'text-center py-12 text-subtext text-sm',
                          children: 'No usage data found.',
                        })
                      : s.modeUsage.map((a, c) => {
                          const b = xe > 0 ? (a.count / xe) * 100 : 0,
                            A = de[c % de.length];
                          return e.jsxs(
                            'div',
                            {
                              className: 'space-y-1',
                              children: [
                                e.jsxs('div', {
                                  className: 'flex justify-between items-center text-xs',
                                  children: [
                                    e.jsxs('span', {
                                      className: 'font-bold text-maintext flex items-center gap-2',
                                      children: [
                                        e.jsx('span', {
                                          className: 'w-2 h-2 rounded-full shrink-0',
                                          style: { backgroundColor: A },
                                        }),
                                        D(a._id),
                                      ],
                                    }),
                                    e.jsxs('span', {
                                      className: 'text-subtext font-mono font-bold',
                                      children: [a.count, ' sessions'],
                                    }),
                                  ],
                                }),
                                e.jsx('div', {
                                  className:
                                    'w-full bg-white/10 dark:bg-black/20 rounded-full h-2 overflow-hidden border border-white/5',
                                  children: e.jsx(j.div, {
                                    initial: { width: 0 },
                                    animate: { width: `${b}%` },
                                    transition: { duration: 0.5, delay: c * 0.05 },
                                    className: 'h-full rounded-full',
                                    style: { backgroundColor: A },
                                  }),
                                }),
                              ],
                            },
                            a._id
                          );
                        }),
                }),
              }),
              e.jsx(He, {
                title: 'Errors by Sub-Tool (Click to inspect)',
                action:
                  s != null && s.errorByMode && s.errorByMode.length > 0
                    ? e.jsx('button', {
                        onClick: async () => {
                          try {
                            (f.loading('Resolving all active errors...', { id: 'resolve-all' }),
                              await I.resolveAllIncidents(),
                              f.success('All active errors marked as Resolved!', {
                                id: 'resolve-all',
                              }),
                              E(!0));
                          } catch {
                            f.error('Failed to resolve errors', { id: 'resolve-all' });
                          }
                        },
                        className:
                          'px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-xs font-bold transition-all',
                        children: 'Resolve All Errors',
                      })
                    : null,
                children: e.jsx('div', {
                  className: 'space-y-3',
                  children:
                    !(s != null && s.errorByMode) || s.errorByMode.length === 0
                      ? e.jsx('p', {
                          className: 'text-center py-12 text-emerald-500 font-semibold text-sm',
                          children: 'No errors detected! Clean sheet 🚀',
                        })
                      : s.errorByMode.map((a, c) => {
                          const b = te > 0 ? (a.errorCount / te) * 100 : 0;
                          return e.jsxs(
                            j.button,
                            {
                              whileHover: { scale: 1.01 },
                              whileTap: { scale: 0.99 },
                              onClick: () => ee(a._id),
                              className:
                                'w-full text-left p-3.5 bg-white/20 dark:bg-white/5 hover:bg-red-500/5 dark:hover:bg-red-500/5 rounded-2xl border border-white/10 hover:border-red-500/30 transition-all flex flex-col gap-1.5',
                              children: [
                                e.jsxs('div', {
                                  className: 'flex justify-between items-center text-xs w-full',
                                  children: [
                                    e.jsx('span', {
                                      className: 'font-bold text-maintext',
                                      children: D(a._id),
                                    }),
                                    e.jsxs('span', {
                                      className:
                                        'text-red-400 font-bold bg-red-400/10 px-2 py-0.5 rounded-lg border border-red-500/15',
                                      children: [a.errorCount, ' errors'],
                                    }),
                                  ],
                                }),
                                e.jsx('div', {
                                  className:
                                    'w-full bg-white/10 dark:bg-black/20 rounded-full h-1.5 overflow-hidden',
                                  children: e.jsx(j.div, {
                                    initial: { width: 0 },
                                    animate: { width: `${b}%` },
                                    className: 'bg-red-400 h-full rounded-full',
                                  }),
                                }),
                              ],
                            },
                            a._id
                          );
                        }),
                }),
              }),
            ],
          }),
        ],
      }),
      F =
        ((z = (be = m == null ? void 0 : m.patterns) == null ? void 0 : be[0]) == null
          ? void 0
          : z.count) || 1,
      V =
        ((P = (ue = m == null ? void 0 : m.dailyErrors) == null ? void 0 : ue[0]) == null
          ? void 0
          : P.errorCount) || 1;
    return e.jsxs('div', {
      className: 'relative space-y-6',
      children: [
        e.jsx('style', {
          dangerouslySetInnerHTML: {
            __html: `
                .custom-drawer-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-drawer-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-drawer-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.15);
                    border-radius: 999px;
                }
                .custom-drawer-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(255, 255, 255, 0.3);
                }
            `,
          },
        }),
        e.jsxs('div', {
          className:
            'flex bg-white/10 dark:bg-black/25 p-1 rounded-xl border border-white/10 self-start max-w-sm gap-1',
          children: [
            e.jsxs('button', {
              onClick: () => d('usage'),
              className: `flex-1 px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center justify-center gap-1.5 ${r === 'usage' ? 'bg-primary text-white shadow-md' : 'text-subtext hover:text-maintext'}`,
              children: [e.jsx(Ze, { className: 'w-3.5 h-3.5' }), ' Usage & Latency'],
            }),
            e.jsxs('button', {
              onClick: () => d('incidents'),
              className: `flex-1 px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center justify-center gap-2 ${r === 'incidents' ? 'bg-primary text-white shadow-md' : 'text-subtext hover:text-maintext'}`,
              children: [
                e.jsx(je, { className: 'w-3.5 h-3.5 text-orange-400' }),
                ' Incident Monitoring',
                e.jsx('span', { className: 'w-2 h-2 bg-orange-400 rounded-full animate-pulse' }),
              ],
            }),
          ],
        }),
        r === 'usage'
          ? e.jsxs(e.Fragment, {
              children: [
                l,
                e.jsx(oe, {
                  children:
                    O &&
                    e.jsxs(e.Fragment, {
                      children: [
                        e.jsx(j.div, {
                          initial: { opacity: 0 },
                          animate: { opacity: 0.5 },
                          exit: { opacity: 0 },
                          onClick: () => q(!1),
                          className: 'fixed inset-0 z-[2000] bg-black',
                        }),
                        e.jsxs(j.div, {
                          initial: { x: '100%' },
                          animate: { x: 0 },
                          exit: { x: '100%' },
                          transition: { type: 'spring', damping: 26, stiffness: 200 },
                          className:
                            'fixed right-0 top-0 bottom-0 z-[2010] w-full max-w-lg bg-[#0e1117] border-l border-white/10 shadow-2xl flex flex-col',
                          children: [
                            e.jsxs('div', {
                              className:
                                'flex items-center justify-between p-5 border-b border-white/10 bg-white/5',
                              children: [
                                e.jsxs('div', {
                                  children: [
                                    e.jsxs('h3', {
                                      className:
                                        'font-bold text-maintext text-base flex items-center gap-2',
                                      children: [
                                        e.jsx(je, { className: 'w-4 h-4 text-red-400' }),
                                        ' Inspecting Errors:',
                                        ' ',
                                        D(B),
                                      ],
                                    }),
                                    e.jsx('p', {
                                      className: 'text-[11px] text-subtext mt-0.5',
                                      children: T
                                        ? `Filtered by Sub-Tool: ${T}`
                                        : 'Sub-pattern analyzer for the active range',
                                    }),
                                  ],
                                }),
                                e.jsx('button', {
                                  onClick: () => q(!1),
                                  className:
                                    'p-2 rounded-xl hover:bg-white/10 text-subtext hover:text-maintext transition-all',
                                  children: e.jsx(ne, { className: 'w-4 h-4' }),
                                }),
                              ],
                            }),
                            e.jsx('div', {
                              className:
                                'flex-1 overflow-y-auto custom-drawer-scrollbar p-5 space-y-6',
                              children: G
                                ? e.jsxs('div', {
                                    className:
                                      'flex flex-col items-center justify-center py-20 gap-3',
                                    children: [
                                      e.jsx(J, { className: 'w-6 h-6 text-primary animate-spin' }),
                                      e.jsx('p', {
                                        className: 'text-xs text-subtext',
                                        children: 'Parsing error logs & matching patterns...',
                                      }),
                                    ],
                                  })
                                : m
                                  ? e.jsxs(e.Fragment, {
                                      children: [
                                        m.toolStats.length > 0 &&
                                          e.jsxs('div', {
                                            children: [
                                              e.jsxs('h3', {
                                                className:
                                                  'text-sm font-bold text-maintext mb-3 flex items-center justify-between gap-2',
                                                children: [
                                                  e.jsxs('span', {
                                                    className: 'flex items-center gap-2',
                                                    children: [
                                                      e.jsx(Ze, {
                                                        className: 'w-4 h-4 text-primary',
                                                      }),
                                                      ' Errors by Sub-Tool (Click to Filter)',
                                                    ],
                                                  }),
                                                  T &&
                                                    e.jsx('button', {
                                                      onClick: () => ee(B, null),
                                                      className:
                                                        'text-[10px] text-primary hover:underline font-bold',
                                                      children: 'Clear Filter',
                                                    }),
                                                ],
                                              }),
                                              e.jsx('div', {
                                                className: 'space-y-2',
                                                children: m.toolStats.map((a, c) => {
                                                  const b = T === a.tool;
                                                  return e.jsxs(
                                                    'button',
                                                    {
                                                      onClick: () => ee(B, b ? null : a.tool),
                                                      className: `w-full flex items-center justify-between p-3 rounded-xl border transition-all text-left ${b ? 'bg-red-500/10 border-red-500/50 hover:bg-red-500/20' : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'}`,
                                                      children: [
                                                        e.jsx('span', {
                                                          className:
                                                            'text-sm text-maintext font-medium',
                                                          children: a.tool,
                                                        }),
                                                        e.jsxs('span', {
                                                          className: `text-xs font-bold px-2 py-0.5 rounded-lg transition-all ${b ? 'text-red-400 bg-red-500/20' : 'text-red-400 bg-red-400/10'}`,
                                                          children: [a.count, ' errors'],
                                                        }),
                                                      ],
                                                    },
                                                    c
                                                  );
                                                }),
                                              }),
                                            ],
                                          }),
                                        m.patterns.length > 0
                                          ? e.jsxs('div', {
                                              children: [
                                                e.jsxs('h3', {
                                                  className:
                                                    'text-sm font-bold text-maintext mb-3 flex items-center gap-2',
                                                  children: [
                                                    e.jsx(yt, {
                                                      className: 'w-4 h-4 text-primary',
                                                    }),
                                                    ' Error Sub-types & Patterns',
                                                  ],
                                                }),
                                                e.jsx('div', {
                                                  className: 'space-y-2',
                                                  children: m.patterns.map((a, c) =>
                                                    e.jsxs(
                                                      'div',
                                                      {
                                                        className:
                                                          'bg-white/5 border border-white/10 rounded-xl p-3',
                                                        children: [
                                                          e.jsxs('div', {
                                                            className:
                                                              'flex items-center justify-between mb-2',
                                                            children: [
                                                              e.jsxs('div', {
                                                                className:
                                                                  'flex items-center gap-2',
                                                                children: [
                                                                  e.jsx('div', {
                                                                    className:
                                                                      'w-2.5 h-2.5 rounded-full shrink-0',
                                                                    style: {
                                                                      backgroundColor: a.color,
                                                                    },
                                                                  }),
                                                                  e.jsx('span', {
                                                                    className:
                                                                      'text-sm font-semibold text-maintext',
                                                                    children: a.label,
                                                                  }),
                                                                ],
                                                              }),
                                                              e.jsxs('div', {
                                                                className:
                                                                  'flex items-center gap-2 text-xs',
                                                                children: [
                                                                  e.jsxs('span', {
                                                                    className: 'font-bold',
                                                                    style: { color: a.color },
                                                                    children: [a.count, '×'],
                                                                  }),
                                                                  e.jsxs('span', {
                                                                    className: 'text-subtext',
                                                                    children: [
                                                                      a.sessionCount,
                                                                      ' sessions',
                                                                    ],
                                                                  }),
                                                                ],
                                                              }),
                                                            ],
                                                          }),
                                                          e.jsx('div', {
                                                            className:
                                                              'w-full bg-white/10 rounded-full h-1.5 mb-2',
                                                            children: e.jsx(j.div, {
                                                              initial: { width: 0 },
                                                              animate: {
                                                                width: `${Math.round((a.count / F) * 100)}%`,
                                                              },
                                                              style: {
                                                                width: `${Math.round((a.count / F) * 100)}%`,
                                                                backgroundColor: a.color,
                                                              },
                                                              transition: {
                                                                duration: 0.5,
                                                                delay: c * 0.04,
                                                              },
                                                              className: 'h-1.5 rounded-full',
                                                            }),
                                                          }),
                                                          a.samples.length > 0 &&
                                                            e.jsxs('div', {
                                                              className: 'space-y-1 mt-2',
                                                              children: [
                                                                e.jsx('p', {
                                                                  className:
                                                                    'text-[10px] text-subtext uppercase tracking-wider font-bold',
                                                                  children: 'Sample Messages:',
                                                                }),
                                                                a.samples.map((b, A) =>
                                                                  e.jsx(
                                                                    'div',
                                                                    {
                                                                      className:
                                                                        'bg-black/10 dark:bg-black/30 rounded-lg px-3 py-2 text-xs text-subtext font-mono leading-relaxed border border-white/5',
                                                                      children: `"${b.length > 200 ? b.substring(0, 200) + '...' : b}"`,
                                                                    },
                                                                    A
                                                                  )
                                                                ),
                                                              ],
                                                            }),
                                                        ],
                                                      },
                                                      c
                                                    )
                                                  ),
                                                }),
                                              ],
                                            })
                                          : e.jsx('div', {
                                              className:
                                                'text-center py-6 text-subtext text-xs border border-dashed border-white/10 rounded-xl',
                                              children:
                                                'No specific patterns matched for this sub-tool.',
                                            }),
                                        m.dailyErrors.length > 0 &&
                                          e.jsxs('div', {
                                            children: [
                                              e.jsxs('h3', {
                                                className:
                                                  'text-sm font-bold text-maintext mb-3 flex items-center gap-2',
                                                children: [
                                                  e.jsx(wt, { className: 'w-4 h-4 text-red-400' }),
                                                  ' Daily Error Trend',
                                                ],
                                              }),
                                              e.jsxs('div', {
                                                className:
                                                  'bg-white/5 border border-white/10 rounded-xl p-4',
                                                children: [
                                                  e.jsx('div', {
                                                    className: 'flex items-end gap-1.5 h-20',
                                                    children: m.dailyErrors.map((a, c) => {
                                                      const b = Math.max(
                                                        4,
                                                        Math.round((a.errorCount / V) * 100)
                                                      );
                                                      return e.jsx(
                                                        'div',
                                                        {
                                                          className:
                                                            'flex flex-col items-center flex-1 gap-1',
                                                          title: `${a._id}: ${a.errorCount} errors`,
                                                          children: e.jsx(j.div, {
                                                            initial: { height: 0 },
                                                            animate: { height: `${b}%` },
                                                            transition: {
                                                              duration: 0.4,
                                                              delay: c * 0.03,
                                                            },
                                                            className:
                                                              'w-full rounded-t-sm bg-gradient-to-t from-red-500 to-red-300',
                                                            style: { height: `${b}%` },
                                                          }),
                                                        },
                                                        c
                                                      );
                                                    }),
                                                  }),
                                                  e.jsxs('div', {
                                                    className:
                                                      'flex justify-between text-[9px] text-subtext mt-1',
                                                    children: [
                                                      e.jsx('span', {
                                                        children:
                                                          (ie =
                                                            (U = m.dailyErrors[0]) == null
                                                              ? void 0
                                                              : U._id) == null
                                                            ? void 0
                                                            : ie.slice(5),
                                                      }),
                                                      e.jsx('span', {
                                                        children:
                                                          (C =
                                                            (p =
                                                              m.dailyErrors[
                                                                m.dailyErrors.length - 1
                                                              ]) == null
                                                              ? void 0
                                                              : p._id) == null
                                                            ? void 0
                                                            : C.slice(5),
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        m.recentSessions.length > 0
                                          ? e.jsxs('div', {
                                              children: [
                                                e.jsxs('h3', {
                                                  className:
                                                    'text-sm font-bold text-maintext mb-3 flex items-center gap-2',
                                                  children: [
                                                    e.jsx(Ae, {
                                                      className: 'w-4 h-4 text-subtext',
                                                    }),
                                                    ' Recent Affected Sessions',
                                                    e.jsx('span', {
                                                      className:
                                                        'ml-auto text-[10px] text-subtext font-normal',
                                                      children: 'Click Inspect to see full details',
                                                    }),
                                                  ],
                                                }),
                                                e.jsx('div', {
                                                  className: 'space-y-2',
                                                  children: m.recentSessions.map((a, c) =>
                                                    e.jsxs(
                                                      'div',
                                                      {
                                                        className:
                                                          'bg-white/5 border border-white/10 rounded-xl p-3 space-y-2 hover:border-white/20 transition-all',
                                                        children: [
                                                          e.jsxs('div', {
                                                            className:
                                                              'flex items-center justify-between flex-wrap gap-2',
                                                            children: [
                                                              e.jsx('div', {
                                                                className:
                                                                  'flex items-center gap-2',
                                                                children: a.user
                                                                  ? e.jsxs('div', {
                                                                      className:
                                                                        'flex items-center gap-1.5',
                                                                      children: [
                                                                        e.jsx('div', {
                                                                          className:
                                                                            'w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0',
                                                                          children: e.jsx(Re, {
                                                                            className:
                                                                              'w-3 h-3 text-primary',
                                                                          }),
                                                                        }),
                                                                        e.jsxs('div', {
                                                                          children: [
                                                                            e.jsx('p', {
                                                                              className:
                                                                                'text-[11px] font-bold text-maintext leading-tight',
                                                                              children: a.user.name,
                                                                            }),
                                                                            e.jsx('p', {
                                                                              className:
                                                                                'text-[9px] text-subtext leading-tight',
                                                                              children:
                                                                                a.user.email,
                                                                            }),
                                                                          ],
                                                                        }),
                                                                      ],
                                                                    })
                                                                  : e.jsxs('span', {
                                                                      className:
                                                                        'text-[10px] font-bold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-lg flex items-center gap-1',
                                                                      children: [
                                                                        e.jsx(Ne, {
                                                                          className: 'w-2.5 h-2.5',
                                                                        }),
                                                                        ' Guest Session',
                                                                      ],
                                                                    }),
                                                              }),
                                                              e.jsxs('div', {
                                                                className:
                                                                  'flex items-center gap-2 text-xs',
                                                                children: [
                                                                  e.jsxs('span', {
                                                                    className:
                                                                      'text-red-400 font-bold bg-red-400/10 px-2 py-0.5 rounded-lg',
                                                                    children: [
                                                                      a.errorCount,
                                                                      ' error',
                                                                      a.errorCount !== 1 ? 's' : '',
                                                                    ],
                                                                  }),
                                                                  e.jsx('span', {
                                                                    className: 'text-subtext',
                                                                    children: a.createdAt
                                                                      ? new Date(
                                                                          a.createdAt
                                                                        ).toLocaleDateString(
                                                                          'en-IN',
                                                                          {
                                                                            day: '2-digit',
                                                                            month: 'short',
                                                                            hour: '2-digit',
                                                                            minute: '2-digit',
                                                                          }
                                                                        )
                                                                      : '-',
                                                                  }),
                                                                ],
                                                              }),
                                                            ],
                                                          }),
                                                          e.jsxs('div', {
                                                            className:
                                                              'flex items-center gap-2 flex-wrap',
                                                            children: [
                                                              e.jsx('span', {
                                                                className:
                                                                  'text-[10px] text-subtext',
                                                                children: e.jsx('span', {
                                                                  className:
                                                                    'text-maintext font-semibold',
                                                                  children: `"${a.sessionTitle || 'Unnamed Session'}"`,
                                                                }),
                                                              }),
                                                              e.jsx('span', {
                                                                className:
                                                                  'text-[9px] text-subtext/60',
                                                                children: '·',
                                                              }),
                                                              e.jsx('span', {
                                                                className:
                                                                  'text-[9px] bg-white/5 border border-white/10 px-1.5 py-0.5 rounded font-mono text-subtext',
                                                                children: a.activeTool || 'General',
                                                              }),
                                                            ],
                                                          }),
                                                          a.topError &&
                                                            e.jsx('p', {
                                                              className:
                                                                'text-[10px] text-red-300/80 bg-red-500/5 border border-red-500/10 rounded-lg px-2.5 py-1.5 font-mono leading-relaxed line-clamp-2',
                                                              children: a.topError,
                                                            }),
                                                          e.jsxs('div', {
                                                            className:
                                                              'flex items-center justify-between flex-wrap gap-2',
                                                            children: [
                                                              e.jsxs('div', {
                                                                className:
                                                                  'flex items-center gap-1.5 flex-wrap',
                                                                children: [
                                                                  a.os &&
                                                                    e.jsxs('span', {
                                                                      className:
                                                                        'text-[9px] bg-white/5 border border-white/5 px-1.5 py-0.5 rounded font-mono text-subtext/70 flex items-center gap-1',
                                                                      children: [
                                                                        e.jsx(Ie, {
                                                                          className: 'w-2.5 h-2.5',
                                                                        }),
                                                                        a.os,
                                                                      ],
                                                                    }),
                                                                  a.browser &&
                                                                    e.jsxs('span', {
                                                                      className:
                                                                        'text-[9px] bg-white/5 border border-white/5 px-1.5 py-0.5 rounded font-mono text-subtext/70 flex items-center gap-1',
                                                                      children: [
                                                                        e.jsx(Ne, {
                                                                          className: 'w-2.5 h-2.5',
                                                                        }),
                                                                        a.browser,
                                                                      ],
                                                                    }),
                                                                  a.statusCode &&
                                                                    e.jsx('span', {
                                                                      className:
                                                                        'text-[9px] bg-orange-500/10 border border-orange-500/10 px-1.5 py-0.5 rounded font-mono text-orange-400',
                                                                      children: a.statusCode,
                                                                    }),
                                                                ],
                                                              }),
                                                              e.jsxs('button', {
                                                                onClick: () => {
                                                                  (Z(a), q(!1));
                                                                },
                                                                className:
                                                                  'flex items-center gap-1 text-[10px] font-bold text-primary bg-primary/10 hover:bg-primary/20 border border-primary/20 px-2.5 py-1 rounded-lg transition-all',
                                                                children: [
                                                                  e.jsx(it, {
                                                                    className: 'w-3 h-3',
                                                                  }),
                                                                  ' Inspect & Resolve',
                                                                ],
                                                              }),
                                                            ],
                                                          }),
                                                        ],
                                                      },
                                                      c
                                                    )
                                                  ),
                                                }),
                                              ],
                                            })
                                          : e.jsx('div', {
                                              className:
                                                'text-center py-6 text-subtext text-xs border border-dashed border-white/10 rounded-xl',
                                              children:
                                                'No recent error sessions found for this sub-tool.',
                                            }),
                                      ],
                                    })
                                  : e.jsx('div', {
                                      className: 'text-center py-16 text-subtext',
                                      children: 'No data available',
                                    }),
                            }),
                          ],
                        }),
                      ],
                    }),
                }),
              ],
            })
          : e.jsx(vt, {}),
        ce && e.jsx(kt, { session: ce, onClose: () => Z(null), copiedStack: Me, onCopyStack: we }),
      ],
    });
  },
  kt = ({ session: r, onClose: d, copiedStack: s, onCopyStack: W }) => {
    const [u, _] = n.useState('error');
    return r
      ? e.jsx(oe, {
          children: e.jsxs('div', {
            className: 'fixed inset-0 z-[3000] flex items-center justify-center p-4',
            style: { perspective: '1000px' },
            children: [
              e.jsx(j.div, {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                onClick: d,
                className: 'absolute inset-0 bg-black/70 backdrop-blur-md',
              }),
              e.jsxs(j.div, {
                initial: { opacity: 0, scale: 0.92, y: 24 },
                animate: { opacity: 1, scale: 1, y: 0 },
                exit: { opacity: 0, scale: 0.92, y: 24 },
                transition: { type: 'spring', damping: 24, stiffness: 200 },
                className:
                  'relative z-10 w-full max-w-4xl max-h-[92vh] min-h-[520px] flex flex-col bg-[#0a0c12] border border-white/10 rounded-2xl shadow-2xl overflow-hidden',
                children: [
                  e.jsxs('div', {
                    className:
                      'flex items-start justify-between p-5 border-b border-white/10 bg-gradient-to-r from-red-950/30 to-transparent shrink-0',
                    children: [
                      e.jsxs('div', {
                        className: 'space-y-1 min-w-0 flex-1 pr-4',
                        children: [
                          e.jsxs('div', {
                            className: 'flex items-center gap-2 flex-wrap',
                            children: [
                              e.jsxs('span', {
                                className:
                                  'flex items-center gap-1.5 text-[10px] font-black text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded-md uppercase tracking-wider',
                                children: [
                                  e.jsx(Xe, { className: 'w-3 h-3' }),
                                  ' Session Error Inspector',
                                ],
                              }),
                              e.jsx('span', {
                                className: 'text-[10px] font-mono text-subtext/60',
                                children: r.sessionId
                                  ? `ID: ${r.sessionId.substring(0, 24)}...`
                                  : 'Guest / No Session',
                              }),
                            ],
                          }),
                          e.jsx('h2', {
                            className: 'text-base font-bold text-maintext leading-tight truncate',
                            children: `"${r.sessionTitle || 'Unnamed Session'}"`,
                          }),
                          e.jsxs('p', {
                            className: 'text-[11px] text-subtext',
                            children: [
                              r.createdAt
                                ? new Date(r.createdAt).toLocaleString('en-IN', {
                                    day: '2-digit',
                                    month: 'short',
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                    second: '2-digit',
                                  })
                                : '—',
                              ' · ',
                              e.jsxs('span', {
                                className: 'text-red-400 font-bold',
                                children: [r.errorCount, ' error', r.errorCount !== 1 ? 's' : ''],
                              }),
                              ' · ',
                              e.jsx('span', {
                                className: 'text-subtext',
                                children: r.activeTool || 'General',
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'flex items-center gap-3 shrink-0',
                        children: [
                          r.user
                            ? e.jsxs('div', {
                                className: 'text-right',
                                children: [
                                  e.jsx('p', {
                                    className: 'text-xs font-bold text-maintext',
                                    children: r.user.name,
                                  }),
                                  e.jsx('p', {
                                    className: 'text-[10px] text-subtext',
                                    children: r.user.email,
                                  }),
                                ],
                              })
                            : e.jsxs('span', {
                                className:
                                  'text-[10px] font-bold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2 py-1 rounded-lg flex items-center gap-1',
                                children: [e.jsx(Ne, { className: 'w-3 h-3' }), ' Guest'],
                              }),
                          e.jsx('button', {
                            onClick: d,
                            className:
                              'p-2 rounded-xl hover:bg-white/10 text-subtext hover:text-maintext transition-all',
                            children: e.jsx(ne, { className: 'w-4 h-4' }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsx('div', {
                    className: 'shrink-0 bg-[#0d1017] border-b border-white/10 px-5 py-3',
                    children: e.jsx('div', {
                      className: 'flex items-center gap-2',
                      children: [
                        {
                          id: 'error',
                          label: 'Error & Stack',
                          Icon: Ce,
                          color: 'text-red-400',
                          activeBg: 'bg-red-500/15 border-red-500/30',
                        },
                        {
                          id: 'conversation',
                          label: 'Conversation',
                          Icon: Ye,
                          color: 'text-blue-400',
                          activeBg: 'bg-blue-500/15 border-blue-500/30',
                        },
                        {
                          id: 'telemetry',
                          label: 'Telemetry',
                          Icon: Ie,
                          color: 'text-emerald-400',
                          activeBg: 'bg-emerald-500/15 border-emerald-500/30',
                        },
                        {
                          id: 'breadcrumbs',
                          label: 'User Journey',
                          Icon: Qe,
                          color: 'text-amber-400',
                          activeBg: 'bg-amber-500/15 border-amber-500/30',
                        },
                      ].map(o =>
                        e.jsxs(
                          'button',
                          {
                            onClick: () => _(o.id),
                            className: `flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${u === o.id ? `${o.activeBg} ${o.color}` : 'border-transparent text-subtext hover:text-maintext hover:bg-white/5'}`,
                            children: [
                              e.jsx(o.Icon, {
                                className: `w-3.5 h-3.5 shrink-0 ${u === o.id ? o.color : 'text-subtext/60'}`,
                              }),
                              e.jsx('span', { className: 'truncate', children: o.label }),
                            ],
                          },
                          o.id
                        )
                      ),
                    }),
                  }),
                  e.jsxs('div', {
                    className: 'flex-1 overflow-y-auto custom-scrollbar p-5 space-y-4',
                    children: [
                      u === 'error' &&
                        e.jsxs('div', {
                          className: 'space-y-4',
                          children: [
                            e.jsxs('div', {
                              className:
                                'bg-red-500/5 border border-red-500/20 rounded-xl p-4 space-y-2',
                              children: [
                                e.jsxs('h4', {
                                  className:
                                    'text-[10px] font-black text-red-400 uppercase tracking-widest flex items-center gap-1.5',
                                  children: [
                                    e.jsx(Ce, { className: 'w-3.5 h-3.5' }),
                                    ' Error Message',
                                  ],
                                }),
                                e.jsx('p', {
                                  className:
                                    'text-sm text-maintext font-mono whitespace-pre-wrap leading-relaxed select-all',
                                  children: r.topError || 'No error message captured.',
                                }),
                              ],
                            }),
                            r.stackTrace
                              ? e.jsxs('div', {
                                  className: 'space-y-2',
                                  children: [
                                    e.jsxs('div', {
                                      className: 'flex items-center justify-between',
                                      children: [
                                        e.jsxs('h4', {
                                          className:
                                            'text-[10px] font-black text-subtext uppercase tracking-widest flex items-center gap-1.5',
                                          children: [
                                            e.jsx(bt, { className: 'w-3.5 h-3.5' }),
                                            ' Full Stack Trace',
                                          ],
                                        }),
                                        e.jsx('button', {
                                          onClick: () => W(r.stackTrace),
                                          className:
                                            'flex items-center gap-1 text-[10px] font-bold text-primary hover:underline transition-all',
                                          children: s
                                            ? e.jsxs(e.Fragment, {
                                                children: [
                                                  e.jsx(rt, {
                                                    className: 'w-3 h-3 text-emerald-400',
                                                  }),
                                                  ' Copied!',
                                                ],
                                              })
                                            : e.jsxs(e.Fragment, {
                                                children: [
                                                  e.jsx(lt, { className: 'w-3 h-3' }),
                                                  ' Copy Stack',
                                                ],
                                              }),
                                        }),
                                      ],
                                    }),
                                    e.jsx('pre', {
                                      className:
                                        'p-4 bg-[#05070a] border border-white/5 rounded-xl font-mono text-[10.5px] leading-relaxed text-subtext/90 overflow-x-auto select-text whitespace-pre max-h-72 overflow-y-auto custom-scrollbar',
                                      children: r.stackTrace,
                                    }),
                                  ],
                                })
                              : e.jsx('div', {
                                  className:
                                    'text-center py-8 text-subtext text-xs border border-dashed border-white/10 rounded-xl',
                                  children:
                                    'No stack trace was captured for this error occurrence.',
                                }),
                            (r.apiRoute || r.statusCode) &&
                              e.jsxs('div', {
                                className:
                                  'flex items-center gap-3 p-3 bg-orange-500/5 border border-orange-500/10 rounded-xl',
                                children: [
                                  e.jsx(ut, { className: 'w-4 h-4 text-orange-400 shrink-0' }),
                                  e.jsxs('div', {
                                    className: 'text-[11px] font-mono',
                                    children: [
                                      r.statusCode &&
                                        e.jsxs('span', {
                                          className: 'text-orange-400 font-bold mr-2',
                                          children: ['[', r.statusCode, ']'],
                                        }),
                                      e.jsx('span', {
                                        className: 'text-maintext',
                                        children: r.apiRoute || 'Unknown route',
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                          ],
                        }),
                      u === 'conversation' &&
                        e.jsx('div', {
                          className: 'space-y-3',
                          children:
                            r.conversation && r.conversation.length > 0
                              ? e.jsxs(e.Fragment, {
                                  children: [
                                    e.jsxs('p', {
                                      className: 'text-[10px] text-subtext italic',
                                      children: [
                                        'Showing last ',
                                        r.conversation.length,
                                        ' messages in this session at the time of error.',
                                      ],
                                    }),
                                    e.jsx('div', {
                                      className: 'space-y-2 flex flex-col',
                                      children: r.conversation.map((o, S) => {
                                        var R;
                                        const N = o.role === 'model' || o.role === 'assistant';
                                        return e.jsxs(
                                          'div',
                                          {
                                            className: `flex flex-col max-w-[85%] ${N ? 'self-start' : 'self-end ml-auto'}`,
                                            children: [
                                              e.jsx('span', {
                                                className: `text-[9px] uppercase font-bold tracking-wider mb-0.5 ${N ? 'text-primary/70' : 'text-subtext/70'}`,
                                                children: N
                                                  ? '🤖 AISA AI'
                                                  : `👤 ${((R = r.user) == null ? void 0 : R.name) || 'User'}`,
                                              }),
                                              e.jsx('div', {
                                                className: `p-2.5 rounded-xl text-xs leading-relaxed ${N ? 'bg-white/5 border border-white/10 text-maintext' : 'bg-primary text-white'}`,
                                                children: o.content,
                                              }),
                                            ],
                                          },
                                          S
                                        );
                                      }),
                                    }),
                                  ],
                                })
                              : e.jsxs('div', {
                                  className:
                                    'text-center py-12 text-subtext text-xs border border-dashed border-white/10 rounded-xl',
                                  children: [
                                    e.jsx(Ye, { className: 'w-8 h-8 mx-auto mb-2 opacity-30' }),
                                    'No conversation messages were recorded in this session.',
                                    e.jsx('p', {
                                      className: 'mt-1 text-[10px] opacity-60',
                                      children:
                                        'This may be a direct API call or guest one-shot request.',
                                    }),
                                  ],
                                }),
                        }),
                      u === 'telemetry' &&
                        e.jsxs('div', {
                          className: 'space-y-4',
                          children: [
                            e.jsx('div', {
                              className: 'grid grid-cols-2 sm:grid-cols-3 gap-3',
                              children: [
                                { label: 'Operating System', value: r.os, icon: Ie },
                                { label: 'Browser', value: r.browser, icon: Ne },
                                { label: 'Device', value: r.device, icon: gt },
                                { label: 'Sub-Tool', value: r.activeTool, icon: Te },
                                { label: 'Session Mode', value: r.detectedMode, icon: Xe },
                                {
                                  label: 'Session Type',
                                  value: r.isGuest ? 'Guest Session' : 'Authenticated',
                                  icon: Re,
                                },
                              ].map((o, S) =>
                                e.jsxs(
                                  'div',
                                  {
                                    className:
                                      'bg-white/5 border border-white/5 rounded-xl p-3 space-y-1',
                                    children: [
                                      e.jsxs('div', {
                                        className:
                                          'flex items-center gap-1.5 text-[9px] text-subtext/60 uppercase tracking-wider font-extrabold',
                                        children: [
                                          e.jsx(o.icon, { className: 'w-3 h-3 text-primary/60' }),
                                          o.label,
                                        ],
                                      }),
                                      e.jsx('p', {
                                        className: 'text-xs font-bold text-maintext break-all',
                                        children: o.value || 'Unknown',
                                      }),
                                    ],
                                  },
                                  S
                                )
                              ),
                            }),
                            r.user &&
                              e.jsxs('div', {
                                className:
                                  'bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-center gap-4',
                                children: [
                                  e.jsx('div', {
                                    className:
                                      'w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0',
                                    children: e.jsx(Re, { className: 'w-5 h-5 text-primary' }),
                                  }),
                                  e.jsxs('div', {
                                    children: [
                                      e.jsx('p', {
                                        className: 'text-sm font-bold text-maintext',
                                        children: r.user.name,
                                      }),
                                      e.jsxs('p', {
                                        className:
                                          'text-[11px] text-subtext flex items-center gap-1 mt-0.5',
                                        children: [
                                          e.jsx(ft, { className: 'w-3 h-3' }),
                                          ' ',
                                          r.user.email,
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            r.sessionId &&
                              e.jsxs('div', {
                                className:
                                  'bg-white/5 border border-white/5 rounded-xl p-3 space-y-1',
                                children: [
                                  e.jsx('p', {
                                    className:
                                      'text-[9px] text-subtext/60 uppercase tracking-wider font-extrabold',
                                    children: 'Full Session ID',
                                  }),
                                  e.jsx('p', {
                                    className:
                                      'text-xs font-mono text-primary select-all cursor-pointer hover:underline',
                                    onClick: () => {
                                      (navigator.clipboard.writeText(r.sessionId),
                                        f.success('Session ID copied!'));
                                    },
                                    children: r.sessionId,
                                  }),
                                ],
                              }),
                          ],
                        }),
                      u === 'breadcrumbs' &&
                        e.jsx('div', {
                          className: 'space-y-3',
                          children:
                            r.breadcrumbs && r.breadcrumbs.length > 0
                              ? e.jsxs(e.Fragment, {
                                  children: [
                                    e.jsxs('p', {
                                      className: 'text-[10px] text-subtext italic',
                                      children: [
                                        'User journey leading up to the error — ',
                                        r.breadcrumbs.length,
                                        ' events captured.',
                                      ],
                                    }),
                                    e.jsx('div', {
                                      className:
                                        'relative border-l-2 border-primary/20 pl-4 ml-2 space-y-4',
                                      children: r.breadcrumbs.map((o, S) =>
                                        e.jsxs(
                                          'div',
                                          {
                                            className: 'relative',
                                            children: [
                                              e.jsx('div', {
                                                className:
                                                  'absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-[#0a0c12] border-2 border-primary/50',
                                              }),
                                              e.jsxs('div', {
                                                className:
                                                  'bg-white/5 border border-white/5 rounded-xl p-3 space-y-1',
                                                children: [
                                                  e.jsxs('div', {
                                                    className:
                                                      'flex items-center justify-between gap-2',
                                                    children: [
                                                      e.jsx('span', {
                                                        className:
                                                          'text-[9px] font-black uppercase tracking-wider text-primary',
                                                        children: o.category || 'event',
                                                      }),
                                                      e.jsx('span', {
                                                        className:
                                                          'text-[9px] text-subtext/50 font-mono',
                                                        children: o.timestamp
                                                          ? new Date(
                                                              o.timestamp
                                                            ).toLocaleTimeString('en-IN')
                                                          : '',
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsx('p', {
                                                    className:
                                                      'text-xs font-semibold text-maintext',
                                                    children: o.message,
                                                  }),
                                                  o.data &&
                                                    Object.keys(o.data).length > 0 &&
                                                    e.jsx('p', {
                                                      className:
                                                        'text-[9px] text-subtext/60 font-mono truncate',
                                                      children: JSON.stringify(o.data),
                                                    }),
                                                ],
                                              }),
                                            ],
                                          },
                                          S
                                        )
                                      ),
                                    }),
                                  ],
                                })
                              : e.jsxs('div', {
                                  className:
                                    'text-center py-12 text-subtext text-xs border border-dashed border-white/10 rounded-xl',
                                  children: [
                                    e.jsx(Qe, { className: 'w-8 h-8 mx-auto mb-2 opacity-30' }),
                                    'No breadcrumb events were captured for this session.',
                                    e.jsx('p', {
                                      className: 'mt-1 text-[10px] opacity-60',
                                      children:
                                        'Breadcrumbs are logged when the SDK is configured on the client side.',
                                    }),
                                  ],
                                }),
                        }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        })
      : null;
  };
export { kt as SessionInspectorModal, Mt as default };
