import { r as d, a as e, a3 as j, a1 as f } from './vendor-core-CQEPDqS3.js';
import { u as S, e as p } from './index-BI8F-Wud.js';
import { L as k } from './AdminDashboard-CsJ68KyX.js';
import { c as y, at as C, bj as L } from './vendor-icons-BFUnkxgD.js';
import { A as I, m as P } from './vendor-animation-BxjMrqk0.js';
import './vendor-file-parsers-DQ4sFpHz.js';
const F = () => {
  const { t: D } = S(),
    [m, h] = d.useState([]),
    [n, c] = d.useState([]),
    [g, w] = d.useState(!0),
    [b, u] = d.useState(!1);
  d.useEffect(() => {
    (async () => {
      try {
        const r = await p.getPlans(),
          i = Array.isArray(r) ? r : r.plans || [];
        (h(i), c(JSON.parse(JSON.stringify(i))));
      } catch (r) {
        console.error('Failed to fetch plans:', r);
      } finally {
        w(!1);
      }
    })();
  }, []);
  const x = (s, r, i) => {
      c(t => t.map(a => (a._id === s ? { ...a, [r]: i } : a)));
    },
    A = JSON.stringify(m) !== JSON.stringify(n),
    v = async () => {
      u(!0);
      let s = 0,
        r = 0;
      const i = n.filter(t => {
        const a = m.find(l => l._id === t._id);
        return JSON.stringify(t) !== JSON.stringify(a);
      });
      for (const t of i)
        try {
          const a = {
            planId: t.planId,
            planName: t.planName,
            priceMonthly: Number(t.priceMonthly),
            priceYearly: Number(t.priceYearly),
            chatLimit: Number(t.chatLimit),
            chatScope: t.chatScope,
            imageLimit: Number(t.imageLimit),
            carouselLimit: Number(t.carouselLimit),
            videoLimit: Number(t.videoLimit),
            editImageAllowed: !!t.editImageAllowed,
            cashflowAllowed: !!t.cashflowAllowed,
            validityDays: Number(t.validityDays),
            aiLegalAllowed: !!t.aiLegalAllowed,
            aiAdsAllowed: !!t.aiAdsAllowed,
            voiceGenAllowed: !!t.voiceGenAllowed,
            webSearchAllowed: !!t.webSearchAllowed,
            deepSearchAllowed: !!t.deepSearchAllowed,
            codeWriterAllowed: !!t.codeWriterAllowed,
            documentConvertAllowed: !!t.documentConvertAllowed,
            features: t.features,
            badge: t.badge,
            isPopular: t.isPopular,
            isActive: t.isActive,
          };
          (await p.updatePlan(t._id, a)).success ? s++ : r++;
        } catch (a) {
          (console.error(`Failed to update plan ${t.planName}:`, a), r++);
        }
      (s > 0 && f.success(`Successfully saved ${s} plan limit configuration${s > 1 ? 's' : ''}`),
        r > 0 && f.error(`Failed to save ${r} plan configurations`));
      try {
        const t = await p.getPlans(),
          a = Array.isArray(t) ? t : t.plans || [];
        (h(a), c(JSON.parse(JSON.stringify(a))));
      } catch (t) {
        console.error('Failed to reload plans:', t);
      } finally {
        u(!1);
      }
    };
  if (g) return e.jsx(k, {});
  const N = [
    {
      category: 'Plan Core Settings',
      items: [
        {
          name: 'AI Chat Scope',
          description: 'Chat availability type',
          field: 'chatScope',
          type: 'select',
          options: [
            { value: 'total', label: 'Lifetime Cap' },
            { value: 'unlimited', label: 'Unlimited' },
          ],
        },
        {
          name: 'AI Chat Limit',
          description: 'Max messages count (-1 for unlimited)',
          field: 'chatLimit',
          type: 'number',
        },
        {
          name: 'Validity (Days)',
          description: 'Plan expiration duration',
          field: 'validityDays',
          type: 'number',
        },
      ],
    },
    {
      category: 'BUSINESS',
      items: [
        {
          name: 'AI Legal™ Advisor',
          description: 'Access to AI Legal documents and toolkit',
          field: 'aiLegalAllowed',
          type: 'boolean',
        },
        {
          name: 'AI Cashflow™',
          description: 'Permission to access stock analysis tabs',
          field: 'cashflowAllowed',
          type: 'boolean',
        },
        {
          name: 'AI ADS™ Agent',
          description: 'Access to AI Ads and Social Media generation',
          field: 'aiAdsAllowed',
          type: 'boolean',
        },
      ],
    },
    {
      category: 'CREATE',
      items: [
        {
          name: 'AI Image Generation',
          description: 'Daily image creation limit',
          field: 'imageLimit',
          type: 'number',
        },
        {
          name: 'AI Image Editor',
          description: 'Permission to edit/transform images',
          field: 'editImageAllowed',
          type: 'boolean',
        },
        {
          name: 'AI Carousel Generation',
          description: 'Daily AIAD carousel limit',
          field: 'carouselLimit',
          type: 'number',
        },
        {
          name: 'AI Video Generation',
          description: 'Daily video creation limit',
          field: 'videoLimit',
          type: 'number',
        },
        {
          name: 'Voice Generation',
          description: 'Text-to-speech audio synthesis',
          field: 'voiceGenAllowed',
          type: 'boolean',
        },
      ],
    },
    {
      category: 'INTELLIGENCE',
      items: [
        {
          name: 'AI Web Search',
          description: 'Real-time web search capability',
          field: 'webSearchAllowed',
          type: 'boolean',
        },
        {
          name: 'AI Deep Search',
          description: 'AI Deep Search capability',
          field: 'deepSearchAllowed',
          type: 'boolean',
        },
        {
          name: 'AI Code Writer',
          description: 'Programming support and code generator',
          field: 'codeWriterAllowed',
          type: 'boolean',
        },
        {
          name: 'AI Document Converter',
          description: 'Access to document format conversion tool',
          field: 'documentConvertAllowed',
          type: 'boolean',
        },
      ],
    },
  ];
  return e.jsxs('div', {
    className: 'space-y-6 pb-24',
    children: [
      e.jsxs('div', {
        children: [
          e.jsx('h2', {
            className: 'text-lg font-bold text-maintext',
            children: 'Plan Services & Limits (Tool Matrix)',
          }),
          e.jsx('p', {
            className: 'text-xs text-subtext',
            children:
              'Directly edit limits, permissions, and service capabilities for each plan in the grid below.',
          }),
        ],
      }),
      e.jsx('div', {
        className:
          'bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-2xl overflow-hidden overflow-x-auto',
        children: e.jsxs('table', {
          className: 'w-full text-left border-collapse min-w-[800px]',
          children: [
            e.jsx('thead', {
              children: e.jsxs('tr', {
                className:
                  'border-b border-white/20 dark:border-white/10 bg-white/20 dark:bg-black/20',
                children: [
                  e.jsx('th', {
                    className:
                      'p-4 text-xs font-bold text-subtext uppercase tracking-wider w-[280px]',
                    children: 'Service / Tool Name',
                  }),
                  n.map(s =>
                    e.jsx(
                      'th',
                      {
                        className:
                          'p-4 text-xs font-black text-maintext uppercase tracking-wider text-center',
                        children: e.jsxs('div', {
                          className: 'flex flex-col items-center',
                          children: [
                            e.jsx('span', {
                              className: 'font-bold text-sm text-maintext',
                              children: s.planName,
                            }),
                            e.jsxs('span', {
                              className: 'text-[10px] text-primary/80 lowercase font-medium mt-0.5',
                              children: ['₹', s.priceMonthly, '/mo'],
                            }),
                          ],
                        }),
                      },
                      s._id
                    )
                  ),
                ],
              }),
            }),
            e.jsx('tbody', {
              children: N.map((s, r) =>
                e.jsxs(
                  j.Fragment,
                  {
                    children: [
                      e.jsx('tr', {
                        className: 'bg-white/10 dark:bg-white/5',
                        children: e.jsx('td', {
                          colSpan: n.length + 1,
                          className:
                            'px-4 py-2 text-xs font-extrabold text-primary uppercase tracking-wider',
                          children: s.category,
                        }),
                      }),
                      s.items.map((i, t) =>
                        e.jsxs(
                          'tr',
                          {
                            className:
                              'border-b border-white/10 dark:border-b-white/5 hover:bg-white/10 dark:hover:bg-white/5 transition-colors',
                            children: [
                              e.jsxs('td', {
                                className: 'p-4',
                                children: [
                                  e.jsx('p', {
                                    className: 'font-bold text-maintext text-sm',
                                    children: i.name,
                                  }),
                                  e.jsx('p', {
                                    className: 'text-[11px] text-subtext/80 mt-0.5',
                                    children: i.description,
                                  }),
                                ],
                              }),
                              n.map(a => {
                                const l = a[i.field];
                                return e.jsxs(
                                  'td',
                                  {
                                    className: 'p-4 text-center',
                                    children: [
                                      i.type === 'boolean' &&
                                        e.jsx('input', {
                                          type: 'checkbox',
                                          checked: !!l,
                                          onChange: o => x(a._id, i.field, o.target.checked),
                                          className:
                                            'w-4.5 h-4.5 accent-primary rounded border-white/20 cursor-pointer flex items-center justify-center mx-auto',
                                        }),
                                      i.type === 'number' &&
                                        e.jsx('input', {
                                          type: 'number',
                                          value: l ?? 0,
                                          onChange: o => x(a._id, i.field, Number(o.target.value)),
                                          className:
                                            'bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-xl py-1.5 px-3 text-xs outline-none focus:border-primary text-maintext font-bold text-center w-24 mx-auto block no-spinner font-mono',
                                        }),
                                      i.type === 'select' &&
                                        e.jsx('select', {
                                          value: l || '',
                                          onChange: o => x(a._id, i.field, o.target.value),
                                          className:
                                            'bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-xl py-1.5 px-3 text-xs outline-none focus:border-primary text-maintext font-bold text-center max-w-[150px] mx-auto block font-mono',
                                          children: i.options.map(o =>
                                            e.jsx(
                                              'option',
                                              {
                                                value: o.value,
                                                className:
                                                  'bg-slate-50 dark:bg-zinc-900 text-maintext text-xs font-semibold',
                                                children: o.label,
                                              },
                                              o.value
                                            )
                                          ),
                                        }),
                                    ],
                                  },
                                  a._id
                                );
                              }),
                            ],
                          },
                          t
                        )
                      ),
                    ],
                  },
                  r
                )
              ),
            }),
          ],
        }),
      }),
      e.jsxs('div', {
        className:
          'bg-white/20 dark:bg-white/5 rounded-2xl p-4 border border-white/10 flex items-start gap-3',
        children: [
          e.jsx(y, { className: 'w-5 h-5 text-primary shrink-0 mt-0.5' }),
          e.jsxs('div', {
            className: 'text-xs text-subtext space-y-1',
            children: [
              e.jsx('p', { className: 'font-bold text-maintext', children: 'Quick Edit Matrix' }),
              e.jsx('p', {
                children:
                  'Adjust limits and check permissions directly in the comparison grid. Changes are kept locally until you click the save bar at the bottom.',
              }),
            ],
          }),
        ],
      }),
      e.jsx(I, {
        children:
          A &&
          e.jsxs(P.div, {
            initial: { opacity: 0, y: 50 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: 50 },
            className:
              'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between gap-6 px-6 py-4 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-2xl rounded-2xl min-w-[320px] md:min-w-[500px]',
            children: [
              e.jsxs('div', {
                className: 'flex items-center gap-2.5 text-maintext',
                children: [
                  e.jsx(y, { className: 'w-5 h-5 text-amber-500 shrink-0' }),
                  e.jsxs('div', {
                    className: 'text-left',
                    children: [
                      e.jsx('p', {
                        className: 'text-sm font-bold text-maintext',
                        children: 'Unsaved Changes',
                      }),
                      e.jsx('p', {
                        className: 'text-[11px] text-subtext',
                        children: 'You have modified the plan limits and permissions matrix.',
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs('div', {
                className: 'flex items-center gap-3 font-semibold',
                children: [
                  e.jsx('button', {
                    onClick: () => c(JSON.parse(JSON.stringify(m))),
                    className:
                      'px-4 py-2 text-xs font-bold text-subtext hover:text-maintext hover:bg-white/10 rounded-xl transition-all',
                    children: 'Reset',
                  }),
                  e.jsx('button', {
                    onClick: v,
                    disabled: b,
                    className:
                      'flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl font-bold text-xs hover:opacity-90 transition-all shadow-lg shadow-primary/30 disabled:opacity-50',
                    children: b
                      ? e.jsxs(e.Fragment, {
                          children: [
                            e.jsx(C, { className: 'w-3.5 h-3.5 animate-spin' }),
                            'Saving...',
                          ],
                        })
                      : e.jsxs(e.Fragment, {
                          children: [e.jsx(L, { className: 'w-3.5 h-3.5' }), 'Save All Changes'],
                        }),
                  }),
                ],
              }),
            ],
          }),
      }),
    ],
  });
};
export { F as default };
