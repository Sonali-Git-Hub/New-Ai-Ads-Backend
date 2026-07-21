import {
  a6 as ie,
  ab as ne,
  r as a,
  a3 as ce,
  a1 as G,
  az as de,
  a as e,
  ac as U,
  a2 as H,
} from './vendor-core-CQEPDqS3.js';
import { u as pe, a as me, s as B, A as V, c as q, l as xe, b as I } from './index-BI8F-Wud.js';
import { A as F, m as d } from './vendor-animation-BxjMrqk0.js';
import {
  c as ue,
  a8 as he,
  b4 as ge,
  b5 as be,
  E as fe,
  ay as we,
} from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
const Ie = () => {
  const g = ie(),
    b = ne(),
    { t: f } = pe(),
    S = me(t => t.setUser),
    [A, Q] = a.useState(''),
    [C, W] = a.useState(''),
    [E, Y] = a.useState(!1),
    [Z, w] = a.useState(null),
    [$, P] = a.useState(!1),
    [ee, k] = a.useState(!1),
    [J, L] = a.useState(!1),
    [M, ke] = a.useState(null),
    [te, y] = a.useState(!1),
    [T, _] = a.useState(!1),
    [D, z] = a.useState(!1),
    [ae, se] = a.useState(!1),
    [O, x] = a.useState(null),
    [v, j] = a.useState(null),
    re = async () => {
      if (!(!T || !D))
        try {
          (localStorage.setItem('termsAcceptedVersion', 'v1.2'),
            localStorage.setItem('privacyAcceptedVersion', 'v1.1'),
            y(!1));
          const t = {
            acceptedTerms: !0,
            acceptedPrivacy: !0,
            termsVersion: 'v1.2',
            privacyVersion: 'v1.1',
          };
          (O === 'google' && v
            ? await X(v, t)
            : O === 'apple'
              ? (window.location.href = `${I.appleLogin}?acceptedTerms=true&termsVersion=v1.2&privacyVersion=v1.1`)
              : O === 'email' && v && (Q(v.email), W(v.password), await K(null, t)),
            x(null),
            j(null),
            _(!1),
            z(!1));
        } catch (t) {
          (console.error('Failed to process consent acceptance:', t),
            x(null),
            j(null),
            _(!1),
            z(!1));
        }
    },
    R = () => {
      localStorage.getItem('aisa_cookie_consent') ||
        localStorage.setItem(
          'aisa_cookie_consent',
          JSON.stringify({
            accepted: !0,
            analytics: !0,
            preferences: !0,
            functional: !0,
            essential: !0,
            timestamp: new Date().toISOString(),
          })
        );
    };
  ce.useEffect(() => {
    var u;
    const t = new URLSearchParams(b.search),
      p = t.get('social_auth'),
      l = t.get('token'),
      o = t.get('userId'),
      n = t.get('userName'),
      m = t.get('userEmail'),
      c = t.get('provider'),
      i = t.get('picture'),
      s = t.get('error'),
      r = t.get('provider');
    if (s === 'TERMS_UPDATE_REQUIRED' && r === 'apple') {
      (x('apple'), y(!0), g('/login', { replace: !0 }));
      return;
    }
    if (p && l && o) {
      G.success(`Successfully authenticated as ${n}!`);
      const N = {
        id: o,
        name: n,
        email: m,
        token: l,
        role: 'user',
        plan: 'Basic',
        provider: c || 'local',
        avatar: i || '',
      };
      (B(N),
        S({ user: N }),
        localStorage.setItem('userId', o),
        localStorage.setItem('token', l),
        localStorage.setItem('provider', c || 'local'),
        R());
      const h = ((u = b.state) == null ? void 0 : u.from) || V.DASHBOARD;
      (g(h, { replace: !0 }),
        console.log('[LOGIN] Social auth success, initiating merge...'),
        q.mergeGuestChats());
    }
  }, [b, g, S]);
  const K = async (t, p = null) => {
      var l, o, n, m, c, i;
      (t && t.preventDefault(), w(''), P(!0), k(!1));
      try {
        const s = { email: A, password: C };
        p && Object.assign(s, p);
        const r = await H.post(I.logIn, s);
        G.success(f('successLogin'));
        const u = ((l = b.state) == null ? void 0 : l.from) || V.DASHBOARD;
        (B(r.data),
          S({ user: r.data }),
          localStorage.setItem('userId', r.data.id),
          localStorage.setItem('token', r.data.token),
          R(),
          g(u, { replace: !0 }),
          console.log('[LOGIN] Standard login success, initiating merge...'),
          q.mergeGuestChats());
      } catch (s) {
        if (
          ((n = (o = s.response) == null ? void 0 : o.data) == null ? void 0 : n.code) ===
          'TERMS_UPDATE_REQUIRED'
        ) {
          (x('email'), j({ email: A, password: C }), y(!0), P(!1));
          return;
        }
        k(!0);
        const r =
          ((c = (m = s.response) == null ? void 0 : m.data) == null ? void 0 : c.error) ||
          ((i = s.message) != null && i.includes('Network Error')
            ? 'Unable to connect to server. Please check your connection and try again.'
            : s.message) ||
          f('serverError');
        w(r);
      } finally {
        P(!1);
      }
    },
    X = async (t, p = null) => {
      var l, o, n, m, c;
      (L(!0), k(!1), w(null));
      try {
        const i = await H.get('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: { Authorization: `Bearer ${t.access_token}` },
          }),
          { email: s, name: r, picture: u } = i.data,
          N = { credential: t.access_token, email: s, name: r, picture: u };
        p && Object.assign(N, p);
        const h = await H.post(I.googleLogin, N);
        G.success('Logged in with Google!');
        const oe = ((l = b.state) == null ? void 0 : l.from) || V.DASHBOARD;
        (B(h.data),
          S({ user: h.data }),
          localStorage.setItem('userId', h.data.id),
          localStorage.setItem('token', h.data.token),
          R(),
          g(oe, { replace: !0 }),
          console.log('[LOGIN] Google login success, initiating merge...'),
          q.mergeGuestChats());
      } catch (i) {
        if (
          ((n = (o = i.response) == null ? void 0 : o.data) == null ? void 0 : n.code) ===
          'TERMS_UPDATE_REQUIRED'
        ) {
          (x('google'), j(t), y(!0), L(!1));
          return;
        }
        k(!0);
        const s =
          ((c = (m = i.response) == null ? void 0 : m.data) == null ? void 0 : c.error) ||
          'Google login failed';
        w(s);
      } finally {
        L(!1);
      }
    },
    le = de({
      onSuccess: X,
      onError: () => {
        (k(!0), w('Google login was cancelled or failed'));
      },
    });
  return e.jsxs('div', {
    className:
      'min-h-screen w-screen flex flex-col items-center justify-center relative overflow-x-hidden bg-[#f8fafc] dark:bg-[#020617] aisa-scalable-text p-4 md:p-8',
    children: [
      e.jsxs('div', {
        className: 'fixed inset-0 pointer-events-none overflow-hidden text-black dark:text-white',
        children: [
          e.jsx('div', {
            className:
              'absolute top-[-5%] right-[-5%] w-[40%] h-[40%] bg-primary/20 dark:bg-primary/10 blur-[100px] rounded-full',
          }),
          e.jsx('div', {
            className:
              'absolute bottom-[-5%] left-[-5%] w-[40%] h-[40%] bg-primary/20 dark:bg-primary/10 blur-[100px] rounded-full',
          }),
        ],
      }),
      e.jsxs('div', {
        className:
          'relative w-full max-w-[400px] flex flex-col items-center z-50 transform -translate-y-2',
        children: [
          e.jsx('div', {
            className: 'w-full flex justify-center mb-3 shrink-0',
            children: e.jsx('img', {
              src: xe,
              alt: 'AISA™ Logo',
              className:
                'w-[60px] sm:w-[75px] h-auto object-contain brightness-110 drop-shadow-2xl',
            }),
          }),
          e.jsxs('div', {
            className:
              'relative w-full overflow-hidden bg-white/90 dark:bg-slate-900/90 backdrop-blur-[64px] border border-white dark:border-white/10 p-5 sm:p-6 rounded-[2.5rem] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.15)] text-center group/card scale-[0.9] sm:scale-100 origin-top',
            children: [
              e.jsx('div', {
                className:
                  'absolute -top-[100%] -left-[100%] w-[300%] h-[300%] bg-gradient-to-br from-white/10 via-transparent to-transparent rotate-45 pointer-events-none',
              }),
              e.jsxs('div', {
                className: 'text-center mb-4 relative',
                children: [
                  e.jsx('h2', {
                    className:
                      'text-2xl font-black text-slate-800 dark:text-white mb-1 tracking-tighter uppercase',
                    children: f('welcomeBack'),
                  }),
                  e.jsx('p', {
                    className:
                      'text-slate-400 dark:text-slate-500 text-[9px] font-black uppercase tracking-[0.2em]',
                    children: f('signInToContinue'),
                  }),
                ],
              }),
              e.jsx(F, {
                mode: 'wait',
                children:
                  ee &&
                  e.jsxs(d.div, {
                    initial: { opacity: 0, y: -5 },
                    animate: { opacity: 1, y: 0 },
                    className:
                      'mb-4 p-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-[9px] font-black uppercase tracking-widest flex items-center gap-2 justify-center',
                    children: [e.jsx(ue, { className: 'w-3 h-3' }), Z],
                  }),
              }),
              e.jsxs('form', {
                onSubmit: K,
                className: 'space-y-3',
                children: [
                  e.jsxs('div', {
                    className: 'relative group',
                    children: [
                      e.jsx(he, {
                        className:
                          'absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 z-10',
                      }),
                      e.jsx('input', {
                        type: 'email',
                        value: A,
                        onChange: t => Q(t.target.value),
                        placeholder: 'email@example.com',
                        className:
                          'w-full bg-white/20 dark:bg-slate-800/20 border border-white/30 dark:border-white/5 rounded-xl py-3 pl-12 pr-4 text-slate-700 dark:text-white placeholder-slate-400/70 focus:outline-none transition-all font-medium text-sm backdrop-blur-md',
                        required: !0,
                      }),
                    ],
                  }),
                  e.jsxs('div', {
                    className: 'relative group',
                    children: [
                      e.jsx(ge, {
                        className:
                          'absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 z-10',
                      }),
                      e.jsx('input', {
                        type: E ? 'text' : 'password',
                        value: C,
                        onChange: t => W(t.target.value),
                        placeholder: '••••••',
                        className:
                          'w-full bg-white/20 dark:bg-slate-800/20 border border-white/30 dark:border-white/5 rounded-xl py-3 pl-12 pr-12 text-slate-700 dark:text-white placeholder-slate-400/70 focus:outline-none transition-all font-medium text-sm tracking-[0.3em] backdrop-blur-md',
                        required: !0,
                      }),
                      e.jsx('button', {
                        type: 'button',
                        onClick: () => Y(!E),
                        className:
                          'absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-500 transition-colors z-10',
                        children: E
                          ? e.jsx(be, { className: 'w-4 h-4' })
                          : e.jsx(fe, { className: 'w-4 h-4' }),
                      }),
                    ],
                  }),
                  e.jsx(d.button, {
                    whileTap: { scale: 0.98 },
                    type: 'submit',
                    disabled: $,
                    className:
                      'w-full py-3 bg-primary rounded-xl font-bold text-sm text-white shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50',
                    children: $
                      ? e.jsx('div', {
                          className:
                            'w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin',
                        })
                      : 'LOGIN',
                  }),
                ],
              }),
              e.jsxs('div', {
                className: 'flex items-center gap-3 my-4',
                children: [
                  e.jsx('div', { className: 'flex-1 h-px bg-slate-200 dark:bg-slate-700/50' }),
                  e.jsx('span', {
                    className:
                      'text-[10px] font-black text-slate-400 uppercase tracking-widest px-2',
                    children: 'Secure Social Login',
                  }),
                  e.jsx('div', { className: 'flex-1 h-px bg-slate-200 dark:bg-slate-700/50' }),
                ],
              }),
              e.jsxs('div', {
                className: 'grid grid-cols-2 gap-3 mb-4',
                children: [
                  e.jsxs(d.button, {
                    whileHover: { y: -2, scale: 1.02 },
                    whileTap: { scale: 0.98 },
                    onClick: () => le(),
                    disabled: J,
                    className:
                      'group relative flex flex-col items-center justify-center p-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm transition-all hover:shadow-md disabled:opacity-50',
                    children: [
                      e.jsx('div', {
                        className:
                          'absolute inset-0 bg-gradient-to-br from-transparent to-slate-50 dark:to-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl',
                      }),
                      J
                        ? e.jsx('div', {
                            className:
                              'w-5 h-5 border-2 border-slate-300 border-t-primary rounded-full animate-spin',
                          })
                        : e.jsxs(e.Fragment, {
                            children: [
                              e.jsxs('svg', {
                                className: 'w-5 h-5 mb-1',
                                viewBox: '0 0 48 48',
                                xmlns: 'http://www.w3.org/2000/svg',
                                children: [
                                  e.jsx('path', {
                                    fill: '#EA4335',
                                    d: 'M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z',
                                  }),
                                  e.jsx('path', {
                                    fill: '#4285F4',
                                    d: 'M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z',
                                  }),
                                  e.jsx('path', {
                                    fill: '#FBBC05',
                                    d: 'M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z',
                                  }),
                                  e.jsx('path', {
                                    fill: '#34A853',
                                    d: 'M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z',
                                  }),
                                  e.jsx('path', { fill: 'none', d: 'M0 0h48v48H0z' }),
                                ],
                              }),
                              e.jsx('span', {
                                className:
                                  'text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-tighter',
                                children: 'Google',
                              }),
                            ],
                          }),
                    ],
                  }),
                  e.jsxs(d.button, {
                    whileHover: { y: -2, scale: 1.02 },
                    whileTap: { scale: 0.98 },
                    onClick: () => {
                      window.location.href = I.appleLogin;
                    },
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
              e.jsx('div', {
                className: 'mt-3',
                children: e.jsx(U, {
                  to: '/forgot-password',
                  opacity: 0.6,
                  className:
                    'text-[9px] font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors uppercase tracking-widest',
                  children: 'Forgot Password?',
                }),
              }),
              e.jsxs('div', {
                className:
                  'mt-4 pt-4 border-t border-white/10 dark:border-slate-800/50 text-[10px] font-bold text-slate-400 tracking-wide uppercase',
                children: [
                  'No account?',
                  ' ',
                  e.jsx(U, {
                    to: '/signup',
                    className: 'text-primary hover:underline ml-1 uppercase font-black',
                    children: 'Create Now',
                  }),
                ],
              }),
            ],
          }),
          e.jsxs(U, {
            to: '/',
            className:
              'mt-4 flex items-center justify-center gap-2 text-slate-400 hover:text-slate-600 font-bold text-[9px] uppercase tracking-widest transition-all',
            children: [e.jsx(we, { className: 'w-3 h-3' }), f('backToHome')],
          }),
        ],
      }),
      e.jsx(F, {
        children:
          M &&
          e.jsx(d.div, {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            className:
              'fixed inset-0 z-[100] flex items-center justify-center bg-[#f8fafc]/80 dark:bg-[#020617]/90 backdrop-blur-xl',
            children: e.jsxs('div', {
              className: 'relative p-10 max-w-[320px] w-full text-center',
              children: [
                e.jsx('div', {
                  className:
                    'absolute inset-0 bg-primary/20 blur-[120px] rounded-full animate-pulse',
                }),
                e.jsxs('div', {
                  className: 'relative space-y-6',
                  children: [
                    e.jsx('div', {
                      className: 'flex justify-center',
                      children: e.jsxs('div', {
                        className: 'relative',
                        children: [
                          e.jsx('div', {
                            className: 'absolute inset-0 bg-primary/40 blur-2xl rounded-full',
                          }),
                          e.jsxs('div', {
                            className:
                              'w-20 h-20 bg-white dark:bg-slate-800 rounded-3xl border border-white/20 flex items-center justify-center relative shadow-2xl overflow-hidden group',
                            children: [
                              e.jsx('div', {
                                className:
                                  'absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent',
                              }),
                              e.jsx('div', {
                                className:
                                  'w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin',
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    e.jsxs('div', {
                      className: 'space-y-2',
                      children: [
                        e.jsxs('h3', {
                          className:
                            'text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter',
                          children: [M.provider, ' AUTH'],
                        }),
                        e.jsx('div', {
                          className: 'h-1 w-20 bg-primary/20 mx-auto rounded-full overflow-hidden',
                          children: e.jsx(d.div, {
                            initial: { width: 0 },
                            animate: { width: '100%' },
                            transition: { duration: 2.5, repeat: 1 / 0 },
                            className: 'h-full bg-primary',
                          }),
                        }),
                        e.jsx('p', {
                          className:
                            'text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] leading-relaxed',
                          children: M.step,
                        }),
                      ],
                    }),
                    e.jsx('div', {
                      className: 'pt-4',
                      children: e.jsx('span', {
                        className:
                          'px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-500 text-[8px] font-black uppercase tracking-widest rounded-full',
                        children: 'Secure SSO Connection',
                      }),
                    }),
                  ],
                }),
              ],
            }),
          }),
      }),
      e.jsx(F, {
        children:
          te &&
          e.jsx(d.div, {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            className:
              'fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-md p-4',
            children: e.jsxs(d.div, {
              initial: { scale: 0.95, y: 10 },
              animate: { scale: 1, y: 0 },
              exit: { scale: 0.95, y: 10 },
              className:
                'relative w-full max-w-[360px] max-h-[calc(100dvh-2rem)] overflow-y-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-[2rem] shadow-2xl text-center custom-scrollbar-thin',
              children: [
                e.jsx('h3', {
                  className:
                    'text-xl font-black text-slate-800 dark:text-white mb-2 uppercase tracking-tighter',
                  children: 'Accept Terms & Policy',
                }),
                e.jsx('p', {
                  className:
                    'text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-wider mb-6',
                  children: 'Please accept our terms of service and privacy policy to continue.',
                }),
                e.jsxs('div', {
                  className: 'space-y-4 mb-6 text-left',
                  children: [
                    e.jsxs('label', {
                      className: 'flex items-start gap-3 cursor-pointer group',
                      children: [
                        e.jsx('input', {
                          type: 'checkbox',
                          checked: T,
                          onChange: t => _(t.target.checked),
                          className:
                            'mt-0.5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary w-4 h-4 shrink-0 min-w-4 min-h-4 max-w-4 max-h-4 aspect-square cursor-pointer',
                          style: {
                            width: '16px',
                            height: '16px',
                            minWidth: '16px',
                            minHeight: '16px',
                            flexShrink: 0,
                          },
                        }),
                        e.jsxs('span', {
                          className:
                            'text-[11px] font-semibold text-slate-600 dark:text-slate-400 leading-tight',
                          children: [
                            'I agree to the',
                            ' ',
                            e.jsx('a', {
                              href: 'https://uwo24.com/terms-of-service.html',
                              target: '_blank',
                              rel: 'noopener noreferrer',
                              className: 'text-primary hover:underline font-bold',
                              onClick: t => t.stopPropagation(),
                              children: 'Terms & Conditions',
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs('label', {
                      className: 'flex items-start gap-3 cursor-pointer group',
                      children: [
                        e.jsx('input', {
                          type: 'checkbox',
                          checked: D,
                          onChange: t => z(t.target.checked),
                          className:
                            'mt-0.5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary w-4 h-4 shrink-0 min-w-4 min-h-4 max-w-4 max-h-4 aspect-square cursor-pointer',
                          style: {
                            width: '16px',
                            height: '16px',
                            minWidth: '16px',
                            minHeight: '16px',
                            flexShrink: 0,
                          },
                        }),
                        e.jsxs('span', {
                          className:
                            'text-[11px] font-semibold text-slate-600 dark:text-slate-400 leading-tight',
                          children: [
                            'I acknowledge the',
                            ' ',
                            e.jsx('a', {
                              href: 'https://uwo24.com/privacy-policy.html',
                              target: '_blank',
                              rel: 'noopener noreferrer',
                              className: 'text-primary hover:underline font-bold',
                              onClick: t => t.stopPropagation(),
                              children: 'Privacy Policy',
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs('label', {
                      className: 'flex items-start gap-3 cursor-pointer group',
                      children: [
                        e.jsx('input', {
                          type: 'checkbox',
                          checked: ae,
                          onChange: t => se(t.target.checked),
                          className:
                            'mt-0.5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary w-4 h-4 shrink-0 min-w-4 min-h-4 max-w-4 max-h-4 aspect-square cursor-pointer',
                          style: {
                            width: '16px',
                            height: '16px',
                            minWidth: '16px',
                            minHeight: '16px',
                            flexShrink: 0,
                          },
                        }),
                        e.jsx('span', {
                          className:
                            'text-[11px] font-semibold text-slate-500 dark:text-slate-500 leading-tight',
                          children: 'I agree to receive marketing updates (Optional)',
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs('div', {
                  className: 'flex gap-3',
                  children: [
                    e.jsx('button', {
                      type: 'button',
                      onClick: () => {
                        (y(!1), x(null), j(null));
                      },
                      className:
                        'flex-1 py-3 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 dark:text-slate-400 font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors',
                      children: 'Cancel',
                    }),
                    e.jsx('button', {
                      type: 'button',
                      disabled: !T || !D,
                      onClick: re,
                      className:
                        'flex-1 py-3 bg-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-primary/95 transition-colors disabled:opacity-50',
                      children: 'Continue',
                    }),
                  ],
                }),
              ],
            }),
          }),
      }),
    ],
  });
};
export { Ie as default };
