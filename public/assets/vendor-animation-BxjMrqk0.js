import {
  r as D,
  a as Je,
  n as Ye,
  i as Ma,
  m as Ti,
  s as bi,
  c as wc,
  b as gd,
  g as _d,
  d as yd,
  e as Sc,
  p as jr,
  f as vd,
  h as xd,
  k as Td,
  l as Al,
  o as bd,
  q as Aa,
  G as wd,
  t as Pc,
  u as Sd,
  v as Pd,
  w as Cd,
} from './vendor-core-CQEPDqS3.js';
const Ur = D.createContext({});
function ns(n) {
  const t = D.useRef(null);
  return (t.current === null && (t.current = n()), t.current);
}
const ro = D.createContext(null),
  Zn = D.createContext({ transformPagePoint: n => n, isStatic: !1, reducedMotion: 'never' });
class Md extends D.Component {
  getSnapshotBeforeUpdate(t) {
    const e = this.props.childRef.current;
    if (e && t.isPresent && !this.props.isPresent) {
      const i = this.props.sizeRef.current;
      ((i.height = e.offsetHeight || 0),
        (i.width = e.offsetWidth || 0),
        (i.top = e.offsetTop),
        (i.left = e.offsetLeft));
    }
    return null;
  }
  componentDidUpdate() {}
  render() {
    return this.props.children;
  }
}
function Ad({ children: n, isPresent: t }) {
  const e = D.useId(),
    i = D.useRef(null),
    r = D.useRef({ width: 0, height: 0, top: 0, left: 0 }),
    { nonce: s } = D.useContext(Zn);
  return (
    D.useInsertionEffect(() => {
      const { width: o, height: a, top: l, left: u } = r.current;
      if (t || !i.current || !o || !a) return;
      i.current.dataset.motionPopId = e;
      const c = document.createElement('style');
      return (
        s && (c.nonce = s),
        document.head.appendChild(c),
        c.sheet &&
          c.sheet.insertRule(`
          [data-motion-pop-id="${e}"] {
            position: absolute !important;
            width: ${o}px !important;
            height: ${a}px !important;
            top: ${l}px !important;
            left: ${u}px !important;
          }
        `),
        () => {
          document.head.removeChild(c);
        }
      );
    }, [t]),
    Je.jsx(Md, { isPresent: t, childRef: i, sizeRef: r, children: D.cloneElement(n, { ref: i }) })
  );
}
const Dd = ({
  children: n,
  initial: t,
  isPresent: e,
  onExitComplete: i,
  custom: r,
  presenceAffectsLayout: s,
  mode: o,
}) => {
  const a = ns(Rd),
    l = D.useId(),
    u = D.useCallback(
      f => {
        a.set(f, !0);
        for (const h of a.values()) if (!h) return;
        i && i();
      },
      [a, i]
    ),
    c = D.useMemo(
      () => ({
        id: l,
        initial: t,
        isPresent: e,
        custom: r,
        onExitComplete: u,
        register: f => (a.set(f, !1), () => a.delete(f)),
      }),
      s ? [Math.random(), u] : [e, u]
    );
  return (
    D.useMemo(() => {
      a.forEach((f, h) => a.set(h, !1));
    }, [e]),
    D.useEffect(() => {
      !e && !a.size && i && i();
    }, [e]),
    o === 'popLayout' && (n = Je.jsx(Ad, { isPresent: e, children: n })),
    Je.jsx(ro.Provider, { value: c, children: n })
  );
};
function Rd() {
  return new Map();
}
function Cc(n = !0) {
  const t = D.useContext(ro);
  if (t === null) return [!0, null];
  const { isPresent: e, onExitComplete: i, register: r } = t,
    s = D.useId();
  D.useEffect(() => {
    n && r(s);
  }, [n]);
  const o = D.useCallback(() => n && i && i(s), [s, i, n]);
  return !e && i ? [!1, o] : [!0];
}
const hs = n => n.key || '';
function Dl(n) {
  const t = [];
  return (
    D.Children.forEach(n, e => {
      D.isValidElement(e) && t.push(e);
    }),
    t
  );
}
const Da = typeof window < 'u',
  so = Da ? D.useLayoutEffect : D.useEffect,
  Vy = ({
    children: n,
    custom: t,
    initial: e = !0,
    onExitComplete: i,
    presenceAffectsLayout: r = !0,
    mode: s = 'sync',
    propagate: o = !1,
  }) => {
    const [a, l] = Cc(o),
      u = D.useMemo(() => Dl(n), [n]),
      c = o && !a ? [] : u.map(hs),
      f = D.useRef(!0),
      h = D.useRef(u),
      d = ns(() => new Map()),
      [m, p] = D.useState(u),
      [g, _] = D.useState(u);
    so(() => {
      ((f.current = !1), (h.current = u));
      for (let T = 0; T < g.length; T++) {
        const v = hs(g[T]);
        c.includes(v) ? d.delete(v) : d.get(v) !== !0 && d.set(v, !1);
      }
    }, [g, c.length, c.join('-')]);
    const y = [];
    if (u !== m) {
      let T = [...u];
      for (let v = 0; v < g.length; v++) {
        const C = g[v],
          w = hs(C);
        c.includes(w) || (T.splice(v, 0, C), y.push(C));
      }
      (s === 'wait' && y.length && (T = y), _(Dl(T)), p(u));
      return;
    }
    const { forceRender: b } = D.useContext(Ur);
    return Je.jsx(Je.Fragment, {
      children: g.map(T => {
        const v = hs(T),
          C = o && !a ? !1 : u === g || c.includes(v),
          w = () => {
            if (d.has(v)) d.set(v, !0);
            else return;
            let P = !0;
            (d.forEach(A => {
              A || (P = !1);
            }),
              P && (b == null || b(), _(h.current), o && (l == null || l()), i && i()));
          };
        return Je.jsx(
          Dd,
          {
            isPresent: C,
            initial: !f.current || e ? void 0 : !1,
            custom: C ? void 0 : t,
            presenceAffectsLayout: r,
            mode: s,
            onExitComplete: C ? void 0 : w,
            children: T,
          },
          v
        );
      }),
    });
  },
  kd = D.createContext(null);
function Ed() {
  const n = D.useRef(!1);
  return (
    so(
      () => (
        (n.current = !0),
        () => {
          n.current = !1;
        }
      ),
      []
    ),
    n
  );
}
const Vd = { useManualTiming: !1 };
function Od(n) {
  let t = new Set(),
    e = new Set(),
    i = !1,
    r = !1;
  const s = new WeakSet();
  let o = { delta: 0, timestamp: 0, isProcessing: !1 };
  function a(u) {
    (s.has(u) && (l.schedule(u), n()), u(o));
  }
  const l = {
    schedule: (u, c = !1, f = !1) => {
      const d = f && i ? t : e;
      return (c && s.add(u), d.has(u) || d.add(u), u);
    },
    cancel: u => {
      (e.delete(u), s.delete(u));
    },
    process: u => {
      if (((o = u), i)) {
        r = !0;
        return;
      }
      ((i = !0),
        ([t, e] = [e, t]),
        t.forEach(a),
        t.clear(),
        (i = !1),
        r && ((r = !1), l.process(u)));
    },
  };
  return l;
}
const ds = ['read', 'resolveKeyframes', 'update', 'preRender', 'render', 'postRender'],
  Fd = 40;
function Mc(n, t) {
  let e = !1,
    i = !0;
  const r = { delta: 0, timestamp: 0, isProcessing: !1 },
    s = () => (e = !0),
    o = ds.reduce((_, y) => ((_[y] = Od(s)), _), {}),
    { read: a, resolveKeyframes: l, update: u, preRender: c, render: f, postRender: h } = o,
    d = () => {
      const _ = performance.now();
      ((e = !1),
        (r.delta = i ? 1e3 / 60 : Math.max(Math.min(_ - r.timestamp, Fd), 1)),
        (r.timestamp = _),
        (r.isProcessing = !0),
        a.process(r),
        l.process(r),
        u.process(r),
        c.process(r),
        f.process(r),
        h.process(r),
        (r.isProcessing = !1),
        e && t && ((i = !1), n(d)));
    },
    m = () => {
      ((e = !0), (i = !0), r.isProcessing || n(d));
    };
  return {
    schedule: ds.reduce((_, y) => {
      const b = o[y];
      return ((_[y] = (T, v = !1, C = !1) => (e || m(), b.schedule(T, v, C))), _);
    }, {}),
    cancel: _ => {
      for (let y = 0; y < ds.length; y++) o[ds[y]].cancel(_);
    },
    state: r,
    steps: o,
  };
}
const {
  schedule: at,
  cancel: Si,
  state: Wt,
  steps: _o,
} = Mc(typeof requestAnimationFrame < 'u' ? requestAnimationFrame : Ye, !0);
function Ld() {
  const n = Ed(),
    [t, e] = D.useState(0),
    i = D.useCallback(() => {
      n.current && e(t + 1);
    }, [t]);
  return [D.useCallback(() => at.postRender(i), [i]), t];
}
const Id = n => !n.isLayoutDirty && n.willUpdate(!1);
function Rl() {
  const n = new Set(),
    t = new WeakMap(),
    e = () => n.forEach(Id);
  return {
    add: i => {
      (n.add(i), t.set(i, i.addEventListener('willUpdate', e)));
    },
    remove: i => {
      n.delete(i);
      const r = t.get(i);
      (r && (r(), t.delete(i)), e());
    },
    dirty: e,
  };
}
const Ac = n => n === !0,
  Bd = n => Ac(n === !0) || n === 'id',
  Oy = ({ children: n, id: t, inherit: e = !0 }) => {
    const i = D.useContext(Ur),
      r = D.useContext(kd),
      [s, o] = Ld(),
      a = D.useRef(null),
      l = i.id || r;
    a.current === null &&
      (Bd(e) && l && (t = t ? l + '-' + t : l),
      (a.current = { id: t, group: (Ac(e) && i.group) || Rl() }));
    const u = D.useMemo(() => ({ ...a.current, forceRender: s }), [o]);
    return Je.jsx(Ur.Provider, { value: u, children: n });
  },
  Dc = D.createContext({ strict: !1 }),
  kl = {
    animation: [
      'animate',
      'variants',
      'whileHover',
      'whileTap',
      'exit',
      'whileInView',
      'whileFocus',
      'whileDrag',
    ],
    exit: ['exit'],
    drag: ['drag', 'dragControls'],
    focus: ['whileFocus'],
    hover: ['whileHover', 'onHoverStart', 'onHoverEnd'],
    tap: ['whileTap', 'onTap', 'onTapStart', 'onTapCancel'],
    pan: ['onPan', 'onPanStart', 'onPanSessionStart', 'onPanEnd'],
    inView: ['whileInView', 'onViewportEnter', 'onViewportLeave'],
    layout: ['layout', 'layoutId'],
  },
  Qn = {};
for (const n in kl) Qn[n] = { isEnabled: t => kl[n].some(e => !!t[e]) };
function Nd(n) {
  for (const t in n) Qn[t] = { ...Qn[t], ...n[t] };
}
const zd = new Set([
  'animate',
  'exit',
  'variants',
  'initial',
  'style',
  'values',
  'variants',
  'transition',
  'transformTemplate',
  'custom',
  'inherit',
  'onBeforeLayoutMeasure',
  'onAnimationStart',
  'onAnimationComplete',
  'onUpdate',
  'onDragStart',
  'onDrag',
  'onDragEnd',
  'onMeasureDragConstraints',
  'onDirectionLock',
  'onDragTransitionEnd',
  '_dragX',
  '_dragY',
  'onHoverStart',
  'onHoverEnd',
  'onViewportEnter',
  'onViewportLeave',
  'globalTapTarget',
  'ignoreStrict',
  'viewport',
]);
function js(n) {
  return (
    n.startsWith('while') ||
    (n.startsWith('drag') && n !== 'draggable') ||
    n.startsWith('layout') ||
    n.startsWith('onTap') ||
    n.startsWith('onPan') ||
    n.startsWith('onLayout') ||
    zd.has(n)
  );
}
let Rc = n => !js(n);
function kc(n) {
  n && (Rc = t => (t.startsWith('on') ? !js(t) : n(t)));
}
try {
  kc(require('@emotion/is-prop-valid').default);
} catch {}
function jd(n, t, e) {
  const i = {};
  for (const r in n)
    (r === 'values' && typeof n.values == 'object') ||
      ((Rc(r) ||
        (e === !0 && js(r)) ||
        (!t && !js(r)) ||
        (n.draggable && r.startsWith('onDrag'))) &&
        (i[r] = n[r]));
  return i;
}
function Fy({ children: n, isValidProp: t, ...e }) {
  (t && kc(t), (e = { ...D.useContext(Zn), ...e }), (e.isStatic = ns(() => e.isStatic)));
  const i = D.useMemo(
    () => e,
    [JSON.stringify(e.transition), e.transformPagePoint, e.reducedMotion]
  );
  return Je.jsx(Zn.Provider, { value: i, children: n });
}
function Ud(n) {
  if (typeof Proxy > 'u') return n;
  const t = new Map(),
    e = (...i) => n(...i);
  return new Proxy(e, {
    get: (i, r) => (r === 'create' ? n : (t.has(r) || t.set(r, n(r)), t.get(r))),
  });
}
const oo = D.createContext({});
function Wr(n) {
  return typeof n == 'string' || Array.isArray(n);
}
function ao(n) {
  return n !== null && typeof n == 'object' && typeof n.start == 'function';
}
const Ra = ['animate', 'whileInView', 'whileFocus', 'whileHover', 'whileTap', 'whileDrag', 'exit'],
  ka = ['initial', ...Ra];
function lo(n) {
  return ao(n.animate) || ka.some(t => Wr(n[t]));
}
function Ec(n) {
  return !!(lo(n) || n.variants);
}
function Wd(n, t) {
  if (lo(n)) {
    const { initial: e, animate: i } = n;
    return { initial: e === !1 || Wr(e) ? e : void 0, animate: Wr(i) ? i : void 0 };
  }
  return n.inherit !== !1 ? t : {};
}
function Yd(n) {
  const { initial: t, animate: e } = Wd(n, D.useContext(oo));
  return D.useMemo(() => ({ initial: t, animate: e }), [El(t), El(e)]);
}
function El(n) {
  return Array.isArray(n) ? n.join(' ') : n;
}
const $d = Symbol.for('motionComponentSymbol');
function Ln(n) {
  return n && typeof n == 'object' && Object.prototype.hasOwnProperty.call(n, 'current');
}
function Xd(n, t, e) {
  return D.useCallback(
    i => {
      (i && n.onMount && n.onMount(i),
        t && (i ? t.mount(i) : t.unmount()),
        e && (typeof e == 'function' ? e(i) : Ln(e) && (e.current = i)));
    },
    [t]
  );
}
const Ea = n => n.replace(/([a-z])([A-Z])/gu, '$1-$2').toLowerCase(),
  Gd = 'framerAppearId',
  Vc = 'data-' + Ea(Gd),
  { schedule: Va } = Mc(queueMicrotask, !1),
  Oc = D.createContext({});
function Hd(n, t, e, i, r) {
  var s, o;
  const { visualElement: a } = D.useContext(oo),
    l = D.useContext(Dc),
    u = D.useContext(ro),
    c = D.useContext(Zn).reducedMotion,
    f = D.useRef(null);
  ((i = i || l.renderer),
    !f.current &&
      i &&
      (f.current = i(n, {
        visualState: t,
        parent: a,
        props: e,
        presenceContext: u,
        blockInitialAnimation: u ? u.initial === !1 : !1,
        reducedMotionConfig: c,
      })));
  const h = f.current,
    d = D.useContext(Oc);
  h && !h.projection && r && (h.type === 'html' || h.type === 'svg') && Kd(f.current, e, r, d);
  const m = D.useRef(!1);
  D.useInsertionEffect(() => {
    h && m.current && h.update(e, u);
  });
  const p = e[Vc],
    g = D.useRef(
      !!p &&
        !(!((s = window.MotionHandoffIsComplete) === null || s === void 0) && s.call(window, p)) &&
        ((o = window.MotionHasOptimisedAnimation) === null || o === void 0
          ? void 0
          : o.call(window, p))
    );
  return (
    so(() => {
      h &&
        ((m.current = !0),
        (window.MotionIsMounted = !0),
        h.updateFeatures(),
        Va.render(h.render),
        g.current && h.animationState && h.animationState.animateChanges());
    }),
    D.useEffect(() => {
      h &&
        (!g.current && h.animationState && h.animationState.animateChanges(),
        g.current &&
          (queueMicrotask(() => {
            var _;
            (_ = window.MotionHandoffMarkAsComplete) === null || _ === void 0 || _.call(window, p);
          }),
          (g.current = !1)));
    }),
    h
  );
}
function Kd(n, t, e, i) {
  const { layoutId: r, layout: s, drag: o, dragConstraints: a, layoutScroll: l, layoutRoot: u } = t;
  ((n.projection = new e(n.latestValues, t['data-framer-portal-id'] ? void 0 : Fc(n.parent))),
    n.projection.setOptions({
      layoutId: r,
      layout: s,
      alwaysMeasureLayout: !!o || (a && Ln(a)),
      visualElement: n,
      animationType: typeof s == 'string' ? s : 'both',
      initialPromotionConfig: i,
      layoutScroll: l,
      layoutRoot: u,
    }));
}
function Fc(n) {
  if (n) return n.options.allowProjection !== !1 ? n.projection : Fc(n.parent);
}
function qd({
  preloadedFeatures: n,
  createVisualElement: t,
  useRender: e,
  useVisualState: i,
  Component: r,
}) {
  var s, o;
  n && Nd(n);
  function a(u, c) {
    let f;
    const h = { ...D.useContext(Zn), ...u, layoutId: Zd(u) },
      { isStatic: d } = h,
      m = Yd(u),
      p = i(u, d);
    if (!d && Da) {
      Qd();
      const g = Jd(h);
      ((f = g.MeasureLayout), (m.visualElement = Hd(r, p, h, t, g.ProjectionNode)));
    }
    return Je.jsxs(oo.Provider, {
      value: m,
      children: [
        f && m.visualElement ? Je.jsx(f, { visualElement: m.visualElement, ...h }) : null,
        e(r, u, Xd(p, m.visualElement, c), p, d, m.visualElement),
      ],
    });
  }
  a.displayName = `motion.${typeof r == 'string' ? r : `create(${(o = (s = r.displayName) !== null && s !== void 0 ? s : r.name) !== null && o !== void 0 ? o : ''})`}`;
  const l = D.forwardRef(a);
  return ((l[$d] = r), l);
}
function Zd({ layoutId: n }) {
  const t = D.useContext(Ur).id;
  return t && n !== void 0 ? t + '-' + n : n;
}
function Qd(n, t) {
  D.useContext(Dc).strict;
}
function Jd(n) {
  const { drag: t, layout: e } = Qn;
  if (!t && !e) return {};
  const i = { ...t, ...e };
  return {
    MeasureLayout:
      (t != null && t.isEnabled(n)) || (e != null && e.isEnabled(n)) ? i.MeasureLayout : void 0,
    ProjectionNode: i.ProjectionNode,
  };
}
const tp = [
  'animate',
  'circle',
  'defs',
  'desc',
  'ellipse',
  'g',
  'image',
  'line',
  'filter',
  'marker',
  'mask',
  'metadata',
  'path',
  'pattern',
  'polygon',
  'polyline',
  'rect',
  'stop',
  'switch',
  'symbol',
  'svg',
  'text',
  'tspan',
  'use',
  'view',
];
function Oa(n) {
  return typeof n != 'string' || n.includes('-') ? !1 : !!(tp.indexOf(n) > -1 || /[A-Z]/u.test(n));
}
function Vl(n) {
  const t = [{}, {}];
  return (
    n == null ||
      n.values.forEach((e, i) => {
        ((t[0][i] = e.get()), (t[1][i] = e.getVelocity()));
      }),
    t
  );
}
function Fa(n, t, e, i) {
  if (typeof t == 'function') {
    const [r, s] = Vl(i);
    t = t(e !== void 0 ? e : n.custom, r, s);
  }
  if ((typeof t == 'string' && (t = n.variants && n.variants[t]), typeof t == 'function')) {
    const [r, s] = Vl(i);
    t = t(e !== void 0 ? e : n.custom, r, s);
  }
  return t;
}
const Wo = n => Array.isArray(n),
  ep = n => !!(n && typeof n == 'object' && n.mix && n.toValue),
  ip = n => (Wo(n) ? n[n.length - 1] || 0 : n),
  Bt = n => !!(n && n.getVelocity);
function Ds(n) {
  const t = Bt(n) ? n.get() : n;
  return ep(t) ? t.toValue() : t;
}
function np({ scrapeMotionValuesFromProps: n, createRenderState: t, onUpdate: e }, i, r, s) {
  const o = { latestValues: rp(i, r, s, n), renderState: t() };
  return (e && ((o.onMount = a => e({ props: i, current: a, ...o })), (o.onUpdate = a => e(a))), o);
}
const Lc = n => (t, e) => {
  const i = D.useContext(oo),
    r = D.useContext(ro),
    s = () => np(n, t, i, r);
  return e ? s() : ns(s);
};
function rp(n, t, e, i) {
  const r = {},
    s = i(n, {});
  for (const h in s) r[h] = Ds(s[h]);
  let { initial: o, animate: a } = n;
  const l = lo(n),
    u = Ec(n);
  t &&
    u &&
    !l &&
    n.inherit !== !1 &&
    (o === void 0 && (o = t.initial), a === void 0 && (a = t.animate));
  let c = e ? e.initial === !1 : !1;
  c = c || o === !1;
  const f = c ? a : o;
  if (f && typeof f != 'boolean' && !ao(f)) {
    const h = Array.isArray(f) ? f : [f];
    for (let d = 0; d < h.length; d++) {
      const m = Fa(n, h[d]);
      if (m) {
        const { transitionEnd: p, transition: g, ..._ } = m;
        for (const y in _) {
          let b = _[y];
          if (Array.isArray(b)) {
            const T = c ? b.length - 1 : 0;
            b = b[T];
          }
          b !== null && (r[y] = b);
        }
        for (const y in p) r[y] = p[y];
      }
    }
  }
  return r;
}
const ar = [
    'transformPerspective',
    'x',
    'y',
    'z',
    'translateX',
    'translateY',
    'translateZ',
    'scale',
    'scaleX',
    'scaleY',
    'rotate',
    'rotateX',
    'rotateY',
    'rotateZ',
    'skew',
    'skewX',
    'skewY',
  ],
  Pn = new Set(ar),
  Ic = n => t => typeof t == 'string' && t.startsWith(n),
  Bc = Ic('--'),
  sp = Ic('var(--'),
  La = n => (sp(n) ? op.test(n.split('/*')[0].trim()) : !1),
  op = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
  Nc = (n, t) => (t && typeof n == 'number' ? t.transform(n) : n),
  Pi = (n, t, e) => (e > t ? t : e < n ? n : e),
  lr = { test: n => typeof n == 'number', parse: parseFloat, transform: n => n },
  Yr = { ...lr, transform: n => Pi(0, 1, n) },
  ps = { ...lr, default: 1 },
  rs = n => ({
    test: t => typeof t == 'string' && t.endsWith(n) && t.split(' ').length === 1,
    parse: parseFloat,
    transform: t => `${t}${n}`,
  }),
  Oi = rs('deg'),
  li = rs('%'),
  F = rs('px'),
  ap = rs('vh'),
  lp = rs('vw'),
  Ol = { ...li, parse: n => li.parse(n) / 100, transform: n => li.transform(n * 100) },
  up = {
    borderWidth: F,
    borderTopWidth: F,
    borderRightWidth: F,
    borderBottomWidth: F,
    borderLeftWidth: F,
    borderRadius: F,
    radius: F,
    borderTopLeftRadius: F,
    borderTopRightRadius: F,
    borderBottomRightRadius: F,
    borderBottomLeftRadius: F,
    width: F,
    maxWidth: F,
    height: F,
    maxHeight: F,
    top: F,
    right: F,
    bottom: F,
    left: F,
    padding: F,
    paddingTop: F,
    paddingRight: F,
    paddingBottom: F,
    paddingLeft: F,
    margin: F,
    marginTop: F,
    marginRight: F,
    marginBottom: F,
    marginLeft: F,
    backgroundPositionX: F,
    backgroundPositionY: F,
  },
  cp = {
    rotate: Oi,
    rotateX: Oi,
    rotateY: Oi,
    rotateZ: Oi,
    scale: ps,
    scaleX: ps,
    scaleY: ps,
    scaleZ: ps,
    skew: Oi,
    skewX: Oi,
    skewY: Oi,
    distance: F,
    translateX: F,
    translateY: F,
    translateZ: F,
    x: F,
    y: F,
    z: F,
    perspective: F,
    transformPerspective: F,
    opacity: Yr,
    originX: Ol,
    originY: Ol,
    originZ: F,
  },
  Fl = { ...lr, transform: Math.round },
  Ia = { ...up, ...cp, zIndex: Fl, size: F, fillOpacity: Yr, strokeOpacity: Yr, numOctaves: Fl },
  fp = { x: 'translateX', y: 'translateY', z: 'translateZ', transformPerspective: 'perspective' },
  hp = ar.length;
function dp(n, t, e) {
  let i = '',
    r = !0;
  for (let s = 0; s < hp; s++) {
    const o = ar[s],
      a = n[o];
    if (a === void 0) continue;
    let l = !0;
    if (
      (typeof a == 'number'
        ? (l = a === (o.startsWith('scale') ? 1 : 0))
        : (l = parseFloat(a) === 0),
      !l || e)
    ) {
      const u = Nc(a, Ia[o]);
      if (!l) {
        r = !1;
        const c = fp[o] || o;
        i += `${c}(${u}) `;
      }
      e && (t[o] = u);
    }
  }
  return ((i = i.trim()), e ? (i = e(t, r ? '' : i)) : r && (i = 'none'), i);
}
function Ba(n, t, e) {
  const { style: i, vars: r, transformOrigin: s } = n;
  let o = !1,
    a = !1;
  for (const l in t) {
    const u = t[l];
    if (Pn.has(l)) {
      o = !0;
      continue;
    } else if (Bc(l)) {
      r[l] = u;
      continue;
    } else {
      const c = Nc(u, Ia[l]);
      l.startsWith('origin') ? ((a = !0), (s[l] = c)) : (i[l] = c);
    }
  }
  if (
    (t.transform ||
      (o || e ? (i.transform = dp(t, n.transform, e)) : i.transform && (i.transform = 'none')),
    a)
  ) {
    const { originX: l = '50%', originY: u = '50%', originZ: c = 0 } = s;
    i.transformOrigin = `${l} ${u} ${c}`;
  }
}
const pp = { offset: 'stroke-dashoffset', array: 'stroke-dasharray' },
  mp = { offset: 'strokeDashoffset', array: 'strokeDasharray' };
function gp(n, t, e = 1, i = 0, r = !0) {
  n.pathLength = 1;
  const s = r ? pp : mp;
  n[s.offset] = F.transform(-i);
  const o = F.transform(t),
    a = F.transform(e);
  n[s.array] = `${o} ${a}`;
}
function Ll(n, t, e) {
  return typeof n == 'string' ? n : F.transform(t + e * n);
}
function _p(n, t, e) {
  const i = Ll(t, n.x, n.width),
    r = Ll(e, n.y, n.height);
  return `${i} ${r}`;
}
function Na(
  n,
  {
    attrX: t,
    attrY: e,
    attrScale: i,
    originX: r,
    originY: s,
    pathLength: o,
    pathSpacing: a = 1,
    pathOffset: l = 0,
    ...u
  },
  c,
  f
) {
  if ((Ba(n, u, f), c)) {
    n.style.viewBox && (n.attrs.viewBox = n.style.viewBox);
    return;
  }
  ((n.attrs = n.style), (n.style = {}));
  const { attrs: h, style: d, dimensions: m } = n;
  (h.transform && (m && (d.transform = h.transform), delete h.transform),
    m &&
      (r !== void 0 || s !== void 0 || d.transform) &&
      (d.transformOrigin = _p(m, r !== void 0 ? r : 0.5, s !== void 0 ? s : 0.5)),
    t !== void 0 && (h.x = t),
    e !== void 0 && (h.y = e),
    i !== void 0 && (h.scale = i),
    o !== void 0 && gp(h, o, a, l, !1));
}
const za = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} }),
  zc = () => ({ ...za(), attrs: {} }),
  ja = n => typeof n == 'string' && n.toLowerCase() === 'svg';
function jc(n, { style: t, vars: e }, i, r) {
  Object.assign(n.style, t, r && r.getProjectionStyles(i));
  for (const s in e) n.style.setProperty(s, e[s]);
}
const Uc = new Set([
  'baseFrequency',
  'diffuseConstant',
  'kernelMatrix',
  'kernelUnitLength',
  'keySplines',
  'keyTimes',
  'limitingConeAngle',
  'markerHeight',
  'markerWidth',
  'numOctaves',
  'targetX',
  'targetY',
  'surfaceScale',
  'specularConstant',
  'specularExponent',
  'stdDeviation',
  'tableValues',
  'viewBox',
  'gradientTransform',
  'pathLength',
  'startOffset',
  'textLength',
  'lengthAdjust',
]);
function Wc(n, t, e, i) {
  jc(n, t, void 0, i);
  for (const r in t.attrs) n.setAttribute(Uc.has(r) ? r : Ea(r), t.attrs[r]);
}
const Us = {};
function yp(n) {
  Object.assign(Us, n);
}
function Yc(n, { layout: t, layoutId: e }) {
  return (
    Pn.has(n) || n.startsWith('origin') || ((t || e !== void 0) && (!!Us[n] || n === 'opacity'))
  );
}
function Ua(n, t, e) {
  var i;
  const { style: r } = n,
    s = {};
  for (const o in r)
    (Bt(r[o]) ||
      (t.style && Bt(t.style[o])) ||
      Yc(o, n) ||
      ((i = e == null ? void 0 : e.getValue(o)) === null || i === void 0 ? void 0 : i.liveStyle) !==
        void 0) &&
      (s[o] = r[o]);
  return s;
}
function $c(n, t, e) {
  const i = Ua(n, t, e);
  for (const r in n)
    if (Bt(n[r]) || Bt(t[r])) {
      const s = ar.indexOf(r) !== -1 ? 'attr' + r.charAt(0).toUpperCase() + r.substring(1) : r;
      i[s] = n[r];
    }
  return i;
}
function vp(n, t) {
  try {
    t.dimensions = typeof n.getBBox == 'function' ? n.getBBox() : n.getBoundingClientRect();
  } catch {
    t.dimensions = { x: 0, y: 0, width: 0, height: 0 };
  }
}
const Il = ['x', 'y', 'width', 'height', 'cx', 'cy', 'r'],
  xp = {
    useVisualState: Lc({
      scrapeMotionValuesFromProps: $c,
      createRenderState: zc,
      onUpdate: ({ props: n, prevProps: t, current: e, renderState: i, latestValues: r }) => {
        if (!e) return;
        let s = !!n.drag;
        if (!s) {
          for (const a in r)
            if (Pn.has(a)) {
              s = !0;
              break;
            }
        }
        if (!s) return;
        let o = !t;
        if (t)
          for (let a = 0; a < Il.length; a++) {
            const l = Il[a];
            n[l] !== t[l] && (o = !0);
          }
        o &&
          at.read(() => {
            (vp(e, i),
              at.render(() => {
                (Na(i, r, ja(e.tagName), n.transformTemplate), Wc(e, i));
              }));
          });
      },
    }),
  },
  Tp = { useVisualState: Lc({ scrapeMotionValuesFromProps: Ua, createRenderState: za }) };
function Xc(n, t, e) {
  for (const i in t) !Bt(t[i]) && !Yc(i, e) && (n[i] = t[i]);
}
function bp({ transformTemplate: n }, t) {
  return D.useMemo(() => {
    const e = za();
    return (Ba(e, t, n), Object.assign({}, e.vars, e.style));
  }, [t]);
}
function wp(n, t) {
  const e = n.style || {},
    i = {};
  return (Xc(i, e, n), Object.assign(i, bp(n, t)), i);
}
function Sp(n, t) {
  const e = {},
    i = wp(n, t);
  return (
    n.drag &&
      n.dragListener !== !1 &&
      ((e.draggable = !1),
      (i.userSelect = i.WebkitUserSelect = i.WebkitTouchCallout = 'none'),
      (i.touchAction = n.drag === !0 ? 'none' : `pan-${n.drag === 'x' ? 'y' : 'x'}`)),
    n.tabIndex === void 0 && (n.onTap || n.onTapStart || n.whileTap) && (e.tabIndex = 0),
    (e.style = i),
    e
  );
}
function Pp(n, t, e, i) {
  const r = D.useMemo(() => {
    const s = zc();
    return (Na(s, t, ja(i), n.transformTemplate), { ...s.attrs, style: { ...s.style } });
  }, [t]);
  if (n.style) {
    const s = {};
    (Xc(s, n.style, n), (r.style = { ...s, ...r.style }));
  }
  return r;
}
function Cp(n = !1) {
  return (e, i, r, { latestValues: s }, o) => {
    const l = (Oa(e) ? Pp : Sp)(i, s, o, e),
      u = jd(i, typeof e == 'string', n),
      c = e !== D.Fragment ? { ...u, ...l, ref: r } : {},
      { children: f } = i,
      h = D.useMemo(() => (Bt(f) ? f.get() : f), [f]);
    return D.createElement(e, { ...c, children: h });
  };
}
function Mp(n, t) {
  return function (i, { forwardMotionProps: r } = { forwardMotionProps: !1 }) {
    const o = {
      ...(Oa(i) ? xp : Tp),
      preloadedFeatures: n,
      useRender: Cp(r),
      createVisualElement: t,
      Component: i,
    };
    return qd(o);
  };
}
function Gc(n, t) {
  if (!Array.isArray(t)) return !1;
  const e = t.length;
  if (e !== n.length) return !1;
  for (let i = 0; i < e; i++) if (t[i] !== n[i]) return !1;
  return !0;
}
function uo(n, t, e) {
  const i = n.getProps();
  return Fa(i, t, e !== void 0 ? e : i.custom, n);
}
const Hc = new Set(['width', 'height', 'top', 'left', 'right', 'bottom', ...ar]);
let Rs;
function Ap() {
  Rs = void 0;
}
const ui = {
  now: () => (
    Rs === void 0 &&
      ui.set(Wt.isProcessing || Vd.useManualTiming ? Wt.timestamp : performance.now()),
    Rs
  ),
  set: n => {
    ((Rs = n), queueMicrotask(Ap));
  },
};
function Wa(n, t) {
  n.indexOf(t) === -1 && n.push(t);
}
function Ya(n, t) {
  const e = n.indexOf(t);
  e > -1 && n.splice(e, 1);
}
class $a {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return (Wa(this.subscriptions, t), () => Ya(this.subscriptions, t));
  }
  notify(t, e, i) {
    const r = this.subscriptions.length;
    if (r)
      if (r === 1) this.subscriptions[0](t, e, i);
      else
        for (let s = 0; s < r; s++) {
          const o = this.subscriptions[s];
          o && o(t, e, i);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
function Kc(n, t) {
  return t ? n * (1e3 / t) : 0;
}
const Bl = 30,
  Dp = n => !isNaN(parseFloat(n));
class Rp {
  constructor(t, e = {}) {
    ((this.version = '11.18.2'),
      (this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (i, r = !0) => {
        const s = ui.now();
        (this.updatedAt !== s && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(i),
          this.current !== this.prev &&
            this.events.change &&
            this.events.change.notify(this.current),
          r && this.events.renderRequest && this.events.renderRequest.notify(this.current));
      }),
      (this.hasAnimated = !1),
      this.setCurrent(t),
      (this.owner = e.owner));
  }
  setCurrent(t) {
    ((this.current = t),
      (this.updatedAt = ui.now()),
      this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = Dp(this.current)));
  }
  setPrevFrameValue(t = this.current) {
    ((this.prevFrameValue = t), (this.prevUpdatedAt = this.updatedAt));
  }
  onChange(t) {
    return this.on('change', t);
  }
  on(t, e) {
    this.events[t] || (this.events[t] = new $a());
    const i = this.events[t].add(e);
    return t === 'change'
      ? () => {
          (i(),
            at.read(() => {
              this.events.change.getSize() || this.stop();
            }));
        }
      : i;
  }
  clearListeners() {
    for (const t in this.events) this.events[t].clear();
  }
  attach(t, e) {
    ((this.passiveEffect = t), (this.stopPassiveEffect = e));
  }
  set(t, e = !0) {
    !e || !this.passiveEffect
      ? this.updateAndNotify(t, e)
      : this.passiveEffect(t, this.updateAndNotify);
  }
  setWithVelocity(t, e, i) {
    (this.set(e),
      (this.prev = void 0),
      (this.prevFrameValue = t),
      (this.prevUpdatedAt = this.updatedAt - i));
  }
  jump(t, e = !0) {
    (this.updateAndNotify(t),
      (this.prev = t),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      e && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
  get() {
    return this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const t = ui.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > Bl)
      return 0;
    const e = Math.min(this.updatedAt - this.prevUpdatedAt, Bl);
    return Kc(parseFloat(this.current) - parseFloat(this.prevFrameValue), e);
  }
  start(t) {
    return (
      this.stop(),
      new Promise(e => {
        ((this.hasAnimated = !0),
          (this.animation = t(e)),
          this.events.animationStart && this.events.animationStart.notify());
      }).then(() => {
        (this.events.animationComplete && this.events.animationComplete.notify(),
          this.clearAnimation());
      })
    );
  }
  stop() {
    (this.animation &&
      (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation());
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    (this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect());
  }
}
function Jn(n, t) {
  return new Rp(n, t);
}
function kp(n, t, e) {
  n.hasValue(t) ? n.getValue(t).set(e) : n.addValue(t, Jn(e));
}
function Ep(n, t) {
  const e = uo(n, t);
  let { transitionEnd: i = {}, transition: r = {}, ...s } = e || {};
  s = { ...s, ...i };
  for (const o in s) {
    const a = ip(s[o]);
    kp(n, o, a);
  }
}
function Vp(n) {
  return !!(Bt(n) && n.add);
}
function Yo(n, t) {
  const e = n.getValue('willChange');
  if (Vp(e)) return e.add(t);
}
function qc(n) {
  return n.props[Vc];
}
const Zc = (n, t, e) => (((1 - 3 * e + 3 * t) * n + (3 * e - 6 * t)) * n + 3 * t) * n,
  Op = 1e-7,
  Fp = 12;
function Lp(n, t, e, i, r) {
  let s,
    o,
    a = 0;
  do ((o = t + (e - t) / 2), (s = Zc(o, i, r) - n), s > 0 ? (e = o) : (t = o));
  while (Math.abs(s) > Op && ++a < Fp);
  return o;
}
function ss(n, t, e, i) {
  if (n === t && e === i) return Ye;
  const r = s => Lp(s, 0, 1, n, e);
  return s => (s === 0 || s === 1 ? s : Zc(r(s), t, i));
}
const Qc = n => t => (t <= 0.5 ? n(2 * t) / 2 : (2 - n(2 * (1 - t))) / 2),
  Jc = n => t => 1 - n(1 - t),
  tf = ss(0.33, 1.53, 0.69, 0.99),
  Xa = Jc(tf),
  ef = Qc(Xa),
  nf = n => ((n *= 2) < 1 ? 0.5 * Xa(n) : 0.5 * (2 - Math.pow(2, -10 * (n - 1)))),
  Ga = n => 1 - Math.sin(Math.acos(n)),
  rf = Jc(Ga),
  sf = Qc(Ga),
  of = n => /^0[^.\s]+$/u.test(n);
function Ip(n) {
  return typeof n == 'number' ? n === 0 : n !== null ? n === 'none' || n === '0' || of(n) : !0;
}
const Pr = n => Math.round(n * 1e5) / 1e5,
  Ha = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Bp(n) {
  return n == null;
}
const Np =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  Ka = (n, t) => e =>
    !!(
      (typeof e == 'string' && Np.test(e) && e.startsWith(n)) ||
      (t && !Bp(e) && Object.prototype.hasOwnProperty.call(e, t))
    ),
  af = (n, t, e) => i => {
    if (typeof i != 'string') return i;
    const [r, s, o, a] = i.match(Ha);
    return {
      [n]: parseFloat(r),
      [t]: parseFloat(s),
      [e]: parseFloat(o),
      alpha: a !== void 0 ? parseFloat(a) : 1,
    };
  },
  zp = n => Pi(0, 255, n),
  yo = { ...lr, transform: n => Math.round(zp(n)) },
  fn = {
    test: Ka('rgb', 'red'),
    parse: af('red', 'green', 'blue'),
    transform: ({ red: n, green: t, blue: e, alpha: i = 1 }) =>
      'rgba(' +
      yo.transform(n) +
      ', ' +
      yo.transform(t) +
      ', ' +
      yo.transform(e) +
      ', ' +
      Pr(Yr.transform(i)) +
      ')',
  };
function jp(n) {
  let t = '',
    e = '',
    i = '',
    r = '';
  return (
    n.length > 5
      ? ((t = n.substring(1, 3)),
        (e = n.substring(3, 5)),
        (i = n.substring(5, 7)),
        (r = n.substring(7, 9)))
      : ((t = n.substring(1, 2)),
        (e = n.substring(2, 3)),
        (i = n.substring(3, 4)),
        (r = n.substring(4, 5)),
        (t += t),
        (e += e),
        (i += i),
        (r += r)),
    {
      red: parseInt(t, 16),
      green: parseInt(e, 16),
      blue: parseInt(i, 16),
      alpha: r ? parseInt(r, 16) / 255 : 1,
    }
  );
}
const $o = { test: Ka('#'), parse: jp, transform: fn.transform },
  In = {
    test: Ka('hsl', 'hue'),
    parse: af('hue', 'saturation', 'lightness'),
    transform: ({ hue: n, saturation: t, lightness: e, alpha: i = 1 }) =>
      'hsla(' +
      Math.round(n) +
      ', ' +
      li.transform(Pr(t)) +
      ', ' +
      li.transform(Pr(e)) +
      ', ' +
      Pr(Yr.transform(i)) +
      ')',
  },
  Qt = {
    test: n => fn.test(n) || $o.test(n) || In.test(n),
    parse: n => (fn.test(n) ? fn.parse(n) : In.test(n) ? In.parse(n) : $o.parse(n)),
    transform: n =>
      typeof n == 'string' ? n : n.hasOwnProperty('red') ? fn.transform(n) : In.transform(n),
  },
  Up =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Wp(n) {
  var t, e;
  return (
    isNaN(n) &&
    typeof n == 'string' &&
    (((t = n.match(Ha)) === null || t === void 0 ? void 0 : t.length) || 0) +
      (((e = n.match(Up)) === null || e === void 0 ? void 0 : e.length) || 0) >
      0
  );
}
const lf = 'number',
  uf = 'color',
  Yp = 'var',
  $p = 'var(',
  Nl = '${}',
  Xp =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function $r(n) {
  const t = n.toString(),
    e = [],
    i = { color: [], number: [], var: [] },
    r = [];
  let s = 0;
  const a = t
    .replace(
      Xp,
      l => (
        Qt.test(l)
          ? (i.color.push(s), r.push(uf), e.push(Qt.parse(l)))
          : l.startsWith($p)
            ? (i.var.push(s), r.push(Yp), e.push(l))
            : (i.number.push(s), r.push(lf), e.push(parseFloat(l))),
        ++s,
        Nl
      )
    )
    .split(Nl);
  return { values: e, split: a, indexes: i, types: r };
}
function cf(n) {
  return $r(n).values;
}
function ff(n) {
  const { split: t, types: e } = $r(n),
    i = t.length;
  return r => {
    let s = '';
    for (let o = 0; o < i; o++)
      if (((s += t[o]), r[o] !== void 0)) {
        const a = e[o];
        a === lf ? (s += Pr(r[o])) : a === uf ? (s += Qt.transform(r[o])) : (s += r[o]);
      }
    return s;
  };
}
const Gp = n => (typeof n == 'number' ? 0 : n);
function Hp(n) {
  const t = cf(n);
  return ff(n)(t.map(Gp));
}
const Yi = { test: Wp, parse: cf, createTransformer: ff, getAnimatableNone: Hp },
  Kp = new Set(['brightness', 'contrast', 'saturate', 'opacity']);
function qp(n) {
  const [t, e] = n.slice(0, -1).split('(');
  if (t === 'drop-shadow') return n;
  const [i] = e.match(Ha) || [];
  if (!i) return n;
  const r = e.replace(i, '');
  let s = Kp.has(t) ? 1 : 0;
  return (i !== e && (s *= 100), t + '(' + s + r + ')');
}
const Zp = /\b([a-z-]*)\(.*?\)/gu,
  Xo = {
    ...Yi,
    getAnimatableNone: n => {
      const t = n.match(Zp);
      return t ? t.map(qp).join(' ') : n;
    },
  },
  Qp = {
    ...Ia,
    color: Qt,
    backgroundColor: Qt,
    outlineColor: Qt,
    fill: Qt,
    stroke: Qt,
    borderColor: Qt,
    borderTopColor: Qt,
    borderRightColor: Qt,
    borderBottomColor: Qt,
    borderLeftColor: Qt,
    filter: Xo,
    WebkitFilter: Xo,
  },
  qa = n => Qp[n];
function hf(n, t) {
  let e = qa(n);
  return (e !== Xo && (e = Yi), e.getAnimatableNone ? e.getAnimatableNone(t) : void 0);
}
const Jp = new Set(['auto', 'none', '0']);
function tm(n, t, e) {
  let i = 0,
    r;
  for (; i < n.length && !r;) {
    const s = n[i];
    (typeof s == 'string' && !Jp.has(s) && $r(s).values.length && (r = n[i]), i++);
  }
  if (r && e) for (const s of t) n[s] = hf(e, r);
}
const zl = n => n === lr || n === F,
  jl = (n, t) => parseFloat(n.split(', ')[t]),
  Ul =
    (n, t) =>
    (e, { transform: i }) => {
      if (i === 'none' || !i) return 0;
      const r = i.match(/^matrix3d\((.+)\)$/u);
      if (r) return jl(r[1], t);
      {
        const s = i.match(/^matrix\((.+)\)$/u);
        return s ? jl(s[1], n) : 0;
      }
    },
  em = new Set(['x', 'y', 'z']),
  im = ar.filter(n => !em.has(n));
function nm(n) {
  const t = [];
  return (
    im.forEach(e => {
      const i = n.getValue(e);
      i !== void 0 && (t.push([e, i.get()]), i.set(e.startsWith('scale') ? 1 : 0));
    }),
    t
  );
}
const tr = {
  width: ({ x: n }, { paddingLeft: t = '0', paddingRight: e = '0' }) =>
    n.max - n.min - parseFloat(t) - parseFloat(e),
  height: ({ y: n }, { paddingTop: t = '0', paddingBottom: e = '0' }) =>
    n.max - n.min - parseFloat(t) - parseFloat(e),
  top: (n, { top: t }) => parseFloat(t),
  left: (n, { left: t }) => parseFloat(t),
  bottom: ({ y: n }, { top: t }) => parseFloat(t) + (n.max - n.min),
  right: ({ x: n }, { left: t }) => parseFloat(t) + (n.max - n.min),
  x: Ul(4, 13),
  y: Ul(5, 14),
};
tr.translateX = tr.x;
tr.translateY = tr.y;
const pn = new Set();
let Go = !1,
  Ho = !1;
function df() {
  if (Ho) {
    const n = Array.from(pn).filter(i => i.needsMeasurement),
      t = new Set(n.map(i => i.element)),
      e = new Map();
    (t.forEach(i => {
      const r = nm(i);
      r.length && (e.set(i, r), i.render());
    }),
      n.forEach(i => i.measureInitialState()),
      t.forEach(i => {
        i.render();
        const r = e.get(i);
        r &&
          r.forEach(([s, o]) => {
            var a;
            (a = i.getValue(s)) === null || a === void 0 || a.set(o);
          });
      }),
      n.forEach(i => i.measureEndState()),
      n.forEach(i => {
        i.suspendedScrollY !== void 0 && window.scrollTo(0, i.suspendedScrollY);
      }));
  }
  ((Ho = !1), (Go = !1), pn.forEach(n => n.complete()), pn.clear());
}
function pf() {
  pn.forEach(n => {
    (n.readKeyframes(), n.needsMeasurement && (Ho = !0));
  });
}
function rm() {
  (pf(), df());
}
class Za {
  constructor(t, e, i, r, s, o = !1) {
    ((this.isComplete = !1),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.isScheduled = !1),
      (this.unresolvedKeyframes = [...t]),
      (this.onComplete = e),
      (this.name = i),
      (this.motionValue = r),
      (this.element = s),
      (this.isAsync = o));
  }
  scheduleResolve() {
    ((this.isScheduled = !0),
      this.isAsync
        ? (pn.add(this), Go || ((Go = !0), at.read(pf), at.resolveKeyframes(df)))
        : (this.readKeyframes(), this.complete()));
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, name: e, element: i, motionValue: r } = this;
    for (let s = 0; s < t.length; s++)
      if (t[s] === null)
        if (s === 0) {
          const o = r == null ? void 0 : r.get(),
            a = t[t.length - 1];
          if (o !== void 0) t[0] = o;
          else if (i && e) {
            const l = i.readValue(e, a);
            l != null && (t[0] = l);
          }
          (t[0] === void 0 && (t[0] = a), r && o === void 0 && r.set(t[0]));
        } else t[s] = t[s - 1];
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete() {
    ((this.isComplete = !0),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe),
      pn.delete(this));
  }
  cancel() {
    this.isComplete || ((this.isScheduled = !1), pn.delete(this));
  }
  resume() {
    this.isComplete || this.scheduleResolve();
  }
}
const mf = n => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),
  sm = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function om(n) {
  const t = sm.exec(n);
  if (!t) return [,];
  const [, e, i, r] = t;
  return [`--${e ?? i}`, r];
}
function gf(n, t, e = 1) {
  const [i, r] = om(n);
  if (!i) return;
  const s = window.getComputedStyle(t).getPropertyValue(i);
  if (s) {
    const o = s.trim();
    return mf(o) ? parseFloat(o) : o;
  }
  return La(r) ? gf(r, t, e + 1) : r;
}
const _f = n => t => t.test(n),
  am = { test: n => n === 'auto', parse: n => n },
  yf = [lr, F, li, Oi, lp, ap, am],
  Wl = n => yf.find(_f(n));
class vf extends Za {
  constructor(t, e, i, r, s) {
    super(t, e, i, r, s, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: e, name: i } = this;
    if (!e || !e.current) return;
    super.readKeyframes();
    for (let l = 0; l < t.length; l++) {
      let u = t[l];
      if (typeof u == 'string' && ((u = u.trim()), La(u))) {
        const c = gf(u, e.current);
        (c !== void 0 && (t[l] = c), l === t.length - 1 && (this.finalKeyframe = u));
      }
    }
    if ((this.resolveNoneKeyframes(), !Hc.has(i) || t.length !== 2)) return;
    const [r, s] = t,
      o = Wl(r),
      a = Wl(s);
    if (o !== a)
      if (zl(o) && zl(a))
        for (let l = 0; l < t.length; l++) {
          const u = t[l];
          typeof u == 'string' && (t[l] = parseFloat(u));
        }
      else this.needsMeasurement = !0;
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: e } = this,
      i = [];
    for (let r = 0; r < t.length; r++) Ip(t[r]) && i.push(r);
    i.length && tm(t, i, e);
  }
  measureInitialState() {
    const { element: t, unresolvedKeyframes: e, name: i } = this;
    if (!t || !t.current) return;
    (i === 'height' && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = tr[i](t.measureViewportBox(), window.getComputedStyle(t.current))),
      (e[0] = this.measuredOrigin));
    const r = e[e.length - 1];
    r !== void 0 && t.getValue(i, r).jump(r, !1);
  }
  measureEndState() {
    var t;
    const { element: e, name: i, unresolvedKeyframes: r } = this;
    if (!e || !e.current) return;
    const s = e.getValue(i);
    s && s.jump(this.measuredOrigin, !1);
    const o = r.length - 1,
      a = r[o];
    ((r[o] = tr[i](e.measureViewportBox(), window.getComputedStyle(e.current))),
      a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a),
      !((t = this.removedTransforms) === null || t === void 0) &&
        t.length &&
        this.removedTransforms.forEach(([l, u]) => {
          e.getValue(l).set(u);
        }),
      this.resolveNoneKeyframes());
  }
}
const Yl = (n, t) =>
  t === 'zIndex'
    ? !1
    : !!(
        typeof n == 'number' ||
        Array.isArray(n) ||
        (typeof n == 'string' && (Yi.test(n) || n === '0') && !n.startsWith('url('))
      );
function lm(n) {
  const t = n[0];
  if (n.length === 1) return !0;
  for (let e = 0; e < n.length; e++) if (n[e] !== t) return !0;
}
function um(n, t, e, i) {
  const r = n[0];
  if (r === null) return !1;
  if (t === 'display' || t === 'visibility') return !0;
  const s = n[n.length - 1],
    o = Yl(r, t),
    a = Yl(s, t);
  return !o || !a ? !1 : lm(n) || ((e === 'spring' || Ma(e)) && i);
}
const cm = n => n !== null;
function co(n, { repeat: t, repeatType: e = 'loop' }, i) {
  const r = n.filter(cm),
    s = t && e !== 'loop' && t % 2 === 1 ? 0 : r.length - 1;
  return !s || i === void 0 ? r[s] : i;
}
const fm = 40;
class xf {
  constructor({
    autoplay: t = !0,
    delay: e = 0,
    type: i = 'keyframes',
    repeat: r = 0,
    repeatDelay: s = 0,
    repeatType: o = 'loop',
    ...a
  }) {
    ((this.isStopped = !1),
      (this.hasAttemptedResolve = !1),
      (this.createdAt = ui.now()),
      (this.options = {
        autoplay: t,
        delay: e,
        type: i,
        repeat: r,
        repeatDelay: s,
        repeatType: o,
        ...a,
      }),
      this.updateFinishedPromise());
  }
  calcStartTime() {
    return this.resolvedAt
      ? this.resolvedAt - this.createdAt > fm
        ? this.resolvedAt
        : this.createdAt
      : this.createdAt;
  }
  get resolved() {
    return (!this._resolved && !this.hasAttemptedResolve && rm(), this._resolved);
  }
  onKeyframesResolved(t, e) {
    ((this.resolvedAt = ui.now()), (this.hasAttemptedResolve = !0));
    const {
      name: i,
      type: r,
      velocity: s,
      delay: o,
      onComplete: a,
      onUpdate: l,
      isGenerator: u,
    } = this.options;
    if (!u && !um(t, i, r, s))
      if (o) this.options.duration = 0;
      else {
        (l && l(co(t, this.options, e)), a && a(), this.resolveFinishedPromise());
        return;
      }
    const c = this.initPlayback(t, e);
    c !== !1 &&
      ((this._resolved = { keyframes: t, finalKeyframe: e, ...c }), this.onPostResolved());
  }
  onPostResolved() {}
  then(t, e) {
    return this.currentFinishedPromise.then(t, e);
  }
  flatten() {
    ((this.options.type = 'keyframes'), (this.options.ease = 'linear'));
  }
  updateFinishedPromise() {
    this.currentFinishedPromise = new Promise(t => {
      this.resolveFinishedPromise = t;
    });
  }
}
const pt = (n, t, e) => n + (t - n) * e;
function vo(n, t, e) {
  return (
    e < 0 && (e += 1),
    e > 1 && (e -= 1),
    e < 1 / 6 ? n + (t - n) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? n + (t - n) * (2 / 3 - e) * 6 : n
  );
}
function hm({ hue: n, saturation: t, lightness: e, alpha: i }) {
  ((n /= 360), (t /= 100), (e /= 100));
  let r = 0,
    s = 0,
    o = 0;
  if (!t) r = s = o = e;
  else {
    const a = e < 0.5 ? e * (1 + t) : e + t - e * t,
      l = 2 * e - a;
    ((r = vo(l, a, n + 1 / 3)), (s = vo(l, a, n)), (o = vo(l, a, n - 1 / 3)));
  }
  return {
    red: Math.round(r * 255),
    green: Math.round(s * 255),
    blue: Math.round(o * 255),
    alpha: i,
  };
}
function Ws(n, t) {
  return e => (e > 0 ? t : n);
}
const xo = (n, t, e) => {
    const i = n * n,
      r = e * (t * t - i) + i;
    return r < 0 ? 0 : Math.sqrt(r);
  },
  dm = [$o, fn, In],
  pm = n => dm.find(t => t.test(n));
function $l(n) {
  const t = pm(n);
  if (!t) return !1;
  let e = t.parse(n);
  return (t === In && (e = hm(e)), e);
}
const Xl = (n, t) => {
    const e = $l(n),
      i = $l(t);
    if (!e || !i) return Ws(n, t);
    const r = { ...e };
    return s => (
      (r.red = xo(e.red, i.red, s)),
      (r.green = xo(e.green, i.green, s)),
      (r.blue = xo(e.blue, i.blue, s)),
      (r.alpha = pt(e.alpha, i.alpha, s)),
      fn.transform(r)
    );
  },
  mm = (n, t) => e => t(n(e)),
  os = (...n) => n.reduce(mm),
  Ko = new Set(['none', 'hidden']);
function gm(n, t) {
  return Ko.has(n) ? e => (e <= 0 ? n : t) : e => (e >= 1 ? t : n);
}
function _m(n, t) {
  return e => pt(n, t, e);
}
function Qa(n) {
  return typeof n == 'number'
    ? _m
    : typeof n == 'string'
      ? La(n)
        ? Ws
        : Qt.test(n)
          ? Xl
          : xm
      : Array.isArray(n)
        ? Tf
        : typeof n == 'object'
          ? Qt.test(n)
            ? Xl
            : ym
          : Ws;
}
function Tf(n, t) {
  const e = [...n],
    i = e.length,
    r = n.map((s, o) => Qa(s)(s, t[o]));
  return s => {
    for (let o = 0; o < i; o++) e[o] = r[o](s);
    return e;
  };
}
function ym(n, t) {
  const e = { ...n, ...t },
    i = {};
  for (const r in e) n[r] !== void 0 && t[r] !== void 0 && (i[r] = Qa(n[r])(n[r], t[r]));
  return r => {
    for (const s in i) e[s] = i[s](r);
    return e;
  };
}
function vm(n, t) {
  var e;
  const i = [],
    r = { color: 0, var: 0, number: 0 };
  for (let s = 0; s < t.values.length; s++) {
    const o = t.types[s],
      a = n.indexes[o][r[o]],
      l = (e = n.values[a]) !== null && e !== void 0 ? e : 0;
    ((i[s] = l), r[o]++);
  }
  return i;
}
const xm = (n, t) => {
  const e = Yi.createTransformer(t),
    i = $r(n),
    r = $r(t);
  return i.indexes.var.length === r.indexes.var.length &&
    i.indexes.color.length === r.indexes.color.length &&
    i.indexes.number.length >= r.indexes.number.length
    ? (Ko.has(n) && !r.values.length) || (Ko.has(t) && !i.values.length)
      ? gm(n, t)
      : os(Tf(vm(i, r), r.values), e)
    : Ws(n, t);
};
function bf(n, t, e) {
  return typeof n == 'number' && typeof t == 'number' && typeof e == 'number'
    ? pt(n, t, e)
    : Qa(n)(n, t);
}
const Tm = 5;
function wf(n, t, e) {
  const i = Math.max(t - Tm, 0);
  return Kc(e - n(i), t - i);
}
const vt = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: { granular: 0.01, default: 2 },
    restDelta: { granular: 0.005, default: 0.5 },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1,
  },
  To = 0.001;
function bm({
  duration: n = vt.duration,
  bounce: t = vt.bounce,
  velocity: e = vt.velocity,
  mass: i = vt.mass,
}) {
  let r,
    s,
    o = 1 - t;
  ((o = Pi(vt.minDamping, vt.maxDamping, o)),
    (n = Pi(vt.minDuration, vt.maxDuration, Ti(n))),
    o < 1
      ? ((r = u => {
          const c = u * o,
            f = c * n,
            h = c - e,
            d = qo(u, o),
            m = Math.exp(-f);
          return To - (h / d) * m;
        }),
        (s = u => {
          const f = u * o * n,
            h = f * e + e,
            d = Math.pow(o, 2) * Math.pow(u, 2) * n,
            m = Math.exp(-f),
            p = qo(Math.pow(u, 2), o);
          return ((-r(u) + To > 0 ? -1 : 1) * ((h - d) * m)) / p;
        }))
      : ((r = u => {
          const c = Math.exp(-u * n),
            f = (u - e) * n + 1;
          return -To + c * f;
        }),
        (s = u => {
          const c = Math.exp(-u * n),
            f = (e - u) * (n * n);
          return c * f;
        })));
  const a = 5 / n,
    l = Sm(r, s, a);
  if (((n = bi(n)), isNaN(l))) return { stiffness: vt.stiffness, damping: vt.damping, duration: n };
  {
    const u = Math.pow(l, 2) * i;
    return { stiffness: u, damping: o * 2 * Math.sqrt(i * u), duration: n };
  }
}
const wm = 12;
function Sm(n, t, e) {
  let i = e;
  for (let r = 1; r < wm; r++) i = i - n(i) / t(i);
  return i;
}
function qo(n, t) {
  return n * Math.sqrt(1 - t * t);
}
const Pm = ['duration', 'bounce'],
  Cm = ['stiffness', 'damping', 'mass'];
function Gl(n, t) {
  return t.some(e => n[e] !== void 0);
}
function Mm(n) {
  let t = {
    velocity: vt.velocity,
    stiffness: vt.stiffness,
    damping: vt.damping,
    mass: vt.mass,
    isResolvedFromDuration: !1,
    ...n,
  };
  if (!Gl(n, Cm) && Gl(n, Pm))
    if (n.visualDuration) {
      const e = n.visualDuration,
        i = (2 * Math.PI) / (e * 1.2),
        r = i * i,
        s = 2 * Pi(0.05, 1, 1 - (n.bounce || 0)) * Math.sqrt(r);
      t = { ...t, mass: vt.mass, stiffness: r, damping: s };
    } else {
      const e = bm(n);
      ((t = { ...t, ...e, mass: vt.mass }), (t.isResolvedFromDuration = !0));
    }
  return t;
}
function Sf(n = vt.visualDuration, t = vt.bounce) {
  const e = typeof n != 'object' ? { visualDuration: n, keyframes: [0, 1], bounce: t } : n;
  let { restSpeed: i, restDelta: r } = e;
  const s = e.keyframes[0],
    o = e.keyframes[e.keyframes.length - 1],
    a = { done: !1, value: s },
    {
      stiffness: l,
      damping: u,
      mass: c,
      duration: f,
      velocity: h,
      isResolvedFromDuration: d,
    } = Mm({ ...e, velocity: -Ti(e.velocity || 0) }),
    m = h || 0,
    p = u / (2 * Math.sqrt(l * c)),
    g = o - s,
    _ = Ti(Math.sqrt(l / c)),
    y = Math.abs(g) < 5;
  (i || (i = y ? vt.restSpeed.granular : vt.restSpeed.default),
    r || (r = y ? vt.restDelta.granular : vt.restDelta.default));
  let b;
  if (p < 1) {
    const v = qo(_, p);
    b = C => {
      const w = Math.exp(-p * _ * C);
      return o - w * (((m + p * _ * g) / v) * Math.sin(v * C) + g * Math.cos(v * C));
    };
  } else if (p === 1) b = v => o - Math.exp(-_ * v) * (g + (m + _ * g) * v);
  else {
    const v = _ * Math.sqrt(p * p - 1);
    b = C => {
      const w = Math.exp(-p * _ * C),
        P = Math.min(v * C, 300);
      return o - (w * ((m + p * _ * g) * Math.sinh(P) + v * g * Math.cosh(P))) / v;
    };
  }
  const T = {
    calculatedDuration: (d && f) || null,
    next: v => {
      const C = b(v);
      if (d) a.done = v >= f;
      else {
        let w = 0;
        p < 1 && (w = v === 0 ? bi(m) : wf(b, v, C));
        const P = Math.abs(w) <= i,
          A = Math.abs(o - C) <= r;
        a.done = P && A;
      }
      return ((a.value = a.done ? o : C), a);
    },
    toString: () => {
      const v = Math.min(wc(T), gd),
        C = _d(w => T.next(v * w).value, v, 30);
      return v + 'ms ' + C;
    },
  };
  return T;
}
function Hl({
  keyframes: n,
  velocity: t = 0,
  power: e = 0.8,
  timeConstant: i = 325,
  bounceDamping: r = 10,
  bounceStiffness: s = 500,
  modifyTarget: o,
  min: a,
  max: l,
  restDelta: u = 0.5,
  restSpeed: c,
}) {
  const f = n[0],
    h = { done: !1, value: f },
    d = P => (a !== void 0 && P < a) || (l !== void 0 && P > l),
    m = P => (a === void 0 ? l : l === void 0 || Math.abs(a - P) < Math.abs(l - P) ? a : l);
  let p = e * t;
  const g = f + p,
    _ = o === void 0 ? g : o(g);
  _ !== g && (p = _ - f);
  const y = P => -p * Math.exp(-P / i),
    b = P => _ + y(P),
    T = P => {
      const A = y(P),
        M = b(P);
      ((h.done = Math.abs(A) <= u), (h.value = h.done ? _ : M));
    };
  let v, C;
  const w = P => {
    d(h.value) &&
      ((v = P),
      (C = Sf({
        keyframes: [h.value, m(h.value)],
        velocity: wf(b, P, h.value),
        damping: r,
        stiffness: s,
        restDelta: u,
        restSpeed: c,
      })));
  };
  return (
    w(0),
    {
      calculatedDuration: null,
      next: P => {
        let A = !1;
        return (
          !C && v === void 0 && ((A = !0), T(P), w(P)),
          v !== void 0 && P >= v ? C.next(P - v) : (!A && T(P), h)
        );
      },
    }
  );
}
const Am = ss(0.42, 0, 1, 1),
  Dm = ss(0, 0, 0.58, 1),
  Pf = ss(0.42, 0, 0.58, 1),
  Rm = n => Array.isArray(n) && typeof n[0] != 'number',
  km = {
    linear: Ye,
    easeIn: Am,
    easeInOut: Pf,
    easeOut: Dm,
    circIn: Ga,
    circInOut: sf,
    circOut: rf,
    backIn: Xa,
    backInOut: ef,
    backOut: tf,
    anticipate: nf,
  },
  Kl = n => {
    if (yd(n)) {
      Sc(n.length === 4);
      const [t, e, i, r] = n;
      return ss(t, e, i, r);
    } else if (typeof n == 'string') return km[n];
    return n;
  };
function Em(n, t, e) {
  const i = [],
    r = e || bf,
    s = n.length - 1;
  for (let o = 0; o < s; o++) {
    let a = r(n[o], n[o + 1]);
    if (t) {
      const l = Array.isArray(t) ? t[o] || Ye : t;
      a = os(l, a);
    }
    i.push(a);
  }
  return i;
}
function Vm(n, t, { clamp: e = !0, ease: i, mixer: r } = {}) {
  const s = n.length;
  if ((Sc(s === t.length), s === 1)) return () => t[0];
  if (s === 2 && t[0] === t[1]) return () => t[1];
  const o = n[0] === n[1];
  n[0] > n[s - 1] && ((n = [...n].reverse()), (t = [...t].reverse()));
  const a = Em(t, i, r),
    l = a.length,
    u = c => {
      if (o && c < n[0]) return t[0];
      let f = 0;
      if (l > 1) for (; f < n.length - 2 && !(c < n[f + 1]); f++);
      const h = jr(n[f], n[f + 1], c);
      return a[f](h);
    };
  return e ? c => u(Pi(n[0], n[s - 1], c)) : u;
}
function Om(n, t) {
  const e = n[n.length - 1];
  for (let i = 1; i <= t; i++) {
    const r = jr(0, t, i);
    n.push(pt(e, 1, r));
  }
}
function Fm(n) {
  const t = [0];
  return (Om(t, n.length - 1), t);
}
function Lm(n, t) {
  return n.map(e => e * t);
}
function Im(n, t) {
  return n.map(() => t || Pf).splice(0, n.length - 1);
}
function Ys({ duration: n = 300, keyframes: t, times: e, ease: i = 'easeInOut' }) {
  const r = Rm(i) ? i.map(Kl) : Kl(i),
    s = { done: !1, value: t[0] },
    o = Lm(e && e.length === t.length ? e : Fm(t), n),
    a = Vm(o, t, { ease: Array.isArray(r) ? r : Im(t, r) });
  return { calculatedDuration: n, next: l => ((s.value = a(l)), (s.done = l >= n), s) };
}
const Bm = n => {
    const t = ({ timestamp: e }) => n(e);
    return {
      start: () => at.update(t, !0),
      stop: () => Si(t),
      now: () => (Wt.isProcessing ? Wt.timestamp : ui.now()),
    };
  },
  Nm = { decay: Hl, inertia: Hl, tween: Ys, keyframes: Ys, spring: Sf },
  zm = n => n / 100;
class Ja extends xf {
  constructor(t) {
    (super(t),
      (this.holdTime = null),
      (this.cancelTime = null),
      (this.currentTime = 0),
      (this.playbackSpeed = 1),
      (this.pendingPlayState = 'running'),
      (this.startTime = null),
      (this.state = 'idle'),
      (this.stop = () => {
        if ((this.resolver.cancel(), (this.isStopped = !0), this.state === 'idle')) return;
        this.teardown();
        const { onStop: l } = this.options;
        l && l();
      }));
    const { name: e, motionValue: i, element: r, keyframes: s } = this.options,
      o = (r == null ? void 0 : r.KeyframeResolver) || Za,
      a = (l, u) => this.onKeyframesResolved(l, u);
    ((this.resolver = new o(s, a, e, i, r)), this.resolver.scheduleResolve());
  }
  flatten() {
    (super.flatten(),
      this._resolved && Object.assign(this._resolved, this.initPlayback(this._resolved.keyframes)));
  }
  initPlayback(t) {
    const {
        type: e = 'keyframes',
        repeat: i = 0,
        repeatDelay: r = 0,
        repeatType: s,
        velocity: o = 0,
      } = this.options,
      a = Ma(e) ? e : Nm[e] || Ys;
    let l, u;
    a !== Ys && typeof t[0] != 'number' && ((l = os(zm, bf(t[0], t[1]))), (t = [0, 100]));
    const c = a({ ...this.options, keyframes: t });
    (s === 'mirror' && (u = a({ ...this.options, keyframes: [...t].reverse(), velocity: -o })),
      c.calculatedDuration === null && (c.calculatedDuration = wc(c)));
    const { calculatedDuration: f } = c,
      h = f + r,
      d = h * (i + 1) - r;
    return {
      generator: c,
      mirroredGenerator: u,
      mapPercentToKeyframes: l,
      calculatedDuration: f,
      resolvedDuration: h,
      totalDuration: d,
    };
  }
  onPostResolved() {
    const { autoplay: t = !0 } = this.options;
    (this.play(),
      this.pendingPlayState === 'paused' || !t
        ? this.pause()
        : (this.state = this.pendingPlayState));
  }
  tick(t, e = !1) {
    const { resolved: i } = this;
    if (!i) {
      const { keyframes: P } = this.options;
      return { done: !0, value: P[P.length - 1] };
    }
    const {
      finalKeyframe: r,
      generator: s,
      mirroredGenerator: o,
      mapPercentToKeyframes: a,
      keyframes: l,
      calculatedDuration: u,
      totalDuration: c,
      resolvedDuration: f,
    } = i;
    if (this.startTime === null) return s.next(0);
    const { delay: h, repeat: d, repeatType: m, repeatDelay: p, onUpdate: g } = this.options;
    (this.speed > 0
      ? (this.startTime = Math.min(this.startTime, t))
      : this.speed < 0 && (this.startTime = Math.min(t - c / this.speed, this.startTime)),
      e
        ? (this.currentTime = t)
        : this.holdTime !== null
          ? (this.currentTime = this.holdTime)
          : (this.currentTime = Math.round(t - this.startTime) * this.speed));
    const _ = this.currentTime - h * (this.speed >= 0 ? 1 : -1),
      y = this.speed >= 0 ? _ < 0 : _ > c;
    ((this.currentTime = Math.max(_, 0)),
      this.state === 'finished' && this.holdTime === null && (this.currentTime = c));
    let b = this.currentTime,
      T = s;
    if (d) {
      const P = Math.min(this.currentTime, c) / f;
      let A = Math.floor(P),
        M = P % 1;
      (!M && P >= 1 && (M = 1),
        M === 1 && A--,
        (A = Math.min(A, d + 1)),
        !!(A % 2) &&
          (m === 'reverse' ? ((M = 1 - M), p && (M -= p / f)) : m === 'mirror' && (T = o)),
        (b = Pi(0, 1, M) * f));
    }
    const v = y ? { done: !1, value: l[0] } : T.next(b);
    a && (v.value = a(v.value));
    let { done: C } = v;
    !y && u !== null && (C = this.speed >= 0 ? this.currentTime >= c : this.currentTime <= 0);
    const w =
      this.holdTime === null && (this.state === 'finished' || (this.state === 'running' && C));
    return (
      w && r !== void 0 && (v.value = co(l, this.options, r)),
      g && g(v.value),
      w && this.finish(),
      v
    );
  }
  get duration() {
    const { resolved: t } = this;
    return t ? Ti(t.calculatedDuration) : 0;
  }
  get time() {
    return Ti(this.currentTime);
  }
  set time(t) {
    ((t = bi(t)),
      (this.currentTime = t),
      this.holdTime !== null || this.speed === 0
        ? (this.holdTime = t)
        : this.driver && (this.startTime = this.driver.now() - t / this.speed));
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    const e = this.playbackSpeed !== t;
    ((this.playbackSpeed = t), e && (this.time = Ti(this.currentTime)));
  }
  play() {
    if ((this.resolver.isScheduled || this.resolver.resume(), !this._resolved)) {
      this.pendingPlayState = 'running';
      return;
    }
    if (this.isStopped) return;
    const { driver: t = Bm, onPlay: e, startTime: i } = this.options;
    (this.driver || (this.driver = t(s => this.tick(s))), e && e());
    const r = this.driver.now();
    (this.holdTime !== null
      ? (this.startTime = r - this.holdTime)
      : this.startTime
        ? this.state === 'finished' && (this.startTime = r)
        : (this.startTime = i ?? this.calcStartTime()),
      this.state === 'finished' && this.updateFinishedPromise(),
      (this.cancelTime = this.startTime),
      (this.holdTime = null),
      (this.state = 'running'),
      this.driver.start());
  }
  pause() {
    var t;
    if (!this._resolved) {
      this.pendingPlayState = 'paused';
      return;
    }
    ((this.state = 'paused'),
      (this.holdTime = (t = this.currentTime) !== null && t !== void 0 ? t : 0));
  }
  complete() {
    (this.state !== 'running' && this.play(),
      (this.pendingPlayState = this.state = 'finished'),
      (this.holdTime = null));
  }
  finish() {
    (this.teardown(), (this.state = 'finished'));
    const { onComplete: t } = this.options;
    t && t();
  }
  cancel() {
    (this.cancelTime !== null && this.tick(this.cancelTime),
      this.teardown(),
      this.updateFinishedPromise());
  }
  teardown() {
    ((this.state = 'idle'),
      this.stopDriver(),
      this.resolveFinishedPromise(),
      this.updateFinishedPromise(),
      (this.startTime = this.cancelTime = null),
      this.resolver.cancel());
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(t) {
    return ((this.startTime = 0), this.tick(t, !0));
  }
}
const jm = new Set(['opacity', 'clipPath', 'filter', 'transform']);
function Um(
  n,
  t,
  e,
  {
    delay: i = 0,
    duration: r = 300,
    repeat: s = 0,
    repeatType: o = 'loop',
    ease: a = 'easeInOut',
    times: l,
  } = {}
) {
  const u = { [t]: e };
  l && (u.offset = l);
  const c = vd(a, r);
  return (
    Array.isArray(c) && (u.easing = c),
    n.animate(u, {
      delay: i,
      duration: r,
      easing: Array.isArray(c) ? 'linear' : c,
      fill: 'both',
      iterations: s + 1,
      direction: o === 'reverse' ? 'alternate' : 'normal',
    })
  );
}
const Wm = xd(() => Object.hasOwnProperty.call(Element.prototype, 'animate')),
  $s = 10,
  Ym = 2e4;
function $m(n) {
  return Ma(n.type) || n.type === 'spring' || !bd(n.ease);
}
function Xm(n, t) {
  const e = new Ja({ ...t, keyframes: n, repeat: 0, delay: 0, isGenerator: !0 });
  let i = { done: !1, value: n[0] };
  const r = [];
  let s = 0;
  for (; !i.done && s < Ym;) ((i = e.sample(s)), r.push(i.value), (s += $s));
  return { times: void 0, keyframes: r, duration: s - $s, ease: 'linear' };
}
const Cf = { anticipate: nf, backInOut: ef, circInOut: sf };
function Gm(n) {
  return n in Cf;
}
class ql extends xf {
  constructor(t) {
    super(t);
    const { name: e, motionValue: i, element: r, keyframes: s } = this.options;
    ((this.resolver = new vf(s, (o, a) => this.onKeyframesResolved(o, a), e, i, r)),
      this.resolver.scheduleResolve());
  }
  initPlayback(t, e) {
    let {
      duration: i = 300,
      times: r,
      ease: s,
      type: o,
      motionValue: a,
      name: l,
      startTime: u,
    } = this.options;
    if (!a.owner || !a.owner.current) return !1;
    if ((typeof s == 'string' && Td() && Gm(s) && (s = Cf[s]), $m(this.options))) {
      const { onComplete: f, onUpdate: h, motionValue: d, element: m, ...p } = this.options,
        g = Xm(t, p);
      ((t = g.keyframes),
        t.length === 1 && (t[1] = t[0]),
        (i = g.duration),
        (r = g.times),
        (s = g.ease),
        (o = 'keyframes'));
    }
    const c = Um(a.owner.current, l, t, { ...this.options, duration: i, times: r, ease: s });
    return (
      (c.startTime = u ?? this.calcStartTime()),
      this.pendingTimeline
        ? (Al(c, this.pendingTimeline), (this.pendingTimeline = void 0))
        : (c.onfinish = () => {
            const { onComplete: f } = this.options;
            (a.set(co(t, this.options, e)), f && f(), this.cancel(), this.resolveFinishedPromise());
          }),
      { animation: c, duration: i, times: r, type: o, ease: s, keyframes: t }
    );
  }
  get duration() {
    const { resolved: t } = this;
    if (!t) return 0;
    const { duration: e } = t;
    return Ti(e);
  }
  get time() {
    const { resolved: t } = this;
    if (!t) return 0;
    const { animation: e } = t;
    return Ti(e.currentTime || 0);
  }
  set time(t) {
    const { resolved: e } = this;
    if (!e) return;
    const { animation: i } = e;
    i.currentTime = bi(t);
  }
  get speed() {
    const { resolved: t } = this;
    if (!t) return 1;
    const { animation: e } = t;
    return e.playbackRate;
  }
  set speed(t) {
    const { resolved: e } = this;
    if (!e) return;
    const { animation: i } = e;
    i.playbackRate = t;
  }
  get state() {
    const { resolved: t } = this;
    if (!t) return 'idle';
    const { animation: e } = t;
    return e.playState;
  }
  get startTime() {
    const { resolved: t } = this;
    if (!t) return null;
    const { animation: e } = t;
    return e.startTime;
  }
  attachTimeline(t) {
    if (!this._resolved) this.pendingTimeline = t;
    else {
      const { resolved: e } = this;
      if (!e) return Ye;
      const { animation: i } = e;
      Al(i, t);
    }
    return Ye;
  }
  play() {
    if (this.isStopped) return;
    const { resolved: t } = this;
    if (!t) return;
    const { animation: e } = t;
    (e.playState === 'finished' && this.updateFinishedPromise(), e.play());
  }
  pause() {
    const { resolved: t } = this;
    if (!t) return;
    const { animation: e } = t;
    e.pause();
  }
  stop() {
    if ((this.resolver.cancel(), (this.isStopped = !0), this.state === 'idle')) return;
    (this.resolveFinishedPromise(), this.updateFinishedPromise());
    const { resolved: t } = this;
    if (!t) return;
    const { animation: e, keyframes: i, duration: r, type: s, ease: o, times: a } = t;
    if (e.playState === 'idle' || e.playState === 'finished') return;
    if (this.time) {
      const { motionValue: u, onUpdate: c, onComplete: f, element: h, ...d } = this.options,
        m = new Ja({
          ...d,
          keyframes: i,
          duration: r,
          type: s,
          ease: o,
          times: a,
          isGenerator: !0,
        }),
        p = bi(this.time);
      u.setWithVelocity(m.sample(p - $s).value, m.sample(p).value, $s);
    }
    const { onStop: l } = this.options;
    (l && l(), this.cancel());
  }
  complete() {
    const { resolved: t } = this;
    t && t.animation.finish();
  }
  cancel() {
    const { resolved: t } = this;
    t && t.animation.cancel();
  }
  static supports(t) {
    const { motionValue: e, name: i, repeatDelay: r, repeatType: s, damping: o, type: a } = t;
    if (!e || !e.owner || !(e.owner.current instanceof HTMLElement)) return !1;
    const { onUpdate: l, transformTemplate: u } = e.owner.getProps();
    return Wm() && i && jm.has(i) && !l && !u && !r && s !== 'mirror' && o !== 0 && a !== 'inertia';
  }
}
const Hm = { type: 'spring', stiffness: 500, damping: 25, restSpeed: 10 },
  Km = n => ({
    type: 'spring',
    stiffness: 550,
    damping: n === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  qm = { type: 'keyframes', duration: 0.8 },
  Zm = { type: 'keyframes', ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  Qm = (n, { keyframes: t }) =>
    t.length > 2 ? qm : Pn.has(n) ? (n.startsWith('scale') ? Km(t[1]) : Hm) : Zm;
function Jm({
  when: n,
  delay: t,
  delayChildren: e,
  staggerChildren: i,
  staggerDirection: r,
  repeat: s,
  repeatType: o,
  repeatDelay: a,
  from: l,
  elapsed: u,
  ...c
}) {
  return !!Object.keys(c).length;
}
const tl =
  (n, t, e, i = {}, r, s) =>
  o => {
    const a = Aa(i, n) || {},
      l = a.delay || i.delay || 0;
    let { elapsed: u = 0 } = i;
    u = u - bi(l);
    let c = {
      keyframes: Array.isArray(e) ? e : [null, e],
      ease: 'easeOut',
      velocity: t.getVelocity(),
      ...a,
      delay: -u,
      onUpdate: h => {
        (t.set(h), a.onUpdate && a.onUpdate(h));
      },
      onComplete: () => {
        (o(), a.onComplete && a.onComplete());
      },
      name: n,
      motionValue: t,
      element: s ? void 0 : r,
    };
    (Jm(a) || (c = { ...c, ...Qm(n, c) }),
      c.duration && (c.duration = bi(c.duration)),
      c.repeatDelay && (c.repeatDelay = bi(c.repeatDelay)),
      c.from !== void 0 && (c.keyframes[0] = c.from));
    let f = !1;
    if (
      ((c.type === !1 || (c.duration === 0 && !c.repeatDelay)) &&
        ((c.duration = 0), c.delay === 0 && (f = !0)),
      f && !s && t.get() !== void 0)
    ) {
      const h = co(c.keyframes, a);
      if (h !== void 0)
        return (
          at.update(() => {
            (c.onUpdate(h), c.onComplete());
          }),
          new wd([])
        );
    }
    return !s && ql.supports(c) ? new ql(c) : new Ja(c);
  };
function tg({ protectedKeys: n, needsAnimating: t }, e) {
  const i = n.hasOwnProperty(e) && t[e] !== !0;
  return ((t[e] = !1), i);
}
function Mf(n, t, { delay: e = 0, transitionOverride: i, type: r } = {}) {
  var s;
  let { transition: o = n.getDefaultTransition(), transitionEnd: a, ...l } = t;
  i && (o = i);
  const u = [],
    c = r && n.animationState && n.animationState.getState()[r];
  for (const f in l) {
    const h = n.getValue(f, (s = n.latestValues[f]) !== null && s !== void 0 ? s : null),
      d = l[f];
    if (d === void 0 || (c && tg(c, f))) continue;
    const m = { delay: e, ...Aa(o || {}, f) };
    let p = !1;
    if (window.MotionHandoffAnimation) {
      const _ = qc(n);
      if (_) {
        const y = window.MotionHandoffAnimation(_, f, at);
        y !== null && ((m.startTime = y), (p = !0));
      }
    }
    (Yo(n, f), h.start(tl(f, h, d, n.shouldReduceMotion && Hc.has(f) ? { type: !1 } : m, n, p)));
    const g = h.animation;
    g && u.push(g);
  }
  return (
    a &&
      Promise.all(u).then(() => {
        at.update(() => {
          a && Ep(n, a);
        });
      }),
    u
  );
}
function Zo(n, t, e = {}) {
  var i;
  const r = uo(
    n,
    t,
    e.type === 'exit'
      ? (i = n.presenceContext) === null || i === void 0
        ? void 0
        : i.custom
      : void 0
  );
  let { transition: s = n.getDefaultTransition() || {} } = r || {};
  e.transitionOverride && (s = e.transitionOverride);
  const o = r ? () => Promise.all(Mf(n, r, e)) : () => Promise.resolve(),
    a =
      n.variantChildren && n.variantChildren.size
        ? (u = 0) => {
            const { delayChildren: c = 0, staggerChildren: f, staggerDirection: h } = s;
            return eg(n, t, c + u, f, h, e);
          }
        : () => Promise.resolve(),
    { when: l } = s;
  if (l) {
    const [u, c] = l === 'beforeChildren' ? [o, a] : [a, o];
    return u().then(() => c());
  } else return Promise.all([o(), a(e.delay)]);
}
function eg(n, t, e = 0, i = 0, r = 1, s) {
  const o = [],
    a = (n.variantChildren.size - 1) * i,
    l = r === 1 ? (u = 0) => u * i : (u = 0) => a - u * i;
  return (
    Array.from(n.variantChildren)
      .sort(ig)
      .forEach((u, c) => {
        (u.notify('AnimationStart', t),
          o.push(Zo(u, t, { ...s, delay: e + l(c) }).then(() => u.notify('AnimationComplete', t))));
      }),
    Promise.all(o)
  );
}
function ig(n, t) {
  return n.sortNodePosition(t);
}
function ng(n, t, e = {}) {
  n.notify('AnimationStart', t);
  let i;
  if (Array.isArray(t)) {
    const r = t.map(s => Zo(n, s, e));
    i = Promise.all(r);
  } else if (typeof t == 'string') i = Zo(n, t, e);
  else {
    const r = typeof t == 'function' ? uo(n, t, e.custom) : t;
    i = Promise.all(Mf(n, r, e));
  }
  return i.then(() => {
    n.notify('AnimationComplete', t);
  });
}
const rg = ka.length;
function Af(n) {
  if (!n) return;
  if (!n.isControllingVariants) {
    const e = n.parent ? Af(n.parent) || {} : {};
    return (n.props.initial !== void 0 && (e.initial = n.props.initial), e);
  }
  const t = {};
  for (let e = 0; e < rg; e++) {
    const i = ka[e],
      r = n.props[i];
    (Wr(r) || r === !1) && (t[i] = r);
  }
  return t;
}
const sg = [...Ra].reverse(),
  og = Ra.length;
function ag(n) {
  return t => Promise.all(t.map(({ animation: e, options: i }) => ng(n, e, i)));
}
function lg(n) {
  let t = ag(n),
    e = Zl(),
    i = !0;
  const r = l => (u, c) => {
    var f;
    const h = uo(
      n,
      c,
      l === 'exit' ? ((f = n.presenceContext) === null || f === void 0 ? void 0 : f.custom) : void 0
    );
    if (h) {
      const { transition: d, transitionEnd: m, ...p } = h;
      u = { ...u, ...p, ...m };
    }
    return u;
  };
  function s(l) {
    t = l(n);
  }
  function o(l) {
    const { props: u } = n,
      c = Af(n.parent) || {},
      f = [],
      h = new Set();
    let d = {},
      m = 1 / 0;
    for (let g = 0; g < og; g++) {
      const _ = sg[g],
        y = e[_],
        b = u[_] !== void 0 ? u[_] : c[_],
        T = Wr(b),
        v = _ === l ? y.isActive : null;
      v === !1 && (m = g);
      let C = b === c[_] && b !== u[_] && T;
      if (
        (C && i && n.manuallyAnimateOnMount && (C = !1),
        (y.protectedKeys = { ...d }),
        (!y.isActive && v === null) || (!b && !y.prevProp) || ao(b) || typeof b == 'boolean')
      )
        continue;
      const w = ug(y.prevProp, b);
      let P = w || (_ === l && y.isActive && !C && T) || (g > m && T),
        A = !1;
      const M = Array.isArray(b) ? b : [b];
      let I = M.reduce(r(_), {});
      v === !1 && (I = {});
      const { prevResolvedValues: k = {} } = y,
        G = { ...k, ...I },
        B = E => {
          ((P = !0), h.has(E) && ((A = !0), h.delete(E)), (y.needsAnimating[E] = !0));
          const N = n.getValue(E);
          N && (N.liveStyle = !1);
        };
      for (const E in G) {
        const N = I[E],
          tt = k[E];
        if (d.hasOwnProperty(E)) continue;
        let x = !1;
        (Wo(N) && Wo(tt) ? (x = !Gc(N, tt)) : (x = N !== tt),
          x
            ? N != null
              ? B(E)
              : h.add(E)
            : N !== void 0 && h.has(E)
              ? B(E)
              : (y.protectedKeys[E] = !0));
      }
      ((y.prevProp = b),
        (y.prevResolvedValues = I),
        y.isActive && (d = { ...d, ...I }),
        i && n.blockInitialAnimation && (P = !1),
        P && (!(C && w) || A) && f.push(...M.map(E => ({ animation: E, options: { type: _ } }))));
    }
    if (h.size) {
      const g = {};
      (h.forEach(_ => {
        const y = n.getBaseTarget(_),
          b = n.getValue(_);
        (b && (b.liveStyle = !0), (g[_] = y ?? null));
      }),
        f.push({ animation: g }));
    }
    let p = !!f.length;
    return (
      i && (u.initial === !1 || u.initial === u.animate) && !n.manuallyAnimateOnMount && (p = !1),
      (i = !1),
      p ? t(f) : Promise.resolve()
    );
  }
  function a(l, u) {
    var c;
    if (e[l].isActive === u) return Promise.resolve();
    ((c = n.variantChildren) === null ||
      c === void 0 ||
      c.forEach(h => {
        var d;
        return (d = h.animationState) === null || d === void 0 ? void 0 : d.setActive(l, u);
      }),
      (e[l].isActive = u));
    const f = o(l);
    for (const h in e) e[h].protectedKeys = {};
    return f;
  }
  return {
    animateChanges: o,
    setActive: a,
    setAnimateFunction: s,
    getState: () => e,
    reset: () => {
      ((e = Zl()), (i = !0));
    },
  };
}
function ug(n, t) {
  return typeof t == 'string' ? t !== n : Array.isArray(t) ? !Gc(t, n) : !1;
}
function nn(n = !1) {
  return { isActive: n, protectedKeys: {}, needsAnimating: {}, prevResolvedValues: {} };
}
function Zl() {
  return {
    animate: nn(!0),
    whileInView: nn(),
    whileHover: nn(),
    whileTap: nn(),
    whileDrag: nn(),
    whileFocus: nn(),
    exit: nn(),
  };
}
class Ki {
  constructor(t) {
    ((this.isMounted = !1), (this.node = t));
  }
  update() {}
}
class cg extends Ki {
  constructor(t) {
    (super(t), t.animationState || (t.animationState = lg(t)));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    ao(t) && (this.unmountControls = t.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: t } = this.node.getProps(),
      { animate: e } = this.node.prevProps || {};
    t !== e && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var t;
    (this.node.animationState.reset(),
      (t = this.unmountControls) === null || t === void 0 || t.call(this));
  }
}
let fg = 0;
class hg extends Ki {
  constructor() {
    (super(...arguments), (this.id = fg++));
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: t, onExitComplete: e } = this.node.presenceContext,
      { isPresent: i } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || t === i) return;
    const r = this.node.animationState.setActive('exit', !t);
    e && !t && r.then(() => e(this.id));
  }
  mount() {
    const { register: t } = this.node.presenceContext || {};
    t && (this.unmount = t(this.id));
  }
  unmount() {}
}
const dg = { animation: { Feature: cg }, exit: { Feature: hg } };
function Xr(n, t, e, i = { passive: !0 }) {
  return (n.addEventListener(t, e, i), () => n.removeEventListener(t, e));
}
function as(n) {
  return { point: { x: n.pageX, y: n.pageY } };
}
const pg = n => t => Pc(t) && n(t, as(t));
function Cr(n, t, e, i) {
  return Xr(n, t, pg(e), i);
}
const Ql = (n, t) => Math.abs(n - t);
function mg(n, t) {
  const e = Ql(n.x, t.x),
    i = Ql(n.y, t.y);
  return Math.sqrt(e ** 2 + i ** 2);
}
class Df {
  constructor(t, e, { transformPagePoint: i, contextWindow: r, dragSnapToOrigin: s = !1 } = {}) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        const f = wo(this.lastMoveEventInfo, this.history),
          h = this.startEvent !== null,
          d = mg(f.offset, { x: 0, y: 0 }) >= 3;
        if (!h && !d) return;
        const { point: m } = f,
          { timestamp: p } = Wt;
        this.history.push({ ...m, timestamp: p });
        const { onStart: g, onMove: _ } = this.handlers;
        (h || (g && g(this.lastMoveEvent, f), (this.startEvent = this.lastMoveEvent)),
          _ && _(this.lastMoveEvent, f));
      }),
      (this.handlePointerMove = (f, h) => {
        ((this.lastMoveEvent = f),
          (this.lastMoveEventInfo = bo(h, this.transformPagePoint)),
          at.update(this.updatePoint, !0));
      }),
      (this.handlePointerUp = (f, h) => {
        this.end();
        const { onEnd: d, onSessionEnd: m, resumeAnimation: p } = this.handlers;
        if ((this.dragSnapToOrigin && p && p(), !(this.lastMoveEvent && this.lastMoveEventInfo)))
          return;
        const g = wo(
          f.type === 'pointercancel' ? this.lastMoveEventInfo : bo(h, this.transformPagePoint),
          this.history
        );
        (this.startEvent && d && d(f, g), m && m(f, g));
      }),
      !Pc(t))
    )
      return;
    ((this.dragSnapToOrigin = s),
      (this.handlers = e),
      (this.transformPagePoint = i),
      (this.contextWindow = r || window));
    const o = as(t),
      a = bo(o, this.transformPagePoint),
      { point: l } = a,
      { timestamp: u } = Wt;
    this.history = [{ ...l, timestamp: u }];
    const { onSessionStart: c } = e;
    (c && c(t, wo(a, this.history)),
      (this.removeListeners = os(
        Cr(this.contextWindow, 'pointermove', this.handlePointerMove),
        Cr(this.contextWindow, 'pointerup', this.handlePointerUp),
        Cr(this.contextWindow, 'pointercancel', this.handlePointerUp)
      )));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    (this.removeListeners && this.removeListeners(), Si(this.updatePoint));
  }
}
function bo(n, t) {
  return t ? { point: t(n.point) } : n;
}
function Jl(n, t) {
  return { x: n.x - t.x, y: n.y - t.y };
}
function wo({ point: n }, t) {
  return { point: n, delta: Jl(n, Rf(t)), offset: Jl(n, gg(t)), velocity: _g(t, 0.1) };
}
function gg(n) {
  return n[0];
}
function Rf(n) {
  return n[n.length - 1];
}
function _g(n, t) {
  if (n.length < 2) return { x: 0, y: 0 };
  let e = n.length - 1,
    i = null;
  const r = Rf(n);
  for (; e >= 0 && ((i = n[e]), !(r.timestamp - i.timestamp > bi(t)));) e--;
  if (!i) return { x: 0, y: 0 };
  const s = Ti(r.timestamp - i.timestamp);
  if (s === 0) return { x: 0, y: 0 };
  const o = { x: (r.x - i.x) / s, y: (r.y - i.y) / s };
  return (o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o);
}
const kf = 1e-4,
  yg = 1 - kf,
  vg = 1 + kf,
  Ef = 0.01,
  xg = 0 - Ef,
  Tg = 0 + Ef;
function Ve(n) {
  return n.max - n.min;
}
function bg(n, t, e) {
  return Math.abs(n - t) <= e;
}
function tu(n, t, e, i = 0.5) {
  ((n.origin = i),
    (n.originPoint = pt(t.min, t.max, n.origin)),
    (n.scale = Ve(e) / Ve(t)),
    (n.translate = pt(e.min, e.max, n.origin) - n.originPoint),
    ((n.scale >= yg && n.scale <= vg) || isNaN(n.scale)) && (n.scale = 1),
    ((n.translate >= xg && n.translate <= Tg) || isNaN(n.translate)) && (n.translate = 0));
}
function Mr(n, t, e, i) {
  (tu(n.x, t.x, e.x, i ? i.originX : void 0), tu(n.y, t.y, e.y, i ? i.originY : void 0));
}
function eu(n, t, e) {
  ((n.min = e.min + t.min), (n.max = n.min + Ve(t)));
}
function wg(n, t, e) {
  (eu(n.x, t.x, e.x), eu(n.y, t.y, e.y));
}
function iu(n, t, e) {
  ((n.min = t.min - e.min), (n.max = n.min + Ve(t)));
}
function Ar(n, t, e) {
  (iu(n.x, t.x, e.x), iu(n.y, t.y, e.y));
}
function Sg(n, { min: t, max: e }, i) {
  return (
    t !== void 0 && n < t
      ? (n = i ? pt(t, n, i.min) : Math.max(n, t))
      : e !== void 0 && n > e && (n = i ? pt(e, n, i.max) : Math.min(n, e)),
    n
  );
}
function nu(n, t, e) {
  return {
    min: t !== void 0 ? n.min + t : void 0,
    max: e !== void 0 ? n.max + e - (n.max - n.min) : void 0,
  };
}
function Pg(n, { top: t, left: e, bottom: i, right: r }) {
  return { x: nu(n.x, e, r), y: nu(n.y, t, i) };
}
function ru(n, t) {
  let e = t.min - n.min,
    i = t.max - n.max;
  return (t.max - t.min < n.max - n.min && ([e, i] = [i, e]), { min: e, max: i });
}
function Cg(n, t) {
  return { x: ru(n.x, t.x), y: ru(n.y, t.y) };
}
function Mg(n, t) {
  let e = 0.5;
  const i = Ve(n),
    r = Ve(t);
  return (
    r > i ? (e = jr(t.min, t.max - i, n.min)) : i > r && (e = jr(n.min, n.max - r, t.min)),
    Pi(0, 1, e)
  );
}
function Ag(n, t) {
  const e = {};
  return (
    t.min !== void 0 && (e.min = t.min - n.min),
    t.max !== void 0 && (e.max = t.max - n.min),
    e
  );
}
const Qo = 0.35;
function Dg(n = Qo) {
  return (
    n === !1 ? (n = 0) : n === !0 && (n = Qo),
    { x: su(n, 'left', 'right'), y: su(n, 'top', 'bottom') }
  );
}
function su(n, t, e) {
  return { min: ou(n, t), max: ou(n, e) };
}
function ou(n, t) {
  return typeof n == 'number' ? n : n[t] || 0;
}
const au = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  Bn = () => ({ x: au(), y: au() }),
  lu = () => ({ min: 0, max: 0 }),
  St = () => ({ x: lu(), y: lu() });
function Be(n) {
  return [n('x'), n('y')];
}
function Vf({ top: n, left: t, right: e, bottom: i }) {
  return { x: { min: t, max: e }, y: { min: n, max: i } };
}
function Rg({ x: n, y: t }) {
  return { top: t.min, right: n.max, bottom: t.max, left: n.min };
}
function kg(n, t) {
  if (!t) return n;
  const e = t({ x: n.left, y: n.top }),
    i = t({ x: n.right, y: n.bottom });
  return { top: e.y, left: e.x, bottom: i.y, right: i.x };
}
function So(n) {
  return n === void 0 || n === 1;
}
function Jo({ scale: n, scaleX: t, scaleY: e }) {
  return !So(n) || !So(t) || !So(e);
}
function on(n) {
  return Jo(n) || Of(n) || n.z || n.rotate || n.rotateX || n.rotateY || n.skewX || n.skewY;
}
function Of(n) {
  return uu(n.x) || uu(n.y);
}
function uu(n) {
  return n && n !== '0%';
}
function Xs(n, t, e) {
  const i = n - e,
    r = t * i;
  return e + r;
}
function cu(n, t, e, i, r) {
  return (r !== void 0 && (n = Xs(n, r, i)), Xs(n, e, i) + t);
}
function ta(n, t = 0, e = 1, i, r) {
  ((n.min = cu(n.min, t, e, i, r)), (n.max = cu(n.max, t, e, i, r)));
}
function Ff(n, { x: t, y: e }) {
  (ta(n.x, t.translate, t.scale, t.originPoint), ta(n.y, e.translate, e.scale, e.originPoint));
}
const fu = 0.999999999999,
  hu = 1.0000000000001;
function Eg(n, t, e, i = !1) {
  const r = e.length;
  if (!r) return;
  t.x = t.y = 1;
  let s, o;
  for (let a = 0; a < r; a++) {
    ((s = e[a]), (o = s.projectionDelta));
    const { visualElement: l } = s.options;
    (l && l.props.style && l.props.style.display === 'contents') ||
      (i &&
        s.options.layoutScroll &&
        s.scroll &&
        s !== s.root &&
        zn(n, { x: -s.scroll.offset.x, y: -s.scroll.offset.y }),
      o && ((t.x *= o.x.scale), (t.y *= o.y.scale), Ff(n, o)),
      i && on(s.latestValues) && zn(n, s.latestValues));
  }
  (t.x < hu && t.x > fu && (t.x = 1), t.y < hu && t.y > fu && (t.y = 1));
}
function Nn(n, t) {
  ((n.min = n.min + t), (n.max = n.max + t));
}
function du(n, t, e, i, r = 0.5) {
  const s = pt(n.min, n.max, r);
  ta(n, t, e, s, i);
}
function zn(n, t) {
  (du(n.x, t.x, t.scaleX, t.scale, t.originX), du(n.y, t.y, t.scaleY, t.scale, t.originY));
}
function Lf(n, t) {
  return Vf(kg(n.getBoundingClientRect(), t));
}
function Vg(n, t, e) {
  const i = Lf(n, e),
    { scroll: r } = t;
  return (r && (Nn(i.x, r.offset.x), Nn(i.y, r.offset.y)), i);
}
const If = ({ current: n }) => (n ? n.ownerDocument.defaultView : null),
  Og = new WeakMap();
class Fg {
  constructor(t) {
    ((this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = St()),
      (this.visualElement = t));
  }
  start(t, { snapToCursor: e = !1 } = {}) {
    const { presenceContext: i } = this.visualElement;
    if (i && i.isPresent === !1) return;
    const r = c => {
        const { dragSnapToOrigin: f } = this.getProps();
        (f ? this.pauseAnimation() : this.stopAnimation(), e && this.snapToCursor(as(c).point));
      },
      s = (c, f) => {
        const { drag: h, dragPropagation: d, onDragStart: m } = this.getProps();
        if (
          h &&
          !d &&
          (this.openDragLock && this.openDragLock(),
          (this.openDragLock = Sd(h)),
          !this.openDragLock)
        )
          return;
        ((this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          Be(g => {
            let _ = this.getAxisMotionValue(g).get() || 0;
            if (li.test(_)) {
              const { projection: y } = this.visualElement;
              if (y && y.layout) {
                const b = y.layout.layoutBox[g];
                b && (_ = Ve(b) * (parseFloat(_) / 100));
              }
            }
            this.originPoint[g] = _;
          }),
          m && at.postRender(() => m(c, f)),
          Yo(this.visualElement, 'transform'));
        const { animationState: p } = this.visualElement;
        p && p.setActive('whileDrag', !0);
      },
      o = (c, f) => {
        const {
          dragPropagation: h,
          dragDirectionLock: d,
          onDirectionLock: m,
          onDrag: p,
        } = this.getProps();
        if (!h && !this.openDragLock) return;
        const { offset: g } = f;
        if (d && this.currentDirection === null) {
          ((this.currentDirection = Lg(g)),
            this.currentDirection !== null && m && m(this.currentDirection));
          return;
        }
        (this.updateAxis('x', f.point, g),
          this.updateAxis('y', f.point, g),
          this.visualElement.render(),
          p && p(c, f));
      },
      a = (c, f) => this.stop(c, f),
      l = () =>
        Be(c => {
          var f;
          return (
            this.getAnimationState(c) === 'paused' &&
            ((f = this.getAxisMotionValue(c).animation) === null || f === void 0
              ? void 0
              : f.play())
          );
        }),
      { dragSnapToOrigin: u } = this.getProps();
    this.panSession = new Df(
      t,
      { onSessionStart: r, onStart: s, onMove: o, onSessionEnd: a, resumeAnimation: l },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: u,
        contextWindow: If(this.visualElement),
      }
    );
  }
  stop(t, e) {
    const i = this.isDragging;
    if ((this.cancel(), !i)) return;
    const { velocity: r } = e;
    this.startAnimation(r);
    const { onDragEnd: s } = this.getProps();
    s && at.postRender(() => s(t, e));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: t, animationState: e } = this.visualElement;
    (t && (t.isAnimationBlocked = !1),
      this.panSession && this.panSession.end(),
      (this.panSession = void 0));
    const { dragPropagation: i } = this.getProps();
    (!i && this.openDragLock && (this.openDragLock(), (this.openDragLock = null)),
      e && e.setActive('whileDrag', !1));
  }
  updateAxis(t, e, i) {
    const { drag: r } = this.getProps();
    if (!i || !ms(t, r, this.currentDirection)) return;
    const s = this.getAxisMotionValue(t);
    let o = this.originPoint[t] + i[t];
    (this.constraints && this.constraints[t] && (o = Sg(o, this.constraints[t], this.elastic[t])),
      s.set(o));
  }
  resolveConstraints() {
    var t;
    const { dragConstraints: e, dragElastic: i } = this.getProps(),
      r =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : (t = this.visualElement.projection) === null || t === void 0
            ? void 0
            : t.layout,
      s = this.constraints;
    (e && Ln(e)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : e && r
        ? (this.constraints = Pg(r.layoutBox, e))
        : (this.constraints = !1),
      (this.elastic = Dg(i)),
      s !== this.constraints &&
        r &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        Be(o => {
          this.constraints !== !1 &&
            this.getAxisMotionValue(o) &&
            (this.constraints[o] = Ag(r.layoutBox[o], this.constraints[o]));
        }));
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: e } = this.getProps();
    if (!t || !Ln(t)) return !1;
    const i = t.current,
      { projection: r } = this.visualElement;
    if (!r || !r.layout) return !1;
    const s = Vg(i, r.root, this.visualElement.getTransformPagePoint());
    let o = Cg(r.layout.layoutBox, s);
    if (e) {
      const a = e(Rg(o));
      ((this.hasMutatedConstraints = !!a), a && (o = Vf(a)));
    }
    return o;
  }
  startAnimation(t) {
    const {
        drag: e,
        dragMomentum: i,
        dragElastic: r,
        dragTransition: s,
        dragSnapToOrigin: o,
        onDragTransitionEnd: a,
      } = this.getProps(),
      l = this.constraints || {},
      u = Be(c => {
        if (!ms(c, e, this.currentDirection)) return;
        let f = (l && l[c]) || {};
        o && (f = { min: 0, max: 0 });
        const h = r ? 200 : 1e6,
          d = r ? 40 : 1e7,
          m = {
            type: 'inertia',
            velocity: i ? t[c] : 0,
            bounceStiffness: h,
            bounceDamping: d,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...s,
            ...f,
          };
        return this.startAxisValueAnimation(c, m);
      });
    return Promise.all(u).then(a);
  }
  startAxisValueAnimation(t, e) {
    const i = this.getAxisMotionValue(t);
    return (Yo(this.visualElement, t), i.start(tl(t, i, 0, e, this.visualElement, !1)));
  }
  stopAnimation() {
    Be(t => this.getAxisMotionValue(t).stop());
  }
  pauseAnimation() {
    Be(t => {
      var e;
      return (e = this.getAxisMotionValue(t).animation) === null || e === void 0
        ? void 0
        : e.pause();
    });
  }
  getAnimationState(t) {
    var e;
    return (e = this.getAxisMotionValue(t).animation) === null || e === void 0 ? void 0 : e.state;
  }
  getAxisMotionValue(t) {
    const e = `_drag${t.toUpperCase()}`,
      i = this.visualElement.getProps(),
      r = i[e];
    return r || this.visualElement.getValue(t, (i.initial ? i.initial[t] : void 0) || 0);
  }
  snapToCursor(t) {
    Be(e => {
      const { drag: i } = this.getProps();
      if (!ms(e, i, this.currentDirection)) return;
      const { projection: r } = this.visualElement,
        s = this.getAxisMotionValue(e);
      if (r && r.layout) {
        const { min: o, max: a } = r.layout.layoutBox[e];
        s.set(t[e] - pt(o, a, 0.5));
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: t, dragConstraints: e } = this.getProps(),
      { projection: i } = this.visualElement;
    if (!Ln(e) || !i || !this.constraints) return;
    this.stopAnimation();
    const r = { x: 0, y: 0 };
    Be(o => {
      const a = this.getAxisMotionValue(o);
      if (a && this.constraints !== !1) {
        const l = a.get();
        r[o] = Mg({ min: l, max: l }, this.constraints[o]);
      }
    });
    const { transformTemplate: s } = this.visualElement.getProps();
    ((this.visualElement.current.style.transform = s ? s({}, '') : 'none'),
      i.root && i.root.updateScroll(),
      i.updateLayout(),
      this.resolveConstraints(),
      Be(o => {
        if (!ms(o, t, null)) return;
        const a = this.getAxisMotionValue(o),
          { min: l, max: u } = this.constraints[o];
        a.set(pt(l, u, r[o]));
      }));
  }
  addListeners() {
    if (!this.visualElement.current) return;
    Og.set(this.visualElement, this);
    const t = this.visualElement.current,
      e = Cr(t, 'pointerdown', l => {
        const { drag: u, dragListener: c = !0 } = this.getProps();
        u && c && this.start(l);
      }),
      i = () => {
        const { dragConstraints: l } = this.getProps();
        Ln(l) && l.current && (this.constraints = this.resolveRefConstraints());
      },
      { projection: r } = this.visualElement,
      s = r.addEventListener('measure', i);
    (r && !r.layout && (r.root && r.root.updateScroll(), r.updateLayout()), at.read(i));
    const o = Xr(window, 'resize', () => this.scalePositionWithinConstraints()),
      a = r.addEventListener('didUpdate', ({ delta: l, hasLayoutChanged: u }) => {
        this.isDragging &&
          u &&
          (Be(c => {
            const f = this.getAxisMotionValue(c);
            f && ((this.originPoint[c] += l[c].translate), f.set(f.get() + l[c].translate));
          }),
          this.visualElement.render());
      });
    return () => {
      (o(), e(), s(), a && a());
    };
  }
  getProps() {
    const t = this.visualElement.getProps(),
      {
        drag: e = !1,
        dragDirectionLock: i = !1,
        dragPropagation: r = !1,
        dragConstraints: s = !1,
        dragElastic: o = Qo,
        dragMomentum: a = !0,
      } = t;
    return {
      ...t,
      drag: e,
      dragDirectionLock: i,
      dragPropagation: r,
      dragConstraints: s,
      dragElastic: o,
      dragMomentum: a,
    };
  }
}
function ms(n, t, e) {
  return (t === !0 || t === n) && (e === null || e === n);
}
function Lg(n, t = 10) {
  let e = null;
  return (Math.abs(n.y) > t ? (e = 'y') : Math.abs(n.x) > t && (e = 'x'), e);
}
class Ig extends Ki {
  constructor(t) {
    (super(t),
      (this.removeGroupControls = Ye),
      (this.removeListeners = Ye),
      (this.controls = new Fg(t)));
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    (t && (this.removeGroupControls = t.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || Ye));
  }
  unmount() {
    (this.removeGroupControls(), this.removeListeners());
  }
}
const pu = n => (t, e) => {
  n && at.postRender(() => n(t, e));
};
class Bg extends Ki {
  constructor() {
    (super(...arguments), (this.removePointerDownListener = Ye));
  }
  onPointerDown(t) {
    this.session = new Df(t, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: If(this.node),
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: t, onPanStart: e, onPan: i, onPanEnd: r } = this.node.getProps();
    return {
      onSessionStart: pu(t),
      onStart: pu(e),
      onMove: i,
      onEnd: (s, o) => {
        (delete this.session, r && at.postRender(() => r(s, o)));
      },
    };
  }
  mount() {
    this.removePointerDownListener = Cr(this.node.current, 'pointerdown', t =>
      this.onPointerDown(t)
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    (this.removePointerDownListener(), this.session && this.session.end());
  }
}
const ks = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
function mu(n, t) {
  return t.max === t.min ? 0 : (n / (t.max - t.min)) * 100;
}
const dr = {
    correct: (n, t) => {
      if (!t.target) return n;
      if (typeof n == 'string')
        if (F.test(n)) n = parseFloat(n);
        else return n;
      const e = mu(n, t.target.x),
        i = mu(n, t.target.y);
      return `${e}% ${i}%`;
    },
  },
  Ng = {
    correct: (n, { treeScale: t, projectionDelta: e }) => {
      const i = n,
        r = Yi.parse(n);
      if (r.length > 5) return i;
      const s = Yi.createTransformer(n),
        o = typeof r[0] != 'number' ? 1 : 0,
        a = e.x.scale * t.x,
        l = e.y.scale * t.y;
      ((r[0 + o] /= a), (r[1 + o] /= l));
      const u = pt(a, l, 0.5);
      return (
        typeof r[2 + o] == 'number' && (r[2 + o] /= u),
        typeof r[3 + o] == 'number' && (r[3 + o] /= u),
        s(r)
      );
    },
  };
class zg extends D.Component {
  componentDidMount() {
    const { visualElement: t, layoutGroup: e, switchLayoutGroup: i, layoutId: r } = this.props,
      { projection: s } = t;
    (yp(jg),
      s &&
        (e.group && e.group.add(s),
        i && i.register && r && i.register(s),
        s.root.didUpdate(),
        s.addEventListener('animationComplete', () => {
          this.safeToRemove();
        }),
        s.setOptions({ ...s.options, onExitComplete: () => this.safeToRemove() })),
      (ks.hasEverUpdated = !0));
  }
  getSnapshotBeforeUpdate(t) {
    const { layoutDependency: e, visualElement: i, drag: r, isPresent: s } = this.props,
      o = i.projection;
    return (
      o &&
        ((o.isPresent = s),
        r || t.layoutDependency !== e || e === void 0 ? o.willUpdate() : this.safeToRemove(),
        t.isPresent !== s &&
          (s
            ? o.promote()
            : o.relegate() ||
              at.postRender(() => {
                const a = o.getStack();
                (!a || !a.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { projection: t } = this.props.visualElement;
    t &&
      (t.root.didUpdate(),
      Va.postRender(() => {
        !t.currentAnimation && t.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const { visualElement: t, layoutGroup: e, switchLayoutGroup: i } = this.props,
      { projection: r } = t;
    r &&
      (r.scheduleCheckAfterUnmount(),
      e && e.group && e.group.remove(r),
      i && i.deregister && i.deregister(r));
  }
  safeToRemove() {
    const { safeToRemove: t } = this.props;
    t && t();
  }
  render() {
    return null;
  }
}
function Bf(n) {
  const [t, e] = Cc(),
    i = D.useContext(Ur);
  return Je.jsx(zg, {
    ...n,
    layoutGroup: i,
    switchLayoutGroup: D.useContext(Oc),
    isPresent: t,
    safeToRemove: e,
  });
}
const jg = {
  borderRadius: {
    ...dr,
    applyTo: [
      'borderTopLeftRadius',
      'borderTopRightRadius',
      'borderBottomLeftRadius',
      'borderBottomRightRadius',
    ],
  },
  borderTopLeftRadius: dr,
  borderTopRightRadius: dr,
  borderBottomLeftRadius: dr,
  borderBottomRightRadius: dr,
  boxShadow: Ng,
};
function Ug(n, t, e) {
  const i = Bt(n) ? n : Jn(n);
  return (i.start(tl('', i, t, e)), i.animation);
}
function Wg(n) {
  return n instanceof SVGElement && n.tagName !== 'svg';
}
const Yg = (n, t) => n.depth - t.depth;
class $g {
  constructor() {
    ((this.children = []), (this.isDirty = !1));
  }
  add(t) {
    (Wa(this.children, t), (this.isDirty = !0));
  }
  remove(t) {
    (Ya(this.children, t), (this.isDirty = !0));
  }
  forEach(t) {
    (this.isDirty && this.children.sort(Yg), (this.isDirty = !1), this.children.forEach(t));
  }
}
function Xg(n, t) {
  const e = ui.now(),
    i = ({ timestamp: r }) => {
      const s = r - e;
      s >= t && (Si(i), n(s - t));
    };
  return (at.read(i, !0), () => Si(i));
}
const Nf = ['TopLeft', 'TopRight', 'BottomLeft', 'BottomRight'],
  Gg = Nf.length,
  gu = n => (typeof n == 'string' ? parseFloat(n) : n),
  _u = n => typeof n == 'number' || F.test(n);
function Hg(n, t, e, i, r, s) {
  r
    ? ((n.opacity = pt(0, e.opacity !== void 0 ? e.opacity : 1, Kg(i))),
      (n.opacityExit = pt(t.opacity !== void 0 ? t.opacity : 1, 0, qg(i))))
    : s &&
      (n.opacity = pt(
        t.opacity !== void 0 ? t.opacity : 1,
        e.opacity !== void 0 ? e.opacity : 1,
        i
      ));
  for (let o = 0; o < Gg; o++) {
    const a = `border${Nf[o]}Radius`;
    let l = yu(t, a),
      u = yu(e, a);
    if (l === void 0 && u === void 0) continue;
    (l || (l = 0),
      u || (u = 0),
      l === 0 || u === 0 || _u(l) === _u(u)
        ? ((n[a] = Math.max(pt(gu(l), gu(u), i), 0)), (li.test(u) || li.test(l)) && (n[a] += '%'))
        : (n[a] = u));
  }
  (t.rotate || e.rotate) && (n.rotate = pt(t.rotate || 0, e.rotate || 0, i));
}
function yu(n, t) {
  return n[t] !== void 0 ? n[t] : n.borderRadius;
}
const Kg = zf(0, 0.5, rf),
  qg = zf(0.5, 0.95, Ye);
function zf(n, t, e) {
  return i => (i < n ? 0 : i > t ? 1 : e(jr(n, t, i)));
}
function vu(n, t) {
  ((n.min = t.min), (n.max = t.max));
}
function Ie(n, t) {
  (vu(n.x, t.x), vu(n.y, t.y));
}
function xu(n, t) {
  ((n.translate = t.translate),
    (n.scale = t.scale),
    (n.originPoint = t.originPoint),
    (n.origin = t.origin));
}
function Tu(n, t, e, i, r) {
  return ((n -= t), (n = Xs(n, 1 / e, i)), r !== void 0 && (n = Xs(n, 1 / r, i)), n);
}
function Zg(n, t = 0, e = 1, i = 0.5, r, s = n, o = n) {
  if (
    (li.test(t) && ((t = parseFloat(t)), (t = pt(o.min, o.max, t / 100) - o.min)),
    typeof t != 'number')
  )
    return;
  let a = pt(s.min, s.max, i);
  (n === s && (a -= t), (n.min = Tu(n.min, t, e, a, r)), (n.max = Tu(n.max, t, e, a, r)));
}
function bu(n, t, [e, i, r], s, o) {
  Zg(n, t[e], t[i], t[r], t.scale, s, o);
}
const Qg = ['x', 'scaleX', 'originX'],
  Jg = ['y', 'scaleY', 'originY'];
function wu(n, t, e, i) {
  (bu(n.x, t, Qg, e ? e.x : void 0, i ? i.x : void 0),
    bu(n.y, t, Jg, e ? e.y : void 0, i ? i.y : void 0));
}
function Su(n) {
  return n.translate === 0 && n.scale === 1;
}
function jf(n) {
  return Su(n.x) && Su(n.y);
}
function Pu(n, t) {
  return n.min === t.min && n.max === t.max;
}
function t_(n, t) {
  return Pu(n.x, t.x) && Pu(n.y, t.y);
}
function Cu(n, t) {
  return Math.round(n.min) === Math.round(t.min) && Math.round(n.max) === Math.round(t.max);
}
function Uf(n, t) {
  return Cu(n.x, t.x) && Cu(n.y, t.y);
}
function Mu(n) {
  return Ve(n.x) / Ve(n.y);
}
function Au(n, t) {
  return n.translate === t.translate && n.scale === t.scale && n.originPoint === t.originPoint;
}
class e_ {
  constructor() {
    this.members = [];
  }
  add(t) {
    (Wa(this.members, t), t.scheduleRender());
  }
  remove(t) {
    if ((Ya(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead)) {
      const e = this.members[this.members.length - 1];
      e && this.promote(e);
    }
  }
  relegate(t) {
    const e = this.members.findIndex(r => t === r);
    if (e === 0) return !1;
    let i;
    for (let r = e; r >= 0; r--) {
      const s = this.members[r];
      if (s.isPresent !== !1) {
        i = s;
        break;
      }
    }
    return i ? (this.promote(i), !0) : !1;
  }
  promote(t, e) {
    const i = this.lead;
    if (t !== i && ((this.prevLead = i), (this.lead = t), t.show(), i)) {
      (i.instance && i.scheduleRender(),
        t.scheduleRender(),
        (t.resumeFrom = i),
        e && (t.resumeFrom.preserveOpacity = !0),
        i.snapshot &&
          ((t.snapshot = i.snapshot),
          (t.snapshot.latestValues = i.animationValues || i.latestValues)),
        t.root && t.root.isUpdating && (t.isLayoutDirty = !0));
      const { crossfade: r } = t.options;
      r === !1 && i.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach(t => {
      const { options: e, resumingFrom: i } = t;
      (e.onExitComplete && e.onExitComplete(),
        i && i.options.onExitComplete && i.options.onExitComplete());
    });
  }
  scheduleRender() {
    this.members.forEach(t => {
      t.instance && t.scheduleRender(!1);
    });
  }
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
function i_(n, t, e) {
  let i = '';
  const r = n.x.translate / t.x,
    s = n.y.translate / t.y,
    o = (e == null ? void 0 : e.z) || 0;
  if (
    ((r || s || o) && (i = `translate3d(${r}px, ${s}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (i += `scale(${1 / t.x}, ${1 / t.y}) `),
    e)
  ) {
    const { transformPerspective: u, rotate: c, rotateX: f, rotateY: h, skewX: d, skewY: m } = e;
    (u && (i = `perspective(${u}px) ${i}`),
      c && (i += `rotate(${c}deg) `),
      f && (i += `rotateX(${f}deg) `),
      h && (i += `rotateY(${h}deg) `),
      d && (i += `skewX(${d}deg) `),
      m && (i += `skewY(${m}deg) `));
  }
  const a = n.x.scale * t.x,
    l = n.y.scale * t.y;
  return ((a !== 1 || l !== 1) && (i += `scale(${a}, ${l})`), i || 'none');
}
const an = {
    type: 'projectionFrame',
    totalNodes: 0,
    resolvedTargetDeltas: 0,
    recalculatedProjection: 0,
  },
  _r = typeof window < 'u' && window.MotionDebug !== void 0,
  Po = ['', 'X', 'Y', 'Z'],
  n_ = { visibility: 'hidden' },
  Du = 1e3;
let r_ = 0;
function Co(n, t, e, i) {
  const { latestValues: r } = t;
  r[n] && ((e[n] = r[n]), t.setStaticValue(n, 0), i && (i[n] = 0));
}
function Wf(n) {
  if (((n.hasCheckedOptimisedAppear = !0), n.root === n)) return;
  const { visualElement: t } = n.options;
  if (!t) return;
  const e = qc(t);
  if (window.MotionHasOptimisedAnimation(e, 'transform')) {
    const { layout: r, layoutId: s } = n.options;
    window.MotionCancelOptimisedAnimation(e, 'transform', at, !(r || s));
  }
  const { parent: i } = n;
  i && !i.hasCheckedOptimisedAppear && Wf(i);
}
function Yf({
  attachResizeListener: n,
  defaultParent: t,
  measureScroll: e,
  checkIsScrollRoot: i,
  resetTransform: r,
}) {
  return class {
    constructor(o = {}, a = t == null ? void 0 : t()) {
      ((this.id = r_++),
        (this.animationId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          ((this.projectionUpdateScheduled = !1),
            _r && (an.totalNodes = an.resolvedTargetDeltas = an.recalculatedProjection = 0),
            this.nodes.forEach(a_),
            this.nodes.forEach(h_),
            this.nodes.forEach(d_),
            this.nodes.forEach(l_),
            _r && window.MotionDebug.record(an));
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = o),
        (this.root = a ? a.root || a : this),
        (this.path = a ? [...a.path, a] : []),
        (this.parent = a),
        (this.depth = a ? a.depth + 1 : 0));
      for (let l = 0; l < this.path.length; l++) this.path[l].shouldResetTransform = !0;
      this.root === this && (this.nodes = new $g());
    }
    addEventListener(o, a) {
      return (
        this.eventHandlers.has(o) || this.eventHandlers.set(o, new $a()),
        this.eventHandlers.get(o).add(a)
      );
    }
    notifyListeners(o, ...a) {
      const l = this.eventHandlers.get(o);
      l && l.notify(...a);
    }
    hasListeners(o) {
      return this.eventHandlers.has(o);
    }
    mount(o, a = this.root.hasTreeAnimated) {
      if (this.instance) return;
      ((this.isSVG = Wg(o)), (this.instance = o));
      const { layoutId: l, layout: u, visualElement: c } = this.options;
      if (
        (c && !c.current && c.mount(o),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        a && (u || l) && (this.isLayoutDirty = !0),
        n)
      ) {
        let f;
        const h = () => (this.root.updateBlockedByResize = !1);
        n(o, () => {
          ((this.root.updateBlockedByResize = !0),
            f && f(),
            (f = Xg(h, 250)),
            ks.hasAnimatedSinceResize &&
              ((ks.hasAnimatedSinceResize = !1), this.nodes.forEach(ku)));
        });
      }
      (l && this.root.registerSharedNode(l, this),
        this.options.animate !== !1 &&
          c &&
          (l || u) &&
          this.addEventListener(
            'didUpdate',
            ({ delta: f, hasLayoutChanged: h, hasRelativeTargetChanged: d, layout: m }) => {
              if (this.isTreeAnimationBlocked()) {
                ((this.target = void 0), (this.relativeTarget = void 0));
                return;
              }
              const p = this.options.transition || c.getDefaultTransition() || y_,
                { onLayoutAnimationStart: g, onLayoutAnimationComplete: _ } = c.getProps(),
                y = !this.targetLayout || !Uf(this.targetLayout, m) || d,
                b = !h && d;
              if (
                this.options.layoutRoot ||
                (this.resumeFrom && this.resumeFrom.instance) ||
                b ||
                (h && (y || !this.currentAnimation))
              ) {
                (this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0)),
                  this.setAnimationOrigin(f, b));
                const T = { ...Aa(p, 'layout'), onPlay: g, onComplete: _ };
                ((c.shouldReduceMotion || this.options.layoutRoot) &&
                  ((T.delay = 0), (T.type = !1)),
                  this.startAnimation(T));
              } else
                (h || ku(this),
                  this.isLead() && this.options.onExitComplete && this.options.onExitComplete());
              this.targetLayout = m;
            }
          ));
    }
    unmount() {
      (this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this));
      const o = this.getStack();
      (o && o.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        Si(this.updateProjection));
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || (this.parent && this.parent.isTreeAnimationBlocked()) || !1;
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0), this.nodes && this.nodes.forEach(p_), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: o } = this.options;
      return o && o.getProps().transformTemplate;
    }
    willUpdate(o = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Wf(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let c = 0; c < this.path.length; c++) {
        const f = this.path[c];
        ((f.shouldResetTransform = !0),
          f.updateScroll('snapshot'),
          f.options.layoutRoot && f.willUpdate(!1));
      }
      const { layoutId: a, layout: l } = this.options;
      if (a === void 0 && !l) return;
      const u = this.getTransformTemplate();
      ((this.prevTransformTemplateValue = u ? u(this.latestValues, '') : void 0),
        this.updateSnapshot(),
        o && this.notifyListeners('willUpdate'));
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        (this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(Ru));
        return;
      }
      (this.isUpdating || this.nodes.forEach(c_),
        (this.isUpdating = !1),
        this.nodes.forEach(f_),
        this.nodes.forEach(s_),
        this.nodes.forEach(o_),
        this.clearAllSnapshots());
      const a = ui.now();
      ((Wt.delta = Pi(0, 1e3 / 60, a - Wt.timestamp)),
        (Wt.timestamp = a),
        (Wt.isProcessing = !0),
        _o.update.process(Wt),
        _o.preRender.process(Wt),
        _o.render.process(Wt),
        (Wt.isProcessing = !1));
    }
    didUpdate() {
      this.updateScheduled || ((this.updateScheduled = !0), Va.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      (this.nodes.forEach(u_), this.sharedNodes.forEach(m_));
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0), at.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      at.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure());
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let l = 0; l < this.path.length; l++) this.path[l].updateScroll();
      const o = this.layout;
      ((this.layout = this.measure(!1)),
        (this.layoutCorrected = St()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners('measure', this.layout.layoutBox));
      const { visualElement: a } = this.options;
      a && a.notify('LayoutMeasure', this.layout.layoutBox, o ? o.layoutBox : void 0);
    }
    updateScroll(o = 'measure') {
      let a = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === o &&
          (a = !1),
        a)
      ) {
        const l = i(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: o,
          isRoot: l,
          offset: e(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : l,
        };
      }
    }
    resetTransform() {
      if (!r) return;
      const o = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
        a = this.projectionDelta && !jf(this.projectionDelta),
        l = this.getTransformTemplate(),
        u = l ? l(this.latestValues, '') : void 0,
        c = u !== this.prevTransformTemplateValue;
      o &&
        (a || on(this.latestValues) || c) &&
        (r(this.instance, u), (this.shouldResetTransform = !1), this.scheduleRender());
    }
    measure(o = !0) {
      const a = this.measurePageBox();
      let l = this.removeElementScroll(a);
      return (
        o && (l = this.removeTransform(l)),
        v_(l),
        {
          animationId: this.root.animationId,
          measuredBox: a,
          layoutBox: l,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      var o;
      const { visualElement: a } = this.options;
      if (!a) return St();
      const l = a.measureViewportBox();
      if (!(
        ((o = this.scroll) === null || o === void 0 ? void 0 : o.wasRoot) || this.path.some(x_)
      )) {
        const { scroll: c } = this.root;
        c && (Nn(l.x, c.offset.x), Nn(l.y, c.offset.y));
      }
      return l;
    }
    removeElementScroll(o) {
      var a;
      const l = St();
      if ((Ie(l, o), !((a = this.scroll) === null || a === void 0) && a.wasRoot)) return l;
      for (let u = 0; u < this.path.length; u++) {
        const c = this.path[u],
          { scroll: f, options: h } = c;
        c !== this.root &&
          f &&
          h.layoutScroll &&
          (f.wasRoot && Ie(l, o), Nn(l.x, f.offset.x), Nn(l.y, f.offset.y));
      }
      return l;
    }
    applyTransform(o, a = !1) {
      const l = St();
      Ie(l, o);
      for (let u = 0; u < this.path.length; u++) {
        const c = this.path[u];
        (!a &&
          c.options.layoutScroll &&
          c.scroll &&
          c !== c.root &&
          zn(l, { x: -c.scroll.offset.x, y: -c.scroll.offset.y }),
          on(c.latestValues) && zn(l, c.latestValues));
      }
      return (on(this.latestValues) && zn(l, this.latestValues), l);
    }
    removeTransform(o) {
      const a = St();
      Ie(a, o);
      for (let l = 0; l < this.path.length; l++) {
        const u = this.path[l];
        if (!u.instance || !on(u.latestValues)) continue;
        Jo(u.latestValues) && u.updateSnapshot();
        const c = St(),
          f = u.measurePageBox();
        (Ie(c, f), wu(a, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, c));
      }
      return (on(this.latestValues) && wu(a, this.latestValues), a);
    }
    setTargetDelta(o) {
      ((this.targetDelta = o), this.root.scheduleUpdateProjection(), (this.isProjectionDirty = !0));
    }
    setOptions(o) {
      this.options = {
        ...this.options,
        ...o,
        crossfade: o.crossfade !== void 0 ? o.crossfade : !0,
      };
    }
    clearMeasurements() {
      ((this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1));
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== Wt.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(o = !1) {
      var a;
      const l = this.getLead();
      (this.isProjectionDirty || (this.isProjectionDirty = l.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = l.isTransformDirty),
        this.isSharedProjectionDirty || (this.isSharedProjectionDirty = l.isSharedProjectionDirty));
      const u = !!this.resumingFrom || this !== l;
      if (!(
        o ||
        (u && this.isSharedProjectionDirty) ||
        this.isProjectionDirty ||
        (!((a = this.parent) === null || a === void 0) && a.isProjectionDirty) ||
        this.attemptToResolveRelativeTarget ||
        this.root.updateBlockedByResize
      ))
        return;
      const { layout: f, layoutId: h } = this.options;
      if (!(!this.layout || !(f || h))) {
        if (
          ((this.resolvedRelativeTargetAt = Wt.timestamp),
          !this.targetDelta && !this.relativeTarget)
        ) {
          const d = this.getClosestProjectingParent();
          d && d.layout && this.animationProgress !== 1
            ? ((this.relativeParent = d),
              this.forceRelativeParentToResolveTarget(),
              (this.relativeTarget = St()),
              (this.relativeTargetOrigin = St()),
              Ar(this.relativeTargetOrigin, this.layout.layoutBox, d.layout.layoutBox),
              Ie(this.relativeTarget, this.relativeTargetOrigin))
            : (this.relativeParent = this.relativeTarget = void 0);
        }
        if (!(!this.relativeTarget && !this.targetDelta)) {
          if (
            (this.target || ((this.target = St()), (this.targetWithTransforms = St())),
            this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.relativeParent &&
            this.relativeParent.target
              ? (this.forceRelativeParentToResolveTarget(),
                wg(this.target, this.relativeTarget, this.relativeParent.target))
              : this.targetDelta
                ? (this.resumingFrom
                    ? (this.target = this.applyTransform(this.layout.layoutBox))
                    : Ie(this.target, this.layout.layoutBox),
                  Ff(this.target, this.targetDelta))
                : Ie(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget)
          ) {
            this.attemptToResolveRelativeTarget = !1;
            const d = this.getClosestProjectingParent();
            d &&
            !!d.resumingFrom == !!this.resumingFrom &&
            !d.options.layoutScroll &&
            d.target &&
            this.animationProgress !== 1
              ? ((this.relativeParent = d),
                this.forceRelativeParentToResolveTarget(),
                (this.relativeTarget = St()),
                (this.relativeTargetOrigin = St()),
                Ar(this.relativeTargetOrigin, this.target, d.target),
                Ie(this.relativeTarget, this.relativeTargetOrigin))
              : (this.relativeParent = this.relativeTarget = void 0);
          }
          _r && an.resolvedTargetDeltas++;
        }
      }
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Jo(this.parent.latestValues) || Of(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    calcProjection() {
      var o;
      const a = this.getLead(),
        l = !!this.resumingFrom || this !== a;
      let u = !0;
      if (
        ((this.isProjectionDirty ||
          (!((o = this.parent) === null || o === void 0) && o.isProjectionDirty)) &&
          (u = !1),
        l && (this.isSharedProjectionDirty || this.isTransformDirty) && (u = !1),
        this.resolvedRelativeTargetAt === Wt.timestamp && (u = !1),
        u)
      )
        return;
      const { layout: c, layoutId: f } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(c || f))
      )
        return;
      Ie(this.layoutCorrected, this.layout.layoutBox);
      const h = this.treeScale.x,
        d = this.treeScale.y;
      (Eg(this.layoutCorrected, this.treeScale, this.path, l),
        a.layout &&
          !a.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((a.target = a.layout.layoutBox), (a.targetWithTransforms = St())));
      const { target: m } = a;
      if (!m) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      (!this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (xu(this.prevProjectionDelta.x, this.projectionDelta.x),
          xu(this.prevProjectionDelta.y, this.projectionDelta.y)),
        Mr(this.projectionDelta, this.layoutCorrected, m, this.latestValues),
        (this.treeScale.x !== h ||
          this.treeScale.y !== d ||
          !Au(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !Au(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners('projectionUpdate', m)),
        _r && an.recalculatedProjection++);
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(o = !0) {
      var a;
      if (((a = this.options.visualElement) === null || a === void 0 || a.scheduleRender(), o)) {
        const l = this.getStack();
        l && l.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      ((this.prevProjectionDelta = Bn()),
        (this.projectionDelta = Bn()),
        (this.projectionDeltaWithTransform = Bn()));
    }
    setAnimationOrigin(o, a = !1) {
      const l = this.snapshot,
        u = l ? l.latestValues : {},
        c = { ...this.latestValues },
        f = Bn();
      ((!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !a));
      const h = St(),
        d = l ? l.source : void 0,
        m = this.layout ? this.layout.source : void 0,
        p = d !== m,
        g = this.getStack(),
        _ = !g || g.members.length <= 1,
        y = !!(p && !_ && this.options.crossfade === !0 && !this.path.some(__));
      this.animationProgress = 0;
      let b;
      ((this.mixTargetDelta = T => {
        const v = T / 1e3;
        (Eu(f.x, o.x, v),
          Eu(f.y, o.y, v),
          this.setTargetDelta(f),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (Ar(h, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
            g_(this.relativeTarget, this.relativeTargetOrigin, h, v),
            b && t_(this.relativeTarget, b) && (this.isProjectionDirty = !1),
            b || (b = St()),
            Ie(b, this.relativeTarget)),
          p && ((this.animationValues = c), Hg(c, u, this.latestValues, v, y, _)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = v));
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
    }
    startAnimation(o) {
      (this.notifyListeners('animationStart'),
        this.currentAnimation && this.currentAnimation.stop(),
        this.resumingFrom &&
          this.resumingFrom.currentAnimation &&
          this.resumingFrom.currentAnimation.stop(),
        this.pendingAnimation && (Si(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = at.update(() => {
          ((ks.hasAnimatedSinceResize = !0),
            (this.currentAnimation = Ug(0, Du, {
              ...o,
              onUpdate: a => {
                (this.mixTargetDelta(a), o.onUpdate && o.onUpdate(a));
              },
              onComplete: () => {
                (o.onComplete && o.onComplete(), this.completeAnimation());
              },
            })),
            this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0));
        })));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const o = this.getStack();
      (o && o.exitAnimationComplete(),
        (this.resumingFrom = this.currentAnimation = this.animationValues = void 0),
        this.notifyListeners('animationComplete'));
    }
    finishAnimation() {
      (this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(Du), this.currentAnimation.stop()),
        this.completeAnimation());
    }
    applyTransformsToTarget() {
      const o = this.getLead();
      let { targetWithTransforms: a, target: l, layout: u, latestValues: c } = o;
      if (!(!a || !l || !u)) {
        if (
          this !== o &&
          this.layout &&
          u &&
          $f(this.options.animationType, this.layout.layoutBox, u.layoutBox)
        ) {
          l = this.target || St();
          const f = Ve(this.layout.layoutBox.x);
          ((l.x.min = o.target.x.min), (l.x.max = l.x.min + f));
          const h = Ve(this.layout.layoutBox.y);
          ((l.y.min = o.target.y.min), (l.y.max = l.y.min + h));
        }
        (Ie(a, l), zn(a, c), Mr(this.projectionDeltaWithTransform, this.layoutCorrected, a, c));
      }
    }
    registerSharedNode(o, a) {
      (this.sharedNodes.has(o) || this.sharedNodes.set(o, new e_()),
        this.sharedNodes.get(o).add(a));
      const u = a.options.initialPromotionConfig;
      a.promote({
        transition: u ? u.transition : void 0,
        preserveFollowOpacity:
          u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(a) : void 0,
      });
    }
    isLead() {
      const o = this.getStack();
      return o ? o.lead === this : !0;
    }
    getLead() {
      var o;
      const { layoutId: a } = this.options;
      return a ? ((o = this.getStack()) === null || o === void 0 ? void 0 : o.lead) || this : this;
    }
    getPrevLead() {
      var o;
      const { layoutId: a } = this.options;
      return a ? ((o = this.getStack()) === null || o === void 0 ? void 0 : o.prevLead) : void 0;
    }
    getStack() {
      const { layoutId: o } = this.options;
      if (o) return this.root.sharedNodes.get(o);
    }
    promote({ needsReset: o, transition: a, preserveFollowOpacity: l } = {}) {
      const u = this.getStack();
      (u && u.promote(this, l),
        o && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        a && this.setOptions({ transition: a }));
    }
    relegate() {
      const o = this.getStack();
      return o ? o.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: o } = this.options;
      if (!o) return;
      let a = !1;
      const { latestValues: l } = o;
      if (
        ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0),
        !a)
      )
        return;
      const u = {};
      l.z && Co('z', o, u, this.animationValues);
      for (let c = 0; c < Po.length; c++)
        (Co(`rotate${Po[c]}`, o, u, this.animationValues),
          Co(`skew${Po[c]}`, o, u, this.animationValues));
      o.render();
      for (const c in u)
        (o.setStaticValue(c, u[c]), this.animationValues && (this.animationValues[c] = u[c]));
      o.scheduleRender();
    }
    getProjectionStyles(o) {
      var a, l;
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) return n_;
      const u = { visibility: '' },
        c = this.getTransformTemplate();
      if (this.needsReset)
        return (
          (this.needsReset = !1),
          (u.opacity = ''),
          (u.pointerEvents = Ds(o == null ? void 0 : o.pointerEvents) || ''),
          (u.transform = c ? c(this.latestValues, '') : 'none'),
          u
        );
      const f = this.getLead();
      if (!this.projectionDelta || !this.layout || !f.target) {
        const p = {};
        return (
          this.options.layoutId &&
            ((p.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1),
            (p.pointerEvents = Ds(o == null ? void 0 : o.pointerEvents) || '')),
          this.hasProjected &&
            !on(this.latestValues) &&
            ((p.transform = c ? c({}, '') : 'none'), (this.hasProjected = !1)),
          p
        );
      }
      const h = f.animationValues || f.latestValues;
      (this.applyTransformsToTarget(),
        (u.transform = i_(this.projectionDeltaWithTransform, this.treeScale, h)),
        c && (u.transform = c(h, u.transform)));
      const { x: d, y: m } = this.projectionDelta;
      ((u.transformOrigin = `${d.origin * 100}% ${m.origin * 100}% 0`),
        f.animationValues
          ? (u.opacity =
              f === this
                ? (l = (a = h.opacity) !== null && a !== void 0 ? a : this.latestValues.opacity) !==
                    null && l !== void 0
                  ? l
                  : 1
                : this.preserveOpacity
                  ? this.latestValues.opacity
                  : h.opacityExit)
          : (u.opacity =
              f === this
                ? h.opacity !== void 0
                  ? h.opacity
                  : ''
                : h.opacityExit !== void 0
                  ? h.opacityExit
                  : 0));
      for (const p in Us) {
        if (h[p] === void 0) continue;
        const { correct: g, applyTo: _ } = Us[p],
          y = u.transform === 'none' ? h[p] : g(h[p], f);
        if (_) {
          const b = _.length;
          for (let T = 0; T < b; T++) u[_[T]] = y;
        } else u[p] = y;
      }
      return (
        this.options.layoutId &&
          (u.pointerEvents = f === this ? Ds(o == null ? void 0 : o.pointerEvents) || '' : 'none'),
        u
      );
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      (this.root.nodes.forEach(o => {
        var a;
        return (a = o.currentAnimation) === null || a === void 0 ? void 0 : a.stop();
      }),
        this.root.nodes.forEach(Ru),
        this.root.sharedNodes.clear());
    }
  };
}
function s_(n) {
  n.updateLayout();
}
function o_(n) {
  var t;
  const e = ((t = n.resumeFrom) === null || t === void 0 ? void 0 : t.snapshot) || n.snapshot;
  if (n.isLead() && n.layout && e && n.hasListeners('didUpdate')) {
    const { layoutBox: i, measuredBox: r } = n.layout,
      { animationType: s } = n.options,
      o = e.source !== n.layout.source;
    s === 'size'
      ? Be(f => {
          const h = o ? e.measuredBox[f] : e.layoutBox[f],
            d = Ve(h);
          ((h.min = i[f].min), (h.max = h.min + d));
        })
      : $f(s, e.layoutBox, i) &&
        Be(f => {
          const h = o ? e.measuredBox[f] : e.layoutBox[f],
            d = Ve(i[f]);
          ((h.max = h.min + d),
            n.relativeTarget &&
              !n.currentAnimation &&
              ((n.isProjectionDirty = !0),
              (n.relativeTarget[f].max = n.relativeTarget[f].min + d)));
        });
    const a = Bn();
    Mr(a, i, e.layoutBox);
    const l = Bn();
    o ? Mr(l, n.applyTransform(r, !0), e.measuredBox) : Mr(l, i, e.layoutBox);
    const u = !jf(a);
    let c = !1;
    if (!n.resumeFrom) {
      const f = n.getClosestProjectingParent();
      if (f && !f.resumeFrom) {
        const { snapshot: h, layout: d } = f;
        if (h && d) {
          const m = St();
          Ar(m, e.layoutBox, h.layoutBox);
          const p = St();
          (Ar(p, i, d.layoutBox),
            Uf(m, p) || (c = !0),
            f.options.layoutRoot &&
              ((n.relativeTarget = p), (n.relativeTargetOrigin = m), (n.relativeParent = f)));
        }
      }
    }
    n.notifyListeners('didUpdate', {
      layout: i,
      snapshot: e,
      delta: l,
      layoutDelta: a,
      hasLayoutChanged: u,
      hasRelativeTargetChanged: c,
    });
  } else if (n.isLead()) {
    const { onExitComplete: i } = n.options;
    i && i();
  }
  n.options.transition = void 0;
}
function a_(n) {
  (_r && an.totalNodes++,
    n.parent &&
      (n.isProjecting() || (n.isProjectionDirty = n.parent.isProjectionDirty),
      n.isSharedProjectionDirty ||
        (n.isSharedProjectionDirty = !!(
          n.isProjectionDirty ||
          n.parent.isProjectionDirty ||
          n.parent.isSharedProjectionDirty
        )),
      n.isTransformDirty || (n.isTransformDirty = n.parent.isTransformDirty)));
}
function l_(n) {
  n.isProjectionDirty = n.isSharedProjectionDirty = n.isTransformDirty = !1;
}
function u_(n) {
  n.clearSnapshot();
}
function Ru(n) {
  n.clearMeasurements();
}
function c_(n) {
  n.isLayoutDirty = !1;
}
function f_(n) {
  const { visualElement: t } = n.options;
  (t && t.getProps().onBeforeLayoutMeasure && t.notify('BeforeLayoutMeasure'), n.resetTransform());
}
function ku(n) {
  (n.finishAnimation(),
    (n.targetDelta = n.relativeTarget = n.target = void 0),
    (n.isProjectionDirty = !0));
}
function h_(n) {
  n.resolveTargetDelta();
}
function d_(n) {
  n.calcProjection();
}
function p_(n) {
  n.resetSkewAndRotation();
}
function m_(n) {
  n.removeLeadSnapshot();
}
function Eu(n, t, e) {
  ((n.translate = pt(t.translate, 0, e)),
    (n.scale = pt(t.scale, 1, e)),
    (n.origin = t.origin),
    (n.originPoint = t.originPoint));
}
function Vu(n, t, e, i) {
  ((n.min = pt(t.min, e.min, i)), (n.max = pt(t.max, e.max, i)));
}
function g_(n, t, e, i) {
  (Vu(n.x, t.x, e.x, i), Vu(n.y, t.y, e.y, i));
}
function __(n) {
  return n.animationValues && n.animationValues.opacityExit !== void 0;
}
const y_ = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  Ou = n =>
    typeof navigator < 'u' && navigator.userAgent && navigator.userAgent.toLowerCase().includes(n),
  Fu = Ou('applewebkit/') && !Ou('chrome/') ? Math.round : Ye;
function Lu(n) {
  ((n.min = Fu(n.min)), (n.max = Fu(n.max)));
}
function v_(n) {
  (Lu(n.x), Lu(n.y));
}
function $f(n, t, e) {
  return n === 'position' || (n === 'preserve-aspect' && !bg(Mu(t), Mu(e), 0.2));
}
function x_(n) {
  var t;
  return n !== n.root && ((t = n.scroll) === null || t === void 0 ? void 0 : t.wasRoot);
}
const T_ = Yf({
    attachResizeListener: (n, t) => Xr(n, 'resize', t),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body.scrollLeft,
      y: document.documentElement.scrollTop || document.body.scrollTop,
    }),
    checkIsScrollRoot: () => !0,
  }),
  Mo = { current: void 0 },
  Xf = Yf({
    measureScroll: n => ({ x: n.scrollLeft, y: n.scrollTop }),
    defaultParent: () => {
      if (!Mo.current) {
        const n = new T_({});
        (n.mount(window), n.setOptions({ layoutScroll: !0 }), (Mo.current = n));
      }
      return Mo.current;
    },
    resetTransform: (n, t) => {
      n.style.transform = t !== void 0 ? t : 'none';
    },
    checkIsScrollRoot: n => window.getComputedStyle(n).position === 'fixed',
  }),
  b_ = { pan: { Feature: Bg }, drag: { Feature: Ig, ProjectionNode: Xf, MeasureLayout: Bf } };
function Iu(n, t, e) {
  const { props: i } = n;
  n.animationState && i.whileHover && n.animationState.setActive('whileHover', e === 'Start');
  const r = 'onHover' + e,
    s = i[r];
  s && at.postRender(() => s(t, as(t)));
}
class w_ extends Ki {
  mount() {
    const { current: t } = this.node;
    t && (this.unmount = Pd(t, e => (Iu(this.node, e, 'Start'), i => Iu(this.node, i, 'End'))));
  }
  unmount() {}
}
class S_ extends Ki {
  constructor() {
    (super(...arguments), (this.isActive = !1));
  }
  onFocus() {
    let t = !1;
    try {
      t = this.node.current.matches(':focus-visible');
    } catch {
      t = !0;
    }
    !t ||
      !this.node.animationState ||
      (this.node.animationState.setActive('whileFocus', !0), (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive('whileFocus', !1), (this.isActive = !1));
  }
  mount() {
    this.unmount = os(
      Xr(this.node.current, 'focus', () => this.onFocus()),
      Xr(this.node.current, 'blur', () => this.onBlur())
    );
  }
  unmount() {}
}
function Bu(n, t, e) {
  const { props: i } = n;
  n.animationState && i.whileTap && n.animationState.setActive('whileTap', e === 'Start');
  const r = 'onTap' + (e === 'End' ? '' : e),
    s = i[r];
  s && at.postRender(() => s(t, as(t)));
}
class P_ extends Ki {
  mount() {
    const { current: t } = this.node;
    t &&
      (this.unmount = Cd(
        t,
        e => (
          Bu(this.node, e, 'Start'),
          (i, { success: r }) => Bu(this.node, i, r ? 'End' : 'Cancel')
        ),
        { useGlobalTarget: this.node.props.globalTapTarget }
      ));
  }
  unmount() {}
}
const ea = new WeakMap(),
  Ao = new WeakMap(),
  C_ = n => {
    const t = ea.get(n.target);
    t && t(n);
  },
  M_ = n => {
    n.forEach(C_);
  };
function A_({ root: n, ...t }) {
  const e = n || document;
  Ao.has(e) || Ao.set(e, {});
  const i = Ao.get(e),
    r = JSON.stringify(t);
  return (i[r] || (i[r] = new IntersectionObserver(M_, { root: n, ...t })), i[r]);
}
function D_(n, t, e) {
  const i = A_(t);
  return (
    ea.set(n, e),
    i.observe(n),
    () => {
      (ea.delete(n), i.unobserve(n));
    }
  );
}
const R_ = { some: 0, all: 1 };
class k_ extends Ki {
  constructor() {
    (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
  }
  startObserver() {
    this.unmount();
    const { viewport: t = {} } = this.node.getProps(),
      { root: e, margin: i, amount: r = 'some', once: s } = t,
      o = {
        root: e ? e.current : void 0,
        rootMargin: i,
        threshold: typeof r == 'number' ? r : R_[r],
      },
      a = l => {
        const { isIntersecting: u } = l;
        if (this.isInView === u || ((this.isInView = u), s && !u && this.hasEnteredView)) return;
        (u && (this.hasEnteredView = !0),
          this.node.animationState && this.node.animationState.setActive('whileInView', u));
        const { onViewportEnter: c, onViewportLeave: f } = this.node.getProps(),
          h = u ? c : f;
        h && h(l);
      };
    return D_(this.node.current, o, a);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > 'u') return;
    const { props: t, prevProps: e } = this.node;
    ['amount', 'margin', 'root'].some(E_(t, e)) && this.startObserver();
  }
  unmount() {}
}
function E_({ viewport: n = {} }, { viewport: t = {} } = {}) {
  return e => n[e] !== t[e];
}
const V_ = {
    inView: { Feature: k_ },
    tap: { Feature: P_ },
    focus: { Feature: S_ },
    hover: { Feature: w_ },
  },
  O_ = { layout: { ProjectionNode: Xf, MeasureLayout: Bf } },
  ia = { current: null },
  Gf = { current: !1 };
function F_() {
  if (((Gf.current = !0), !!Da))
    if (window.matchMedia) {
      const n = window.matchMedia('(prefers-reduced-motion)'),
        t = () => (ia.current = n.matches);
      (n.addListener(t), t());
    } else ia.current = !1;
}
const L_ = [...yf, Qt, Yi],
  I_ = n => L_.find(_f(n)),
  Nu = new WeakMap();
function B_(n, t, e) {
  for (const i in t) {
    const r = t[i],
      s = e[i];
    if (Bt(r)) n.addValue(i, r);
    else if (Bt(s)) n.addValue(i, Jn(r, { owner: n }));
    else if (s !== r)
      if (n.hasValue(i)) {
        const o = n.getValue(i);
        o.liveStyle === !0 ? o.jump(r) : o.hasAnimated || o.set(r);
      } else {
        const o = n.getStaticValue(i);
        n.addValue(i, Jn(o !== void 0 ? o : r, { owner: n }));
      }
  }
  for (const i in e) t[i] === void 0 && n.removeValue(i);
  return t;
}
const zu = [
  'AnimationStart',
  'AnimationComplete',
  'Update',
  'BeforeLayoutMeasure',
  'LayoutMeasure',
  'LayoutAnimationStart',
  'LayoutAnimationComplete',
];
class N_ {
  scrapeMotionValuesFromProps(t, e, i) {
    return {};
  }
  constructor(
    {
      parent: t,
      props: e,
      presenceContext: i,
      reducedMotionConfig: r,
      blockInitialAnimation: s,
      visualState: o,
    },
    a = {}
  ) {
    ((this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.values = new Map()),
      (this.KeyframeResolver = Za),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify('Update', this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const d = ui.now();
        this.renderScheduledAt < d &&
          ((this.renderScheduledAt = d), at.render(this.render, !1, !0));
      }));
    const { latestValues: l, renderState: u, onUpdate: c } = o;
    ((this.onUpdate = c),
      (this.latestValues = l),
      (this.baseTarget = { ...l }),
      (this.initialValues = e.initial ? { ...l } : {}),
      (this.renderState = u),
      (this.parent = t),
      (this.props = e),
      (this.presenceContext = i),
      (this.depth = t ? t.depth + 1 : 0),
      (this.reducedMotionConfig = r),
      (this.options = a),
      (this.blockInitialAnimation = !!s),
      (this.isControllingVariants = lo(e)),
      (this.isVariantNode = Ec(e)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(t && t.current)));
    const { willChange: f, ...h } = this.scrapeMotionValuesFromProps(e, {}, this);
    for (const d in h) {
      const m = h[d];
      l[d] !== void 0 && Bt(m) && m.set(l[d], !1);
    }
  }
  mount(t) {
    ((this.current = t),
      Nu.set(t, this),
      this.projection && !this.projection.instance && this.projection.mount(t),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((e, i) => this.bindToMotionValue(i, e)),
      Gf.current || F_(),
      (this.shouldReduceMotion =
        this.reducedMotionConfig === 'never'
          ? !1
          : this.reducedMotionConfig === 'always'
            ? !0
            : ia.current),
      this.parent && this.parent.children.add(this),
      this.update(this.props, this.presenceContext));
  }
  unmount() {
    (Nu.delete(this.current),
      this.projection && this.projection.unmount(),
      Si(this.notifyUpdate),
      Si(this.render),
      this.valueSubscriptions.forEach(t => t()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      this.parent && this.parent.children.delete(this));
    for (const t in this.events) this.events[t].clear();
    for (const t in this.features) {
      const e = this.features[t];
      e && (e.unmount(), (e.isMounted = !1));
    }
    this.current = null;
  }
  bindToMotionValue(t, e) {
    this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
    const i = Pn.has(t),
      r = e.on('change', a => {
        ((this.latestValues[t] = a),
          this.props.onUpdate && at.preRender(this.notifyUpdate),
          i && this.projection && (this.projection.isTransformDirty = !0));
      }),
      s = e.on('renderRequest', this.scheduleRender);
    let o;
    (window.MotionCheckAppearSync && (o = window.MotionCheckAppearSync(this, t, e)),
      this.valueSubscriptions.set(t, () => {
        (r(), s(), o && o(), e.owner && e.stop());
      }));
  }
  sortNodePosition(t) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== t.type
      ? 0
      : this.sortInstanceNodePosition(this.current, t.current);
  }
  updateFeatures() {
    let t = 'animation';
    for (t in Qn) {
      const e = Qn[t];
      if (!e) continue;
      const { isEnabled: i, Feature: r } = e;
      if (
        (!this.features[t] && r && i(this.props) && (this.features[t] = new r(this)),
        this.features[t])
      ) {
        const s = this.features[t];
        s.isMounted ? s.update() : (s.mount(), (s.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : St();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, e) {
    this.latestValues[t] = e;
  }
  update(t, e) {
    ((t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = t),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = e));
    for (let i = 0; i < zu.length; i++) {
      const r = zu[i];
      this.propEventSubscriptions[r] &&
        (this.propEventSubscriptions[r](), delete this.propEventSubscriptions[r]);
      const s = 'on' + r,
        o = t[s];
      o && (this.propEventSubscriptions[r] = this.on(r, o));
    }
    ((this.prevMotionValues = B_(
      this,
      this.scrapeMotionValuesFromProps(t, this.prevProps, this),
      this.prevMotionValues
    )),
      this.handleChildMotionValue && this.handleChildMotionValue(),
      this.onUpdate && this.onUpdate(this));
  }
  getProps() {
    return this.props;
  }
  getVariant(t) {
    return this.props.variants ? this.props.variants[t] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  addVariantChild(t) {
    const e = this.getClosestVariantNode();
    if (e)
      return (e.variantChildren && e.variantChildren.add(t), () => e.variantChildren.delete(t));
  }
  addValue(t, e) {
    const i = this.values.get(t);
    e !== i &&
      (i && this.removeValue(t),
      this.bindToMotionValue(t, e),
      this.values.set(t, e),
      (this.latestValues[t] = e.get()));
  }
  removeValue(t) {
    this.values.delete(t);
    const e = this.valueSubscriptions.get(t);
    (e && (e(), this.valueSubscriptions.delete(t)),
      delete this.latestValues[t],
      this.removeValueFromRenderState(t, this.renderState));
  }
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, e) {
    if (this.props.values && this.props.values[t]) return this.props.values[t];
    let i = this.values.get(t);
    return (
      i === void 0 &&
        e !== void 0 &&
        ((i = Jn(e === null ? void 0 : e, { owner: this })), this.addValue(t, i)),
      i
    );
  }
  readValue(t, e) {
    var i;
    let r =
      this.latestValues[t] !== void 0 || !this.current
        ? this.latestValues[t]
        : (i = this.getBaseTargetFromProps(this.props, t)) !== null && i !== void 0
          ? i
          : this.readValueFromInstance(this.current, t, this.options);
    return (
      r != null &&
        (typeof r == 'string' && (mf(r) || of(r))
          ? (r = parseFloat(r))
          : !I_(r) && Yi.test(e) && (r = hf(t, e)),
        this.setBaseTarget(t, Bt(r) ? r.get() : r)),
      Bt(r) ? r.get() : r
    );
  }
  setBaseTarget(t, e) {
    this.baseTarget[t] = e;
  }
  getBaseTarget(t) {
    var e;
    const { initial: i } = this.props;
    let r;
    if (typeof i == 'string' || typeof i == 'object') {
      const o = Fa(
        this.props,
        i,
        (e = this.presenceContext) === null || e === void 0 ? void 0 : e.custom
      );
      o && (r = o[t]);
    }
    if (i && r !== void 0) return r;
    const s = this.getBaseTargetFromProps(this.props, t);
    return s !== void 0 && !Bt(s)
      ? s
      : this.initialValues[t] !== void 0 && r === void 0
        ? void 0
        : this.baseTarget[t];
  }
  on(t, e) {
    return (this.events[t] || (this.events[t] = new $a()), this.events[t].add(e));
  }
  notify(t, ...e) {
    this.events[t] && this.events[t].notify(...e);
  }
}
class Hf extends N_ {
  constructor() {
    (super(...arguments), (this.KeyframeResolver = vf));
  }
  sortInstanceNodePosition(t, e) {
    return t.compareDocumentPosition(e) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, e) {
    return t.style ? t.style[e] : void 0;
  }
  removeValueFromRenderState(t, { vars: e, style: i }) {
    (delete e[t], delete i[t]);
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    Bt(t) &&
      (this.childSubscription = t.on('change', e => {
        this.current && (this.current.textContent = `${e}`);
      }));
  }
}
function z_(n) {
  return window.getComputedStyle(n);
}
class j_ extends Hf {
  constructor() {
    (super(...arguments), (this.type = 'html'), (this.renderInstance = jc));
  }
  readValueFromInstance(t, e) {
    if (Pn.has(e)) {
      const i = qa(e);
      return (i && i.default) || 0;
    } else {
      const i = z_(t),
        r = (Bc(e) ? i.getPropertyValue(e) : i[e]) || 0;
      return typeof r == 'string' ? r.trim() : r;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: e }) {
    return Lf(t, e);
  }
  build(t, e, i) {
    Ba(t, e, i.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, e, i) {
    return Ua(t, e, i);
  }
}
class U_ extends Hf {
  constructor() {
    (super(...arguments),
      (this.type = 'svg'),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = St));
  }
  getBaseTargetFromProps(t, e) {
    return t[e];
  }
  readValueFromInstance(t, e) {
    if (Pn.has(e)) {
      const i = qa(e);
      return (i && i.default) || 0;
    }
    return ((e = Uc.has(e) ? e : Ea(e)), t.getAttribute(e));
  }
  scrapeMotionValuesFromProps(t, e, i) {
    return $c(t, e, i);
  }
  build(t, e, i) {
    Na(t, e, this.isSVGTag, i.transformTemplate);
  }
  renderInstance(t, e, i, r) {
    Wc(t, e, i, r);
  }
  mount(t) {
    ((this.isSVGTag = ja(t.tagName)), super.mount(t));
  }
}
const W_ = (n, t) => (Oa(n) ? new U_(t) : new j_(t, { allowProjection: n !== D.Fragment })),
  Y_ = Mp({ ...dg, ...V_, ...b_, ...O_ }, W_),
  Iy = Ud(Y_);
function $_(n) {
  const t = ns(() => Jn(n)),
    { isStatic: e } = D.useContext(Zn);
  if (e) {
    const [, i] = D.useState(n);
    D.useEffect(() => t.on('change', i), []);
  }
  return t;
}
function X_(n, t) {
  const e = $_(t()),
    i = () => e.set(t());
  return (
    i(),
    so(() => {
      const r = () => at.preRender(i, !1, !0),
        s = n.map(o => o.on('change', r));
      return () => {
        (s.forEach(o => o()), Si(i));
      };
    }),
    e
  );
}
function By(n, ...t) {
  const e = n.length;
  function i() {
    let r = '';
    for (let s = 0; s < e; s++) {
      r += n[s];
      const o = t[s];
      o && (r += Bt(o) ? o.get() : o);
    }
    return r;
  }
  return X_(t.filter(Bt), i);
}
function _i(n) {
  if (n === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return n;
}
function Kf(n, t) {
  ((n.prototype = Object.create(t.prototype)), (n.prototype.constructor = n), (n.__proto__ = t));
}
/*!
 * GSAP 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */ var Ee = { autoSleep: 120, force3D: 'auto', nullTargetWarn: 1, units: { lineHeight: '' } },
  Gr = { duration: 0.5, overwrite: !1, delay: 0 },
  el,
  $t,
  ct,
  Ue = 1e8,
  ot = 1 / Ue,
  na = Math.PI * 2,
  G_ = na / 4,
  H_ = 0,
  qf = Math.sqrt,
  K_ = Math.cos,
  q_ = Math.sin,
  Nt = function (t) {
    return typeof t == 'string';
  },
  xt = function (t) {
    return typeof t == 'function';
  },
  Ci = function (t) {
    return typeof t == 'number';
  },
  il = function (t) {
    return typeof t > 'u';
  },
  fi = function (t) {
    return typeof t == 'object';
  },
  ge = function (t) {
    return t !== !1;
  },
  nl = function () {
    return typeof window < 'u';
  },
  gs = function (t) {
    return xt(t) || Nt(t);
  },
  Zf = (typeof ArrayBuffer == 'function' && ArrayBuffer.isView) || function () {},
  ie = Array.isArray,
  Z_ = /random\([^)]+\)/g,
  Q_ = /,\s*/g,
  ju = /(?:-?\.?\d|\.)+/gi,
  Qf = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
  jn = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
  Do = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
  Jf = /[+-]=-?[.\d]+/,
  J_ = /[^,'"\[\]\s]+/gi,
  t0 = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
  dt,
  ni,
  ra,
  rl,
  Oe = {},
  Gs = {},
  th,
  eh = function (t) {
    return (Gs = er(t, Oe)) && xe;
  },
  sl = function (t, e) {
    return console.warn(
      'Invalid property',
      t,
      'set to',
      e,
      'Missing plugin? gsap.registerPlugin()'
    );
  },
  Hr = function (t, e) {
    return !e && console.warn(t);
  },
  ih = function (t, e) {
    return (t && (Oe[t] = e) && Gs && (Gs[t] = e)) || Oe;
  },
  Kr = function () {
    return 0;
  },
  e0 = { suppressEvents: !0, isStart: !0, kill: !1 },
  Es = { suppressEvents: !0, kill: !1 },
  i0 = { suppressEvents: !0 },
  ol = {},
  ji = [],
  sa = {},
  nh,
  Ce = {},
  Ro = {},
  Uu = 30,
  Vs = [],
  al = '',
  ll = function (t) {
    var e = t[0],
      i,
      r;
    if ((fi(e) || xt(e) || (t = [t]), !(i = (e._gsap || {}).harness))) {
      for (r = Vs.length; r-- && !Vs[r].targetTest(e););
      i = Vs[r];
    }
    for (r = t.length; r--;)
      (t[r] && (t[r]._gsap || (t[r]._gsap = new Ph(t[r], i)))) || t.splice(r, 1);
    return t;
  },
  mn = function (t) {
    return t._gsap || ll(We(t))[0]._gsap;
  },
  rh = function (t, e, i) {
    return (i = t[e]) && xt(i) ? t[e]() : (il(i) && t.getAttribute && t.getAttribute(e)) || i;
  },
  _e = function (t, e) {
    return (t = t.split(',')).forEach(e) || t;
  },
  Pt = function (t) {
    return Math.round(t * 1e5) / 1e5 || 0;
  },
  ht = function (t) {
    return Math.round(t * 1e7) / 1e7 || 0;
  },
  Yn = function (t, e) {
    var i = e.charAt(0),
      r = parseFloat(e.substr(2));
    return ((t = parseFloat(t)), i === '+' ? t + r : i === '-' ? t - r : i === '*' ? t * r : t / r);
  },
  n0 = function (t, e) {
    for (var i = e.length, r = 0; t.indexOf(e[r]) < 0 && ++r < i;);
    return r < i;
  },
  Hs = function () {
    var t = ji.length,
      e = ji.slice(0),
      i,
      r;
    for (sa = {}, ji.length = 0, i = 0; i < t; i++)
      ((r = e[i]), r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0));
  },
  ul = function (t) {
    return !!(t._initted || t._startAt || t.add);
  },
  sh = function (t, e, i, r) {
    (ji.length && !$t && Hs(), t.render(e, i, !!($t && e < 0 && ul(t))), ji.length && !$t && Hs());
  },
  oh = function (t) {
    var e = parseFloat(t);
    return (e || e === 0) && (t + '').match(J_).length < 2 ? e : Nt(t) ? t.trim() : t;
  },
  ah = function (t) {
    return t;
  },
  Fe = function (t, e) {
    for (var i in e) i in t || (t[i] = e[i]);
    return t;
  },
  r0 = function (t) {
    return function (e, i) {
      for (var r in i) r in e || (r === 'duration' && t) || r === 'ease' || (e[r] = i[r]);
    };
  },
  er = function (t, e) {
    for (var i in e) t[i] = e[i];
    return t;
  },
  Wu = function n(t, e) {
    for (var i in e)
      i !== '__proto__' &&
        i !== 'constructor' &&
        i !== 'prototype' &&
        (t[i] = fi(e[i]) ? n(t[i] || (t[i] = {}), e[i]) : e[i]);
    return t;
  },
  Ks = function (t, e) {
    var i = {},
      r;
    for (r in t) r in e || (i[r] = t[r]);
    return i;
  },
  Dr = function (t) {
    var e = t.parent || dt,
      i = t.keyframes ? r0(ie(t.keyframes)) : Fe;
    if (ge(t.inherit)) for (; e;) (i(t, e.vars.defaults), (e = e.parent || e._dp));
    return t;
  },
  s0 = function (t, e) {
    for (var i = t.length, r = i === e.length; r && i-- && t[i] === e[i];);
    return i < 0;
  },
  lh = function (t, e, i, r, s) {
    var o = t[r],
      a;
    if (s) for (a = e[s]; o && o[s] > a;) o = o._prev;
    return (
      o ? ((e._next = o._next), (o._next = e)) : ((e._next = t[i]), (t[i] = e)),
      e._next ? (e._next._prev = e) : (t[r] = e),
      (e._prev = o),
      (e.parent = e._dp = t),
      e
    );
  },
  fo = function (t, e, i, r) {
    (i === void 0 && (i = '_first'), r === void 0 && (r = '_last'));
    var s = e._prev,
      o = e._next;
    (s ? (s._next = o) : t[i] === e && (t[i] = o),
      o ? (o._prev = s) : t[r] === e && (t[r] = s),
      (e._next = e._prev = e.parent = null));
  },
  $i = function (t, e) {
    (t.parent && (!e || t.parent.autoRemoveChildren) && t.parent.remove && t.parent.remove(t),
      (t._act = 0));
  },
  gn = function (t, e) {
    if (t && (!e || e._end > t._dur || e._start < 0))
      for (var i = t; i;) ((i._dirty = 1), (i = i.parent));
    return t;
  },
  o0 = function (t) {
    for (var e = t.parent; e && e.parent;) ((e._dirty = 1), e.totalDuration(), (e = e.parent));
    return t;
  },
  oa = function (t, e, i, r) {
    return (
      t._startAt &&
      ($t
        ? t._startAt.revert(Es)
        : (t.vars.immediateRender && !t.vars.autoRevert) || t._startAt.render(e, !0, r))
    );
  },
  a0 = function n(t) {
    return !t || (t._ts && n(t.parent));
  },
  Yu = function (t) {
    return t._repeat ? ir(t._tTime, (t = t.duration() + t._rDelay)) * t : 0;
  },
  ir = function (t, e) {
    var i = Math.floor((t = ht(t / e)));
    return t && i === t ? i - 1 : i;
  },
  qs = function (t, e) {
    return (t - e._start) * e._ts + (e._ts >= 0 ? 0 : e._dirty ? e.totalDuration() : e._tDur);
  },
  ho = function (t) {
    return (t._end = ht(t._start + (t._tDur / Math.abs(t._ts || t._rts || ot) || 0)));
  },
  po = function (t, e) {
    var i = t._dp;
    return (
      i &&
        i.smoothChildTiming &&
        t._ts &&
        ((t._start = ht(
          i._time -
            (t._ts > 0 ? e / t._ts : ((t._dirty ? t.totalDuration() : t._tDur) - e) / -t._ts)
        )),
        ho(t),
        i._dirty || gn(i, t)),
      t
    );
  },
  uh = function (t, e) {
    var i;
    if (
      ((e._time || (!e._dur && e._initted) || (e._start < t._time && (e._dur || !e.add))) &&
        ((i = qs(t.rawTime(), e)),
        (!e._dur || ls(0, e.totalDuration(), i) - e._tTime > ot) && e.render(i, !0)),
      gn(t, e)._dp && t._initted && t._time >= t._dur && t._ts)
    ) {
      if (t._dur < t.duration())
        for (i = t; i._dp;) (i.rawTime() >= 0 && i.totalTime(i._tTime), (i = i._dp));
      t._zTime = -ot;
    }
  },
  si = function (t, e, i, r) {
    return (
      e.parent && $i(e),
      (e._start = ht((Ci(i) ? i : i || t !== dt ? Ne(t, i, e) : t._time) + e._delay)),
      (e._end = ht(e._start + (e.totalDuration() / Math.abs(e.timeScale()) || 0))),
      lh(t, e, '_first', '_last', t._sort ? '_start' : 0),
      aa(e) || (t._recent = e),
      r || uh(t, e),
      t._ts < 0 && po(t, t._tTime),
      t
    );
  },
  ch = function (t, e) {
    return (Oe.ScrollTrigger || sl('scrollTrigger', e)) && Oe.ScrollTrigger.create(e, t);
  },
  fh = function (t, e, i, r, s) {
    if ((fl(t, e, s), !t._initted)) return 1;
    if (
      !i &&
      t._pt &&
      !$t &&
      ((t._dur && t.vars.lazy !== !1) || (!t._dur && t.vars.lazy)) &&
      nh !== Ae.frame
    )
      return (ji.push(t), (t._lazy = [s, r]), 1);
  },
  l0 = function n(t) {
    var e = t.parent;
    return e && e._ts && e._initted && !e._lock && (e.rawTime() < 0 || n(e));
  },
  aa = function (t) {
    var e = t.data;
    return e === 'isFromStart' || e === 'isStart';
  },
  u0 = function (t, e, i, r) {
    var s = t.ratio,
      o =
        e < 0 ||
        (!e &&
          ((!t._start && l0(t) && !(!t._initted && aa(t))) ||
            ((t._ts < 0 || t._dp._ts < 0) && !aa(t))))
          ? 0
          : 1,
      a = t._rDelay,
      l = 0,
      u,
      c,
      f;
    if (
      (a &&
        t._repeat &&
        ((l = ls(0, t._tDur, e)),
        (c = ir(l, a)),
        t._yoyo && c & 1 && (o = 1 - o),
        c !== ir(t._tTime, a) &&
          ((s = 1 - o), t.vars.repeatRefresh && t._initted && t.invalidate())),
      o !== s || $t || r || t._zTime === ot || (!e && t._zTime))
    ) {
      if (!t._initted && fh(t, e, r, i, l)) return;
      for (
        f = t._zTime,
          t._zTime = e || (i ? ot : 0),
          i || (i = e && !f),
          t.ratio = o,
          t._from && (o = 1 - o),
          t._time = 0,
          t._tTime = l,
          u = t._pt;
        u;
      )
        (u.r(o, u.d), (u = u._next));
      (e < 0 && oa(t, e, i, !0),
        t._onUpdate && !i && Re(t, 'onUpdate'),
        l && t._repeat && !i && t.parent && Re(t, 'onRepeat'),
        (e >= t._tDur || e < 0) &&
          t.ratio === o &&
          (o && $i(t, 1),
          !i && !$t && (Re(t, o ? 'onComplete' : 'onReverseComplete', !0), t._prom && t._prom())));
    } else t._zTime || (t._zTime = e);
  },
  c0 = function (t, e, i) {
    var r;
    if (i > e)
      for (r = t._first; r && r._start <= i;) {
        if (r.data === 'isPause' && r._start > e) return r;
        r = r._next;
      }
    else
      for (r = t._last; r && r._start >= i;) {
        if (r.data === 'isPause' && r._start < e) return r;
        r = r._prev;
      }
  },
  nr = function (t, e, i, r) {
    var s = t._repeat,
      o = ht(e) || 0,
      a = t._tTime / t._tDur;
    return (
      a && !r && (t._time *= o / t._dur),
      (t._dur = o),
      (t._tDur = s ? (s < 0 ? 1e10 : ht(o * (s + 1) + t._rDelay * s)) : o),
      a > 0 && !r && po(t, (t._tTime = t._tDur * a)),
      t.parent && ho(t),
      i || gn(t.parent, t),
      t
    );
  },
  $u = function (t) {
    return t instanceof me ? gn(t) : nr(t, t._dur);
  },
  f0 = { _start: 0, endTime: Kr, totalDuration: Kr },
  Ne = function n(t, e, i) {
    var r = t.labels,
      s = t._recent || f0,
      o = t.duration() >= Ue ? s.endTime(!1) : t._dur,
      a,
      l,
      u;
    return Nt(e) && (isNaN(e) || e in r)
      ? ((l = e.charAt(0)),
        (u = e.substr(-1) === '%'),
        (a = e.indexOf('=')),
        l === '<' || l === '>'
          ? (a >= 0 && (e = e.replace(/=/, '')),
            (l === '<' ? s._start : s.endTime(s._repeat >= 0)) +
              (parseFloat(e.substr(1)) || 0) * (u ? (a < 0 ? s : i).totalDuration() / 100 : 1))
          : a < 0
            ? (e in r || (r[e] = o), r[e])
            : ((l = parseFloat(e.charAt(a - 1) + e.substr(a + 1))),
              u && i && (l = (l / 100) * (ie(i) ? i[0] : i).totalDuration()),
              a > 1 ? n(t, e.substr(0, a - 1), i) + l : o + l))
      : e == null
        ? o
        : +e;
  },
  Rr = function (t, e, i) {
    var r = Ci(e[1]),
      s = (r ? 2 : 1) + (t < 2 ? 0 : 1),
      o = e[s],
      a,
      l;
    if ((r && (o.duration = e[1]), (o.parent = i), t)) {
      for (a = o, l = i; l && !('immediateRender' in a);)
        ((a = l.vars.defaults || {}), (l = ge(l.vars.inherit) && l.parent));
      ((o.immediateRender = ge(a.immediateRender)),
        t < 2 ? (o.runBackwards = 1) : (o.startAt = e[s - 1]));
    }
    return new Rt(e[0], o, e[s + 1]);
  },
  qi = function (t, e) {
    return t || t === 0 ? e(t) : e;
  },
  ls = function (t, e, i) {
    return i < t ? t : i > e ? e : i;
  },
  te = function (t, e) {
    return !Nt(t) || !(e = t0.exec(t)) ? '' : e[1];
  },
  h0 = function (t, e, i) {
    return qi(i, function (r) {
      return ls(t, e, r);
    });
  },
  la = [].slice,
  hh = function (t, e) {
    return (
      t &&
      fi(t) &&
      'length' in t &&
      ((!e && !t.length) || (t.length - 1 in t && fi(t[0]))) &&
      !t.nodeType &&
      t !== ni
    );
  },
  d0 = function (t, e, i) {
    return (
      i === void 0 && (i = []),
      t.forEach(function (r) {
        var s;
        return (Nt(r) && !e) || hh(r, 1) ? (s = i).push.apply(s, We(r)) : i.push(r);
      }) || i
    );
  },
  We = function (t, e, i) {
    return ct && !e && ct.selector
      ? ct.selector(t)
      : Nt(t) && !i && (ra || !rr())
        ? la.call((e || rl).querySelectorAll(t), 0)
        : ie(t)
          ? d0(t, i)
          : hh(t)
            ? la.call(t, 0)
            : t
              ? [t]
              : [];
  },
  ua = function (t) {
    return (
      (t = We(t)[0] || Hr('Invalid scope') || {}),
      function (e) {
        var i = t.current || t.nativeElement || t;
        return We(
          e,
          i.querySelectorAll ? i : i === t ? Hr('Invalid scope') || rl.createElement('div') : t
        );
      }
    );
  },
  dh = function (t) {
    return t.sort(function () {
      return 0.5 - Math.random();
    });
  },
  ph = function (t) {
    if (xt(t)) return t;
    var e = fi(t) ? t : { each: t },
      i = _n(e.ease),
      r = e.from || 0,
      s = parseFloat(e.base) || 0,
      o = {},
      a = r > 0 && r < 1,
      l = isNaN(r) || a,
      u = e.axis,
      c = r,
      f = r;
    return (
      Nt(r)
        ? (c = f = { center: 0.5, edges: 0.5, end: 1 }[r] || 0)
        : !a && l && ((c = r[0]), (f = r[1])),
      function (h, d, m) {
        var p = (m || e).length,
          g = o[p],
          _,
          y,
          b,
          T,
          v,
          C,
          w,
          P,
          A;
        if (!g) {
          if (((A = e.grid === 'auto' ? 0 : (e.grid || [1, Ue])[1]), !A)) {
            for (w = -Ue; w < (w = m[A++].getBoundingClientRect().left) && A < p;);
            A < p && A--;
          }
          for (
            g = o[p] = [],
              _ = l ? Math.min(A, p) * c - 0.5 : r % A,
              y = A === Ue ? 0 : l ? (p * f) / A - 0.5 : (r / A) | 0,
              w = 0,
              P = Ue,
              C = 0;
            C < p;
            C++
          )
            ((b = (C % A) - _),
              (T = y - ((C / A) | 0)),
              (g[C] = v = u ? Math.abs(u === 'y' ? T : b) : qf(b * b + T * T)),
              v > w && (w = v),
              v < P && (P = v));
          (r === 'random' && dh(g),
            (g.max = w - P),
            (g.min = P),
            (g.v = p =
              (parseFloat(e.amount) ||
                parseFloat(e.each) *
                  (A > p ? p - 1 : u ? (u === 'y' ? p / A : A) : Math.max(A, p / A)) ||
                0) * (r === 'edges' ? -1 : 1)),
            (g.b = p < 0 ? s - p : s),
            (g.u = te(e.amount || e.each) || 0),
            (i = i && p < 0 ? C0(i) : i));
        }
        return ((p = (g[h] - g.min) / g.max || 0), ht(g.b + (i ? i(p) : p) * g.v) + g.u);
      }
    );
  },
  ca = function (t) {
    var e = Math.pow(10, ((t + '').split('.')[1] || '').length);
    return function (i) {
      var r = ht(Math.round(parseFloat(i) / t) * t * e);
      return (r - (r % 1)) / e + (Ci(i) ? 0 : te(i));
    };
  },
  mh = function (t, e) {
    var i = ie(t),
      r,
      s;
    return (
      !i &&
        fi(t) &&
        ((r = i = t.radius || Ue),
        t.values ? ((t = We(t.values)), (s = !Ci(t[0])) && (r *= r)) : (t = ca(t.increment))),
      qi(
        e,
        i
          ? xt(t)
            ? function (o) {
                return ((s = t(o)), Math.abs(s - o) <= r ? s : o);
              }
            : function (o) {
                for (
                  var a = parseFloat(s ? o.x : o),
                    l = parseFloat(s ? o.y : 0),
                    u = Ue,
                    c = 0,
                    f = t.length,
                    h,
                    d;
                  f--;
                )
                  (s
                    ? ((h = t[f].x - a), (d = t[f].y - l), (h = h * h + d * d))
                    : (h = Math.abs(t[f] - a)),
                    h < u && ((u = h), (c = f)));
                return ((c = !r || u <= r ? t[c] : o), s || c === o || Ci(o) ? c : c + te(o));
              }
          : ca(t)
      )
    );
  },
  gh = function (t, e, i, r) {
    return qi(ie(t) ? !e : i === !0 ? !!(i = 0) : !r, function () {
      return ie(t)
        ? t[~~(Math.random() * t.length)]
        : (i = i || 1e-5) &&
            (r = i < 1 ? Math.pow(10, (i + '').length - 2) : 1) &&
            Math.floor(Math.round((t - i / 2 + Math.random() * (e - t + i * 0.99)) / i) * i * r) /
              r;
    });
  },
  p0 = function () {
    for (var t = arguments.length, e = new Array(t), i = 0; i < t; i++) e[i] = arguments[i];
    return function (r) {
      return e.reduce(function (s, o) {
        return o(s);
      }, r);
    };
  },
  m0 = function (t, e) {
    return function (i) {
      return t(parseFloat(i)) + (e || te(i));
    };
  },
  g0 = function (t, e, i) {
    return yh(t, e, 0, 1, i);
  },
  _h = function (t, e, i) {
    return qi(i, function (r) {
      return t[~~e(r)];
    });
  },
  _0 = function n(t, e, i) {
    var r = e - t;
    return ie(t)
      ? _h(t, n(0, t.length), e)
      : qi(i, function (s) {
          return ((r + ((s - t) % r)) % r) + t;
        });
  },
  y0 = function n(t, e, i) {
    var r = e - t,
      s = r * 2;
    return ie(t)
      ? _h(t, n(0, t.length - 1), e)
      : qi(i, function (o) {
          return ((o = (s + ((o - t) % s)) % s || 0), t + (o > r ? s - o : o));
        });
  },
  qr = function (t) {
    return t.replace(Z_, function (e) {
      var i = e.indexOf('[') + 1,
        r = e.substring(i || 7, i ? e.indexOf(']') : e.length - 1).split(Q_);
      return gh(i ? r : +r[0], i ? 0 : +r[1], +r[2] || 1e-5);
    });
  },
  yh = function (t, e, i, r, s) {
    var o = e - t,
      a = r - i;
    return qi(s, function (l) {
      return i + (((l - t) / o) * a || 0);
    });
  },
  v0 = function n(t, e, i, r) {
    var s = isNaN(t + e)
      ? 0
      : function (d) {
          return (1 - d) * t + d * e;
        };
    if (!s) {
      var o = Nt(t),
        a = {},
        l,
        u,
        c,
        f,
        h;
      if ((i === !0 && (r = 1) && (i = null), o)) ((t = { p: t }), (e = { p: e }));
      else if (ie(t) && !ie(e)) {
        for (c = [], f = t.length, h = f - 2, u = 1; u < f; u++) c.push(n(t[u - 1], t[u]));
        (f--,
          (s = function (m) {
            m *= f;
            var p = Math.min(h, ~~m);
            return c[p](m - p);
          }),
          (i = e));
      } else r || (t = er(ie(t) ? [] : {}, t));
      if (!c) {
        for (l in e) cl.call(a, t, l, 'get', e[l]);
        s = function (m) {
          return pl(m, a) || (o ? t.p : t);
        };
      }
    }
    return qi(i, s);
  },
  Xu = function (t, e, i) {
    var r = t.labels,
      s = Ue,
      o,
      a,
      l;
    for (o in r) ((a = r[o] - e), a < 0 == !!i && a && s > (a = Math.abs(a)) && ((l = o), (s = a)));
    return l;
  },
  Re = function (t, e, i) {
    var r = t.vars,
      s = r[e],
      o = ct,
      a = t._ctx,
      l,
      u,
      c;
    if (s)
      return (
        (l = r[e + 'Params']),
        (u = r.callbackScope || t),
        i && ji.length && Hs(),
        a && (ct = a),
        (c = l ? s.apply(u, l) : s.call(u)),
        (ct = o),
        c
      );
  },
  yr = function (t) {
    return (
      $i(t),
      t.scrollTrigger && t.scrollTrigger.kill(!!$t),
      t.progress() < 1 && Re(t, 'onInterrupt'),
      t
    );
  },
  Un,
  vh = [],
  xh = function (t) {
    if (t)
      if (((t = (!t.name && t.default) || t), nl() || t.headless)) {
        var e = t.name,
          i = xt(t),
          r =
            e && !i && t.init
              ? function () {
                  this._props = [];
                }
              : t,
          s = { init: Kr, render: pl, add: cl, kill: L0, modifier: F0, rawVars: 0 },
          o = { targetTest: 0, get: 0, getSetter: dl, aliases: {}, register: 0 };
        if ((rr(), t !== r)) {
          if (Ce[e]) return;
          (Fe(r, Fe(Ks(t, s), o)),
            er(r.prototype, er(s, Ks(t, o))),
            (Ce[(r.prop = e)] = r),
            t.targetTest && (Vs.push(r), (ol[e] = 1)),
            (e = (e === 'css' ? 'CSS' : e.charAt(0).toUpperCase() + e.substr(1)) + 'Plugin'));
        }
        (ih(e, r), t.register && t.register(xe, r, ye));
      } else vh.push(t);
  },
  st = 255,
  vr = {
    aqua: [0, st, st],
    lime: [0, st, 0],
    silver: [192, 192, 192],
    black: [0, 0, 0],
    maroon: [128, 0, 0],
    teal: [0, 128, 128],
    blue: [0, 0, st],
    navy: [0, 0, 128],
    white: [st, st, st],
    olive: [128, 128, 0],
    yellow: [st, st, 0],
    orange: [st, 165, 0],
    gray: [128, 128, 128],
    purple: [128, 0, 128],
    green: [0, 128, 0],
    red: [st, 0, 0],
    pink: [st, 192, 203],
    cyan: [0, st, st],
    transparent: [st, st, st, 0],
  },
  ko = function (t, e, i) {
    return (
      (t += t < 0 ? 1 : t > 1 ? -1 : 0),
      ((t * 6 < 1
        ? e + (i - e) * t * 6
        : t < 0.5
          ? i
          : t * 3 < 2
            ? e + (i - e) * (2 / 3 - t) * 6
            : e) *
        st +
        0.5) |
        0
    );
  },
  Th = function (t, e, i) {
    var r = t ? (Ci(t) ? [t >> 16, (t >> 8) & st, t & st] : 0) : vr.black,
      s,
      o,
      a,
      l,
      u,
      c,
      f,
      h,
      d,
      m;
    if (!r) {
      if ((t.substr(-1) === ',' && (t = t.substr(0, t.length - 1)), vr[t])) r = vr[t];
      else if (t.charAt(0) === '#') {
        if (
          (t.length < 6 &&
            ((s = t.charAt(1)),
            (o = t.charAt(2)),
            (a = t.charAt(3)),
            (t = '#' + s + s + o + o + a + a + (t.length === 5 ? t.charAt(4) + t.charAt(4) : ''))),
          t.length === 9)
        )
          return (
            (r = parseInt(t.substr(1, 6), 16)),
            [r >> 16, (r >> 8) & st, r & st, parseInt(t.substr(7), 16) / 255]
          );
        ((t = parseInt(t.substr(1), 16)), (r = [t >> 16, (t >> 8) & st, t & st]));
      } else if (t.substr(0, 3) === 'hsl') {
        if (((r = m = t.match(ju)), !e))
          ((l = (+r[0] % 360) / 360),
            (u = +r[1] / 100),
            (c = +r[2] / 100),
            (o = c <= 0.5 ? c * (u + 1) : c + u - c * u),
            (s = c * 2 - o),
            r.length > 3 && (r[3] *= 1),
            (r[0] = ko(l + 1 / 3, s, o)),
            (r[1] = ko(l, s, o)),
            (r[2] = ko(l - 1 / 3, s, o)));
        else if (~t.indexOf('=')) return ((r = t.match(Qf)), i && r.length < 4 && (r[3] = 1), r);
      } else r = t.match(ju) || vr.transparent;
      r = r.map(Number);
    }
    return (
      e &&
        !m &&
        ((s = r[0] / st),
        (o = r[1] / st),
        (a = r[2] / st),
        (f = Math.max(s, o, a)),
        (h = Math.min(s, o, a)),
        (c = (f + h) / 2),
        f === h
          ? (l = u = 0)
          : ((d = f - h),
            (u = c > 0.5 ? d / (2 - f - h) : d / (f + h)),
            (l =
              f === s
                ? (o - a) / d + (o < a ? 6 : 0)
                : f === o
                  ? (a - s) / d + 2
                  : (s - o) / d + 4),
            (l *= 60)),
        (r[0] = ~~(l + 0.5)),
        (r[1] = ~~(u * 100 + 0.5)),
        (r[2] = ~~(c * 100 + 0.5))),
      i && r.length < 4 && (r[3] = 1),
      r
    );
  },
  bh = function (t) {
    var e = [],
      i = [],
      r = -1;
    return (
      t.split(Ui).forEach(function (s) {
        var o = s.match(jn) || [];
        (e.push.apply(e, o), i.push((r += o.length + 1)));
      }),
      (e.c = i),
      e
    );
  },
  Gu = function (t, e, i) {
    var r = '',
      s = (t + r).match(Ui),
      o = e ? 'hsla(' : 'rgba(',
      a = 0,
      l,
      u,
      c,
      f;
    if (!s) return t;
    if (
      ((s = s.map(function (h) {
        return (
          (h = Th(h, e, 1)) &&
          o + (e ? h[0] + ',' + h[1] + '%,' + h[2] + '%,' + h[3] : h.join(',')) + ')'
        );
      })),
      i && ((c = bh(t)), (l = i.c), l.join(r) !== c.c.join(r)))
    )
      for (u = t.replace(Ui, '1').split(jn), f = u.length - 1; a < f; a++)
        r +=
          u[a] +
          (~l.indexOf(a) ? s.shift() || o + '0,0,0,0)' : (c.length ? c : s.length ? s : i).shift());
    if (!u) for (u = t.split(Ui), f = u.length - 1; a < f; a++) r += u[a] + s[a];
    return r + u[f];
  },
  Ui = (function () {
    var n = '(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b',
      t;
    for (t in vr) n += '|' + t + '\\b';
    return new RegExp(n + ')', 'gi');
  })(),
  x0 = /hsl[a]?\(/,
  wh = function (t) {
    var e = t.join(' '),
      i;
    if (((Ui.lastIndex = 0), Ui.test(e)))
      return ((i = x0.test(e)), (t[1] = Gu(t[1], i)), (t[0] = Gu(t[0], i, bh(t[1]))), !0);
  },
  Zr,
  Ae = (function () {
    var n = Date.now,
      t = 500,
      e = 33,
      i = n(),
      r = i,
      s = 1e3 / 240,
      o = s,
      a = [],
      l,
      u,
      c,
      f,
      h,
      d,
      m = function p(g) {
        var _ = n() - r,
          y = g === !0,
          b,
          T,
          v,
          C;
        if (
          ((_ > t || _ < 0) && (i += _ - e),
          (r += _),
          (v = r - i),
          (b = v - o),
          (b > 0 || y) &&
            ((C = ++f.frame),
            (h = v - f.time * 1e3),
            (f.time = v = v / 1e3),
            (o += b + (b >= s ? 4 : s - b)),
            (T = 1)),
          y || (l = u(p)),
          T)
        )
          for (d = 0; d < a.length; d++) a[d](v, h, C, g);
      };
    return (
      (f = {
        time: 0,
        frame: 0,
        tick: function () {
          m(!0);
        },
        deltaRatio: function (g) {
          return h / (1e3 / (g || 60));
        },
        wake: function () {
          th &&
            (!ra &&
              nl() &&
              ((ni = ra = window),
              (rl = ni.document || {}),
              (Oe.gsap = xe),
              (ni.gsapVersions || (ni.gsapVersions = [])).push(xe.version),
              eh(Gs || ni.GreenSockGlobals || (!ni.gsap && ni) || {}),
              vh.forEach(xh)),
            (c = typeof requestAnimationFrame < 'u' && requestAnimationFrame),
            l && f.sleep(),
            (u =
              c ||
              function (g) {
                return setTimeout(g, (o - f.time * 1e3 + 1) | 0);
              }),
            (Zr = 1),
            m(2));
        },
        sleep: function () {
          ((c ? cancelAnimationFrame : clearTimeout)(l), (Zr = 0), (u = Kr));
        },
        lagSmoothing: function (g, _) {
          ((t = g || 1 / 0), (e = Math.min(_ || 33, t)));
        },
        fps: function (g) {
          ((s = 1e3 / (g || 240)), (o = f.time * 1e3 + s));
        },
        add: function (g, _, y) {
          var b = _
            ? function (T, v, C, w) {
                (g(T, v, C, w), f.remove(b));
              }
            : g;
          return (f.remove(g), a[y ? 'unshift' : 'push'](b), rr(), b);
        },
        remove: function (g, _) {
          ~(_ = a.indexOf(g)) && a.splice(_, 1) && d >= _ && d--;
        },
        _listeners: a,
      }),
      f
    );
  })(),
  rr = function () {
    return !Zr && Ae.wake();
  },
  Q = {},
  T0 = /^[\d.\-M][\d.\-,\s]/,
  b0 = /["']/g,
  w0 = function (t) {
    for (
      var e = {}, i = t.substr(1, t.length - 3).split(':'), r = i[0], s = 1, o = i.length, a, l, u;
      s < o;
      s++
    )
      ((l = i[s]),
        (a = s !== o - 1 ? l.lastIndexOf(',') : l.length),
        (u = l.substr(0, a)),
        (e[r] = isNaN(u) ? u.replace(b0, '').trim() : +u),
        (r = l.substr(a + 1).trim()));
    return e;
  },
  S0 = function (t) {
    var e = t.indexOf('(') + 1,
      i = t.indexOf(')'),
      r = t.indexOf('(', e);
    return t.substring(e, ~r && r < i ? t.indexOf(')', i + 1) : i);
  },
  P0 = function (t) {
    var e = (t + '').split('('),
      i = Q[e[0]];
    return i && e.length > 1 && i.config
      ? i.config.apply(null, ~t.indexOf('{') ? [w0(e[1])] : S0(t).split(',').map(oh))
      : Q._CE && T0.test(t)
        ? Q._CE('', t)
        : i;
  },
  C0 = function (t) {
    return function (e) {
      return 1 - t(1 - e);
    };
  },
  _n = function (t, e) {
    return (t && (xt(t) ? t : Q[t] || P0(t))) || e;
  },
  Cn = function (t, e, i, r) {
    (i === void 0 &&
      (i = function (l) {
        return 1 - e(1 - l);
      }),
      r === void 0 &&
        (r = function (l) {
          return l < 0.5 ? e(l * 2) / 2 : 1 - e((1 - l) * 2) / 2;
        }));
    var s = { easeIn: e, easeOut: i, easeInOut: r },
      o;
    return (
      _e(t, function (a) {
        ((Q[a] = Oe[a] = s), (Q[(o = a.toLowerCase())] = i));
        for (var l in s)
          Q[o + (l === 'easeIn' ? '.in' : l === 'easeOut' ? '.out' : '.inOut')] = Q[a + '.' + l] =
            s[l];
      }),
      s
    );
  },
  Sh = function (t) {
    return function (e) {
      return e < 0.5 ? (1 - t(1 - e * 2)) / 2 : 0.5 + t((e - 0.5) * 2) / 2;
    };
  },
  Eo = function n(t, e, i) {
    var r = e >= 1 ? e : 1,
      s = (i || (t ? 0.3 : 0.45)) / (e < 1 ? e : 1),
      o = (s / na) * (Math.asin(1 / r) || 0),
      a = function (c) {
        return c === 1 ? 1 : r * Math.pow(2, -10 * c) * q_((c - o) * s) + 1;
      },
      l =
        t === 'out'
          ? a
          : t === 'in'
            ? function (u) {
                return 1 - a(1 - u);
              }
            : Sh(a);
    return (
      (s = na / s),
      (l.config = function (u, c) {
        return n(t, u, c);
      }),
      l
    );
  },
  Vo = function n(t, e) {
    e === void 0 && (e = 1.70158);
    var i = function (o) {
        return o ? --o * o * ((e + 1) * o + e) + 1 : 0;
      },
      r =
        t === 'out'
          ? i
          : t === 'in'
            ? function (s) {
                return 1 - i(1 - s);
              }
            : Sh(i);
    return (
      (r.config = function (s) {
        return n(t, s);
      }),
      r
    );
  };
_e('Linear,Quad,Cubic,Quart,Quint,Strong', function (n, t) {
  var e = t < 5 ? t + 1 : t;
  Cn(
    n + ',Power' + (e - 1),
    t
      ? function (i) {
          return Math.pow(i, e);
        }
      : function (i) {
          return i;
        },
    function (i) {
      return 1 - Math.pow(1 - i, e);
    },
    function (i) {
      return i < 0.5 ? Math.pow(i * 2, e) / 2 : 1 - Math.pow((1 - i) * 2, e) / 2;
    }
  );
});
Q.Linear.easeNone = Q.none = Q.Linear.easeIn;
Cn('Elastic', Eo('in'), Eo('out'), Eo());
(function (n, t) {
  var e = 1 / t,
    i = 2 * e,
    r = 2.5 * e,
    s = function (a) {
      return a < e
        ? n * a * a
        : a < i
          ? n * Math.pow(a - 1.5 / t, 2) + 0.75
          : a < r
            ? n * (a -= 2.25 / t) * a + 0.9375
            : n * Math.pow(a - 2.625 / t, 2) + 0.984375;
    };
  Cn(
    'Bounce',
    function (o) {
      return 1 - s(1 - o);
    },
    s
  );
})(7.5625, 2.75);
Cn('Expo', function (n) {
  return Math.pow(2, 10 * (n - 1)) * n + n * n * n * n * n * n * (1 - n);
});
Cn('Circ', function (n) {
  return -(qf(1 - n * n) - 1);
});
Cn('Sine', function (n) {
  return n === 1 ? 1 : -K_(n * G_) + 1;
});
Cn('Back', Vo('in'), Vo('out'), Vo());
Q.SteppedEase =
  Q.steps =
  Oe.SteppedEase =
    {
      config: function (t, e) {
        t === void 0 && (t = 1);
        var i = 1 / t,
          r = t + (e ? 0 : 1),
          s = e ? 1 : 0,
          o = 1 - ot;
        return function (a) {
          return (((r * ls(0, o, a)) | 0) + s) * i;
        };
      },
    };
Gr.ease = Q['quad.out'];
_e('onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt', function (n) {
  return (al += n + ',' + n + 'Params,');
});
var Ph = function (t, e) {
    ((this.id = H_++),
      (t._gsap = this),
      (this.target = t),
      (this.harness = e),
      (this.get = e ? e.get : rh),
      (this.set = e ? e.getSetter : dl));
  },
  Qr = (function () {
    function n(e) {
      ((this.vars = e),
        (this._delay = +e.delay || 0),
        (this._repeat = e.repeat === 1 / 0 ? -2 : e.repeat || 0) &&
          ((this._rDelay = e.repeatDelay || 0), (this._yoyo = !!e.yoyo || !!e.yoyoEase)),
        (this._ts = 1),
        nr(this, +e.duration, 1, 1),
        (this.data = e.data),
        ct && ((this._ctx = ct), ct.data.push(this)),
        Zr || Ae.wake());
    }
    var t = n.prototype;
    return (
      (t.delay = function (i) {
        return i || i === 0
          ? (this.parent &&
              this.parent.smoothChildTiming &&
              this.startTime(this._start + i - this._delay),
            (this._delay = i),
            this)
          : this._delay;
      }),
      (t.duration = function (i) {
        return arguments.length
          ? this.totalDuration(this._repeat > 0 ? i + (i + this._rDelay) * this._repeat : i)
          : this.totalDuration() && this._dur;
      }),
      (t.totalDuration = function (i) {
        return arguments.length
          ? ((this._dirty = 0),
            nr(this, this._repeat < 0 ? i : (i - this._repeat * this._rDelay) / (this._repeat + 1)))
          : this._tDur;
      }),
      (t.totalTime = function (i, r) {
        if ((rr(), !arguments.length)) return this._tTime;
        var s = this._dp;
        if (s && s.smoothChildTiming && this._ts) {
          for (po(this, i), !s._dp || s.parent || uh(s, this); s && s.parent;)
            (s.parent._time !==
              s._start +
                (s._ts >= 0 ? s._tTime / s._ts : (s.totalDuration() - s._tTime) / -s._ts) &&
              s.totalTime(s._tTime, !0),
              (s = s.parent));
          !this.parent &&
            this._dp.autoRemoveChildren &&
            ((this._ts > 0 && i < this._tDur) || (this._ts < 0 && i > 0) || (!this._tDur && !i)) &&
            si(this._dp, this, this._start - this._delay);
        }
        return (
          (this._tTime !== i ||
            (!this._dur && !r) ||
            (this._initted && Math.abs(this._zTime) === ot) ||
            (!this._initted && this._dur && i) ||
            (!i && !this._initted && (this.add || this._ptLookup))) &&
            (this._ts || (this._pTime = i), sh(this, i, r)),
          this
        );
      }),
      (t.time = function (i, r) {
        return arguments.length
          ? this.totalTime(
              Math.min(this.totalDuration(), i + Yu(this)) % (this._dur + this._rDelay) ||
                (i ? this._dur : 0),
              r
            )
          : this._time;
      }),
      (t.totalProgress = function (i, r) {
        return arguments.length
          ? this.totalTime(this.totalDuration() * i, r)
          : this.totalDuration()
            ? Math.min(1, this._tTime / this._tDur)
            : this.rawTime() >= 0 && this._initted
              ? 1
              : 0;
      }),
      (t.progress = function (i, r) {
        return arguments.length
          ? this.totalTime(
              this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - i : i) + Yu(this),
              r
            )
          : this.duration()
            ? Math.min(1, this._time / this._dur)
            : this.rawTime() > 0
              ? 1
              : 0;
      }),
      (t.iteration = function (i, r) {
        var s = this.duration() + this._rDelay;
        return arguments.length
          ? this.totalTime(this._time + (i - 1) * s, r)
          : this._repeat
            ? ir(this._tTime, s) + 1
            : 1;
      }),
      (t.timeScale = function (i, r) {
        if (!arguments.length) return this._rts === -ot ? 0 : this._rts;
        if (this._rts === i) return this;
        var s = this.parent && this._ts ? qs(this.parent._time, this) : this._tTime;
        return (
          (this._rts = +i || 0),
          (this._ts = this._ps || i === -ot ? 0 : this._rts),
          this.totalTime(ls(-Math.abs(this._delay), this.totalDuration(), s), r !== !1),
          ho(this),
          o0(this)
        );
      }),
      (t.paused = function (i) {
        return arguments.length
          ? (this._ps !== i &&
              ((this._ps = i),
              i
                ? ((this._pTime = this._tTime || Math.max(-this._delay, this.rawTime())),
                  (this._ts = this._act = 0))
                : (rr(),
                  (this._ts = this._rts),
                  this.totalTime(
                    this.parent && !this.parent.smoothChildTiming
                      ? this.rawTime()
                      : this._tTime || this._pTime,
                    this.progress() === 1 && Math.abs(this._zTime) !== ot && (this._tTime -= ot)
                  ))),
            this)
          : this._ps;
      }),
      (t.startTime = function (i) {
        if (arguments.length) {
          this._start = ht(i);
          var r = this.parent || this._dp;
          return (r && (r._sort || !this.parent) && si(r, this, this._start - this._delay), this);
        }
        return this._start;
      }),
      (t.endTime = function (i) {
        return (
          this._start + (ge(i) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1)
        );
      }),
      (t.rawTime = function (i) {
        var r = this.parent || this._dp;
        return r
          ? i && (!this._ts || (this._repeat && this._time && this.totalProgress() < 1))
            ? this._tTime % (this._dur + this._rDelay)
            : this._ts
              ? qs(r.rawTime(i), this)
              : this._tTime
          : this._tTime;
      }),
      (t.revert = function (i) {
        i === void 0 && (i = i0);
        var r = $t;
        return (
          ($t = i),
          ul(this) &&
            (this.timeline && this.timeline.revert(i), this.totalTime(-0.01, i.suppressEvents)),
          this.data !== 'nested' && i.kill !== !1 && this.kill(),
          ($t = r),
          this
        );
      }),
      (t.globalTime = function (i) {
        for (var r = this, s = arguments.length ? i : r.rawTime(); r;)
          ((s = r._start + s / (Math.abs(r._ts) || 1)), (r = r._dp));
        return !this.parent && this._sat ? this._sat.globalTime(i) : s;
      }),
      (t.repeat = function (i) {
        return arguments.length
          ? ((this._repeat = i === 1 / 0 ? -2 : i), $u(this))
          : this._repeat === -2
            ? 1 / 0
            : this._repeat;
      }),
      (t.repeatDelay = function (i) {
        if (arguments.length) {
          var r = this._time;
          return ((this._rDelay = i), $u(this), r ? this.time(r) : this);
        }
        return this._rDelay;
      }),
      (t.yoyo = function (i) {
        return arguments.length ? ((this._yoyo = i), this) : this._yoyo;
      }),
      (t.seek = function (i, r) {
        return this.totalTime(Ne(this, i), ge(r));
      }),
      (t.restart = function (i, r) {
        return (
          this.play().totalTime(i ? -this._delay : 0, ge(r)),
          this._dur || (this._zTime = -ot),
          this
        );
      }),
      (t.play = function (i, r) {
        return (i != null && this.seek(i, r), this.reversed(!1).paused(!1));
      }),
      (t.reverse = function (i, r) {
        return (i != null && this.seek(i || this.totalDuration(), r), this.reversed(!0).paused(!1));
      }),
      (t.pause = function (i, r) {
        return (i != null && this.seek(i, r), this.paused(!0));
      }),
      (t.resume = function () {
        return this.paused(!1);
      }),
      (t.reversed = function (i) {
        return arguments.length
          ? (!!i !== this.reversed() && this.timeScale(-this._rts || (i ? -ot : 0)), this)
          : this._rts < 0;
      }),
      (t.invalidate = function () {
        return ((this._initted = this._act = 0), (this._zTime = -ot), this);
      }),
      (t.isActive = function () {
        var i = this.parent || this._dp,
          r = this._start,
          s;
        return !!(
          !i ||
          (this._ts &&
            this._initted &&
            i.isActive() &&
            (s = i.rawTime(!0)) >= r &&
            s < this.endTime(!0) - ot)
        );
      }),
      (t.eventCallback = function (i, r, s) {
        var o = this.vars;
        return arguments.length > 1
          ? (r
              ? ((o[i] = r), s && (o[i + 'Params'] = s), i === 'onUpdate' && (this._onUpdate = r))
              : delete o[i],
            this)
          : o[i];
      }),
      (t.then = function (i) {
        var r = this,
          s = r._prom;
        return new Promise(function (o) {
          var a = xt(i) ? i : ah,
            l = function () {
              var c = r.then;
              ((r.then = null),
                s && s(),
                xt(a) && (a = a(r)) && (a.then || a === r) && (r.then = c),
                o(a),
                (r.then = c));
            };
          (r._initted && r.totalProgress() === 1 && r._ts >= 0) || (!r._tTime && r._ts < 0)
            ? l()
            : (r._prom = l);
        });
      }),
      (t.kill = function () {
        yr(this);
      }),
      n
    );
  })();
Fe(Qr.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -ot,
  _prom: 0,
  _ps: !1,
  _rts: 1,
});
var me = (function (n) {
  Kf(t, n);
  function t(i, r) {
    var s;
    return (
      i === void 0 && (i = {}),
      (s = n.call(this, i) || this),
      (s.labels = {}),
      (s.smoothChildTiming = !!i.smoothChildTiming),
      (s.autoRemoveChildren = !!i.autoRemoveChildren),
      (s._sort = ge(i.sortChildren)),
      dt && si(i.parent || dt, _i(s), r),
      i.reversed && s.reverse(),
      i.paused && s.paused(!0),
      i.scrollTrigger && ch(_i(s), i.scrollTrigger),
      s
    );
  }
  var e = t.prototype;
  return (
    (e.to = function (r, s, o) {
      return (Rr(0, arguments, this), this);
    }),
    (e.from = function (r, s, o) {
      return (Rr(1, arguments, this), this);
    }),
    (e.fromTo = function (r, s, o, a) {
      return (Rr(2, arguments, this), this);
    }),
    (e.set = function (r, s, o) {
      return (
        (s.duration = 0),
        (s.parent = this),
        Dr(s).repeatDelay || (s.repeat = 0),
        (s.immediateRender = !!s.immediateRender),
        new Rt(r, s, Ne(this, o), 1),
        this
      );
    }),
    (e.call = function (r, s, o) {
      return si(this, Rt.delayedCall(0, r, s), o);
    }),
    (e.staggerTo = function (r, s, o, a, l, u, c) {
      return (
        (o.duration = s),
        (o.stagger = o.stagger || a),
        (o.onComplete = u),
        (o.onCompleteParams = c),
        (o.parent = this),
        new Rt(r, o, Ne(this, l)),
        this
      );
    }),
    (e.staggerFrom = function (r, s, o, a, l, u, c) {
      return (
        (o.runBackwards = 1),
        (Dr(o).immediateRender = ge(o.immediateRender)),
        this.staggerTo(r, s, o, a, l, u, c)
      );
    }),
    (e.staggerFromTo = function (r, s, o, a, l, u, c, f) {
      return (
        (a.startAt = o),
        (Dr(a).immediateRender = ge(a.immediateRender)),
        this.staggerTo(r, s, a, l, u, c, f)
      );
    }),
    (e.render = function (r, s, o) {
      var a = this._time,
        l = this._dirty ? this.totalDuration() : this._tDur,
        u = this._dur,
        c = r <= 0 ? 0 : ht(r),
        f = this._zTime < 0 != r < 0 && (this._initted || !u),
        h,
        d,
        m,
        p,
        g,
        _,
        y,
        b,
        T,
        v,
        C,
        w;
      if ((this !== dt && c > l && r >= 0 && (c = l), c !== this._tTime || o || f)) {
        if (
          (a !== this._time && u && ((c += this._time - a), (r += this._time - a)),
          (h = c),
          (T = this._start),
          (b = this._ts),
          (_ = !b),
          f && (u || (a = this._zTime), (r || !s) && (this._zTime = r)),
          this._repeat)
        ) {
          if (((C = this._yoyo), (g = u + this._rDelay), this._repeat < -1 && r < 0))
            return this.totalTime(g * 100 + r, s, o);
          if (
            ((h = ht(c % g)),
            c === l
              ? ((p = this._repeat), (h = u))
              : ((v = ht(c / g)), (p = ~~v), p && p === v && ((h = u), p--), h > u && (h = u)),
            (v = ir(this._tTime, g)),
            !a && this._tTime && v !== p && this._tTime - v * g - this._dur <= 0 && (v = p),
            C && p & 1 && ((h = u - h), (w = 1)),
            p !== v && !this._lock)
          ) {
            var P = C && v & 1,
              A = P === (C && p & 1);
            if (
              (p < v && (P = !P),
              (a = P ? 0 : c % u ? u : c),
              (this._lock = 1),
              (this.render(a || (w ? 0 : ht(p * g)), s, !u)._lock = 0),
              (this._tTime = c),
              !s && this.parent && Re(this, 'onRepeat'),
              this.vars.repeatRefresh && !w && ((this.invalidate()._lock = 1), (v = p)),
              (a && a !== this._time) ||
                _ !== !this._ts ||
                (this.vars.onRepeat && !this.parent && !this._act))
            )
              return this;
            if (
              ((u = this._dur),
              (l = this._tDur),
              A &&
                ((this._lock = 2),
                (a = P ? u : -1e-4),
                this.render(a, !0),
                this.vars.repeatRefresh && !w && this.invalidate()),
              (this._lock = 0),
              !this._ts && !_)
            )
              return this;
          }
        }
        if (
          (this._hasPause &&
            !this._forcing &&
            this._lock < 2 &&
            ((y = c0(this, ht(a), ht(h))), y && (c -= h - (h = y._start))),
          (this._tTime = c),
          (this._time = h),
          (this._act = !!b),
          this._initted ||
            ((this._onUpdate = this.vars.onUpdate),
            (this._initted = 1),
            (this._zTime = r),
            (a = 0)),
          !a && c && u && !s && !v && (Re(this, 'onStart'), this._tTime !== c))
        )
          return this;
        if (h >= a && r >= 0)
          for (d = this._first; d;) {
            if (((m = d._next), (d._act || h >= d._start) && d._ts && y !== d)) {
              if (d.parent !== this) return this.render(r, s, o);
              if (
                (d.render(
                  d._ts > 0
                    ? (h - d._start) * d._ts
                    : (d._dirty ? d.totalDuration() : d._tDur) + (h - d._start) * d._ts,
                  s,
                  o
                ),
                h !== this._time || (!this._ts && !_))
              ) {
                ((y = 0), m && (c += this._zTime = -ot));
                break;
              }
            }
            d = m;
          }
        else {
          d = this._last;
          for (var M = r < 0 ? r : h; d;) {
            if (((m = d._prev), (d._act || M <= d._end) && d._ts && y !== d)) {
              if (d.parent !== this) return this.render(r, s, o);
              if (
                (d.render(
                  d._ts > 0
                    ? (M - d._start) * d._ts
                    : (d._dirty ? d.totalDuration() : d._tDur) + (M - d._start) * d._ts,
                  s,
                  o || ($t && ul(d))
                ),
                h !== this._time || (!this._ts && !_))
              ) {
                ((y = 0), m && (c += this._zTime = M ? -ot : ot));
                break;
              }
            }
            d = m;
          }
        }
        if (
          y &&
          !s &&
          (this.pause(), (y.render(h >= a ? 0 : -ot)._zTime = h >= a ? 1 : -1), this._ts)
        )
          return ((this._start = T), ho(this), this.render(r, s, o));
        (this._onUpdate && !s && Re(this, 'onUpdate', !0),
          ((c === l && this._tTime >= this.totalDuration()) || (!c && a)) &&
            (T === this._start || Math.abs(b) !== Math.abs(this._ts)) &&
            (this._lock ||
              ((r || !u) && ((c === l && this._ts > 0) || (!c && this._ts < 0)) && $i(this, 1),
              !s &&
                !(r < 0 && !a) &&
                (c || a || !l) &&
                (Re(this, c === l && r >= 0 ? 'onComplete' : 'onReverseComplete', !0),
                this._prom && !(c < l && this.timeScale() > 0) && this._prom()))));
      }
      return this;
    }),
    (e.add = function (r, s) {
      var o = this;
      if ((Ci(s) || (s = Ne(this, s, r)), !(r instanceof Qr))) {
        if (ie(r))
          return (
            r.forEach(function (a) {
              return o.add(a, s);
            }),
            this
          );
        if (Nt(r)) return this.addLabel(r, s);
        if (xt(r)) r = Rt.delayedCall(0, r);
        else return this;
      }
      return this !== r ? si(this, r, s) : this;
    }),
    (e.getChildren = function (r, s, o, a) {
      (r === void 0 && (r = !0),
        s === void 0 && (s = !0),
        o === void 0 && (o = !0),
        a === void 0 && (a = -Ue));
      for (var l = [], u = this._first; u;)
        (u._start >= a &&
          (u instanceof Rt
            ? s && l.push(u)
            : (o && l.push(u), r && l.push.apply(l, u.getChildren(!0, s, o)))),
          (u = u._next));
      return l;
    }),
    (e.getById = function (r) {
      for (var s = this.getChildren(1, 1, 1), o = s.length; o--;)
        if (s[o].vars.id === r) return s[o];
    }),
    (e.remove = function (r) {
      return Nt(r)
        ? this.removeLabel(r)
        : xt(r)
          ? this.killTweensOf(r)
          : (r.parent === this && fo(this, r),
            r === this._recent && (this._recent = this._last),
            gn(this));
    }),
    (e.totalTime = function (r, s) {
      return arguments.length
        ? ((this._forcing = 1),
          !this._dp &&
            this._ts &&
            (this._start = ht(
              Ae.time - (this._ts > 0 ? r / this._ts : (this.totalDuration() - r) / -this._ts)
            )),
          n.prototype.totalTime.call(this, r, s),
          (this._forcing = 0),
          this)
        : this._tTime;
    }),
    (e.addLabel = function (r, s) {
      return ((this.labels[r] = Ne(this, s)), this);
    }),
    (e.removeLabel = function (r) {
      return (delete this.labels[r], this);
    }),
    (e.addPause = function (r, s, o) {
      var a = Rt.delayedCall(0, s || Kr, o);
      return ((a.data = 'isPause'), (this._hasPause = 1), si(this, a, Ne(this, r)));
    }),
    (e.removePause = function (r) {
      var s = this._first;
      for (r = Ne(this, r); s;) (s._start === r && s.data === 'isPause' && $i(s), (s = s._next));
    }),
    (e.killTweensOf = function (r, s, o) {
      for (var a = this.getTweensOf(r, o), l = a.length; l--;) Li !== a[l] && a[l].kill(r, s);
      return this;
    }),
    (e.getTweensOf = function (r, s) {
      for (var o = [], a = We(r), l = this._first, u = Ci(s), c; l;)
        (l instanceof Rt
          ? n0(l._targets, a) &&
            (u
              ? (!Li || (l._initted && l._ts)) &&
                l.globalTime(0) <= s &&
                l.globalTime(l.totalDuration()) > s
              : !s || l.isActive()) &&
            o.push(l)
          : (c = l.getTweensOf(a, s)).length && o.push.apply(o, c),
          (l = l._next));
      return o;
    }),
    (e.tweenTo = function (r, s) {
      s = s || {};
      var o = this,
        a = Ne(o, r),
        l = s,
        u = l.startAt,
        c = l.onStart,
        f = l.onStartParams,
        h = l.immediateRender,
        d,
        m = Rt.to(
          o,
          Fe(
            {
              ease: s.ease || 'none',
              lazy: !1,
              immediateRender: !1,
              time: a,
              overwrite: 'auto',
              duration:
                s.duration ||
                Math.abs((a - (u && 'time' in u ? u.time : o._time)) / o.timeScale()) ||
                ot,
              onStart: function () {
                if ((o.pause(), !d)) {
                  var g =
                    s.duration ||
                    Math.abs((a - (u && 'time' in u ? u.time : o._time)) / o.timeScale());
                  (m._dur !== g && nr(m, g, 0, 1).render(m._time, !0, !0), (d = 1));
                }
                c && c.apply(m, f || []);
              },
            },
            s
          )
        );
      return h ? m.render(0) : m;
    }),
    (e.tweenFromTo = function (r, s, o) {
      return this.tweenTo(s, Fe({ startAt: { time: Ne(this, r) } }, o));
    }),
    (e.recent = function () {
      return this._recent;
    }),
    (e.nextLabel = function (r) {
      return (r === void 0 && (r = this._time), Xu(this, Ne(this, r)));
    }),
    (e.previousLabel = function (r) {
      return (r === void 0 && (r = this._time), Xu(this, Ne(this, r), 1));
    }),
    (e.currentLabel = function (r) {
      return arguments.length ? this.seek(r, !0) : this.previousLabel(this._time + ot);
    }),
    (e.shiftChildren = function (r, s, o) {
      o === void 0 && (o = 0);
      var a = this._first,
        l = this.labels,
        u;
      for (r = ht(r); a;) (a._start >= o && ((a._start += r), (a._end += r)), (a = a._next));
      if (s) for (u in l) l[u] >= o && (l[u] += r);
      return gn(this);
    }),
    (e.invalidate = function (r) {
      var s = this._first;
      for (this._lock = 0; s;) (s.invalidate(r), (s = s._next));
      return n.prototype.invalidate.call(this, r);
    }),
    (e.clear = function (r) {
      r === void 0 && (r = !0);
      for (var s = this._first, o; s;) ((o = s._next), this.remove(s), (s = o));
      return (
        this._dp && (this._time = this._tTime = this._pTime = 0),
        r && (this.labels = {}),
        gn(this)
      );
    }),
    (e.totalDuration = function (r) {
      var s = 0,
        o = this,
        a = o._last,
        l = Ue,
        u,
        c,
        f;
      if (arguments.length)
        return o.timeScale(
          (o._repeat < 0 ? o.duration() : o.totalDuration()) / (o.reversed() ? -r : r)
        );
      if (o._dirty) {
        for (f = o.parent; a;)
          ((u = a._prev),
            a._dirty && a.totalDuration(),
            (c = a._start),
            c > l && o._sort && a._ts && !o._lock
              ? ((o._lock = 1), (si(o, a, c - a._delay, 1)._lock = 0))
              : (l = c),
            c < 0 &&
              a._ts &&
              ((s -= c),
              ((!f && !o._dp) || (f && f.smoothChildTiming)) &&
                ((o._start += ht(c / o._ts)), (o._time -= c), (o._tTime -= c)),
              o.shiftChildren(-c, !1, -1 / 0),
              (l = 0)),
            a._end > s && a._ts && (s = a._end),
            (a = u));
        (nr(o, o === dt && o._time > s ? o._time : s, 1, 1), (o._dirty = 0));
      }
      return o._tDur;
    }),
    (t.updateRoot = function (r) {
      if ((dt._ts && (sh(dt, qs(r, dt)), (nh = Ae.frame)), Ae.frame >= Uu)) {
        Uu += Ee.autoSleep || 120;
        var s = dt._first;
        if ((!s || !s._ts) && Ee.autoSleep && Ae._listeners.length < 2) {
          for (; s && !s._ts;) s = s._next;
          s || Ae.sleep();
        }
      }
    }),
    t
  );
})(Qr);
Fe(me.prototype, { _lock: 0, _hasPause: 0, _forcing: 0 });
var M0 = function (t, e, i, r, s, o, a) {
    var l = new ye(this._pt, t, e, 0, 1, kh, null, s),
      u = 0,
      c = 0,
      f,
      h,
      d,
      m,
      p,
      g,
      _,
      y;
    for (
      l.b = i,
        l.e = r,
        i += '',
        r += '',
        (_ = ~r.indexOf('random(')) && (r = qr(r)),
        o && ((y = [i, r]), o(y, t, e), (i = y[0]), (r = y[1])),
        h = i.match(Do) || [];
      (f = Do.exec(r));
    )
      ((m = f[0]),
        (p = r.substring(u, f.index)),
        d ? (d = (d + 1) % 5) : p.substr(-5) === 'rgba(' && (d = 1),
        m !== h[c++] &&
          ((g = parseFloat(h[c - 1]) || 0),
          (l._pt = {
            _next: l._pt,
            p: p || c === 1 ? p : ',',
            s: g,
            c: m.charAt(1) === '=' ? Yn(g, m) - g : parseFloat(m) - g,
            m: d && d < 4 ? Math.round : 0,
          }),
          (u = Do.lastIndex)));
    return (
      (l.c = u < r.length ? r.substring(u, r.length) : ''),
      (l.fp = a),
      (Jf.test(r) || _) && (l.e = 0),
      (this._pt = l),
      l
    );
  },
  cl = function (t, e, i, r, s, o, a, l, u, c) {
    xt(r) && (r = r(s || 0, t, o));
    var f = t[e],
      h =
        i !== 'get'
          ? i
          : xt(f)
            ? u
              ? t[e.indexOf('set') || !xt(t['get' + e.substr(3)]) ? e : 'get' + e.substr(3)](u)
              : t[e]()
            : f,
      d = xt(f) ? (u ? E0 : Dh) : hl,
      m;
    if (
      (Nt(r) &&
        (~r.indexOf('random(') && (r = qr(r)),
        r.charAt(1) === '=' && ((m = Yn(h, r) + (te(h) || 0)), (m || m === 0) && (r = m))),
      !c || h !== r || fa)
    )
      return !isNaN(h * r) && r !== ''
        ? ((m = new ye(
            this._pt,
            t,
            e,
            +h || 0,
            r - (h || 0),
            typeof f == 'boolean' ? O0 : Rh,
            0,
            d
          )),
          u && (m.fp = u),
          a && m.modifier(a, this, t),
          (this._pt = m))
        : (!f && !(e in t) && sl(e, r), M0.call(this, t, e, h, r, d, l || Ee.stringFilter, u));
  },
  A0 = function (t, e, i, r, s) {
    if ((xt(t) && (t = kr(t, s, e, i, r)), !fi(t) || (t.style && t.nodeType) || ie(t) || Zf(t)))
      return Nt(t) ? kr(t, s, e, i, r) : t;
    var o = {},
      a;
    for (a in t) o[a] = kr(t[a], s, e, i, r);
    return o;
  },
  Ch = function (t, e, i, r, s, o) {
    var a, l, u, c;
    if (
      Ce[t] &&
      (a = new Ce[t]()).init(s, a.rawVars ? e[t] : A0(e[t], r, s, o, i), i, r, o) !== !1 &&
      ((i._pt = l = new ye(i._pt, s, t, 0, 1, a.render, a, 0, a.priority)), i !== Un)
    )
      for (u = i._ptLookup[i._targets.indexOf(s)], c = a._props.length; c--;) u[a._props[c]] = l;
    return a;
  },
  Li,
  fa,
  fl = function n(t, e, i) {
    var r = t.vars,
      s = r.ease,
      o = r.startAt,
      a = r.immediateRender,
      l = r.lazy,
      u = r.onUpdate,
      c = r.runBackwards,
      f = r.yoyoEase,
      h = r.keyframes,
      d = r.autoRevert,
      m = t._dur,
      p = t._startAt,
      g = t._targets,
      _ = t.parent,
      y = _ && _.data === 'nested' ? _.vars.targets : g,
      b = t._overwrite === 'auto' && !el,
      T = t.timeline,
      v = r.easeReverse || f,
      C,
      w,
      P,
      A,
      M,
      I,
      k,
      G,
      B,
      q,
      H,
      E,
      N;
    if (
      (T && (!h || !s) && (s = 'none'),
      (t._ease = _n(s, Gr.ease)),
      (t._rEase = v && (_n(v) || t._ease)),
      (t._from = !T && !!r.runBackwards),
      t._from && (t.ratio = 1),
      !T || (h && !r.stagger))
    ) {
      if (
        ((G = g[0] ? mn(g[0]).harness : 0),
        (E = G && r[G.prop]),
        (C = Ks(r, ol)),
        p &&
          (p._zTime < 0 && p.progress(1),
          e < 0 && c && a && !d ? p.render(-1, !0) : p.revert(c && m ? Es : e0),
          (p._lazy = 0)),
        o)
      ) {
        if (
          ($i(
            (t._startAt = Rt.set(
              g,
              Fe(
                {
                  data: 'isStart',
                  overwrite: !1,
                  parent: _,
                  immediateRender: !0,
                  lazy: !p && ge(l),
                  startAt: null,
                  delay: 0,
                  onUpdate:
                    u &&
                    function () {
                      return Re(t, 'onUpdate');
                    },
                  stagger: 0,
                },
                o
              )
            ))
          ),
          (t._startAt._dp = 0),
          (t._startAt._sat = t),
          e < 0 && ($t || (!a && !d)) && t._startAt.revert(Es),
          a && m && e <= 0 && i <= 0)
        ) {
          e && (t._zTime = e);
          return;
        }
      } else if (c && m && !p) {
        if (
          (e && (a = !1),
          (P = Fe(
            {
              overwrite: !1,
              data: 'isFromStart',
              lazy: a && !p && ge(l),
              immediateRender: a,
              stagger: 0,
              parent: _,
            },
            C
          )),
          E && (P[G.prop] = E),
          $i((t._startAt = Rt.set(g, P))),
          (t._startAt._dp = 0),
          (t._startAt._sat = t),
          e < 0 && ($t ? t._startAt.revert(Es) : t._startAt.render(-1, !0)),
          (t._zTime = e),
          !a)
        )
          n(t._startAt, ot, ot);
        else if (!e) return;
      }
      for (t._pt = t._ptCache = 0, l = (m && ge(l)) || (l && !m), w = 0; w < g.length; w++) {
        if (
          ((M = g[w]),
          (k = M._gsap || ll(g)[w]._gsap),
          (t._ptLookup[w] = q = {}),
          sa[k.id] && ji.length && Hs(),
          (H = y === g ? w : y.indexOf(M)),
          G &&
            (B = new G()).init(M, E || C, t, H, y) !== !1 &&
            ((t._pt = A = new ye(t._pt, M, B.name, 0, 1, B.render, B, 0, B.priority)),
            B._props.forEach(function (tt) {
              q[tt] = A;
            }),
            B.priority && (I = 1)),
          !G || E)
        )
          for (P in C)
            Ce[P] && (B = Ch(P, C, t, H, M, y))
              ? B.priority && (I = 1)
              : (q[P] = A = cl.call(t, M, P, 'get', C[P], H, y, 0, r.stringFilter));
        (t._op && t._op[w] && t.kill(M, t._op[w]),
          b &&
            t._pt &&
            ((Li = t), dt.killTweensOf(M, q, t.globalTime(e)), (N = !t.parent), (Li = 0)),
          t._pt && l && (sa[k.id] = 1));
      }
      (I && Eh(t), t._onInit && t._onInit(t));
    }
    ((t._onUpdate = u),
      (t._initted = (!t._op || t._pt) && !N),
      h && e <= 0 && T.render(Ue, !0, !0));
  },
  D0 = function (t, e, i, r, s, o, a, l) {
    var u = ((t._pt && t._ptCache) || (t._ptCache = {}))[e],
      c,
      f,
      h,
      d;
    if (!u)
      for (u = t._ptCache[e] = [], h = t._ptLookup, d = t._targets.length; d--;) {
        if (((c = h[d][e]), c && c.d && c.d._pt))
          for (c = c.d._pt; c && c.p !== e && c.fp !== e;) c = c._next;
        if (!c)
          return (
            (fa = 1),
            (t.vars[e] = '+=0'),
            fl(t, a),
            (fa = 0),
            l ? Hr(e + ' not eligible for reset. Try splitting into individual properties') : 1
          );
        u.push(c);
      }
    for (d = u.length; d--;)
      ((f = u[d]),
        (c = f._pt || f),
        (c.s = (r || r === 0) && !s ? r : c.s + (r || 0) + o * c.c),
        (c.c = i - c.s),
        f.e && (f.e = Pt(i) + te(f.e)),
        f.b && (f.b = c.s + te(f.b)));
  },
  R0 = function (t, e) {
    var i = t[0] ? mn(t[0]).harness : 0,
      r = i && i.aliases,
      s,
      o,
      a,
      l;
    if (!r) return e;
    s = er({}, e);
    for (o in r) if (o in s) for (l = r[o].split(','), a = l.length; a--;) s[l[a]] = s[o];
    return s;
  },
  k0 = function (t, e, i, r) {
    var s = e.ease || r || 'power1.inOut',
      o,
      a;
    if (ie(e))
      ((a = i[t] || (i[t] = [])),
        e.forEach(function (l, u) {
          return a.push({ t: (u / (e.length - 1)) * 100, v: l, e: s });
        }));
    else
      for (o in e)
        ((a = i[o] || (i[o] = [])), o === 'ease' || a.push({ t: parseFloat(t), v: e[o], e: s }));
  },
  kr = function (t, e, i, r, s) {
    return xt(t) ? t.call(e, i, r, s) : Nt(t) && ~t.indexOf('random(') ? qr(t) : t;
  },
  Mh = al + 'repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert',
  Ah = {};
_e(Mh + ',id,stagger,delay,duration,paused,scrollTrigger', function (n) {
  return (Ah[n] = 1);
});
var Rt = (function (n) {
  Kf(t, n);
  function t(i, r, s, o) {
    var a;
    (typeof r == 'number' && ((s.duration = r), (r = s), (s = null)),
      (a = n.call(this, o ? r : Dr(r)) || this));
    var l = a.vars,
      u = l.duration,
      c = l.delay,
      f = l.immediateRender,
      h = l.stagger,
      d = l.overwrite,
      m = l.keyframes,
      p = l.defaults,
      g = l.scrollTrigger,
      _ = r.parent || dt,
      y = (ie(i) || Zf(i) ? Ci(i[0]) : 'length' in r) ? [i] : We(i),
      b,
      T,
      v,
      C,
      w,
      P,
      A,
      M;
    if (
      ((a._targets = y.length
        ? ll(y)
        : Hr('GSAP target ' + i + ' not found. https://gsap.com', !Ee.nullTargetWarn) || []),
      (a._ptLookup = []),
      (a._overwrite = d),
      m || h || gs(u) || gs(c))
    ) {
      r = a.vars;
      var I = r.easeReverse || r.yoyoEase;
      if (
        ((b = a.timeline =
          new me({
            data: 'nested',
            defaults: p || {},
            targets: _ && _.data === 'nested' ? _.vars.targets : y,
          })),
        b.kill(),
        (b.parent = b._dp = _i(a)),
        (b._start = 0),
        h || gs(u) || gs(c))
      ) {
        if (((C = y.length), (A = h && ph(h)), fi(h)))
          for (w in h) ~Mh.indexOf(w) && (M || (M = {}), (M[w] = h[w]));
        for (T = 0; T < C; T++)
          ((v = Ks(r, Ah)),
            (v.stagger = 0),
            I && (v.easeReverse = I),
            M && er(v, M),
            (P = y[T]),
            (v.duration = +kr(u, _i(a), T, P, y)),
            (v.delay = (+kr(c, _i(a), T, P, y) || 0) - a._delay),
            !h && C === 1 && v.delay && ((a._delay = c = v.delay), (a._start += c), (v.delay = 0)),
            b.to(P, v, A ? A(T, P, y) : 0),
            (b._ease = Q.none));
        b.duration() ? (u = c = 0) : (a.timeline = 0);
      } else if (m) {
        (Dr(Fe(b.vars.defaults, { ease: 'none' })), (b._ease = _n(m.ease || r.ease || 'none')));
        var k = 0,
          G,
          B,
          q;
        if (ie(m))
          (m.forEach(function (H) {
            return b.to(y, H, '>');
          }),
            b.duration());
        else {
          v = {};
          for (w in m) w === 'ease' || w === 'easeEach' || k0(w, m[w], v, m.easeEach);
          for (w in v)
            for (
              G = v[w].sort(function (H, E) {
                return H.t - E.t;
              }),
                k = 0,
                T = 0;
              T < G.length;
              T++
            )
              ((B = G[T]),
                (q = { ease: B.e, duration: ((B.t - (T ? G[T - 1].t : 0)) / 100) * u }),
                (q[w] = B.v),
                b.to(y, q, k),
                (k += q.duration));
          b.duration() < u && b.to({}, { duration: u - b.duration() });
        }
      }
      u || a.duration((u = b.duration()));
    } else a.timeline = 0;
    return (
      d === !0 && !el && ((Li = _i(a)), dt.killTweensOf(y), (Li = 0)),
      si(_, _i(a), s),
      r.reversed && a.reverse(),
      r.paused && a.paused(!0),
      (f || (!u && !m && a._start === ht(_._time) && ge(f) && a0(_i(a)) && _.data !== 'nested')) &&
        ((a._tTime = -ot), a.render(Math.max(0, -c) || 0)),
      g && ch(_i(a), g),
      a
    );
  }
  var e = t.prototype;
  return (
    (e.render = function (r, s, o) {
      var a = this._time,
        l = this._tDur,
        u = this._dur,
        c = r < 0,
        f = r > l - ot && !c ? l : r < ot ? 0 : r,
        h,
        d,
        m,
        p,
        g,
        _,
        y,
        b;
      if (!u) u0(this, r, s, o);
      else if (
        f !== this._tTime ||
        !r ||
        o ||
        (!this._initted && this._tTime) ||
        (this._startAt && this._zTime < 0 !== c) ||
        this._lazy
      ) {
        if (((h = f), (b = this.timeline), this._repeat)) {
          if (((p = u + this._rDelay), this._repeat < -1 && c))
            return this.totalTime(p * 100 + r, s, o);
          if (
            ((h = ht(f % p)),
            f === l
              ? ((m = this._repeat), (h = u))
              : ((g = ht(f / p)), (m = ~~g), m && m === g ? ((h = u), m--) : h > u && (h = u)),
            (_ = this._yoyo && m & 1),
            _ && (h = u - h),
            (g = ir(this._tTime, p)),
            h === a && !o && this._initted && m === g)
          )
            return ((this._tTime = f), this);
          m !== g &&
            this.vars.repeatRefresh &&
            !_ &&
            !this._lock &&
            h !== p &&
            this._initted &&
            ((this._lock = o = 1), (this.render(ht(p * m), !0).invalidate()._lock = 0));
        }
        if (!this._initted) {
          if (fh(this, c ? r : h, o, s, f)) return ((this._tTime = 0), this);
          if (a !== this._time && !(o && this.vars.repeatRefresh && m !== g)) return this;
          if (u !== this._dur) return this.render(r, s, o);
        }
        if (this._rEase) {
          var T = h < a;
          if (T !== this._inv) {
            var v = T ? a : u - a;
            ((this._inv = T),
              this._from && (this.ratio = 1 - this.ratio),
              (this._invRatio = this.ratio),
              (this._invTime = a),
              (this._invRecip = v ? (T ? -1 : 1) / v : 0),
              (this._invScale = T ? -this.ratio : 1 - this.ratio),
              (this._invEase = T ? this._rEase : this._ease));
          }
          this.ratio = y =
            this._invRatio + this._invScale * this._invEase((h - this._invTime) * this._invRecip);
        } else this.ratio = y = this._ease(h / u);
        if (
          (this._from && (this.ratio = y = 1 - y),
          (this._tTime = f),
          (this._time = h),
          !this._act && this._ts && ((this._act = 1), (this._lazy = 0)),
          !a && f && !s && !g && (Re(this, 'onStart'), this._tTime !== f))
        )
          return this;
        for (d = this._pt; d;) (d.r(y, d.d), (d = d._next));
        ((b && b.render(r < 0 ? r : b._dur * b._ease(h / this._dur), s, o)) ||
          (this._startAt && (this._zTime = r)),
          this._onUpdate && !s && (c && oa(this, r, s, o), Re(this, 'onUpdate')),
          this._repeat &&
            m !== g &&
            this.vars.onRepeat &&
            !s &&
            this.parent &&
            Re(this, 'onRepeat'),
          (f === this._tDur || !f) &&
            this._tTime === f &&
            (c && !this._onUpdate && oa(this, r, !0, !0),
            (r || !u) &&
              ((f === this._tDur && this._ts > 0) || (!f && this._ts < 0)) &&
              $i(this, 1),
            !s &&
              !(c && !a) &&
              (f || a || _) &&
              (Re(this, f === l ? 'onComplete' : 'onReverseComplete', !0),
              this._prom && !(f < l && this.timeScale() > 0) && this._prom())));
      }
      return this;
    }),
    (e.targets = function () {
      return this._targets;
    }),
    (e.invalidate = function (r) {
      return (
        (!r || !this.vars.runBackwards) && (this._startAt = 0),
        (this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0),
        (this._ptLookup = []),
        this.timeline && this.timeline.invalidate(r),
        n.prototype.invalidate.call(this, r)
      );
    }),
    (e.resetTo = function (r, s, o, a, l) {
      (Zr || Ae.wake(), this._ts || this.play());
      var u = Math.min(this._dur, (this._dp._time - this._start) * this._ts),
        c;
      return (
        this._initted || fl(this, u),
        (c = this._ease(u / this._dur)),
        D0(this, r, s, o, a, c, u, l)
          ? this.resetTo(r, s, o, a, 1)
          : (po(this, 0),
            this.parent || lh(this._dp, this, '_first', '_last', this._dp._sort ? '_start' : 0),
            this.render(0))
      );
    }),
    (e.kill = function (r, s) {
      if ((s === void 0 && (s = 'all'), !r && (!s || s === 'all')))
        return (
          (this._lazy = this._pt = 0),
          this.parent ? yr(this) : this.scrollTrigger && this.scrollTrigger.kill(!!$t),
          this
        );
      if (this.timeline) {
        var o = this.timeline.totalDuration();
        return (
          this.timeline.killTweensOf(r, s, Li && Li.vars.overwrite !== !0)._first || yr(this),
          this.parent &&
            o !== this.timeline.totalDuration() &&
            nr(this, (this._dur * this.timeline._tDur) / o, 0, 1),
          this
        );
      }
      var a = this._targets,
        l = r ? We(r) : a,
        u = this._ptLookup,
        c = this._pt,
        f,
        h,
        d,
        m,
        p,
        g,
        _;
      if ((!s || s === 'all') && s0(a, l)) return (s === 'all' && (this._pt = 0), yr(this));
      for (
        f = this._op = this._op || [],
          s !== 'all' &&
            (Nt(s) &&
              ((p = {}),
              _e(s, function (y) {
                return (p[y] = 1);
              }),
              (s = p)),
            (s = R0(a, s))),
          _ = a.length;
        _--;
      )
        if (~l.indexOf(a[_])) {
          ((h = u[_]),
            s === 'all' ? ((f[_] = s), (m = h), (d = {})) : ((d = f[_] = f[_] || {}), (m = s)));
          for (p in m)
            ((g = h && h[p]),
              g && ((!('kill' in g.d) || g.d.kill(p) === !0) && fo(this, g, '_pt'), delete h[p]),
              d !== 'all' && (d[p] = 1));
        }
      return (this._initted && !this._pt && c && yr(this), this);
    }),
    (t.to = function (r, s) {
      return new t(r, s, arguments[2]);
    }),
    (t.from = function (r, s) {
      return Rr(1, arguments);
    }),
    (t.delayedCall = function (r, s, o, a) {
      return new t(s, 0, {
        immediateRender: !1,
        lazy: !1,
        overwrite: !1,
        delay: r,
        onComplete: s,
        onReverseComplete: s,
        onCompleteParams: o,
        onReverseCompleteParams: o,
        callbackScope: a,
      });
    }),
    (t.fromTo = function (r, s, o) {
      return Rr(2, arguments);
    }),
    (t.set = function (r, s) {
      return ((s.duration = 0), s.repeatDelay || (s.repeat = 0), new t(r, s));
    }),
    (t.killTweensOf = function (r, s, o) {
      return dt.killTweensOf(r, s, o);
    }),
    t
  );
})(Qr);
Fe(Rt.prototype, { _targets: [], _lazy: 0, _startAt: 0, _op: 0, _onInit: 0 });
_e('staggerTo,staggerFrom,staggerFromTo', function (n) {
  Rt[n] = function () {
    var t = new me(),
      e = la.call(arguments, 0);
    return (e.splice(n === 'staggerFromTo' ? 5 : 4, 0, 0), t[n].apply(t, e));
  };
});
var hl = function (t, e, i) {
    return (t[e] = i);
  },
  Dh = function (t, e, i) {
    return t[e](i);
  },
  E0 = function (t, e, i, r) {
    return t[e](r.fp, i);
  },
  V0 = function (t, e, i) {
    return t.setAttribute(e, i);
  },
  dl = function (t, e) {
    return xt(t[e]) ? Dh : il(t[e]) && t.setAttribute ? V0 : hl;
  },
  Rh = function (t, e) {
    return e.set(e.t, e.p, Math.round((e.s + e.c * t) * 1e6) / 1e6, e);
  },
  O0 = function (t, e) {
    return e.set(e.t, e.p, !!(e.s + e.c * t), e);
  },
  kh = function (t, e) {
    var i = e._pt,
      r = '';
    if (!t && e.b) r = e.b;
    else if (t === 1 && e.e) r = e.e;
    else {
      for (; i;)
        ((r = i.p + (i.m ? i.m(i.s + i.c * t) : Math.round((i.s + i.c * t) * 1e4) / 1e4) + r),
          (i = i._next));
      r += e.c;
    }
    e.set(e.t, e.p, r, e);
  },
  pl = function (t, e) {
    for (var i = e._pt; i;) (i.r(t, i.d), (i = i._next));
  },
  F0 = function (t, e, i, r) {
    for (var s = this._pt, o; s;) ((o = s._next), s.p === r && s.modifier(t, e, i), (s = o));
  },
  L0 = function (t) {
    for (var e = this._pt, i, r; e;)
      ((r = e._next),
        (e.p === t && !e.op) || e.op === t ? fo(this, e, '_pt') : e.dep || (i = 1),
        (e = r));
    return !i;
  },
  I0 = function (t, e, i, r) {
    r.mSet(t, e, r.m.call(r.tween, i, r.mt), r);
  },
  Eh = function (t) {
    for (var e = t._pt, i, r, s, o; e;) {
      for (i = e._next, r = s; r && r.pr > e.pr;) r = r._next;
      ((e._prev = r ? r._prev : o) ? (e._prev._next = e) : (s = e),
        (e._next = r) ? (r._prev = e) : (o = e),
        (e = i));
    }
    t._pt = s;
  },
  ye = (function () {
    function n(e, i, r, s, o, a, l, u, c) {
      ((this.t = i),
        (this.s = s),
        (this.c = o),
        (this.p = r),
        (this.r = a || Rh),
        (this.d = l || this),
        (this.set = u || hl),
        (this.pr = c || 0),
        (this._next = e),
        e && (e._prev = this));
    }
    var t = n.prototype;
    return (
      (t.modifier = function (i, r, s) {
        ((this.mSet = this.mSet || this.set),
          (this.set = I0),
          (this.m = i),
          (this.mt = s),
          (this.tween = r));
      }),
      n
    );
  })();
_e(
  al +
    'parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse',
  function (n) {
    return (ol[n] = 1);
  }
);
Oe.TweenMax = Oe.TweenLite = Rt;
Oe.TimelineLite = Oe.TimelineMax = me;
dt = new me({
  sortChildren: !1,
  defaults: Gr,
  autoRemoveChildren: !0,
  id: 'root',
  smoothChildTiming: !0,
});
Ee.stringFilter = wh;
var yn = [],
  Os = {},
  B0 = [],
  Hu = 0,
  N0 = 0,
  Oo = function (t) {
    return (Os[t] || B0).map(function (e) {
      return e();
    });
  },
  ha = function () {
    var t = Date.now(),
      e = [];
    t - Hu > 2 &&
      (Oo('matchMediaInit'),
      yn.forEach(function (i) {
        var r = i.queries,
          s = i.conditions,
          o,
          a,
          l,
          u;
        for (a in r)
          ((o = ni.matchMedia(r[a]).matches), o && (l = 1), o !== s[a] && ((s[a] = o), (u = 1)));
        u && (i.revert(), l && e.push(i));
      }),
      Oo('matchMediaRevert'),
      e.forEach(function (i) {
        return i.onMatch(i, function (r) {
          return i.add(null, r);
        });
      }),
      (Hu = t),
      Oo('matchMedia'));
  },
  Vh = (function () {
    function n(e, i) {
      ((this.selector = i && ua(i)),
        (this.data = []),
        (this._r = []),
        (this.isReverted = !1),
        (this.id = N0++),
        e && this.add(e));
    }
    var t = n.prototype;
    return (
      (t.add = function (i, r, s) {
        xt(i) && ((s = r), (r = i), (i = xt));
        var o = this,
          a = function () {
            var u = ct,
              c = o.selector,
              f;
            return (
              u && u !== o && u.data.push(o),
              s && (o.selector = ua(s)),
              (ct = o),
              (f = r.apply(o, arguments)),
              xt(f) && o._r.push(f),
              (ct = u),
              (o.selector = c),
              (o.isReverted = !1),
              f
            );
          };
        return (
          (o.last = a),
          i === xt
            ? a(o, function (l) {
                return o.add(null, l);
              })
            : i
              ? (o[i] = a)
              : a
        );
      }),
      (t.ignore = function (i) {
        var r = ct;
        ((ct = null), i(this), (ct = r));
      }),
      (t.getTweens = function () {
        var i = [];
        return (
          this.data.forEach(function (r) {
            return r instanceof n
              ? i.push.apply(i, r.getTweens())
              : r instanceof Rt && !(r.parent && r.parent.data === 'nested') && i.push(r);
          }),
          i
        );
      }),
      (t.clear = function () {
        this._r.length = this.data.length = 0;
      }),
      (t.kill = function (i, r) {
        var s = this;
        if (
          (i
            ? (function () {
                for (var a = s.getTweens(), l = s.data.length, u; l--;)
                  ((u = s.data[l]),
                    u.data === 'isFlip' &&
                      (u.revert(),
                      u.getChildren(!0, !0, !1).forEach(function (c) {
                        return a.splice(a.indexOf(c), 1);
                      })));
                for (
                  a
                    .map(function (c) {
                      return {
                        g:
                          c._dur || c._delay || (c._sat && !c._sat.vars.immediateRender)
                            ? c.globalTime(0)
                            : -1 / 0,
                        t: c,
                      };
                    })
                    .sort(function (c, f) {
                      return f.g - c.g || -1 / 0;
                    })
                    .forEach(function (c) {
                      return c.t.revert(i);
                    }),
                    l = s.data.length;
                  l--;
                )
                  ((u = s.data[l]),
                    u instanceof me
                      ? u.data !== 'nested' &&
                        (u.scrollTrigger && u.scrollTrigger.revert(), u.kill())
                      : !(u instanceof Rt) && u.revert && u.revert(i));
                (s._r.forEach(function (c) {
                  return c(i, s);
                }),
                  (s.isReverted = !0));
              })()
            : this.data.forEach(function (a) {
                return a.kill && a.kill();
              }),
          this.clear(),
          r)
        )
          for (var o = yn.length; o--;) yn[o].id === this.id && yn.splice(o, 1);
      }),
      (t.revert = function (i) {
        this.kill(i || {});
      }),
      n
    );
  })(),
  z0 = (function () {
    function n(e) {
      ((this.contexts = []), (this.scope = e), ct && ct.data.push(this));
    }
    var t = n.prototype;
    return (
      (t.add = function (i, r, s) {
        fi(i) || (i = { matches: i });
        var o = new Vh(0, s || this.scope),
          a = (o.conditions = {}),
          l,
          u,
          c;
        (ct && !o.selector && (o.selector = ct.selector),
          this.contexts.push(o),
          (r = o.add('onMatch', r)),
          (o.queries = i));
        for (u in i)
          u === 'all'
            ? (c = 1)
            : ((l = ni.matchMedia(i[u])),
              l &&
                (yn.indexOf(o) < 0 && yn.push(o),
                (a[u] = l.matches) && (c = 1),
                l.addListener ? l.addListener(ha) : l.addEventListener('change', ha)));
        return (
          c &&
            r(o, function (f) {
              return o.add(null, f);
            }),
          this
        );
      }),
      (t.revert = function (i) {
        this.kill(i || {});
      }),
      (t.kill = function (i) {
        this.contexts.forEach(function (r) {
          return r.kill(i, !0);
        });
      }),
      n
    );
  })(),
  Zs = {
    registerPlugin: function () {
      for (var t = arguments.length, e = new Array(t), i = 0; i < t; i++) e[i] = arguments[i];
      e.forEach(function (r) {
        return xh(r);
      });
    },
    timeline: function (t) {
      return new me(t);
    },
    getTweensOf: function (t, e) {
      return dt.getTweensOf(t, e);
    },
    getProperty: function (t, e, i, r) {
      Nt(t) && (t = We(t)[0]);
      var s = mn(t || {}).get,
        o = i ? ah : oh;
      return (
        i === 'native' && (i = ''),
        t &&
          (e
            ? o(((Ce[e] && Ce[e].get) || s)(t, e, i, r))
            : function (a, l, u) {
                return o(((Ce[a] && Ce[a].get) || s)(t, a, l, u));
              })
      );
    },
    quickSetter: function (t, e, i) {
      if (((t = We(t)), t.length > 1)) {
        var r = t.map(function (c) {
            return xe.quickSetter(c, e, i);
          }),
          s = r.length;
        return function (c) {
          for (var f = s; f--;) r[f](c);
        };
      }
      t = t[0] || {};
      var o = Ce[e],
        a = mn(t),
        l = (a.harness && (a.harness.aliases || {})[e]) || e,
        u = o
          ? function (c) {
              var f = new o();
              ((Un._pt = 0),
                f.init(t, i ? c + i : c, Un, 0, [t]),
                f.render(1, f),
                Un._pt && pl(1, Un));
            }
          : a.set(t, l);
      return o
        ? u
        : function (c) {
            return u(t, l, i ? c + i : c, a, 1);
          };
    },
    quickTo: function (t, e, i) {
      var r,
        s = xe.to(
          t,
          Fe(((r = {}), (r[e] = '+=0.1'), (r.paused = !0), (r.stagger = 0), r), i || {})
        ),
        o = function (l, u, c) {
          return s.resetTo(e, l, u, c);
        };
      return ((o.tween = s), o);
    },
    isTweening: function (t) {
      return dt.getTweensOf(t, !0).length > 0;
    },
    defaults: function (t) {
      return (t && t.ease && (t.ease = _n(t.ease, Gr.ease)), Wu(Gr, t || {}));
    },
    config: function (t) {
      return Wu(Ee, t || {});
    },
    registerEffect: function (t) {
      var e = t.name,
        i = t.effect,
        r = t.plugins,
        s = t.defaults,
        o = t.extendTimeline;
      ((r || '').split(',').forEach(function (a) {
        return a && !Ce[a] && !Oe[a] && Hr(e + ' effect requires ' + a + ' plugin.');
      }),
        (Ro[e] = function (a, l, u) {
          return i(We(a), Fe(l || {}, s), u);
        }),
        o &&
          (me.prototype[e] = function (a, l, u) {
            return this.add(Ro[e](a, fi(l) ? l : (u = l) && {}, this), u);
          }));
    },
    registerEase: function (t, e) {
      Q[t] = _n(e);
    },
    parseEase: function (t, e) {
      return arguments.length ? _n(t, e) : Q;
    },
    getById: function (t) {
      return dt.getById(t);
    },
    exportRoot: function (t, e) {
      t === void 0 && (t = {});
      var i = new me(t),
        r,
        s;
      for (
        i.smoothChildTiming = ge(t.smoothChildTiming),
          dt.remove(i),
          i._dp = 0,
          i._time = i._tTime = dt._time,
          r = dt._first;
        r;
      )
        ((s = r._next),
          (e || !(!r._dur && r instanceof Rt && r.vars.onComplete === r._targets[0])) &&
            si(i, r, r._start - r._delay),
          (r = s));
      return (si(dt, i, 0), i);
    },
    context: function (t, e) {
      return t ? new Vh(t, e) : ct;
    },
    matchMedia: function (t) {
      return new z0(t);
    },
    matchMediaRefresh: function () {
      return (
        yn.forEach(function (t) {
          var e = t.conditions,
            i,
            r;
          for (r in e) e[r] && ((e[r] = !1), (i = 1));
          i && t.revert();
        }) || ha()
      );
    },
    addEventListener: function (t, e) {
      var i = Os[t] || (Os[t] = []);
      ~i.indexOf(e) || i.push(e);
    },
    removeEventListener: function (t, e) {
      var i = Os[t],
        r = i && i.indexOf(e);
      r >= 0 && i.splice(r, 1);
    },
    utils: {
      wrap: _0,
      wrapYoyo: y0,
      distribute: ph,
      random: gh,
      snap: mh,
      normalize: g0,
      getUnit: te,
      clamp: h0,
      splitColor: Th,
      toArray: We,
      selector: ua,
      mapRange: yh,
      pipe: p0,
      unitize: m0,
      interpolate: v0,
      shuffle: dh,
    },
    install: eh,
    effects: Ro,
    ticker: Ae,
    updateRoot: me.updateRoot,
    plugins: Ce,
    globalTimeline: dt,
    core: {
      PropTween: ye,
      globals: ih,
      Tween: Rt,
      Timeline: me,
      Animation: Qr,
      getCache: mn,
      _removeLinkedListItem: fo,
      reverting: function () {
        return $t;
      },
      context: function (t) {
        return (t && ct && (ct.data.push(t), (t._ctx = ct)), ct);
      },
      suppressOverwrites: function (t) {
        return (el = t);
      },
    },
  };
_e('to,from,fromTo,delayedCall,set,killTweensOf', function (n) {
  return (Zs[n] = Rt[n]);
});
Ae.add(me.updateRoot);
Un = Zs.to({}, { duration: 0 });
var j0 = function (t, e) {
    for (var i = t._pt; i && i.p !== e && i.op !== e && i.fp !== e;) i = i._next;
    return i;
  },
  U0 = function (t, e) {
    var i = t._targets,
      r,
      s,
      o;
    for (r in e)
      for (s = i.length; s--;)
        ((o = t._ptLookup[s][r]),
          o &&
            (o = o.d) &&
            (o._pt && (o = j0(o, r)), o && o.modifier && o.modifier(e[r], t, i[s], r)));
  },
  Fo = function (t, e) {
    return {
      name: t,
      headless: 1,
      rawVars: 1,
      init: function (r, s, o) {
        o._onInit = function (a) {
          var l, u;
          if (
            (Nt(s) &&
              ((l = {}),
              _e(s, function (c) {
                return (l[c] = 1);
              }),
              (s = l)),
            e)
          ) {
            l = {};
            for (u in s) l[u] = e(s[u]);
            s = l;
          }
          U0(a, s);
        };
      },
    };
  },
  xe =
    Zs.registerPlugin(
      {
        name: 'attr',
        init: function (t, e, i, r, s) {
          var o, a, l;
          this.tween = i;
          for (o in e)
            ((l = t.getAttribute(o) || ''),
              (a = this.add(t, 'setAttribute', (l || 0) + '', e[o], r, s, 0, 0, o)),
              (a.op = o),
              (a.b = l),
              this._props.push(o));
        },
        render: function (t, e) {
          for (var i = e._pt; i;) ($t ? i.set(i.t, i.p, i.b, i) : i.r(t, i.d), (i = i._next));
        },
      },
      {
        name: 'endArray',
        headless: 1,
        init: function (t, e) {
          for (var i = e.length; i--;) this.add(t, i, t[i] || 0, e[i], 0, 0, 0, 0, 0, 1);
        },
      },
      Fo('roundProps', ca),
      Fo('modifiers'),
      Fo('snap', mh)
    ) || Zs;
Rt.version = me.version = xe.version = '3.15.0';
th = 1;
nl() && rr();
Q.Power0;
Q.Power1;
Q.Power2;
Q.Power3;
Q.Power4;
Q.Linear;
Q.Quad;
Q.Cubic;
Q.Quart;
Q.Quint;
Q.Strong;
Q.Elastic;
Q.Back;
Q.SteppedEase;
Q.Bounce;
Q.Sine;
Q.Expo;
Q.Circ;
/*!
 * CSSPlugin 3.15.0
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */ var Ku,
  Ii,
  $n,
  ml,
  hn,
  qu,
  gl,
  W0 = function () {
    return typeof window < 'u';
  },
  Mi = {},
  ln = 180 / Math.PI,
  Xn = Math.PI / 180,
  Rn = Math.atan2,
  Zu = 1e8,
  _l = /([A-Z])/g,
  Y0 = /(left|right|width|margin|padding|x)/i,
  $0 = /[\s,\(]\S/,
  oi = { autoAlpha: 'opacity,visibility', scale: 'scaleX,scaleY', alpha: 'opacity' },
  da = function (t, e) {
    return e.set(e.t, e.p, Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u, e);
  },
  X0 = function (t, e) {
    return e.set(e.t, e.p, t === 1 ? e.e : Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u, e);
  },
  G0 = function (t, e) {
    return e.set(e.t, e.p, t ? Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u : e.b, e);
  },
  H0 = function (t, e) {
    return e.set(
      e.t,
      e.p,
      t === 1 ? e.e : t ? Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u : e.b,
      e
    );
  },
  K0 = function (t, e) {
    var i = e.s + e.c * t;
    e.set(e.t, e.p, ~~(i + (i < 0 ? -0.5 : 0.5)) + e.u, e);
  },
  Oh = function (t, e) {
    return e.set(e.t, e.p, t ? e.e : e.b, e);
  },
  Fh = function (t, e) {
    return e.set(e.t, e.p, t !== 1 ? e.b : e.e, e);
  },
  q0 = function (t, e, i) {
    return (t.style[e] = i);
  },
  Z0 = function (t, e, i) {
    return t.style.setProperty(e, i);
  },
  Q0 = function (t, e, i) {
    return (t._gsap[e] = i);
  },
  J0 = function (t, e, i) {
    return (t._gsap.scaleX = t._gsap.scaleY = i);
  },
  ty = function (t, e, i, r, s) {
    var o = t._gsap;
    ((o.scaleX = o.scaleY = i), o.renderTransform(s, o));
  },
  ey = function (t, e, i, r, s) {
    var o = t._gsap;
    ((o[e] = i), o.renderTransform(s, o));
  },
  mt = 'transform',
  ve = mt + 'Origin',
  iy = function n(t, e) {
    var i = this,
      r = this.target,
      s = r.style,
      o = r._gsap;
    if (t in Mi && s) {
      if (((this.tfm = this.tfm || {}), t !== 'transform'))
        ((t = oi[t] || t),
          ~t.indexOf(',')
            ? t.split(',').forEach(function (a) {
                return (i.tfm[a] = yi(r, a));
              })
            : (this.tfm[t] = o.x ? o[t] : yi(r, t)),
          t === ve && (this.tfm.zOrigin = o.zOrigin));
      else
        return oi.transform.split(',').forEach(function (a) {
          return n.call(i, a, e);
        });
      if (this.props.indexOf(mt) >= 0) return;
      (o.svg && ((this.svgo = r.getAttribute('data-svg-origin')), this.props.push(ve, e, '')),
        (t = mt));
    }
    (s || e) && this.props.push(t, e, s[t]);
  },
  Lh = function (t) {
    t.translate &&
      (t.removeProperty('translate'), t.removeProperty('scale'), t.removeProperty('rotate'));
  },
  ny = function () {
    var t = this.props,
      e = this.target,
      i = e.style,
      r = e._gsap,
      s,
      o;
    for (s = 0; s < t.length; s += 3)
      t[s + 1]
        ? t[s + 1] === 2
          ? e[t[s]](t[s + 2])
          : (e[t[s]] = t[s + 2])
        : t[s + 2]
          ? (i[t[s]] = t[s + 2])
          : i.removeProperty(
              t[s].substr(0, 2) === '--' ? t[s] : t[s].replace(_l, '-$1').toLowerCase()
            );
    if (this.tfm) {
      for (o in this.tfm) r[o] = this.tfm[o];
      (r.svg && (r.renderTransform(), e.setAttribute('data-svg-origin', this.svgo || '')),
        (s = gl()),
        (!s || !s.isStart) &&
          !i[mt] &&
          (Lh(i),
          r.zOrigin &&
            i[ve] &&
            ((i[ve] += ' ' + r.zOrigin + 'px'), (r.zOrigin = 0), r.renderTransform()),
          (r.uncache = 1)));
    }
  },
  Ih = function (t, e) {
    var i = { target: t, props: [], revert: ny, save: iy };
    return (
      t._gsap || xe.core.getCache(t),
      e &&
        t.style &&
        t.nodeType &&
        e.split(',').forEach(function (r) {
          return i.save(r);
        }),
      i
    );
  },
  Bh,
  pa = function (t, e) {
    var i = Ii.createElementNS
      ? Ii.createElementNS((e || 'http://www.w3.org/1999/xhtml').replace(/^https/, 'http'), t)
      : Ii.createElement(t);
    return i && i.style ? i : Ii.createElement(t);
  },
  ke = function n(t, e, i) {
    var r = getComputedStyle(t);
    return (
      r[e] ||
      r.getPropertyValue(e.replace(_l, '-$1').toLowerCase()) ||
      r.getPropertyValue(e) ||
      (!i && n(t, sr(e) || e, 1)) ||
      ''
    );
  },
  Qu = 'O,Moz,ms,Ms,Webkit'.split(','),
  sr = function (t, e, i) {
    var r = e || hn,
      s = r.style,
      o = 5;
    if (t in s && !i) return t;
    for (t = t.charAt(0).toUpperCase() + t.substr(1); o-- && !(Qu[o] + t in s););
    return o < 0 ? null : (o === 3 ? 'ms' : o >= 0 ? Qu[o] : '') + t;
  },
  ma = function () {
    W0() &&
      window.document &&
      ((Ku = window),
      (Ii = Ku.document),
      ($n = Ii.documentElement),
      (hn = pa('div') || { style: {} }),
      pa('div'),
      (mt = sr(mt)),
      (ve = mt + 'Origin'),
      (hn.style.cssText = 'border-width:0;line-height:0;position:absolute;padding:0'),
      (Bh = !!sr('perspective')),
      (gl = xe.core.reverting),
      (ml = 1));
  },
  Ju = function (t) {
    var e = t.ownerSVGElement,
      i = pa('svg', (e && e.getAttribute('xmlns')) || 'http://www.w3.org/2000/svg'),
      r = t.cloneNode(!0),
      s;
    ((r.style.display = 'block'), i.appendChild(r), $n.appendChild(i));
    try {
      s = r.getBBox();
    } catch {}
    return (i.removeChild(r), $n.removeChild(i), s);
  },
  tc = function (t, e) {
    for (var i = e.length; i--;) if (t.hasAttribute(e[i])) return t.getAttribute(e[i]);
  },
  Nh = function (t) {
    var e, i;
    try {
      e = t.getBBox();
    } catch {
      ((e = Ju(t)), (i = 1));
    }
    return (
      (e && (e.width || e.height)) || i || (e = Ju(t)),
      e && !e.width && !e.x && !e.y
        ? {
            x: +tc(t, ['x', 'cx', 'x1']) || 0,
            y: +tc(t, ['y', 'cy', 'y1']) || 0,
            width: 0,
            height: 0,
          }
        : e
    );
  },
  zh = function (t) {
    return !!(t.getCTM && (!t.parentNode || t.ownerSVGElement) && Nh(t));
  },
  Xi = function (t, e) {
    if (e) {
      var i = t.style,
        r;
      (e in Mi && e !== ve && (e = mt),
        i.removeProperty
          ? ((r = e.substr(0, 2)),
            (r === 'ms' || e.substr(0, 6) === 'webkit') && (e = '-' + e),
            i.removeProperty(r === '--' ? e : e.replace(_l, '-$1').toLowerCase()))
          : i.removeAttribute(e));
    }
  },
  Bi = function (t, e, i, r, s, o) {
    var a = new ye(t._pt, e, i, 0, 1, o ? Fh : Oh);
    return ((t._pt = a), (a.b = r), (a.e = s), t._props.push(i), a);
  },
  ec = { deg: 1, rad: 1, turn: 1 },
  ry = { grid: 1, flex: 1 },
  Gi = function n(t, e, i, r) {
    var s = parseFloat(i) || 0,
      o = (i + '').trim().substr((s + '').length) || 'px',
      a = hn.style,
      l = Y0.test(e),
      u = t.tagName.toLowerCase() === 'svg',
      c = (u ? 'client' : 'offset') + (l ? 'Width' : 'Height'),
      f = 100,
      h = r === 'px',
      d = r === '%',
      m,
      p,
      g,
      _;
    if (r === o || !s || ec[r] || ec[o]) return s;
    if (
      (o !== 'px' && !h && (s = n(t, e, i, 'px')),
      (_ = t.getCTM && zh(t)),
      (d || o === '%') && (Mi[e] || ~e.indexOf('adius')))
    )
      return (
        (m = _ ? t.getBBox()[l ? 'width' : 'height'] : t[c]),
        Pt(d ? (s / m) * f : (s / 100) * m)
      );
    if (
      ((a[l ? 'width' : 'height'] = f + (h ? o : r)),
      (p =
        (r !== 'rem' && ~e.indexOf('adius')) || (r === 'em' && t.appendChild && !u)
          ? t
          : t.parentNode),
      _ && (p = (t.ownerSVGElement || {}).parentNode),
      (!p || p === Ii || !p.appendChild) && (p = Ii.body),
      (g = p._gsap),
      g && d && g.width && l && g.time === Ae.time && !g.uncache)
    )
      return Pt((s / g.width) * f);
    if (d && (e === 'height' || e === 'width')) {
      var y = t.style[e];
      ((t.style[e] = f + r), (m = t[c]), y ? (t.style[e] = y) : Xi(t, e));
    } else
      ((d || o === '%') && !ry[ke(p, 'display')] && (a.position = ke(t, 'position')),
        p === t && (a.position = 'static'),
        p.appendChild(hn),
        (m = hn[c]),
        p.removeChild(hn),
        (a.position = 'absolute'));
    return (
      l && d && ((g = mn(p)), (g.time = Ae.time), (g.width = p[c])),
      Pt(h ? (m * s) / f : m && s ? (f / m) * s : 0)
    );
  },
  yi = function (t, e, i, r) {
    var s;
    return (
      ml || ma(),
      e in oi && e !== 'transform' && ((e = oi[e]), ~e.indexOf(',') && (e = e.split(',')[0])),
      Mi[e] && e !== 'transform'
        ? ((s = ts(t, r)),
          (s =
            e !== 'transformOrigin'
              ? s[e]
              : s.svg
                ? s.origin
                : Js(ke(t, ve)) + ' ' + s.zOrigin + 'px'))
        : ((s = t.style[e]),
          (!s || s === 'auto' || r || ~(s + '').indexOf('calc(')) &&
            (s = (Qs[e] && Qs[e](t, e, i)) || ke(t, e) || rh(t, e) || (e === 'opacity' ? 1 : 0))),
      i && !~(s + '').trim().indexOf(' ') ? Gi(t, e, s, i) + i : s
    );
  },
  sy = function (t, e, i, r) {
    if (!i || i === 'none') {
      var s = sr(e, t, 1),
        o = s && ke(t, s, 1);
      o && o !== i ? ((e = s), (i = o)) : e === 'borderColor' && (i = ke(t, 'borderTopColor'));
    }
    var a = new ye(this._pt, t.style, e, 0, 1, kh),
      l = 0,
      u = 0,
      c,
      f,
      h,
      d,
      m,
      p,
      g,
      _,
      y,
      b,
      T,
      v;
    if (
      ((a.b = i),
      (a.e = r),
      (i += ''),
      (r += ''),
      r.substring(0, 6) === 'var(--' && (r = ke(t, r.substring(4, r.indexOf(')')))),
      r === 'auto' &&
        ((p = t.style[e]), (t.style[e] = r), (r = ke(t, e) || r), p ? (t.style[e] = p) : Xi(t, e)),
      (c = [i, r]),
      wh(c),
      (i = c[0]),
      (r = c[1]),
      (h = i.match(jn) || []),
      (v = r.match(jn) || []),
      v.length)
    ) {
      for (; (f = jn.exec(r));)
        ((g = f[0]),
          (y = r.substring(l, f.index)),
          m ? (m = (m + 1) % 5) : (y.substr(-5) === 'rgba(' || y.substr(-5) === 'hsla(') && (m = 1),
          g !== (p = h[u++] || '') &&
            ((d = parseFloat(p) || 0),
            (T = p.substr((d + '').length)),
            g.charAt(1) === '=' && (g = Yn(d, g) + T),
            (_ = parseFloat(g)),
            (b = g.substr((_ + '').length)),
            (l = jn.lastIndex - b.length),
            b || ((b = b || Ee.units[e] || T), l === r.length && ((r += b), (a.e += b))),
            T !== b && (d = Gi(t, e, p, b) || 0),
            (a._pt = {
              _next: a._pt,
              p: y || u === 1 ? y : ',',
              s: d,
              c: _ - d,
              m: (m && m < 4) || e === 'zIndex' ? Math.round : 0,
            })));
      a.c = l < r.length ? r.substring(l, r.length) : '';
    } else a.r = e === 'display' && r === 'none' ? Fh : Oh;
    return (Jf.test(r) && (a.e = 0), (this._pt = a), a);
  },
  ic = { top: '0%', bottom: '100%', left: '0%', right: '100%', center: '50%' },
  oy = function (t) {
    var e = t.split(' '),
      i = e[0],
      r = e[1] || '50%';
    return (
      (i === 'top' || i === 'bottom' || r === 'left' || r === 'right') &&
        ((t = i), (i = r), (r = t)),
      (e[0] = ic[i] || i),
      (e[1] = ic[r] || r),
      e.join(' ')
    );
  },
  ay = function (t, e) {
    if (e.tween && e.tween._time === e.tween._dur) {
      var i = e.t,
        r = i.style,
        s = e.u,
        o = i._gsap,
        a,
        l,
        u;
      if (s === 'all' || s === !0) ((r.cssText = ''), (l = 1));
      else
        for (s = s.split(','), u = s.length; --u > -1;)
          ((a = s[u]), Mi[a] && ((l = 1), (a = a === 'transformOrigin' ? ve : mt)), Xi(i, a));
      l &&
        (Xi(i, mt),
        o &&
          (o.svg && i.removeAttribute('transform'),
          (r.scale = r.rotate = r.translate = 'none'),
          ts(i, 1),
          (o.uncache = 1),
          Lh(r)));
    }
  },
  Qs = {
    clearProps: function (t, e, i, r, s) {
      if (s.data !== 'isFromStart') {
        var o = (t._pt = new ye(t._pt, e, i, 0, 0, ay));
        return ((o.u = r), (o.pr = -10), (o.tween = s), t._props.push(i), 1);
      }
    },
  },
  Jr = [1, 0, 0, 1, 0, 0],
  jh = {},
  Uh = function (t) {
    return t === 'matrix(1, 0, 0, 1, 0, 0)' || t === 'none' || !t;
  },
  nc = function (t) {
    var e = ke(t, mt);
    return Uh(e) ? Jr : e.substr(7).match(Qf).map(Pt);
  },
  yl = function (t, e) {
    var i = t._gsap || mn(t),
      r = t.style,
      s = nc(t),
      o,
      a,
      l,
      u;
    return i.svg && t.getAttribute('transform')
      ? ((l = t.transform.baseVal.consolidate().matrix),
        (s = [l.a, l.b, l.c, l.d, l.e, l.f]),
        s.join(',') === '1,0,0,1,0,0' ? Jr : s)
      : (s === Jr &&
          !t.offsetParent &&
          t !== $n &&
          !i.svg &&
          ((l = r.display),
          (r.display = 'block'),
          (o = t.parentNode),
          (!o || (!t.offsetParent && !t.getBoundingClientRect().width)) &&
            ((u = 1), (a = t.nextElementSibling), $n.appendChild(t)),
          (s = nc(t)),
          l ? (r.display = l) : Xi(t, 'display'),
          u && (a ? o.insertBefore(t, a) : o ? o.appendChild(t) : $n.removeChild(t))),
        e && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
  },
  ga = function (t, e, i, r, s, o) {
    var a = t._gsap,
      l = s || yl(t, !0),
      u = a.xOrigin || 0,
      c = a.yOrigin || 0,
      f = a.xOffset || 0,
      h = a.yOffset || 0,
      d = l[0],
      m = l[1],
      p = l[2],
      g = l[3],
      _ = l[4],
      y = l[5],
      b = e.split(' '),
      T = parseFloat(b[0]) || 0,
      v = parseFloat(b[1]) || 0,
      C,
      w,
      P,
      A;
    (i
      ? l !== Jr &&
        (w = d * g - m * p) &&
        ((P = T * (g / w) + v * (-p / w) + (p * y - g * _) / w),
        (A = T * (-m / w) + v * (d / w) - (d * y - m * _) / w),
        (T = P),
        (v = A))
      : ((C = Nh(t)),
        (T = C.x + (~b[0].indexOf('%') ? (T / 100) * C.width : T)),
        (v = C.y + (~(b[1] || b[0]).indexOf('%') ? (v / 100) * C.height : v))),
      r || (r !== !1 && a.smooth)
        ? ((_ = T - u),
          (y = v - c),
          (a.xOffset = f + (_ * d + y * p) - _),
          (a.yOffset = h + (_ * m + y * g) - y))
        : (a.xOffset = a.yOffset = 0),
      (a.xOrigin = T),
      (a.yOrigin = v),
      (a.smooth = !!r),
      (a.origin = e),
      (a.originIsAbsolute = !!i),
      (t.style[ve] = '0px 0px'),
      o &&
        (Bi(o, a, 'xOrigin', u, T),
        Bi(o, a, 'yOrigin', c, v),
        Bi(o, a, 'xOffset', f, a.xOffset),
        Bi(o, a, 'yOffset', h, a.yOffset)),
      t.setAttribute('data-svg-origin', T + ' ' + v));
  },
  ts = function (t, e) {
    var i = t._gsap || new Ph(t);
    if ('x' in i && !e && !i.uncache) return i;
    var r = t.style,
      s = i.scaleX < 0,
      o = 'px',
      a = 'deg',
      l = getComputedStyle(t),
      u = ke(t, ve) || '0',
      c,
      f,
      h,
      d,
      m,
      p,
      g,
      _,
      y,
      b,
      T,
      v,
      C,
      w,
      P,
      A,
      M,
      I,
      k,
      G,
      B,
      q,
      H,
      E,
      N,
      tt,
      x,
      lt,
      ne,
      Xe,
      gt,
      zt;
    return (
      (c = f = h = p = g = _ = y = b = T = 0),
      (d = m = 1),
      (i.svg = !!(t.getCTM && zh(t))),
      l.translate &&
        ((l.translate !== 'none' || l.scale !== 'none' || l.rotate !== 'none') &&
          (r[mt] =
            (l.translate !== 'none'
              ? 'translate3d(' + (l.translate + ' 0 0').split(' ').slice(0, 3).join(', ') + ') '
              : '') +
            (l.rotate !== 'none' ? 'rotate(' + l.rotate + ') ' : '') +
            (l.scale !== 'none' ? 'scale(' + l.scale.split(' ').join(',') + ') ' : '') +
            (l[mt] !== 'none' ? l[mt] : '')),
        (r.scale = r.rotate = r.translate = 'none')),
      (w = yl(t, i.svg)),
      i.svg &&
        (i.uncache
          ? ((N = t.getBBox()), (u = i.xOrigin - N.x + 'px ' + (i.yOrigin - N.y) + 'px'), (E = ''))
          : (E = !e && t.getAttribute('data-svg-origin')),
        ga(t, E || u, !!E || i.originIsAbsolute, i.smooth !== !1, w)),
      (v = i.xOrigin || 0),
      (C = i.yOrigin || 0),
      w !== Jr &&
        ((I = w[0]),
        (k = w[1]),
        (G = w[2]),
        (B = w[3]),
        (c = q = w[4]),
        (f = H = w[5]),
        w.length === 6
          ? ((d = Math.sqrt(I * I + k * k)),
            (m = Math.sqrt(B * B + G * G)),
            (p = I || k ? Rn(k, I) * ln : 0),
            (y = G || B ? Rn(G, B) * ln + p : 0),
            y && (m *= Math.abs(Math.cos(y * Xn))),
            i.svg && ((c -= v - (v * I + C * G)), (f -= C - (v * k + C * B))))
          : ((zt = w[6]),
            (Xe = w[7]),
            (x = w[8]),
            (lt = w[9]),
            (ne = w[10]),
            (gt = w[11]),
            (c = w[12]),
            (f = w[13]),
            (h = w[14]),
            (P = Rn(zt, ne)),
            (g = P * ln),
            P &&
              ((A = Math.cos(-P)),
              (M = Math.sin(-P)),
              (E = q * A + x * M),
              (N = H * A + lt * M),
              (tt = zt * A + ne * M),
              (x = q * -M + x * A),
              (lt = H * -M + lt * A),
              (ne = zt * -M + ne * A),
              (gt = Xe * -M + gt * A),
              (q = E),
              (H = N),
              (zt = tt)),
            (P = Rn(-G, ne)),
            (_ = P * ln),
            P &&
              ((A = Math.cos(-P)),
              (M = Math.sin(-P)),
              (E = I * A - x * M),
              (N = k * A - lt * M),
              (tt = G * A - ne * M),
              (gt = B * M + gt * A),
              (I = E),
              (k = N),
              (G = tt)),
            (P = Rn(k, I)),
            (p = P * ln),
            P &&
              ((A = Math.cos(P)),
              (M = Math.sin(P)),
              (E = I * A + k * M),
              (N = q * A + H * M),
              (k = k * A - I * M),
              (H = H * A - q * M),
              (I = E),
              (q = N)),
            g && Math.abs(g) + Math.abs(p) > 359.9 && ((g = p = 0), (_ = 180 - _)),
            (d = Pt(Math.sqrt(I * I + k * k + G * G))),
            (m = Pt(Math.sqrt(H * H + zt * zt))),
            (P = Rn(q, H)),
            (y = Math.abs(P) > 2e-4 ? P * ln : 0),
            (T = gt ? 1 / (gt < 0 ? -gt : gt) : 0)),
        i.svg &&
          ((E = t.getAttribute('transform')),
          (i.forceCSS = t.setAttribute('transform', '') || !Uh(ke(t, mt))),
          E && t.setAttribute('transform', E))),
      Math.abs(y) > 90 &&
        Math.abs(y) < 270 &&
        (s
          ? ((d *= -1), (y += p <= 0 ? 180 : -180), (p += p <= 0 ? 180 : -180))
          : ((m *= -1), (y += y <= 0 ? 180 : -180))),
      (e = e || i.uncache),
      (i.x =
        c -
        ((i.xPercent =
          c && ((!e && i.xPercent) || (Math.round(t.offsetWidth / 2) === Math.round(-c) ? -50 : 0)))
          ? (t.offsetWidth * i.xPercent) / 100
          : 0) +
        o),
      (i.y =
        f -
        ((i.yPercent =
          f &&
          ((!e && i.yPercent) || (Math.round(t.offsetHeight / 2) === Math.round(-f) ? -50 : 0)))
          ? (t.offsetHeight * i.yPercent) / 100
          : 0) +
        o),
      (i.z = h + o),
      (i.scaleX = Pt(d)),
      (i.scaleY = Pt(m)),
      (i.rotation = Pt(p) + a),
      (i.rotationX = Pt(g) + a),
      (i.rotationY = Pt(_) + a),
      (i.skewX = y + a),
      (i.skewY = b + a),
      (i.transformPerspective = T + o),
      (i.zOrigin = parseFloat(u.split(' ')[2]) || (!e && i.zOrigin) || 0) && (r[ve] = Js(u)),
      (i.xOffset = i.yOffset = 0),
      (i.force3D = Ee.force3D),
      (i.renderTransform = i.svg ? uy : Bh ? Wh : ly),
      (i.uncache = 0),
      i
    );
  },
  Js = function (t) {
    return (t = t.split(' '))[0] + ' ' + t[1];
  },
  Lo = function (t, e, i) {
    var r = te(e);
    return Pt(parseFloat(e) + parseFloat(Gi(t, 'x', i + 'px', r))) + r;
  },
  ly = function (t, e) {
    ((e.z = '0px'), (e.rotationY = e.rotationX = '0deg'), (e.force3D = 0), Wh(t, e));
  },
  rn = '0deg',
  pr = '0px',
  sn = ') ',
  Wh = function (t, e) {
    var i = e || this,
      r = i.xPercent,
      s = i.yPercent,
      o = i.x,
      a = i.y,
      l = i.z,
      u = i.rotation,
      c = i.rotationY,
      f = i.rotationX,
      h = i.skewX,
      d = i.skewY,
      m = i.scaleX,
      p = i.scaleY,
      g = i.transformPerspective,
      _ = i.force3D,
      y = i.target,
      b = i.zOrigin,
      T = '',
      v = (_ === 'auto' && t && t !== 1) || _ === !0;
    if (b && (f !== rn || c !== rn)) {
      var C = parseFloat(c) * Xn,
        w = Math.sin(C),
        P = Math.cos(C),
        A;
      ((C = parseFloat(f) * Xn),
        (A = Math.cos(C)),
        (o = Lo(y, o, w * A * -b)),
        (a = Lo(y, a, -Math.sin(C) * -b)),
        (l = Lo(y, l, P * A * -b + b)));
    }
    (g !== pr && (T += 'perspective(' + g + sn),
      (r || s) && (T += 'translate(' + r + '%, ' + s + '%) '),
      (v || o !== pr || a !== pr || l !== pr) &&
        (T +=
          l !== pr || v
            ? 'translate3d(' + o + ', ' + a + ', ' + l + ') '
            : 'translate(' + o + ', ' + a + sn),
      u !== rn && (T += 'rotate(' + u + sn),
      c !== rn && (T += 'rotateY(' + c + sn),
      f !== rn && (T += 'rotateX(' + f + sn),
      (h !== rn || d !== rn) && (T += 'skew(' + h + ', ' + d + sn),
      (m !== 1 || p !== 1) && (T += 'scale(' + m + ', ' + p + sn),
      (y.style[mt] = T || 'translate(0, 0)'));
  },
  uy = function (t, e) {
    var i = e || this,
      r = i.xPercent,
      s = i.yPercent,
      o = i.x,
      a = i.y,
      l = i.rotation,
      u = i.skewX,
      c = i.skewY,
      f = i.scaleX,
      h = i.scaleY,
      d = i.target,
      m = i.xOrigin,
      p = i.yOrigin,
      g = i.xOffset,
      _ = i.yOffset,
      y = i.forceCSS,
      b = parseFloat(o),
      T = parseFloat(a),
      v,
      C,
      w,
      P,
      A;
    ((l = parseFloat(l)),
      (u = parseFloat(u)),
      (c = parseFloat(c)),
      c && ((c = parseFloat(c)), (u += c), (l += c)),
      l || u
        ? ((l *= Xn),
          (u *= Xn),
          (v = Math.cos(l) * f),
          (C = Math.sin(l) * f),
          (w = Math.sin(l - u) * -h),
          (P = Math.cos(l - u) * h),
          u &&
            ((c *= Xn),
            (A = Math.tan(u - c)),
            (A = Math.sqrt(1 + A * A)),
            (w *= A),
            (P *= A),
            c && ((A = Math.tan(c)), (A = Math.sqrt(1 + A * A)), (v *= A), (C *= A))),
          (v = Pt(v)),
          (C = Pt(C)),
          (w = Pt(w)),
          (P = Pt(P)))
        : ((v = f), (P = h), (C = w = 0)),
      ((b && !~(o + '').indexOf('px')) || (T && !~(a + '').indexOf('px'))) &&
        ((b = Gi(d, 'x', o, 'px')), (T = Gi(d, 'y', a, 'px'))),
      (m || p || g || _) &&
        ((b = Pt(b + m - (m * v + p * w) + g)), (T = Pt(T + p - (m * C + p * P) + _))),
      (r || s) &&
        ((A = d.getBBox()), (b = Pt(b + (r / 100) * A.width)), (T = Pt(T + (s / 100) * A.height))),
      (A = 'matrix(' + v + ',' + C + ',' + w + ',' + P + ',' + b + ',' + T + ')'),
      d.setAttribute('transform', A),
      y && (d.style[mt] = A));
  },
  cy = function (t, e, i, r, s) {
    var o = 360,
      a = Nt(s),
      l = parseFloat(s) * (a && ~s.indexOf('rad') ? ln : 1),
      u = l - r,
      c = r + u + 'deg',
      f,
      h;
    return (
      a &&
        ((f = s.split('_')[1]),
        f === 'short' && ((u %= o), u !== u % (o / 2) && (u += u < 0 ? o : -o)),
        f === 'cw' && u < 0
          ? (u = ((u + o * Zu) % o) - ~~(u / o) * o)
          : f === 'ccw' && u > 0 && (u = ((u - o * Zu) % o) - ~~(u / o) * o)),
      (t._pt = h = new ye(t._pt, e, i, r, u, X0)),
      (h.e = c),
      (h.u = 'deg'),
      t._props.push(i),
      h
    );
  },
  rc = function (t, e) {
    for (var i in e) t[i] = e[i];
    return t;
  },
  fy = function (t, e, i) {
    var r = rc({}, i._gsap),
      s = 'perspective,force3D,transformOrigin,svgOrigin',
      o = i.style,
      a,
      l,
      u,
      c,
      f,
      h,
      d,
      m;
    r.svg
      ? ((u = i.getAttribute('transform')),
        i.setAttribute('transform', ''),
        (o[mt] = e),
        (a = ts(i, 1)),
        Xi(i, mt),
        i.setAttribute('transform', u))
      : ((u = getComputedStyle(i)[mt]), (o[mt] = e), (a = ts(i, 1)), (o[mt] = u));
    for (l in Mi)
      ((u = r[l]),
        (c = a[l]),
        u !== c &&
          s.indexOf(l) < 0 &&
          ((d = te(u)),
          (m = te(c)),
          (f = d !== m ? Gi(i, l, u, m) : parseFloat(u)),
          (h = parseFloat(c)),
          (t._pt = new ye(t._pt, a, l, f, h - f, da)),
          (t._pt.u = m || 0),
          t._props.push(l)));
    rc(a, r);
  };
_e('padding,margin,Width,Radius', function (n, t) {
  var e = 'Top',
    i = 'Right',
    r = 'Bottom',
    s = 'Left',
    o = (t < 3 ? [e, i, r, s] : [e + s, e + i, r + i, r + s]).map(function (a) {
      return t < 2 ? n + a : 'border' + a + n;
    });
  Qs[t > 1 ? 'border' + n : n] = function (a, l, u, c, f) {
    var h, d;
    if (arguments.length < 4)
      return (
        (h = o.map(function (m) {
          return yi(a, m, u);
        })),
        (d = h.join(' ')),
        d.split(h[0]).length === 5 ? h[0] : d
      );
    ((h = (c + '').split(' ')),
      (d = {}),
      o.forEach(function (m, p) {
        return (d[m] = h[p] = h[p] || h[((p - 1) / 2) | 0]);
      }),
      a.init(l, d, f));
  };
});
var Yh = {
  name: 'css',
  register: ma,
  targetTest: function (t) {
    return t.style && t.nodeType;
  },
  init: function (t, e, i, r, s) {
    var o = this._props,
      a = t.style,
      l = i.vars.startAt,
      u,
      c,
      f,
      h,
      d,
      m,
      p,
      g,
      _,
      y,
      b,
      T,
      v,
      C,
      w,
      P,
      A;
    (ml || ma(), (this.styles = this.styles || Ih(t)), (P = this.styles.props), (this.tween = i));
    for (p in e)
      if (p !== 'autoRound' && ((c = e[p]), !(Ce[p] && Ch(p, e, i, r, t, s)))) {
        if (
          ((d = typeof c),
          (m = Qs[p]),
          d === 'function' && ((c = c.call(i, r, t, s)), (d = typeof c)),
          d === 'string' && ~c.indexOf('random(') && (c = qr(c)),
          m)
        )
          m(this, t, p, c, i) && (w = 1);
        else if (p.substr(0, 2) === '--')
          ((u = (getComputedStyle(t).getPropertyValue(p) + '').trim()),
            (c += ''),
            (Ui.lastIndex = 0),
            Ui.test(u) ||
              ((g = te(u)), (_ = te(c)), _ ? g !== _ && (u = Gi(t, p, u, _) + _) : g && (c += g)),
            this.add(a, 'setProperty', u, c, r, s, 0, 0, p),
            o.push(p),
            P.push(p, 0, a[p]));
        else if (d !== 'undefined') {
          if (
            (l && p in l
              ? ((u = typeof l[p] == 'function' ? l[p].call(i, r, t, s) : l[p]),
                Nt(u) && ~u.indexOf('random(') && (u = qr(u)),
                te(u + '') || u === 'auto' || (u += Ee.units[p] || te(yi(t, p)) || ''),
                (u + '').charAt(1) === '=' && (u = yi(t, p)))
              : (u = yi(t, p)),
            (h = parseFloat(u)),
            (y = d === 'string' && c.charAt(1) === '=' && c.substr(0, 2)),
            y && (c = c.substr(2)),
            (f = parseFloat(c)),
            p in oi &&
              (p === 'autoAlpha' &&
                (h === 1 && yi(t, 'visibility') === 'hidden' && f && (h = 0),
                P.push('visibility', 0, a.visibility),
                Bi(this, a, 'visibility', h ? 'inherit' : 'hidden', f ? 'inherit' : 'hidden', !f)),
              p !== 'scale' &&
                p !== 'transform' &&
                ((p = oi[p]), ~p.indexOf(',') && (p = p.split(',')[0]))),
            (b = p in Mi),
            b)
          ) {
            if ((this.styles.save(p), (A = c), d === 'string' && c.substring(0, 6) === 'var(--')) {
              if (((c = ke(t, c.substring(4, c.indexOf(')')))), c.substring(0, 5) === 'calc(')) {
                var M = t.style.perspective;
                ((t.style.perspective = c),
                  (c = ke(t, 'perspective')),
                  M ? (t.style.perspective = M) : Xi(t, 'perspective'));
              }
              f = parseFloat(c);
            }
            if (
              (T ||
                ((v = t._gsap),
                (v.renderTransform && !e.parseTransform) || ts(t, e.parseTransform),
                (C = e.smoothOrigin !== !1 && v.smooth),
                (T = this._pt = new ye(this._pt, a, mt, 0, 1, v.renderTransform, v, 0, -1)),
                (T.dep = 1)),
              p === 'scale')
            )
              ((this._pt = new ye(
                this._pt,
                v,
                'scaleY',
                v.scaleY,
                (y ? Yn(v.scaleY, y + f) : f) - v.scaleY || 0,
                da
              )),
                (this._pt.u = 0),
                o.push('scaleY', p),
                (p += 'X'));
            else if (p === 'transformOrigin') {
              (P.push(ve, 0, a[ve]),
                (c = oy(c)),
                v.svg
                  ? ga(t, c, 0, C, 0, this)
                  : ((_ = parseFloat(c.split(' ')[2]) || 0),
                    _ !== v.zOrigin && Bi(this, v, 'zOrigin', v.zOrigin, _),
                    Bi(this, a, p, Js(u), Js(c))));
              continue;
            } else if (p === 'svgOrigin') {
              ga(t, c, 1, C, 0, this);
              continue;
            } else if (p in jh) {
              cy(this, v, p, h, y ? Yn(h, y + c) : c);
              continue;
            } else if (p === 'smoothOrigin') {
              Bi(this, v, 'smooth', v.smooth, c);
              continue;
            } else if (p === 'force3D') {
              v[p] = c;
              continue;
            } else if (p === 'transform') {
              fy(this, c, t);
              continue;
            }
          } else p in a || (p = sr(p) || p);
          if (b || ((f || f === 0) && (h || h === 0) && !$0.test(c) && p in a))
            ((g = (u + '').substr((h + '').length)),
              f || (f = 0),
              (_ = te(c) || (p in Ee.units ? Ee.units[p] : g)),
              g !== _ && (h = Gi(t, p, u, _)),
              (this._pt = new ye(
                this._pt,
                b ? v : a,
                p,
                h,
                (y ? Yn(h, y + f) : f) - h,
                !b && (_ === 'px' || p === 'zIndex') && e.autoRound !== !1 ? K0 : da
              )),
              (this._pt.u = _ || 0),
              b && A !== c
                ? ((this._pt.b = u), (this._pt.e = A), (this._pt.r = H0))
                : g !== _ && _ !== '%' && ((this._pt.b = u), (this._pt.r = G0)));
          else if (p in a) sy.call(this, t, p, u, y ? y + c : c);
          else if (p in t) this.add(t, p, u || t[p], y ? y + c : c, r, s);
          else if (p !== 'parseTransform') {
            sl(p, c);
            continue;
          }
          (b ||
            (p in a
              ? P.push(p, 0, a[p])
              : typeof t[p] == 'function'
                ? P.push(p, 2, t[p]())
                : P.push(p, 1, u || t[p])),
            o.push(p));
        }
      }
    w && Eh(this);
  },
  render: function (t, e) {
    if (e.tween._time || !gl()) for (var i = e._pt; i;) (i.r(t, i.d), (i = i._next));
    else e.styles.revert();
  },
  get: yi,
  aliases: oi,
  getSetter: function (t, e, i) {
    var r = oi[e];
    return (
      r && r.indexOf(',') < 0 && (e = r),
      e in Mi && e !== ve && (t._gsap.x || yi(t, 'x'))
        ? i && qu === i
          ? e === 'scale'
            ? J0
            : Q0
          : (qu = i || {}) && (e === 'scale' ? ty : ey)
        : t.style && !il(t.style[e])
          ? q0
          : ~e.indexOf('-')
            ? Z0
            : dl(t, e)
    );
  },
  core: { _removeProperty: Xi, _getMatrix: yl },
};
xe.utils.checkPrefix = sr;
xe.core.getStyleSaver = Ih;
(function (n, t, e, i) {
  var r = _e(n + ',' + t + ',' + e, function (s) {
    Mi[s] = 1;
  });
  (_e(t, function (s) {
    ((Ee.units[s] = 'deg'), (jh[s] = 1));
  }),
    (oi[r[13]] = n + ',' + t),
    _e(i, function (s) {
      var o = s.split(':');
      oi[o[1]] = r[o[0]];
    }));
})(
  'x,y,z,scale,scaleX,scaleY,xPercent,yPercent',
  'rotation,rotationX,rotationY,skewX,skewY',
  'transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective',
  '0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY'
);
_e('x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective', function (n) {
  Ee.units[n] = 'px';
});
xe.registerPlugin(Yh);
var hy = xe.registerPlugin(Yh) || xe;
hy.core.Tween;
function dy(n, t) {
  for (var e = 0; e < t.length; e++) {
    var i = t[e];
    ((i.enumerable = i.enumerable || !1),
      (i.configurable = !0),
      'value' in i && (i.writable = !0),
      Object.defineProperty(n, i.key, i));
  }
}
function py(n, t, e) {
  return (t && dy(n.prototype, t), n);
}
/*!
 * Observer 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */ var Yt,
  Fs,
  De,
  Ni,
  zi,
  Gn,
  $h,
  un,
  Hn,
  Xh,
  xi,
  Qe,
  Gh,
  Hh = function () {
    return Yt || (typeof window < 'u' && (Yt = window.gsap) && Yt.registerPlugin && Yt);
  },
  Kh = 1,
  Wn = [],
  $ = [],
  ci = [],
  Er = Date.now,
  _a = function (t, e) {
    return e;
  },
  my = function () {
    var t = Hn.core,
      e = t.bridge || {},
      i = t._scrollers,
      r = t._proxies;
    (i.push.apply(i, $),
      r.push.apply(r, ci),
      ($ = i),
      (ci = r),
      (_a = function (o, a) {
        return e[o](a);
      }));
  },
  Wi = function (t, e) {
    return ~ci.indexOf(t) && ci[ci.indexOf(t) + 1][e];
  },
  Vr = function (t) {
    return !!~Xh.indexOf(t);
  },
  le = function (t, e, i, r, s) {
    return t.addEventListener(e, i, { passive: r !== !1, capture: !!s });
  },
  ae = function (t, e, i, r) {
    return t.removeEventListener(e, i, !!r);
  },
  _s = 'scrollLeft',
  ys = 'scrollTop',
  ya = function () {
    return (xi && xi.isPressed) || $.cache++;
  },
  to = function (t, e) {
    var i = function r(s) {
      if (s || s === 0) {
        Kh && (De.history.scrollRestoration = 'manual');
        var o = xi && xi.isPressed;
        ((s = r.v = Math.round(s) || (xi && xi.iOS ? 1 : 0)),
          t(s),
          (r.cacheID = $.cache),
          o && _a('ss', s));
      } else (e || $.cache !== r.cacheID || _a('ref')) && ((r.cacheID = $.cache), (r.v = t()));
      return r.v + r.offset;
    };
    return ((i.offset = 0), t && i);
  },
  he = {
    s: _s,
    p: 'left',
    p2: 'Left',
    os: 'right',
    os2: 'Right',
    d: 'width',
    d2: 'Width',
    a: 'x',
    sc: to(function (n) {
      return arguments.length
        ? De.scrollTo(n, Vt.sc())
        : De.pageXOffset || Ni[_s] || zi[_s] || Gn[_s] || 0;
    }),
  },
  Vt = {
    s: ys,
    p: 'top',
    p2: 'Top',
    os: 'bottom',
    os2: 'Bottom',
    d: 'height',
    d2: 'Height',
    a: 'y',
    op: he,
    sc: to(function (n) {
      return arguments.length
        ? De.scrollTo(he.sc(), n)
        : De.pageYOffset || Ni[ys] || zi[ys] || Gn[ys] || 0;
    }),
  },
  pe = function (t, e) {
    return (
      ((e && e._ctx && e._ctx.selector) || Yt.utils.toArray)(t)[0] ||
      (typeof t == 'string' && Yt.config().nullTargetWarn !== !1
        ? console.warn('Element not found:', t)
        : null)
    );
  },
  gy = function (t, e) {
    for (var i = e.length; i--;) if (e[i] === t || e[i].contains(t)) return !0;
    return !1;
  },
  Hi = function (t, e) {
    var i = e.s,
      r = e.sc;
    Vr(t) && (t = Ni.scrollingElement || zi);
    var s = $.indexOf(t),
      o = r === Vt.sc ? 1 : 2;
    (!~s && (s = $.push(t) - 1), $[s + o] || le(t, 'scroll', ya));
    var a = $[s + o],
      l =
        a ||
        ($[s + o] =
          to(Wi(t, i), !0) ||
          (Vr(t)
            ? r
            : to(function (u) {
                return arguments.length ? (t[i] = u) : t[i];
              })));
    return ((l.target = t), a || (l.smooth = Yt.getProperty(t, 'scrollBehavior') === 'smooth'), l);
  },
  va = function (t, e, i) {
    var r = t,
      s = t,
      o = Er(),
      a = o,
      l = e || 50,
      u = Math.max(500, l * 3),
      c = function (m, p) {
        var g = Er();
        p || g - o > l
          ? ((s = r), (r = m), (a = o), (o = g))
          : i
            ? (r += m)
            : (r = s + ((m - s) / (g - a)) * (o - a));
      },
      f = function () {
        ((s = r = i ? 0 : r), (a = o = 0));
      },
      h = function (m) {
        var p = a,
          g = s,
          _ = Er();
        return (
          (m || m === 0) && m !== r && c(m),
          o === a || _ - a > u ? 0 : ((r + (i ? g : -g)) / ((i ? _ : o) - p)) * 1e3
        );
      };
    return { update: c, reset: f, getVelocity: h };
  },
  mr = function (t, e) {
    return (
      e && !t._gsapAllow && t.cancelable !== !1 && t.preventDefault(),
      t.changedTouches ? t.changedTouches[0] : t
    );
  },
  sc = function (t) {
    var e = Math.max.apply(Math, t),
      i = Math.min.apply(Math, t);
    return Math.abs(e) >= Math.abs(i) ? e : i;
  },
  qh = function () {
    ((Hn = Yt.core.globals().ScrollTrigger), Hn && Hn.core && my());
  },
  Zh = function (t) {
    return (
      (Yt = t || Hh()),
      !Fs &&
        Yt &&
        typeof document < 'u' &&
        document.body &&
        ((De = window),
        (Ni = document),
        (zi = Ni.documentElement),
        (Gn = Ni.body),
        (Xh = [De, Ni, zi, Gn]),
        Yt.utils.clamp,
        (Gh = Yt.core.context || function () {}),
        (un = 'onpointerenter' in Gn ? 'pointer' : 'mouse'),
        ($h = Ct.isTouch =
          De.matchMedia && De.matchMedia('(hover: none), (pointer: coarse)').matches
            ? 1
            : 'ontouchstart' in De || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0
              ? 2
              : 0),
        (Qe = Ct.eventTypes =
          (
            'ontouchstart' in zi
              ? 'touchstart,touchmove,touchcancel,touchend'
              : 'onpointerdown' in zi
                ? 'pointerdown,pointermove,pointercancel,pointerup'
                : 'mousedown,mousemove,mouseup,mouseup'
          ).split(',')),
        setTimeout(function () {
          return (Kh = 0);
        }, 500),
        (Fs = 1)),
      Hn || qh(),
      Fs
    );
  };
he.op = Vt;
$.cache = 0;
var Ct = (function () {
  function n(e) {
    this.init(e);
  }
  var t = n.prototype;
  return (
    (t.init = function (i) {
      (Fs || Zh(Yt) || console.warn('Please gsap.registerPlugin(Observer)'), Hn || qh());
      var r = i.tolerance,
        s = i.dragMinimum,
        o = i.type,
        a = i.target,
        l = i.lineHeight,
        u = i.debounce,
        c = i.preventDefault,
        f = i.onStop,
        h = i.onStopDelay,
        d = i.ignore,
        m = i.wheelSpeed,
        p = i.event,
        g = i.onDragStart,
        _ = i.onDragEnd,
        y = i.onDrag,
        b = i.onPress,
        T = i.onRelease,
        v = i.onRight,
        C = i.onLeft,
        w = i.onUp,
        P = i.onDown,
        A = i.onChangeX,
        M = i.onChangeY,
        I = i.onChange,
        k = i.onToggleX,
        G = i.onToggleY,
        B = i.onHover,
        q = i.onHoverEnd,
        H = i.onMove,
        E = i.ignoreCheck,
        N = i.isNormalizer,
        tt = i.onGestureStart,
        x = i.onGestureEnd,
        lt = i.onWheel,
        ne = i.onEnable,
        Xe = i.onDisable,
        gt = i.onClick,
        zt = i.scrollSpeed,
        Xt = i.capture,
        Mt = i.allowClicks,
        re = i.lockAxis,
        Gt = i.onLockAxis;
      ((this.target = a = pe(a) || zi),
        (this.vars = i),
        d && (d = Yt.utils.toArray(d)),
        (r = r || 1e-9),
        (s = s || 0),
        (m = m || 1),
        (zt = zt || 1),
        (o = o || 'wheel,touch,pointer'),
        (u = u !== !1),
        l || (l = parseFloat(De.getComputedStyle(Gn).lineHeight) || 22));
      var Ai,
        se,
        oe,
        J,
        Tt,
        de,
        Te,
        S = this,
        be = 0,
        hi = 0,
        Di = i.passive || (!c && i.passive !== !1),
        _t = Hi(a, he),
        di = Hi(a, Vt),
        Ri = _t(),
        Zi = di(),
        Ot = ~o.indexOf('touch') && !~o.indexOf('pointer') && Qe[0] === 'pointerdown',
        ki = Vr(a),
        bt = a.ownerDocument || Ni,
        Ge = [0, 0, 0],
        Le = [0, 0, 0],
        pi = 0,
        ur = function () {
          return (pi = Er());
        },
        At = function (L, et) {
          return (
            ((S.event = L) && d && gy(L.target, d)) ||
            (et && Ot && L.pointerType !== 'touch') ||
            (E && E(L, et))
          );
        },
        us = function () {
          (S._vx.reset(), S._vy.reset(), se.pause(), f && f(S));
        },
        mi = function () {
          var L = (S.deltaX = sc(Ge)),
            et = (S.deltaY = sc(Le)),
            R = Math.abs(L) >= r,
            z = Math.abs(et) >= r;
          (I && (R || z) && I(S, L, et, Ge, Le),
            R &&
              (v && S.deltaX > 0 && v(S),
              C && S.deltaX < 0 && C(S),
              A && A(S),
              k && S.deltaX < 0 != be < 0 && k(S),
              (be = S.deltaX),
              (Ge[0] = Ge[1] = Ge[2] = 0)),
            z &&
              (P && S.deltaY > 0 && P(S),
              w && S.deltaY < 0 && w(S),
              M && M(S),
              G && S.deltaY < 0 != hi < 0 && G(S),
              (hi = S.deltaY),
              (Le[0] = Le[1] = Le[2] = 0)),
            (J || oe) && (H && H(S), oe && (g && oe === 1 && g(S), y && y(S), (oe = 0)), (J = !1)),
            de && !(de = !1) && Gt && Gt(S),
            Tt && (lt(S), (Tt = !1)),
            (Ai = 0));
        },
        Mn = function (L, et, R) {
          ((Ge[R] += L),
            (Le[R] += et),
            S._vx.update(L),
            S._vy.update(et),
            u ? Ai || (Ai = requestAnimationFrame(mi)) : mi());
        },
        An = function (L, et) {
          (re && !Te && ((S.axis = Te = Math.abs(L) > Math.abs(et) ? 'x' : 'y'), (de = !0)),
            Te !== 'y' && ((Ge[2] += L), S._vx.update(L, !0)),
            Te !== 'x' && ((Le[2] += et), S._vy.update(et, !0)),
            u ? Ai || (Ai = requestAnimationFrame(mi)) : mi());
        },
        Ei = function (L) {
          if (!At(L, 1)) {
            L = mr(L, c);
            var et = L.clientX,
              R = L.clientY,
              z = et - S.x,
              O = R - S.y,
              j = S.isDragging;
            ((S.x = et),
              (S.y = R),
              (j || ((z || O) && (Math.abs(S.startX - et) >= s || Math.abs(S.startY - R) >= s))) &&
                (oe || (oe = j ? 2 : 1), j || (S.isDragging = !0), An(z, O)));
          }
        },
        Qi = (S.onPress = function (U) {
          At(U, 1) ||
            (U && U.button) ||
            ((S.axis = Te = null),
            se.pause(),
            (S.isPressed = !0),
            (U = mr(U)),
            (be = hi = 0),
            (S.startX = S.x = U.clientX),
            (S.startY = S.y = U.clientY),
            S._vx.reset(),
            S._vy.reset(),
            le(N ? a : bt, Qe[1], Ei, Di, !0),
            (S.deltaX = S.deltaY = 0),
            b && b(S));
        }),
        X = (S.onRelease = function (U) {
          if (!At(U, 1)) {
            ae(N ? a : bt, Qe[1], Ei, !0);
            var L = !isNaN(S.y - S.startY),
              et = S.isDragging,
              R = et && (Math.abs(S.x - S.startX) > 3 || Math.abs(S.y - S.startY) > 3),
              z = mr(U);
            (!R &&
              L &&
              (S._vx.reset(),
              S._vy.reset(),
              c &&
                Mt &&
                Yt.delayedCall(0.08, function () {
                  if (Er() - pi > 300 && !U.defaultPrevented) {
                    if (U.target.click) U.target.click();
                    else if (bt.createEvent) {
                      var O = bt.createEvent('MouseEvents');
                      (O.initMouseEvent(
                        'click',
                        !0,
                        !0,
                        De,
                        1,
                        z.screenX,
                        z.screenY,
                        z.clientX,
                        z.clientY,
                        !1,
                        !1,
                        !1,
                        !1,
                        0,
                        null
                      ),
                        U.target.dispatchEvent(O));
                    }
                  }
                })),
              (S.isDragging = S.isGesturing = S.isPressed = !1),
              f && et && !N && se.restart(!0),
              oe && mi(),
              _ && et && _(S),
              T && T(S, R));
          }
        }),
        Ji = function (L) {
          return L.touches && L.touches.length > 1 && (S.isGesturing = !0) && tt(L, S.isDragging);
        },
        He = function () {
          return (S.isGesturing = !1) || x(S);
        },
        Ke = function (L) {
          if (!At(L)) {
            var et = _t(),
              R = di();
            (Mn((et - Ri) * zt, (R - Zi) * zt, 1), (Ri = et), (Zi = R), f && se.restart(!0));
          }
        },
        qe = function (L) {
          if (!At(L)) {
            ((L = mr(L, c)), lt && (Tt = !0));
            var et = (L.deltaMode === 1 ? l : L.deltaMode === 2 ? De.innerHeight : 1) * m;
            (Mn(L.deltaX * et, L.deltaY * et, 0), f && !N && se.restart(!0));
          }
        },
        tn = function (L) {
          if (!At(L)) {
            var et = L.clientX,
              R = L.clientY,
              z = et - S.x,
              O = R - S.y;
            ((S.x = et), (S.y = R), (J = !0), f && se.restart(!0), (z || O) && An(z, O));
          }
        },
        Dn = function (L) {
          ((S.event = L), B(S));
        },
        gi = function (L) {
          ((S.event = L), q(S));
        },
        cr = function (L) {
          return At(L) || (mr(L, c) && gt(S));
        };
      ((se = S._dc = Yt.delayedCall(h || 0.25, us).pause()),
        (S.deltaX = S.deltaY = 0),
        (S._vx = va(0, 50, !0)),
        (S._vy = va(0, 50, !0)),
        (S.scrollX = _t),
        (S.scrollY = di),
        (S.isDragging = S.isGesturing = S.isPressed = !1),
        Gh(this),
        (S.enable = function (U) {
          return (
            S.isEnabled ||
              (le(ki ? bt : a, 'scroll', ya),
              o.indexOf('scroll') >= 0 && le(ki ? bt : a, 'scroll', Ke, Di, Xt),
              o.indexOf('wheel') >= 0 && le(a, 'wheel', qe, Di, Xt),
              ((o.indexOf('touch') >= 0 && $h) || o.indexOf('pointer') >= 0) &&
                (le(a, Qe[0], Qi, Di, Xt),
                le(bt, Qe[2], X),
                le(bt, Qe[3], X),
                Mt && le(a, 'click', ur, !0, !0),
                gt && le(a, 'click', cr),
                tt && le(bt, 'gesturestart', Ji),
                x && le(bt, 'gestureend', He),
                B && le(a, un + 'enter', Dn),
                q && le(a, un + 'leave', gi),
                H && le(a, un + 'move', tn)),
              (S.isEnabled = !0),
              (S.isDragging = S.isGesturing = S.isPressed = J = oe = !1),
              S._vx.reset(),
              S._vy.reset(),
              (Ri = _t()),
              (Zi = di()),
              U && U.type && Qi(U),
              ne && ne(S)),
            S
          );
        }),
        (S.disable = function () {
          S.isEnabled &&
            (Wn.filter(function (U) {
              return U !== S && Vr(U.target);
            }).length || ae(ki ? bt : a, 'scroll', ya),
            S.isPressed && (S._vx.reset(), S._vy.reset(), ae(N ? a : bt, Qe[1], Ei, !0)),
            ae(ki ? bt : a, 'scroll', Ke, Xt),
            ae(a, 'wheel', qe, Xt),
            ae(a, Qe[0], Qi, Xt),
            ae(bt, Qe[2], X),
            ae(bt, Qe[3], X),
            ae(a, 'click', ur, !0),
            ae(a, 'click', cr),
            ae(bt, 'gesturestart', Ji),
            ae(bt, 'gestureend', He),
            ae(a, un + 'enter', Dn),
            ae(a, un + 'leave', gi),
            ae(a, un + 'move', tn),
            (S.isEnabled = S.isPressed = S.isDragging = !1),
            Xe && Xe(S));
        }),
        (S.kill = S.revert =
          function () {
            S.disable();
            var U = Wn.indexOf(S);
            (U >= 0 && Wn.splice(U, 1), xi === S && (xi = 0));
          }),
        Wn.push(S),
        N && Vr(a) && (xi = S),
        S.enable(p));
    }),
    py(n, [
      {
        key: 'velocityX',
        get: function () {
          return this._vx.getVelocity();
        },
      },
      {
        key: 'velocityY',
        get: function () {
          return this._vy.getVelocity();
        },
      },
    ]),
    n
  );
})();
Ct.version = '3.15.0';
Ct.create = function (n) {
  return new Ct(n);
};
Ct.register = Zh;
Ct.getAll = function () {
  return Wn.slice();
};
Ct.getById = function (n) {
  return Wn.filter(function (t) {
    return t.vars.id === n;
  })[0];
};
Hh() && Yt.registerPlugin(Ct);
/*!
 * ScrollTrigger 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */ var V,
  On,
  Y,
  nt,
  Me,
  it,
  vl,
  eo,
  es,
  Or,
  xr,
  vs,
  Zt,
  mo,
  xa,
  ce,
  oc,
  ac,
  Fn,
  Qh,
  Io,
  Jh,
  ue,
  Ta,
  td,
  ed,
  Fi,
  ba,
  xl,
  Kn,
  Tl,
  Fr,
  wa,
  Bo,
  xs = 1,
  Jt = Date.now,
  No = Jt(),
  $e = 0,
  Tr = 0,
  lc = function (t, e, i) {
    var r = Pe(t) && (t.substr(0, 6) === 'clamp(' || t.indexOf('max') > -1);
    return ((i['_' + e + 'Clamp'] = r), r ? t.substr(6, t.length - 7) : t);
  },
  uc = function (t, e) {
    return e && (!Pe(t) || t.substr(0, 6) !== 'clamp(') ? 'clamp(' + t + ')' : t;
  },
  _y = function n() {
    return Tr && requestAnimationFrame(n);
  },
  cc = function () {
    return (mo = 1);
  },
  fc = function () {
    return (mo = 0);
  },
  ri = function (t) {
    return t;
  },
  br = function (t) {
    return Math.round(t * 1e5) / 1e5 || 0;
  },
  id = function () {
    return typeof window < 'u';
  },
  nd = function () {
    return V || (id() && (V = window.gsap) && V.registerPlugin && V);
  },
  bn = function (t) {
    return !!~vl.indexOf(t);
  },
  rd = function (t) {
    return (t === 'Height' ? Tl : Y['inner' + t]) || Me['client' + t] || it['client' + t];
  },
  sd = function (t) {
    return (
      Wi(t, 'getBoundingClientRect') ||
      (bn(t)
        ? function () {
            return ((zs.width = Y.innerWidth), (zs.height = Tl), zs);
          }
        : function () {
            return vi(t);
          })
    );
  },
  yy = function (t, e, i) {
    var r = i.d,
      s = i.d2,
      o = i.a;
    return (o = Wi(t, 'getBoundingClientRect'))
      ? function () {
          return o()[r];
        }
      : function () {
          return (e ? rd(s) : t['client' + s]) || 0;
        };
  },
  vy = function (t, e) {
    return !e || ~ci.indexOf(t)
      ? sd(t)
      : function () {
          return zs;
        };
  },
  ai = function (t, e) {
    var i = e.s,
      r = e.d2,
      s = e.d,
      o = e.a;
    return Math.max(
      0,
      (i = 'scroll' + r) && (o = Wi(t, i))
        ? o() - sd(t)()[s]
        : bn(t)
          ? (Me[i] || it[i]) - rd(r)
          : t[i] - t['offset' + r]
    );
  },
  Ts = function (t, e) {
    for (var i = 0; i < Fn.length; i += 3)
      (!e || ~e.indexOf(Fn[i + 1])) && t(Fn[i], Fn[i + 1], Fn[i + 2]);
  },
  Pe = function (t) {
    return typeof t == 'string';
  },
  ee = function (t) {
    return typeof t == 'function';
  },
  wr = function (t) {
    return typeof t == 'number';
  },
  cn = function (t) {
    return typeof t == 'object';
  },
  gr = function (t, e, i) {
    return t && t.progress(e ? 0 : 1) && i && t.pause();
  },
  kn = function (t, e, i) {
    if (t.enabled) {
      var r = t._ctx
        ? t._ctx.add(function () {
            return e(t, i);
          })
        : e(t, i);
      r && r.totalTime && (t.callbackAnimation = r);
    }
  },
  En = Math.abs,
  od = 'left',
  ad = 'top',
  bl = 'right',
  wl = 'bottom',
  vn = 'width',
  xn = 'height',
  Lr = 'Right',
  Ir = 'Left',
  Br = 'Top',
  Nr = 'Bottom',
  Dt = 'padding',
  ze = 'margin',
  or = 'Width',
  Sl = 'Height',
  Et = 'px',
  je = function (t) {
    return Y.getComputedStyle(t.nodeType === Node.DOCUMENT_NODE ? t.scrollingElement : t);
  },
  xy = function (t) {
    var e = je(t).position;
    t.style.position = e === 'absolute' || e === 'fixed' ? e : 'relative';
  },
  hc = function (t, e) {
    for (var i in e) i in t || (t[i] = e[i]);
    return t;
  },
  vi = function (t, e) {
    var i =
        e &&
        je(t)[xa] !== 'matrix(1, 0, 0, 1, 0, 0)' &&
        V.to(t, {
          x: 0,
          y: 0,
          xPercent: 0,
          yPercent: 0,
          rotation: 0,
          rotationX: 0,
          rotationY: 0,
          scale: 1,
          skewX: 0,
          skewY: 0,
        }).progress(1),
      r = t.getBoundingClientRect
        ? t.getBoundingClientRect()
        : t.scrollingElement.getBoundingClientRect();
    return (i && i.progress(0).kill(), r);
  },
  io = function (t, e) {
    var i = e.d2;
    return t['offset' + i] || t['client' + i] || 0;
  },
  ld = function (t) {
    var e = [],
      i = t.labels,
      r = t.duration(),
      s;
    for (s in i) e.push(i[s] / r);
    return e;
  },
  Ty = function (t) {
    return function (e) {
      return V.utils.snap(ld(t), e);
    };
  },
  Pl = function (t) {
    var e = V.utils.snap(t),
      i =
        Array.isArray(t) &&
        t.slice(0).sort(function (r, s) {
          return r - s;
        });
    return i
      ? function (r, s, o) {
          o === void 0 && (o = 0.001);
          var a;
          if (!s) return e(r);
          if (s > 0) {
            for (r -= o, a = 0; a < i.length; a++) if (i[a] >= r) return i[a];
            return i[a - 1];
          } else for (a = i.length, r += o; a--;) if (i[a] <= r) return i[a];
          return i[0];
        }
      : function (r, s, o) {
          o === void 0 && (o = 0.001);
          var a = e(r);
          return !s || Math.abs(a - r) < o || a - r < 0 == s < 0 ? a : e(s < 0 ? r - t : r + t);
        };
  },
  by = function (t) {
    return function (e, i) {
      return Pl(ld(t))(e, i.direction);
    };
  },
  bs = function (t, e, i, r) {
    return i.split(',').forEach(function (s) {
      return t(e, s, r);
    });
  },
  It = function (t, e, i, r, s) {
    return t.addEventListener(e, i, { passive: !r, capture: !!s });
  },
  Lt = function (t, e, i, r) {
    return t.removeEventListener(e, i, !!r);
  },
  ws = function (t, e, i) {
    ((i = i && i.wheelHandler), i && (t(e, 'wheel', i), t(e, 'touchmove', i)));
  },
  dc = { startColor: 'green', endColor: 'red', indent: 0, fontSize: '16px', fontWeight: 'normal' },
  Ss = { toggleActions: 'play', anticipatePin: 0 },
  no = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 },
  Ls = function (t, e) {
    if (Pe(t)) {
      var i = t.indexOf('='),
        r = ~i ? +(t.charAt(i - 1) + 1) * parseFloat(t.substr(i + 1)) : 0;
      (~i && (t.indexOf('%') > i && (r *= e / 100), (t = t.substr(0, i - 1))),
        (t =
          r +
          (t in no
            ? no[t] * e
            : ~t.indexOf('%')
              ? (parseFloat(t) * e) / 100
              : parseFloat(t) || 0)));
    }
    return t;
  },
  Ps = function (t, e, i, r, s, o, a, l) {
    var u = s.startColor,
      c = s.endColor,
      f = s.fontSize,
      h = s.indent,
      d = s.fontWeight,
      m = nt.createElement('div'),
      p = bn(i) || Wi(i, 'pinType') === 'fixed',
      g = t.indexOf('scroller') !== -1,
      _ = p ? it : i.tagName === 'IFRAME' ? i.contentDocument.body : i,
      y = t.indexOf('start') !== -1,
      b = y ? u : c,
      T =
        'border-color:' +
        b +
        ';font-size:' +
        f +
        ';color:' +
        b +
        ';font-weight:' +
        d +
        ';pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;';
    return (
      (T += 'position:' + ((g || l) && p ? 'fixed;' : 'absolute;')),
      (g || l || !p) && (T += (r === Vt ? bl : wl) + ':' + (o + parseFloat(h)) + 'px;'),
      a && (T += 'box-sizing:border-box;text-align:left;width:' + a.offsetWidth + 'px;'),
      (m._isStart = y),
      m.setAttribute('class', 'gsap-marker-' + t + (e ? ' marker-' + e : '')),
      (m.style.cssText = T),
      (m.innerText = e || e === 0 ? t + '-' + e : t),
      _.children[0] ? _.insertBefore(m, _.children[0]) : _.appendChild(m),
      (m._offset = m['offset' + r.op.d2]),
      Is(m, 0, r, y),
      m
    );
  },
  Is = function (t, e, i, r) {
    var s = { display: 'block' },
      o = i[r ? 'os2' : 'p2'],
      a = i[r ? 'p2' : 'os2'];
    ((t._isFlipped = r),
      (s[i.a + 'Percent'] = r ? -100 : 0),
      (s[i.a] = r ? '1px' : 0),
      (s['border' + o + or] = 1),
      (s['border' + a + or] = 0),
      (s[i.p] = e + 'px'),
      V.set(t, s));
  },
  W = [],
  Sa = {},
  is,
  pc = function () {
    return Jt() - $e > 34 && (is || (is = requestAnimationFrame(wi)));
  },
  Vn = function () {
    (!ue || !ue.isPressed || ue.startX > it.clientWidth) &&
      ($.cache++,
      ue ? is || (is = requestAnimationFrame(wi)) : wi(),
      $e || Sn('scrollStart'),
      ($e = Jt()));
  },
  zo = function () {
    ((ed = Y.innerWidth), (td = Y.innerHeight));
  },
  Sr = function (t) {
    ($.cache++,
      (t === !0 ||
        (!Zt &&
          !Jh &&
          !nt.fullscreenElement &&
          !nt.webkitFullscreenElement &&
          (!Ta || ed !== Y.innerWidth || Math.abs(Y.innerHeight - td) > Y.innerHeight * 0.25))) &&
        eo.restart(!0));
  },
  wn = {},
  wy = [],
  ud = function n() {
    return Lt(K, 'scrollEnd', n) || dn(!0);
  },
  Sn = function (t) {
    return (
      (wn[t] &&
        wn[t].map(function (e) {
          return e();
        })) ||
      wy
    );
  },
  Se = [],
  cd = function (t) {
    for (var e = 0; e < Se.length; e += 5)
      (!t || (Se[e + 4] && Se[e + 4].query === t)) &&
        ((Se[e].style.cssText = Se[e + 1]),
        Se[e].getBBox && Se[e].setAttribute('transform', Se[e + 2] || ''),
        (Se[e + 3].uncache = 1));
  },
  fd = function () {
    return $.forEach(function (t) {
      return ee(t) && ++t.cacheID && (t.rec = t());
    });
  },
  Cl = function (t, e) {
    var i;
    for (ce = 0; ce < W.length; ce++)
      ((i = W[ce]), i && (!e || i._ctx === e) && (t ? i.kill(1) : i.revert(!0, !0)));
    ((Fr = !0), e && cd(e), e || Sn('revert'));
  },
  hd = function (t, e) {
    ($.cache++,
      (e || !fe) &&
        $.forEach(function (i) {
          return ee(i) && i.cacheID++ && (i.rec = 0);
        }),
      Pe(t) && (Y.history.scrollRestoration = xl = t));
  },
  fe,
  Tn = 0,
  mc,
  Sy = function () {
    if (mc !== Tn) {
      var t = (mc = Tn);
      requestAnimationFrame(function () {
        return t === Tn && dn(!0);
      });
    }
  },
  dd = function () {
    (it.appendChild(Kn), (Tl = (!ue && Kn.offsetHeight) || Y.innerHeight), it.removeChild(Kn));
  },
  gc = function (t) {
    return es(
      '.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end'
    ).forEach(function (e) {
      return (e.style.display = t ? 'none' : 'block');
    });
  },
  dn = function (t, e) {
    if (((Me = nt.documentElement), (it = nt.body), (vl = [Y, nt, Me, it]), $e && !t && !Fr)) {
      It(K, 'scrollEnd', ud);
      return;
    }
    (dd(), (fe = K.isRefreshing = !0), Fr || fd());
    var i = Sn('refreshInit');
    (Qh && K.sort(),
      e || Cl(),
      $.forEach(function (r) {
        ee(r) && (r.smooth && (r.target.style.scrollBehavior = 'auto'), r(0));
      }),
      W.slice(0).forEach(function (r) {
        return r.refresh();
      }),
      (Fr = !1),
      W.forEach(function (r) {
        if (r._subPinOffset && r.pin) {
          var s = r.vars.horizontal ? 'offsetWidth' : 'offsetHeight',
            o = r.pin[s];
          (r.revert(!0, 1), r.adjustPinSpacing(r.pin[s] - o), r.refresh());
        }
      }),
      (wa = 1),
      gc(!0),
      W.forEach(function (r) {
        var s = ai(r.scroller, r._dir),
          o = r.vars.end === 'max' || (r._endClamp && r.end > s),
          a = r._startClamp && r.start >= s;
        (o || a) &&
          r.setPositions(a ? s - 1 : r.start, o ? Math.max(a ? s : r.start + 1, s) : r.end, !0);
      }),
      gc(!1),
      (wa = 0),
      i.forEach(function (r) {
        return r && r.render && r.render(-1);
      }),
      $.forEach(function (r) {
        ee(r) &&
          (r.smooth &&
            requestAnimationFrame(function () {
              return (r.target.style.scrollBehavior = 'smooth');
            }),
          r.rec && r(r.rec));
      }),
      hd(xl, 1),
      eo.pause(),
      Tn++,
      (fe = 2),
      wi(2),
      W.forEach(function (r) {
        return ee(r.vars.onRefresh) && r.vars.onRefresh(r);
      }),
      (fe = K.isRefreshing = !1),
      Sn('refresh'));
  },
  Pa = 0,
  Bs = 1,
  zr,
  wi = function (t) {
    if (t === 2 || (!fe && !Fr)) {
      ((K.isUpdating = !0), zr && zr.update(0));
      var e = W.length,
        i = Jt(),
        r = i - No >= 50,
        s = e && W[0].scroll();
      if (
        ((Bs = Pa > s ? -1 : 1),
        fe || (Pa = s),
        r && ($e && !mo && i - $e > 200 && (($e = 0), Sn('scrollEnd')), (xr = No), (No = i)),
        Bs < 0)
      ) {
        for (ce = e; ce-- > 0;) W[ce] && W[ce].update(0, r);
        Bs = 1;
      } else for (ce = 0; ce < e; ce++) W[ce] && W[ce].update(0, r);
      K.isUpdating = !1;
    }
    is = 0;
  },
  Ca = [
    od,
    ad,
    wl,
    bl,
    ze + Nr,
    ze + Lr,
    ze + Br,
    ze + Ir,
    'display',
    'flexShrink',
    'float',
    'zIndex',
    'gridColumnStart',
    'gridColumnEnd',
    'gridRowStart',
    'gridRowEnd',
    'gridArea',
    'justifySelf',
    'alignSelf',
    'placeSelf',
    'order',
  ],
  Ns = Ca.concat([
    vn,
    xn,
    'boxSizing',
    'max' + or,
    'max' + Sl,
    'position',
    ze,
    Dt,
    Dt + Br,
    Dt + Lr,
    Dt + Nr,
    Dt + Ir,
  ]),
  Py = function (t, e, i) {
    qn(i);
    var r = t._gsap;
    if (r.spacerIsNative) qn(r.spacerState);
    else if (t._gsap.swappedIn) {
      var s = e.parentNode;
      s && (s.insertBefore(t, e), s.removeChild(e));
    }
    t._gsap.swappedIn = !1;
  },
  jo = function (t, e, i, r) {
    if (!t._gsap.swappedIn) {
      for (var s = Ca.length, o = e.style, a = t.style, l; s--;) ((l = Ca[s]), (o[l] = i[l]));
      ((o.position = i.position === 'absolute' ? 'absolute' : 'relative'),
        i.display === 'inline' && (o.display = 'inline-block'),
        (a[wl] = a[bl] = 'auto'),
        (o.flexBasis = i.flexBasis || 'auto'),
        (o.overflow = 'visible'),
        (o.boxSizing = 'border-box'),
        (o[vn] = io(t, he) + Et),
        (o[xn] = io(t, Vt) + Et),
        (o[Dt] = a[ze] = a[ad] = a[od] = '0'),
        qn(r),
        (a[vn] = a['max' + or] = i[vn]),
        (a[xn] = a['max' + Sl] = i[xn]),
        (a[Dt] = i[Dt]),
        t.parentNode !== e && (t.parentNode.insertBefore(e, t), e.appendChild(t)),
        (t._gsap.swappedIn = !0));
    }
  },
  Cy = /([A-Z])/g,
  qn = function (t) {
    if (t) {
      var e = t.t.style,
        i = t.length,
        r = 0,
        s,
        o;
      for ((t.t._gsap || V.core.getCache(t.t)).uncache = 1; r < i; r += 2)
        ((o = t[r + 1]),
          (s = t[r]),
          o ? (e[s] = o) : e[s] && e.removeProperty(s.replace(Cy, '-$1').toLowerCase()));
    }
  },
  Cs = function (t) {
    for (var e = Ns.length, i = t.style, r = [], s = 0; s < e; s++) r.push(Ns[s], i[Ns[s]]);
    return ((r.t = t), r);
  },
  My = function (t, e, i) {
    for (var r = [], s = t.length, o = i ? 8 : 0, a; o < s; o += 2)
      ((a = t[o]), r.push(a, a in e ? e[a] : t[o + 1]));
    return ((r.t = t.t), r);
  },
  zs = { left: 0, top: 0 },
  _c = function (t, e, i, r, s, o, a, l, u, c, f, h, d, m) {
    (ee(t) && (t = t(l)),
      Pe(t) &&
        t.substr(0, 3) === 'max' &&
        (t = h + (t.charAt(4) === '=' ? Ls('0' + t.substr(3), i) : 0)));
    var p = d ? d.time() : 0,
      g,
      _,
      y;
    if ((d && d.seek(0), isNaN(t) || (t = +t), wr(t)))
      (d && (t = V.utils.mapRange(d.scrollTrigger.start, d.scrollTrigger.end, 0, h, t)),
        a && Is(a, i, r, !0));
    else {
      ee(e) && (e = e(l));
      var b = (t || '0').split(' '),
        T,
        v,
        C,
        w;
      ((y = pe(e, l) || it),
        (T = vi(y) || {}),
        (!T || (!T.left && !T.top)) &&
          je(y).display === 'none' &&
          ((w = y.style.display),
          (y.style.display = 'block'),
          (T = vi(y)),
          w ? (y.style.display = w) : y.style.removeProperty('display')),
        (v = Ls(b[0], T[r.d])),
        (C = Ls(b[1] || '0', i)),
        (t = T[r.p] - u[r.p] - c + v + s - C),
        a && Is(a, C, r, i - C < 20 || (a._isStart && C > 20)),
        (i -= i - C));
    }
    if ((m && ((l[m] = t || -0.001), t < 0 && (t = 0)), o)) {
      var P = t + i,
        A = o._isStart;
      ((g = 'scroll' + r.d2),
        Is(
          o,
          P,
          r,
          (A && P > 20) || (!A && (f ? Math.max(it[g], Me[g]) : o.parentNode[g]) <= P + 1)
        ),
        f && ((u = vi(a)), f && (o.style[r.op.p] = u[r.op.p] - r.op.m - o._offset + Et)));
    }
    return (
      d &&
        y &&
        ((g = vi(y)),
        d.seek(h),
        (_ = vi(y)),
        (d._caScrollDist = g[r.p] - _[r.p]),
        (t = (t / d._caScrollDist) * h)),
      d && d.seek(p),
      d ? t : Math.round(t)
    );
  },
  Ay = /(webkit|moz|length|cssText|inset)/i,
  yc = function (t, e, i, r) {
    if (t.parentNode !== e) {
      var s = t.style,
        o,
        a;
      if (e === it) {
        ((t._stOrig = s.cssText), (a = je(t)));
        for (o in a)
          !+o && !Ay.test(o) && a[o] && typeof s[o] == 'string' && o !== '0' && (s[o] = a[o]);
        ((s.top = i), (s.left = r));
      } else s.cssText = t._stOrig;
      ((V.core.getCache(t).uncache = 1), e.appendChild(t));
    }
  },
  pd = function (t, e, i) {
    var r = e,
      s = r;
    return function (o) {
      var a = Math.round(t());
      return (
        a !== r && a !== s && Math.abs(a - r) > 3 && Math.abs(a - s) > 3 && ((o = a), i && i()),
        (s = r),
        (r = Math.round(o)),
        r
      );
    };
  },
  Ms = function (t, e, i) {
    var r = {};
    ((r[e.p] = '+=' + i), V.set(t, r));
  },
  vc = function (t, e) {
    var i = Hi(t, e),
      r = '_scroll' + e.p2,
      s = function o(a, l, u, c, f) {
        var h = o.tween,
          d = l.onComplete,
          m = {};
        u = u || i();
        var p = pd(i, u, function () {
          (h.kill(), (o.tween = 0));
        });
        return (
          (f = (c && f) || 0),
          (c = c || a - u),
          h && h.kill(),
          (l[r] = a),
          (l.inherit = !1),
          (l.modifiers = m),
          (m[r] = function () {
            return p(u + c * h.ratio + f * h.ratio * h.ratio);
          }),
          (l.onUpdate = function () {
            ($.cache++, o.tween && wi());
          }),
          (l.onComplete = function () {
            ((o.tween = 0), d && d.call(h));
          }),
          (h = o.tween = V.to(t, l)),
          h
        );
      };
    return (
      (t[r] = i),
      (i.wheelHandler = function () {
        return s.tween && s.tween.kill() && (s.tween = 0);
      }),
      It(t, 'wheel', i.wheelHandler),
      K.isTouch && It(t, 'touchmove', i.wheelHandler),
      s
    );
  },
  K = (function () {
    function n(e, i) {
      (On || n.register(V) || console.warn('Please gsap.registerPlugin(ScrollTrigger)'),
        ba(this),
        this.init(e, i));
    }
    var t = n.prototype;
    return (
      (t.init = function (i, r) {
        if (((this.progress = this.start = 0), this.vars && this.kill(!0, !0), !Tr)) {
          this.update = this.refresh = this.kill = ri;
          return;
        }
        i = hc(Pe(i) || wr(i) || i.nodeType ? { trigger: i } : i, Ss);
        var s = i,
          o = s.onUpdate,
          a = s.toggleClass,
          l = s.id,
          u = s.onToggle,
          c = s.onRefresh,
          f = s.scrub,
          h = s.trigger,
          d = s.pin,
          m = s.pinSpacing,
          p = s.invalidateOnRefresh,
          g = s.anticipatePin,
          _ = s.onScrubComplete,
          y = s.onSnapComplete,
          b = s.once,
          T = s.snap,
          v = s.pinReparent,
          C = s.pinSpacer,
          w = s.containerAnimation,
          P = s.fastScrollEnd,
          A = s.preventOverlaps,
          M = i.horizontal || (i.containerAnimation && i.horizontal !== !1) ? he : Vt,
          I = !f && f !== 0,
          k = pe(i.scroller || Y),
          G = V.core.getCache(k),
          B = bn(k),
          q = ('pinType' in i ? i.pinType : Wi(k, 'pinType') || (B && 'fixed')) === 'fixed',
          H = [i.onEnter, i.onLeave, i.onEnterBack, i.onLeaveBack],
          E = I && i.toggleActions.split(' '),
          N = 'markers' in i ? i.markers : Ss.markers,
          tt = B ? 0 : parseFloat(je(k)['border' + M.p2 + or]) || 0,
          x = this,
          lt =
            i.onRefreshInit &&
            function () {
              return i.onRefreshInit(x);
            },
          ne = yy(k, B, M),
          Xe = vy(k, B),
          gt = 0,
          zt = 0,
          Xt = 0,
          Mt = Hi(k, M),
          re,
          Gt,
          Ai,
          se,
          oe,
          J,
          Tt,
          de,
          Te,
          S,
          be,
          hi,
          Di,
          _t,
          di,
          Ri,
          Zi,
          Ot,
          ki,
          bt,
          Ge,
          Le,
          pi,
          ur,
          At,
          us,
          mi,
          Mn,
          An,
          Ei,
          Qi,
          X,
          Ji,
          He,
          Ke,
          qe,
          tn,
          Dn,
          gi;
        if (
          ((x._startClamp = x._endClamp = !1),
          (x._dir = M),
          (g *= 45),
          (x.scroller = k),
          (x.scroll = w ? w.time.bind(w) : Mt),
          (se = Mt()),
          (x.vars = i),
          (r = r || i.animation),
          'refreshPriority' in i && ((Qh = 1), i.refreshPriority === -9999 && (zr = x)),
          (G.tweenScroll = G.tweenScroll || { top: vc(k, Vt), left: vc(k, he) }),
          (x.tweenTo = re = G.tweenScroll[M.p]),
          (x.scrubDuration = function (R) {
            ((Ji = wr(R) && R),
              Ji
                ? X
                  ? X.duration(R)
                  : (X = V.to(r, {
                      ease: 'expo',
                      totalProgress: '+=0',
                      inherit: !1,
                      duration: Ji,
                      paused: !0,
                      onComplete: function () {
                        return _ && _(x);
                      },
                    }))
                : (X && X.progress(1).kill(), (X = 0)));
          }),
          r &&
            ((r.vars.lazy = !1),
            (r._initted && !x.isReverted) ||
              (r.vars.immediateRender !== !1 &&
                i.immediateRender !== !1 &&
                r.duration() &&
                r.render(0, !0, !0)),
            (x.animation = r.pause()),
            (r.scrollTrigger = x),
            x.scrubDuration(f),
            (Ei = 0),
            l || (l = r.vars.id)),
          T &&
            ((!cn(T) || T.push) && (T = { snapTo: T }),
            'scrollBehavior' in it.style && V.set(B ? [it, Me] : k, { scrollBehavior: 'auto' }),
            $.forEach(function (R) {
              return ee(R) && R.target === (B ? nt.scrollingElement || Me : k) && (R.smooth = !1);
            }),
            (Ai = ee(T.snapTo)
              ? T.snapTo
              : T.snapTo === 'labels'
                ? Ty(r)
                : T.snapTo === 'labelsDirectional'
                  ? by(r)
                  : T.directional !== !1
                    ? function (R, z) {
                        return Pl(T.snapTo)(R, Jt() - zt < 500 ? 0 : z.direction);
                      }
                    : V.utils.snap(T.snapTo)),
            (He = T.duration || { min: 0.1, max: 2 }),
            (He = cn(He) ? Or(He.min, He.max) : Or(He, He)),
            (Ke = V.delayedCall(T.delay || Ji / 2 || 0.1, function () {
              var R = Mt(),
                z = Jt() - zt < 500,
                O = re.tween;
              if ((z || Math.abs(x.getVelocity()) < 10) && !O && !mo && gt !== R) {
                var j = (R - J) / _t,
                  Ft = r && !I ? r.totalProgress() : j,
                  Z = z ? 0 : ((Ft - Qi) / (Jt() - xr)) * 1e3 || 0,
                  wt = V.utils.clamp(-j, 1 - j, (En(Z / 2) * Z) / 0.185),
                  Ht = j + (T.inertia === !1 ? 0 : wt),
                  yt,
                  ut,
                  rt = T,
                  Ze = rt.onStart,
                  ft = rt.onInterrupt,
                  we = rt.onComplete;
                if (
                  ((yt = Ai(Ht, x)),
                  wr(yt) || (yt = Ht),
                  (ut = Math.max(0, Math.round(J + yt * _t))),
                  R <= Tt && R >= J && ut !== R)
                ) {
                  if (O && !O._initted && O.data <= En(ut - R)) return;
                  (T.inertia === !1 && (wt = yt - j),
                    re(
                      ut,
                      {
                        duration: He(
                          En((Math.max(En(Ht - Ft), En(yt - Ft)) * 0.185) / Z / 0.05 || 0)
                        ),
                        ease: T.ease || 'power3',
                        data: En(ut - R),
                        onInterrupt: function () {
                          return Ke.restart(!0) && ft && kn(x, ft);
                        },
                        onComplete: function () {
                          (x.update(),
                            (gt = Mt()),
                            r &&
                              !I &&
                              (X
                                ? X.resetTo('totalProgress', yt, r._tTime / r._tDur)
                                : r.progress(yt)),
                            (Ei = Qi = r && !I ? r.totalProgress() : x.progress),
                            y && y(x),
                            we && kn(x, we));
                        },
                      },
                      R,
                      wt * _t,
                      ut - R - wt * _t
                    ),
                    Ze && kn(x, Ze, re.tween));
                }
              } else x.isActive && gt !== R && Ke.restart(!0);
            }).pause())),
          l && (Sa[l] = x),
          (h = x.trigger = pe(h || (d !== !0 && d))),
          (gi = h && h._gsap && h._gsap.stRevert),
          gi && (gi = gi(x)),
          (d = d === !0 ? h : pe(d)),
          Pe(a) && (a = { targets: h, className: a }),
          d &&
            (m === !1 ||
              m === ze ||
              (m =
                !m && d.parentNode && d.parentNode.style && je(d.parentNode).display === 'flex'
                  ? !1
                  : Dt),
            (x.pin = d),
            (Gt = V.core.getCache(d)),
            Gt.spacer
              ? (di = Gt.pinState)
              : (C &&
                  ((C = pe(C)),
                  C && !C.nodeType && (C = C.current || C.nativeElement),
                  (Gt.spacerIsNative = !!C),
                  C && (Gt.spacerState = Cs(C))),
                (Gt.spacer = Ot = C || nt.createElement('div')),
                Ot.classList.add('pin-spacer'),
                l && Ot.classList.add('pin-spacer-' + l),
                (Gt.pinState = di = Cs(d))),
            i.force3D !== !1 && V.set(d, { force3D: !0 }),
            (x.spacer = Ot = Gt.spacer),
            (An = je(d)),
            (ur = An[m + M.os2]),
            (bt = V.getProperty(d)),
            (Ge = V.quickSetter(d, M.a, Et)),
            jo(d, Ot, An),
            (Zi = Cs(d))),
          N)
        ) {
          ((hi = cn(N) ? hc(N, dc) : dc),
            (S = Ps('scroller-start', l, k, M, hi, 0)),
            (be = Ps('scroller-end', l, k, M, hi, 0, S)),
            (ki = S['offset' + M.op.d2]));
          var cr = pe(Wi(k, 'content') || k);
          ((de = this.markerStart = Ps('start', l, cr, M, hi, ki, 0, w)),
            (Te = this.markerEnd = Ps('end', l, cr, M, hi, ki, 0, w)),
            w && (Dn = V.quickSetter([de, Te], M.a, Et)),
            !q &&
              !(ci.length && Wi(k, 'fixedMarkers') === !0) &&
              (xy(B ? it : k),
              V.set([S, be], { force3D: !0 }),
              (us = V.quickSetter(S, M.a, Et)),
              (Mn = V.quickSetter(be, M.a, Et))));
        }
        if (w) {
          var U = w.vars.onUpdate,
            L = w.vars.onUpdateParams;
          w.eventCallback('onUpdate', function () {
            (x.update(0, 0, 1), U && U.apply(w, L || []));
          });
        }
        if (
          ((x.previous = function () {
            return W[W.indexOf(x) - 1];
          }),
          (x.next = function () {
            return W[W.indexOf(x) + 1];
          }),
          (x.revert = function (R, z) {
            if (!z) return x.kill(!0);
            var O = R !== !1 || !x.enabled,
              j = Zt;
            O !== x.isReverted &&
              (O &&
                ((qe = Math.max(Mt(), x.scroll.rec || 0)),
                (Xt = x.progress),
                (tn = r && r.progress())),
              de &&
                [de, Te, S, be].forEach(function (Ft) {
                  return (Ft.style.display = O ? 'none' : 'block');
                }),
              O && ((Zt = x), x.update(O)),
              d && (!v || !x.isActive) && (O ? Py(d, Ot, di) : jo(d, Ot, je(d), At)),
              O || x.update(O),
              (Zt = j),
              (x.isReverted = O));
          }),
          (x.refresh = function (R, z, O, j) {
            if (!((Zt || !x.enabled) && !z)) {
              if (d && R && $e) {
                It(n, 'scrollEnd', ud);
                return;
              }
              (!fe && lt && lt(x),
                (Zt = x),
                re.tween && !O && (re.tween.kill(), (re.tween = 0)),
                X && X.pause(),
                p &&
                  r &&
                  (r.revert({ kill: !1 }).invalidate(),
                  r.getChildren
                    ? r.getChildren(!0, !0, !1).forEach(function (Vi) {
                        return Vi.vars.immediateRender && Vi.render(0, !0, !0);
                      })
                    : r.vars.immediateRender && r.render(0, !0, !0)),
                x.isReverted || x.revert(!0, !0),
                (x._subPinOffset = !1));
              var Ft = ne(),
                Z = Xe(),
                wt = w ? w.duration() : ai(k, M),
                Ht = _t <= 0.01 || !_t,
                yt = 0,
                ut = j || 0,
                rt = cn(O) ? O.end : i.end,
                Ze = i.endTrigger || h,
                ft = cn(O) ? O.start : i.start || (i.start === 0 || !h ? 0 : d ? '0 0' : '0 100%'),
                we = (x.pinnedContainer = i.pinnedContainer && pe(i.pinnedContainer, x)),
                ti = (h && Math.max(0, W.indexOf(x))) || 0,
                jt = ti,
                Ut,
                Kt,
                en,
                cs,
                qt,
                kt,
                ei,
                go,
                Ml,
                fr,
                ii,
                hr,
                fs;
              for (
                N && cn(O) && ((hr = V.getProperty(S, M.p)), (fs = V.getProperty(be, M.p)));
                jt-- > 0;
              )
                ((kt = W[jt]),
                  kt.end || kt.refresh(0, 1) || (Zt = x),
                  (ei = kt.pin),
                  ei &&
                    (ei === h || ei === d || ei === we) &&
                    !kt.isReverted &&
                    (fr || (fr = []), fr.unshift(kt), kt.revert(!0, !0)),
                  kt !== W[jt] && (ti--, jt--));
              for (
                ee(ft) && (ft = ft(x)),
                  ft = lc(ft, 'start', x),
                  J =
                    _c(
                      ft,
                      h,
                      Ft,
                      M,
                      Mt(),
                      de,
                      S,
                      x,
                      Z,
                      tt,
                      q,
                      wt,
                      w,
                      x._startClamp && '_startClamp'
                    ) || (d ? -0.001 : 0),
                  ee(rt) && (rt = rt(x)),
                  Pe(rt) &&
                    !rt.indexOf('+=') &&
                    (~rt.indexOf(' ')
                      ? (rt = (Pe(ft) ? ft.split(' ')[0] : '') + rt)
                      : ((yt = Ls(rt.substr(2), Ft)),
                        (rt = Pe(ft)
                          ? ft
                          : (w
                              ? V.utils.mapRange(
                                  0,
                                  w.duration(),
                                  w.scrollTrigger.start,
                                  w.scrollTrigger.end,
                                  J
                                )
                              : J) + yt),
                        (Ze = h))),
                  rt = lc(rt, 'end', x),
                  Tt =
                    Math.max(
                      J,
                      _c(
                        rt || (Ze ? '100% 0' : wt),
                        Ze,
                        Ft,
                        M,
                        Mt() + yt,
                        Te,
                        be,
                        x,
                        Z,
                        tt,
                        q,
                        wt,
                        w,
                        x._endClamp && '_endClamp'
                      )
                    ) || -0.001,
                  yt = 0,
                  jt = ti;
                jt--;
              )
                ((kt = W[jt] || {}),
                  (ei = kt.pin),
                  ei &&
                    kt.start - kt._pinPush <= J &&
                    !w &&
                    kt.end > 0 &&
                    ((Ut = kt.end - (x._startClamp ? Math.max(0, kt.start) : kt.start)),
                    ((ei === h && kt.start - kt._pinPush < J) || ei === we) &&
                      isNaN(ft) &&
                      (yt += Ut * (1 - kt.progress)),
                    ei === d && (ut += Ut)));
              if (
                ((J += yt),
                (Tt += yt),
                x._startClamp && (x._startClamp += yt),
                x._endClamp && !fe && ((x._endClamp = Tt || -0.001), (Tt = Math.min(Tt, ai(k, M)))),
                (_t = Tt - J || ((J -= 0.01) && 0.001)),
                Ht && (Xt = V.utils.clamp(0, 1, V.utils.normalize(J, Tt, qe))),
                (x._pinPush = ut),
                de &&
                  yt &&
                  ((Ut = {}),
                  (Ut[M.a] = '+=' + yt),
                  we && (Ut[M.p] = '-=' + Mt()),
                  V.set([de, Te], Ut)),
                d && !(wa && x.end >= ai(k, M)))
              )
                ((Ut = je(d)),
                  (cs = M === Vt),
                  (en = Mt()),
                  (Le = parseFloat(bt(M.a)) + ut),
                  !wt &&
                    Tt > 1 &&
                    ((ii = (B ? nt.scrollingElement || Me : k).style),
                    (ii = { style: ii, value: ii['overflow' + M.a.toUpperCase()] }),
                    B &&
                      je(it)['overflow' + M.a.toUpperCase()] !== 'scroll' &&
                      (ii.style['overflow' + M.a.toUpperCase()] = 'scroll')),
                  jo(d, Ot, Ut),
                  (Zi = Cs(d)),
                  (Kt = vi(d, !0)),
                  (go = q && Hi(k, cs ? he : Vt)()),
                  m
                    ? ((At = [m + M.os2, _t + ut + Et]),
                      (At.t = Ot),
                      (jt = m === Dt ? io(d, M) + _t + ut : 0),
                      jt &&
                        (At.push(M.d, jt + Et),
                        Ot.style.flexBasis !== 'auto' && (Ot.style.flexBasis = jt + Et)),
                      qn(At),
                      we &&
                        W.forEach(function (Vi) {
                          Vi.pin === we && Vi.vars.pinSpacing !== !1 && (Vi._subPinOffset = !0);
                        }),
                      q && Mt(qe))
                    : ((jt = io(d, M)),
                      jt && Ot.style.flexBasis !== 'auto' && (Ot.style.flexBasis = jt + Et)),
                  q &&
                    ((qt = {
                      top: Kt.top + (cs ? en - J : go) + Et,
                      left: Kt.left + (cs ? go : en - J) + Et,
                      boxSizing: 'border-box',
                      position: 'fixed',
                    }),
                    (qt[vn] = qt['max' + or] = Math.ceil(Kt.width) + Et),
                    (qt[xn] = qt['max' + Sl] = Math.ceil(Kt.height) + Et),
                    (qt[ze] = qt[ze + Br] = qt[ze + Lr] = qt[ze + Nr] = qt[ze + Ir] = '0'),
                    (qt[Dt] = Ut[Dt]),
                    (qt[Dt + Br] = Ut[Dt + Br]),
                    (qt[Dt + Lr] = Ut[Dt + Lr]),
                    (qt[Dt + Nr] = Ut[Dt + Nr]),
                    (qt[Dt + Ir] = Ut[Dt + Ir]),
                    (Ri = My(di, qt, v)),
                    fe && Mt(0)),
                  r
                    ? ((Ml = r._initted),
                      Io(1),
                      r.render(r.duration(), !0, !0),
                      (pi = bt(M.a) - Le + _t + ut),
                      (mi = Math.abs(_t - pi) > 1),
                      q && mi && Ri.splice(Ri.length - 2, 2),
                      r.render(0, !0, !0),
                      Ml || r.invalidate(!0),
                      r.parent || r.totalTime(r.totalTime()),
                      Io(0))
                    : (pi = _t),
                  ii &&
                    (ii.value
                      ? (ii.style['overflow' + M.a.toUpperCase()] = ii.value)
                      : ii.style.removeProperty('overflow-' + M.a)));
              else if (h && Mt() && !w)
                for (Kt = h.parentNode; Kt && Kt !== it;)
                  (Kt._pinOffset && ((J -= Kt._pinOffset), (Tt -= Kt._pinOffset)),
                    (Kt = Kt.parentNode));
              (fr &&
                fr.forEach(function (Vi) {
                  return Vi.revert(!1, !0);
                }),
                (x.start = J),
                (x.end = Tt),
                (se = oe = fe ? qe : Mt()),
                !w && !fe && (se < qe && Mt(qe), (x.scroll.rec = 0)),
                x.revert(!1, !0),
                (zt = Jt()),
                Ke && ((gt = -1), Ke.restart(!0)),
                (Zt = 0),
                r &&
                  I &&
                  (r._initted || tn) &&
                  r.progress() !== tn &&
                  r.progress(tn || 0, !0).render(r.time(), !0, !0),
                (Ht || Xt !== x.progress || w || p || (r && !r._initted)) &&
                  (r &&
                    !I &&
                    (r._initted || Xt || r.vars.immediateRender !== !1) &&
                    r.totalProgress(w && J < -0.001 && !Xt ? V.utils.normalize(J, Tt, 0) : Xt, !0),
                  (x.progress = Ht || (se - J) / _t === Xt ? 0 : Xt)),
                d && m && (Ot._pinOffset = Math.round(x.progress * pi)),
                X && X.invalidate(),
                isNaN(hr) ||
                  ((hr -= V.getProperty(S, M.p)),
                  (fs -= V.getProperty(be, M.p)),
                  Ms(S, M, hr),
                  Ms(de, M, hr - (j || 0)),
                  Ms(be, M, fs),
                  Ms(Te, M, fs - (j || 0))),
                Ht && !fe && x.update(),
                c && !fe && !Di && ((Di = !0), c(x), (Di = !1)));
            }
          }),
          (x.getVelocity = function () {
            return ((Mt() - oe) / (Jt() - xr)) * 1e3 || 0;
          }),
          (x.endAnimation = function () {
            (gr(x.callbackAnimation),
              r &&
                (X
                  ? X.progress(1)
                  : r.paused()
                    ? I || gr(r, x.direction < 0, 1)
                    : gr(r, r.reversed())));
          }),
          (x.labelToScroll = function (R) {
            return (
              (r && r.labels && (J || x.refresh() || J) + (r.labels[R] / r.duration()) * _t) || 0
            );
          }),
          (x.getTrailing = function (R) {
            var z = W.indexOf(x),
              O = x.direction > 0 ? W.slice(0, z).reverse() : W.slice(z + 1);
            return (
              Pe(R)
                ? O.filter(function (j) {
                    return j.vars.preventOverlaps === R;
                  })
                : O
            ).filter(function (j) {
              return x.direction > 0 ? j.end <= J : j.start >= Tt;
            });
          }),
          (x.update = function (R, z, O) {
            if (!(w && !O && !R)) {
              var j = fe === !0 ? qe : x.scroll(),
                Ft = R ? 0 : (j - J) / _t,
                Z = Ft < 0 ? 0 : Ft > 1 ? 1 : Ft || 0,
                wt = x.progress,
                Ht,
                yt,
                ut,
                rt,
                Ze,
                ft,
                we,
                ti;
              if (
                (z &&
                  ((oe = se),
                  (se = w ? Mt() : j),
                  T && ((Qi = Ei), (Ei = r && !I ? r.totalProgress() : Z))),
                g &&
                  d &&
                  !Zt &&
                  !xs &&
                  $e &&
                  (!Z && J < j + ((j - oe) / (Jt() - xr)) * g
                    ? (Z = 1e-4)
                    : Z === 1 && Tt > j + ((j - oe) / (Jt() - xr)) * g && (Z = 0.9999)),
                Z !== wt && x.enabled)
              ) {
                if (
                  ((Ht = x.isActive = !!Z && Z < 1),
                  (yt = !!wt && wt < 1),
                  (ft = Ht !== yt),
                  (Ze = ft || !!Z != !!wt),
                  (x.direction = Z > wt ? 1 : -1),
                  (x.progress = Z),
                  Ze &&
                    !Zt &&
                    ((ut = Z && !wt ? 0 : Z === 1 ? 1 : wt === 1 ? 2 : 3),
                    I &&
                      ((rt = (!ft && E[ut + 1] !== 'none' && E[ut + 1]) || E[ut]),
                      (ti = r && (rt === 'complete' || rt === 'reset' || rt in r)))),
                  A &&
                    (ft || ti) &&
                    (ti || f || !r) &&
                    (ee(A)
                      ? A(x)
                      : x.getTrailing(A).forEach(function (en) {
                          return en.endAnimation();
                        })),
                  I ||
                    (X && !Zt && !xs
                      ? (X._dp._time - X._start !== X._time && X.render(X._dp._time - X._start),
                        X.resetTo
                          ? X.resetTo('totalProgress', Z, r._tTime / r._tDur)
                          : ((X.vars.totalProgress = Z), X.invalidate().restart()))
                      : r && r.totalProgress(Z, !!(Zt && (zt || R)))),
                  d)
                ) {
                  if ((R && m && (Ot.style[m + M.os2] = ur), !q)) Ge(br(Le + pi * Z));
                  else if (Ze) {
                    if (((we = !R && Z > wt && Tt + 1 > j && j + 1 >= ai(k, M)), v))
                      if (!R && (Ht || we)) {
                        var jt = vi(d, !0),
                          Ut = j - J;
                        yc(
                          d,
                          it,
                          jt.top + (M === Vt ? Ut : 0) + Et,
                          jt.left + (M === Vt ? 0 : Ut) + Et
                        );
                      } else yc(d, Ot);
                    (qn(Ht || we ? Ri : Zi),
                      (mi && Z < 1 && Ht) || Ge(Le + (Z === 1 && !we ? pi : 0)));
                  }
                }
                (T && !re.tween && !Zt && !xs && Ke.restart(!0),
                  a &&
                    (ft || (b && Z && (Z < 1 || !Bo))) &&
                    es(a.targets).forEach(function (en) {
                      return en.classList[Ht || b ? 'add' : 'remove'](a.className);
                    }),
                  o && !I && !R && o(x),
                  Ze && !Zt
                    ? (I &&
                        (ti &&
                          (rt === 'complete'
                            ? r.pause().totalProgress(1)
                            : rt === 'reset'
                              ? r.restart(!0).pause()
                              : rt === 'restart'
                                ? r.restart(!0)
                                : r[rt]()),
                        o && o(x)),
                      (ft || !Bo) &&
                        (u && ft && kn(x, u),
                        H[ut] && kn(x, H[ut]),
                        b && (Z === 1 ? x.kill(!1, 1) : (H[ut] = 0)),
                        ft || ((ut = Z === 1 ? 1 : 3), H[ut] && kn(x, H[ut]))),
                      P &&
                        !Ht &&
                        Math.abs(x.getVelocity()) > (wr(P) ? P : 2500) &&
                        (gr(x.callbackAnimation),
                        X ? X.progress(1) : gr(r, rt === 'reverse' ? 1 : !Z, 1)))
                    : I && o && !Zt && o(x));
              }
              if (Mn) {
                var Kt = w ? (j / w.duration()) * (w._caScrollDist || 0) : j;
                (us(Kt + (S._isFlipped ? 1 : 0)), Mn(Kt));
              }
              Dn && Dn((-j / w.duration()) * (w._caScrollDist || 0));
            }
          }),
          (x.enable = function (R, z) {
            x.enabled ||
              ((x.enabled = !0),
              It(k, 'resize', Sr),
              B || It(k, 'scroll', Vn),
              lt && It(n, 'refreshInit', lt),
              R !== !1 && ((x.progress = Xt = 0), (se = oe = gt = Mt())),
              z !== !1 && x.refresh());
          }),
          (x.getTween = function (R) {
            return R && re ? re.tween : X;
          }),
          (x.setPositions = function (R, z, O, j) {
            if (w) {
              var Ft = w.scrollTrigger,
                Z = w.duration(),
                wt = Ft.end - Ft.start;
              ((R = Ft.start + (wt * R) / Z), (z = Ft.start + (wt * z) / Z));
            }
            (x.refresh(
              !1,
              !1,
              { start: uc(R, O && !!x._startClamp), end: uc(z, O && !!x._endClamp) },
              j
            ),
              x.update());
          }),
          (x.adjustPinSpacing = function (R) {
            if (At && R) {
              var z = At.indexOf(M.d) + 1;
              ((At[z] = parseFloat(At[z]) + R + Et), (At[1] = parseFloat(At[1]) + R + Et), qn(At));
            }
          }),
          (x.disable = function (R, z) {
            if (
              (R !== !1 && x.revert(!0, !0),
              x.enabled &&
                ((x.enabled = x.isActive = !1),
                z || (X && X.pause()),
                (qe = 0),
                Gt && (Gt.uncache = 1),
                lt && Lt(n, 'refreshInit', lt),
                Ke && (Ke.pause(), re.tween && re.tween.kill() && (re.tween = 0)),
                !B))
            ) {
              for (var O = W.length; O--;) if (W[O].scroller === k && W[O] !== x) return;
              (Lt(k, 'resize', Sr), B || Lt(k, 'scroll', Vn));
            }
          }),
          (x.kill = function (R, z) {
            (x.disable(R, z), X && !z && X.kill(), l && delete Sa[l]);
            var O = W.indexOf(x);
            (O >= 0 && W.splice(O, 1),
              O === ce && Bs > 0 && ce--,
              (O = 0),
              W.forEach(function (j) {
                return j.scroller === x.scroller && (O = 1);
              }),
              O || fe || (x.scroll.rec = 0),
              r && ((r.scrollTrigger = null), R && r.revert({ kill: !1 }), z || r.kill()),
              de &&
                [de, Te, S, be].forEach(function (j) {
                  return j.parentNode && j.parentNode.removeChild(j);
                }),
              zr === x && (zr = 0),
              d &&
                (Gt && (Gt.uncache = 1),
                (O = 0),
                W.forEach(function (j) {
                  return j.pin === d && O++;
                }),
                O || (Gt.spacer = 0)),
              i.onKill && i.onKill(x));
          }),
          W.push(x),
          x.enable(!1, !1),
          gi && gi(x),
          r && r.add && !_t)
        ) {
          var et = x.update;
          ((x.update = function () {
            ((x.update = et), $.cache++, J || Tt || x.refresh());
          }),
            V.delayedCall(0.01, x.update),
            (_t = 0.01),
            (J = Tt = 0));
        } else x.refresh();
        d && Sy();
      }),
      (n.register = function (i) {
        return (On || ((V = i || nd()), id() && window.document && n.enable(), (On = Tr)), On);
      }),
      (n.defaults = function (i) {
        if (i) for (var r in i) Ss[r] = i[r];
        return Ss;
      }),
      (n.disable = function (i, r) {
        ((Tr = 0),
          W.forEach(function (o) {
            return o[r ? 'kill' : 'disable'](i);
          }),
          Lt(Y, 'wheel', Vn),
          Lt(nt, 'scroll', Vn),
          clearInterval(vs),
          Lt(nt, 'touchcancel', ri),
          Lt(it, 'touchstart', ri),
          bs(Lt, nt, 'pointerdown,touchstart,mousedown', cc),
          bs(Lt, nt, 'pointerup,touchend,mouseup', fc),
          eo.kill(),
          Ts(Lt));
        for (var s = 0; s < $.length; s += 3) (ws(Lt, $[s], $[s + 1]), ws(Lt, $[s], $[s + 2]));
      }),
      (n.enable = function () {
        if (((Y = window), (nt = document), (Me = nt.documentElement), (it = nt.body), V)) {
          if (
            ((es = V.utils.toArray),
            (Or = V.utils.clamp),
            (ba = V.core.context || ri),
            (Io = V.core.suppressOverwrites || ri),
            (xl = Y.history.scrollRestoration || 'auto'),
            (Pa = Y.pageYOffset || 0),
            V.core.globals('ScrollTrigger', n),
            it)
          ) {
            ((Tr = 1),
              (Kn = document.createElement('div')),
              (Kn.style.height = '100vh'),
              (Kn.style.position = 'absolute'),
              dd(),
              _y(),
              Ct.register(V),
              (n.isTouch = Ct.isTouch),
              (Fi = Ct.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent)),
              (Ta = Ct.isTouch === 1),
              It(Y, 'wheel', Vn),
              (vl = [Y, nt, Me, it]),
              V.matchMedia
                ? ((n.matchMedia = function (c) {
                    var f = V.matchMedia(),
                      h;
                    for (h in c) f.add(h, c[h]);
                    return f;
                  }),
                  V.addEventListener('matchMediaInit', function () {
                    (fd(), Cl());
                  }),
                  V.addEventListener('matchMediaRevert', function () {
                    return cd();
                  }),
                  V.addEventListener('matchMedia', function () {
                    (dn(0, 1), Sn('matchMedia'));
                  }),
                  V.matchMedia().add('(orientation: portrait)', function () {
                    return (zo(), zo);
                  }))
                : console.warn('Requires GSAP 3.11.0 or later'),
              zo(),
              It(nt, 'scroll', Vn));
            var i = it.hasAttribute('style'),
              r = it.style,
              s = r.borderTopStyle,
              o = V.core.Animation.prototype,
              a,
              l;
            for (
              o.revert ||
                Object.defineProperty(o, 'revert', {
                  value: function () {
                    return this.time(-0.01, !0);
                  },
                }),
                r.borderTopStyle = 'solid',
                a = vi(it),
                Vt.m = Math.round(a.top + Vt.sc()) || 0,
                he.m = Math.round(a.left + he.sc()) || 0,
                s ? (r.borderTopStyle = s) : r.removeProperty('border-top-style'),
                i || (it.setAttribute('style', ''), it.removeAttribute('style')),
                vs = setInterval(pc, 250),
                V.delayedCall(0.5, function () {
                  return (xs = 0);
                }),
                It(nt, 'touchcancel', ri),
                It(it, 'touchstart', ri),
                bs(It, nt, 'pointerdown,touchstart,mousedown', cc),
                bs(It, nt, 'pointerup,touchend,mouseup', fc),
                xa = V.utils.checkPrefix('transform'),
                Ns.push(xa),
                On = Jt(),
                eo = V.delayedCall(0.2, dn).pause(),
                Fn = [
                  nt,
                  'visibilitychange',
                  function () {
                    var c = Y.innerWidth,
                      f = Y.innerHeight;
                    nt.hidden ? ((oc = c), (ac = f)) : (oc !== c || ac !== f) && Sr();
                  },
                  nt,
                  'DOMContentLoaded',
                  dn,
                  Y,
                  'load',
                  dn,
                  Y,
                  'resize',
                  Sr,
                ],
                Ts(It),
                W.forEach(function (c) {
                  return c.enable(0, 1);
                }),
                l = 0;
              l < $.length;
              l += 3
            )
              (ws(Lt, $[l], $[l + 1]), ws(Lt, $[l], $[l + 2]));
          } else if (nt) {
            var u = function c() {
              (n.enable(), nt.removeEventListener('DOMContentLoaded', c));
            };
            nt.addEventListener('DOMContentLoaded', u);
          }
        }
      }),
      (n.config = function (i) {
        'limitCallbacks' in i && (Bo = !!i.limitCallbacks);
        var r = i.syncInterval;
        ((r && clearInterval(vs)) || ((vs = r) && setInterval(pc, r)),
          'ignoreMobileResize' in i && (Ta = n.isTouch === 1 && i.ignoreMobileResize),
          'autoRefreshEvents' in i &&
            (Ts(Lt) || Ts(It, i.autoRefreshEvents || 'none'),
            (Jh = (i.autoRefreshEvents + '').indexOf('resize') === -1)));
      }),
      (n.scrollerProxy = function (i, r) {
        var s = pe(i),
          o = $.indexOf(s),
          a = bn(s);
        (~o && $.splice(o, a ? 6 : 2),
          r && (a ? ci.unshift(Y, r, it, r, Me, r) : ci.unshift(s, r)));
      }),
      (n.clearMatchMedia = function (i) {
        W.forEach(function (r) {
          return r._ctx && r._ctx.query === i && r._ctx.kill(!0, !0);
        });
      }),
      (n.isInViewport = function (i, r, s) {
        var o = (Pe(i) ? pe(i) : i).getBoundingClientRect(),
          a = o[s ? vn : xn] * r || 0;
        return s
          ? o.right - a > 0 && o.left + a < Y.innerWidth
          : o.bottom - a > 0 && o.top + a < Y.innerHeight;
      }),
      (n.positionInViewport = function (i, r, s) {
        Pe(i) && (i = pe(i));
        var o = i.getBoundingClientRect(),
          a = o[s ? vn : xn],
          l =
            r == null
              ? a / 2
              : r in no
                ? no[r] * a
                : ~r.indexOf('%')
                  ? (parseFloat(r) * a) / 100
                  : parseFloat(r) || 0;
        return s ? (o.left + l) / Y.innerWidth : (o.top + l) / Y.innerHeight;
      }),
      (n.killAll = function (i) {
        if (
          (W.slice(0).forEach(function (s) {
            return s.vars.id !== 'ScrollSmoother' && s.kill();
          }),
          i !== !0)
        ) {
          var r = wn.killAll || [];
          ((wn = {}),
            r.forEach(function (s) {
              return s();
            }));
        }
      }),
      n
    );
  })();
K.version = '3.15.0';
K.saveStyles = function (n) {
  return n
    ? es(n).forEach(function (t) {
        if (t && t.style) {
          var e = Se.indexOf(t);
          (e >= 0 && Se.splice(e, 5),
            Se.push(
              t,
              t.style.cssText,
              t.getBBox && t.getAttribute('transform'),
              V.core.getCache(t),
              ba()
            ));
        }
      })
    : Se;
};
K.revert = function (n, t) {
  return Cl(!n, t);
};
K.create = function (n, t) {
  return new K(n, t);
};
K.refresh = function (n) {
  return n ? Sr(!0) : (On || K.register()) && dn(!0);
};
K.update = function (n) {
  return ++$.cache && wi(n === !0 ? 2 : 0);
};
K.clearScrollMemory = hd;
K.maxScroll = function (n, t) {
  return ai(n, t ? he : Vt);
};
K.getScrollFunc = function (n, t) {
  return Hi(pe(n), t ? he : Vt);
};
K.getById = function (n) {
  return Sa[n];
};
K.getAll = function () {
  return W.filter(function (n) {
    return n.vars.id !== 'ScrollSmoother';
  });
};
K.isScrolling = function () {
  return !!$e;
};
K.snapDirectional = Pl;
K.addEventListener = function (n, t) {
  var e = wn[n] || (wn[n] = []);
  ~e.indexOf(t) || e.push(t);
};
K.removeEventListener = function (n, t) {
  var e = wn[n],
    i = e && e.indexOf(t);
  i >= 0 && e.splice(i, 1);
};
K.batch = function (n, t) {
  var e = [],
    i = {},
    r = t.interval || 0.016,
    s = t.batchMax || 1e9,
    o = function (u, c) {
      var f = [],
        h = [],
        d = V.delayedCall(r, function () {
          (c(f, h), (f = []), (h = []));
        }).pause();
      return function (m) {
        (f.length || d.restart(!0), f.push(m.trigger), h.push(m), s <= f.length && d.progress(1));
      };
    },
    a;
  for (a in t)
    i[a] = a.substr(0, 2) === 'on' && ee(t[a]) && a !== 'onRefreshInit' ? o(a, t[a]) : t[a];
  return (
    ee(s) &&
      ((s = s()),
      It(K, 'refresh', function () {
        return (s = t.batchMax());
      })),
    es(n).forEach(function (l) {
      var u = {};
      for (a in i) u[a] = i[a];
      ((u.trigger = l), e.push(K.create(u)));
    }),
    e
  );
};
var xc = function (t, e, i, r) {
    return (e > r ? t(r) : e < 0 && t(0), i > r ? (r - e) / (i - e) : i < 0 ? e / (e - i) : 1);
  },
  Uo = function n(t, e) {
    (e === !0
      ? t.style.removeProperty('touch-action')
      : (t.style.touchAction =
          e === !0 ? 'auto' : e ? 'pan-' + e + (Ct.isTouch ? ' pinch-zoom' : '') : 'none'),
      t === Me && n(it, e));
  },
  As = { auto: 1, scroll: 1 },
  Dy = function (t) {
    var e = t.event,
      i = t.target,
      r = t.axis,
      s = (e.changedTouches ? e.changedTouches[0] : e).target,
      o = s._gsap || V.core.getCache(s),
      a = Jt(),
      l;
    if (!o._isScrollT || a - o._isScrollT > 2e3) {
      for (
        ;
        s &&
        s !== it &&
        ((s.scrollHeight <= s.clientHeight && s.scrollWidth <= s.clientWidth) ||
          !(As[(l = je(s)).overflowY] || As[l.overflowX]));
      )
        s = s.parentNode;
      ((o._isScroll = s && s !== i && !bn(s) && (As[(l = je(s)).overflowY] || As[l.overflowX])),
        (o._isScrollT = a));
    }
    (o._isScroll || r === 'x') && (e.stopPropagation(), (e._gsapAllow = !0));
  },
  md = function (t, e, i, r) {
    return Ct.create({
      target: t,
      capture: !0,
      debounce: !1,
      lockAxis: !0,
      type: e,
      onWheel: (r = r && Dy),
      onPress: r,
      onDrag: r,
      onScroll: r,
      onEnable: function () {
        return i && It(nt, Ct.eventTypes[0], bc, !1, !0);
      },
      onDisable: function () {
        return Lt(nt, Ct.eventTypes[0], bc, !0);
      },
    });
  },
  Ry = /(input|label|select|textarea)/i,
  Tc,
  bc = function (t) {
    var e = Ry.test(t.target.tagName);
    (e || Tc) && ((t._gsapAllow = !0), (Tc = e));
  },
  ky = function (t) {
    (cn(t) || (t = {}),
      (t.preventDefault = t.isNormalizer = t.allowClicks = !0),
      t.type || (t.type = 'wheel,touch'),
      (t.debounce = !!t.debounce),
      (t.id = t.id || 'normalizer'));
    var e = t,
      i = e.normalizeScrollX,
      r = e.momentum,
      s = e.allowNestedScroll,
      o = e.onRelease,
      a,
      l,
      u = pe(t.target) || Me,
      c = V.core.globals().ScrollSmoother,
      f = c && c.get(),
      h =
        Fi &&
        ((t.content && pe(t.content)) || (f && t.content !== !1 && !f.smooth() && f.content())),
      d = Hi(u, Vt),
      m = Hi(u, he),
      p = 1,
      g =
        (Ct.isTouch && Y.visualViewport
          ? Y.visualViewport.scale * Y.visualViewport.width
          : Y.outerWidth) / Y.innerWidth,
      _ = 0,
      y = ee(r)
        ? function () {
            return r(a);
          }
        : function () {
            return r || 2.8;
          },
      b,
      T,
      v = md(u, t.type, !0, s),
      C = function () {
        return (T = !1);
      },
      w = ri,
      P = ri,
      A = function () {
        ((l = ai(u, Vt)), (P = Or(Fi ? 1 : 0, l)), i && (w = Or(0, ai(u, he))), (b = Tn));
      },
      M = function () {
        ((h._gsap.y = br(parseFloat(h._gsap.y) + d.offset) + 'px'),
          (h.style.transform =
            'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ' + parseFloat(h._gsap.y) + ', 0, 1)'),
          (d.offset = d.cacheID = 0));
      },
      I = function () {
        if (T) {
          requestAnimationFrame(C);
          var N = br(a.deltaY / 2),
            tt = P(d.v - N);
          if (h && tt !== d.v + d.offset) {
            d.offset = tt - d.v;
            var x = br((parseFloat(h && h._gsap.y) || 0) - d.offset);
            ((h.style.transform =
              'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ' + x + ', 0, 1)'),
              (h._gsap.y = x + 'px'),
              (d.cacheID = $.cache),
              wi());
          }
          return !0;
        }
        (d.offset && M(), (T = !0));
      },
      k,
      G,
      B,
      q,
      H = function () {
        (A(),
          k.isActive() &&
            k.vars.scrollY > l &&
            (d() > l ? k.progress(1) && d(l) : k.resetTo('scrollY', l)));
      };
    return (
      h && V.set(h, { y: '+=0' }),
      (t.ignoreCheck = function (E) {
        return (
          (Fi && E.type === 'touchmove' && I()) ||
          (p > 1.05 && E.type !== 'touchstart') ||
          a.isGesturing ||
          (E.touches && E.touches.length > 1)
        );
      }),
      (t.onPress = function () {
        T = !1;
        var E = p;
        ((p = br(((Y.visualViewport && Y.visualViewport.scale) || 1) / g)),
          k.pause(),
          E !== p && Uo(u, p > 1.01 ? !0 : i ? !1 : 'x'),
          (G = m()),
          (B = d()),
          A(),
          (b = Tn));
      }),
      (t.onRelease = t.onGestureStart =
        function (E, N) {
          if ((d.offset && M(), !N)) q.restart(!0);
          else {
            $.cache++;
            var tt = y(),
              x,
              lt;
            (i &&
              ((x = m()),
              (lt = x + (tt * 0.05 * -E.velocityX) / 0.227),
              (tt *= xc(m, x, lt, ai(u, he))),
              (k.vars.scrollX = w(lt))),
              (x = d()),
              (lt = x + (tt * 0.05 * -E.velocityY) / 0.227),
              (tt *= xc(d, x, lt, ai(u, Vt))),
              (k.vars.scrollY = P(lt)),
              k.invalidate().duration(tt).play(0.01),
              ((Fi && k.vars.scrollY >= l) || x >= l - 1) &&
                V.to({}, { onUpdate: H, duration: tt }));
          }
          o && o(E);
        }),
      (t.onWheel = function () {
        (k._ts && k.pause(), Jt() - _ > 1e3 && ((b = 0), (_ = Jt())));
      }),
      (t.onChange = function (E, N, tt, x, lt) {
        if (
          (Tn !== b && A(), N && i && m(w(x[2] === N ? G + (E.startX - E.x) : m() + N - x[1])), tt)
        ) {
          d.offset && M();
          var ne = lt[2] === tt,
            Xe = ne ? B + E.startY - E.y : d() + tt - lt[1],
            gt = P(Xe);
          (ne && Xe !== gt && (B += gt - Xe), d(gt));
        }
        (tt || N) && wi();
      }),
      (t.onEnable = function () {
        (Uo(u, i ? !1 : 'x'),
          K.addEventListener('refresh', H),
          It(Y, 'resize', H),
          d.smooth && ((d.target.style.scrollBehavior = 'auto'), (d.smooth = m.smooth = !1)),
          v.enable());
      }),
      (t.onDisable = function () {
        (Uo(u, !0), Lt(Y, 'resize', H), K.removeEventListener('refresh', H), v.kill());
      }),
      (t.lockAxis = t.lockAxis !== !1),
      (a = new Ct(t)),
      (a.iOS = Fi),
      Fi && !d() && d(1),
      Fi && V.ticker.add(ri),
      (q = a._dc),
      (k = V.to(a, {
        ease: 'power4',
        paused: !0,
        inherit: !1,
        scrollX: i ? '+=0.1' : '+=0',
        scrollY: '+=0.1',
        modifiers: {
          scrollY: pd(d, d(), function () {
            return k.pause();
          }),
        },
        onUpdate: wi,
        onComplete: q.vars.onComplete,
      })),
      a
    );
  };
K.sort = function (n) {
  if (ee(n)) return W.sort(n);
  var t = Y.pageYOffset || 0;
  return (
    K.getAll().forEach(function (e) {
      return (e._sortY = e.trigger
        ? t + e.trigger.getBoundingClientRect().top
        : e.start + Y.innerHeight);
    }),
    W.sort(
      n ||
        function (e, i) {
          return (
            (e.vars.refreshPriority || 0) * -1e6 +
            (e.vars.containerAnimation ? 1e6 : e._sortY) -
            ((i.vars.containerAnimation ? 1e6 : i._sortY) + (i.vars.refreshPriority || 0) * -1e6)
          );
        }
    )
  );
};
K.observe = function (n) {
  return new Ct(n);
};
K.normalizeScroll = function (n) {
  if (typeof n > 'u') return ue;
  if (n === !0 && ue) return ue.enable();
  if (n === !1) {
    (ue && ue.kill(), (ue = n));
    return;
  }
  var t = n instanceof Ct ? n : ky(n);
  return (ue && ue.target === t.target && ue.kill(), bn(t.target) && (ue = t), t);
};
K.core = {
  _getVelocityProp: va,
  _inputObserver: md,
  _scrollers: $,
  _proxies: ci,
  bridge: {
    ss: function () {
      ($e || Sn('scrollStart'), ($e = Jt()));
    },
    ref: function () {
      return Zt;
    },
  },
};
nd() && V.registerPlugin(K);
export { Vy as A, Oy as L, Fy as M, K as S, By as a, hy as g, Iy as m, $_ as u };
