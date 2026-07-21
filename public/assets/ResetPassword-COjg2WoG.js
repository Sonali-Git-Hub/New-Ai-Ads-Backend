import { ag as v, a6 as y, r as s, a as e, a2 as P } from './vendor-core-CQEPDqS3.js';
import { b as S } from './index-BI8F-Wud.js';
import { ax as C, L as h, b5 as E, E as k, b7 as L } from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
import './vendor-animation-BxjMrqk0.js';
const D = () => {
  const { token: p } = v(),
    w = y(),
    [r, f] = s.useState(''),
    [o, g] = s.useState(''),
    [a, j] = s.useState(!1),
    [i, d] = s.useState(''),
    [c, l] = s.useState(''),
    [m, x] = s.useState(!1),
    N = async t => {
      var u, b;
      if ((t.preventDefault(), r !== o)) {
        l("Passwords don't match");
        return;
      }
      (x(!0), d(''), l(''));
      try {
        const n = await P.post(`${S.resetPassword}/${p}`, { password: r, confirmPassword: o });
        (d(n.data.message),
          setTimeout(() => {
            w('/login');
          }, 2e3));
      } catch (n) {
        l(
          ((b = (u = n.response) == null ? void 0 : u.data) == null ? void 0 : b.error) ||
            'Something went wrong. Please try again.'
        );
      } finally {
        x(!1);
      }
    };
  return e.jsx('div', {
    className:
      'min-h-screen flex items-center justify-center relative overflow-hidden px-4 bg-surface',
    children: e.jsx('div', {
      className: 'relative z-10 w-full max-w-md',
      children: e.jsxs('div', {
        className: 'bg-white border border-border p-8 rounded-3xl shadow-xl',
        children: [
          e.jsxs('div', {
            className: 'text-center mb-8',
            children: [
              e.jsx('h1', {
                className: 'text-3xl font-bold text-maintext mb-2',
                children: 'Reset Password',
              }),
              e.jsx('p', { className: 'text-subtext', children: 'Enter your new password below.' }),
            ],
          }),
          i &&
            e.jsxs('div', {
              className:
                'mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-600 text-sm text-center flex items-center justify-center gap-2',
              children: [e.jsx(C, { className: 'w-5 h-5' }), i],
            }),
          c &&
            e.jsx('div', {
              className:
                'mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-600 text-sm text-center',
              children: c,
            }),
          e.jsxs('form', {
            onSubmit: N,
            className: 'space-y-6',
            children: [
              e.jsxs('div', {
                children: [
                  e.jsx('label', {
                    className: 'block text-sm font-medium text-maintext mb-2 ml-1',
                    children: 'New Password',
                  }),
                  e.jsxs('div', {
                    className: 'relative',
                    children: [
                      e.jsx(h, { className: 'absolute left-4 top-3.5 w-5 h-5 text-subtext' }),
                      e.jsx('input', {
                        type: a ? 'text' : 'password',
                        value: r,
                        onChange: t => f(t.target.value),
                        className:
                          'w-full bg-surface border border-border rounded-xl py-3 pl-12 pr-10 text-maintext placeholder-subtext focus:outline-none focus:ring-2 focus:ring-primary transition-all',
                        placeholder: '••••••••',
                        required: !0,
                        minLength: 6,
                      }),
                      e.jsx('button', {
                        type: 'button',
                        onClick: () => j(!a),
                        className:
                          'absolute right-3 top-3.5 text-subtext hover:text-maintext transition-colors',
                        children: a
                          ? e.jsx(E, { className: 'w-5 h-5' })
                          : e.jsx(k, { className: 'w-5 h-5' }),
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs('div', {
                children: [
                  e.jsx('label', {
                    className: 'block text-sm font-medium text-maintext mb-2 ml-1',
                    children: 'Confirm New Password',
                  }),
                  e.jsxs('div', {
                    className: 'relative',
                    children: [
                      e.jsx(h, { className: 'absolute left-4 top-3.5 w-5 h-5 text-subtext' }),
                      e.jsx('input', {
                        type: a ? 'text' : 'password',
                        value: o,
                        onChange: t => g(t.target.value),
                        className:
                          'w-full bg-surface border border-border rounded-xl py-3 pl-12 pr-10 text-maintext placeholder-subtext focus:outline-none focus:ring-2 focus:ring-primary transition-all',
                        placeholder: '••••••••',
                        required: !0,
                        minLength: 6,
                      }),
                    ],
                  }),
                ],
              }),
              e.jsx('button', {
                type: 'submit',
                disabled: m,
                className:
                  'w-full py-3.5 bg-primary rounded-xl font-bold text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center',
                children: m
                  ? e.jsxs(e.Fragment, {
                      children: [
                        e.jsx(L, { className: 'w-5 h-5 animate-spin mr-2' }),
                        'Resetting Password...',
                      ],
                    })
                  : 'Reset Password',
              }),
            ],
          }),
        ],
      }),
    }),
  });
};
export { D as default };
