import { r as l, a as e, a1 as w } from './vendor-core-CQEPDqS3.js';
import { u as ee, e as j } from './index-BI8F-Wud.js';
import {
  y,
  c8 as te,
  q as se,
  c as ae,
  cv as re,
  aO as le,
  T as ie,
  C as oe,
  be as ne,
  j as de,
  X as k,
  at as A,
  a8 as N,
  K as ce,
  A as xe,
  B as me,
  w as pe,
} from './vendor-icons-BFUnkxgD.js';
import { m as x, A as q } from './vendor-animation-BxjMrqk0.js';
import './vendor-file-parsers-DQ4sFpHz.js';
const he = {
    active: { label: 'Active', color: 'bg-blue-500/15 text-blue-400 border-blue-500/30' },
    completed: { label: 'Completed', color: 'bg-green-500/15 text-green-400 border-green-500/30' },
    abandoned: { label: 'Abandoned', color: 'bg-amber-500/15 text-amber-400 border-amber-500/30' },
    failed: { label: 'Failed', color: 'bg-red-500/15 text-red-400 border-red-500/30' },
  },
  B = {
    NORMAL_CHAT: 'Normal Chat',
    chat: 'Normal Chat',
    CHAT: 'Normal Chat',
    web_search: 'Web Search',
    DEEP_SEARCH: 'Deep Search',
    CODE_WRITER: 'Code Writer',
    CODING_HELP: 'Code Writer',
    code: 'Code Writer',
    LEGAL_TOOLKIT: 'AI Legal',
    legal: 'AI Legal',
    IMAGE_GENERATION: 'Generate Image',
    imageGen: 'Generate Image',
    image: 'Generate Image',
    VIDEO_GENERATION: 'Generate Video',
    videoGen: 'Generate Video',
    video: 'Generate Video',
    AUDIO_CONVERT: 'Convert to Audio',
    audioGen: 'Convert to Audio',
    audio: 'Convert to Audio',
    DOCUMENT_CONVERT: 'Convert Documents',
    document: 'Convert Documents',
    IMAGE_EDIT: 'Edit Image',
    editImage: 'Edit Image',
    edit_image: 'Edit Image',
    CASHFLOW: 'AI CashFlow',
    ai_cashflow: 'AI CashFlow',
  },
  z = ({ status: v }) => {
    const a = he[v] || { label: v, color: 'bg-gray-500/15 text-gray-400 border-gray-500/30' };
    return e.jsx('span', {
      className: `px-2 py-0.5 rounded-md text-[10px] font-bold uppercase border whitespace-nowrap ${a.color}`,
      children: a.label,
    });
  },
  je = () => {
    var V, W, H, $;
    const { t: v } = ee(),
      [a, K] = l.useState(null),
      [E, X] = l.useState([]),
      [m, I] = l.useState(!0),
      [M, T] = l.useState(!0),
      [i, J] = l.useState({ total: 0, page: 1, limit: 15, totalPages: 1 }),
      [r, C] = l.useState(null),
      [D, O] = l.useState(!1),
      [n, d] = l.useState({ isOpen: !1, email: '', subject: '', message: '', sending: !1 }),
      L = t => {
        d({
          isOpen: !0,
          email: t || '',
          subject: 'Notification from AISA Admin',
          message: '',
          sending: !1,
        });
      },
      Q = async t => {
        var s, c;
        if ((t.preventDefault(), !n.email || !n.message)) {
          w.error('Recipient email and message are required.');
          return;
        }
        d(o => ({ ...o, sending: !0 }));
        try {
          const o = await j.sendEmailToUser({
            toEmail: n.email,
            subject: n.subject || 'Message from AISA Admin',
            message: n.message,
          });
          o.success
            ? (w.success('Email sent successfully!'),
              d({ isOpen: !1, email: '', subject: '', message: '', sending: !1 }))
            : w.error(o.message || 'Failed to send email.');
        } catch (o) {
          w.error(
            ((c = (s = o.response) == null ? void 0 : s.data) == null ? void 0 : c.message) ||
              'Failed to send email.'
          );
        } finally {
          d(o => ({ ...o, sending: !1 }));
        }
      },
      [p, _] = l.useState(''),
      [h, G] = l.useState(''),
      [u, R] = l.useState(''),
      [b, F] = l.useState(''),
      [g, U] = l.useState(''),
      P = async () => {
        T(!0);
        try {
          const t = await j.getAdminChatSessionStats();
          t.success && K(t.stats);
        } catch (t) {
          console.error('Chat session stats error:', t);
        } finally {
          T(!1);
        }
      },
      f = async (t = 1) => {
        I(!0);
        try {
          const s = await j.getAdminChatSessions({
            page: t,
            limit: i.limit,
            search: p,
            status: h,
            mode: u,
            dateFrom: b,
            dateTo: g,
          });
          s.success &&
            (X(s.sessions || []),
            J(s.pagination || { total: 0, page: 1, limit: 15, totalPages: 1 }));
        } catch (s) {
          console.error('Chat sessions list error:', s);
        } finally {
          I(!1);
        }
      },
      Y = async t => {
        O(!0);
        try {
          const s = await j.getAdminChatSessionDetail(t);
          s.success && C(s.session);
        } catch (s) {
          console.error('Chat session detail error:', s);
        } finally {
          O(!1);
        }
      };
    (l.useEffect(() => {
      P();
    }, []),
      l.useEffect(() => {
        f(1);
      }, [p, h, u, b, g]));
    const S = t =>
        t
          ? new Date(t).toLocaleString('en-IN', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })
          : '—',
      Z = [
        {
          label: 'Total Sessions',
          value: (a == null ? void 0 : a.totalSessions) ?? '—',
          icon: y,
          color: 'text-primary',
        },
        {
          label: 'Active Now',
          value: ((V = a == null ? void 0 : a.statusCounts) == null ? void 0 : V.active) ?? '—',
          icon: te,
          color: 'text-blue-400',
        },
        {
          label: 'Completed',
          value: ((W = a == null ? void 0 : a.statusCounts) == null ? void 0 : W.completed) ?? '—',
          icon: se,
          color: 'text-green-400',
        },
        {
          label: 'Abandoned',
          value: ((H = a == null ? void 0 : a.statusCounts) == null ? void 0 : H.abandoned) ?? '—',
          icon: ae,
          color: 'text-amber-400',
        },
        {
          label: 'Failed',
          value: (($ = a == null ? void 0 : a.statusCounts) == null ? void 0 : $.failed) ?? '—',
          icon: re,
          color: 'text-red-400',
        },
        {
          label: 'Total Messages',
          value: (a == null ? void 0 : a.totalMessages) ?? '—',
          icon: le,
          color: 'text-purple-400',
        },
        {
          label: 'Avg Messages/Session',
          value: (a == null ? void 0 : a.avgMessages) ?? '—',
          icon: ie,
          color: 'text-cyan-400',
        },
        {
          label: 'Avg Duration',
          value: (a == null ? void 0 : a.avgDuration) ?? '—',
          icon: oe,
          color: 'text-pink-400',
        },
        {
          label: 'Guest Sessions',
          value: (a == null ? void 0 : a.totalGuestSessions) ?? '—',
          icon: ne,
          color: 'text-orange-400',
        },
      ];
    return e.jsxs('div', {
      className: 'space-y-6',
      children: [
        e.jsx('div', {
          className:
            'grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-9 gap-2 sm:gap-3',
          children: Z.map((t, s) =>
            e.jsxs(
              x.div,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: s * 0.04 },
                className:
                  'bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-xl sm:rounded-2xl p-2.5 sm:p-4 flex flex-col gap-1.5 sm:gap-2 hover:border-primary/30 transition-all group',
                children: [
                  e.jsx(t.icon, { className: `w-4 h-4 ${t.color}` }),
                  e.jsx('p', {
                    className: `text-xl font-black ${M ? 'opacity-30 animate-pulse' : ''} text-maintext`,
                    children: M ? '…' : t.value,
                  }),
                  e.jsx('p', {
                    className:
                      'text-[10px] font-semibold text-subtext uppercase tracking-wider leading-tight',
                    children: t.label,
                  }),
                ],
              },
              s
            )
          ),
        }),
        e.jsx('div', {
          className:
            'bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-2xl p-3 sm:p-4',
          children: e.jsxs('div', {
            className:
              'flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 items-stretch sm:items-end',
            children: [
              e.jsxs('div', {
                className: 'relative w-full sm:flex-1 sm:min-w-48',
                children: [
                  e.jsx(de, {
                    className: 'absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-subtext',
                  }),
                  e.jsx('input', {
                    type: 'text',
                    placeholder: 'Search by name, email or session ID…',
                    value: p,
                    onChange: t => _(t.target.value),
                    className:
                      'w-full bg-white/30 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary/50 transition-all placeholder:text-subtext/40 text-maintext',
                  }),
                ],
              }),
              e.jsxs('div', {
                className: 'flex flex-wrap gap-2 sm:gap-3 w-full sm:w-auto items-end',
                children: [
                  e.jsxs('div', {
                    className: 'flex flex-col gap-1 flex-1 min-w-[120px]',
                    children: [
                      e.jsx('label', {
                        className: 'text-[10px] font-bold text-subtext uppercase tracking-wider',
                        children: 'Status',
                      }),
                      e.jsxs('select', {
                        value: h,
                        onChange: t => G(t.target.value),
                        className:
                          'bg-white/30 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-xl px-3 py-2.5 text-sm text-maintext outline-none focus:border-primary/50 transition-all',
                        children: [
                          e.jsx('option', { value: '', children: 'All Statuses' }),
                          e.jsx('option', { value: 'active', children: 'Active' }),
                          e.jsx('option', { value: 'completed', children: 'Completed' }),
                          e.jsx('option', { value: 'abandoned', children: 'Abandoned' }),
                          e.jsx('option', { value: 'failed', children: 'Failed' }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'flex flex-col gap-1 flex-1 min-w-[120px]',
                    children: [
                      e.jsx('label', {
                        className: 'text-[10px] font-bold text-subtext uppercase tracking-wider',
                        children: 'Mode',
                      }),
                      e.jsxs('select', {
                        value: u,
                        onChange: t => R(t.target.value),
                        className:
                          'bg-white/30 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-xl px-3 py-2.5 text-sm text-maintext outline-none focus:border-primary/50 transition-all',
                        children: [
                          e.jsx('option', { value: '', children: 'All Modes' }),
                          e.jsx('option', { value: 'NORMAL_CHAT', children: 'Normal Chat' }),
                          e.jsx('option', { value: 'web_search', children: 'Web Search' }),
                          e.jsx('option', { value: 'DEEP_SEARCH', children: 'Deep Search' }),
                          e.jsx('option', { value: 'CODE_WRITER', children: 'Code Writer' }),
                          e.jsx('option', { value: 'LEGAL_TOOLKIT', children: 'AI Legal' }),
                          e.jsx('option', {
                            value: 'IMAGE_GENERATION',
                            children: 'Generate Image',
                          }),
                          e.jsx('option', {
                            value: 'VIDEO_GENERATION',
                            children: 'Generate Video',
                          }),
                          e.jsx('option', { value: 'AUDIO_CONVERT', children: 'Convert to Audio' }),
                          e.jsx('option', {
                            value: 'DOCUMENT_CONVERT',
                            children: 'Convert Documents',
                          }),
                          e.jsx('option', { value: 'IMAGE_EDIT', children: 'Edit Image' }),
                          e.jsx('option', { value: 'CASHFLOW', children: 'AI CashFlow' }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'flex flex-col gap-1 flex-1 min-w-[110px]',
                    children: [
                      e.jsx('label', {
                        className: 'text-[10px] font-bold text-subtext uppercase tracking-wider',
                        children: 'From',
                      }),
                      e.jsx('input', {
                        type: 'date',
                        value: b,
                        onChange: t => F(t.target.value),
                        className:
                          'bg-white/30 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-xl px-3 py-2.5 text-sm text-maintext outline-none focus:border-primary/50 transition-all',
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'flex flex-col gap-1 flex-1 min-w-[110px]',
                    children: [
                      e.jsx('label', {
                        className: 'text-[10px] font-bold text-subtext uppercase tracking-wider',
                        children: 'To',
                      }),
                      e.jsx('input', {
                        type: 'date',
                        value: g,
                        onChange: t => U(t.target.value),
                        className:
                          'bg-white/30 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-xl px-3 py-2.5 text-sm text-maintext outline-none focus:border-primary/50 transition-all',
                      }),
                    ],
                  }),
                ],
              }),
              (p || h || u || b || g) &&
                e.jsx('button', {
                  onClick: () => {
                    (_(''), G(''), R(''), F(''), U(''));
                  },
                  className:
                    'px-4 py-2.5 rounded-xl text-sm font-bold text-subtext hover:text-red-400 hover:bg-red-500/10 transition-all border border-white/10',
                  children: e.jsx(k, { className: 'w-4 h-4' }),
                }),
            ],
          }),
        }),
        e.jsxs('div', {
          className:
            'bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-2xl overflow-hidden',
          children: [
            e.jsxs('div', {
              className:
                'flex items-center justify-between px-5 py-4 border-b border-white/20 dark:border-white/10',
              children: [
                e.jsxs('h3', {
                  className: 'font-bold text-maintext text-base flex items-center gap-2',
                  children: [
                    e.jsx(y, { className: 'w-4 h-4 text-primary' }),
                    'Chat Sessions',
                    !m &&
                      e.jsxs('span', {
                        className: 'text-xs text-subtext font-normal ml-1',
                        children: ['(', i.total, ' total)'],
                      }),
                  ],
                }),
                e.jsx('button', {
                  onClick: () => {
                    (P(), f(i.page));
                  },
                  className: 'p-2 rounded-lg hover:bg-primary/10 text-primary transition-all',
                  title: 'Refresh',
                  children: e.jsx(A, { className: `w-4 h-4 ${m ? 'animate-spin' : ''}` }),
                }),
              ],
            }),
            e.jsx('div', {
              className: 'overflow-x-auto -mx-px',
              children: e.jsxs('table', {
                className: 'w-full min-w-[720px] text-sm',
                children: [
                  e.jsx('thead', {
                    children: e.jsx('tr', {
                      className: 'border-b border-white/10',
                      children: [
                        'Session ID',
                        'User',
                        'Email',
                        'Mode',
                        'Start Time',
                        'Duration',
                        'Total',
                        'User',
                        'AI',
                        'Status',
                      ].map((t, s) =>
                        e.jsx(
                          'th',
                          {
                            className:
                              'px-4 py-3 text-left text-[10px] font-bold text-subtext uppercase tracking-wider whitespace-nowrap',
                            children: t,
                          },
                          s
                        )
                      ),
                    }),
                  }),
                  e.jsx('tbody', {
                    children: m
                      ? Array.from({ length: 6 }).map((t, s) =>
                          e.jsx(
                            'tr',
                            {
                              className: 'border-b border-white/5',
                              children: Array.from({ length: 10 }).map((c, o) =>
                                e.jsx(
                                  'td',
                                  {
                                    className: 'px-4 py-3',
                                    children: e.jsx('div', {
                                      className: 'h-3 bg-white/10 rounded-full animate-pulse',
                                      style: { width: `${40 + Math.random() * 40}%` },
                                    }),
                                  },
                                  o
                                )
                              ),
                            },
                            s
                          )
                        )
                      : E.length === 0
                        ? e.jsx('tr', {
                            children: e.jsxs('td', {
                              colSpan: 10,
                              className: 'text-center py-12 text-subtext text-sm',
                              children: [
                                e.jsx(y, { className: 'w-8 h-8 mx-auto mb-2 opacity-30' }),
                                'No sessions found',
                              ],
                            }),
                          })
                        : E.map((t, s) => {
                            var c;
                            return e.jsxs(
                              x.tr,
                              {
                                initial: { opacity: 0 },
                                animate: { opacity: 1 },
                                transition: { delay: s * 0.02 },
                                onClick: () => Y(t.sessionId),
                                className:
                                  'border-b border-white/5 hover:bg-primary/5 cursor-pointer transition-all group',
                                children: [
                                  e.jsx('td', {
                                    className: 'px-4 py-3',
                                    children: e.jsxs('span', {
                                      className:
                                        'font-mono text-[11px] text-primary/80 group-hover:text-primary transition-colors whitespace-nowrap',
                                      children: [
                                        (c = t.sessionId) == null ? void 0 : c.slice(0, 12),
                                        '…',
                                      ],
                                    }),
                                  }),
                                  e.jsx('td', {
                                    className: 'px-4 py-3',
                                    children: e.jsx('span', {
                                      className:
                                        'font-semibold text-maintext text-xs whitespace-nowrap',
                                      children: t.userName || 'Guest',
                                    }),
                                  }),
                                  e.jsx('td', {
                                    className: 'px-4 py-3',
                                    children: e.jsxs('div', {
                                      className: 'flex items-center gap-2',
                                      children: [
                                        e.jsx('span', {
                                          className: 'text-subtext text-xs whitespace-nowrap',
                                          children: t.userEmail || '—',
                                        }),
                                        t.userEmail &&
                                          t.userEmail !== '—' &&
                                          e.jsx('button', {
                                            onClick: o => {
                                              (o.stopPropagation(), L(t.userEmail));
                                            },
                                            className:
                                              'p-1 rounded bg-primary/10 text-primary hover:bg-primary/20 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100',
                                            title: 'Send Email to User',
                                            children: e.jsx(N, { className: 'w-3 h-3' }),
                                          }),
                                      ],
                                    }),
                                  }),
                                  e.jsx('td', {
                                    className: 'px-4 py-3',
                                    children: e.jsx('span', {
                                      className: 'text-xs text-subtext whitespace-nowrap',
                                      children: B[t.detectedMode] || t.detectedMode || '—',
                                    }),
                                  }),
                                  e.jsx('td', {
                                    className: 'px-4 py-3',
                                    children: e.jsx('span', {
                                      className: 'text-xs text-subtext whitespace-nowrap',
                                      children: S(t.createdAt),
                                    }),
                                  }),
                                  e.jsx('td', {
                                    className: 'px-4 py-3',
                                    children: e.jsx('span', {
                                      className: 'text-xs font-mono text-subtext whitespace-nowrap',
                                      children: t.duration || '—',
                                    }),
                                  }),
                                  e.jsx('td', {
                                    className: 'px-4 py-3 text-center',
                                    children: e.jsx('span', {
                                      className:
                                        'text-xs font-bold text-maintext whitespace-nowrap',
                                      children: t.totalMessages ?? 0,
                                    }),
                                  }),
                                  e.jsx('td', {
                                    className: 'px-4 py-3 text-center',
                                    children: e.jsx('span', {
                                      className:
                                        'text-xs text-blue-400 font-semibold whitespace-nowrap',
                                      children: t.userMessages ?? 0,
                                    }),
                                  }),
                                  e.jsx('td', {
                                    className: 'px-4 py-3 text-center',
                                    children: e.jsx('span', {
                                      className:
                                        'text-xs text-emerald-400 font-semibold whitespace-nowrap',
                                      children: t.aiMessages ?? 0,
                                    }),
                                  }),
                                  e.jsx('td', {
                                    className: 'px-4 py-3 whitespace-nowrap',
                                    children: e.jsx(z, { status: t.sessionStatus }),
                                  }),
                                ],
                              },
                              t.sessionId || s
                            );
                          }),
                  }),
                ],
              }),
            }),
            i.totalPages > 1 &&
              e.jsxs('div', {
                className: 'flex items-center justify-between px-5 py-4 border-t border-white/10',
                children: [
                  e.jsxs('span', {
                    className: 'text-xs text-subtext',
                    children: [
                      'Page ',
                      i.page,
                      ' of ',
                      i.totalPages,
                      '  ·  ',
                      i.total,
                      ' ',
                      'sessions',
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'flex items-center gap-2',
                    children: [
                      e.jsx('button', {
                        disabled: i.page <= 1 || m,
                        onClick: () => f(i.page - 1),
                        className:
                          'p-2 rounded-lg hover:bg-primary/10 text-subtext hover:text-primary transition-all disabled:opacity-30 disabled:cursor-not-allowed',
                        children: e.jsx(ce, { className: 'w-4 h-4' }),
                      }),
                      e.jsx('span', {
                        className: 'text-xs font-bold text-maintext px-2',
                        children: i.page,
                      }),
                      e.jsx('button', {
                        disabled: i.page >= i.totalPages || m,
                        onClick: () => f(i.page + 1),
                        className:
                          'p-2 rounded-lg hover:bg-primary/10 text-subtext hover:text-primary transition-all disabled:opacity-30 disabled:cursor-not-allowed',
                        children: e.jsx(xe, { className: 'w-4 h-4' }),
                      }),
                    ],
                  }),
                ],
              }),
          ],
        }),
        e.jsx(q, {
          children:
            (r || D) &&
            e.jsx(x.div, {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              exit: { opacity: 0 },
              className:
                'fixed inset-0 z-[9998] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-md p-4',
              onClick: t => {
                t.target === t.currentTarget && C(null);
              },
              children: e.jsxs(x.div, {
                initial: { opacity: 0, y: 40 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0, y: 40 },
                transition: { type: 'spring', damping: 28, stiffness: 300 },
                className:
                  'bg-white dark:bg-[#12141a] border border-white/20 dark:border-white/10 rounded-3xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden',
                children: [
                  e.jsxs('div', {
                    className:
                      'flex items-center justify-between px-6 py-4 border-b border-white/10',
                    children: [
                      e.jsxs('div', {
                        className: 'flex items-center gap-3',
                        children: [
                          e.jsx('div', {
                            className:
                              'w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center',
                            children: e.jsx(y, { className: 'w-4 h-4 text-primary' }),
                          }),
                          e.jsxs('div', {
                            children: [
                              e.jsx('p', {
                                className: 'font-bold text-maintext text-sm',
                                children: 'Session Detail',
                              }),
                              r &&
                                e.jsx('p', {
                                  className: 'text-xs font-mono text-subtext',
                                  children: r.sessionId,
                                }),
                            ],
                          }),
                        ],
                      }),
                      e.jsx('button', {
                        onClick: () => C(null),
                        className:
                          'p-2 rounded-xl hover:bg-white/10 text-subtext hover:text-maintext transition-all',
                        children: e.jsx(k, { className: 'w-4 h-4' }),
                      }),
                    ],
                  }),
                  D
                    ? e.jsx('div', {
                        className: 'flex items-center justify-center flex-1 py-12',
                        children: e.jsx(A, { className: 'w-6 h-6 text-primary animate-spin' }),
                      })
                    : r &&
                      e.jsxs('div', {
                        className: 'flex flex-col flex-1 overflow-hidden',
                        children: [
                          e.jsx('div', {
                            className:
                              'grid grid-cols-2 sm:grid-cols-3 gap-3 p-5 border-b border-white/10 shrink-0 overflow-y-auto max-h-[220px] custom-scrollbar',
                            children: [
                              { label: 'User', value: r.userName || 'Guest' },
                              {
                                label: 'Email',
                                value: r.userEmail
                                  ? e.jsxs('div', {
                                      className: 'flex flex-col gap-1.5',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-xs font-semibold text-maintext break-all leading-snug',
                                          children: r.userEmail,
                                        }),
                                        e.jsxs('button', {
                                          onClick: () => L(r.userEmail),
                                          className:
                                            'self-start flex items-center gap-1 px-2 py-1 rounded-lg bg-primary/15 hover:bg-primary/25 text-primary text-[9px] font-bold uppercase tracking-wide transition-all border border-primary/20',
                                          children: [
                                            e.jsx(N, { className: 'w-2.5 h-2.5' }),
                                            ' Send Mail',
                                          ],
                                        }),
                                      ],
                                    })
                                  : '—',
                              },
                              { label: 'Status', value: e.jsx(z, { status: r.sessionStatus }) },
                              { label: 'Mode', value: B[r.detectedMode] || r.detectedMode || '—' },
                              { label: 'Duration', value: r.duration || '—' },
                              { label: 'Start Time', value: S(r.createdAt) },
                              { label: 'Last Activity', value: S(r.lastModified) },
                              { label: 'Total Messages', value: r.totalMessages ?? 0 },
                              {
                                label: 'User / AI',
                                value: `${r.userMessages ?? 0} / ${r.aiMessages ?? 0}`,
                              },
                            ].map((t, s) =>
                              e.jsxs(
                                'div',
                                {
                                  className: 'bg-white/20 dark:bg-white/5 rounded-xl p-3',
                                  children: [
                                    e.jsx('p', {
                                      className:
                                        'text-[10px] font-bold text-subtext uppercase tracking-wider mb-1',
                                      children: t.label,
                                    }),
                                    e.jsx('div', {
                                      className: 'text-xs font-semibold text-maintext',
                                      children: t.value,
                                    }),
                                  ],
                                },
                                s
                              )
                            ),
                          }),
                          e.jsxs('div', {
                            className: 'flex-1 overflow-y-auto p-5 space-y-3 min-h-0',
                            children: [
                              e.jsx('p', {
                                className:
                                  'text-[10px] font-bold text-subtext uppercase tracking-wider mb-3 sticky top-0 bg-white dark:bg-[#12141a] pb-2',
                                children: 'Conversation History',
                              }),
                              !r.messages || r.messages.length === 0
                                ? e.jsx('p', {
                                    className: 'text-center text-subtext text-sm py-6',
                                    children: 'No messages in this session',
                                  })
                                : r.messages.map((t, s) =>
                                    e.jsxs(
                                      'div',
                                      {
                                        className: `flex gap-2 ${t.role === 'user' ? 'justify-end' : 'justify-start'}`,
                                        children: [
                                          t.role !== 'user' &&
                                            e.jsx('div', {
                                              className:
                                                'w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1',
                                              children: e.jsx(me, {
                                                className: 'w-3 h-3 text-primary',
                                              }),
                                            }),
                                          e.jsxs('div', {
                                            className: `max-w-[80%] rounded-2xl px-3 py-2 text-xs ${t.role === 'user' ? 'bg-primary/20 text-maintext rounded-br-sm' : 'bg-white/20 dark:bg-white/5 text-maintext rounded-bl-sm'}`,
                                            children: [
                                              e.jsx('p', {
                                                className:
                                                  'leading-relaxed whitespace-pre-wrap break-words',
                                                children: t.content,
                                              }),
                                              t.imageUrl &&
                                                e.jsx('p', {
                                                  className: 'text-[10px] text-primary mt-1',
                                                  children: '📸 Image attached',
                                                }),
                                              t.videoUrl &&
                                                e.jsx('p', {
                                                  className: 'text-[10px] text-primary mt-1',
                                                  children: '🎬 Video attached',
                                                }),
                                              e.jsx('p', {
                                                className:
                                                  'text-[10px] text-subtext/60 mt-1 text-right',
                                                children: t.timestamp
                                                  ? new Date(t.timestamp).toLocaleTimeString(
                                                      'en-IN',
                                                      { hour: '2-digit', minute: '2-digit' }
                                                    )
                                                  : '',
                                              }),
                                            ],
                                          }),
                                          t.role === 'user' &&
                                            e.jsx('div', {
                                              className:
                                                'w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0 mt-1',
                                              children: e.jsx(pe, {
                                                className: 'w-3 h-3 text-blue-400',
                                              }),
                                            }),
                                        ],
                                      },
                                      t.id || s
                                    )
                                  ),
                            ],
                          }),
                        ],
                      }),
                ],
              }),
            }),
        }),
        e.jsx(q, {
          children:
            n.isOpen &&
            e.jsx(x.div, {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              exit: { opacity: 0 },
              className:
                'fixed inset-0 z-[2100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4',
              onClick: () => d(t => ({ ...t, isOpen: !1 })),
              children: e.jsxs(x.div, {
                initial: { opacity: 0, scale: 0.95, y: 20 },
                animate: { opacity: 1, scale: 1, y: 0 },
                exit: { opacity: 0, scale: 0.95, y: 20 },
                className:
                  'bg-white dark:bg-[#12141a] border border-white/20 dark:border-white/10 rounded-3xl shadow-2xl w-full max-w-lg p-6 relative overflow-hidden',
                onClick: t => t.stopPropagation(),
                children: [
                  e.jsxs('div', {
                    className: 'flex items-center justify-between mb-6',
                    children: [
                      e.jsxs('div', {
                        className: 'flex items-center gap-3',
                        children: [
                          e.jsx('div', {
                            className:
                              'w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center',
                            children: e.jsx(N, { className: 'w-5 h-5 text-primary' }),
                          }),
                          e.jsxs('div', {
                            children: [
                              e.jsx('h3', {
                                className: 'font-bold text-maintext text-lg font-bold',
                                children: 'Send Email to User',
                              }),
                              e.jsx('p', {
                                className: 'text-xs text-subtext',
                                children: 'Direct communication from AISA™ Admin',
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsx('button', {
                        onClick: () => d(t => ({ ...t, isOpen: !1 })),
                        className:
                          'p-2 rounded-xl hover:bg-white/10 text-subtext hover:text-maintext transition-all',
                        children: e.jsx(k, { className: 'w-4 h-4' }),
                      }),
                    ],
                  }),
                  e.jsxs('form', {
                    onSubmit: Q,
                    className: 'space-y-4',
                    children: [
                      e.jsxs('div', {
                        className: 'flex flex-col gap-1.5',
                        children: [
                          e.jsx('label', {
                            className:
                              'text-[10px] font-bold text-subtext uppercase tracking-wider',
                            children: 'To',
                          }),
                          e.jsx('input', {
                            type: 'email',
                            readOnly: !0,
                            disabled: !0,
                            value: n.email,
                            className:
                              'w-full bg-white/20 dark:bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-sm text-subtext outline-none cursor-not-allowed',
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'flex flex-col gap-1.5',
                        children: [
                          e.jsx('label', {
                            className:
                              'text-[10px] font-bold text-subtext uppercase tracking-wider font-semibold font-bold',
                            children: 'Subject',
                          }),
                          e.jsx('input', {
                            type: 'text',
                            required: !0,
                            value: n.subject,
                            onChange: t => d(s => ({ ...s, subject: t.target.value })),
                            className:
                              'w-full bg-white/30 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-xl py-2.5 px-4 text-sm text-maintext outline-none focus:border-primary/50 transition-all',
                            placeholder: 'Enter email subject...',
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'flex flex-col gap-1.5',
                        children: [
                          e.jsx('label', {
                            className:
                              'text-[10px] font-bold text-subtext uppercase tracking-wider font-semibold font-bold',
                            children: 'Message',
                          }),
                          e.jsx('textarea', {
                            required: !0,
                            rows: 6,
                            value: n.message,
                            onChange: t => d(s => ({ ...s, message: t.target.value })),
                            className:
                              'w-full bg-white/30 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-xl py-2.5 px-4 text-sm text-maintext outline-none focus:border-primary/50 transition-all resize-none',
                            placeholder: 'Write your email message here...',
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'flex justify-end gap-3 pt-4 border-t border-white/10 mt-6',
                        children: [
                          e.jsx('button', {
                            type: 'button',
                            onClick: () => d(t => ({ ...t, isOpen: !1 })),
                            className:
                              'px-5 py-2.5 rounded-xl text-sm font-bold text-subtext hover:text-maintext transition-all hover:bg-white/5',
                            children: 'Cancel',
                          }),
                          e.jsx('button', {
                            type: 'submit',
                            disabled: n.sending,
                            className:
                              'px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-sm font-bold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all flex items-center gap-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',
                            children: n.sending
                              ? e.jsxs(e.Fragment, {
                                  children: [
                                    e.jsx(A, { className: 'w-4 h-4 animate-spin' }),
                                    'Sending...',
                                  ],
                                })
                              : e.jsxs(e.Fragment, {
                                  children: [e.jsx(N, { className: 'w-4 h-4' }), 'Send Email'],
                                }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
        }),
      ],
    });
  };
export { je as default };
