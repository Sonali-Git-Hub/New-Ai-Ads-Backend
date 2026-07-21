import { r as n, a as e, a1 as o } from './vendor-core-CQEPDqS3.js';
import { u as D, e as m, D as S } from './index-BI8F-Wud.js';
import { L as M } from './AdminDashboard-CsJ68KyX.js';
import { P as Y, t as F, u as L, C as A, aq as E } from './vendor-icons-BFUnkxgD.js';
import { A as O, m as T } from './vendor-animation-BxjMrqk0.js';
import './vendor-file-parsers-DQ4sFpHz.js';
const U = (c, l) => {
    if (!c || !l) return c;
    let a = c;
    if (/total AI messages/i.test(a) || /total messages/i.test(a) || /AI messages/i.test(a)) {
      if (l.chatLimit === -1 || l.chatScope === 'unlimited') return 'Unlimited AI Chat';
      a = a.replace(/\d+/, l.chatLimit ?? 100);
    }
    if (/months validity/i.test(a) || /month validity/i.test(a) || /days validity/i.test(a)) {
      const h = Math.round((l.validityDays || 90) / 30);
      a = a.replace(/\d+/, h);
    }
    return (
      /Images\/day/i.test(a) && (a = a.replace(/\d+/, l.imageLimit ?? 0)),
      /Carousel\/day/i.test(a) && (a = a.replace(/\d+/, l.carouselLimit ?? 0)),
      /Videos\/day/i.test(a) && (a = a.replace(/\d+/, l.videoLimit ?? 0)),
      a
    );
  },
  G = () => {
    const { t: c } = D(),
      [l, a] = n.useState([]),
      [h, f] = n.useState(!0),
      [N, u] = n.useState(!1),
      [d, w] = n.useState(null),
      [r, i] = n.useState({
        planId: '',
        planName: '',
        priceMonthly: '',
        priceYearly: '',
        validityDays: '',
        features: '',
      }),
      [b, x] = n.useState({ isOpen: !1, planId: null }),
      [V, v] = n.useState(!1);
    n.useEffect(() => {
      y();
    }, []);
    const y = async () => {
        f(!0);
        try {
          const t = await m.getPlans();
          a(Array.isArray(t) ? t : t.plans || []);
        } catch (t) {
          console.error('Failed to fetch plans:', t);
        } finally {
          f(!1);
        }
      },
      k = async () => {
        v(!0);
        try {
          const t = {
            planId: r.planId,
            planName: r.planName,
            priceMonthly: Number(r.priceMonthly),
            priceYearly: Number(r.priceYearly),
            validityDays: Number(r.validityDays),
            features: r.features
              .split(',')
              .map(p => p.trim())
              .filter(Boolean),
          };
          let s;
          (d ? (s = await m.updatePlan(d._id, t)) : (s = await m.createPlan(t)),
            s.success
              ? (o.success(d ? 'Plan updated' : 'Plan created'), g(), y())
              : o.error(s.message || 'Failed'));
        } catch {
          o.error('Failed to save plan');
        } finally {
          v(!1);
        }
      },
      C = async () => {
        if (b.planId)
          try {
            (await m.deletePlan(b.planId),
              o.success('Plan deleted'),
              x({ isOpen: !1, planId: null }),
              y());
          } catch {
            (o.error('Failed to delete plan'), x({ isOpen: !1, planId: null }));
          }
      },
      P = t => {
        var s, p, j;
        (w(t),
          i({
            planId: t.planId || '',
            planName: t.planName || '',
            priceMonthly: ((s = t.priceMonthly) == null ? void 0 : s.toString()) || '',
            priceYearly: ((p = t.priceYearly) == null ? void 0 : p.toString()) || '',
            validityDays: ((j = t.validityDays) == null ? void 0 : j.toString()) ?? '90',
            features: (t.features || []).map(I => U(I, t)).join(', '),
          }),
          u(!0));
      },
      g = () => {
        (i({
          planId: '',
          planName: '',
          priceMonthly: '',
          priceYearly: '',
          validityDays: '',
          features: '',
        }),
          w(null),
          u(!1));
      };
    return h
      ? e.jsx(M, {})
      : e.jsxs('div', {
          className: 'space-y-4',
          children: [
            e.jsx('div', {
              className: 'flex justify-end',
              children: e.jsxs('button', {
                onClick: () => {
                  (g(), u(!N));
                },
                className:
                  'flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-primary/20',
                children: [e.jsx(Y, { className: 'w-4 h-4' }), ' New Plan'],
              }),
            }),
            e.jsx(O, {
              children:
                N &&
                e.jsx(T.div, {
                  initial: { height: 0, opacity: 0 },
                  animate: { height: 'auto', opacity: 1 },
                  exit: { height: 0, opacity: 0 },
                  className: 'overflow-hidden',
                  children: e.jsxs('div', {
                    className:
                      'bg-white/30 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl p-5 space-y-4',
                    children: [
                      e.jsx('h3', {
                        className: 'font-bold text-maintext',
                        children: d ? 'Edit Plan' : 'Create New Plan',
                      }),
                      e.jsxs('div', {
                        className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4',
                        children: [
                          e.jsxs('div', {
                            className: 'space-y-1.5',
                            children: [
                              e.jsx('label', {
                                className:
                                  'text-xs font-bold uppercase tracking-wider text-subtext',
                                children: 'Plan ID',
                              }),
                              e.jsx('input', {
                                placeholder: 'e.g. starter-plan',
                                value: r.planId,
                                onChange: t => i(s => ({ ...s, planId: t.target.value })),
                                className:
                                  'w-full bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-xl py-3 px-4 text-sm outline-none focus:border-primary/50 text-maintext',
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'space-y-1.5',
                            children: [
                              e.jsx('label', {
                                className:
                                  'text-xs font-bold uppercase tracking-wider text-subtext',
                                children: 'Plan Name',
                              }),
                              e.jsx('input', {
                                placeholder: 'e.g. Starter',
                                value: r.planName,
                                onChange: t => i(s => ({ ...s, planName: t.target.value })),
                                className:
                                  'w-full bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-xl py-3 px-4 text-sm outline-none focus:border-primary/50 text-maintext',
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'space-y-1.5',
                            children: [
                              e.jsx('label', {
                                className:
                                  'text-xs font-bold uppercase tracking-wider text-subtext',
                                children: 'Monthly Price (₹)',
                              }),
                              e.jsx('input', {
                                placeholder: 'e.g. 499',
                                type: 'number',
                                value: r.priceMonthly,
                                onChange: t => i(s => ({ ...s, priceMonthly: t.target.value })),
                                className:
                                  'w-full bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-xl py-3 px-4 text-sm outline-none focus:border-primary/50 text-maintext no-spinner',
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'space-y-1.5',
                            children: [
                              e.jsx('label', {
                                className:
                                  'text-xs font-bold uppercase tracking-wider text-subtext',
                                children: 'Yearly Price (₹)',
                              }),
                              e.jsx('input', {
                                placeholder: 'e.g. 4990',
                                type: 'number',
                                value: r.priceYearly,
                                onChange: t => i(s => ({ ...s, priceYearly: t.target.value })),
                                className:
                                  'w-full bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-xl py-3 px-4 text-sm outline-none focus:border-primary/50 text-maintext no-spinner',
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'space-y-1.5',
                            children: [
                              e.jsx('label', {
                                className:
                                  'text-xs font-bold uppercase tracking-wider text-subtext',
                                children: 'Validity (Days)',
                              }),
                              e.jsx('input', {
                                placeholder: 'e.g. 30',
                                type: 'number',
                                value: r.validityDays,
                                onChange: t => i(s => ({ ...s, validityDays: t.target.value })),
                                className:
                                  'w-full bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-xl py-3 px-4 text-sm outline-none focus:border-primary/50 text-maintext no-spinner',
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'space-y-1.5',
                        children: [
                          e.jsx('label', {
                            className: 'text-xs font-bold uppercase tracking-wider text-subtext',
                            children: 'Features List (Comma-separated)',
                          }),
                          e.jsx('input', {
                            placeholder:
                              'e.g. Unlimited AI Chat, CashFlow Explorer, Web & Deep Search',
                            value: r.features,
                            onChange: t => i(s => ({ ...s, features: t.target.value })),
                            className:
                              'w-full bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-xl py-3 px-4 text-sm outline-none focus:border-primary/50 text-maintext',
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'flex gap-3 justify-end',
                        children: [
                          e.jsx('button', {
                            onClick: g,
                            className:
                              'px-4 py-2 rounded-xl text-sm font-bold text-subtext hover:text-maintext hover:bg-white/20 transition-all',
                            children: 'Cancel',
                          }),
                          e.jsx('button', {
                            onClick: k,
                            className:
                              'px-6 py-2 bg-primary text-white rounded-xl font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-primary/20',
                            children: d ? 'Update' : 'Create',
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
            }),
            e.jsxs('div', {
              className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4',
              children: [
                l.map(t =>
                  e.jsxs(
                    'div',
                    {
                      className:
                        'bg-white/30 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl p-5 hover:border-primary/20 transition-all',
                      children: [
                        e.jsxs('div', {
                          className: 'flex items-start justify-between mb-3',
                          children: [
                            e.jsxs('div', {
                              children: [
                                e.jsx('h4', {
                                  className: 'font-bold text-maintext',
                                  children: t.planName,
                                }),
                                e.jsxs('div', {
                                  className: 'mt-1 space-y-0.5',
                                  children: [
                                    e.jsxs('p', {
                                      className: 'text-lg font-black text-primary leading-none',
                                      children: [
                                        '₹',
                                        t.priceMonthly,
                                        e.jsx('span', {
                                          className: 'text-[10px] text-subtext font-normal ml-1',
                                          children: '/mo',
                                        }),
                                      ],
                                    }),
                                    e.jsxs('p', {
                                      className: 'text-[10px] text-subtext',
                                      children: [
                                        'Yearly: ₹',
                                        t.priceYearly,
                                        ' (₹',
                                        Math.round(t.priceYearly / 12),
                                        '/mo)',
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'flex gap-1',
                              children: [
                                e.jsx('button', {
                                  onClick: () => P(t),
                                  className:
                                    'p-2 rounded-lg hover:bg-primary/10 text-subtext hover:text-primary transition-all',
                                  children: e.jsx(F, { className: 'w-4 h-4' }),
                                }),
                                e.jsx('button', {
                                  onClick: () => x({ isOpen: !0, planId: t._id }),
                                  className:
                                    'p-2 rounded-lg hover:bg-red-500/10 text-subtext hover:text-red-500 transition-all',
                                  children: e.jsx(L, { className: 'w-4 h-4' }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className:
                            'space-y-1.5 text-xs text-subtext border-t border-white/10 pt-3',
                          children: [
                            e.jsxs('p', {
                              className: 'flex items-center gap-2',
                              children: [
                                e.jsx(A, { className: 'w-3.5 h-3.5 text-primary animate-pulse' }),
                                'Validity:',
                                ' ',
                                e.jsxs('span', {
                                  className: 'font-semibold text-maintext',
                                  children: [t.validityDays, ' days'],
                                }),
                              ],
                            }),
                            e.jsxs('p', {
                              className: 'flex items-center gap-2 text-[10px] opacity-70',
                              children: [e.jsx(E, { className: 'w-3.5 h-3.5' }), 'ID: ', t.planId],
                            }),
                          ],
                        }),
                      ],
                    },
                    t._id
                  )
                ),
                l.length === 0 &&
                  e.jsx('p', {
                    className: 'text-subtext text-sm col-span-full text-center py-8',
                    children: 'No plans created yet',
                  }),
              ],
            }),
            e.jsx(S, {
              isOpen: b.isOpen,
              onClose: () => x({ isOpen: !1, planId: null }),
              onConfirm: C,
              title: 'Delete Plan?',
              description:
                'Are you sure you want to delete this plan? This action cannot be undone.',
            }),
          ],
        });
  };
export { G as default };
