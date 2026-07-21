import { r as n, a, a1 as i } from './vendor-core-CQEPDqS3.js';
import { u as O, e as x, D as F, h as I, g as T } from './index-BI8F-Wud.js';
import { L as E } from './AdminDashboard-CsJ68KyX.js';
import { j as M, z as $, q as z, cv as Q, u as q } from './vendor-icons-BFUnkxgD.js';
import { m as N } from './vendor-animation-BxjMrqk0.js';
import './vendor-file-parsers-DQ4sFpHz.js';
const W = () => {
  const { t } = O(),
    [v, k] = n.useState([]),
    [U, g] = n.useState(!0),
    [m, C] = n.useState(''),
    [b, S] = n.useState(null),
    [o, h] = n.useState({ planName: '', expiryDate: '' }),
    [u, c] = n.useState({ isOpen: !1, userId: null });
  n.useEffect(() => {
    (p(), L());
  }, []);
  const [D, P] = n.useState([]),
    L = async () => {
      try {
        const e = await x.getPlans();
        P(Array.isArray(e) ? e : e.plans || []);
      } catch (e) {
        console.error('Failed to fetch plans:', e);
      }
    },
    p = async () => {
      g(!0);
      try {
        const e = await x.getAllUsers();
        k(Array.isArray(e) ? e : []);
      } catch (e) {
        console.error('Failed to fetch users:', e);
      } finally {
        g(!1);
      }
    },
    _ = async (e, s) => {
      try {
        (await x.toggleBlockUser(e, !s), i.success(s ? 'User unblocked' : 'User blocked'), p());
      } catch {
        i.error('Failed to update user status');
      }
    },
    A = async () => {
      if (u.userId)
        try {
          (await x.deleteUser(u.userId),
            i.success('User deleted'),
            c({ isOpen: !1, userId: null }),
            p());
        } catch {
          (i.error('Failed to delete user'), c({ isOpen: !1, userId: null }));
        }
    },
    [f, y] = n.useState(null),
    B = async e => {
      var s;
      if (!o.planName) {
        i.error('Please select a plan');
        return;
      }
      y(e);
      try {
        const d = await (
          await fetch(`${I}/admin/manual-upgrade`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${(s = T()) == null ? void 0 : s.token}`,
            },
            body: JSON.stringify({ userId: e, ...o }),
          })
        ).json();
        d.success
          ? (i.success('Plan upgraded successfully'), h({ planName: '', expiryDate: '' }), p())
          : i.error(d.message || 'Failed to upgrade plan');
      } catch (l) {
        (console.error('Upgrade error:', l), i.error('Failed to upgrade plan'));
      } finally {
        y(null);
      }
    },
    w = v.filter(e => {
      var s, l;
      return (
        ((s = e.name) == null ? void 0 : s.toLowerCase().includes(m.toLowerCase())) ||
        ((l = e.email) == null ? void 0 : l.toLowerCase().includes(m.toLowerCase()))
      );
    });
  return U
    ? a.jsx(E, {})
    : a.jsxs('div', {
        className: 'space-y-4',
        children: [
          a.jsxs('div', {
            className: 'relative',
            children: [
              a.jsx(M, {
                className: 'absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-subtext',
              }),
              a.jsx('input', {
                type: 'text',
                placeholder: t('searchUsersPlaceholder'),
                value: m,
                onChange: e => C(e.target.value),
                className:
                  'w-full bg-white/30 dark:bg-white/5 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm outline-none focus:border-primary/50 transition-all placeholder:text-subtext/50 text-maintext',
              }),
            ],
          }),
          a.jsxs('div', {
            className: 'space-y-2',
            children: [
              w.length === 0 &&
                a.jsx('p', {
                  className: 'text-center text-subtext py-8 text-sm',
                  children: t('noUsersFound'),
                }),
              w.map(e => {
                var s, l, d, j;
                return a.jsxs(
                  N.div,
                  {
                    layout: !0,
                    className:
                      'bg-white/30 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-xl p-4 hover:border-primary/20 transition-all',
                    children: [
                      a.jsxs('div', {
                        className:
                          'flex items-start sm:items-center justify-between flex-wrap gap-3',
                        children: [
                          a.jsxs('div', {
                            className: 'flex items-center gap-3 min-w-0',
                            children: [
                              a.jsx('div', {
                                className:
                                  'w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border border-white/10 shrink-0',
                                children: e.avatar
                                  ? a.jsx('img', {
                                      src: e.avatar,
                                      alt: e.name,
                                      className: 'w-full h-full object-cover',
                                      onError: r => {
                                        ((r.currentTarget.onerror = null),
                                          (r.currentTarget.src = '/account.png'));
                                      },
                                    })
                                  : a.jsx('span', {
                                      className: 'font-bold text-primary text-sm',
                                      children:
                                        ((l = (s = e.name) == null ? void 0 : s.charAt(0)) == null
                                          ? void 0
                                          : l.toUpperCase()) || 'U',
                                    }),
                              }),
                              a.jsxs('div', {
                                className: 'min-w-0',
                                children: [
                                  a.jsx('p', {
                                    className: 'font-bold text-maintext text-sm truncate',
                                    children: e.name,
                                  }),
                                  a.jsx('p', {
                                    className: 'text-xs text-subtext truncate',
                                    children: e.email,
                                  }),
                                ],
                              }),
                              e.isBlocked &&
                                a.jsx('span', {
                                  className:
                                    'px-2 py-0.5 rounded-md bg-red-500/10 text-red-500 text-[10px] font-bold uppercase',
                                  children: t('block'),
                                }),
                              a.jsx('span', {
                                className: `px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${(d = e.planName) != null && d.toLowerCase().includes('pro') ? 'bg-amber-500/10 text-amber-500' : (j = e.planName) != null && j.toLowerCase().includes('founder') ? 'bg-purple-500/10 text-purple-500' : 'bg-primary/10 text-primary'}`,
                                children: e.planName || e.role || 'Free Plan',
                              }),
                            ],
                          }),
                          a.jsxs('div', {
                            className: 'flex items-center gap-2',
                            children: [
                              a.jsx('button', {
                                onClick: () => S(b === (e._id || e.id) ? null : e._id || e.id),
                                className:
                                  'p-2 rounded-lg hover:bg-primary/10 text-subtext hover:text-primary transition-all',
                                title: t('manage'),
                                children: a.jsx($, { className: 'w-4 h-4' }),
                              }),
                              a.jsx('button', {
                                onClick: () => _(e._id || e.id, e.isBlocked),
                                className: `p-2 rounded-lg transition-all ${e.isBlocked ? 'hover:bg-green-500/10 text-green-500' : 'hover:bg-amber-500/10 text-amber-500'}`,
                                title: e.isBlocked ? t('unblock') : t('block'),
                                children: e.isBlocked
                                  ? a.jsx(z, { className: 'w-4 h-4' })
                                  : a.jsx(Q, { className: 'w-4 h-4' }),
                              }),
                              a.jsx('button', {
                                onClick: () => c({ isOpen: !0, userId: e._id || e.id }),
                                className:
                                  'p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-all',
                                title: t('delete'),
                                children: a.jsx(q, { className: 'w-4 h-4' }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      b === (e._id || e.id) &&
                        a.jsx(N.div, {
                          initial: { height: 0, opacity: 0 },
                          animate: { height: 'auto', opacity: 1 },
                          exit: { height: 0, opacity: 0 },
                          className: 'overflow-hidden border-t border-white/10 mt-3 pt-3',
                          children: a.jsxs('div', {
                            className: 'flex flex-wrap items-center gap-2',
                            children: [
                              a.jsxs('select', {
                                className:
                                  'flex-1 min-w-[120px] bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-lg px-2 py-1.5 text-xs text-maintext',
                                value: o.planName,
                                onChange: r => h({ ...o, planName: r.target.value }),
                                children: [
                                  a.jsx('option', { value: '', children: t('selectPlan') }),
                                  D.map(r =>
                                    a.jsx(
                                      'option',
                                      { value: r.planName, children: r.planName },
                                      r._id
                                    )
                                  ),
                                ],
                              }),
                              a.jsx('input', {
                                type: 'date',
                                className:
                                  'flex-1 min-w-[120px] bg-white/20 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-lg px-2 py-1.5 text-xs text-maintext',
                                value: o.expiryDate,
                                onChange: r => h({ ...o, expiryDate: r.target.value }),
                              }),
                              a.jsx('button', {
                                onClick: () => B(e._id || e.id),
                                disabled: f === (e._id || e.id),
                                className:
                                  'px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-bold hover:opacity-90 transition-all whitespace-nowrap',
                                children: f === (e._id || e.id) ? t('loading') : t('upgrade'),
                              }),
                            ],
                          }),
                        }),
                    ],
                  },
                  e._id || e.id
                );
              }),
            ],
          }),
          a.jsx(F, {
            isOpen: u.isOpen,
            onClose: () => c({ isOpen: !1, userId: null }),
            onConfirm: A,
            title: t('deleteUserTitle'),
            description: t('deleteUserDesc'),
          }),
        ],
      });
};
export { W as default };
