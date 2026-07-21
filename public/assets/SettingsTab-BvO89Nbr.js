import { r as l, a as e, a1 as o } from './vendor-core-CQEPDqS3.js';
import { u as b, e as d } from './index-BI8F-Wud.js';
import { L as m, a as p } from './AdminDashboard-CsJ68KyX.js';
import { at as g, bj as h } from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
import './vendor-animation-BxjMrqk0.js';
const k = () => {
  const { t: f } = b(),
    [a, s] = l.useState(null),
    [c, u] = l.useState(!0),
    [n, i] = l.useState(!1);
  l.useEffect(() => {
    (async () => {
      try {
        const r = await d.getAdminSettings();
        s(r);
      } catch (r) {
        console.error('Failed to fetch settings:', r);
      } finally {
        u(!1);
      }
    })();
  }, []);
  const x = async () => {
    i(!0);
    try {
      (await d.updateAdminSettings(a), o.success('Settings saved'));
    } catch {
      o.error('Failed to save settings');
    } finally {
      i(!1);
    }
  };
  return c
    ? e.jsx(m, {})
    : e.jsx(p, {
        title: 'Admin Settings',
        action: e.jsxs('button', {
          onClick: x,
          disabled: n,
          className:
            'flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50',
          children: [
            n
              ? e.jsx(g, { className: 'w-4 h-4 animate-spin' })
              : e.jsx(h, { className: 'w-4 h-4' }),
            'Save',
          ],
        }),
        children: e.jsxs('div', {
          className: 'grid grid-cols-1 md:grid-cols-2 gap-6',
          children: [
            e.jsxs('div', {
              className: 'space-y-2',
              children: [
                e.jsx('label', {
                  className: 'text-xs font-bold uppercase tracking-wider text-subtext',
                  children: 'Organization Name',
                }),
                e.jsx('input', {
                  value: (a == null ? void 0 : a.organizationName) || '',
                  onChange: t => s(r => ({ ...r, organizationName: t.target.value })),
                  className:
                    'w-full bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-xl py-3 px-4 text-sm outline-none focus:border-primary/50 text-maintext',
                }),
              ],
            }),
            e.jsxs('div', {
              className: 'space-y-2',
              children: [
                e.jsx('label', {
                  className: 'text-xs font-bold uppercase tracking-wider text-subtext',
                  children: 'Default AI Model',
                }),
                e.jsx('input', {
                  value: (a == null ? void 0 : a.defaultModel) || '',
                  onChange: t => s(r => ({ ...r, defaultModel: t.target.value })),
                  className:
                    'w-full bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-xl py-3 px-4 text-sm outline-none focus:border-primary/50 text-maintext',
                }),
              ],
            }),
            e.jsxs('div', {
              className: 'space-y-2',
              children: [
                e.jsx('label', {
                  className: 'text-xs font-bold uppercase tracking-wider text-subtext',
                  children: 'Max Tokens Per User',
                }),
                e.jsx('input', {
                  type: 'number',
                  value: (a == null ? void 0 : a.maxTokensPerUser) || '',
                  onChange: t => s(r => ({ ...r, maxTokensPerUser: Number(t.target.value) })),
                  className:
                    'w-full bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-xl py-3 px-4 text-sm outline-none focus:border-primary/50 text-maintext no-spinner',
                }),
              ],
            }),
            e.jsxs('div', {
              className: 'space-y-2',
              children: [
                e.jsx('label', {
                  className: 'text-xs font-bold uppercase tracking-wider text-subtext',
                  children: 'Allow Public Signup',
                }),
                e.jsx('button', {
                  onClick: () => s(t => ({ ...t, allowPublicSignup: !t.allowPublicSignup })),
                  className: `w-full py-3 rounded-xl font-bold text-sm transition-all border ${a != null && a.allowPublicSignup ? 'bg-green-500/10 border-green-500/30 text-green-500' : 'bg-red-500/10 border-red-500/30 text-red-500'}`,
                  children: a != null && a.allowPublicSignup ? 'Enabled' : 'Disabled',
                }),
              ],
            }),
          ],
        }),
      });
};
export { k as default };
