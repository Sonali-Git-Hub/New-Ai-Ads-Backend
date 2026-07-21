import { r as l, a as e, a2 as S, a1 as k } from './vendor-core-CQEPDqS3.js';
import { b as T } from './index-BI8F-Wud.js';
import { m as g, A } from './vendor-animation-BxjMrqk0.js';
import { X as N, j as D, at as L, E as I } from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
const Q = ({ isOpen: n, onClose: v, isEmbedded: t = !1 }) => {
  const [w, x] = l.useState([]),
    [y, d] = l.useState(!0),
    [c, C] = l.useState(''),
    [r, i] = l.useState(null),
    o = async () => {
      try {
        d(!0);
        const s = localStorage.getItem('token'),
          a = await S.get(`${T.support}/tickets`, { headers: { Authorization: `Bearer ${s}` } });
        (console.log('[ADMIN HELPDESK] Tickets fetched:', a.data.tickets), x(a.data.tickets || []));
      } catch (s) {
        (console.error('[ADMIN] Error fetching tickets:', s),
          s.response && console.error('[ADMIN] Error details:', s.response.data),
          k.error('Failed to fetch support tickets'),
          x([]));
      } finally {
        d(!1);
      }
    };
  l.useEffect(() => {
    if (n || t) {
      o();
      const s = setInterval(o, 1e4);
      return () => clearInterval(s);
    }
  }, [n, t]);
  const m = (w || []).filter(s => {
      var p, f, j;
      return (
        ((p = s == null ? void 0 : s.name) == null
          ? void 0
          : p.toLowerCase().includes(c.toLowerCase())) ||
        ((f = s == null ? void 0 : s.email) == null
          ? void 0
          : f.toLowerCase().includes(c.toLowerCase())) ||
        ((j = s == null ? void 0 : s.message) == null
          ? void 0
          : j.toLowerCase().includes(c.toLowerCase()))
      );
    }),
    u = s => {
      switch (s) {
        case 'pending':
          return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
        case 'resolved':
          return 'bg-green-500/10 text-green-500 border-green-500/20';
        case 'in_progress':
          return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
        default:
          return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
      }
    };
  if (!n && !t) return null;
  const h = e.jsxs(g.div, {
      initial: t ? {} : { opacity: 0, scale: 0.95 },
      animate: t ? {} : { opacity: 1, scale: 1 },
      exit: t ? {} : { opacity: 0, scale: 0.95 },
      className: t
        ? 'bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-2xl w-full h-[700px] flex flex-col shadow-xl overflow-hidden backdrop-blur-md'
        : 'bg-background border border-border rounded-2xl w-[95vw] max-w-7xl h-[90vh] flex flex-col shadow-2xl overflow-hidden',
      children: [
        e.jsxs('div', {
          className: 'flex items-center justify-between p-6 border-b border-border',
          children: [
            e.jsxs('div', {
              children: [
                e.jsx('h2', {
                  className: 'text-2xl font-bold text-maintext flex items-center gap-2',
                  children: '🎧 Admin Help Desk',
                }),
                e.jsx('p', {
                  className: 'text-sm text-subtext mt-1',
                  children: 'Manage user support queries',
                }),
              ],
            }),
            !t &&
              e.jsx('button', {
                onClick: v,
                className: 'p-2 hover:bg-surface rounded-lg transition-colors',
                children: e.jsx(N, { className: 'w-6 h-6 text-subtext' }),
              }),
          ],
        }),
        e.jsxs('div', {
          className: 'flex items-center gap-4 p-6 border-b border-border',
          children: [
            e.jsxs('div', {
              className: 'flex-1 relative',
              children: [
                e.jsx(D, {
                  className: 'absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-subtext',
                }),
                e.jsx('input', {
                  type: 'text',
                  placeholder: 'Search tickets...',
                  value: c,
                  onChange: s => C(s.target.value),
                  className:
                    'w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-lg text-maintext placeholder-subtext focus:outline-none focus:ring-2 focus:ring-primary',
                }),
              ],
            }),
            e.jsxs('button', {
              onClick: o,
              className:
                'px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2',
              children: [e.jsx(L, { className: 'w-4 h-4' }), 'Refresh'],
            }),
          ],
        }),
        e.jsx('div', {
          className: 'flex-1 overflow-y-auto p-6',
          children: y
            ? e.jsx('div', {
                className: 'flex items-center justify-center h-full',
                children: e.jsx('div', {
                  className:
                    'animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent',
                }),
              })
            : m.length === 0
              ? e.jsxs('div', {
                  className: 'flex flex-col items-center justify-center h-full text-subtext',
                  children: [
                    e.jsx('p', { className: 'text-lg', children: 'No tickets found' }),
                    e.jsx('p', {
                      className: 'text-sm mt-2',
                      children: 'Try adjusting your filters',
                    }),
                  ],
                })
              : e.jsx('div', {
                  className: 'grid gap-4',
                  children: m.map(s =>
                    e.jsx(
                      'div',
                      {
                        className:
                          'bg-surface border border-border rounded-xl p-4 hover:border-primary/50 transition-colors cursor-pointer',
                        onClick: () => i(s),
                        children: e.jsxs('div', {
                          className: 'flex items-start justify-between gap-4',
                          children: [
                            e.jsxs('div', {
                              className: 'flex-1',
                              children: [
                                e.jsxs('div', {
                                  className: 'flex items-center gap-3 mb-2',
                                  children: [
                                    e.jsx('h3', {
                                      className: 'font-semibold text-maintext',
                                      children: s.name,
                                    }),
                                    e.jsx('span', {
                                      className: `text-xs px-2 py-1 rounded-full border ${u(s.status)}`,
                                      children: s.status,
                                    }),
                                    e.jsx('span', {
                                      className:
                                        'text-xs px-2 py-1 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20',
                                      children: s.issueType,
                                    }),
                                  ],
                                }),
                                e.jsx('p', {
                                  className: 'text-sm text-subtext mb-2',
                                  children: s.email,
                                }),
                                e.jsx('p', {
                                  className: 'text-sm text-maintext line-clamp-2',
                                  children: s.message,
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'flex flex-col items-end gap-2',
                              children: [
                                e.jsx('span', {
                                  className: 'text-xs text-subtext whitespace-nowrap',
                                  children: new Date(s.createdAt).toLocaleDateString(),
                                }),
                                e.jsx('div', {
                                  className: 'flex items-center gap-2',
                                  children: e.jsx('button', {
                                    onClick: a => {
                                      (a.stopPropagation(), i(s));
                                    },
                                    className:
                                      'p-2 hover:bg-primary/10 rounded-lg transition-colors',
                                    children: e.jsx(I, { className: 'w-4 h-4 text-primary' }),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      },
                      s._id
                    )
                  ),
                }),
        }),
      ],
    }),
    b = e.jsx(A, {
      children:
        r &&
        e.jsx('div', {
          className:
            'fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 backdrop-blur-sm',
          children: e.jsx(g.div, {
            initial: { opacity: 0, scale: 0.95 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 0.95 },
            className:
              'bg-background border border-border rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto shadow-2xl m-4',
            children: e.jsxs('div', {
              className: 'p-6',
              children: [
                e.jsxs('div', {
                  className: 'flex items-center justify-between mb-6',
                  children: [
                    e.jsx('h3', {
                      className: 'text-xl font-bold text-maintext',
                      children: 'Ticket Details',
                    }),
                    e.jsx('button', {
                      onClick: () => i(null),
                      className: 'p-2 hover:bg-surface rounded-lg transition-colors',
                      children: e.jsx(N, { className: 'w-5 h-5 text-subtext' }),
                    }),
                  ],
                }),
                e.jsxs('div', {
                  className: 'space-y-4',
                  children: [
                    e.jsxs('div', {
                      children: [
                        e.jsx('label', { className: 'text-sm text-subtext', children: 'Name' }),
                        e.jsx('p', { className: 'text-maintext font-medium', children: r.name }),
                      ],
                    }),
                    e.jsxs('div', {
                      children: [
                        e.jsx('label', { className: 'text-sm text-subtext', children: 'Email' }),
                        e.jsx('p', { className: 'text-maintext', children: r.email }),
                      ],
                    }),
                    e.jsxs('div', {
                      children: [
                        e.jsx('label', {
                          className: 'text-sm text-subtext',
                          children: 'Issue Type',
                        }),
                        e.jsx('p', { className: 'text-maintext', children: r.issueType }),
                      ],
                    }),
                    e.jsxs('div', {
                      children: [
                        e.jsx('label', { className: 'text-sm text-subtext', children: 'Message' }),
                        e.jsx('p', {
                          className:
                            'text-maintext bg-surface p-4 rounded-lg border border-border whitespace-pre-wrap',
                          children: r.message,
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className: 'flex items-center justify-between',
                      children: [
                        e.jsxs('div', {
                          children: [
                            e.jsx('label', {
                              className: 'text-sm text-subtext',
                              children: 'Status',
                            }),
                            e.jsx('div', {
                              className: 'flex items-center gap-2 mt-1',
                              children: e.jsx('span', {
                                className: `text-sm px-3 py-1 rounded-full border ${u(r.status)}`,
                                children: r.status,
                              }),
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className: 'text-right',
                          children: [
                            e.jsx('label', {
                              className: 'text-sm text-subtext',
                              children: 'Created',
                            }),
                            e.jsx('p', {
                              className: 'text-maintext',
                              children: new Date(r.createdAt).toLocaleString(),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
        }),
    });
  return t
    ? e.jsxs('div', { className: 'w-full relative', children: [h, b] })
    : e.jsxs('div', {
        className:
          'fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm',
        children: [h, b],
      });
};
export { Q as default };
