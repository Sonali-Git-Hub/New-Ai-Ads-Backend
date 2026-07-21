import {
  a6 as J,
  ab as Q,
  r as a,
  az as W,
  a as e,
  ac as O,
  a2 as b,
  a1 as X,
} from './vendor-core-CQEPDqS3.js';
import {
  u as Y,
  a as ee,
  l as te,
  b as f,
  T as ae,
  P as se,
  C as re,
  s as E,
  A as T,
  c as L,
} from './index-BI8F-Wud.js';
import { m as o, A as oe } from './vendor-animation-BxjMrqk0.js';
import {
  c as le,
  w as ie,
  a8 as ne,
  b4 as ce,
  b5 as de,
  E as ue,
  ay as pe,
} from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
const we = () => {
  const w = J(),
    v = Q(),
    { t: l } = Y(),
    y = ee(t => t.setUser),
    [k, H] = a.useState(''),
    [p, U] = a.useState(''),
    [j, V] = a.useState(''),
    [m, B] = a.useState(!1),
    [N, g] = a.useState(!1),
    [S, i] = a.useState(null),
    [C, x] = a.useState(null),
    [A, P] = a.useState(!1),
    [r, D] = a.useState(!1),
    [M, I] = a.useState(!1),
    [_, G] = a.useState(!1),
    [R, z] = a.useState(!1),
    $ = async t => {
      var n, c;
      if (
        (t.preventDefault(),
        g(!0),
        i(null),
        x(null),
        !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(p))
      ) {
        (x(l('passwordValidation')), g(!1));
        return;
      }
      try {
        const s = {
            name: j,
            email: k,
            password: p,
            acceptedTerms: !0,
            acceptedPrivacy: !0,
            acceptedCookiePolicy: !0,
            termsVersion: 'v1.2',
            privacyVersion: 'v1.1',
            cookiePolicyVersion: '1.0',
          },
          u = await b.post(f.signUp, s);
        (E(u.data),
          y({ user: u.data }),
          w(T.E_Verification, { state: v.state }),
          console.log('[SIGNUP] Standard signup success, initiating merge...'),
          L.mergeGuestChats());
      } catch (s) {
        i(
          ((c = (n = s.response) == null ? void 0 : n.data) == null ? void 0 : c.error) ||
            'Registration failed.'
        );
      } finally {
        g(!1);
      }
    },
    F = W({
      onSuccess: async t => {
        var h, n, c;
        (console.log('[Google Signup] Success callback received:', t), P(!0), i(null), x(null));
        try {
          const s = await b.get('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: { Authorization: `Bearer ${t.access_token}` },
          });
          console.log('[Google Signup] User info:', s.data);
          const { email: u, name: q, picture: Z } = s.data,
            d = await b.post(f.googleLogin, {
              credential: t.access_token,
              email: u,
              name: q,
              picture: Z,
              acceptedTerms: !0,
              acceptedPrivacy: !0,
              acceptedCookiePolicy: !0,
              termsVersion: 'v1.2',
              privacyVersion: 'v1.1',
              cookiePolicyVersion: '1.0',
            });
          (console.log('[Google Signup] Backend response:', d.data),
            X.success('Signed up with Google!'));
          const K = ((h = v.state) == null ? void 0 : h.from) || T.DASHBOARD;
          (E(d.data),
            y({ user: d.data }),
            localStorage.setItem('userId', d.data.id),
            localStorage.setItem('token', d.data.token),
            w(K, { replace: !0 }),
            console.log('[SIGNUP] Google signup success, initiating merge...'),
            L.mergeGuestChats());
        } catch (s) {
          (console.error('[Google Signup] Error:', s),
            i(
              ((c = (n = s.response) == null ? void 0 : n.data) == null ? void 0 : c.error) ||
                'Google signup failed'
            ));
        } finally {
          P(!1);
        }
      },
      onError: t => {
        (console.error('[Google Signup] Google OAuth Error:', t),
          i('Google signup was cancelled or failed'));
      },
    });
  return e.jsxs('div', {
    className:
      'min-h-screen flex items-center justify-center relative overflow-hidden selection:bg-primary/20 bg-[#f8fafc] dark:bg-[#020617] aisa-scalable-text',
    children: [
      e.jsxs('div', {
        className: 'fixed inset-0 pointer-events-none overflow-hidden',
        children: [
          e.jsx(o.div, {
            animate: { x: [0, 80, 0], y: [0, 40, 0], scale: [1, 1.2, 1] },
            transition: { duration: 15, repeat: 1 / 0, ease: 'easeInOut' },
            className:
              'absolute top-[-5%] right-[-5%] w-[50%] h-[50%] bg-primary/20 dark:bg-primary/10 blur-[140px] rounded-full',
          }),
          e.jsx(o.div, {
            animate: { x: [0, -80, 0], y: [0, -40, 0], scale: [1, 1.1, 1] },
            transition: { duration: 18, repeat: 1 / 0, ease: 'easeInOut' },
            className:
              'absolute bottom-[-5%] left-[-5%] w-[50%] h-[50%] bg-primary/20 dark:bg-primary/10 blur-[140px] rounded-full',
          }),
          e.jsx(o.div, {
            animate: { opacity: [0.3, 0.6, 0.3] },
            transition: { duration: 10, repeat: 1 / 0, ease: 'easeInOut' },
            className:
              'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-primary/10 dark:bg-primary/5 blur-[160px] rounded-full',
          }),
        ],
      }),
      e.jsxs('div', {
        className: 'relative w-full max-w-5xl flex flex-col items-center p-4',
        children: [
          e.jsx('div', {
            className: 'w-full flex justify-center mb-3 shrink-0 z-[60]',
            children: e.jsx('img', {
              src: te,
              alt: 'AISA™ Logo',
              className:
                'w-[60px] sm:w-[75px] h-auto object-contain brightness-110 drop-shadow-2xl',
            }),
          }),
          e.jsxs(o.div, {
            initial: { opacity: 0, scale: 0.95, y: 30 },
            animate: { opacity: 1, scale: 1, y: 0 },
            transition: { duration: 0.8 },
            className: 'relative z-50 w-full max-w-[400px] transition-all',
            children: [
              e.jsxs('div', {
                className:
                  'relative overflow-hidden bg-white/10 dark:bg-white/[0.04] backdrop-blur-[64px] border border-white/60 dark:border-white/10 py-6 px-8 rounded-[2.5rem] shadow-[0_32px_120px_-20px_rgba(0,0,0,0.12)] text-center ring-1 ring-white/30 transition-all hover:bg-white/15 dark:hover:bg-white/[0.06] group/card',
                children: [
                  e.jsx('div', {
                    className:
                      'absolute -top-[100%] -left-[100%] w-[300%] h-[300%] bg-gradient-to-br from-white/10 via-transparent to-transparent rotate-45 pointer-events-none transition-transform duration-1000 group-hover/card:translate-x-1/2 group-hover/card:translate-y-1/2',
                  }),
                  e.jsxs('div', {
                    className: 'text-center mb-5 relative',
                    children: [
                      e.jsx('h2', {
                        className:
                          'text-2xl font-black text-slate-800 dark:text-white mb-1.5 tracking-tighter uppercase',
                        children: l('createAccount'),
                      }),
                      e.jsx('p', {
                        className:
                          'text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]',
                        children: l('joinAISA'),
                      }),
                    ],
                  }),
                  e.jsx(oe, {
                    mode: 'wait',
                    children:
                      (S || C) &&
                      e.jsxs(o.div, {
                        initial: { opacity: 0, y: -10 },
                        animate: { opacity: 1, y: 0 },
                        className:
                          'mb-8 p-3 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 justify-center backdrop-blur-md',
                        children: [e.jsx(le, { className: 'w-3.5 h-3.5' }), S || C],
                      }),
                  }),
                  e.jsxs('form', {
                    onSubmit: $,
                    className: 'space-y-4',
                    children: [
                      e.jsxs('div', {
                        className: 'relative group',
                        children: [
                          e.jsx('div', {
                            className:
                              'absolute inset-0 bg-white/30 dark:bg-slate-900/40 rounded-2xl blur-sm transition-all group-focus-within:bg-white/50 dark:group-focus-within:bg-slate-900/60',
                          }),
                          e.jsx(ie, {
                            className:
                              'absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-cyan-500 transition-colors z-10',
                          }),
                          e.jsx('input', {
                            type: 'text',
                            name: 'name',
                            autoComplete: 'name',
                            value: j,
                            onChange: t => V(t.target.value),
                            placeholder: 'Full Name',
                            className:
                              'relative w-full bg-white/20 dark:bg-slate-800/20 border border-white/30 dark:border-white/5 rounded-2xl py-3 pl-12 pr-4 text-slate-700 dark:text-white placeholder-slate-400/70 focus:outline-none focus:ring-1 focus:ring-white/50 dark:focus:ring-white/10 transition-all font-medium text-sm backdrop-blur-md',
                            required: !0,
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'relative group',
                        children: [
                          e.jsx('div', {
                            className:
                              'absolute inset-0 bg-white/30 dark:bg-slate-900/40 rounded-2xl blur-sm transition-all group-focus-within:bg-white/50 dark:group-focus-within:bg-slate-900/60',
                          }),
                          e.jsx(ne, {
                            className:
                              'absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-cyan-500 transition-colors z-10',
                          }),
                          e.jsx('input', {
                            type: 'email',
                            name: 'email',
                            autoComplete: 'email',
                            value: k,
                            onChange: t => H(t.target.value),
                            placeholder: 'Email Address',
                            className:
                              'relative w-full bg-white/20 dark:bg-slate-800/20 border border-white/30 dark:border-white/5 rounded-2xl py-3 pl-12 pr-4 text-slate-700 dark:text-white placeholder-slate-400/70 focus:outline-none focus:ring-1 focus:ring-white/50 dark:focus:ring-white/10 transition-all font-medium text-sm backdrop-blur-md',
                            required: !0,
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'relative group',
                        children: [
                          e.jsx('div', {
                            className:
                              'absolute inset-0 bg-white/30 dark:bg-slate-900/40 rounded-2xl blur-sm transition-all group-focus-within:bg-white/50 dark:group-focus-within:bg-slate-900/60',
                          }),
                          e.jsx(ce, {
                            className:
                              'absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-cyan-500 transition-colors z-10',
                          }),
                          e.jsx('input', {
                            type: m ? 'text' : 'password',
                            name: 'password',
                            autoComplete: 'new-password',
                            value: p,
                            onChange: t => U(t.target.value),
                            placeholder: 'Secure Password',
                            className:
                              'relative w-full bg-white/20 dark:bg-slate-800/20 border border-white/30 dark:border-white/5 rounded-2xl py-3 pl-12 pr-10 text-slate-700 dark:text-white placeholder-slate-400/70 focus:outline-none focus:ring-1 focus:ring-white/50 dark:focus:ring-white/10 transition-all font-medium tracking-[0.4em] text-sm backdrop-blur-md',
                            required: !0,
                          }),
                          e.jsx('button', {
                            type: 'button',
                            onClick: () => B(!m),
                            className:
                              'absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-500 transition-colors z-10',
                            children: m
                              ? e.jsx(de, { className: 'w-4 h-4' })
                              : e.jsx(ue, { className: 'w-4 h-4' }),
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'flex items-start gap-3 mt-2 px-1',
                        children: [
                          e.jsx('input', {
                            type: 'checkbox',
                            id: 'terms-agree',
                            checked: r,
                            onChange: t => D(t.target.checked),
                            className:
                              'mt-1 w-4 h-4 accent-primary rounded border-slate-300 cursor-pointer shrink-0',
                          }),
                          e.jsxs('label', {
                            htmlFor: 'terms-agree',
                            className:
                              'text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed cursor-pointer select-none',
                            children: [
                              'I agree to the',
                              ' ',
                              e.jsx('button', {
                                type: 'button',
                                onClick: t => {
                                  (t.preventDefault(), I(!0));
                                },
                                className:
                                  'text-primary hover:underline font-semibold bg-transparent border-0 p-0 align-baseline cursor-pointer',
                                children: 'Terms of Service',
                              }),
                              ',',
                              ' ',
                              e.jsx('button', {
                                type: 'button',
                                onClick: t => {
                                  (t.preventDefault(), G(!0));
                                },
                                className:
                                  'text-primary hover:underline font-semibold bg-transparent border-0 p-0 align-baseline cursor-pointer',
                                children: 'Privacy Policy',
                              }),
                              ', and',
                              ' ',
                              e.jsx('button', {
                                type: 'button',
                                onClick: t => {
                                  (t.preventDefault(), z(!0));
                                },
                                className:
                                  'text-primary hover:underline font-semibold bg-transparent border-0 p-0 align-baseline cursor-pointer',
                                children: 'Cookie Policy',
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsx(o.button, {
                        whileHover: r ? { y: -3, scale: 1.02 } : {},
                        whileTap: r ? { scale: 0.98 } : {},
                        type: 'submit',
                        disabled: N || !r,
                        className: `w-full py-2.5 rounded-2xl font-bold text-sm text-white shadow-xl transition-all duration-300 flex items-center justify-center gap-2 mt-4 ${r ? 'bg-primary shadow-primary/30 hover:shadow-primary/40 cursor-pointer' : 'bg-slate-300 dark:bg-slate-700 shadow-none cursor-not-allowed opacity-60'}`,
                        children: N
                          ? e.jsx('div', {
                              className:
                                'w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin',
                            })
                          : e.jsx('span', { children: l('createAccount') }),
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'flex items-center gap-3 my-4',
                    children: [
                      e.jsx('div', { className: 'flex-1 h-px bg-white/20 dark:bg-slate-700/50' }),
                      e.jsx('span', {
                        className:
                          'text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest px-2',
                        children: 'Secure Social Signup',
                      }),
                      e.jsx('div', { className: 'flex-1 h-px bg-white/20 dark:bg-slate-700/50' }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: `grid grid-cols-2 gap-3 ${r ? '' : 'opacity-50 pointer-events-none'}`,
                    children: [
                      e.jsx(o.button, {
                        type: 'button',
                        whileHover: { y: -2, scale: 1.02 },
                        whileTap: { scale: 0.98 },
                        onClick: () => {
                          (console.log('[Google Signup] Button clicked'), F());
                        },
                        disabled: A || !r,
                        className:
                          'group relative flex flex-col items-center justify-center p-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm transition-all hover:shadow-md',
                        children: A
                          ? e.jsx('div', {
                              className:
                                'w-5 h-5 border-2 border-slate-300 border-t-primary rounded-full animate-spin',
                            })
                          : e.jsxs(e.Fragment, {
                              children: [
                                e.jsxs('svg', {
                                  className: 'w-5 h-5 mb-1',
                                  viewBox: '0 0 24 24',
                                  children: [
                                    e.jsx('path', {
                                      fill: '#4285F4',
                                      d: 'M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z',
                                    }),
                                    e.jsx('path', {
                                      fill: '#34A853',
                                      d: 'M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z',
                                    }),
                                    e.jsx('path', {
                                      fill: '#FBBC05',
                                      d: 'M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z',
                                    }),
                                    e.jsx('path', {
                                      fill: '#EA4335',
                                      d: 'M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z',
                                    }),
                                  ],
                                }),
                                e.jsx('span', {
                                  className:
                                    'text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-tighter',
                                  children: 'Google',
                                }),
                              ],
                            }),
                      }),
                      e.jsxs(o.button, {
                        type: 'button',
                        whileHover: { y: -2, scale: 1.02 },
                        whileTap: { scale: 0.98 },
                        onClick: () => {
                          window.location.href = f.appleLogin;
                        },
                        disabled: !r,
                        className:
                          'group relative flex flex-col items-center justify-center p-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm transition-all hover:shadow-md',
                        children: [
                          e.jsx('div', {
                            className:
                              'absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl',
                          }),
                          e.jsx('svg', {
                            className: 'w-5 h-5 mb-1 fill-current text-black dark:text-white',
                            viewBox: '0 0 170 170',
                            children: e.jsx('path', {
                              d: 'm150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.197-2.12-9.973-3.17-14.34-3.17-4.58 0-9.492 1.05-14.746 3.17-5.254 2.13-9.49 3.29-12.71 3.48-5.253.39-10.37-1.77-15.35-6.47-3.04-2.79-6.79-7.14-11.24-13.06-4.45-5.91-8.25-12.51-11.41-19.78-3.15-7.26-4.73-14.85-4.73-22.77 0-10.73 2.53-19.89 7.58-27.48 4.09-6.13 9.42-10.66 15.98-13.59 6.57-2.93 13.25-4.4 20.03-4.4 4.04 0 9.06 1.05 15.08 3.14 6.02 2.1 10.15 3.15 12.39 3.15 1.48 0 5.8-1.12 12.96-3.37 7.16-2.25 13.3-3.23 18.42-2.93 13 1.08 23.36 6.3 31.06 15.65-11.52 6.93-17.28 17.06-17.28 30.38 0 10.18 3.03 18.67 9.09 25.44 3.04 3.42 6.78 6.24 11.23 8.48zm-26.65-103.11c0 8.08-3 15.82-8.99 23.23-7.55 9.06-16.14 14-25.75 14.86-.34-8.15 2.68-15.97 9.05-23.47 3.25-3.83 7.37-7.25 12.35-10.27 4.99-3.01 9.42-4.63 13.28-4.87.04.18.06.35.06.52z',
                            }),
                          }),
                          e.jsx('span', {
                            className:
                              'text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-tighter',
                            children: 'Apple ID',
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className:
                      'mt-6 pt-4 border-t border-white/10 dark:border-slate-800/50 text-center text-xs font-bold text-slate-400 tracking-wide uppercase relative',
                    children: [
                      l('alreadyHaveAccount'),
                      '?',
                      ' ',
                      e.jsx(O, {
                        to: '/login',
                        className:
                          'text-primary hover:underline ml-1 uppercase tracking-widest font-black',
                        children: l('logIn'),
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs(O, {
                to: '/',
                className:
                  'mt-4 mb-4 flex items-center justify-center gap-2 text-slate-300 hover:text-slate-500 font-black text-[10px] uppercase tracking-widest transition-all group',
                children: [
                  e.jsx(pe, {
                    className: 'w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform',
                  }),
                  l('backToHome'),
                ],
              }),
            ],
          }),
        ],
      }),
      e.jsx(ae, { isOpen: M, onClose: () => I(!1) }),
      e.jsx(se, { isOpen: _, onClose: () => G(!1) }),
      e.jsx(re, { isOpen: R, onClose: () => z(!1) }),
    ],
  });
};
export { we as default };
