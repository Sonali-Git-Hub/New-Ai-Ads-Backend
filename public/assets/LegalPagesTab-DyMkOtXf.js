import { r as c, a1 as d, a as t } from './vendor-core-CQEPDqS3.js';
import { u as $, e as m } from './index-BI8F-Wud.js';
import { L as A, a as E } from './AdminDashboard-CsJ68KyX.js';
import { at as v, bO as O, bj as z, u as N, P as M, ak as R } from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
import './vendor-animation-BxjMrqk0.js';
const K = () => {
  const { t: X } = $(),
    [p, S] = c.useState('cookie-policy'),
    [h, i] = c.useState({ sections: [] }),
    [C, b] = c.useState(!0),
    [g, f] = c.useState(!1),
    [u, w] = c.useState(!1);
  c.useEffect(() => {
    k();
  }, [p]);
  const k = async () => {
      b(!0);
      try {
        const e = await m.getLegalPage(p);
        e && e.sections && e.sections.length > 0
          ? i(e)
          : i({ sections: [], lastUpdated: new Date().toISOString() });
      } catch {
        (d.error('Failed to fetch legal page data'), i({ sections: [] }));
      } finally {
        b(!1);
      }
    },
    P = async () => {
      f(!0);
      try {
        (await m.updateLegalPage(p, h.sections), d.success('Legal page updated successfully'));
      } catch {
        d.error('Failed to update legal page');
      } finally {
        f(!1);
      }
    },
    y = () => {
      i(e => ({
        ...e,
        sections: [
          ...e.sections,
          {
            title: 'New Section',
            content: [{ subtitle: 'New Subtitle', text: 'Section content here...' }],
          },
        ],
      }));
    },
    D = e => {
      i(s => ({ ...s, sections: s.sections.filter((a, r) => r !== e) }));
    },
    L = (e, s, a) => {
      i(r => {
        const n = [...r.sections];
        return ((n[e] = { ...n[e], [s]: a }), { ...r, sections: n });
      });
    },
    U = e => {
      i(s => {
        const a = [...s.sections];
        return (
          (a[e] = {
            ...a[e],
            content: [...a[e].content, { subtitle: 'New Subtitle', text: 'Content text here...' }],
          }),
          { ...s, sections: a }
        );
      });
    },
    F = (e, s) => {
      i(a => {
        const r = [...a.sections];
        return (
          (r[e] = { ...r[e], content: r[e].content.filter((n, l) => l !== s) }),
          { ...a, sections: r }
        );
      });
    },
    j = (e, s, a, r) => {
      i(n => {
        const l = [...n.sections],
          o = [...l[e].content];
        return (
          (o[s] = { ...o[s], [a]: r }),
          (l[e] = { ...l[e], content: o }),
          { ...n, sections: l }
        );
      });
    },
    T = async e => {
      var a, r, n, l;
      const s = e.target.files[0];
      if (s) {
        w(!0);
        try {
          const o = await m.parseLegalDoc(s);
          o.success && o.sections && o.sections.length > 0
            ? (i(x => ({ ...x, sections: o.sections })),
              d.success(`Successfully parsed ${o.sections.length} sections from ${s.name}!`))
            : d.error('Could not detect sections in the document.');
        } catch (o) {
          console.error('Doc upload error:', o);
          const x =
            ((r = (a = o.response) == null ? void 0 : a.data) == null ? void 0 : r.message) ||
            ((l = (n = o.response) == null ? void 0 : n.data) == null ? void 0 : l.error) ||
            o.message;
          d.error(x || 'Failed to parse document. Ensure it is a valid PDF, DOCX, or TXT file.');
        } finally {
          (w(!1), (e.target.value = ''));
        }
      }
    };
  return C
    ? t.jsx(A, {})
    : t.jsxs('div', {
        className: 'space-y-6',
        children: [
          t.jsxs('div', {
            className: 'flex flex-wrap items-center justify-between gap-4',
            children: [
              t.jsx('div', {
                className:
                  'flex items-center gap-2 bg-white/20 dark:bg-white/5 rounded-xl p-1 border border-white/10 overflow-x-auto admin-horizontal-scrollbar',
                children: ['cookie-policy', 'terms-of-service', 'privacy-policy'].map(e =>
                  t.jsx(
                    'button',
                    {
                      onClick: () => S(e),
                      className: `px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${p === e ? 'bg-primary text-white shadow-md' : 'text-subtext hover:bg-white/10 hover:text-maintext'}`,
                      children: e
                        .split('-')
                        .map(s => s.charAt(0).toUpperCase() + s.slice(1))
                        .join(' '),
                    },
                    e
                  )
                ),
              }),
              t.jsxs('div', {
                className: 'flex gap-2',
                children: [
                  t.jsxs('label', {
                    className: `flex items-center gap-2 px-5 py-2.5 bg-white/20 hover:bg-white/30 text-maintext rounded-xl font-bold text-sm transition-all border border-white/20 cursor-pointer ${u ? 'opacity-50 cursor-not-allowed' : ''}`,
                    children: [
                      u
                        ? t.jsx(v, { className: 'w-4 h-4 animate-spin text-primary' })
                        : t.jsx(O, { className: 'w-4 h-4' }),
                      u ? 'Parsing...' : 'Upload Document',
                      t.jsx('input', {
                        type: 'file',
                        className: 'hidden',
                        accept: '.txt,.md,.pdf,.docx',
                        onChange: T,
                        disabled: u,
                      }),
                    ],
                  }),
                  t.jsxs('button', {
                    onClick: P,
                    disabled: g || u,
                    className:
                      'flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50',
                    children: [
                      g
                        ? t.jsx(v, { className: 'w-4 h-4 animate-spin' })
                        : t.jsx(z, { className: 'w-4 h-4' }),
                      'Save Changes',
                    ],
                  }),
                ],
              }),
            ],
          }),
          t.jsx(E, {
            title: `${p
              .split('-')
              .map(e => e.charAt(0).toUpperCase() + e.slice(1))
              .join(' ')} Content Management`,
            action: t.jsxs('button', {
              onClick: y,
              className:
                'flex items-center gap-1.5 px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-bold text-maintext border border-white/10 transition-all',
              children: [t.jsx(R, { className: 'w-3.5 h-3.5' }), 'Add Section'],
            }),
            children: t.jsxs('div', {
              className: 'space-y-8',
              children: [
                h.sections.length === 0 &&
                  t.jsxs('div', {
                    className:
                      'text-center py-12 border-2 border-dashed border-white/10 rounded-2xl',
                    children: [
                      t.jsx('p', {
                        className: 'text-subtext text-sm mb-4',
                        children:
                          'No content found. Please create the first section to start building this page.',
                      }),
                      t.jsx('button', {
                        onClick: y,
                        className:
                          'px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-xl text-sm font-bold hover:bg-primary/20 transition-all',
                        children: 'Create First Section',
                      }),
                    ],
                  }),
                h.sections.map((e, s) =>
                  t.jsxs(
                    'div',
                    {
                      className:
                        'relative bg-white/10 dark:bg-white/5 rounded-2xl p-6 border border-white/10',
                      children: [
                        t.jsx('button', {
                          onClick: () => D(s),
                          className:
                            'absolute -top-3 -right-3 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-all shadow-lg shadow-red-500/30',
                          children: t.jsx(N, { className: 'w-4 h-4' }),
                        }),
                        t.jsxs('div', {
                          className: 'mb-6 space-y-2',
                          children: [
                            t.jsx('label', {
                              className:
                                'text-[10px] font-black uppercase tracking-widest text-primary',
                              children: 'Section Title',
                            }),
                            t.jsx('input', {
                              value: e.title,
                              onChange: a => L(s, 'title', a.target.value),
                              className:
                                'w-full bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-xl py-3 px-4 text-sm font-bold outline-none focus:border-primary/50 text-maintext',
                            }),
                          ],
                        }),
                        t.jsxs('div', {
                          className: 'space-y-6 ml-6 pl-6 border-l-2 border-primary/10',
                          children: [
                            t.jsxs('div', {
                              className: 'flex items-center justify-between',
                              children: [
                                t.jsx('label', {
                                  className:
                                    'text-[10px] font-black uppercase tracking-widest text-primary/50',
                                  children: 'Section Content Units',
                                }),
                                t.jsxs('button', {
                                  onClick: () => U(s),
                                  className:
                                    'flex items-center gap-1 px-3 py-1.5 rounded-lg text-[10px] bg-primary text-white hover:opacity-90 font-bold transition-all shadow-lg shadow-primary/20',
                                  children: [
                                    t.jsx(M, { className: 'w-3 h-3' }),
                                    ' Add Content Unit',
                                  ],
                                }),
                              ],
                            }),
                            e.content.map((a, r) =>
                              t.jsxs(
                                'div',
                                {
                                  className:
                                    'bg-white/5 dark:bg-black/40 rounded-2xl p-6 space-y-4 relative group border border-white/5 hover:border-primary/30 transition-all',
                                  children: [
                                    t.jsx('button', {
                                      onClick: () => F(s, r),
                                      className:
                                        'absolute top-4 right-4 p-2 opacity-0 group-hover:opacity-100 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-all',
                                      children: t.jsx(N, { className: 'w-3.5 h-3.5' }),
                                    }),
                                    t.jsxs('div', {
                                      className: 'space-y-3',
                                      children: [
                                        t.jsxs('div', {
                                          className: 'flex items-center gap-2',
                                          children: [
                                            t.jsx('div', {
                                              className:
                                                'w-1.5 h-1.5 rounded-full bg-primary shrink-0',
                                            }),
                                            t.jsx('input', {
                                              value: a.subtitle,
                                              onChange: n => j(s, r, 'subtitle', n.target.value),
                                              placeholder: 'Subtitle (e.g. 1.1 Eligibility)',
                                              className: `w-full bg-transparent border-none p-0 text-sm font-bold outline-none text-maintext placeholder:text-subtext/20 ${['General Terms', 'Policy Overview', 'Introduction', 'N/A', ''].includes(a.subtitle) ? 'opacity-20 italic font-normal' : ''}`,
                                            }),
                                          ],
                                        }),
                                        t.jsx('textarea', {
                                          value: a.text,
                                          onChange: n => j(s, r, 'text', n.target.value),
                                          rows: 3,
                                          className:
                                            'w-full bg-transparent border-none p-0 text-xs outline-none text-subtext resize-none placeholder:text-subtext/30',
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                r
                              )
                            ),
                          ],
                        }),
                      ],
                    },
                    s
                  )
                ),
              ],
            }),
          }),
        ],
      });
};
export { K as default };
