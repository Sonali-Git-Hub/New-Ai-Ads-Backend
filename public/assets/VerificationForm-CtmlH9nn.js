import {
  a6 as E,
  ab as R,
  r as n,
  a1 as o,
  a as e,
  ac as w,
  a2 as y,
} from './vendor-core-CQEPDqS3.js';
import { u as V, a as D, g as L, A as p, b as v, s as U } from './index-BI8F-Wud.js';
import { m as l, A as I } from './vendor-animation-BxjMrqk0.js';
import { a8 as P, b6 as F, c as O, a3 as q, ay as B } from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
function Y() {
  const m = E(),
    k = R(),
    { t: G } = V(),
    j = D(t => t.setUser),
    [c, N] = n.useState(''),
    [u, h] = n.useState(!1),
    [f, r] = n.useState(''),
    [b, g] = n.useState(!1),
    x = L(),
    s = (x == null ? void 0 : x.email) || '';
  n.useEffect(() => {
    s || (o.error('User session not found. Please sign up again.'), m(p.SIGNUP));
  }, [s, m]);
  const S = async t => {
      var a, i;
      if ((t.preventDefault(), c.length !== 6)) {
        r('Please enter a 6-digit code.');
        return;
      }
      (h(!0), r(''));
      try {
        const d = await y.post(v.emailVerificationApi, { code: c, email: s }),
          C = U(d.data);
        (j({ user: C }),
          o.success('Email verified successfully!'),
          m(p.DASHBOARD, { state: k.state }));
      } catch (d) {
        (console.error('Verification Error:', d),
          r(
            ((i = (a = d.response) == null ? void 0 : a.data) == null ? void 0 : i.error) ||
              'Verification failed. Please check the code.'
          ),
          o.error('Invalid verification code.'));
      } finally {
        h(!1);
      }
    },
    A = async () => {
      var t, a;
      (g(!0), r(''));
      try {
        (await y.post(v.resendCode, { email: s }),
          o.success('Verification code resent successfully!'));
      } catch (i) {
        (console.error('Resend Error:', i),
          r(
            ((a = (t = i.response) == null ? void 0 : t.data) == null ? void 0 : a.error) ||
              'Failed to resend code.'
          ),
          o.error('Failed to resend code.'));
      } finally {
        g(!1);
      }
    };
  return e.jsxs('div', {
    className:
      'min-h-screen flex items-center justify-center relative overflow-hidden selection:bg-primary/20 bg-[#f8fafc] dark:bg-[#020617] aisa-scalable-text',
    children: [
      e.jsxs('div', {
        className: 'fixed inset-0 pointer-events-none overflow-hidden',
        children: [
          e.jsx(l.div, {
            animate: { x: [0, 80, 0], y: [0, 40, 0], scale: [1, 1.2, 1] },
            transition: { duration: 15, repeat: 1 / 0, ease: 'easeInOut' },
            className:
              'absolute top-[-5%] right-[-5%] w-[50%] h-[50%] bg-primary/20 dark:bg-primary/10 blur-[140px] rounded-full',
          }),
          e.jsx(l.div, {
            animate: { x: [0, -80, 0], y: [0, -40, 0], scale: [1, 1.1, 1] },
            transition: { duration: 18, repeat: 1 / 0, ease: 'easeInOut' },
            className:
              'absolute bottom-[-5%] left-[-5%] w-[50%] h-[50%] bg-primary/20 dark:bg-primary/10 blur-[140px] rounded-full',
          }),
        ],
      }),
      e.jsxs('div', {
        className: 'relative w-full max-w-[420px] px-4',
        children: [
          e.jsxs(l.div, {
            initial: { opacity: 0, scale: 0.95, y: 20 },
            animate: { opacity: 1, scale: 1, y: 0 },
            className:
              'relative overflow-hidden bg-white/20 dark:bg-white/[0.02] backdrop-blur-3xl border border-white/40 dark:border-white/10 p-10 rounded-[3.5rem] shadow-2xl text-center ring-1 ring-white/20',
            children: [
              e.jsxs('div', {
                className: 'mb-10',
                children: [
                  e.jsx('div', {
                    className:
                      'inline-flex items-center justify-center p-5 bg-primary rounded-[2rem] mb-6 shadow-xl shadow-primary/20',
                    children: e.jsx(P, { className: 'w-7 h-7 text-white' }),
                  }),
                  e.jsx('h2', {
                    className:
                      'text-3xl font-black text-slate-800 dark:text-white mb-2 tracking-tighter uppercase leading-tight',
                    children: 'Verify Your Email',
                  }),
                  e.jsxs('div', {
                    className: 'flex flex-col items-center gap-1',
                    children: [
                      e.jsx('p', {
                        className:
                          'text-slate-500 dark:text-slate-400 text-xs font-black uppercase tracking-[0.2em]',
                        children: "We've sent a 6-digit code to",
                      }),
                      e.jsxs('div', {
                        className:
                          'flex items-center gap-2.5 px-3.5 py-1.5 bg-white/40 dark:bg-white/5 rounded-full border border-white/40 dark:border-white/10 mt-2',
                        children: [
                          e.jsx('span', {
                            className: 'text-base font-bold text-slate-700 dark:text-white',
                            children: s,
                          }),
                          e.jsx(w, {
                            to: '/signup',
                            className:
                              'p-1 hover:bg-white/40 dark:hover:bg-white/10 rounded-full transition-colors text-primary',
                            children: e.jsx(F, { className: 'w-3.5 h-3.5' }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              e.jsx(I, {
                mode: 'wait',
                children:
                  f &&
                  e.jsxs(l.div, {
                    initial: { opacity: 0, height: 0 },
                    animate: { opacity: 1, height: 'auto' },
                    exit: { opacity: 0, height: 0 },
                    className:
                      'mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-black uppercase tracking-widest flex items-center gap-2 justify-center backdrop-blur-md',
                    children: [e.jsx(O, { className: 'w-4 h-4' }), f],
                  }),
              }),
              e.jsxs('form', {
                onSubmit: S,
                className: 'space-y-8',
                autoComplete: 'off',
                children: [
                  e.jsx('div', {
                    className: 'relative',
                    children: e.jsx('input', {
                      type: 'text',
                      name: 'otp',
                      autoComplete: 'one-time-code',
                      maxLength: 6,
                      required: !0,
                      value: c,
                      onChange: t => {
                        const a = t.target.value.replace(/\D/g, '');
                        a.length <= 6 && N(a);
                      },
                      placeholder: '······',
                      className: `w-full text-center text-5xl tracking-[0.4em] py-7 bg-white/30 dark:bg-slate-900/40 border border-white/50 dark:border-white/10 rounded-[2rem] \r
                                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent \r
                                     transition-all text-slate-800 dark:text-white font-black placeholder:text-slate-400/50 placeholder:tracking-normal backdrop-blur-md shadow-inner`,
                      autoFocus: !0,
                    }),
                  }),
                  e.jsx(l.button, {
                    whileHover: { y: -5, scale: 1.02 },
                    whileTap: { scale: 0.98 },
                    type: 'submit',
                    disabled: u || c.length !== 6,
                    className: `w-full py-5 bg-primary rounded-[2rem] font-black text-sm uppercase tracking-widest text-white shadow-xl shadow-primary/30 \r
                                 hover:shadow-primary/50 transition-all duration-300 \r
                                 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 active:scale-95`,
                    children: u
                      ? e.jsx('div', {
                          className:
                            'w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin',
                        })
                      : e.jsxs(e.Fragment, {
                          children: [
                            e.jsx('span', { children: 'Verify Email' }),
                            e.jsx(q, { className: 'w-5 h-5' }),
                          ],
                        }),
                  }),
                ],
              }),
              e.jsxs('div', {
                className:
                  'mt-10 pt-8 border-t border-white/10 dark:border-slate-800/50 text-center',
                children: [
                  e.jsx('p', {
                    className: 'text-xs font-black text-slate-400 uppercase tracking-widest mb-3',
                    children: "Didn't receive the code?",
                  }),
                  e.jsx('button', {
                    type: 'button',
                    onClick: A,
                    disabled: b,
                    className:
                      'text-primary hover:underline text-sm font-black uppercase tracking-widest transition-all disabled:opacity-50',
                    children: b ? 'Sending...' : 'Request New Code',
                  }),
                ],
              }),
            ],
          }),
          e.jsxs(w, {
            to: p.SIGNUP,
            className:
              'mt-10 flex items-center justify-center gap-2 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 font-black text-[10px] uppercase tracking-widest transition-all group',
            children: [
              e.jsx(B, {
                className: 'w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform',
              }),
              'Back to Signup',
            ],
          }),
        ],
      }),
    ],
  });
}
export { Y as default };
