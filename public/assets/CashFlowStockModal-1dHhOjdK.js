import {
  r as l,
  a0 as ft,
  a2 as R,
  Q as ut,
  a as e,
  a4 as gt,
  a3 as wt,
} from './vendor-core-CQEPDqS3.js';
import { e as kt } from './index-BI8F-Wud.js';
import { A as F, m as u } from './vendor-animation-BxjMrqk0.js';
import {
  T as ce,
  bg as yt,
  bh as vt,
  X as We,
  p as Je,
  q as Qe,
  ae as H,
  j as Nt,
  c as Xe,
  c7 as me,
  L as xe,
  c8 as z,
  o as jt,
  c9 as Ze,
  a7 as _t,
  h as et,
  Z as tt,
  b8 as at,
  A as st,
  ca as St,
  S as It,
  G as At,
} from './vendor-icons-BFUnkxgD.js';
import { R as Ct, A as Et, X as Rt, Y as zt, T as Bt, b as $t } from './vendor-charts-BQ4FDyXH.js';
import './vendor-file-parsers-DQ4sFpHz.js';
var rt;
const S =
    ((rt = window._env_) == null ? void 0 : rt.VITE_AISA_BACKEND_API) ||
    'http://127.0.0.1:8080/api',
  pe = [
    { symbol: 'TCS.BSE', name: 'Tata Consultancy', region: 'IN' },
    { symbol: 'RELIANCE.BSE', name: 'Reliance Ind.', region: 'IN' },
    { symbol: 'HDFCBANK.BSE', name: 'HDFC Bank', region: 'IN' },
    { symbol: 'INFY.BSE', name: 'Infosys Ltd', region: 'IN' },
    { symbol: 'ICICIBANK.BSE', name: 'ICICI Bank', region: 'IN' },
    { symbol: 'TCS.NSE', name: 'Tata Consultancy', region: 'IN' },
    { symbol: 'RELIANCE.NSE', name: 'Reliance Ind.', region: 'IN' },
    { symbol: 'HDFCBANK.NSE', name: 'HDFC Bank', region: 'IN' },
    { symbol: 'INFY.NSE', name: 'Infosys Ltd', region: 'IN' },
    { symbol: 'ICICIBANK.NSE', name: 'ICICI Bank', region: 'IN' },
  ],
  he = ({
    symbol: n,
    interval: w = 'D',
    containerId: G = 'tv_chart_container',
    isDarkMode: k = !1,
  }) => {
    const N = wt.useRef(null);
    return (
      l.useEffect(() => {
        let g = 'BSE:SENSEX';
        if (n) {
          const j = n.split('.')[0];
          n.includes('.BSE')
            ? (g = `BSE:${j}`)
            : n.includes('.NSE')
              ? (g = `NSE:${j}`)
              : n.includes('.')
                ? (g = n)
                : (g = `NASDAQ:${j}`);
        }
        const D = N.current;
        if (!D) return;
        D.innerHTML = '';
        let K = !0;
        const I = () => {
          if (!(!K || !N.current || !window.TradingView))
            try {
              new window.TradingView.widget({
                autosize: !0,
                symbol: g,
                interval: w,
                timezone: 'Asia/Kolkata',
                theme: k ? 'dark' : 'light',
                style: '1',
                locale: 'en',
                backgroundColor: k ? '#161B2E' : '#ffffff',
                toolbar_bg: k ? '#161B2E' : '#f1f3f6',
                enable_publishing: !1,
                hide_side_toolbar: !1,
                allow_symbol_change: !0,
                container_id: G,
                studies: ['Volume@tv-basicstudies'],
                show_popup_button: !0,
                popup_width: '1000',
                popup_height: '650',
              });
            } catch {}
        };
        if (window.TradingView) I();
        else {
          const j = document.querySelector('script[src="https://s3.tradingview.com/tv.js"]');
          if (j) j.addEventListener('load', I);
          else {
            const B = document.createElement('script');
            ((B.src = 'https://s3.tradingview.com/tv.js'),
              (B.async = !0),
              (B.onload = I),
              document.head.appendChild(B));
          }
        }
        return () => {
          ((K = !1), N.current && (N.current.innerHTML = ''));
        };
      }, [n, w, G, k]),
      e.jsx('div', { ref: N, id: G, className: 'w-full h-full' })
    );
  },
  be = [
    { code: 'IN', name: 'India', flag: '🇮🇳', supported: !0 },
    { code: 'US', name: 'United States', flag: '🇺🇸', supported: !1 },
    { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', supported: !1 },
    { code: 'DE', name: 'Germany', flag: '🇩🇪', supported: !1 },
    { code: 'JP', name: 'Japan', flag: '🇯🇵', supported: !1 },
    { code: 'CN', name: 'China', flag: '🇨🇳', supported: !1 },
    { code: 'AU', name: 'Australia', flag: '🇦🇺', supported: !1 },
    { code: 'CA', name: 'Canada', flag: '🇨🇦', supported: !1 },
    { code: 'SG', name: 'Singapore', flag: '🇸🇬', supported: !1 },
    { code: 'HK', name: 'Hong Kong', flag: '🇭🇰', supported: !1 },
  ],
  fe = n => {
    if (!n) return !1;
    const w = n.toUpperCase();
    return (
      w.endsWith('.BSE') ||
      w.endsWith('.NSE') ||
      w.endsWith('.BO') ||
      w.endsWith('.NS') ||
      ['TCS', 'RELIANCE', 'HDFCBANK', 'INFY', 'SBIN', 'ICICIBANK'].includes(w)
    );
  },
  qt = ({ isOpen: n, onClose: w, onSelect: G, isDarkMode: k, initialStock: N }) => {
    var _e, Se, Ie, Ae, Ce, Ee, Re, ze, Be, $e, De, Te, Le, Fe, He, Ke, Pe, qe, Ue, Me, Oe, Ve;
    const [g, D] = l.useState(''),
      [K, I] = l.useState([]),
      [j, B] = l.useState(!1),
      [P, it] = l.useState('IN'),
      [Y, ue] = l.useState(!1),
      [a, ae] = l.useState(pe[0]),
      [p, ge] = l.useState('Realtime chart'),
      [W, we] = l.useState(!1),
      [se, lt] = l.useState('D'),
      [J, re] = l.useState(null),
      [Q, ke] = l.useState('tradingview'),
      [Dt, ot] = l.useState(5),
      [q, nt] = l.useState(!1),
      [r, $] = l.useState({
        'Realtime chart': null,
        News: null,
        'Historical chart': null,
        Advisory: null,
        'Research and recommendation': null,
      }),
      [dt, _] = l.useState(!1),
      [ye, y] = l.useState(null),
      [x, ie] = l.useState(null),
      [le, ve] = l.useState(!1),
      [X, Z] = l.useState(!1),
      [h, oe] = l.useState(null),
      [ne, Ne] = l.useState(!1),
      [ee, te] = l.useState(!1),
      [f, je] = l.useState(null);
    (l.useEffect(() => {
      if (n && !f) {
        const t = S.replace('/api', ''),
          s = ft(t, { path: '/api/socket.io', transports: ['websocket', 'polling'] });
        je(s);
      }
      !n && f && (f.disconnect(), je(null));
    }, [n]),
      l.useEffect(() => {
        n && N && ae(N);
      }, [n, N]),
      l.useEffect(() => {
        n &&
          (async () => {
            try {
              const s = await kt.getPublicFeatureCosts();
              if (s.success && s.features) {
                const i = s.features.find(o => o.featureKey === 'ai_cashflow');
                i && ot(i.cost);
              }
            } catch (s) {
              console.error('Failed to load cashflow cost', s);
            }
          })();
      }, [n]));
    const [U, A] = l.useState([]),
      ct = async t => {
        var s;
        try {
          const i =
              (s = JSON.parse(localStorage.getItem('user') || '{}')) == null ? void 0 : s.token,
            o = await R.get(`${S}/stock/unlocked-tabs`, {
              params: { symbol: t },
              headers: { Authorization: `Bearer ${i}` },
            });
          o.data &&
            Array.isArray(o.data.unlockedTabs) &&
            A(C => {
              const E = new Set([...C, ...o.data.unlockedTabs]);
              return Array.from(E);
            });
        } catch (i) {
          console.error('Failed to fetch unlocked tabs:', i);
        }
      };
    (l.useEffect(() => {
      if (n && a) {
        const t = a.symbol.toUpperCase().trim();
        ct(t);
        const s = `aisa_cashflow_cache_${t}`,
          i = sessionStorage.getItem(s);
        if (i)
          try {
            const o = JSON.parse(i);
            ($(
              o.tabData || {
                'Realtime chart': null,
                News: null,
                'Historical chart': null,
                Advisory: null,
                'Research and recommendation': null,
              }
            ),
              ie(o.grahamData || null),
              oe(o.kiyosakiData || null),
              A(o.unlockedTabs || []),
              Z(!!o.grahamData),
              te(!!o.kiyosakiData));
          } catch (o) {
            console.error('Failed to parse cached data for symbol ' + t, o);
          }
        else
          ($({
            'Realtime chart': null,
            News: null,
            'Historical chart': null,
            Advisory: null,
            'Research and recommendation': null,
          }),
            ie(null),
            oe(null),
            Z(!1),
            te(!1),
            A([]));
        (ge('Realtime chart'), y(null));
      }
    }, [n, a]),
      l.useEffect(() => {
        if (n && a) {
          const s = `aisa_cashflow_cache_${a.symbol.toUpperCase().trim()}`,
            i = { tabData: r, grahamData: x, kiyosakiData: h, unlockedTabs: U };
          sessionStorage.setItem(s, JSON.stringify(i));
        }
      }, [r, x, h, U, a, n]),
      l.useEffect(() => {
        const t = setTimeout(() => {
          g.length >= 2 ? mt() : I([]);
        }, 500);
        return () => clearTimeout(t);
      }, [g]));
    const mt = async () => {
      var t;
      B(!0);
      try {
        const s = (t = JSON.parse(localStorage.getItem('user') || '{}')) == null ? void 0 : t.token,
          i = await R.get(`${S}/cashflow/search`, {
            params: { keywords: g, country: P },
            headers: { Authorization: `Bearer ${s}` },
          });
        Array.isArray(i.data) ? I(i.data) : I([]);
      } catch (s) {
        (console.error('Search Error:', s), I([]));
      } finally {
        B(!1);
      }
    };
    l.useEffect(() => {
      var C, E, v, Ge;
      if (!n || !a) return;
      if (!fe(a.symbol)) {
        (y('Only Indian stocks are currently available.'), _(!1));
        return;
      }
      const s = {
          Authorization: `Bearer ${(C = JSON.parse(localStorage.getItem('user') || '{}')) == null ? void 0 : C.token}`,
        },
        i = { symbol: a.symbol };
      if (
        (sessionStorage.getItem('aisa_has_cashflow_loaded') ||
          ((i.isInitialLoad = 'true'), sessionStorage.setItem('aisa_has_cashflow_loaded', 'true')),
        p === 'Realtime chart')
      ) {
        if ((E = r['Realtime chart']) != null && E.intraday) {
          if (f) {
            f.emit('subscribe_realtime', { symbol: a.symbol });
            const b = d => {
              $(m => {
                var c;
                return {
                  ...m,
                  'Realtime chart': {
                    quote: d.quote,
                    intraday: ((c = m['Realtime chart']) == null ? void 0 : c.intraday) || [],
                  },
                };
              });
            };
            return (f.on('realtime_update', b), () => f.off('realtime_update', b));
          }
          return;
        }
        if (
          (_(!0),
          y(null),
          R.get(`${S}/stock/intraday`, { params: i, headers: s })
            .then(b => {
              ($(d => {
                var m;
                return {
                  ...d,
                  'Realtime chart': {
                    quote: (m = d['Realtime chart']) == null ? void 0 : m.quote,
                    intraday: b.data.intraday,
                  },
                };
              }),
                _(!1),
                A(d => (d.includes('intraday') ? d : [...d, 'intraday'])));
            })
            .catch(b => {
              var m, c, O, V;
              _(!1);
              const d =
                ((c = (m = b.response) == null ? void 0 : m.data) == null ? void 0 : c.error) ||
                ((V = (O = b.response) == null ? void 0 : O.data) == null ? void 0 : V.message) ||
                'Failed to load intraday data.';
              y(d);
            }),
          f)
        ) {
          f.emit('subscribe_realtime', { symbol: a.symbol });
          const b = d => {
            (_(!1),
              $(m => {
                var c;
                return {
                  ...m,
                  'Realtime chart': {
                    quote: d.quote,
                    intraday: ((c = m['Realtime chart']) == null ? void 0 : c.intraday) || [],
                  },
                };
              }));
          };
          return (f.on('realtime_update', b), () => f.off('realtime_update', b));
        }
      } else if (p === 'Historical chart') {
        if ((v = r['Historical chart']) != null && v.historical) return;
        if (f) {
          (_(!0), y(null));
          const b =
            (Ge = JSON.parse(localStorage.getItem('user') || '{}')) == null ? void 0 : Ge.token;
          f.emit('request_historical', { symbol: a.symbol, token: b });
          const d = m => {
            (_(!1),
              m.error
                ? y(m.error)
                : ($(c => ({ ...c, 'Historical chart': { historical: m.historical } })),
                  A(c => (c.includes('historical') ? c : [...c, 'historical']))));
          };
          return (f.on('historical_data_response', d), () => f.off('historical_data_response', d));
        }
      } else {
        if (r[p]) return;
        (_(!0), y(null));
        let b = null;
        (p === 'News'
          ? (b = R.get(`${S}/stock/news`, { params: i, headers: s }).then(d => ({
              news: d.data.news,
            })))
          : p === 'Advisory'
            ? (b = R.get(`${S}/stock/advisory`, { params: i, headers: s }).then(d => ({
                advisory: d.data.advisory,
              })))
            : p === 'Research and recommendation' &&
              (b = R.get(`${S}/stock/research`, { params: { symbol: a.symbol }, headers: s }).then(
                d => ({ research: d.data.research })
              )),
          b &&
            b
              .then(d => {
                $(c => ({ ...c, [p]: d }));
                const m = p === 'News' ? 'news' : p === 'Advisory' ? 'advisory' : 'research';
                A(c => (c.includes(m) ? c : [...c, m]));
              })
              .catch(d => {
                var c, O, V, Ye;
                const m =
                  ((O = (c = d.response) == null ? void 0 : c.data) == null ? void 0 : O.error) ||
                  ((Ye = (V = d.response) == null ? void 0 : V.data) == null
                    ? void 0
                    : Ye.message) ||
                  `Failed to load ${p}.`;
                y(m);
              })
              .finally(() => _(!1)));
      }
    }, [p, a, n, f]);
    const xt = async () => {
        var t, s, i;
        if (!(x || le)) {
          if (!fe(a == null ? void 0 : a.symbol)) {
            y('Only Indian stocks are currently available.');
            return;
          }
          (ve(!0), Z(!0));
          try {
            const o =
                (t = JSON.parse(localStorage.getItem('user') || '{}')) == null ? void 0 : t.token,
              C =
                ((i = (s = r['Realtime chart']) == null ? void 0 : s.quote) == null
                  ? void 0
                  : i.price) || '',
              E = await R.get(`${S}/stock/graham-analysis`, {
                params: { symbol: a.symbol, name: a.name, price: C },
                headers: { Authorization: `Bearer ${o}` },
              });
            (ie(E.data.graham),
              A(v => (v.includes('graham-analysis') ? v : [...v, 'graham-analysis'])));
          } catch (o) {
            console.error('[Graham] Analysis failed:', o);
          } finally {
            ve(!1);
          }
        }
      },
      pt = async () => {
        var t, s, i;
        if (!(h || ne)) {
          if (!fe(a == null ? void 0 : a.symbol)) {
            y('Only Indian stocks are currently available.');
            return;
          }
          (Ne(!0), te(!0));
          try {
            const o =
                (t = JSON.parse(localStorage.getItem('user') || '{}')) == null ? void 0 : t.token,
              C =
                ((i = (s = r['Realtime chart']) == null ? void 0 : s.quote) == null
                  ? void 0
                  : i.price) || '',
              E = await R.get(`${S}/stock/kiyosaki-analysis`, {
                params: { symbol: a.symbol, name: a.name, price: C },
                headers: { Authorization: `Bearer ${o}` },
              });
            (oe(E.data.kiyosaki),
              A(v => (v.includes('kiyosaki-analysis') ? v : [...v, 'kiyosaki-analysis'])));
          } catch (o) {
            console.error('[Kiyosaki] Analysis failed:', o);
          } finally {
            Ne(!1);
          }
        }
      },
      ht = t => {
        if (!t) return '';
        try {
          const s = new Date(t),
            i = new Date() - s,
            o = Math.floor(i / (1e3 * 60 * 60));
          return o < 1 ? 'Just now' : o < 24 ? `${o}h ago` : `${Math.floor(o / 24)}d ago`;
        } catch {
          return '';
        }
      },
      T = l.useMemo(() => {
        var t, s;
        return ((s = (t = r['Realtime chart']) == null ? void 0 : t.quote) == null
          ? void 0
          : s.currency) === 'INR' ||
          (a == null ? void 0 : a.region) === 'IN' ||
          (a != null && a.symbol.includes('.BSE')) ||
          (a != null && a.symbol.includes('.NSE')) ||
          (a != null && a.symbol.endsWith('.BO')) ||
          (a != null && a.symbol.endsWith('.NS'))
          ? '₹'
          : '$';
      }, [a, r['Realtime chart']]),
      M = l.useMemo(() => {
        var s;
        return (((s = r['Realtime chart']) == null ? void 0 : s.intraday) || []).map(i => ({
          date: i.date.split(' ')[1] || i.date,
          price: i.close,
        }));
      }, [r['Realtime chart']]),
      L = l.useMemo(() => {
        var s;
        return (((s = r['Historical chart']) == null ? void 0 : s.historical) || []).map(i => ({
          date: i.date.split('-').slice(1).join('/'),
          price: parseFloat(i.close),
        }));
      }, [r['Historical chart']]);
    l.useMemo(
      () => (M.length < 2 ? !0 : parseFloat(M[M.length - 1].price) >= parseFloat(M[0].price)),
      [M]
    );
    const de = l.useMemo(
        () => (L.length < 2 ? !0 : parseFloat(L[L.length - 1].price) >= parseFloat(L[0].price)),
        [L]
      ),
      bt = ({ active: t, payload: s, label: i }) =>
        t && s && s.length
          ? e.jsxs('div', {
              className:
                'bg-white dark:bg-[#1a1a24] border border-black/10 dark:border-white/10 p-3 rounded-xl shadow-xl backdrop-blur-md',
              children: [
                e.jsx('p', {
                  className:
                    'text-[10px] font-bold text-gray-400 dark:text-zinc-500 mb-1 uppercase tracking-wider',
                  children: i,
                }),
                e.jsxs('p', {
                  className: 'text-sm font-black text-[#111] dark:text-white',
                  children: [
                    T,
                    Number(s[0].value).toLocaleString('en-IN', { minimumFractionDigits: 2 }),
                  ],
                }),
              ],
            })
          : null;
    return n
      ? ut.createPortal(
          e.jsx(F, {
            children:
              n &&
              e.jsxs('div', {
                className: `fixed inset-0 z-[110000] flex items-center justify-center bg-black/40 backdrop-blur-sm ${q ? 'p-0' : 'p-0 sm:p-4'}`,
                children: [
                  e.jsxs(u.div, {
                    initial: { opacity: 0, scale: 0.98 },
                    animate: { opacity: 1, scale: 1 },
                    exit: { opacity: 0, scale: 0.98 },
                    className: `relative w-full h-full ${q ? 'sm:w-full sm:h-full max-w-none sm:rounded-none' : 'sm:w-[95vw] sm:h-[94vh] max-w-7xl sm:rounded-[14px]'} bg-[#fdfaf5] dark:bg-[#161B2E] rounded-none shadow-[0_30px_70px_-20px_rgba(0,0,0,0.3)] dark:shadow-[0_30px_70px_-20px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col border border-white/10 dark:border-white/5 transition-all duration-300`,
                    children: [
                      e.jsxs('div', {
                        className:
                          'px-3 py-3 sm:px-6 sm:py-5 bg-[#5154ff] flex items-center justify-between shrink-0',
                        children: [
                          e.jsxs('div', {
                            className: 'flex items-center gap-2 sm:gap-4 min-w-0',
                            children: [
                              e.jsx('div', {
                                className:
                                  'w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white/10 flex items-center justify-center text-white border border-white/5 shadow-inner shrink-0',
                                children: e.jsx(ce, {
                                  className: 'w-4 h-4 sm:w-6 sm:h-6 shadow-sm',
                                }),
                              }),
                              e.jsxs('div', {
                                className: 'min-w-0',
                                children: [
                                  e.jsx('h2', {
                                    className:
                                      'text-base sm:text-2xl font-black text-white leading-tight font-sans tracking-tight truncate',
                                    children: 'AI CashFlow Explorer',
                                  }),
                                  e.jsx('p', {
                                    className:
                                      'text-[8px] sm:text-[10px] text-white/60 font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] mt-0.5 truncate',
                                    children:
                                      'Market Intelligence Â· Real-time Analytics Â· Strategy',
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'flex items-center gap-2 sm:gap-3 shrink-0',
                            children: [
                              e.jsx('button', {
                                onClick: () => nt(!q),
                                className:
                                  'w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-white/90 hover:text-white group transition-transform',
                                title: q ? 'Restore' : 'Maximize',
                                children: q
                                  ? e.jsx(yt, {
                                      className: 'w-5 h-5 sm:w-6 sm:h-6 transition-transform',
                                    })
                                  : e.jsx(vt, {
                                      className:
                                        'w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:scale-110',
                                    }),
                              }),
                              e.jsx('button', {
                                onClick: w,
                                className:
                                  'w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-white/90 hover:text-white group transition-transform',
                                children: e.jsx(We, {
                                  className:
                                    'w-6 h-6 sm:w-8 sm:h-8 group-hover:rotate-90 transition-transform',
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className:
                          'px-3 py-3 sm:px-8 sm:py-8 border-b border-gray-100 dark:border-white/8 flex flex-col sm:flex-row gap-3 sm:gap-6 bg-[#fdfaf5] dark:bg-[#161B2E] shrink-0',
                        children: [
                          e.jsxs('div', {
                            className: 'flex-1 sm:max-w-[320px] relative',
                            children: [
                              e.jsx('label', {
                                className:
                                  'block text-[10px] sm:text-[11px] font-black text-[#999] uppercase tracking-[0.1em] mb-1.5 sm:mb-2.5 ml-1',
                                children: 'Country',
                              }),
                              e.jsxs('div', {
                                onClick: () => ue(!Y),
                                className: `bg-white dark:bg-[#1E2438] border ${Y ? 'border-[#5154ff] ring-4 ring-[#5154ff]/10' : 'border-gray-200 dark:border-white/8'} rounded-[10px] sm:rounded-[14px] px-3 py-2.5 sm:px-5 sm:py-4 text-[13px] sm:text-[14px] font-bold flex items-center gap-2 sm:gap-3 shadow-sm cursor-pointer group transition-all min-h-[44px] sm:min-h-[54px] select-none`,
                                children: [
                                  e.jsx('span', {
                                    className: 'text-[18px] sm:text-[22px] leading-none',
                                    children:
                                      ((_e = be.find(t => t.code === P)) == null
                                        ? void 0
                                        : _e.flag) || '🌐',
                                  }),
                                  e.jsx('span', {
                                    className:
                                      'text-[#888] dark:text-zinc-500 font-extrabold text-[12px] sm:text-[13px]',
                                    children: P,
                                  }),
                                  e.jsx('span', {
                                    className:
                                      'text-[#111] dark:text-white flex-1 text-[13px] sm:text-[14px] truncate',
                                    children:
                                      ((Se = be.find(t => t.code === P)) == null
                                        ? void 0
                                        : Se.name) || 'Unknown',
                                  }),
                                  e.jsx(Je, {
                                    className: `w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ${Y ? 'rotate-180 text-[#5154ff]' : 'text-[#ccc] dark:text-zinc-600 group-hover:text-[#5154ff]'}`,
                                  }),
                                ],
                              }),
                              e.jsx(F, {
                                children:
                                  Y &&
                                  e.jsx(u.div, {
                                    initial: { opacity: 0, y: 10, scale: 0.98 },
                                    animate: { opacity: 1, y: 0, scale: 1 },
                                    exit: { opacity: 0, y: 10, scale: 0.98 },
                                    className:
                                      'absolute top-[calc(100%+8px)] left-0 right-0 bg-white dark:bg-[#1E2438] border border-black/5 dark:border-white/8 rounded-[18px] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.6)] overflow-hidden z-[110]',
                                    children: e.jsx('div', {
                                      className: 'py-2 max-h-64 overflow-y-auto custom-scrollbar',
                                      children: be
                                        .filter(t => t.supported)
                                        .map(t =>
                                          e.jsxs(
                                            'button',
                                            {
                                              onClick: () => {
                                                (it(t.code), ue(!1));
                                                const s = pe.find(i => i.region === t.code);
                                                s && (ae(s), D(''));
                                              },
                                              className:
                                                'w-full text-left px-5 py-3 hover:bg-[#fdfaf5] dark:hover:bg-white/5 transition-colors flex items-center gap-3 group border-b border-gray-50/50 dark:border-white/5 last:border-0',
                                              children: [
                                                e.jsx('span', {
                                                  className: 'text-[20px] leading-none',
                                                  children: t.flag,
                                                }),
                                                e.jsx('span', {
                                                  className:
                                                    'text-[12px] font-black text-[#888] dark:text-zinc-500 w-8',
                                                  children: t.code,
                                                }),
                                                e.jsx('span', {
                                                  className:
                                                    'text-[14px] font-bold text-[#111] dark:text-white group-hover:text-[#5154ff] flex-1',
                                                  children: t.name,
                                                }),
                                                P === t.code &&
                                                  e.jsx(Qe, {
                                                    className: 'w-4 h-4 text-[#5154ff]',
                                                  }),
                                              ],
                                            },
                                            t.code
                                          )
                                        ),
                                    }),
                                  }),
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'flex-1 relative',
                            children: [
                              e.jsx('label', {
                                className:
                                  'block text-[10px] sm:text-[11px] font-black text-[#999] uppercase tracking-[0.1em] mb-1.5 sm:mb-2.5 ml-1',
                                children: 'Stock',
                              }),
                              e.jsxs('div', {
                                onClick: () => we(!W),
                                className: `bg-white dark:bg-[#1E2438] border ${W ? 'border-[#5154ff] ring-4 ring-[#5154ff]/10' : 'border-gray-200 dark:border-white/8'} rounded-[10px] sm:rounded-[14px] px-3 py-2.5 sm:px-5 sm:py-4 text-[13px] sm:text-[14px] font-bold flex items-center justify-between shadow-sm cursor-pointer group transition-all min-h-[44px] sm:min-h-[54px]`,
                                children: [
                                  e.jsxs('span', {
                                    className:
                                      'text-[#111] dark:text-white truncate text-[12px] sm:text-[14px]',
                                    children: [
                                      a == null ? void 0 : a.symbol,
                                      ' - ',
                                      a == null ? void 0 : a.name,
                                    ],
                                  }),
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2 sm:gap-3 shrink-0',
                                    children: [
                                      j &&
                                        e.jsx(H, {
                                          className: 'w-4 h-4 animate-spin text-[#5154ff]',
                                        }),
                                      e.jsx(Je, {
                                        className: `w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ${W ? 'rotate-180 text-[#5154ff]' : 'text-[#ccc] dark:text-zinc-600 group-hover:text-[#5154ff]'}`,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              e.jsx(F, {
                                children:
                                  W &&
                                  e.jsxs(u.div, {
                                    initial: { opacity: 0, y: 15, scale: 0.98 },
                                    animate: { opacity: 1, y: 0, scale: 1 },
                                    exit: { opacity: 0, y: 15, scale: 0.98 },
                                    className:
                                      'absolute top-[calc(100%+12px)] left-0 right-0 bg-white dark:bg-[#1E2438] border border-black/5 dark:border-white/8 rounded-[18px] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.6)] overflow-hidden z-[100] max-h-80 overflow-y-auto',
                                    children: [
                                      e.jsxs('div', {
                                        className:
                                          'p-4 border-b border-gray-50 dark:border-white/5 flex items-center bg-[#fdfaf5]/50 dark:bg-[#161B2E]/80 sticky top-0 backdrop-blur-xl z-10',
                                        children: [
                                          e.jsx(Nt, {
                                            className:
                                              'w-5 h-5 text-[#aaa] dark:text-zinc-500 ml-2',
                                          }),
                                          e.jsx('input', {
                                            type: 'text',
                                            value: g,
                                            onChange: t => D(t.target.value),
                                            placeholder: 'Search symbols...',
                                            className:
                                              'w-full bg-transparent border-0 outline-none px-4 text-sm font-bold text-[#111] dark:text-white',
                                            autoFocus: !0,
                                          }),
                                        ],
                                      }),
                                      e.jsx('div', {
                                        className: 'py-2',
                                        children:
                                          g.length >= 2 && K.length === 0
                                            ? e.jsxs('div', {
                                                className: 'px-6 py-8 text-center text-rose-500',
                                                children: [
                                                  e.jsx(Xe, {
                                                    className: 'w-8 h-8 mx-auto mb-2 opacity-80',
                                                  }),
                                                  e.jsx('p', {
                                                    className:
                                                      'text-sm font-black uppercase tracking-wider',
                                                    children:
                                                      'This stock is not supported by the selected market.',
                                                  }),
                                                  e.jsx('p', {
                                                    className:
                                                      'text-xs text-gray-500 dark:text-zinc-500 font-bold mt-1',
                                                    children:
                                                      'Only Indian stocks are currently available.',
                                                  }),
                                                ],
                                              })
                                            : (g.length >= 2 ? K : pe).map(t =>
                                                e.jsxs(
                                                  'button',
                                                  {
                                                    onClick: () => {
                                                      (ae(t), we(!1), D(''));
                                                    },
                                                    className:
                                                      'w-full text-left px-6 py-4 hover:bg-[#fdfaf5] dark:hover:bg-white/5 transition-colors border-b border-gray-50/50 dark:border-white/5 last:border-0 flex items-center justify-between group',
                                                    children: [
                                                      e.jsxs('div', {
                                                        children: [
                                                          e.jsx('div', {
                                                            className:
                                                              'text-[14px] font-black text-[#111] dark:text-white group-hover:text-[#5154ff]',
                                                            children: t.symbol,
                                                          }),
                                                          e.jsx('div', {
                                                            className:
                                                              'text-[11px] text-[#888] dark:text-zinc-500 font-bold uppercase tracking-wider',
                                                            children: t.name,
                                                          }),
                                                        ],
                                                      }),
                                                      (a == null ? void 0 : a.symbol) ===
                                                        t.symbol &&
                                                        e.jsx(Qe, {
                                                          className: 'w-5 h-5 text-[#5154ff]',
                                                        }),
                                                    ],
                                                  },
                                                  t.symbol
                                                )
                                              ),
                                      }),
                                    ],
                                  }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsx('div', {
                        className:
                          'px-2 sm:px-8 border-b border-gray-100 dark:border-white/5 flex items-center gap-3 sm:gap-10 overflow-x-auto no-scrollbar bg-white dark:bg-[#161B2E] shrink-0',
                        children: [
                          'Realtime chart',
                          'News',
                          'Historical chart',
                          'Advisory',
                          'Research and recommendation',
                        ].map(t => {
                          const s = {
                              'Realtime chart': 'intraday',
                              News: 'news',
                              'Historical chart': 'historical',
                              Advisory: 'advisory',
                              'Research and recommendation': 'research',
                            },
                            i = U.includes(s[t]);
                          return e.jsxs(
                            'button',
                            {
                              onClick: () => ge(t),
                              className: `py-3 sm:py-5 text-[10px] sm:text-[14px] font-black whitespace-nowrap transition-all border-b-2 tracking-wide uppercase flex items-center gap-1.5 ${p === t ? 'text-[#5154ff] border-[#5154ff]' : 'text-gray-400 dark:text-zinc-500 border-transparent hover:text-gray-600 dark:hover:text-zinc-300'}`,
                              children: [
                                t,
                                i
                                  ? e.jsx(me, { className: 'w-3.5 h-3.5 text-emerald-500' })
                                  : e.jsx(xe, { className: 'w-3.5 h-3.5 text-gray-400/80' }),
                              ],
                            },
                            t
                          );
                        }),
                      }),
                      e.jsx('div', {
                        className:
                          'flex-1 overflow-y-auto px-3 py-4 sm:px-8 sm:py-8 bg-white dark:bg-[#1E2438] custom-scrollbar',
                        children: dt
                          ? e.jsxs('div', {
                              className:
                                'h-full flex flex-col items-center justify-center gap-6 text-[#999] dark:text-zinc-500',
                              children: [
                                e.jsxs('div', {
                                  className: 'relative',
                                  children: [
                                    e.jsx(H, {
                                      className:
                                        'w-16 h-16 animate-spin text-[#5154ff] opacity-20 dark:opacity-40',
                                    }),
                                    e.jsx(z, {
                                      className:
                                        'w-6 h-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#5154ff] animate-pulse',
                                    }),
                                  ],
                                }),
                                e.jsx('p', {
                                  className:
                                    'text-[12px] font-black uppercase tracking-[0.3em] animate-pulse',
                                  children: 'Syncing Network Data...',
                                }),
                              ],
                            })
                          : ye
                            ? e.jsxs('div', {
                                className:
                                  'h-full flex flex-col items-center justify-center gap-4 text-rose-500',
                                children: [
                                  e.jsx(Xe, { className: 'w-12 h-12 opacity-80' }),
                                  e.jsx('p', {
                                    className: 'text-[14px] font-black uppercase tracking-wider',
                                    children: ye,
                                  }),
                                  e.jsx('p', {
                                    className:
                                      'text-[12px] text-[#888] dark:text-zinc-500 font-bold text-center max-w-sm mt-2',
                                    children:
                                      'If using AngelOne SmartAPI, ensure your API_KEY and AUTHORIZATION_TOKEN are correctly configured in your Backend .env file.',
                                  }),
                                ],
                              })
                            : r[p]
                              ? e.jsxs('div', {
                                  className:
                                    'animate-in fade-in slide-in-from-bottom-3 duration-700',
                                  children: [
                                    p === 'Realtime chart' &&
                                      r['Realtime chart'] &&
                                      e.jsxs('div', {
                                        className: 'space-y-4 sm:space-y-8',
                                        children: [
                                          e.jsxs('div', {
                                            className:
                                              'grid grid-cols-3 gap-2 sm:grid-cols-3 sm:gap-6',
                                            children: [
                                              e.jsxs('div', {
                                                className:
                                                  'bg-[#fcf8f0] dark:bg-[#1E2438] rounded-[12px] sm:rounded-[20px] p-3 sm:p-6 border border-[#f0ebe0] dark:border-white/8 shadow-sm relative overflow-hidden group hover:shadow-md dark:hover:border-[#5154ff]/30 transition-all',
                                                children: [
                                                  e.jsxs('p', {
                                                    className:
                                                      'text-[8px] sm:text-[11px] font-black text-[#aaa] dark:text-zinc-500 uppercase tracking-widest mb-1 sm:mb-2 flex items-center gap-1 sm:gap-2',
                                                    children: [
                                                      'Live Price',
                                                      ' ',
                                                      e.jsx(z, {
                                                        className:
                                                          'w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-500 animate-pulse',
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsx('p', {
                                                    className:
                                                      'text-lg sm:text-4xl font-black text-[#111] dark:text-white tracking-tight',
                                                    children:
                                                      (Ie = r['Realtime chart'].quote) != null &&
                                                      Ie.price
                                                        ? `${T}${parseFloat(r['Realtime chart'].quote.price).toLocaleString()}`
                                                        : T + '---',
                                                  }),
                                                  e.jsxs('div', {
                                                    className: `flex items-center gap-1 sm:gap-1.5 mt-1 sm:mt-3 text-[10px] sm:text-[13px] font-bold ${parseFloat((Ae = r['Realtime chart'].quote) == null ? void 0 : Ae.change) >= 0 ? 'text-emerald-500' : 'text-rose-500'}`,
                                                    children: [
                                                      e.jsx(ce, {
                                                        className: `w-3 h-3 sm:w-4 sm:h-4 ${parseFloat((Ce = r['Realtime chart'].quote) == null ? void 0 : Ce.change) < 0 ? 'rotate-180' : ''}`,
                                                      }),
                                                      ((Ee = r['Realtime chart'].quote) == null
                                                        ? void 0
                                                        : Ee.changePercent) || '0.00%',
                                                    ],
                                                  }),
                                                ],
                                              }),
                                              e.jsxs('div', {
                                                className:
                                                  'bg-[#fcf8f0] dark:bg-[#1E2438] rounded-[12px] sm:rounded-[20px] p-3 sm:p-6 border border-[#f0ebe0] dark:border-white/8 shadow-sm relative overflow-hidden group hover:shadow-md dark:hover:border-[#5154ff]/30 transition-all',
                                                children: [
                                                  e.jsx('p', {
                                                    className:
                                                      'text-[8px] sm:text-[11px] font-black text-[#aaa] dark:text-zinc-500 uppercase tracking-widest mb-1 sm:mb-2',
                                                    children: 'Day high',
                                                  }),
                                                  e.jsx('p', {
                                                    className:
                                                      'text-lg sm:text-4xl font-black text-[#111] dark:text-white tracking-tight',
                                                    children:
                                                      (Re = r['Realtime chart'].quote) != null &&
                                                      Re.high
                                                        ? `${T}${parseFloat(r['Realtime chart'].quote.high).toLocaleString()}`
                                                        : T + '---',
                                                  }),
                                                  e.jsx('div', {
                                                    className:
                                                      'mt-1 sm:mt-3 w-full bg-black/5 dark:bg-white/10 h-1 rounded-full overflow-hidden',
                                                    children: e.jsx(u.div, {
                                                      initial: { width: 0 },
                                                      animate: { width: '85%' },
                                                      className: 'h-full bg-[#5154ff]',
                                                    }),
                                                  }),
                                                ],
                                              }),
                                              e.jsxs('div', {
                                                className:
                                                  'bg-[#fcf8f0] dark:bg-[#1E2438] rounded-[12px] sm:rounded-[20px] p-3 sm:p-6 border border-[#f0ebe0] dark:border-white/8 shadow-sm relative overflow-hidden group hover:shadow-md dark:hover:border-[#5154ff]/30 transition-all',
                                                children: [
                                                  e.jsx('p', {
                                                    className:
                                                      'text-[8px] sm:text-[11px] font-black text-[#aaa] dark:text-zinc-500 uppercase tracking-widest mb-1 sm:mb-2',
                                                    children: 'Volume (24h)',
                                                  }),
                                                  e.jsx('p', {
                                                    className:
                                                      'text-lg sm:text-4xl font-black text-[#111] dark:text-white tracking-tight',
                                                    children:
                                                      (ze = r['Realtime chart'].quote) != null &&
                                                      ze.volume
                                                        ? (
                                                            parseFloat(
                                                              r['Realtime chart'].quote.volume
                                                            ) / 1e3
                                                          ).toFixed(1) + 'k'
                                                        : '---',
                                                  }),
                                                  e.jsxs('div', {
                                                    className:
                                                      'mt-2 sm:mt-4 flex items-center gap-1 sm:gap-2 text-[8px] sm:text-[11px] font-black text-[#5154ff] uppercase tracking-wider',
                                                    children: [
                                                      e.jsx('span', {
                                                        className: 'hidden sm:inline',
                                                        children: 'AngelOne Live Data',
                                                      }),
                                                      e.jsx('span', {
                                                        className: 'sm:hidden',
                                                        children: 'Live',
                                                      }),
                                                      ' ',
                                                      e.jsx('div', {
                                                        className:
                                                          'w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]',
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                          e.jsxs('div', {
                                            className:
                                              'bg-white dark:bg-[#1E2438] rounded-[16px] sm:rounded-[24px] p-3 sm:p-8 border border-gray-100 dark:border-white/8 shadow-sm dark:shadow-[0_0_0_1px_rgba(81,84,255,0.05)] min-h-[350px] sm:min-h-[700px]',
                                            children: [
                                              e.jsxs('div', {
                                                className:
                                                  'flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-8 gap-3',
                                                children: [
                                                  e.jsxs('div', {
                                                    children: [
                                                      e.jsxs('h3', {
                                                        className:
                                                          'text-sm sm:text-lg font-black text-[#111] dark:text-white flex items-center gap-2',
                                                        children: [
                                                          'Advanced Market Dynamics',
                                                          ' ',
                                                          e.jsx(jt, {
                                                            className:
                                                              'w-4 h-4 sm:w-5 sm:h-5 text-[#5154ff]',
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsx('p', {
                                                        className:
                                                          'text-[9px] sm:text-[11px] font-bold text-[#aaa] dark:text-zinc-500 uppercase tracking-[0.15em] mt-1 mb-2 sm:mb-3',
                                                        children: 'Professional Dynamic Chart',
                                                      }),
                                                      e.jsx('div', {
                                                        className:
                                                          'flex bg-gray-100/80 dark:bg-white/5 p-0.5 sm:p-1 rounded-lg sm:rounded-xl gap-0.5 sm:gap-1 w-fit border border-black/5 dark:border-white/8',
                                                        children: [
                                                          { label: '15m', val: '15' },
                                                          { label: '1H', val: '60' },
                                                          { label: '1D', val: 'D' },
                                                          { label: '1W', val: 'W' },
                                                          { label: '1M', val: 'M' },
                                                        ].map(t =>
                                                          e.jsx(
                                                            'button',
                                                            {
                                                              onClick: () => lt(t.val),
                                                              className: `px-2 py-1 sm:px-3 sm:py-1.5 text-[9px] sm:text-[11px] font-black uppercase tracking-wider rounded-md sm:rounded-lg transition-all 
                                               ${se === t.val ? 'bg-white dark:bg-zinc-700 text-[#5154ff] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.1)] border border-black/5 dark:border-white/5' : 'text-[#888] dark:text-zinc-500 hover:text-[#555] dark:hover:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5 border border-transparent'}`,
                                                              children: t.label,
                                                            },
                                                            t.val
                                                          )
                                                        ),
                                                      }),
                                                    ],
                                                  }),
                                                  ((Be = r['Realtime chart'].quote) == null
                                                    ? void 0
                                                    : Be.price) &&
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex items-center gap-2 sm:gap-3 flex-wrap',
                                                      children: [
                                                        e.jsxs('button', {
                                                          onClick: () => re('realtime'),
                                                          className:
                                                            'flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-4 sm:py-2 bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/8 text-gray-700 dark:text-zinc-300 text-[9px] sm:text-[11px] font-black uppercase tracking-wider rounded-lg transition-colors sm:mr-4 border border-gray-200 dark:border-zinc-700 shadow-sm',
                                                          children: [
                                                            e.jsx(Ze, {
                                                              className:
                                                                'w-3 h-3 sm:w-3.5 sm:h-3.5',
                                                            }),
                                                            ' Pro View',
                                                          ],
                                                        }),
                                                        e.jsxs('div', {
                                                          className:
                                                            'flex flex-col items-center justify-center px-3 py-1 sm:px-5 sm:py-1.5 bg-[#fffafb] dark:bg-red-500/10 border border-[#f23645] rounded-[6px] min-w-[70px] sm:min-w-[100px] shadow-sm cursor-pointer hover:bg-red-50 dark:hover:bg-red-500/20 transition-colors',
                                                          children: [
                                                            e.jsx('span', {
                                                              className:
                                                                'text-[14px] sm:text-[18px] font-semibold text-[#f23645] leading-tight',
                                                              children: parseFloat(
                                                                r['Realtime chart'].quote.price -
                                                                  0.25
                                                              ).toLocaleString('en-IN', {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2,
                                                              }),
                                                            }),
                                                            e.jsx('span', {
                                                              className:
                                                                'text-[10px] sm:text-[12px] font-medium text-[#f23645] uppercase tracking-wide',
                                                              children: 'SELL',
                                                            }),
                                                          ],
                                                        }),
                                                        e.jsx('span', {
                                                          className:
                                                            'text-[11px] sm:text-[13px] font-medium text-[#333] dark:text-zinc-400',
                                                          children: '0.50',
                                                        }),
                                                        e.jsxs('div', {
                                                          className:
                                                            'flex flex-col items-center justify-center px-3 py-1 sm:px-5 sm:py-1.5 bg-[#f8fbff] dark:bg-blue-500/10 border border-[#2962ff] rounded-[6px] min-w-[70px] sm:min-w-[100px] shadow-sm cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-500/20 transition-colors',
                                                          children: [
                                                            e.jsx('span', {
                                                              className:
                                                                'text-[14px] sm:text-[18px] font-semibold text-[#2962ff] leading-tight',
                                                              children: parseFloat(
                                                                r['Realtime chart'].quote.price +
                                                                  0.25
                                                              ).toLocaleString('en-IN', {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2,
                                                              }),
                                                            }),
                                                            e.jsx('span', {
                                                              className:
                                                                'text-[10px] sm:text-[12px] font-medium text-[#2962ff] uppercase tracking-wide',
                                                              children: 'BUY',
                                                            }),
                                                          ],
                                                        }),
                                                      ],
                                                    }),
                                                ],
                                              }),
                                              e.jsx('div', {
                                                className:
                                                  'h-[280px] sm:h-[550px] w-full pt-2 sm:pt-4 relative rounded-xl overflow-hidden shadow-inner border border-black/5 dark:border-white/5',
                                                children: e.jsx(he, {
                                                  symbol: a == null ? void 0 : a.symbol,
                                                  interval: se,
                                                  containerId: 'tv_chart_realtime',
                                                  isDarkMode: k,
                                                }),
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                    p === 'News' &&
                                      r.News &&
                                      e.jsx('div', {
                                        className: 'space-y-3 sm:space-y-6',
                                        children:
                                          (($e = r.News.news) == null ? void 0 : $e.length) === 0
                                            ? e.jsx('div', {
                                                className:
                                                  'p-8 sm:p-12 text-center text-[#aaa] dark:text-zinc-500 font-bold uppercase tracking-widest bg-gray-50 dark:bg-[#1E2438] rounded-2xl border border-dashed border-gray-200 dark:border-white/8 text-xs sm:text-sm',
                                                children: 'No news detected',
                                              })
                                            : (De = r.News.news) == null
                                              ? void 0
                                              : De.map((t, s) =>
                                                  e.jsxs(
                                                    u.div,
                                                    {
                                                      initial: { opacity: 0, x: -10 },
                                                      animate: { opacity: 1, x: 0 },
                                                      transition: { delay: s * 0.1 },
                                                      className:
                                                        'bg-[#fcf8f0] dark:bg-[#1E2438] rounded-[14px] sm:rounded-[20px] p-3 sm:p-6 border border-[#f0ebe0] dark:border-white/8 group hover:border-[#5154ff]/40 dark:hover:border-[#5154ff]/40 transition-all cursor-pointer shadow-sm',
                                                      children: [
                                                        e.jsxs('div', {
                                                          className:
                                                            'flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3',
                                                          children: [
                                                            e.jsx('span', {
                                                              className:
                                                                'text-[9px] sm:text-[10px] font-black text-[#5154ff] bg-white dark:bg-white/5 border border-[#5154ff]/10 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg uppercase tracking-wider',
                                                              children: t.source || 'Finance',
                                                            }),
                                                            e.jsx('span', {
                                                              className:
                                                                'text-[9px] sm:text-[10px] font-bold text-[#888] dark:text-zinc-500 uppercase tracking-wider',
                                                              children: ht(t.time_published),
                                                            }),
                                                          ],
                                                        }),
                                                        e.jsx('h4', {
                                                          className:
                                                            'text-[14px] sm:text-[17px] font-black text-[#111] dark:text-white mb-2 sm:mb-3 group-hover:text-[#5154ff] transition-colors leading-snug',
                                                          children: t.title,
                                                        }),
                                                        e.jsx('p', {
                                                          className:
                                                            'text-[11px] sm:text-[13px] text-[#777] dark:text-zinc-400 mb-3 sm:mb-4 line-clamp-2 leading-relaxed',
                                                          children: t.summary,
                                                        }),
                                                        e.jsxs('div', {
                                                          className:
                                                            'flex items-center justify-between',
                                                          children: [
                                                            e.jsxs('span', {
                                                              className: `text-[8px] sm:text-[10px] font-black px-2 py-1 sm:px-3 sm:py-1.5 rounded-full uppercase tracking-[0.05em] ${(t.overall_sentiment_label || 'Neutral').includes('Bullish') ? 'bg-emerald-50 dark:bg-emerald-500/20 text-emerald-600' : (t.overall_sentiment_label || 'Neutral').includes('Bearish') ? 'bg-rose-50 dark:bg-rose-500/20 text-rose-600' : 'bg-white dark:bg-white/5 border border-gray-200 dark:border-zinc-700 text-[#999] dark:text-zinc-500'}`,
                                                              children: [
                                                                'Sentiment: ',
                                                                t.overall_sentiment_label ||
                                                                  'Neutral',
                                                              ],
                                                            }),
                                                            e.jsx('a', {
                                                              href: t.url,
                                                              target: '_blank',
                                                              rel: 'noopener noreferrer',
                                                              className:
                                                                'p-2 sm:p-2.5 bg-white dark:bg-white/5 rounded-xl text-[#5154ff] hover:bg-[#5154ff] hover:text-white transition-all shadow-sm',
                                                              children: e.jsx(_t, {
                                                                className:
                                                                  'w-3.5 h-3.5 sm:w-4 sm:h-4',
                                                              }),
                                                            }),
                                                          ],
                                                        }),
                                                      ],
                                                    },
                                                    s
                                                  )
                                                ),
                                      }),
                                    p === 'Historical chart' &&
                                      r['Historical chart'] &&
                                      e.jsxs('div', {
                                        className:
                                          'bg-white dark:bg-[#1E2438] rounded-[16px] sm:rounded-[24px] p-3 sm:p-8 border border-gray-100 dark:border-white/8 shadow-sm min-h-[350px] sm:min-h-[700px]',
                                        children: [
                                          e.jsxs('div', {
                                            className:
                                              'flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-8 gap-3',
                                            children: [
                                              e.jsxs('div', {
                                                children: [
                                                  e.jsxs('h3', {
                                                    className:
                                                      'text-sm sm:text-xl font-black text-[#111] dark:text-white flex items-center gap-2 sm:gap-3',
                                                    children: [
                                                      'Advanced Historical Chart',
                                                      ' ',
                                                      e.jsx(et, {
                                                        className:
                                                          'w-4 h-4 sm:w-6 sm:h-6 text-[#5154ff]',
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsx('p', {
                                                    className:
                                                      'text-[9px] sm:text-[12px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-[0.15em] sm:tracking-[0.2em] mt-1',
                                                    children:
                                                      'Interactive TradingView Historical Record',
                                                  }),
                                                ],
                                              }),
                                              e.jsxs('div', {
                                                className:
                                                  'flex items-center gap-2 sm:gap-4 flex-wrap',
                                                children: [
                                                  e.jsxs('button', {
                                                    onClick: () => ke('standard'),
                                                    className: `flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-4 sm:py-2 text-[9px] sm:text-[11px] font-black uppercase tracking-wider rounded-lg transition-colors border shadow-sm
                                          ${Q === 'standard' ? 'bg-[#5154ff]/10 text-[#5154ff] border-[#5154ff]/20' : 'bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/8 text-gray-700 dark:text-zinc-300 border-gray-200 dark:border-zinc-700'}`,
                                                    children: [
                                                      e.jsx(et, {
                                                        className: 'w-3 h-3 sm:w-3.5 sm:h-3.5',
                                                      }),
                                                      ' Standard',
                                                    ],
                                                  }),
                                                  e.jsxs('button', {
                                                    onClick: () => ke('tradingview'),
                                                    className: `flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-4 sm:py-2 text-[9px] sm:text-[11px] font-black uppercase tracking-wider rounded-lg transition-colors border shadow-sm
                                          ${Q === 'tradingview' ? 'bg-[#5154ff]/10 text-[#5154ff] border-[#5154ff]/20' : 'bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/8 text-gray-700 dark:text-zinc-300 border-gray-200 dark:border-zinc-700'}`,
                                                    children: [
                                                      e.jsx(z, {
                                                        className: `w-3 h-3 sm:w-3.5 sm:h-3.5 ${Q === 'tradingview' ? 'animate-pulse' : ''}`,
                                                      }),
                                                      ' ',
                                                      'TradingView',
                                                    ],
                                                  }),
                                                  e.jsxs('button', {
                                                    onClick: () => re('historical'),
                                                    className:
                                                      'flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-4 sm:py-2 bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/8 text-gray-700 dark:text-zinc-300 text-[9px] sm:text-[11px] font-black uppercase tracking-wider rounded-lg transition-colors border border-gray-200 dark:border-zinc-700 shadow-sm',
                                                    children: [
                                                      e.jsx(Ze, {
                                                        className: 'w-3 h-3 sm:w-3.5 sm:h-3.5',
                                                      }),
                                                      ' Pro View',
                                                    ],
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                          e.jsx('div', {
                                            className:
                                              'h-[280px] sm:h-[550px] w-full pt-2 sm:pt-4 relative rounded-xl overflow-hidden shadow-inner border border-black/5 dark:border-white/5',
                                            children:
                                              Q === 'tradingview'
                                                ? e.jsx(he, {
                                                    symbol: a == null ? void 0 : a.symbol,
                                                    interval: 'D',
                                                    containerId: 'tv_chart_historical',
                                                    isDarkMode: k,
                                                  })
                                                : e.jsx('div', {
                                                    className:
                                                      'w-full h-full p-2 sm:p-4 bg-white dark:bg-[#1E2438]',
                                                    children: e.jsx(Ct, {
                                                      width: '100%',
                                                      height: '100%',
                                                      children: e.jsxs(Et, {
                                                        data: L,
                                                        children: [
                                                          e.jsx('defs', {
                                                            children: e.jsxs('linearGradient', {
                                                              id: 'colorHistoricalPrice',
                                                              x1: '0',
                                                              y1: '0',
                                                              x2: '0',
                                                              y2: '1',
                                                              children: [
                                                                e.jsx('stop', {
                                                                  offset: '5%',
                                                                  stopColor: de
                                                                    ? '#10b981'
                                                                    : '#e11d48',
                                                                  stopOpacity: 0.2,
                                                                }),
                                                                e.jsx('stop', {
                                                                  offset: '95%',
                                                                  stopColor: de
                                                                    ? '#10b981'
                                                                    : '#e11d48',
                                                                  stopOpacity: 0,
                                                                }),
                                                              ],
                                                            }),
                                                          }),
                                                          e.jsx(Rt, {
                                                            dataKey: 'date',
                                                            axisLine: !1,
                                                            tickLine: !1,
                                                            tick: {
                                                              fontSize: 9,
                                                              fill: k ? '#71717a' : '#94a3b8',
                                                            },
                                                            dy: 5,
                                                          }),
                                                          e.jsx(zt, {
                                                            domain: ['auto', 'auto'],
                                                            axisLine: !1,
                                                            tickLine: !1,
                                                            tick: {
                                                              fontSize: 9,
                                                              fill: k ? '#71717a' : '#94a3b8',
                                                            },
                                                            tickFormatter: t => `${T}${t}`,
                                                          }),
                                                          e.jsx(Bt, { content: e.jsx(bt, {}) }),
                                                          e.jsx($t, {
                                                            type: 'monotone',
                                                            dataKey: 'price',
                                                            stroke: de ? '#10b981' : '#e11d48',
                                                            strokeWidth: 2,
                                                            fillOpacity: 1,
                                                            fill: 'url(#colorHistoricalPrice)',
                                                          }),
                                                        ],
                                                      }),
                                                    }),
                                                  }),
                                          }),
                                        ],
                                      }),
                                    p === 'Advisory' &&
                                      r.Advisory &&
                                      e.jsx('div', {
                                        className:
                                          'h-full flex items-center justify-center py-2 overflow-hidden',
                                        children: e.jsxs(u.div, {
                                          initial: { opacity: 0, scale: 0.96 },
                                          animate: { opacity: 1, scale: 1 },
                                          className: `w-full max-w-3xl border border-black/5 dark:border-white/5 rounded-[18px] sm:rounded-[28px] p-4 sm:p-6 shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center gap-4 sm:gap-6
                                     ${r.Advisory.advisory.verdict === 'BUY' ? 'bg-gradient-to-br from-emerald-50/70 to-teal-50/70 dark:from-emerald-900/20 dark:to-teal-900/20' : r.Advisory.advisory.verdict === 'SELL' ? 'bg-gradient-to-br from-rose-50/70 to-orange-50/70 dark:from-rose-900/20 dark:to-orange-900/20' : 'bg-gradient-to-br from-[#fcf8f0] to-[#f5f0e1] dark:from-zinc-900 dark:to-zinc-800'}
                                 `,
                                          children: [
                                            e.jsxs('div', {
                                              className:
                                                'flex-1 flex flex-col items-center justify-center text-center space-y-1 sm:space-y-2',
                                              children: [
                                                e.jsx('div', {
                                                  className: `p-3 sm:p-4 rounded-full bg-white/60 dark:bg-black/20 shadow-sm 
                                        ${r.Advisory.advisory.verdict === 'BUY' ? 'text-emerald-500' : r.Advisory.advisory.verdict === 'SELL' ? 'text-rose-500' : 'text-yellow-500'}
                                    `,
                                                  children: e.jsx(tt, {
                                                    fill: 'currentColor',
                                                    className: 'w-8 h-8 sm:w-12 sm:h-12',
                                                  }),
                                                }),
                                                e.jsxs('div', {
                                                  children: [
                                                    e.jsx('h3', {
                                                      className:
                                                        'text-[10px] sm:text-[12px] font-black text-[#888] uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-0.5',
                                                      children: 'System Signal',
                                                    }),
                                                    e.jsx('p', {
                                                      className: `text-4xl sm:text-6xl font-black uppercase tracking-tighter
                                             ${r.Advisory.advisory.verdict === 'BUY' ? 'text-emerald-600' : r.Advisory.advisory.verdict === 'SELL' ? 'text-rose-600' : 'text-yellow-600'}
                                       `,
                                                      children: r.Advisory.advisory.verdict,
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'w-full md:w-[320px] grid grid-cols-2 gap-2 sm:gap-3',
                                              children: [
                                                e.jsxs('div', {
                                                  className:
                                                    'bg-white/80 dark:bg-[#1E2438]/80 p-2.5 sm:p-3.5 rounded-[14px] sm:rounded-[20px] border border-white dark:border-white/8 shadow-sm hover:shadow-md transition-shadow',
                                                  children: [
                                                    e.jsx('p', {
                                                      className:
                                                        'text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-[#aaa] dark:text-zinc-500 mb-0.5',
                                                      children: 'RSI',
                                                    }),
                                                    e.jsx('p', {
                                                      className:
                                                        'text-base sm:text-xl font-black text-[#111] dark:text-white',
                                                      children:
                                                        (Te = r.Advisory.advisory.indicators) ==
                                                        null
                                                          ? void 0
                                                          : Te.RSI,
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  className:
                                                    'bg-white/80 dark:bg-[#1E2438]/80 p-2.5 sm:p-3.5 rounded-[14px] sm:rounded-[20px] border border-white dark:border-white/8 shadow-sm hover:shadow-md transition-shadow',
                                                  children: [
                                                    e.jsx('p', {
                                                      className:
                                                        'text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-[#aaa] dark:text-zinc-500 mb-0.5',
                                                      children: 'MACD',
                                                    }),
                                                    e.jsx('p', {
                                                      className:
                                                        'text-base sm:text-xl font-black text-[#111] dark:text-white',
                                                      children:
                                                        (Le = r.Advisory.advisory.indicators) ==
                                                        null
                                                          ? void 0
                                                          : Le.MACD,
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  className:
                                                    'bg-white/80 dark:bg-[#1E2438]/80 p-2.5 sm:p-3.5 rounded-[14px] sm:rounded-[20px] border border-white dark:border-white/8 shadow-sm hover:shadow-md transition-shadow',
                                                  children: [
                                                    e.jsx('p', {
                                                      className:
                                                        'text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-[#aaa] dark:text-zinc-500 mb-0.5',
                                                      children: 'Ichimoku',
                                                    }),
                                                    e.jsx('p', {
                                                      className: `text-xs sm:text-sm font-black ${((Fe = r.Advisory.advisory.indicators) == null ? void 0 : Fe.Ichimoku) === 'Bullish' ? 'text-emerald-600' : ((He = r.Advisory.advisory.indicators) == null ? void 0 : He.Ichimoku) === 'Bearish' ? 'text-rose-600' : 'text-[#111] dark:text-white'}`,
                                                      children:
                                                        ((Ke = r.Advisory.advisory.indicators) ==
                                                        null
                                                          ? void 0
                                                          : Ke.Ichimoku) || 'Neutral',
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  className:
                                                    'bg-white/80 dark:bg-[#1E2438]/80 p-2.5 sm:p-3.5 rounded-[14px] sm:rounded-[20px] border border-white dark:border-white/8 shadow-sm hover:shadow-md transition-shadow',
                                                  children: [
                                                    e.jsx('p', {
                                                      className:
                                                        'text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-[#aaa] dark:text-zinc-500 mb-0.5',
                                                      children: 'SMA20',
                                                    }),
                                                    e.jsx('p', {
                                                      className:
                                                        'text-base sm:text-xl font-black text-[#111] dark:text-white',
                                                      children:
                                                        (Pe = r.Advisory.advisory.indicators) ==
                                                        null
                                                          ? void 0
                                                          : Pe.SMA,
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  className:
                                                    'col-span-2 bg-white/80 dark:bg-[#1E2438]/80 p-2.5 sm:p-3 rounded-[14px] sm:rounded-[20px] border border-white dark:border-white/8 shadow-sm flex justify-between items-center px-4 sm:px-6',
                                                  children: [
                                                    e.jsx('p', {
                                                      className:
                                                        'text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-[#aaa] dark:text-zinc-500',
                                                      children: 'Fibonacci Level',
                                                    }),
                                                    e.jsxs('p', {
                                                      className:
                                                        'text-base sm:text-xl font-black text-[#5154ff]',
                                                      children: [
                                                        '₹',
                                                        ((qe = r.Advisory.advisory.indicators) ==
                                                        null
                                                          ? void 0
                                                          : qe.Fibonacci) || '---',
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      }),
                                    p === 'Research and recommendation' &&
                                      a &&
                                      e.jsxs('div', {
                                        className: 'space-y-6',
                                        children: [
                                          e.jsxs(u.div, {
                                            initial: { opacity: 0, y: 10 },
                                            animate: { opacity: 1, y: 0 },
                                            transition: { delay: 0.1 },
                                            children: [
                                              e.jsxs('button', {
                                                id: 'graham-analysis-btn',
                                                onClick: () => (X ? Z(!1) : xt()),
                                                className: `group relative w-full flex items-center justify-between px-4 py-3 sm:px-8 sm:py-5 rounded-[14px] sm:rounded-[20px] border-2 transition-all duration-300 overflow-hidden
                                       ${X ? 'bg-amber-950 border-amber-800' : 'bg-gradient-to-r from-amber-950 to-stone-900 border-amber-800/60 hover:border-amber-600 hover:shadow-xl hover:shadow-amber-900/30'}`,
                                                children: [
                                                  e.jsxs('div', {
                                                    className:
                                                      'flex items-center gap-3 sm:gap-4 min-w-0',
                                                    children: [
                                                      e.jsxs('div', {
                                                        className:
                                                          'w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-amber-700/40 border border-amber-600/30 flex items-center justify-center shadow-inner shrink-0 relative',
                                                        children: [
                                                          e.jsx(at, {
                                                            className:
                                                              'w-4 h-4 sm:w-6 sm:h-6 text-amber-300',
                                                          }),
                                                          U.includes('graham-analysis')
                                                            ? e.jsx(me, {
                                                                className:
                                                                  'w-3 h-3 text-emerald-400 absolute -bottom-1 -right-1',
                                                              })
                                                            : e.jsx(xe, {
                                                                className:
                                                                  'w-3 h-3 text-amber-400/80 absolute -bottom-1 -right-1',
                                                              }),
                                                        ],
                                                      }),
                                                      e.jsxs('div', {
                                                        className: 'text-left min-w-0',
                                                        children: [
                                                          e.jsx('p', {
                                                            className:
                                                              'text-[9px] sm:text-[11px] font-black uppercase tracking-[0.15em] sm:tracking-[0.25em] text-amber-400/70 mb-0.5 truncate',
                                                            children: 'Value Investing Analysis',
                                                          }),
                                                          e.jsxs('p', {
                                                            className:
                                                              'text-sm sm:text-lg font-black text-amber-100 truncate',
                                                            children: [
                                                              'Benjamin Graham ',
                                                              e.jsx('span', {
                                                                className: 'text-amber-400',
                                                                children: 'Perspective',
                                                              }),
                                                            ],
                                                          }),
                                                          e.jsx('p', {
                                                            className:
                                                              'text-[9px] sm:text-[11px] text-amber-300/60 font-semibold mt-0.5 truncate',
                                                            children:
                                                              'Based on "The Intelligent Investor"',
                                                          }),
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsx('div', {
                                                    className:
                                                      'flex items-center gap-2 sm:gap-3 shrink-0',
                                                    children: le
                                                      ? e.jsx(H, {
                                                          className:
                                                            'w-4 h-4 sm:w-5 sm:h-5 animate-spin text-amber-400',
                                                        })
                                                      : e.jsx(st, {
                                                          className: `w-4 h-4 sm:w-5 sm:h-5 text-amber-400 transition-transform duration-300 group-hover:translate-x-1 ${X ? 'rotate-90' : ''}`,
                                                        }),
                                                  }),
                                                ],
                                              }),
                                              e.jsx(F, {
                                                children:
                                                  X &&
                                                  e.jsx(u.div, {
                                                    initial: { opacity: 0, height: 0 },
                                                    animate: { opacity: 1, height: 'auto' },
                                                    exit: { opacity: 0, height: 0 },
                                                    transition: { duration: 0.4 },
                                                    className: 'overflow-hidden',
                                                    children: le
                                                      ? e.jsxs('div', {
                                                          className:
                                                            'mt-4 flex flex-col items-center justify-center gap-4 py-16 bg-amber-950/30 rounded-[20px] border border-amber-900/40',
                                                          children: [
                                                            e.jsx(H, {
                                                              className:
                                                                'w-10 h-10 animate-spin text-amber-500',
                                                            }),
                                                            e.jsx('p', {
                                                              className:
                                                                'text-sm font-black text-amber-400 uppercase tracking-widest animate-pulse',
                                                              children:
                                                                'Consulting The Intelligent Investor...',
                                                            }),
                                                          ],
                                                        })
                                                      : x
                                                        ? e.jsxs('div', {
                                                            className:
                                                              'mt-4 bg-gradient-to-br from-amber-950/20 to-stone-900/10 border border-amber-900/30 rounded-[16px] sm:rounded-[24px] p-4 sm:p-8 space-y-4 sm:space-y-6',
                                                            children: [
                                                              e.jsxs('div', {
                                                                className:
                                                                  'flex flex-col sm:flex-row sm:items-center justify-between pb-3 sm:pb-5 border-b border-amber-900/30 gap-3',
                                                                children: [
                                                                  e.jsxs('div', {
                                                                    className:
                                                                      'flex items-center gap-2 sm:gap-3',
                                                                    children: [
                                                                      e.jsx('div', {
                                                                        className:
                                                                          'w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-amber-700/30 flex items-center justify-center shrink-0',
                                                                        children: e.jsx(St, {
                                                                          className:
                                                                            'w-4 h-4 sm:w-5 sm:h-5 text-amber-400',
                                                                        }),
                                                                      }),
                                                                      e.jsxs('div', {
                                                                        children: [
                                                                          e.jsx('h3', {
                                                                            className:
                                                                              'text-sm sm:text-lg font-black text-stone-800 dark:text-white',
                                                                            children:
                                                                              "Graham's Verdict",
                                                                          }),
                                                                          e.jsx('p', {
                                                                            className:
                                                                              'text-[9px] sm:text-[11px] text-stone-500 dark:text-zinc-500 font-bold uppercase tracking-wider',
                                                                            children: x.source,
                                                                          }),
                                                                        ],
                                                                      }),
                                                                    ],
                                                                  }),
                                                                  e.jsx('div', {
                                                                    className: `px-3 py-1.5 sm:px-5 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-black uppercase tracking-widest w-fit
                                                      ${x.graham_verdict === 'BUY' ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800' : x.graham_verdict === 'AVOID' ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800' : 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800'}
                                                   `,
                                                                    children:
                                                                      x.graham_verdict === 'AVOID'
                                                                        ? 'â›” AVOID'
                                                                        : x.graham_verdict === 'BUY'
                                                                          ? 'âœ… BUY'
                                                                          : 'â¸ HOLD',
                                                                  }),
                                                                ],
                                                              }),
                                                              e.jsxs('blockquote', {
                                                                className:
                                                                  'relative pl-6 border-l-4 border-amber-400 italic text-stone-700 dark:text-zinc-300 text-[13px] sm:text-[15px] font-semibold leading-relaxed',
                                                                children: [
                                                                  e.jsx('span', {
                                                                    className:
                                                                      'absolute -left-3 -top-2 text-4xl sm:text-5xl text-amber-300/50 font-serif leading-none',
                                                                    children: '“',
                                                                  }),
                                                                  x.graham_quote,
                                                                ],
                                                              }),
                                                              e.jsxs('div', {
                                                                className:
                                                                  'bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-[16px] p-4 flex items-center gap-3',
                                                                children: [
                                                                  e.jsx(It, {
                                                                    className:
                                                                      'w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0',
                                                                  }),
                                                                  e.jsxs('div', {
                                                                    children: [
                                                                      e.jsx('p', {
                                                                        className:
                                                                          'text-[10px] font-black uppercase tracking-widest text-amber-500 mb-0.5',
                                                                        children:
                                                                          'Key Principle Applied',
                                                                      }),
                                                                      e.jsx('p', {
                                                                        className:
                                                                          'text-sm font-bold text-amber-900 dark:text-amber-100',
                                                                        children:
                                                                          x.key_principle_applied,
                                                                      }),
                                                                    ],
                                                                  }),
                                                                ],
                                                              }),
                                                              e.jsx('div', {
                                                                className:
                                                                  'grid grid-cols-1 md:grid-cols-2 gap-4',
                                                                children: [
                                                                  {
                                                                    label: 'Margin of Safety',
                                                                    value: x.margin_of_safety,
                                                                    color:
                                                                      'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-100 dark:border-emerald-900',
                                                                  },
                                                                  {
                                                                    label: 'Intrinsic Value',
                                                                    value: x.intrinsic_value_note,
                                                                    color:
                                                                      'text-blue-600 bg-blue-50 dark:bg-blue-950/30 border-blue-100 dark:border-blue-900',
                                                                  },
                                                                  {
                                                                    label: 'For Defensive Investor',
                                                                    value: x.defensive_investor,
                                                                    color:
                                                                      'text-violet-600 bg-violet-50 dark:bg-violet-950/30 border-violet-100 dark:border-violet-900',
                                                                  },
                                                                  {
                                                                    label:
                                                                      'For Enterprising Investor',
                                                                    value: x.enterprising_investor,
                                                                    color:
                                                                      'text-rose-600 bg-rose-50 dark:bg-rose-950/30 border-rose-100 dark:border-rose-900',
                                                                  },
                                                                ].map((t, s) =>
                                                                  e.jsxs(
                                                                    'div',
                                                                    {
                                                                      className: `rounded-[16px] border p-4 sm:p-5 ${t.color.split(' ').slice(1).join(' ')}`,
                                                                      children: [
                                                                        e.jsx('p', {
                                                                          className: `text-[10px] font-black uppercase tracking-widest mb-2 ${t.color.split(' ')[0]}`,
                                                                          children: t.label,
                                                                        }),
                                                                        e.jsx('p', {
                                                                          className:
                                                                            'text-sm font-semibold text-stone-700 dark:text-zinc-300 leading-relaxed',
                                                                          children: t.value,
                                                                        }),
                                                                      ],
                                                                    },
                                                                    s
                                                                  )
                                                                ),
                                                              }),
                                                              e.jsxs('div', {
                                                                className:
                                                                  'bg-stone-100 dark:bg-white/5/50 border border-stone-200 dark:border-zinc-700 rounded-[16px] p-5',
                                                                children: [
                                                                  e.jsx('p', {
                                                                    className:
                                                                      'text-[10px] font-black uppercase tracking-widest text-stone-500 dark:text-zinc-500 mb-2',
                                                                    children:
                                                                      'Graham Number & Valuation',
                                                                  }),
                                                                  e.jsx('p', {
                                                                    className:
                                                                      'text-sm font-semibold text-stone-700 dark:text-zinc-300 leading-relaxed',
                                                                    children: x.graham_number_note,
                                                                  }),
                                                                ],
                                                              }),
                                                              e.jsxs('div', {
                                                                className:
                                                                  'bg-gradient-to-r from-amber-900/10 to-stone-800/5 dark:from-amber-900/20 dark:to-zinc-900/20 border border-amber-800/20 dark:border-amber-900 rounded-[20px] p-6',
                                                                children: [
                                                                  e.jsx('p', {
                                                                    className:
                                                                      'text-[10px] font-black uppercase tracking-widest text-amber-700 dark:text-amber-400 mb-3',
                                                                    children:
                                                                      "Graham's Final Advice",
                                                                  }),
                                                                  e.jsx('p', {
                                                                    className:
                                                                      'text-[15px] font-semibold text-stone-800 dark:text-white leading-relaxed',
                                                                    children: x.final_advice,
                                                                  }),
                                                                ],
                                                              }),
                                                              e.jsxs('div', {
                                                                className:
                                                                  'flex items-center gap-2 text-[11px] text-stone-400 dark:text-zinc-600 font-bold pt-2 border-t border-stone-200 dark:border-white/8',
                                                                children: [
                                                                  e.jsx(at, {
                                                                    className: 'w-4 h-4',
                                                                  }),
                                                                  'Source: ',
                                                                  x.source,
                                                                  ' ·',
                                                                  ' ',
                                                                  x.rag_used
                                                                    ? 'ðŸ“š Knowledge Base Retrieved'
                                                                    : 'ðŸ¤– AI Generated',
                                                                ],
                                                              }),
                                                            ],
                                                          })
                                                        : null,
                                                  }),
                                              }),
                                            ],
                                          }),
                                          e.jsxs(u.div, {
                                            initial: { opacity: 0, y: 10 },
                                            animate: { opacity: 1, y: 0 },
                                            transition: { delay: 0.2 },
                                            children: [
                                              e.jsxs('button', {
                                                id: 'kiyosaki-analysis-btn',
                                                onClick: () => (ee ? te(!1) : pt()),
                                                className: `group relative w-full flex items-center justify-between px-4 py-3 sm:px-8 sm:py-5 rounded-[14px] sm:rounded-[20px] border-2 transition-all duration-300 overflow-hidden
                                       ${ee ? 'bg-blue-950 border-blue-800' : 'bg-gradient-to-r from-blue-950 to-indigo-950 border-blue-800/60 hover:border-blue-600 hover:shadow-xl hover:shadow-blue-900/30'}`,
                                                children: [
                                                  e.jsxs('div', {
                                                    className:
                                                      'flex items-center gap-3 sm:gap-4 min-w-0',
                                                    children: [
                                                      e.jsxs('div', {
                                                        className:
                                                          'w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-blue-700/40 border border-blue-600/30 flex items-center justify-center shadow-inner shrink-0 relative',
                                                        children: [
                                                          e.jsx(At, {
                                                            className:
                                                              'w-4 h-4 sm:w-6 sm:h-6 text-blue-300',
                                                          }),
                                                          U.includes('kiyosaki-analysis')
                                                            ? e.jsx(me, {
                                                                className:
                                                                  'w-3 h-3 text-emerald-400 absolute -bottom-1 -right-1',
                                                              })
                                                            : e.jsx(xe, {
                                                                className:
                                                                  'w-3 h-3 text-blue-400/80 absolute -bottom-1 -right-1',
                                                              }),
                                                        ],
                                                      }),
                                                      e.jsxs('div', {
                                                        className: 'text-left min-w-0',
                                                        children: [
                                                          e.jsx('p', {
                                                            className:
                                                              'text-[9px] sm:text-[11px] font-black uppercase tracking-[0.15em] sm:tracking-[0.25em] text-blue-400/70 mb-0.5 truncate',
                                                            children: 'Finance IQ & Cashflow',
                                                          }),
                                                          e.jsxs('p', {
                                                            className:
                                                              'text-sm sm:text-lg font-black text-blue-100 truncate',
                                                            children: [
                                                              'Robert Kiyosaki ',
                                                              e.jsx('span', {
                                                                className: 'text-blue-400',
                                                                children: 'Perspective',
                                                              }),
                                                            ],
                                                          }),
                                                          e.jsx('p', {
                                                            className:
                                                              'text-[9px] sm:text-[11px] text-blue-300/60 font-semibold mt-0.5 truncate',
                                                            children:
                                                              'Based on "Rich Dad Poor Dad"',
                                                          }),
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsx('div', {
                                                    className:
                                                      'flex items-center gap-2 sm:gap-3 shrink-0',
                                                    children: ne
                                                      ? e.jsx(H, {
                                                          className:
                                                            'w-4 h-4 sm:w-5 sm:h-5 animate-spin text-blue-400',
                                                        })
                                                      : e.jsx(st, {
                                                          className: `w-4 h-4 sm:w-5 sm:h-5 text-blue-400 transition-transform duration-300 group-hover:translate-x-1 ${ee ? 'rotate-90' : ''}`,
                                                        }),
                                                  }),
                                                ],
                                              }),
                                              e.jsx(F, {
                                                children:
                                                  ee &&
                                                  e.jsx(u.div, {
                                                    initial: { opacity: 0, height: 0 },
                                                    animate: { opacity: 1, height: 'auto' },
                                                    exit: { opacity: 0, height: 0 },
                                                    transition: { duration: 0.4 },
                                                    className: 'overflow-hidden',
                                                    children: ne
                                                      ? e.jsxs('div', {
                                                          className:
                                                            'mt-4 flex flex-col items-center justify-center gap-4 py-16 bg-blue-950/30 rounded-[20px] border border-blue-900/40',
                                                          children: [
                                                            e.jsx(H, {
                                                              className:
                                                                'w-10 h-10 animate-spin text-blue-500',
                                                            }),
                                                            e.jsx('p', {
                                                              className:
                                                                'text-sm font-black text-blue-400 uppercase tracking-widest animate-pulse',
                                                              children:
                                                                'Building Financial IQ with Rich Dad...',
                                                            }),
                                                          ],
                                                        })
                                                      : h
                                                        ? e.jsxs('div', {
                                                            className:
                                                              'mt-4 bg-gradient-to-br from-blue-950/20 to-indigo-900/10 border border-blue-900/30 rounded-[16px] sm:rounded-[24px] p-4 sm:p-8 space-y-4 sm:space-y-6',
                                                            children: [
                                                              e.jsxs('div', {
                                                                className:
                                                                  'flex flex-col sm:flex-row sm:items-center justify-between pb-3 sm:pb-5 border-b border-blue-900/30 gap-3',
                                                                children: [
                                                                  e.jsxs('div', {
                                                                    className:
                                                                      'flex items-center gap-2 sm:gap-3',
                                                                    children: [
                                                                      e.jsx('div', {
                                                                        className:
                                                                          'w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-blue-700/30 flex items-center justify-center shrink-0',
                                                                        children: e.jsx(ce, {
                                                                          className:
                                                                            'w-4 h-4 sm:w-5 sm:h-5 text-blue-400',
                                                                        }),
                                                                      }),
                                                                      e.jsxs('div', {
                                                                        children: [
                                                                          e.jsx('h3', {
                                                                            className:
                                                                              'text-sm sm:text-lg font-black text-stone-800 dark:text-white',
                                                                            children:
                                                                              "Rich Dad's Verdict",
                                                                          }),
                                                                          e.jsx('p', {
                                                                            className:
                                                                              'text-[9px] sm:text-[11px] text-stone-500 dark:text-zinc-500 font-bold uppercase tracking-wider',
                                                                            children: h.source,
                                                                          }),
                                                                        ],
                                                                      }),
                                                                    ],
                                                                  }),
                                                                  e.jsx('div', {
                                                                    className: `px-3 py-1.5 sm:px-5 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-black uppercase tracking-widest w-fit
                                                      ${h.kiyosaki_verdict === 'BUY' ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800' : h.kiyosaki_verdict === 'AVOID' ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800' : 'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800'}
                                                   `,
                                                                    children:
                                                                      h.kiyosaki_verdict === 'AVOID'
                                                                        ? 'â›” AVOID'
                                                                        : h.kiyosaki_verdict ===
                                                                            'BUY'
                                                                          ? 'âœ… BUY'
                                                                          : 'â¸ HOLD',
                                                                  }),
                                                                ],
                                                              }),
                                                              e.jsxs('blockquote', {
                                                                className:
                                                                  'relative pl-6 border-l-4 border-blue-400 italic text-stone-700 dark:text-zinc-300 text-[13px] sm:text-[15px] font-semibold leading-relaxed',
                                                                children: [
                                                                  e.jsx('span', {
                                                                    className:
                                                                      'absolute -left-3 -top-2 text-4xl sm:text-5xl text-blue-300/50 font-serif leading-none',
                                                                    children: '“',
                                                                  }),
                                                                  h.kiyosaki_quote,
                                                                ],
                                                              }),
                                                              e.jsxs('div', {
                                                                className:
                                                                  'bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-[16px] p-4 flex items-center gap-3',
                                                                children: [
                                                                  e.jsx(tt, {
                                                                    className:
                                                                      'w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0',
                                                                  }),
                                                                  e.jsxs('div', {
                                                                    children: [
                                                                      e.jsx('p', {
                                                                        className:
                                                                          'text-[10px] font-black uppercase tracking-widest text-blue-500 mb-0.5',
                                                                        children:
                                                                          'Financial Literacy Tip',
                                                                      }),
                                                                      e.jsx('p', {
                                                                        className:
                                                                          'text-sm font-bold text-blue-900 dark:text-blue-100',
                                                                        children:
                                                                          h.financial_literacy_tip,
                                                                      }),
                                                                    ],
                                                                  }),
                                                                ],
                                                              }),
                                                              e.jsx('div', {
                                                                className:
                                                                  'grid grid-cols-1 md:grid-cols-2 gap-4',
                                                                children: [
                                                                  {
                                                                    label: 'Cashflow Perspective',
                                                                    value: h.cashflow_perspective,
                                                                    color:
                                                                      'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-100 dark:border-emerald-900',
                                                                  },
                                                                  {
                                                                    label: 'Asset vs Liability',
                                                                    value: h.asset_vs_liability,
                                                                    color:
                                                                      'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/30 border-indigo-100 dark:border-indigo-900',
                                                                  },
                                                                  {
                                                                    label: 'Risk Assessment',
                                                                    value: h.risk_assessment,
                                                                    color:
                                                                      'text-rose-600 bg-rose-50 dark:bg-rose-950/30 border-rose-100 dark:border-rose-900',
                                                                  },
                                                                  {
                                                                    label: 'Rich Dad Advice',
                                                                    value: h.rich_dad_advice,
                                                                    color:
                                                                      'text-blue-600 bg-blue-50 dark:bg-blue-950/30 border-blue-100 dark:border-blue-900',
                                                                  },
                                                                ].map((t, s) =>
                                                                  e.jsxs(
                                                                    'div',
                                                                    {
                                                                      className: `rounded-[16px] border p-5 ${t.color.split(' ').slice(1).join(' ')}`,
                                                                      children: [
                                                                        e.jsx('p', {
                                                                          className: `text-[10px] font-black uppercase tracking-widest mb-2 ${t.color.split(' ')[0]}`,
                                                                          children: t.label,
                                                                        }),
                                                                        e.jsx('p', {
                                                                          className:
                                                                            'text-sm font-semibold text-stone-700 dark:text-zinc-300 leading-relaxed',
                                                                          children: t.value,
                                                                        }),
                                                                      ],
                                                                    },
                                                                    s
                                                                  )
                                                                ),
                                                              }),
                                                              e.jsxs('div', {
                                                                className:
                                                                  'bg-gradient-to-r from-blue-900/10 to-indigo-800/5 dark:from-blue-900/20 dark:to-zinc-900/20 border border-blue-800/20 dark:border-blue-900 rounded-[20px] p-6',
                                                                children: [
                                                                  e.jsx('p', {
                                                                    className:
                                                                      'text-[10px] font-black uppercase tracking-widest text-blue-700 dark:text-blue-400 mb-3',
                                                                    children:
                                                                      'Wealth Building Summary',
                                                                  }),
                                                                  e.jsx('p', {
                                                                    className:
                                                                      'text-[15px] font-semibold text-stone-800 dark:text-white leading-relaxed',
                                                                    children: h.final_summary,
                                                                  }),
                                                                ],
                                                              }),
                                                              e.jsxs('div', {
                                                                className:
                                                                  'flex items-center gap-2 text-[11px] text-stone-400 dark:text-zinc-600 font-bold pt-2 border-t border-blue-200 dark:border-white/8',
                                                                children: [
                                                                  e.jsx(z, {
                                                                    className: 'w-4 h-4',
                                                                  }),
                                                                  'Source: ',
                                                                  h.source,
                                                                  ' ·',
                                                                  ' ',
                                                                  h.rag_used
                                                                    ? 'ðŸ“š Knowledge Base Retrieved'
                                                                    : 'ðŸ¤– AI Generated',
                                                                ],
                                                              }),
                                                            ],
                                                          })
                                                        : null,
                                                  }),
                                              }),
                                            ],
                                          }),
                                          ((Me =
                                            (Ue = r['Research and recommendation']) == null
                                              ? void 0
                                              : Ue.research) == null
                                            ? void 0
                                            : Me.analyst_estimates) &&
                                            e.jsxs(u.div, {
                                              initial: { opacity: 0, y: 10 },
                                              animate: { opacity: 1, y: 0 },
                                              className:
                                                'bg-white dark:bg-[#1E2438] border-2 border-[#5154ff]/5 dark:border-white/8 rounded-[20px] sm:rounded-[32px] p-4 sm:p-8 shadow-sm',
                                              children: [
                                                e.jsxs('div', {
                                                  className:
                                                    'flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-100 dark:border-white/8 gap-2',
                                                  children: [
                                                    e.jsx('h3', {
                                                      className:
                                                        'text-sm sm:text-xl font-black text-[#111] dark:text-white flex items-center gap-2 sm:gap-3',
                                                      children: 'Analyst Estimates & Target Price',
                                                    }),
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex items-center gap-2 px-2 py-0.5 sm:px-3 sm:py-1 bg-black/5 dark:bg-white/5 rounded-lg text-[8px] sm:text-[10px] font-bold text-[#555] dark:text-zinc-500 uppercase tracking-wider w-fit',
                                                      children: [
                                                        e.jsx(z, {
                                                          className: 'w-2.5 h-2.5 sm:w-3 sm:h-3',
                                                        }),
                                                        ' Live Analysis',
                                                        ' ',
                                                        e.jsx('span', {
                                                          className:
                                                            'bg-[#5154ff] text-white px-1 py-0.5 sm:px-1.5 rounded-[4px] ml-1',
                                                          children: '+4',
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                                e.jsx('ul', {
                                                  className: 'space-y-3 sm:space-y-4',
                                                  children: [
                                                    {
                                                      label: 'Average Target Price',
                                                      value:
                                                        r['Research and recommendation'].research
                                                          .analyst_estimates.average_target_price,
                                                    },
                                                    {
                                                      label: 'High Estimate',
                                                      value:
                                                        r['Research and recommendation'].research
                                                          .analyst_estimates.high_estimate,
                                                    },
                                                    {
                                                      label: 'Low Estimate',
                                                      value:
                                                        r['Research and recommendation'].research
                                                          .analyst_estimates.low_estimate,
                                                    },
                                                    {
                                                      label: 'Analyst Sentiment',
                                                      value:
                                                        r['Research and recommendation'].research
                                                          .analyst_estimates.analyst_sentiment,
                                                    },
                                                    {
                                                      label: 'Context',
                                                      value:
                                                        r['Research and recommendation'].research
                                                          .analyst_estimates.context,
                                                    },
                                                  ].map((t, s) =>
                                                    e.jsxs(
                                                      'li',
                                                      {
                                                        className:
                                                          "text-[12px] sm:text-[16px] text-[#333] dark:text-zinc-300 leading-relaxed relative pl-5 sm:pl-6 before:content-[''] before:absolute before:left-0 before:top-[8px] sm:before:top-[10px] before:w-1.5 before:h-1.5 before:bg-[#111] dark:before:bg-white before:rounded-full",
                                                        children: [
                                                          e.jsxs('span', {
                                                            className:
                                                              'font-bold text-[#111] dark:text-white',
                                                            children: [t.label, ':'],
                                                          }),
                                                          ' ',
                                                          t.value,
                                                        ],
                                                      },
                                                      s
                                                    )
                                                  ),
                                                }),
                                              ],
                                            }),
                                          ((Ve =
                                            (Oe = r.Advisory) == null ? void 0 : Oe.advisory) ==
                                          null
                                            ? void 0
                                            : Ve.report) &&
                                            e.jsxs(u.div, {
                                              initial: { opacity: 0, y: 10 },
                                              animate: { opacity: 1, y: 0 },
                                              className:
                                                'bg-white dark:bg-[#1E2438] border-2 border-[#5154ff]/5 dark:border-white/8 rounded-[20px] sm:rounded-[32px] p-4 sm:p-8 shadow-sm',
                                              children: [
                                                e.jsxs('div', {
                                                  className:
                                                    'flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-8 pb-3 sm:pb-4 border-b border-gray-100 dark:border-white/8 gap-3',
                                                  children: [
                                                    e.jsxs('div', {
                                                      children: [
                                                        e.jsxs('h3', {
                                                          className:
                                                            'text-base sm:text-2xl font-black text-[#111] dark:text-white flex items-center gap-2 sm:gap-3',
                                                          children: [
                                                            'Detailed Stock Analysis',
                                                            ' ',
                                                            e.jsx(z, {
                                                              className:
                                                                'w-4 h-4 sm:w-6 sm:h-6 text-[#5154ff]',
                                                            }),
                                                          ],
                                                        }),
                                                        e.jsxs('p', {
                                                          className:
                                                            'text-[9px] sm:text-[12px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-[0.15em] sm:tracking-[0.2em] mt-1',
                                                          children: [
                                                            'AI-Powered Research & Recommendation for ',
                                                            a == null ? void 0 : a.name,
                                                          ],
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsxs('div', {
                                                      className: `px-3 py-1.5 sm:px-5 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-black uppercase tracking-widest w-fit
                                           ${r.Advisory.advisory.verdict === 'BUY' ? 'bg-emerald-50 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' : 'bg-rose-50 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400'}
                                       `,
                                                      children: [
                                                        'Signal: ',
                                                        r.Advisory.advisory.verdict,
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                                e.jsx('div', {
                                                  className:
                                                    'prose prose-slate dark:prose-invert max-w-none',
                                                  children: e.jsx(gt, {
                                                    components: {
                                                      p: ({ node: t, ...s }) =>
                                                        e.jsx('p', {
                                                          className:
                                                            'text-[13px] sm:text-[16px] text-[#333] dark:text-zinc-300 font-semibold mb-3 sm:mb-4 leading-relaxed',
                                                          ...s,
                                                        }),
                                                      li: ({ node: t, ...s }) =>
                                                        e.jsx('li', {
                                                          className:
                                                            "text-[13px] sm:text-[16px] font-bold text-[#111] dark:text-white mb-2 sm:mb-3 list-none pl-6 sm:pl-8 relative before:content-[''] before:absolute before:left-0 before:top-[10px] sm:before:top-[12px] before:w-2 before:h-2 sm:before:w-2.5 sm:before:h-2.5 before:bg-[#5154ff] before:rounded-full before:opacity-20",
                                                          ...s,
                                                        }),
                                                    },
                                                    children: r.Advisory.advisory.report,
                                                  }),
                                                }),
                                              ],
                                            }),
                                        ],
                                      }),
                                  ],
                                })
                              : e.jsxs('div', {
                                  className:
                                    'h-full flex flex-col items-center justify-center gap-4 text-[#999] dark:text-zinc-500',
                                  children: [
                                    e.jsx(z, { className: 'w-12 h-12 opacity-20 dark:opacity-40' }),
                                    e.jsx('p', {
                                      className: 'text-[14px] font-black uppercase tracking-wider',
                                      children: 'No Data Available',
                                    }),
                                  ],
                                }),
                      }),
                    ],
                  }),
                  e.jsx(F, {
                    children:
                      J &&
                      e.jsxs(u.div, {
                        initial: { opacity: 0, y: 50, scale: 0.95 },
                        animate: { opacity: 1, y: 0, scale: 1 },
                        exit: { opacity: 0, y: 20, scale: 0.95 },
                        transition: { type: 'spring', stiffness: 300, damping: 25 },
                        className:
                          'fixed inset-0 z-[2000] bg-[#fdfaf5] dark:bg-[#161B2E] flex flex-col',
                        children: [
                          e.jsxs('div', {
                            className:
                              'flex items-center justify-between px-3 py-2 sm:px-6 sm:py-4 bg-white dark:bg-[#161B2E] border-b border-gray-100 dark:border-white/8 shadow-sm shrink-0',
                            children: [
                              e.jsxs('h2', {
                                className:
                                  'text-sm sm:text-xl font-black text-[#111] dark:text-white flex items-center gap-2 sm:gap-3 min-w-0',
                                children: [
                                  e.jsx(z, {
                                    className:
                                      'w-4 h-4 sm:w-5 sm:h-5 text-[#5154ff] animate-pulse shrink-0',
                                  }),
                                  e.jsxs('span', {
                                    className: 'truncate',
                                    children: [
                                      a == null ? void 0 : a.symbol,
                                      ' - ',
                                      a == null ? void 0 : a.name,
                                    ],
                                  }),
                                  e.jsx('span', {
                                    className:
                                      'text-[9px] sm:text-[12px] text-[#5154ff] font-black uppercase tracking-widest bg-[#5154ff]/10 px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg border border-[#5154ff]/20 ml-1 sm:ml-4 shadow-inner whitespace-nowrap shrink-0 hidden xs:inline',
                                    children:
                                      J === 'realtime'
                                        ? 'Realtime Pro View'
                                        : 'Historical Pro View',
                                  }),
                                ],
                              }),
                              e.jsx('button', {
                                onClick: () => re(null),
                                className:
                                  'p-2 sm:p-2.5 bg-gray-100 dark:bg-white/5 rounded-full hover:bg-rose-500 hover:text-white text-gray-500 dark:text-zinc-400 transition-all shadow-sm active:scale-95 shrink-0',
                                children: e.jsx(We, { className: 'w-5 h-5 sm:w-6 sm:h-6' }),
                              }),
                            ],
                          }),
                          e.jsx('div', {
                            className: 'flex-1 bg-white dark:bg-[#161B2E] relative p-2 sm:p-6',
                            children: e.jsx('div', {
                              className:
                                'w-full h-full rounded-xl sm:rounded-2xl overflow-hidden shadow-inner border border-black/5 dark:border-white/5 relative',
                              children: e.jsx(he, {
                                symbol: a == null ? void 0 : a.symbol,
                                interval: J === 'realtime' ? se : 'D',
                                containerId: `tv_chart_fullscreen_${J}`,
                                isDarkMode: k,
                              }),
                            }),
                          }),
                        ],
                      }),
                  }),
                ],
              }),
          }),
          document.body
        )
      : null;
  };
export { qt as default };
