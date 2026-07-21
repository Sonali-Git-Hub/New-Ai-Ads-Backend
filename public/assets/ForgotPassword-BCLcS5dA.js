import { a6 as S, r, a as e, ac as O, a2 as w, a1 as n } from './vendor-core-CQEPDqS3.js';
import { l as T, b, A as E } from './index-BI8F-Wud.js';
import { m as s, A } from './vendor-animation-BxjMrqk0.js';
import {
  N as L,
  b4 as g,
  a8 as I,
  b7 as f,
  a3 as R,
  b5 as z,
  E as F,
  ax as q,
  ay as D,
} from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
const M = () => {
  const y = S(),
    [x, j] = r.useState(''),
    [p, k] = r.useState(''),
    [m, v] = r.useState(''),
    [i, h] = r.useState(1),
    [c, d] = r.useState(!1),
    [u, N] = r.useState(!1),
    P = async t => {
      var l, o;
      (t.preventDefault(), d(!0));
      try {
        const a = await w.post(b.forgotPassword, { email: x });
        (n.success(a.data.message || 'OTP sent successfully!'), h(2));
      } catch (a) {
        n.error(
          ((o = (l = a.response) == null ? void 0 : l.data) == null ? void 0 : o.error) ||
            'Failed to send OTP. Please try again.'
        );
      } finally {
        d(!1);
      }
    },
    C = async t => {
      var l, o;
      if ((t.preventDefault(), p.length !== 6)) {
        n.error('Please enter a valid 6-digit OTP.');
        return;
      }
      d(!0);
      try {
        const a = await w.post(b.resetPassword, { email: x, otp: p, newPassword: m });
        (n.success(a.data.message || 'Password updated successfully!'),
          setTimeout(() => {
            y(E.LOGIN);
          }, 2e3));
      } catch (a) {
        n.error(
          ((o = (l = a.response) == null ? void 0 : l.data) == null ? void 0 : o.error) ||
            'Invalid OTP or session expired.'
        );
      } finally {
        d(!1);
      }
    };
  return e.jsxs('div', {
    className:
      'min-h-screen flex items-center justify-center relative overflow-hidden selection:bg-primary/20 bg-[#f8fafc] dark:bg-[#020617] aisa-scalable-text',
    children: [
      e.jsxs('div', {
        className: 'fixed inset-0 pointer-events-none overflow-hidden',
        children: [
          e.jsx(s.div, {
            animate: { x: [0, 80, 0], y: [0, 40, 0], scale: [1, 1.2, 1] },
            transition: { duration: 15, repeat: 1 / 0, ease: 'easeInOut' },
            className:
              'absolute top-[-5%] right-[-5%] w-[50%] h-[50%] bg-primary/20 dark:bg-primary/10 blur-[140px] rounded-full',
          }),
          e.jsx(s.div, {
            animate: { x: [0, -80, 0], y: [0, -40, 0], scale: [1, 1.1, 1] },
            transition: { duration: 18, repeat: 1 / 0, ease: 'easeInOut' },
            className:
              'absolute bottom-[-5%] left-[-5%] w-[50%] h-[50%] bg-primary/20 dark:bg-primary/10 blur-[140px] rounded-full',
          }),
        ],
      }),
      e.jsxs('div', {
        className: 'relative w-full max-w-[440px] px-4 flex flex-col items-center',
        children: [
          e.jsx('div', {
            className: 'w-full flex justify-center mb-6 shrink-0 z-[60]',
            children: e.jsx('img', {
              src: T,
              alt: 'AISA™ Logo',
              className:
                'w-[70px] sm:w-[90px] h-auto object-contain brightness-110 drop-shadow-2xl',
            }),
          }),
          e.jsxs(s.div, {
            initial: { opacity: 0, scale: 0.95, y: 20 },
            animate: { opacity: 1, scale: 1, y: 0 },
            className:
              'relative overflow-hidden bg-white/20 dark:bg-white/[0.02] backdrop-blur-3xl border border-white/40 dark:border-white/10 p-10 rounded-[3.5rem] shadow-2xl text-center ring-1 ring-white/20',
            children: [
              e.jsxs('div', {
                className: 'mb-10',
                children: [
                  e.jsx('div', {
                    className: `inline-flex items-center justify-center p-5 rounded-[2rem] mb-6 shadow-xl transition-all duration-500 ${i === 1 ? 'bg-primary shadow-primary/20' : 'bg-green-600 shadow-green-600/20'}`,
                    children:
                      i === 1
                        ? e.jsx(L, { className: 'w-8 h-8 text-white' })
                        : e.jsx(g, { className: 'w-8 h-8 text-white' }),
                  }),
                  e.jsx('h2', {
                    className:
                      'text-3xl font-black text-slate-800 dark:text-white mb-2 tracking-tighter uppercase',
                    children: i === 1 ? 'Reset Password' : 'Verify & Reset',
                  }),
                  e.jsx('p', {
                    className:
                      'text-slate-500 dark:text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]',
                    children:
                      i === 1
                        ? 'Enter your email to receive an OTP'
                        : 'Enter the OTP sent to your email',
                  }),
                ],
              }),
              e.jsx(A, {
                mode: 'wait',
                children:
                  i === 1
                    ? e.jsxs(
                        s.form,
                        {
                          initial: { opacity: 0, x: -20 },
                          animate: { opacity: 1, x: 0 },
                          exit: { opacity: 0, x: 20 },
                          onSubmit: P,
                          className: 'space-y-6',
                          autoComplete: 'off',
                          children: [
                            e.jsxs('div', {
                              className: 'relative group',
                              children: [
                                e.jsx('div', {
                                  className:
                                    'absolute inset-0 bg-white/30 dark:bg-slate-900/40 rounded-2xl blur-sm transition-all group-focus-within:bg-white/50 dark:group-focus-within:bg-slate-900/60',
                                }),
                                e.jsx(I, {
                                  className:
                                    'absolute left-5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400 group-focus-within:text-primary transition-colors z-10',
                                }),
                                e.jsx('input', {
                                  type: 'email',
                                  value: x,
                                  onChange: t => j(t.target.value),
                                  placeholder: 'Email Address',
                                  className:
                                    'relative w-full bg-white/20 dark:bg-slate-800/20 border border-white/30 dark:border-white/5 rounded-2xl py-4.5 pl-14 pr-4 text-slate-700 dark:text-white placeholder-slate-400/70 focus:outline-none focus:ring-1 focus:ring-white/50 dark:focus:ring-white/10 transition-all font-medium text-sm backdrop-blur-md',
                                  required: !0,
                                }),
                              ],
                            }),
                            e.jsx(s.button, {
                              whileHover: { y: -5, scale: 1.02 },
                              whileTap: { scale: 0.98 },
                              type: 'submit',
                              disabled: c,
                              className:
                                'w-full py-4.5 bg-primary rounded-3xl font-black text-sm uppercase tracking-widest text-white shadow-xl shadow-primary/30 hover:shadow-primary/50 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-3',
                              children: c
                                ? e.jsx(f, { className: 'w-5 h-5 animate-spin' })
                                : e.jsxs(e.Fragment, {
                                    children: [
                                      e.jsx('span', { children: 'Send OTP' }),
                                      ' ',
                                      e.jsx(R, { className: 'w-4 h-4' }),
                                    ],
                                  }),
                            }),
                          ],
                        },
                        'step1'
                      )
                    : e.jsxs(
                        s.form,
                        {
                          initial: { opacity: 0, x: 20 },
                          animate: { opacity: 1, x: 0 },
                          exit: { opacity: 0, x: -20 },
                          onSubmit: C,
                          className: 'space-y-6 text-left',
                          autoComplete: 'off',
                          children: [
                            e.jsxs('div', {
                              children: [
                                e.jsx('label', {
                                  className:
                                    'text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block ml-2',
                                  children: 'Verification Code',
                                }),
                                e.jsx('input', {
                                  type: 'text',
                                  name: 'otp',
                                  autoComplete: 'one-time-code',
                                  maxLength: 6,
                                  value: p,
                                  onChange: t => k(t.target.value.replace(/\D/g, '')),
                                  placeholder: '000000',
                                  className:
                                    'w-full text-center text-2xl tracking-[0.5em] py-4 bg-white/30 dark:bg-slate-900/40 border border-white/50 dark:border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all text-slate-800 dark:text-white font-black placeholder:text-slate-400/20 backdrop-blur-md shadow-inner',
                                  required: !0,
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'relative group',
                              children: [
                                e.jsx('label', {
                                  className:
                                    'text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block ml-2',
                                  children: 'New Password',
                                }),
                                e.jsxs('div', {
                                  className: 'relative',
                                  children: [
                                    e.jsx(g, {
                                      className:
                                        'absolute left-5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400 group-focus-within:text-green-500 transition-colors z-10',
                                    }),
                                    e.jsx('input', {
                                      type: u ? 'text' : 'password',
                                      name: 'new-password',
                                      autoComplete: 'new-password',
                                      value: m,
                                      onChange: t => v(t.target.value),
                                      placeholder: '••••••••',
                                      className:
                                        'w-full bg-white/20 dark:bg-slate-800/20 border border-white/30 dark:border-white/5 rounded-2xl py-4.5 pl-14 pr-12 text-slate-700 dark:text-white placeholder-slate-400/70 focus:outline-none focus:ring-1 focus:ring-white/50 dark:focus:ring-white/10 transition-all font-medium text-sm backdrop-blur-md',
                                      required: !0,
                                    }),
                                    e.jsx('button', {
                                      type: 'button',
                                      onClick: () => N(!u),
                                      className:
                                        'absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-green-500 transition-colors z-10',
                                      children: u
                                        ? e.jsx(z, { className: 'w-4 h-4' })
                                        : e.jsx(F, { className: 'w-4 h-4' }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsx(s.button, {
                              whileHover: { y: -5, scale: 1.02 },
                              whileTap: { scale: 0.98 },
                              type: 'submit',
                              disabled: c,
                              className:
                                'w-full py-4.5 bg-green-600 rounded-3xl font-black text-sm uppercase tracking-widest text-white shadow-xl shadow-green-600/30 hover:shadow-green-600/50 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-3',
                              children: c
                                ? e.jsx(f, { className: 'w-5 h-5 animate-spin' })
                                : e.jsxs(e.Fragment, {
                                    children: [
                                      e.jsx('span', { children: 'Reset Password' }),
                                      ' ',
                                      e.jsx(q, { className: 'w-4 h-4' }),
                                    ],
                                  }),
                            }),
                            e.jsx('button', {
                              type: 'button',
                              onClick: () => h(1),
                              className:
                                'w-full text-center text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors',
                              children: 'Change Email?',
                            }),
                          ],
                        },
                        'step2'
                      ),
              }),
              e.jsx('div', {
                className: 'mt-10 pt-8 border-t border-white/10 dark:border-slate-800/50',
                children: e.jsxs(O, {
                  to: '/login',
                  className:
                    'flex items-center justify-center gap-2 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 font-black text-[10px] uppercase tracking-widest transition-all group',
                  children: [
                    e.jsx(D, {
                      className: 'w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform',
                    }),
                    'Back to Login',
                  ],
                }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
};
export { M as default };
