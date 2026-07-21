import { r as d, a3 as Fi, a1 as C, a as e, Q as Ta } from './vendor-core-CQEPDqS3.js';
import { a as Pi, u as Mi, m as _i, g as Ce, L as Vi } from './Chat-kIEFZrnI.js';
import { u as Ui, g as Z, e as ss } from './index-BI8F-Wud.js';
import { U as Bi } from './UniversalMultimodalInput-DuNfXA07.js';
import {
  bH as Da,
  K as Ea,
  aT as as,
  X as Se,
  A as Hi,
  bU as Ze,
  bR as vt,
  o as Oa,
  aP as Wi,
  ci as Ji,
  bW as Gi,
  p as Te,
  P as Fa,
  j as is,
  a as Yi,
  bv as qi,
  aK as kt,
  ah as jt,
  bV as Pa,
  N as ns,
  cj as rs,
  ck as Ki,
  s as Xi,
  ch as Qi,
  C as Zi,
  F as ls,
  a5 as Ma,
  cl as os,
  br as en,
  cm as cs,
  E as Nt,
  aN as _a,
  u as ds,
  ac as tn,
  bo as Va,
  cc as sn,
  b9 as an,
  ca as nn,
  au as Ue,
  aV as rn,
  q as ln,
  bN as on,
  ai as cn,
  at as Ua,
} from './vendor-icons-BFUnkxgD.js';
import './vendor-file-parsers-DQ4sFpHz.js';
import './vendor-animation-BxjMrqk0.js';
import './vendor-charts-BQ4FDyXH.js';
const dn = [
    { id: 'NDA', name: 'NDA Review', desc: 'Indemnity & leak audit', category: 'NDA' },
    {
      id: 'Employment',
      name: 'Employment Scan',
      desc: 'Non-compete & severance',
      category: 'Employment',
    },
    { id: 'Lease', name: 'Lease Review', desc: 'Rent escalations & evictions', category: 'Lease' },
    { id: 'Vendor', name: 'Vendor Agreement', desc: 'Net payment & penalties', category: 'Vendor' },
    {
      id: 'Investment',
      name: 'Investment Review',
      desc: 'Liquidation & vetos',
      category: 'Investment',
    },
    { id: 'SaaS', name: 'SaaS Agreement', desc: 'SLA uptime & data rights', category: 'Tech' },
    {
      id: 'MSA',
      name: 'Master Services Agreement',
      desc: 'Enterprise terms & liability',
      category: 'MSA',
    },
  ],
  Qn = ({ currentCase: S, onBack: Ba, theme: Ha, allProjects: De = [], onUpdateCase: he }) => {
    var Ks,
      Xs,
      Qs,
      Zs,
      ea,
      ta,
      sa,
      aa,
      ia,
      na,
      ra,
      la,
      oa,
      ca,
      da,
      pa,
      xa,
      ma,
      ua,
      ga,
      ha,
      ba,
      fa,
      ya,
      wa,
      va,
      ka,
      ja,
      Na,
      Ca,
      Sa,
      Aa,
      Ra,
      La,
      za;
    const { toolkitLanguage: K, setToolkitLanguage: Ct, tLegal: A } = Ui(),
      k = Ha === 'dark',
      [M, O] = d.useState(''),
      [V, E] = d.useState(''),
      [ae, Wa] = d.useState(null),
      [et, pn] = d.useState('NDA'),
      [W, Be] = d.useState((S == null ? void 0 : S._id) || ''),
      [Ja, Ee] = d.useState(!1),
      [I, xe] = d.useState([]),
      [ps, be] = d.useState(!1),
      [xn, mn] = d.useState(''),
      [un, gn] = d.useState(!1),
      [ee, U] = d.useState(null),
      [hn, bn] = d.useState(null),
      [B, xs] = d.useState(!1),
      [ms, St] = d.useState(null),
      At = Fi.useRef(null),
      [Ga, He] = d.useState(''),
      [G, fe] = d.useState(null),
      [Rt, Lt] = d.useState(null),
      zt = d.useRef('en'),
      c = d.useMemo(
        () => ((K === 'Hindi' ? 'hi' : 'en') === zt.current || !Rt ? G : Rt),
        [K, Rt, G]
      ),
      us = d.useCallback(async (t, s) => {
        if (!t) return null;
        const a = new Set([
            'id',
            '_id',
            'risk',
            'status',
            'confidence',
            'overallScore',
            'riskScore',
            'complianceScore',
            'negotiationScore',
            'missingClausesCount',
            'confidenceRate',
            'highRiskClausesCount',
            'mediumRiskClausesCount',
            'lowRiskClausesCount',
            'totalClausesCount',
            'timeSaved',
            'reviewStatus',
            'effectiveDate',
            'expiryDate',
            'duration',
            'date',
            'timestamp',
            'taxes',
            'deposit',
            'penalty',
            'lateFees',
            'renewalCharges',
            'interest',
            'unfair',
          ]),
          l = u => {
            if (!u || typeof u != 'string') return !0;
            const x = u.trim();
            return !!(
              !x ||
              /^[0-9a-fA-F]{32,64}$/.test(x) ||
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(
                x
              ) ||
              /^\d+(%|\/\d+)?$/.test(x) ||
              /^\d{4}-\d{2}-\d{2}/.test(x)
            );
          },
          o = [],
          r = (u, x) => {
            if (u != null)
              if (typeof u == 'string') {
                const w = x.split('.').pop();
                !a.has(w) && !l(u) && o.push({ path: x, original: u });
              } else
                Array.isArray(u)
                  ? u.forEach((w, j) => r(w, `${x}[${j}]`))
                  : typeof u == 'object' &&
                    Object.keys(u).forEach(w => {
                      r(u[w], x ? `${x}.${w}` : w);
                    });
          };
        if ((r(t, ''), o.length === 0)) return t;
        const p = o.map(u => u.original).join(' ||| '),
          m = (await s(p)).split('|||').map(u => u.trim()),
          y = JSON.parse(JSON.stringify(t)),
          i = (u, x, w) => {
            const j = x.split(/\.|\[|\]/).filter(Boolean);
            let N = u;
            for (let R = 0; R < j.length - 1; R++) N = N[j[R]];
            const z = j[j.length - 1];
            N && (N[z] = w);
          };
        return (
          m.length === o.length
            ? o.forEach((u, x) => {
                i(y, u.path, m[x]);
              })
            : (console.warn(
                `[deepTranslate] translation segment count mismatch: got ${m.length}, expected ${o.length}. Mapping sequentially.`
              ),
              o.forEach((u, x) => {
                const w = m[x] || u.original;
                i(y, u.path, w);
              })),
          y
        );
      }, []),
      [F, $t] = d.useState('summary'),
      [Ya, tt] = d.useState(!1),
      [st, It] = d.useState(''),
      [gs, at] = d.useState(!1),
      [qa, me] = d.useState(null),
      [Tt, hs] = d.useState(''),
      [it, bs] = d.useState('contracts'),
      [Dt, Ka] = d.useState(''),
      [Et, Xa] = d.useState('All'),
      [Ot, Qa] = d.useState('All'),
      [Ft, Za] = d.useState('All'),
      [le, ei] = d.useState('name'),
      [Ae, fs] = d.useState('asc'),
      [ti, Re] = d.useState(1),
      [Le, nt] = d.useState([]),
      [Y, ye] = d.useState([]),
      [_, oe] = d.useState([]),
      [X, rt] = d.useState(null),
      [lt, si] = d.useState('Balanced'),
      [ys, ws] = d.useState(!1),
      [we, ai] = d.useState(''),
      [yn, Pt] = d.useState(null),
      [wn, vn] = d.useState(!1),
      [ii, We] = d.useState(null),
      [ni, ot] = d.useState([]),
      [kn, jn] = d.useState(''),
      [Nn, Cn] = d.useState(!1),
      [Mt, Sn] = d.useState(''),
      [ct, Je] = d.useState('All'),
      [_t, Ge] = d.useState(!1),
      [Oe, ri] = d.useState(''),
      [dt, li] = d.useState('All'),
      [oi, pt] = d.useState(!1),
      [ci, vs] = d.useState(!1),
      [An, ks] = d.useState(null),
      [q, js] = d.useState(null),
      [di, xt] = d.useState(null),
      [Vt, Ns] = d.useState(''),
      [Cs, Ss] = d.useState(''),
      [As, Rs] = d.useState(''),
      [Ls, pi] = d.useState('Civil Suit'),
      [zs, $s] = d.useState(''),
      [ve, Ye] = d.useState(null),
      [Fe, xi] = d.useState(() => {
        try {
          return JSON.parse(localStorage.getItem('aisa_fav_cases') || '[]');
        } catch {
          return [];
        }
      }),
      [Rn, Ln] = d.useState(null),
      [zn, $n] = d.useState(null),
      [In, Tn] = d.useState('lawyer'),
      [ze, ke] = d.useState(!1),
      [Is, Ut] = d.useState(!1),
      [Dn, En] = d.useState(null),
      [On, Fn] = d.useState(null),
      [ie, mt] = d.useState({
        summary: !1,
        clauses: !0,
        heatmap: !0,
        compliance: !0,
        negotiation: !0,
        redraft: !0,
        caseLaws: !0,
      }),
      Pe = t => {
        mt(s => ({ ...s, [t]: !s[t] }));
      },
      Me = t =>
        F === t
          ? 'border-indigo-500/50 shadow-[0_4px_20px_rgba(99,102,241,0.15)] ring-1 ring-indigo-500/20 border-l-4 border-l-indigo-500 transition-all duration-300'
          : 'border-slate-200 dark:border-zinc-800/80 transition-all duration-300',
      _e = (t, s) =>
        B && F === t
          ? e.jsxs('span', {
              className:
                'px-2 py-0.5 rounded text-[8px] font-black uppercase bg-indigo-500/10 text-indigo-500 animate-pulse ml-2 shrink-0',
              children: ['Generating ', s, '...'],
            })
          : c
            ? e.jsx('span', {
                className:
                  'px-2 py-0.5 rounded text-[8px] font-black uppercase bg-emerald-500/10 text-emerald-500 ml-2 shrink-0',
                children: 'Completed',
              })
            : e.jsx('span', {
                className:
                  'px-2 py-0.5 rounded text-[8px] font-black uppercase bg-slate-100 dark:bg-zinc-800 text-slate-400 ml-2 shrink-0',
                children: 'Empty',
              }),
      Ts = t => {
        let s = {
          summary: !0,
          findings: !0,
          heatmap: !0,
          clauses: !0,
          compliance: !0,
          negotiation: !0,
          redraft: !0,
          caseLaws: !0,
          activityLog: !0,
          chat: !0,
        };
        (t === 'summary'
          ? ((s.summary = !1), (s.findings = !1), (s.heatmap = !1))
          : t === 'heatmap'
            ? ((s.findings = !1), (s.heatmap = !1))
            : t === 'clauses'
              ? (s.clauses = !1)
              : t === 'compliance'
                ? (s.compliance = !1)
                : t === 'negotiation'
                  ? (s.negotiation = !1)
                  : t === 'redraft' && (s.redraft = !1),
          mt(s),
          setTimeout(() => {
            const a = t === 'summary' ? 'summary' : t,
              l = document.getElementById(`section-${a}`);
            l && l.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 150));
      },
      [Pn, Mn] = d.useState('contract'),
      [_n, Ds] = d.useState({
        workspace: !0,
        contract: !0,
        actions: !0,
        templates: !1,
        ocr: !1,
        insights: !1,
        activity: !0,
      }),
      [ut, Vn] = d.useState(() => {
        try {
          const t = localStorage.getItem('aisa_fav_templates');
          return t ? JSON.parse(t) : ['NDA'];
        } catch {
          return ['NDA'];
        }
      });
    d.useEffect(() => {
      localStorage.setItem('aisa_fav_templates', JSON.stringify(ut));
    }, [ut]);
    const [Un, Bn] = d.useState(['Employment']),
      Bt = Pi(),
      Es = Bt == null ? void 0 : Bt.triggerAutoRun;
    (d.useRef(null), d.useRef(null));
    const gt = d.useRef(!0),
      Os = d.useRef(null),
      ue = d.useRef(null),
      ce = d.useRef(null),
      Ht = d.useRef(null),
      ht = d.useRef(!1),
      [mi, bt] = d.useState(!1),
      [ui, Fs] = d.useState(!1),
      [Ps, Wt] = d.useState(''),
      [de, ft] = d.useState(null),
      [qe, Ke] = d.useState(!1),
      [Jt, gi] = d.useState([]),
      [Ms, hi] = d.useState(0),
      Gt = d.useRef(null),
      bi = d.useCallback(async t => {
        Gt.current && (await Gt.current(t));
      }, []),
      { setIsTranslating: Yt, translateText: _s } = Mi(
        'contract_review',
        (S == null ? void 0 : S._id) || 'global'
      ),
      [qt, Kt] = d.useState('');
    (d.useEffect(
      () => (
        (gt.current = !0),
        () => {
          gt.current = !1;
        }
      ),
      []
    ),
      d.useEffect(() => {
        localStorage.setItem('aisa_fav_cases', JSON.stringify(Fe));
      }, [Fe]),
      d.useEffect(() => {
        var t;
        (t = G == null ? void 0 : G.finalOpinion) != null &&
          t.reasoning &&
          (Kt(G.finalOpinion.reasoning), (zt.current = K === 'Hindi' ? 'hi' : 'en'));
      }, [G]),
      d.useEffect(() => {
        var a;
        if (!G) {
          Lt(null);
          return;
        }
        if ((K === 'Hindi' ? 'hi' : 'en') === zt.current) {
          (Lt(null),
            (a = G == null ? void 0 : G.finalOpinion) != null &&
              a.reasoning &&
              Kt(G.finalOpinion.reasoning));
          return;
        }
        (async () => {
          var l;
          Yt(!0);
          try {
            const o = await us(G, _s);
            gt.current &&
              (Lt(o),
              (l = o == null ? void 0 : o.finalOpinion) != null &&
                l.reasoning &&
                Kt(o.finalOpinion.reasoning));
          } catch (o) {
            console.error('[ContractReview] Traversal translation failed:', o);
          } finally {
            gt.current && Yt(!1);
          }
        })();
      }, [G, K, _s, Yt, us]),
      d.useCallback(
        t => {
          Ct(t === 'hi' ? 'Hindi' : 'English');
        },
        [Ct]
      ),
      d.useEffect(() => {
        if (S) {
          const t = S._id;
          (Be(t), t !== Ht.current && !ht.current && ((Ht.current = t), Xt(S)));
          const s = S.caseType || '';
          s.toLowerCase().includes('employment') || s.toLowerCase().includes('hr')
            ? Je('Employment')
            : s.toLowerCase().includes('nda') || s.toLowerCase().includes('disclosure')
              ? Je('NDA')
              : s.toLowerCase().includes('lease') || s.toLowerCase().includes('rent')
                ? Je('Lease')
                : s.toLowerCase().includes('vendor') || s.toLowerCase().includes('commercial')
                  ? Je('Vendor')
                  : Je('All');
        } else ((Ht.current = null), Vs());
      }, [S]),
      d.useEffect(() => {
        var t;
        if (S) {
          js({
            title: S.name || S.title || '',
            caseType: S.caseType || '',
            client: S.clientName || S.client || '',
            accused: S.accused || S.opponent || '',
            court: S.courtName || S.court || '',
            summary: S.description || S.summary || '',
            hearingDate: S.nextHearingDate || '',
          });
          const s = _i(S);
          s.hasContract && (t = s.contractFiles) != null && t.length
            ? (s.contractFiles[0],
              ks({
                type: 'info',
                caseTitle: S.name,
                message:
                  'Case loaded as context. Upload or select a contract document to begin analysis.',
              }))
            : (O(''), E(''), ks(null));
        } else js(null);
      }, [S]),
      d.useEffect(() => {
        if (Es && S && !c && !B) {
          if (
            !I.some(s => {
              var a;
              return (a = s.ocrText) == null ? void 0 : a.trim();
            }) ||
            !(V != null && V.trim())
          ) {
            C('📄 Case context loaded. Upload a contract to begin AI analysis.', { duration: 3e3 });
            return;
          }
          (C.success('✓ Contract workspace ready — running analysis', {
            icon: '📄',
            duration: 3e3,
          }),
            setTimeout(() => {
              $e(M, V, I, Y, _);
            }, 100));
        }
      }, [Es, S, c, B]));
    const Vs = () => {
        (O(''), E(''), xe([]), fe(null), ye([]), oe([]), ot([]), We(null), Pt(null), U(null));
      },
      Xt = async t => {
        if (!t) return;
        (vs(!0), await new Promise(o => setTimeout(o, 350)));
        const s = t.contractIntelligence,
          a = (t.documents || [])
            .filter(
              o =>
                /nda|contract|agreement/i.test(o.name || '') ||
                (o.category && /contract|agreement/i.test(o.category))
            )
            .map(o => ({
              id: o.id || `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
              name: o.name,
              size: o.size || 0,
              type: o.type || 'application/pdf',
              uploadDate: o.uploadedAt
                ? new Date(o.uploadedAt).toLocaleDateString()
                : new Date().toLocaleDateString(),
              ocrText: o.ocrText || '',
              base64: '',
            }));
        let l = (s == null ? void 0 : s.files) || [];
        if (
          (a.forEach(o => {
            l.some(g => g.name === o.name) || (l = [...l, o]);
          }),
          l.length > 0)
        ) {
          xe(l);
          const o = sessionStorage.getItem('aiLegal_activeContractId');
          sessionStorage.removeItem('aiLegal_activeContractId');
          let r = null;
          (o && (r = l.find(g => g.id === o)),
            !r && l.length === 1 && (r = l[0]),
            r
              ? (U(r.id),
                xt(r.id),
                O(r.name),
                E(r.ocrText || ''),
                fe(r.contractAnalysis || (s == null ? void 0 : s.auditResult) || null),
                ye(r.versions || (s == null ? void 0 : s.versions) || []),
                oe(r.auditLogs || (s == null ? void 0 : s.auditLogs) || []),
                ot((s == null ? void 0 : s.chatHistory) || []),
                We((s == null ? void 0 : s.comparisonResult) || null),
                r.ocrText &&
                  !r.contractAnalysis &&
                  setTimeout(() => {
                    $e(r.name, r.ocrText, l, r.versions || [], r.auditLogs || []);
                  }, 150))
              : (U(null), xt(null), O(''), E(''), fe(null), ye([]), oe([]), ot([]), We(null)));
        } else
          (xe([]), O(''), E(''), fe(null), ye([]), oe([]), ot([]), We(null), U(null), xt(null));
        vs(!1);
      },
      fi = async t => {
        let s = W || (S == null ? void 0 : S._id),
          a = S || De.find(l => l._id === s);
        if (!s) {
          Ee(!0);
          const l = `Contract Review: ${t || M || 'Custom Agreement'}`;
          try {
            const o = await ss.createProject({
              name: l,
              isLegalCase: !0,
              description: `Automatically created for Contract Review of ${t || 'uploaded file'}.`,
            });
            ((s = o._id),
              (a = o),
              Be(s),
              he && he(o),
              C.success(`📁 Database Case created: "${l}"`));
          } catch (o) {
            (console.error('Auto-create case failed', o),
              C.error('Offline fallback: using local simulation.'));
          } finally {
            Ee(!1);
          }
        }
        return { activeId: s, activeProj: a };
      },
      je = async t => {
        const s = W || (S == null ? void 0 : S._id);
        if (s) {
          Ee(!0);
          try {
            const a = De.find(x => x._id === s) || S,
              l = (a == null ? void 0 : a.contractIntelligence) || {},
              o = t.files !== void 0 ? t.files : I;
            let r = a.documents || [];
            r = r.filter(x =>
              x.category === 'Contract' ||
              x.isContract === !0 ||
              /nda|contract|agreement|lease/i.test(x.name || '')
                ? o.some(j => j.id === x.id || j.name === x.name)
                : !0
            );
            const g = t.contractTitle !== void 0 ? t.contractTitle : M,
              p = t.contractText !== void 0 ? t.contractText : V,
              v = t.auditResult !== void 0 ? t.auditResult : c,
              m = t.versions !== void 0 ? t.versions : Y,
              y = t.auditLogs !== void 0 ? t.auditLogs : _;
            (o.forEach(x => {
              r.some(j => j.id === x.id || j.name === x.name) ||
                (r = [
                  {
                    id: x.id,
                    name: x.name,
                    type: x.type || 'application/pdf',
                    size: x.size,
                    uploadedAt: new Date().toISOString(),
                    ocrStatus: 'Success (OCR Done)',
                    aiProcessed: 'Extracted successfully',
                    ocrText: x.ocrText,
                    contractAnalysis: x.contractAnalysis || (x.id === ee ? v : null),
                    versionHistory: x.versions || (x.id === ee ? m : []),
                    auditTrail: x.auditLogs || (x.id === ee ? y : []),
                    category: 'Contract',
                    isContract: !0,
                  },
                  ...r,
                ]);
            }),
              (r = r.map(x => {
                const w = x.id === ee || x.name === g,
                  j = o.find(N => N.id === x.id || N.name === x.name);
                return w
                  ? {
                      ...x,
                      ocrText: p || x.ocrText,
                      contractAnalysis: v !== void 0 ? v : x.contractAnalysis,
                      versionHistory: m !== void 0 ? m : x.versionHistory,
                      auditTrail: y !== void 0 ? y : x.auditTrail,
                      category: 'Contract',
                      isContract: !0,
                    }
                  : j
                    ? {
                        ...x,
                        ocrText: j.ocrText || x.ocrText,
                        contractAnalysis: j.contractAnalysis || x.contractAnalysis,
                        versionHistory: j.versions || j.versionHistory || x.versionHistory,
                        auditTrail: j.auditLogs || j.auditTrail || x.auditTrail,
                        category: 'Contract',
                        isContract: !0,
                      }
                    : x;
              })));
            const i = {
                ...a,
                documents: r,
                contractIntelligence: {
                  ...l,
                  contractTitle: g,
                  activeContractText: p,
                  files: o,
                  auditResult: v,
                  versions: m,
                  auditLogs: y,
                  comparisonResult: t.comparisonResult !== void 0 ? t.comparisonResult : ii,
                  chatHistory: t.chatHistory !== void 0 ? t.chatHistory : ni,
                  ...t,
                },
              },
              u = await ss.updateProject(s, i);
            he && he(u);
          } catch (a) {
            console.error('Database sync failed', a);
          } finally {
            Ee(!1);
          }
        }
      },
      yt = async (t, s, a = null) => {
        var m, y;
        const l = new Date().toISOString(),
          o = ((m = Z()) == null ? void 0 : m.email) || 'System User',
          r = ((y = Z()) == null ? void 0 : y.name) || 'Advocate',
          g = { timestamp: l, action: t, details: s, editedBy: `${r} (${o})` },
          v = [...(a || _), g];
        (oe(v), await je({ auditLogs: v }));
      },
      Us = async (t, s, a = null) => {
        const l = a || Y,
          o = l.length + 1,
          r = {
            version: o,
            timestamp: new Date().toISOString(),
            text: t,
            note: s || `Revision version ${o}`,
          },
          g = [...l, r];
        (ye(g),
          await je({ activeContractText: t, versions: g }),
          await yt('Version Saved', `Saved Document version ${o} - ${s}`, g));
      },
      yi = async (t, s) => {
        var l, o;
        (Ye(null), be(!0));
        const a = C.loading(`OCR Extracting text: ${t.name}...`);
        try {
          const r =
              'You are a professional legal OCR and text extraction engine. Extract all text content from this contract file exactly, maintaining lines, headings, paragraphs, and structure. Do NOT add any notes, headers, or explanations. Just return the extracted document text.',
            g = `Extract the content of this file: ${t.name}`,
            p = await Ce(
              [],
              g,
              r,
              [
                {
                  url: `data:${t.type || 'application/pdf'};base64,${s.base64}`,
                  name: t.name,
                  type: t.type.startsWith('image/') ? 'image' : 'document',
                },
              ],
              K || 'English',
              null,
              'legal'
            ),
            v = p.reply || p || '';
          C.success(`OCR Complete: ${t.name}`, { id: a });
          const m = I.map(f =>
            f.name === t.name
              ? {
                  ...f,
                  size: t.size,
                  uploadDate: new Date().toLocaleDateString(),
                  ocrText: v,
                  base64: s.base64,
                }
              : f
          );
          (xe(m), O(t.name), E(v));
          const y = [...Y],
            i = y.length + 1,
            u = {
              version: i,
              timestamp: new Date().toISOString(),
              text: v,
              note: `Version Replaced (Overwrite): ${t.name}`,
            },
            x = [...y, u];
          ye(x);
          const w = new Date().toISOString(),
            j = ((l = Z()) == null ? void 0 : l.email) || 'System User',
            N = ((o = Z()) == null ? void 0 : o.name) || 'Advocate',
            z = {
              timestamp: w,
              action: 'File Version Overwritten',
              details: `Replaced staged file "${t.name}" with a newer copy. Version incremented to v${i}.`,
              editedBy: `${N} (${j})`,
            },
            R = [..._, z];
          (oe(R), await je({ activeContractText: v, files: m, versions: x, auditLogs: R }));
        } catch (r) {
          (console.error(r), C.error('Failed to replace version.', { id: a }));
        } finally {
          be(!1);
        }
      },
      wi = async (t, s) => {
        var l, o;
        (Ye(null), be(!0));
        const a = C.loading(`OCR Extracting text: ${t.name}...`);
        try {
          const r =
              'You are a professional legal OCR and text extraction engine. Extract all text content from this contract file exactly, maintaining lines, headings, paragraphs, and structure. Do NOT add any notes, headers, or explanations. Just return the extracted document text.',
            g = `Extract the content of this file: ${t.name}`,
            p = await Ce(
              [],
              g,
              r,
              [
                {
                  url: `data:${t.type || 'application/pdf'};base64,${s.base64}`,
                  name: t.name,
                  type: t.type.startsWith('image/') ? 'image' : 'document',
                },
              ],
              K || 'English',
              null,
              'legal'
            ),
            v = p.reply || p || '';
          C.success(`OCR Complete: ${t.name}`, { id: a });
          const m = [...Y],
            i = {
              version: m.length + 1,
              timestamp: new Date().toISOString(),
              text: v,
              note: `New Version Uploaded: ${t.name}`,
            },
            u = [...m, i];
          (ye(u), O(t.name), E(v));
          const x = new Date().toISOString(),
            w = ((l = Z()) == null ? void 0 : l.email) || 'System User',
            j = ((o = Z()) == null ? void 0 : o.name) || 'Advocate',
            N = {
              timestamp: x,
              action: 'New File Version Created',
              details: `Created new version record for contract "${t.name}" without replacing current list.`,
              editedBy: `${j} (${w})`,
            },
            z = [..._, N];
          (oe(z), await je({ activeContractText: v, versions: u, auditLogs: z }));
        } catch (r) {
          (console.error(r), C.error('Failed to create new version.', { id: a }));
        } finally {
          be(!1);
        }
      },
      vi = async (t, s) => {
        (Ye(null), be(!0));
        const a = C.loading('Extracting version text for comparison...');
        try {
          const l =
              'You are a professional legal OCR and text extraction engine. Extract all text content from this contract file exactly.',
            o = `Extract the content of this file: ${t.name}`,
            r = await Ce(
              [],
              o,
              l,
              [
                {
                  url: `data:${t.type || 'application/pdf'};base64,${s.base64}`,
                  name: t.name,
                  type: t.type.startsWith('image/') ? 'image' : 'document',
                },
              ],
              K || 'English',
              null,
              'legal'
            ),
            g = r.reply || r || '';
          C.success('OCR Complete! Generating Comparison...', { id: a });
          const p = `You are a professional legal counsel. Compare the following two versions of a contract:
Version 1 (Existing):
${s.existingFile.ocrText}

Version 2 (New Upload):
${g}

Provide a comparative analysis in JSON format:
{
  "modified": [
    {
      "clause": "Name of the clause changed",
      "originalText": "original text summary",
      "newText": "new text summary",
      "riskAssessment": "Risk evaluation of changes"
    }
  ]
}`,
            v = await Ce([], 'Compare the versions', p, [], K || 'English', null, 'legal'),
            m = v.reply || v || '';
          let y = { modified: [] };
          try {
            const i = m.match(/```json\s*([\s\S]*?)\s*```/) || m.match(/(\{[\s\S]*\})/);
            i && (y = JSON.parse(i[1] || i[0]));
          } catch (i) {
            console.error(i);
          }
          (We(y),
            $t('compare'),
            C.success('Comparison populated! Switch to comparison view tab to inspect.'));
        } catch (l) {
          (console.error(l), C.error('Failed to compare versions.', { id: a }));
        } finally {
          be(!1);
        }
      },
      Bs = async (t, s = !1) => {
        var N, z;
        const a = t.target.files ? Array.from(t.target.files) : [];
        if (a.length === 0) return;
        if (s) {
          const R = a[0];
          Pt({ name: R.name, status: 'Staged', text: '' });
          const f = new FileReader();
          ((f.onload = async () => {
            const $ = f.result.split(',')[1];
            (Pt(D => ({ ...D, base64: $, status: 'Loaded' })),
              C.success(`Secondary contract staged: ${R.name}`));
          }),
            f.readAsDataURL(R));
          return;
        }
        ht.current = !0;
        const l = I.find(R => R.name === a[0].name);
        if (l) {
          const R = a[0],
            f = new FileReader();
          ((f.onload = () => {
            const $ = f.result.split(',')[1];
            Ye({ file: R, existingFile: l, base64: $ });
          }),
            f.readAsDataURL(R),
            (ht.current = !1));
          return;
        }
        const { activeId: o } = await fi(a[0].name);
        be(!0);
        const r = [];
        for (const R of a) {
          const f = new FileReader(),
            D = await new Promise(H => {
              ((f.onload = async () => {
                const J = f.result.split(',')[1],
                  te = {
                    id: `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                    name: R.name,
                    size: R.size,
                    type: R.type,
                    uploadDate: new Date().toLocaleDateString(),
                    base64: J,
                    ocrText: '',
                  };
                H(te);
              }),
                f.readAsDataURL(R));
            });
          r.push(D);
          try {
            C.loading(`OCR Extracting text: ${D.name}...`, { id: 'ocr' });
            const H =
                'You are a professional legal OCR and text extraction engine. Extract all text content from this contract file exactly, maintaining lines, headings, paragraphs, and structure. Do NOT add any notes, headers, or explanations. Just return the extracted document text.',
              J = `Extract the content of this file: ${D.name}`,
              te = await Ce(
                [],
                J,
                H,
                [
                  {
                    url: `data:${D.type || 'application/pdf'};base64,${D.base64}`,
                    name: D.name,
                    type: D.type.startsWith('image/') ? 'image' : 'document',
                  },
                ],
                K || 'English',
                null,
                'legal'
              );
            ((D.ocrText = te.reply || te || ''),
              C.success(`OCR Complete: ${D.name}`, { id: 'ocr' }));
          } catch (H) {
            (console.error('OCR Extraction failed', H),
              C.error('OCR extraction failed. Copying raw details.', { id: 'ocr' }),
              (D.ocrText = `File content staged: ${D.name}. Manual revision required if scanned.`));
          }
        }
        const g = [...I, ...r];
        (xe(g), U(r[0].id), O(r[0].name), E(r[0].ocrText));
        const p = [...Y],
          m = {
            version: p.length + 1,
            timestamp: new Date().toISOString(),
            text: r[0].ocrText,
            note: `Original Upload: ${r[0].name}`,
          },
          y = [...p, m];
        (ye(y), be(!1));
        const i = new Date().toISOString(),
          u = ((N = Z()) == null ? void 0 : N.email) || 'System User',
          x = ((z = Z()) == null ? void 0 : z.name) || 'Advocate',
          w = {
            timestamp: i,
            action: 'File Uploaded & OCR Scanned',
            details: `Staged contract ${r[0].name} (${Math.round(r[0].size / 1024)} KB) and completed structural OCR text extraction.`,
            editedBy: `${x} (${u})`,
          },
          j = [..._, w];
        (oe(j),
          await je({
            contractTitle: r[0].name,
            activeContractText: r[0].ocrText,
            files: g,
            versions: y,
            auditLogs: j,
          }),
          setTimeout(() => {
            const R = document.getElementById('section-live-progress');
            R && R.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 400));
        try {
          await $e(r[0].name, r[0].ocrText, g, y, j);
        } finally {
          ht.current = !1;
        }
      },
      ki = () => bt(!0),
      Hs = () => {
        (bt(!1),
          setTimeout(() => {
            var t;
            return (t = Os.current) == null ? void 0 : t.click();
          }, 80));
      },
      Ws = () => {
        (bt(!1), Js());
      },
      Js = async () => {
        var t;
        (Wt(''), ft(null), Ke(!1), Fs(!0));
        try {
          const a = (await navigator.mediaDevices.enumerateDevices()).filter(
            g => g.kind === 'videoinput'
          );
          gi(a);
          const l = (t = a[Ms]) == null ? void 0 : t.deviceId,
            o = {
              video: l
                ? { deviceId: { exact: l }, width: { ideal: 1280 }, height: { ideal: 720 } }
                : { width: { ideal: 1280 }, height: { ideal: 720 } },
              audio: !1,
            },
            r = await navigator.mediaDevices.getUserMedia(o);
          ((ce.current = r), ue.current && ((ue.current.srcObject = r), ue.current.play(), Ke(!0)));
        } catch (s) {
          (console.error('[Camera] Failed to open camera:', s),
            Wt('Camera access denied or not available. Please check browser permissions.'));
        }
      },
      Qt = () => {
        (ce.current && (ce.current.getTracks().forEach(t => t.stop()), (ce.current = null)),
          Ke(!1),
          ft(null),
          Fs(!1));
      },
      ji = async () => {
        var s;
        ce.current && ce.current.getTracks().forEach(a => a.stop());
        const t = (Ms + 1) % Math.max(Jt.length, 1);
        (hi(t), Ke(!1));
        try {
          const a = (s = Jt[t]) == null ? void 0 : s.deviceId,
            l = { video: a ? { deviceId: { exact: a } } : !0, audio: !1 },
            o = await navigator.mediaDevices.getUserMedia(l);
          ((ce.current = o), ue.current && ((ue.current.srcObject = o), ue.current.play()), Ke(!0));
        } catch {
          Wt('Failed to switch camera.');
        }
      },
      Ni = () => {
        if (!ue.current) return;
        const t = ue.current,
          s = document.createElement('canvas');
        ((s.width = t.videoWidth || 1280),
          (s.height = t.videoHeight || 720),
          s.getContext('2d').drawImage(t, 0, 0, s.width, s.height));
        const l = s.toDataURL('image/jpeg', 0.92);
        (ft(l), ce.current && ce.current.getTracks().forEach(o => (o.enabled = !1)));
      },
      Ci = () => {
        (ft(null), ce.current && ce.current.getTracks().forEach(t => (t.enabled = !0)));
      },
      Si = async () => {
        if (!de) return;
        Qt();
        const t = de.split(',')[1],
          s = atob(t),
          a = new Array(s.length);
        for (let p = 0; p < s.length; p++) a[p] = s.charCodeAt(p);
        const l = new Uint8Array(a),
          o = new Blob([l], { type: 'image/jpeg' }),
          g = {
            target: {
              files: [new File([o], `captured_document_${Date.now()}.jpg`, { type: 'image/jpeg' })],
            },
          };
        await Bs(g);
      },
      Xe = async () => {
        if (!V.trim()) {
          C.error(
            e.jsxs('span', {
              children: [
                e.jsx('strong', { children: 'Unable to analyze contract.' }),
                e.jsx('br', {}),
                'Reason: OCR text missing.',
                e.jsx('br', {}),
                'Upload or load a template first.',
              ],
            }),
            { duration: 6e3 }
          );
          return;
        }
        await $e(M, V, I, Y, _);
      },
      Gs = t => {
        if (!t) return null;
        t = t.trim();
        const s = t.indexOf('{');
        if (s === -1) return null;
        t = t.slice(s);
        let a = !1,
          l = !1;
        for (let g = 0; g < t.length; g++) {
          const p = t[g];
          if (l) {
            l = !1;
            continue;
          }
          if (p === '\\') {
            l = !0;
            continue;
          }
          if (p === '"') {
            a = !a;
            continue;
          }
        }
        a && (t += '"');
        let o = t,
          r = null;
        for (let g = o.length; g > 0; g--) {
          let p = o.slice(0, g);
          p = p.trim().replace(/[,:\s]+$/, '');
          let v = 0,
            m = 0,
            y = !1,
            i = !1;
          for (let u = 0; u < p.length; u++) {
            if (i) {
              i = !1;
              continue;
            }
            if (p[u] === '\\') {
              i = !0;
              continue;
            }
            if (p[u] === '"') {
              y = !y;
              continue;
            }
            y ||
              (p[u] === '{' ? v++ : p[u] === '}' ? v-- : p[u] === '[' ? m++ : p[u] === ']' && m--);
          }
          y && (p += '"');
          for (let u = 0; u < m; u++) p += ']';
          for (let u = 0; u < v; u++) p += '}';
          try {
            if (((r = JSON.parse(p)), r))
              return (
                console.log(
                  `[JSON Repair] Successfully repaired JSON by rolling back ${o.length - g} characters.`
                ),
                r
              );
          } catch {}
        }
        return null;
      },
      $e = async (t, s, a, l, o, r, g = 'all') => {
        var j, N, z, R;
        (xs(!0), fe(null), He('OCR Scanning Check...'));
        let p = s;
        if ((!s || s.trim().startsWith('[Contract file') || s.trim().length < 50) && ae) {
          if (ae.stagedFiles && ae.stagedFiles.length > 0) {
            const f = ae.stagedFiles.map($ => $.content || '').filter(Boolean).join(`

---

`);
            f.trim() && (p = f);
          }
          (!p || p.trim().length < 50) && ae.promptString && (p = ae.promptString);
        }
        const m = C.loading(r || 'AI Platform auditing contract parameters...');
        let y = [];
        g === 'heatmap'
          ? (y = [
              { step: 'OCR Scanning Check...', delay: 200 },
              { step: 'Risk Detection Calculations...', delay: 500 },
              { step: 'Analyzing Risk Heatmap...', delay: 1e3 },
              { step: 'Calculating Risk Severity...', delay: 1500 },
            ])
          : g === 'clauses'
            ? (y = [
                { step: 'OCR Scanning Check...', delay: 200 },
                { step: 'Extracting Clauses...', delay: 500 },
                { step: 'Evaluating Clause Standards...', delay: 1e3 },
                { step: 'Verifying Hidden Liabilities...', delay: 1500 },
              ])
            : g === 'compliance'
              ? (y = [
                  { step: 'OCR Scanning Check...', delay: 200 },
                  { step: 'Statutory Compliance Checks...', delay: 500 },
                  { step: 'Verifying Labour Laws...', delay: 1e3 },
                  { step: 'Checking DPDP & Contract Act...', delay: 1500 },
                ])
              : g === 'negotiation'
                ? (y = [
                    { step: 'OCR Scanning Check...', delay: 200 },
                    { step: 'Preparing Negotiation Wording...', delay: 500 },
                    { step: 'Generating Fallback Reciprocities...', delay: 1e3 },
                    { step: 'Assembling Legal Leverage...', delay: 1500 },
                  ])
                : g === 'redraft' &&
                  (y = [
                    { step: 'OCR Scanning Check...', delay: 200 },
                    { step: 'Generating Redraft Variations...', delay: 500 },
                    { step: 'Translating Plain English...', delay: 1e3 },
                    { step: 'Finalizing Comparative Layouts...', delay: 1500 },
                  ]);
        const i = {
          summary: [
            { step: 'OCR Scanning Document...', delay: 0 },
            { step: 'Clause Parsing Contract...', delay: 4e3 },
            { step: 'Risk Analysis In Progress...', delay: 1e4 },
            { step: 'Legal Opinion Synthesis...', delay: 2e4 },
            { step: 'AI Verdict Processing...', delay: 35e3 },
          ],
          heatmap: [
            { step: 'OCR Scanning Document...', delay: 0 },
            { step: 'Risk Analysis — Heatmap Build...', delay: 3e3 },
            { step: 'AI Verdict Risk Scoring...', delay: 12e3 },
          ],
          clauses: [
            { step: 'OCR Scanning Document...', delay: 0 },
            { step: 'Clause Detect — Category Match...', delay: 3e3 },
            { step: 'AI Verdict Gap Analysis...', delay: 15e3 },
          ],
          compliance: [
            { step: 'OCR Scanning Document...', delay: 0 },
            { step: 'Legal Opinion — Act Mapping...', delay: 5e3 },
            { step: 'AI Verdict Status Report...', delay: 18e3 },
          ],
          negotiation: [
            { step: 'OCR Scanning Document...', delay: 0 },
            { step: 'Clause Parsing Priorities...', delay: 4e3 },
            { step: 'AI Verdict Leverage Map...', delay: 15e3 },
          ],
          redraft: [
            { step: 'OCR Scanning Document...', delay: 0 },
            { step: 'Clause Parsing — Redraft Build...', delay: 4e3 },
            { step: 'AI Verdict Plain English...', delay: 18e3 },
          ],
        };
        if (((y = i[g] || i.summary), At.current))
          try {
            At.current.abort();
          } catch {}
        const u = new AbortController();
        At.current = u;
        const x = setTimeout(() => {
          u.abort();
        }, 9e4);
        St(null);
        const w = y.map(f => setTimeout(() => He(f.step), f.delay));
        try {
          let f = '';
          g === 'heatmap'
            ? (f =
                'Focus intensely on risk identification and classification. Build the stats riskScore, risk levels (Critical/High/Medium/Low counts), executiveSummary majorLegalRisks, commercialRisks, financialRisks, and complianceConcerns. Create an actual risk matrix. Set a highly accurate confidenceRate.')
            : g === 'clauses'
              ? (f =
                  'Extract and categorize every clause. Focus on identifying and parsing all 20 clause categories: Payment Terms, Termination, Confidentiality, Indemnity, Force Majeure, Arbitration, Jurisdiction, Dispute Resolution, Notice, Intellectual Property, Data Privacy, Non Compete, Warranty, Limitation of Liability, Assignment, Entire Agreement, Renewal, Default, Penalty. Make sure to populate the "clauses" and "missingClauses" lists.')
              : g === 'compliance'
                ? (f =
                    'Perform a comprehensive regulatory compliance check. Compare the contract against the Indian Contract Act 1872, DPDP Act 2023, Companies Act, Employment Laws, MSME Act, Consumer Protection, and Arbitration Act. Generate a detailed compliance report with pass/fail/warning statuses and explanations in the "compliance" list.')
                : g === 'negotiation'
                  ? (f =
                      'Generate detailed negotiation recommendations. Populate the "negotiationCenter" object with Seller-friendly changes, Buyer-friendly changes, balanced options, and fallback recommendations, along with must-accept/must-reject points.')
                  : g === 'redraft'
                    ? (f =
                        'Generate improved, lawyer-grade clause redrafts. For each extracted clause in the "clauses" list, populate the "redraftSuggestions" object with lawyerVersion, clientVersion, and plainEnglish translations, highlighting risk reduction reasons.')
                    : (f =
                        'Perform a complete contract audit. Populate every downstream section of the JSON schema (stats, summary, executiveSummary, clauses, missingClauses, compliance, financials, obligations, timeline, negotiationCenter, finalOpinion) completely and thoroughly.');
          let $ = '';
          et === 'NDA'
            ? ($ =
                'The staged template context is a Non-Disclosure Agreement (NDA). Check specifically for typical NDA rules: unilateral vs reciprocal confidentiality obligations, term of confidentiality, exclusions to confidential information, return of materials, governing law, and jurisdiction.')
            : et === 'Employment'
              ? ($ =
                  'The staged template context is an Employment Agreement. Focus on employment clause intelligence: post-employment non-compete periods, unilateral termination notice terms, IP assignment to employer, dispute resolution, and probation duration.')
              : et === 'Lease'
                ? ($ =
                    'The staged template context is a Lease Deed. Apply lease-specific compliance rules: monthly license fee compounding rate escalation limits, summary eviction notice notice periods, utility maintenance delay rights, and security deposit forfeiture terms.')
                : et === 'Vendor' &&
                  ($ =
                    'The staged template context is a Vendor Contract. Apply vendor-specific clause checklists: Net payment terms thresholds (e.g. Net 30/60/90), liquidated damages rates per day of delay, immediate IP transfer timelines, and liability limitation caps.');
          const D = `You are a Senior Corporate Advocate and Chief Legal Counsel.
Perform a complete legal due diligence and contract audit of the provided contract content.
Your review must read like a premium legal memorandum prepared by an experienced attorney at a top-tier law firm (equivalent to Harvey AI, Lexis+ AI, or CoCounsel).
The analysis must be legally precise, commercially meaningful, supported by legal reasoning, and professionally drafted.

STRICT TONE & LANGUAGE RULES:
- NEVER use generic AI sentences or robotic/chatbot wording (e.g. "Standard reciprocity terms applied", "No findings available", "Potential issue").
- INSTEAD write: "The clause appears commercially balanced and does not create disproportionate obligations upon either contracting party" or "No material legal risk has been identified under this category following clause analysis" or "This provision may expose the parties to avoidable contractual disputes due to ambiguity in drafting."
- If the contract doesn't contain enough information for a field, output exactly: "Insufficient contractual language available to reach a reliable legal conclusion."
- Avoid placeholders or repeating the same recommendation. Every suggestion must be highly specific to the clause context.
- Differentiate clearly between facts, legal interpretation, risk assessment, and legal recommendation.
- Do NOT hallucinate. Every recommendation must be traceable to the contract clauses.
- Keep descriptions, reasons, recommendations, and explanations concise (1-2 sentences maximum) while maintaining advocate-grade precision. This prevents output token limits from truncating the JSON response.

Output your complete legal findings as a single valid JSON object.
Do NOT include any markdown envelope other than the "json" code block. No conversational preamble.

Action Guidance:
${f}

Template Rules:
${$}

JSON Schema structure:
{
  "stats": {
    "overallScore": <Integer 0-100, representing overall contract health where 100 is excellent>,
    "riskScore": <Integer 0-100, representing overall legal risk percentage>,
    "complianceScore": <Integer 0-100, representing overall regulatory compliance percentage>,
    "negotiationScore": <Integer 0-100, representing commercial balance score>,
    "missingClausesCount": <Integer>,
    "confidenceRate": <Integer 0-100, representing AI review confidence rate>,
    "highRiskClausesCount": <Integer>,
    "mediumRiskClausesCount": <Integer>,
    "lowRiskClausesCount": <Integer>,
    "totalClausesCount": <Integer>,
    "timeSaved": "<Estimated review time saved e.g. 4.5 Hours>",
    "reviewStatus": "<Critical Legal Risk | High Legal Risk | Medium Legal Risk | Low Legal Risk>"
  },
  "summary": {
    "contractType": "<Contract classification e.g. NDA, Commercial Lease, Master Service Agreement>",
    "parties": "<Detailed list of parties and business units>",
    "effectiveDate": "<Date or 'Not Specified'>",
    "expiryDate": "<Date or 'Not Specified'>",
    "duration": "<Duration details>",
    "jurisdiction": "<Legal jurisdiction location>",
    "governingLaw": "<Governing laws and legislative frameworks>",
    "paymentTerms": "<Payment milestones and schedules>",
    "terminationDate": "<Termination notice periods and dates>",
    "renewalDate": "<Renewal schedules>",
    "renewalStatus": "<Automatic | Manual | Non-Renewable>",
    "businessPurpose": "<The commercial and business objective of this contract>"
  },
  "executiveSummary": {
    "overallAssessment": "<Overall assessment summary. Delineate overall contract health, key legal/commercial concerns, and enforceability assessment.>",
    "majorLegalRisks": ["<Risk 1 with legal justification>", "<Risk 2 with legal justification>"],
    "commercialRisks": ["<Commercial Risk 1>", "<Commercial Risk 2>"],
    "financialRisks": ["<Financial Risk 1>", "<Financial Risk 2>"],
    "complianceConcerns": ["<Statutory Compliance Concern 1>", "<Statutory Compliance Concern 2>"],
    "urgentActionItems": ["<Action 1>", "<Action 2>"],
    "negotiationPriorities": ["<Priority 1>", "<Priority 2>"],
    "topOpportunities": ["<Opportunity 1>", "<Opportunity 2>"],
    "finalRecommendation": "<Final execution recommendation statement prepared by counsel>"
  },
  "clauses": [
    {
      "id": "<Unique code, e.g. c1, c2>",
      "name": "<Clause Name e.g. Confidentiality, Indemnity>",
      "text": "<The actual text corresponding from the contract>",
      "risk": "<Low | Medium | High | Critical>",
      "explanation": "<Advocate explanation of why this risk rating is assigned, detailing the legal and commercial exposures>",
      "unfair": <Boolean true/false if clause is one-sided or highly unfair>,
      "suggestion": "<Suggested edits and mitigation strategy for counsel>",
      "legalImpact": "<High | Medium | Low>",
      "commercialImpact": "<High | Medium | Low>",
      "industryStandard": "<Standard wording comparison / deviation detail>",
      "confidence": <Integer 0-100>,
      "indianLawMapping": {
        "section": "<Section e.g. Section 27, Section 73>",
        "actName": "<Act name e.g. Indian Contract Act, 1872>",
        "applicability": "<Statutory applicability details>",
        "interpretation": "<Legal interpretation under Indian Jurisprudence>",
        "practicalEffect": "<Practical dispute/enforcement effect>"
      },
      "caseLawMapping": [
        {
          "citation": "<Supreme Court or High Court Citation>",
          "judgmentName": "<Case Title>",
          "ratio": "<Ratio decidendi>",
          "implication": "<Practical implication for litigation/negotiation>"
        }
      ],
      "redraftSuggestions": {
        "lawyerVersion": "<Draft written in precise, senior attorney legal English>",
        "clientVersion": "<Commercial client-friendly version>",
        "plainEnglish": "<Simple translation without legal jargon>"
      }
    }
  ],
  "missingClauses": [
    {
      "name": "<Missing clause title e.g. Force Majeure>",
      "category": "<Critical Missing | Recommended | Optional>",
      "importance": "<High | Medium | Low>",
      "explanation": "<Why this clause is necessary in this contract type>",
      "riskCreated": "<Vulnerability or negative exposure created by its absence>",
      "suggestedWording": "<Suggested draft clause wording>",
      "applicableActs": "<Acts e.g. Indian Contract Act 1872>",
      "relatedJudgments": "<Case citations or statutory references>"
    }
  ],
  "compliance": [
    {
      "law": "<Framework name e.g. Indian Contract Act 1872, DPDP Act 2023, Companies Act, Employment Laws, MSME Act, Consumer Protection, Arbitration Act>",
      "status": "<Passed | Failed | Warning | Not Applicable>",
      "reason": "<Specific legal explanation of the compliance status and details of gaps>",
      "suggestedFix": "<Suggested amendment wording or statutory change to fix the compliance gap, or 'N/A'>"
    }
  ],
  "financials": {
    "paymentAmount": "<Payment numbers and parameters>",
    "taxes": "<GST/tax rates or liability>",
    "deposit": "<Security deposits details>",
    "penalty": "<Liquidated damages or penalty rates>",
    "lateFees": "<Interest or late fees rules>",
    "renewalCharges": "<Renewal pricing rules>",
    "interest": "<Compounded interest values>",
    "summaryText": "<Financial overview explanation>"
  },
  "obligations": {
    "yours": ["<Your action obligation 1>", "<Your action obligation 2>"],
    "theirs": ["<Opposite party obligation 1>", "<Opposite party obligation 2>"],
    "summaryText": "<Obligation matrix breakdown summary>"
  },
  "timeline": [
    {
      "date": "<Target date event>",
      "event": "<Event title e.g. First Payment, Expiry>",
      "description": "<Description of requirements or deadlines>"
    }
  ],
  "negotiationCenter": {
    "sellerFriendly": ["<Negotiation point 1>"],
    "buyerFriendly": ["<Negotiation point 1>"],
    "oneSided": ["<Indication of one-sided covenant 1>"],
    "balanced": ["<Indication of balanced covenant 1>"],
    "negotiationSuggestions": ["<Advocate negotiation advice point 1>"],
    "fallbackLanguage": ["<Fallback language draft clause>"],
    "betterDraft": ["<Preferred alternative draft language>"]
  },
  "finalOpinion": {
    "status": "<Critical Legal Risk | High Legal Risk | Medium Legal Risk | Low Legal Risk>",
    "reasoning": "<Executive reasoning explaining overall contract health, execution suitability, and key commercial/statutory recommendations>"
  }
}

CRITICAL PROMPT DIRECTIVE:
1. You MUST construct your response based primarily on the uploaded documents, OCR text details, voice transcripts, and manual notes provided in the Case Facts / Staged Context. 
2. Under no circumstances are you allowed to return a generic template case description.
3. You MUST quote the actual uploaded facts, party names (e.g. "Rajesh Kumar Sharma", "Sunil Verma"), specific dates (e.g. 15/09/2025, 05/02/2026), exact clauses (e.g. Clause 8), witness details, and sections mentioned in the context.
4. If multiple sources conflict, resolve them using the priority rules: Voice Instructions ➔ Manual Notes ➔ Uploaded Document Facts.`,
            H = q
              ? `════════════════════════════════════════
CASE CONTEXT (legal background only — do NOT analyze this as the contract)
════════════════════════════════════════
Case Title   : ${q.title}
Parties      : ${q.client || 'N/A'} vs. ${q.accused || 'N/A'}
Case Type    : ${q.caseType || 'N/A'}
Court        : ${q.court || 'N/A'}
Case Summary : ${q.summary || 'N/A'}
`
              : '',
            J = 12e3,
            te =
              p.length > J
                ? p.slice(0, J) +
                  `

[NOTE: Contract text truncated to ${J} characters for AI processing. Full document is ${p.length} characters. Analysis covers the first portion of the contract.]`
                : p;
          let ge = `${H}
════════════════════════════════════════
CONTRACT DOCUMENT (analyze this ONLY)
════════════════════════════════════════
Contract Title: ${t || 'Uploaded Contract'}

${te}

════════════════════════════════════════
TASK
════════════════════════════════════════
Perform complete contract analysis EXCLUSIVELY on the Contract Document above.
Use the Case Context ONLY to improve legal understanding (parties, jurisdiction hints).
DO NOT generate analysis from the Case Summary alone.
DO NOT fabricate clauses that are not present in the Contract Document.`;
          (ae &&
            ae.promptString &&
            (ge += `

════════════════════════════════════════
MULTIMODAL EXPLANATION & INPUTS (incorporate into analysis)
════════════════════════════════════════
${ae.promptString}`),
            console.log(
              `[ContractAudit] Sending ${ge.length} chars to AI (contract: ${p.length} → ${te.length} chars used)`
            ),
            He('Processing compliance algorithms...'));
          const Ne = [];
          ae &&
            ae.cameraImages &&
            ae.cameraImages.forEach(n => {
              Ne.push({ url: `data:image/png;base64,${n.base64}`, name: n.name, type: 'image' });
            });
          const se = await Ce([], ge, D, Ne, K || 'English', u.signal, 'legal');
          if (!se) throw new Error('No response received from AI service. Check your connection.');
          if (se.error === 'OUT_OF_CREDITS')
            throw new Error(
              'AI credits exhausted. Please upgrade your plan to continue contract analysis.'
            );
          if (se.error === 'PREMIUM_ONLY')
            throw new Error(
              'Contract AI analysis requires a Premium plan. Please upgrade to continue.'
            );
          if (se.error === 'LIMIT_REACHED')
            throw new Error(
              'Daily usage limit reached. Please try again tomorrow or upgrade your plan.'
            );
          const ne = se.reply || (typeof se == 'string' ? se : null) || '';
          if (
            !ne ||
            ne.startsWith('System Message:') ||
            ne.startsWith('System Error:') ||
            ne.startsWith('Sorry, I am having')
          )
            throw new Error(`AI service error: ${ne || 'Unknown error'}. Please try again.`);
          const L = ne;
          console.log(
            `[ContractAudit] Raw AI response: ${L.length} chars. Preview: ${L.slice(0, 200)}...`
          );
          let h = null;
          const re = L.match(/```json\s*([\s\S]*?)\s*```/);
          if (re)
            try {
              h = JSON.parse(re[1]);
            } catch {}
          if (!h) {
            const n = L.indexOf('{');
            if (n !== -1) {
              let Ie = 0,
                pe = -1;
              for (let Q = n; Q < L.length; Q++)
                if (L[Q] === '{') Ie++;
                else if (L[Q] === '}' && (Ie--, Ie === 0)) {
                  pe = Q;
                  break;
                }
              if (pe !== -1)
                try {
                  h = JSON.parse(L.slice(n, pe + 1));
                } catch {}
            }
          }
          if (!h)
            try {
              h = Gs(L);
            } catch {}
          if (!h || !h.stats) {
            (console.warn(
              '[ContractAudit] All parse strategies failed, retrying with compact prompt...'
            ),
              He('Retrying with compact analysis format...'));
            const n =
                'You are a legal contract analyzer. Output ONLY a raw JSON object with NO markdown, NO explanation, just the JSON. The JSON must have a "stats" key at minimum.',
              Ie = `Analyze this contract and return ONLY valid JSON with keys: stats (overallScore, riskScore, complianceScore, negotiationScore, missingClausesCount, highRiskClausesCount, mediumRiskClausesCount, lowRiskClausesCount, totalClausesCount, timeSaved, reviewStatus, confidenceRate), summary (contractType, parties, effectiveDate, expiryDate, duration, jurisdiction, governingLaw, paymentTerms, renewalStatus, businessPurpose), executiveSummary (overallAssessment, majorLegalRisks, commercialRisks, financialRisks, complianceConcerns, urgentActionItems, negotiationPriorities, topOpportunities, finalRecommendation), clauses (array), missingClauses (array), compliance (array), finalOpinion (status, reasoning).

Contract:
${s.slice(0, 4e3)}`;
            try {
              const pe = await Ce([], Ie, n, [], K || 'English', null, 'legal'),
                Q = pe.reply || pe || '',
                Ia = Q.match(/```json\s*([\s\S]*?)\s*```/);
              if (Ia)
                try {
                  h = JSON.parse(Ia[1]);
                } catch {}
              if (!h) {
                const Qe = Q.indexOf('{');
                if (Qe !== -1) {
                  let es = 0,
                    ts = -1;
                  for (let Ve = Qe; Ve < Q.length; Ve++)
                    if (Q[Ve] === '{') es++;
                    else if (Q[Ve] === '}' && (es--, es === 0)) {
                      ts = Ve;
                      break;
                    }
                  if (ts !== -1)
                    try {
                      h = JSON.parse(Q.slice(Qe, ts + 1));
                    } catch {}
                }
              }
              if (!h)
                try {
                  h = Gs(Q);
                } catch {}
            } catch (pe) {
              console.error('[ContractAudit] Retry failed:', pe);
            }
          }
          if (!h || !h.stats)
            throw new Error(
              'AI returned an unstructured response. Please try again — the contract may be too large for a single analysis pass.'
            );
          const T = n => (Array.isArray(n) ? n : n ? [n] : []),
            b = n =>
              n == null
                ? ''
                : typeof n == 'string'
                  ? n
                  : typeof n == 'number' || typeof n == 'boolean'
                    ? String(n)
                    : Array.isArray(n)
                      ? n.map(b).join(', ')
                      : typeof n == 'object'
                        ? Object.entries(n)
                            .map(([Ie, pe]) => `${Ie}: ${b(pe)}`)
                            .join(' · ')
                        : String(n);
          if (
            (h.clauses && !Array.isArray(h.clauses) && (h.clauses = T(h.clauses)),
            h.missingClauses &&
              !Array.isArray(h.missingClauses) &&
              (h.missingClauses = T(h.missingClauses)),
            h.compliance && !Array.isArray(h.compliance) && (h.compliance = T(h.compliance)),
            h.timeline && !Array.isArray(h.timeline) && (h.timeline = T(h.timeline)),
            h.summary)
          ) {
            const n = h.summary;
            ((n.contractType = b(n.contractType)),
              (n.parties = b(n.parties)),
              (n.effectiveDate = b(n.effectiveDate)),
              (n.expiryDate = b(n.expiryDate)),
              (n.duration = b(n.duration)),
              (n.jurisdiction = b(n.jurisdiction)),
              (n.governingLaw = b(n.governingLaw)),
              (n.paymentTerms = b(n.paymentTerms)),
              (n.terminationDate = b(n.terminationDate)),
              (n.renewalDate = b(n.renewalDate)),
              (n.renewalStatus = b(n.renewalStatus)),
              (n.businessPurpose = b(n.businessPurpose)));
          }
          if (h.stats) {
            const n = h.stats;
            ((n.timeSaved = b(n.timeSaved)), (n.reviewStatus = b(n.reviewStatus)));
          }
          if (h.financials) {
            const n = h.financials;
            ((n.paymentAmount = b(n.paymentAmount)),
              (n.taxes = b(n.taxes)),
              (n.deposit = b(n.deposit)),
              (n.penalty = b(n.penalty)),
              (n.lateFees = b(n.lateFees)),
              (n.renewalCharges = b(n.renewalCharges)),
              (n.interest = b(n.interest)),
              (n.summaryText = b(n.summaryText)));
          }
          if (h.executiveSummary) {
            const n = h.executiveSummary;
            ((n.overallAssessment = b(n.overallAssessment)),
              (n.finalRecommendation = b(n.finalRecommendation)),
              (n.majorLegalRisks = T(n.majorLegalRisks).map(b)),
              (n.commercialRisks = T(n.commercialRisks).map(b)),
              (n.financialRisks = T(n.financialRisks).map(b)),
              (n.complianceConcerns = T(n.complianceConcerns).map(b)),
              (n.urgentActionItems = T(n.urgentActionItems).map(b)),
              (n.negotiationPriorities = T(n.negotiationPriorities).map(b)),
              (n.topOpportunities = T(n.topOpportunities).map(b)));
          }
          if (
            (h.finalOpinion &&
              ((h.finalOpinion.status = b(h.finalOpinion.status)),
              (h.finalOpinion.reasoning = b(h.finalOpinion.reasoning))),
            h.obligations &&
              ((h.obligations.yours = T(h.obligations.yours).map(b)),
              (h.obligations.theirs = T(h.obligations.theirs).map(b)),
              (h.obligations.summaryText = b(h.obligations.summaryText))),
            h.negotiationCenter)
          ) {
            const n = h.negotiationCenter;
            ((n.sellerFriendly = T(n.sellerFriendly).map(b)),
              (n.buyerFriendly = T(n.buyerFriendly).map(b)),
              (n.oneSided = T(n.oneSided).map(b)),
              (n.balanced = T(n.balanced).map(b)),
              (n.negotiationSuggestions = T(n.negotiationSuggestions).map(b)),
              (n.fallbackLanguage = T(n.fallbackLanguage).map(b)),
              (n.betterDraft = T(n.betterDraft).map(b)));
          }
          (Array.isArray(h.clauses) &&
            (h.clauses = h.clauses.map(n => ({
              ...n,
              name: b(n.name),
              text: b(n.text),
              risk: b(n.risk),
              explanation: b(n.explanation),
              suggestion: b(n.suggestion),
              legalImpact: b(n.legalImpact),
              commercialImpact: b(n.commercialImpact),
              industryStandard: b(n.industryStandard),
              caseLawMapping: T(n.caseLawMapping),
              indianLawMapping:
                n.indianLawMapping && typeof n.indianLawMapping == 'object'
                  ? {
                      section: b(n.indianLawMapping.section),
                      actName: b(n.indianLawMapping.actName),
                      applicability: b(n.indianLawMapping.applicability),
                      interpretation: b(n.indianLawMapping.interpretation),
                      practicalEffect: b(n.indianLawMapping.practicalEffect),
                    }
                  : {},
            }))),
            Array.isArray(h.missingClauses) &&
              (h.missingClauses = h.missingClauses.map(n => ({
                ...n,
                name: b(n.name),
                category: b(n.category),
                importance: b(n.importance),
                explanation: b(n.explanation),
                riskCreated: b(n.riskCreated),
                suggestedWording: b(n.suggestedWording),
                applicableActs: b(n.applicableActs),
                relatedJudgments: b(n.relatedJudgments),
              }))),
            Array.isArray(h.compliance) &&
              (h.compliance = h.compliance.map(n => ({
                ...n,
                law: b(n.law),
                status: b(n.status),
                reason: b(n.reason),
                suggestedFix: b(n.suggestedFix),
              }))),
            fe(h),
            C.success('AI Contract intelligence report compiled!', { id: m }),
            g === 'summary' || g === 'all'
              ? mt({
                  summary: !1,
                  findings: !1,
                  heatmap: !1,
                  clauses: !0,
                  compliance: !0,
                  negotiation: !0,
                  redraft: !0,
                  caseLaws: !0,
                  activityLog: !0,
                  chat: !0,
                })
              : Ts(g));
          const Ti = new Date().toISOString(),
            Di = ((j = Z()) == null ? void 0 : j.email) || 'System User',
            Ei = ((N = Z()) == null ? void 0 : N.name) || 'Advocate',
            Oi = {
              timestamp: Ti,
              action: 'AI Clause Review Generated',
              details: `Generated intelligence audit. Compliance Rating: ${h.stats.complianceScore}%, Risk rating: ${h.stats.reviewStatus}. Identified ${((z = h.clauses) == null ? void 0 : z.length) || 0} active clauses and ${((R = h.missingClauses) == null ? void 0 : R.length) || 0} gaps.`,
              editedBy: `${Ei} (${Di})`,
            },
            $a = [...o, Oi];
          (oe($a), await je({ auditResult: h, auditLogs: $a }));
        } catch (f) {
          console.error('[ContractAudit] Generation failed:', f);
          const D =
            f.name === 'AbortError' || f.code === 'ERR_CANCELED'
              ? 'Request timed out (90s). The contract may be too large — try a shorter excerpt.'
              : f.message || 'Network delay or parsing issue. Check your connection.';
          (St(D),
            C.error(
              e.jsxs('span', {
                children: [
                  e.jsx('strong', { children: 'Report generation failed.' }),
                  e.jsx('br', {}),
                  'Reason: ',
                  D,
                  e.jsx('br', {}),
                  e.jsx('em', { children: 'Use the Retry button below to try again.' }),
                ],
              }),
              { id: m, duration: 8e3 }
            ));
        } finally {
          (clearTimeout(x), w.forEach(f => clearTimeout(f)), xs(!1), He(''));
        }
      },
      Ai = async () => {
        if (X) {
          ws(!0);
          try {
            const t = `You are a senior enterprise corporate lawyer drafting contracts under Indian and international laws.
Rewrite the provided clause to make it more ${lt}. 
Ensure the wording is highly professional, precise, court-ready, and mitigates undue liability.
Output ONLY the rewritten clause text inside a code block. Do NOT add conversational headers, greetings, or details.`,
              s = await Ce(
                [],
                `Original Clause Name: ${X.name}
Original Text: ${X.text}

Rewrite Style: ${lt}`,
                t,
                [],
                K || 'English',
                null,
                'legal'
              ),
              l = (s.reply || s || '')
                .replace(/```[a-z]*\n?/g, '')
                .replace(/```/g, '')
                .trim();
            ai(l);
          } catch {
            C.error('Failed to rewrite clause.');
          } finally {
            ws(!1);
          }
        }
      },
      Ri = async () => {
        if (!X || !we) return;
        if (V.indexOf(X.text) === -1) {
          C.error(
            'Original clause text was modified and could not be matches. Appending revised clause to end.'
          );
          const s = `${V}

/* Revised ${X.name} Clause */
${we}`;
          (E(s), await Us(s, `Replaced ${X.name} clause (appended)`));
        } else {
          const s = V.replace(X.text, we);
          (E(s), await Us(s, `Replaced ${X.name} clause with ${lt} version`));
        }
        (C.success('Clause replaced and version logged successfully!'),
          rt(null),
          ee && xe(s => s.map(a => (a.id === ee ? { ...a, ocrText: V.replace(X.text, we) } : a))),
          await $e(M, V.replace(X.text, we), I, Y, _));
      },
      Li = async () => {
        var s, a;
        if (!c) return;
        const t = `AISA Legal Audit for ${M}. Compliance: ${(s = c.stats) == null ? void 0 : s.complianceScore}%. Status: ${(a = c.stats) == null ? void 0 : a.reviewStatus}.`;
        if (navigator.share)
          try {
            (await navigator.share({ title: `Audit Report: ${M}`, text: t }),
              yt('Shared Audit Report', 'Shared audit metadata report via native channels.'));
          } catch (l) {
            console.log(l);
          }
        else (navigator.clipboard.writeText(t), C.success('Summary copied to clipboard!'));
      },
      zi = () => {
        var t, s, a, l;
        if (gs) (window.speechSynthesis.cancel(), at(!1));
        else if (c) {
          const o = `Contract Audit Summary for ${M}. Classification: ${(t = c.summary) == null ? void 0 : t.contractType}. Overall compliance is ${(s = c.stats) == null ? void 0 : s.complianceScore} percent. Risk classification is ${(a = c.stats) == null ? void 0 : a.reviewStatus}. Opinion: ${(l = c.finalOpinion) == null ? void 0 : l.reasoning}`,
            r = new SpeechSynthesisUtterance(o);
          ((r.onend = () => at(!1)),
            (r.onerror = () => at(!1)),
            window.speechSynthesis.speak(r),
            at(!0));
        }
      },
      $i = () => {
        var o, r, g, p, v, m, y, i, u, x;
        if (!c) return;
        const t = window.open('', '_blank');
        if (!t) {
          C.error('Popup blocked! Enable popups to export printable PDF.');
          return;
        }
        const s = De.find(w => w._id === W) || S,
          a = s
            ? `
        <div style="margin-top: 15px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; background-color: #f8fafc; font-size: 9.5pt; line-height: 1.5; text-align: left;">
          <div style="font-weight: bold; color: #4f46e5; font-size: 8.5pt; text-transform: uppercase; margin-bottom: 5px;">Linked Case Context</div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
            <div><strong>Case Name:</strong> ${s.name || '--'}</div>
            <div><strong>Case No:</strong> ${s.caseNumber || s._id || '--'}</div>
            <div><strong>Client Name:</strong> ${s.clientName || '--'}</div>
            <div><strong>Matter:</strong> ${s.caseType || '--'}</div>
          </div>
        </div>
    `
            : '',
          l = `
      <html>
      <head>
        <meta charset="UTF-8"/>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,400;0,700;1,400&family=Noto+Sans+Devanagari:wght@400;700&display=swap" rel="stylesheet"/>
        <title>AISA Contract Intelligence Report - ${M}</title>
        <style>
          body { font-family: 'Noto Sans Devanagari', 'Noto Sans', Arial, sans-serif; padding: 45px; line-height: 1.8; color: #0f172a; }
          .header { text-align: center; border-bottom: 2px solid #4f46e5; padding-bottom: 15px; margin-bottom: 30px; }
          .title { text-transform: uppercase; font-size: 18pt; font-weight: bold; color: #4f46e5; margin: 0; }
          .meta-section { margin-bottom: 25px; background: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0; }
          .meta-grid { display: grid; grid-template-cols: 1fr 1fr; gap: 15px; font-size: 11pt; }
          .section-title { font-size: 14pt; font-weight: bold; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px; color: #1e1b4b; margin-top: 30px; margin-bottom: 10px; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 10.5pt; }
          th, td { border: 1px solid #cbd5e1; padding: 10px; text-align: left; }
          th { background-color: #f1f5f9; font-weight: bold; }
          .risk-badge { display: inline-block; padding: 2px 8px; border-radius: 4px; font-weight: bold; font-size: 9pt; }
          .risk-High, .risk-Critical { background: #fee2e2; color: #991b1b; }
          .risk-Medium { background: #fef3c7; color: #92400e; }
          .risk-Low { background: #dcfce7; color: #166534; }
          .footer { margin-top: 60px; border-top: 1px solid #e2e8f0; font-size: 9pt; text-align: center; padding-top: 15px; color: #64748b; }
        </style>
      </head>
      <body>
        <div class="header">
          <div style="font-size: 9pt; font-weight: bold; letter-spacing: 2px; color: #4f46e5; margin-bottom: 5px;">AISA ENTERPRISE CONTRACT INTELLIGENCE</div>
          <h1 class="title">AI Compliance & Risk Audit Report</h1>
          <div style="margin-top: 5px; font-size: 11pt;">Document: <strong>${M}</strong></div>
          ${a}
        </div>

        <div class="meta-section">
          <div class="meta-grid">
            <div>
              <p><strong>Compliance Rating:</strong> ${(o = c.stats) == null ? void 0 : o.complianceScore}%</p>
              <p><strong>Overall Risk Status:</strong> ${(r = c.stats) == null ? void 0 : r.reviewStatus}</p>
              <p><strong>AI Confidence Rate:</strong> ${(g = c.stats) == null ? void 0 : g.confidenceRate}%</p>
            </div>
            <div>
              <p><strong>Contract Type:</strong> ${(p = c.summary) == null ? void 0 : p.contractType}</p>
              <p><strong>Jurisdiction:</strong> ${(v = c.summary) == null ? void 0 : v.jurisdiction}</p>
              <p><strong>Governing Law:</strong> ${(m = c.summary) == null ? void 0 : m.governingLaw}</p>
            </div>
          </div>
        </div>

        <div class="section-title">1. Executive Final Opinion</div>
        <p style="font-size: 11pt; line-height: 1.6;">${qt || ((y = c.finalOpinion) == null ? void 0 : y.reasoning)}</p>

        <div class="section-title">2. Clause-by-Clause Risk Breakdown</div>
        <table>
          <thead>
            <tr>
              <th style="width: 25%;">Clause Name</th>
              <th style="width: 15%;">Risk Level</th>
              <th>Auditor Exposure & Suggestions</th>
            </tr>
          </thead>
          <tbody>
            ${
              ((i = c.clauses) == null
                ? void 0
                : i
                    .map(
                      w => `
              <tr>
                <td><strong>${w.name}</strong></td>
                <td><span class="risk-badge risk-${w.risk}">${w.risk}</span></td>
                <td>
                  <p style="margin: 0 0 5px 0;">${w.explanation}</p>
                  ${w.suggestion ? `<p style="margin: 5px 0 0 0; font-style: italic; color: #4f46e5;">Proposed: ${w.suggestion}</p>` : ''}
                </td>
              </tr>
            `
                    )
                    .join('')) || '<tr><td colspan="3">No clauses analyzed.</td></tr>'
            }
          </tbody>
        </table>

        <div class="section-title">3. Identified Gaps & Missing Clauses</div>
        <ul>
          ${
            ((u = c.missingClauses) == null
              ? void 0
              : u
                  .map(
                    w => `
            <li style="margin-bottom: 10px; font-size: 11pt;">
              <strong>${w.name}</strong> (${w.category}) - ${w.explanation}
              <br/><span style="color: #b91c1c; font-size: 10pt;">Risk Created: ${w.riskCreated}</span>
            </li>
          `
                  )
                  .join('')) || '<li>No missing clauses identified.</li>'
          }
        </ul>

        <div class="section-title">4. Compliance Framework Evaluation</div>
        <ul>
          ${
            ((x = c.compliance) == null
              ? void 0
              : x
                  .map(
                    w => `
            <li style="margin-bottom: 8px; font-size: 11pt;">
              <strong>${w.law}:</strong> Status [${w.status}] - ${w.explanation}
            </li>
          `
                  )
                  .join('')) || '<li>No compliance modules mapped.</li>'
          }
        </ul>

        <div class="footer">
          Generated automatically by AISA Court-Ready Platform on ${new Date().toLocaleString()}
          <br/>Audit logs synced. Secured and authenticated document copy.
        </div>
      </body>
      </html>
    `;
        (t.document.write(l),
          t.document.close(),
          t.focus(),
          setTimeout(() => {
            (t.print(),
              yt('Exported PDF Report', 'Generated and exported printable contract review PDF.'));
          }, 500));
      },
      Ii = () => {
        var r, g, p, v, m, y, i, u, x, w, j, N, z, R;
        if (!c) return;
        let t = '',
          s = `${M.replace(/\s+/g, '_')}_AISA_Audit_Report.doc`;
        F === 'heatmap'
          ? ((s = `${M.replace(/\s+/g, '_')}_AISA_Risk_Scan_Report.doc`),
            (t = `
AISA CONTRACT INTELLIGENCE PLATFORM REPORT — RISK SCAN EXPOSURES
================================================================

Title: ${M}
Audited Date: ${new Date().toLocaleDateString()}
Risk Score: ${P.riskScore}%
AI Confidence Rate: ${P.confidenceRate}%

RISK SUMMARY FINDINGS:
----------------------
${Zt.map(
  f => `- ${f.title} (${f.count} items):
${f.items.map($ => `  * ${$.name}: ${$.desc}`).join(`
`)}`
).join(`
`)}

DETAILED RISK EXPOSURES:
------------------------
${
  (r = c.clauses) == null
    ? void 0
    : r.map(
        f => `
Clause Name: ${f.name}
Risk Rating: ${f.risk}
Auditor Risk Explanation: ${f.explanation}
Mitigation Suggestion: ${f.suggestion || 'No edits suggested.'}
`
      ).join(`
`)
}
`))
          : F === 'compliance'
            ? ((s = `${M.replace(/\s+/g, '_')}_AISA_Compliance_Report.doc`),
              (t = `
AISA CONTRACT INTELLIGENCE PLATFORM REPORT — REGULATORY COMPLIANCE
==================================================================

Title: ${M}
Audited Date: ${new Date().toLocaleDateString()}
Compliance Rating: ${P.complianceScore}%

COMPLIANCE CHECKLIST STATUS:
----------------------------
${
  (g = c.compliance) == null
    ? void 0
    : g.map(
        f => `
Law / Act: ${f.law}
Status: ${f.status}
Analysis: ${f.reason || f.explanation}
Suggested Correction: ${f.suggestedFix || 'N/A'}
`
      ).join(`
`)
}
`))
            : F === 'clauses'
              ? ((s = `${M.replace(/\s+/g, '_')}_AISA_Clause_Intelligence_Report.doc`),
                (t = `
AISA CONTRACT INTELLIGENCE PLATFORM REPORT — CLAUSE INTELLIGENCE
================================================================

Title: ${M}
Audited Date: ${new Date().toLocaleDateString()}
Extracted Clauses Count: ${((p = c.clauses) == null ? void 0 : p.length) || 0}
Missing Clauses Count: ${((v = c.missingClauses) == null ? void 0 : v.length) || 0}

EXTRACTED CLAUSES SPECIFICATIONS:
---------------------------------
${
  (m = c.clauses) == null
    ? void 0
    : m.map(
        f => `
Clause: ${f.name}
Original Text: "${f.text}"
Auditor Interpretation: ${f.explanation}
Industry Standard Match: ${f.industryStandard || 'Standard commercial drafting deviation detected.'}
`
      ).join(`
`)
}

MISSING CLAUSES IDENTIFIED:
---------------------------
${
  (y = c.missingClauses) == null
    ? void 0
    : y.map(
        f => `
Clause: ${f.name || f.clause}
Vulnerability: ${f.explanation}
Recommended Wording: ${f.suggestedWording || 'N/A'}
`
      ).join(`
`)
}
`))
              : ((s = `${M.replace(/\s+/g, '_')}_AISA_Executive_Review_Report.doc`),
                (t = `
AISA CONTRACT INTELLIGENCE PLATFORM REPORT — EXECUTIVE REVIEW
============================================================

Title: ${M}
Audited Date: ${new Date().toLocaleDateString()}
Compliance Score: ${(i = c.stats) == null ? void 0 : i.complianceScore}%
Risk Rating: ${(u = c.stats) == null ? void 0 : u.reviewStatus}
AI Confidence Rate: ${(x = c.stats) == null ? void 0 : x.confidenceRate}%

FINAL AI LEGAL OPINION & VERDICT:
---------------------------------
${qt || ((w = c.finalOpinion) == null ? void 0 : w.reasoning)}

SUMMARY INFO:
-------------
- Contract Classification: ${(j = c.summary) == null ? void 0 : j.contractType}
- Parties Involved: ${(N = c.summary) == null ? void 0 : N.parties}
- Jurisdiction: ${(z = c.summary) == null ? void 0 : z.jurisdiction}
- Governing Legislation: ${(R = c.summary) == null ? void 0 : R.governingLaw}
`));
        const a = new Blob([t], { type: 'application/msword' }),
          l = URL.createObjectURL(a),
          o = document.createElement('a');
        ((o.href = l),
          (o.download = s),
          document.body.appendChild(o),
          o.click(),
          document.body.removeChild(o),
          URL.revokeObjectURL(l),
          yt('Downloaded DOCX Report', 'Downloaded structured Word review report.'),
          C.success('Word document review report downloaded!'));
      },
      P = d.useMemo(
        () =>
          c && c.stats
            ? {
                ...c.stats,
                negotiationScore: c.stats.negotiationScore ?? '--',
                timeSaved: c.stats.timeSaved ?? '--',
              }
            : {
                overallScore: '--',
                riskScore: '--',
                complianceScore: '--',
                negotiationScore: '--',
                missingClausesCount: '--',
                confidenceRate: '--',
                highRiskClausesCount: 0,
                mediumRiskClausesCount: 0,
                lowRiskClausesCount: 0,
                totalClausesCount: 0,
                timeSaved: '--',
                reviewStatus: '--',
              },
        [c]
      ),
      Zt = d.useMemo(() => {
        if (!c)
          return [
            {
              title: 'Critical Risks',
              count: 0,
              items: [],
              color: 'bg-red-500/5 border-red-500/10 text-red-500',
            },
            {
              title: 'High Risks',
              count: 0,
              items: [],
              color: 'bg-red-500/5 border-red-500/10 text-red-500',
            },
            {
              title: 'Missing Clauses',
              count: 0,
              items: [],
              color: 'bg-violet-500/5 border-violet-500/10 text-violet-500',
            },
            {
              title: 'Unusual Clauses',
              count: 0,
              items: [],
              color: 'bg-amber-500/5 border-amber-500/10 text-amber-500',
            },
            {
              title: 'One-Sided Clauses',
              count: 0,
              items: [],
              color: 'bg-indigo-500/5 border-indigo-500/10 text-indigo-500',
            },
            {
              title: 'Compliance Issues',
              count: 0,
              items: [],
              color: 'bg-emerald-500/5 border-emerald-500/10 text-emerald-500',
            },
          ];
        const t = c.clauses || [],
          s = c.missingClauses || [],
          a = c.compliance || [],
          l = t
            .filter(m => m.risk === 'Critical')
            .map(m => ({ name: m.name, desc: m.explanation, action: m.suggestion })),
          o = t
            .filter(m => m.risk === 'High')
            .map(m => ({ name: m.name, desc: m.explanation, action: m.suggestion })),
          r = s.map(m => ({
            name: m.clause || m.name,
            desc: m.explanation,
            action: m.suggestedWording,
          })),
          g = t
            .filter(m => {
              var y;
              return (
                m.risk === 'Medium' &&
                ((y = m.explanation) == null ? void 0 : y.toLowerCase().includes('unusual'))
              );
            })
            .map(m => ({ name: m.name, desc: m.explanation, action: m.suggestion })),
          p = t
            .filter(m => {
              var y, i;
              return (
                ((y = m.explanation) == null ? void 0 : y.toLowerCase().includes('one-sided')) ||
                ((i = m.explanation) == null ? void 0 : i.toLowerCase().includes('favor'))
              );
            })
            .map(m => ({ name: m.name, desc: m.explanation, action: m.suggestion })),
          v = a
            .filter(m => m.status !== 'Compliant' && m.status !== 'Passed')
            .map(m => ({ name: m.law, desc: m.reason || m.explanation, action: m.suggestedFix }));
        return [
          {
            title: 'Critical Risks',
            count: l.length,
            items: l,
            color: 'bg-red-500/5 border-red-500/10 text-red-500',
          },
          {
            title: 'High Risks',
            count: o.length,
            items: o,
            color: 'bg-red-500/5 border-red-500/10 text-red-500',
          },
          {
            title: 'Missing Clauses',
            count: r.length,
            items: r,
            color: 'bg-violet-500/5 border-violet-500/10 text-violet-500',
          },
          {
            title: 'Unusual Clauses',
            count: g.length,
            items: g,
            color: 'bg-amber-500/5 border-amber-500/10 text-amber-500',
          },
          {
            title: 'One-Sided Clauses',
            count: p.length,
            items: p,
            color: 'bg-indigo-500/5 border-indigo-500/10 text-indigo-500',
          },
          {
            title: 'Compliance Issues',
            count: v.length,
            items: v,
            color: 'bg-emerald-500/5 border-emerald-500/10 text-emerald-500',
          },
        ];
      }, [c]);
    d.useMemo(
      () =>
        dn.filter(t => {
          const s =
              t.name.toLowerCase().includes(Mt.toLowerCase()) ||
              t.desc.toLowerCase().includes(Mt.toLowerCase()),
            a = ct === 'All' ? !0 : ct === 'Favorites' ? ut.includes(t.id) : t.category === ct;
          return s && a;
        }),
      [Mt, ct, ut]
    );
    const Ys = t => {
        if (!t || !t.ocrText) return;
        const s = new Blob([t.ocrText], { type: 'text/plain;charset=utf-8' }),
          a = URL.createObjectURL(s),
          l = document.createElement('a');
        ((l.href = a),
          (l.download =
            t.name.endsWith('.pdf') || t.name.endsWith('.docx') || t.name.endsWith('.txt')
              ? t.name
              : `${t.name}.txt`),
          document.body.appendChild(l),
          l.click(),
          document.body.removeChild(l),
          URL.revokeObjectURL(a),
          C.success(`Downloaded: ${t.name}`));
      },
      wt = async t => {
        var v, m;
        const s = I.find(y => y.id === t);
        if (s && !window.confirm(`Are you sure you want to delete contract "${s.name}"?`)) return;
        const a = I.filter(y => y.id !== t);
        (xe(a),
          ee === t &&
            (a.length > 0
              ? (U(a[0].id), O(a[0].name), E(a[0].ocrText))
              : (U(''), O(''), E(''), fe(null))));
        const l = new Date().toISOString(),
          o = ((v = Z()) == null ? void 0 : v.email) || 'System User',
          r = ((m = Z()) == null ? void 0 : m.name) || 'Advocate',
          p = [
            {
              timestamp: l,
              action: 'Document Deleted',
              details: `Removed contract with file ID ${t} from matter catalog.`,
              editedBy: `${r} (${o})`,
            },
            ..._,
          ];
        (oe(p),
          await je({ files: a, auditLogs: p }),
          C.success('Document removed from workspace catalog.'));
      },
      qs = async (t, s) => {
        var v, m;
        if (!s || !s.trim()) {
          C.error('Name cannot be empty');
          return;
        }
        const a = I.map(y => (y.id === t ? { ...y, name: s.trim() } : y));
        (xe(a), ee === t && O(s.trim()));
        const l = new Date().toISOString(),
          o = ((v = Z()) == null ? void 0 : v.email) || 'System User',
          r = ((m = Z()) == null ? void 0 : m.name) || 'Advocate',
          p = [
            {
              timestamp: l,
              action: 'Document Renamed',
              details: `Renamed contract file ID ${t} to: ${s.trim()}`,
              editedBy: `${r} (${o})`,
            },
            ..._,
          ];
        (oe(p), await je({ files: a, auditLogs: p }), C.success('Document renamed successfully.'));
      };
    return (
      (Gt.current = async t => {
        if ((Wa(t), t && t.stagedFiles && t.stagedFiles.length > 0)) {
          const s = t.stagedFiles.map(o => o.content || '').filter(Boolean).join(`

---

`),
            a = t.stagedFiles[0];
          if (s.trim().length > 20) {
            V !== s && E(s);
            const o = (a == null ? void 0 : a.name) || 'Uploaded Contract';
            M !== o && O(o);
            const r = t.stagedFiles.map((p, v) => ({
              id: p.id || `staged_${Date.now()}_${v}`,
              name: p.name || `Document_${v + 1}`,
              size: p.size || 0,
              type: p.type || 'application/octet-stream',
              uploadDate: new Date().toLocaleDateString(),
              base64: p.base64 || '',
              ocrText: p.content || s,
            }));
            let g = !1;
            if (I.length !== r.length) g = !0;
            else
              for (let p = 0; p < I.length; p++)
                if (I[p].id !== r[p].id) {
                  g = !0;
                  break;
                }
            if ((g && xe(r), r[0] && ee !== r[0].id && U(r[0].id), !B && !G))
              try {
                ($t('summary'),
                  await $e((a == null ? void 0 : a.name) || 'Uploaded Contract', s, r, Y, _));
              } catch (p) {
                console.error('[ContractReview] Auto-analysis from context failed:', p);
              }
          } else if (a) {
            const o = `[Contract staged: "${a.name}". OCR processing...]`;
            V !== o && (E(o), O(a.name));
          }
        } else V !== '' && (E(''), O(''));
      }),
      e.jsxs(e.Fragment, {
        children: [
          e.jsxs('div', {
            className: `flex-1 flex flex-col w-full h-full min-h-0 ${k ? 'bg-[#070b16] text-slate-100' : 'bg-slate-50 text-slate-800'} overflow-hidden select-none relative`,
            children: [
              e.jsxs('div', {
                className: `flex flex-col px-4 sm:px-6 pt-4 sm:pt-5 pb-3 sm:pb-4 border-b shrink-0 gap-1.5 ${k ? 'border-slate-800 bg-[#0B1020]/80' : 'border-slate-200 bg-white'} backdrop-blur-xl`,
                children: [
                  e.jsxs('div', {
                    className: 'flex items-center justify-between w-full gap-2 flex-wrap',
                    children: [
                      e.jsxs('div', {
                        className: 'flex items-center gap-2 sm:gap-4 min-w-0',
                        children: [
                          e.jsx('button', {
                            onClick: () => Ut(!0),
                            className: `md:hidden p-2 rounded-xl border transition-colors shrink-0 ${k ? 'border-slate-800 bg-[#1A2540] text-slate-300 hover:bg-[#202E50]' : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'}`,
                            title: 'Open AI Control Panel',
                            children: e.jsx(Da, { size: 15 }),
                          }),
                          e.jsxs('button', {
                            onClick: Ba,
                            className: `min-h-[36px] px-3 flex items-center justify-center gap-1.5 border rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors shrink-0 ${k ? 'bg-[#1A2540] border-slate-800 text-slate-355 hover:bg-[#202E50]' : 'bg-slate-50 border-slate-205 text-slate-700 hover:bg-slate-100'}`,
                            children: [
                              e.jsx(Ea, { size: 12 }),
                              e.jsx('span', { className: 'hidden sm:inline', children: 'Back' }),
                            ],
                          }),
                          e.jsx('h1', {
                            className: `text-[20px] sm:text-[26px] md:text-[32px] font-black leading-none tracking-tight truncate ${k ? 'text-white' : 'text-slate-900'}`,
                            children: 'Contract Analyzer',
                          }),
                          Ja &&
                            e.jsx('span', {
                              className:
                                'text-[9px] font-bold text-emerald-500 uppercase tracking-wider animate-pulse shrink-0 hidden sm:inline',
                              children: '✓ Synced',
                            }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'shrink-0 flex items-center gap-2',
                        children: [
                          e.jsx(Vi, {
                            lang: K === 'Hindi' ? 'hi' : 'en',
                            onChange: t => Ct(t === 'hi' ? 'Hindi' : 'English'),
                          }),
                          e.jsxs('button', {
                            onClick: () => tt(!0),
                            title: 'View AI audit history',
                            className: `flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 min-h-[36px] border rounded-xl text-xs font-black uppercase tracking-wider transition-colors ${k ? 'bg-[#1A2540] border-slate-800 text-indigo-400 hover:bg-[#202E50]' : 'bg-indigo-50 border-indigo-200/30 text-indigo-600 hover:bg-indigo-100'}`,
                            children: [
                              e.jsx(as, { size: 14, className: 'shrink-0' }),
                              e.jsxs('span', {
                                children: [
                                  e.jsx('span', {
                                    className: 'hidden md:inline',
                                    children: 'Audit Timeline ',
                                  }),
                                  e.jsxs('span', { children: ['(', _.length, ')'] }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsx('p', {
                    className: `text-[12px] sm:text-[13px] md:text-[14px] font-medium leading-relaxed sm:pl-0 md:pl-[92px] ${k ? 'text-slate-400' : 'text-slate-500'}`,
                    children:
                      'AI-powered contract review, clause intelligence, compliance verification & legal risk assessment.',
                  }),
                ],
              }),
              Is &&
                e.jsx('div', {
                  className: 'fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm md:hidden',
                  onClick: () => Ut(!1),
                }),
              e.jsxs('div', {
                className: 'flex-1 flex w-full min-h-0 overflow-hidden',
                children: [
                  e.jsxs('div', {
                    className: `
          flex flex-col shrink-0 overflow-y-auto custom-scrollbar select-none
          transition-all duration-300 border-r
          ${k ? 'border-slate-800 bg-[#0c1224]' : 'border-slate-200 bg-white'}
          fixed inset-y-0 left-0 z-[110]
          md:relative md:translate-x-0 md:z-auto
          ${Is ? 'translate-x-0 w-[290px] p-4 space-y-4' : '-translate-x-full md:translate-x-0'}
          ${ze ? 'md:w-[72px] md:px-2 md:py-4 md:space-y-6 md:items-center' : 'md:w-[280px] lg:w-[330px] md:p-5 md:space-y-4'}
        `,
                    children: [
                      e.jsxs('div', {
                        className: `flex items-center ${ze ? 'justify-center w-full' : 'justify-between pb-2 border-b border-slate-100 dark:border-zinc-800'}`,
                        children: [
                          !ze &&
                            e.jsx('span', {
                              className:
                                'text-[11px] font-black tracking-widest text-slate-450 dark:text-slate-405 uppercase',
                              children: 'AI Control Panel',
                            }),
                          e.jsxs('div', {
                            className: 'flex items-center gap-1.5',
                            children: [
                              e.jsx('button', {
                                onClick: () => Ut(!1),
                                className:
                                  'md:hidden p-1.5 rounded-xl border border-slate-200/60 dark:border-zinc-800 bg-slate-500/5 text-slate-500 hover:text-red-500 transition-all',
                                title: 'Close',
                                children: e.jsx(Se, { size: 14 }),
                              }),
                              e.jsx('button', {
                                onClick: () => ke(!ze),
                                className:
                                  'hidden md:flex p-1.5 rounded-xl border border-slate-200/60 dark:border-zinc-800 bg-slate-500/5 text-slate-500 hover:text-indigo-500 hover:border-indigo-500/30 transition-all',
                                title: ze ? 'Expand Sidebar' : 'Collapse Sidebar',
                                children: ze ? e.jsx(Hi, { size: 16 }) : e.jsx(Ea, { size: 16 }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      ze
                        ? e.jsxs('div', {
                            className: 'flex flex-col gap-5 items-center w-full',
                            children: [
                              e.jsxs('button', {
                                onClick: () => ke(!1),
                                className:
                                  'group relative p-2.5 rounded-xl bg-slate-500/5 hover:bg-indigo-500/10 text-slate-400 hover:text-indigo-500 border border-transparent hover:border-indigo-500/20 transition-all',
                                children: [
                                  e.jsx(Ze, { size: 20 }),
                                  e.jsx('span', {
                                    className:
                                      'absolute left-14 top-1/2 -translate-y-1/2 ml-2 px-2.5 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none',
                                    children: 'Workspace',
                                  }),
                                ],
                              }),
                              e.jsxs('button', {
                                onClick: () => ke(!1),
                                className:
                                  'group relative p-2.5 rounded-xl bg-slate-500/5 hover:bg-indigo-500/10 text-slate-400 hover:text-indigo-500 border border-transparent hover:border-indigo-500/20 transition-all',
                                children: [
                                  e.jsx(vt, { size: 20 }),
                                  e.jsx('span', {
                                    className:
                                      'absolute left-14 top-1/2 -translate-y-1/2 ml-2 px-2.5 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none',
                                    children: 'Upload Contract',
                                  }),
                                ],
                              }),
                              e.jsxs('button', {
                                onClick: () => ke(!1),
                                className:
                                  'group relative p-2.5 rounded-xl bg-slate-500/5 hover:bg-indigo-500/10 text-slate-400 hover:text-indigo-500 border border-transparent hover:border-indigo-500/20 transition-all',
                                children: [
                                  e.jsx(Oa, { size: 20 }),
                                  e.jsx('span', {
                                    className:
                                      'absolute left-14 top-1/2 -translate-y-1/2 ml-2 px-2.5 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none',
                                    children: 'Quick Actions',
                                  }),
                                ],
                              }),
                              e.jsxs('button', {
                                onClick: () => ke(!1),
                                className:
                                  'group relative p-2.5 rounded-xl bg-slate-500/5 hover:bg-indigo-500/10 text-slate-400 hover:text-indigo-500 border border-transparent hover:border-indigo-500/20 transition-all',
                                children: [
                                  e.jsx(Wi, { size: 20 }),
                                  e.jsx('span', {
                                    className:
                                      'absolute left-14 top-1/2 -translate-y-1/2 ml-2 px-2.5 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none',
                                    children: 'AI Insights',
                                  }),
                                ],
                              }),
                              e.jsxs('button', {
                                onClick: () => {
                                  (ke(!1), Ds(t => ({ ...t, templates: !0 })));
                                },
                                className:
                                  'group relative p-2.5 rounded-xl bg-slate-500/5 hover:bg-indigo-500/10 text-slate-400 hover:text-indigo-500 border border-transparent hover:border-indigo-500/20 transition-all',
                                children: [
                                  e.jsx(Ji, { size: 20 }),
                                  e.jsx('span', {
                                    className:
                                      'absolute left-14 top-1/2 -translate-y-1/2 ml-2 px-2.5 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none',
                                    children: 'Templates',
                                  }),
                                ],
                              }),
                              e.jsxs('button', {
                                onClick: () => {
                                  (ke(!1), Ds(t => ({ ...t, ocr: !0 })));
                                },
                                className:
                                  'group relative p-2.5 rounded-xl bg-slate-500/5 hover:bg-indigo-500/10 text-slate-400 hover:text-indigo-500 border border-transparent hover:border-indigo-500/20 transition-all',
                                children: [
                                  e.jsx(Gi, { size: 20 }),
                                  e.jsx('span', {
                                    className:
                                      'absolute left-14 top-1/2 -translate-y-1/2 ml-2 px-2.5 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none',
                                    children: 'OCR Workspace',
                                  }),
                                ],
                              }),
                              e.jsxs('button', {
                                onClick: () => ke(!1),
                                className:
                                  'group relative p-2.5 rounded-xl bg-slate-500/5 hover:bg-indigo-500/10 text-slate-400 hover:text-indigo-500 border border-transparent hover:border-indigo-500/20 transition-all',
                                children: [
                                  e.jsx(as, { size: 20 }),
                                  e.jsx('span', {
                                    className:
                                      'absolute left-14 top-1/2 -translate-y-1/2 ml-2 px-2.5 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none',
                                    children: 'Activity Feed',
                                  }),
                                ],
                              }),
                            ],
                          })
                        : e.jsxs('div', {
                            className:
                              'flex-1 flex flex-col space-y-5 min-h-0 overflow-y-auto pr-1 custom-scrollbar',
                            children: [
                              e.jsxs('div', {
                                className: 'space-y-1.5 shrink-0 relative',
                                children: [
                                  e.jsx('span', {
                                    className:
                                      'text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-550',
                                    children: 'Workspace',
                                  }),
                                  e.jsxs('div', {
                                    onClick: () => Ge(!_t),
                                    className: `w-full border rounded-xl px-2.5 py-1.5 text-[10px] font-black cursor-pointer transition-all flex items-center justify-between ${k ? 'bg-[#131c31]/30 border-slate-800 text-white hover:border-indigo-500' : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-500'}`,
                                    children: [
                                      e.jsxs('div', {
                                        className: 'flex items-center gap-1.5 min-w-0',
                                        children: [
                                          e.jsx(Ze, {
                                            size: 11,
                                            className: 'text-indigo-500 shrink-0',
                                          }),
                                          e.jsx('span', {
                                            className: 'truncate',
                                            children: W
                                              ? ((Ks = De.find(t => t._id === W)) == null
                                                  ? void 0
                                                  : Ks.name) ||
                                                (S == null ? void 0 : S.name) ||
                                                'Linked Case Workspace'
                                              : 'Manual Entry (Auto-Create case)',
                                          }),
                                        ],
                                      }),
                                      e.jsx(Te, {
                                        size: 11,
                                        className: `text-slate-400 transition-transform ${_t ? 'rotate-180' : ''}`,
                                      }),
                                    ],
                                  }),
                                  _t &&
                                    e.jsxs('div', {
                                      className: `absolute left-0 right-0 mt-1 z-[1000] border rounded-2xl shadow-2xl p-2.5 space-y-2.5 font-semibold text-[9.5px] transition-all max-h-[300px] overflow-y-auto custom-scrollbar ${k ? 'bg-[#131c31] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'}`,
                                      children: [
                                        e.jsxs('button', {
                                          onClick: () => {
                                            (Ge(!1), pt(!0));
                                          },
                                          className:
                                            'w-full flex items-center justify-center gap-1.5 p-2 rounded-xl text-indigo-500 hover:bg-indigo-500/10 transition-all font-black text-left uppercase text-[9px] border border-dashed border-indigo-500/30',
                                          children: [
                                            e.jsx(Fa, { size: 12 }),
                                            e.jsx('span', { children: '＋ Create New Case' }),
                                          ],
                                        }),
                                        e.jsx('div', {
                                          className:
                                            'border-t border-slate-100 dark:border-zinc-800',
                                        }),
                                        e.jsxs('div', {
                                          className:
                                            'flex items-center bg-slate-500/5 border border-slate-200 dark:border-zinc-850 px-2 py-1 rounded-xl',
                                          children: [
                                            e.jsx(is, {
                                              size: 10,
                                              className: 'text-slate-400 mr-1.5 shrink-0',
                                            }),
                                            e.jsx('input', {
                                              type: 'text',
                                              placeholder: 'Search cases...',
                                              className:
                                                'w-full bg-transparent border-none text-[9px] font-bold outline-none text-slate-800 dark:text-white',
                                              value: Oe,
                                              onChange: t => ri(t.target.value),
                                              onClick: t => t.stopPropagation(),
                                            }),
                                          ],
                                        }),
                                        e.jsx('div', {
                                          className: 'flex flex-wrap gap-1',
                                          children: [
                                            'All',
                                            'Active',
                                            'Draft',
                                            'Closed',
                                            'Archived',
                                            'Favorites',
                                          ].map(t =>
                                            e.jsx(
                                              'button',
                                              {
                                                onClick: s => {
                                                  (s.stopPropagation(), li(t));
                                                },
                                                className: `px-1.5 py-0.5 rounded text-[7.5px] font-black uppercase ${dt === t ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-zinc-800 text-slate-500'}`,
                                                children: t,
                                              },
                                              t
                                            )
                                          ),
                                        }),
                                        e.jsxs('div', {
                                          className:
                                            'space-y-1 overflow-y-auto max-h-[140px] pr-0.5 custom-scrollbar',
                                          children: [
                                            e.jsxs('div', {
                                              onClick: () => {
                                                (Be(''),
                                                  Vs(),
                                                  Ge(!1),
                                                  C.success('Switched to manual entry workspace'));
                                              },
                                              className: `p-1.5 rounded-xl cursor-pointer hover:bg-indigo-500/5 hover:text-indigo-500 transition-all flex items-center gap-1.5 ${W ? '' : 'text-indigo-500 bg-indigo-500/5 font-black'}`,
                                              children: [
                                                e.jsx(Yi, { size: 11, className: 'shrink-0' }),
                                                e.jsx('span', {
                                                  children: 'Manual Entry Workspace',
                                                }),
                                              ],
                                            }),
                                            e.jsx('div', {
                                              className:
                                                'text-[7px] uppercase text-slate-400 dark:text-slate-500 tracking-wider py-1 font-black',
                                              children: 'Existing Cases',
                                            }),
                                            (() => {
                                              const s = De.filter(r => r.isLegalCase).filter(r => {
                                                  var v, m, y, i;
                                                  const g =
                                                    !Oe.trim() ||
                                                    ((v = r.name) == null
                                                      ? void 0
                                                      : v
                                                          .toLowerCase()
                                                          .includes(Oe.toLowerCase())) ||
                                                    ((m = r.clientName) == null
                                                      ? void 0
                                                      : m
                                                          .toLowerCase()
                                                          .includes(Oe.toLowerCase())) ||
                                                    ((y = r.caseType) == null
                                                      ? void 0
                                                      : y
                                                          .toLowerCase()
                                                          .includes(Oe.toLowerCase())) ||
                                                    ((i = r._id) == null
                                                      ? void 0
                                                      : i.toLowerCase().includes(Oe.toLowerCase()));
                                                  if (dt === 'All') return g;
                                                  if (dt === 'Favorites')
                                                    return g && Fe.includes(r._id);
                                                  const p = r.caseStatus || r.status || 'Active';
                                                  return g && p.toLowerCase() === dt.toLowerCase();
                                                }),
                                                a = s.filter(r => Fe.includes(r._id)),
                                                l = s.filter(r => !Fe.includes(r._id)),
                                                o = [...a, ...l];
                                              return o.length === 0
                                                ? e.jsx('div', {
                                                    className:
                                                      'text-center py-3 text-slate-400 text-[8.5px]',
                                                    children: 'No cases found',
                                                  })
                                                : o.map(r => {
                                                    const g = Fe.includes(r._id),
                                                      p = W === r._id,
                                                      v = r.caseStatus || r.status || 'Active';
                                                    return e.jsxs(
                                                      'div',
                                                      {
                                                        onClick: () => {
                                                          (Be(r._id),
                                                            he && he(r),
                                                            Xt(r),
                                                            Ge(!1),
                                                            C.success(`Workspace: ${r.name}`));
                                                        },
                                                        className: `p-1.5 rounded-xl cursor-pointer hover:bg-indigo-500/5 hover:text-indigo-500 transition-all flex flex-col gap-0.5 ${p ? 'text-indigo-500 bg-indigo-500/5 font-black' : ''}`,
                                                        children: [
                                                          e.jsxs('div', {
                                                            className:
                                                              'flex items-center justify-between min-w-0 gap-1.5',
                                                            children: [
                                                              e.jsxs('div', {
                                                                className:
                                                                  'flex items-center gap-1.5 min-w-0',
                                                                children: [
                                                                  e.jsx(Ze, {
                                                                    size: 10,
                                                                    className:
                                                                      'shrink-0 text-indigo-500',
                                                                  }),
                                                                  e.jsx('span', {
                                                                    className:
                                                                      'font-extrabold truncate max-w-[150px]',
                                                                    children: r.name,
                                                                  }),
                                                                ],
                                                              }),
                                                              e.jsx('button', {
                                                                onClick: m => {
                                                                  (m.stopPropagation(),
                                                                    xi(y =>
                                                                      y.includes(r._id)
                                                                        ? y.filter(i => i !== r._id)
                                                                        : [...y, r._id]
                                                                    ));
                                                                },
                                                                className: `p-0.5 rounded ${g ? 'text-amber-500' : 'text-slate-350 hover:text-amber-500'}`,
                                                                children: e.jsx(qi, {
                                                                  size: 9,
                                                                  fill: g ? 'currentColor' : 'none',
                                                                }),
                                                              }),
                                                            ],
                                                          }),
                                                          e.jsxs('div', {
                                                            className:
                                                              'flex items-center justify-between text-[7px] font-black uppercase text-slate-400 dark:text-slate-500',
                                                            children: [
                                                              e.jsx('span', {
                                                                children:
                                                                  r.caseType || 'General Matter',
                                                              }),
                                                              e.jsx('span', {
                                                                className: `px-1 rounded text-[6px] text-white ${v.toLowerCase() === 'active' ? 'bg-indigo-500' : 'bg-slate-400'}`,
                                                                children: v,
                                                              }),
                                                            ],
                                                          }),
                                                        ],
                                                      },
                                                      r._id
                                                    );
                                                  });
                                            })(),
                                          ],
                                        }),
                                      ],
                                    }),
                                  e.jsx('div', {
                                    className:
                                      'text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1',
                                    children: W
                                      ? A('caseActiveStagedWorkspace') ||
                                        'Case Active • Staged Workspace'
                                      : A('detachedDraftManualScope') ||
                                        'Detached Draft • Manual Scope',
                                  }),
                                ],
                              }),
                              e.jsx('div', {
                                className: 'space-y-1.5 shrink-0',
                                children: e.jsx(Bi, {
                                  caseId: W || 'global',
                                  workspaceName: 'ContractReview',
                                  onContextChange: bi,
                                  theme: k ? 'dark' : 'light',
                                }),
                              }),
                              e.jsxs('div', {
                                className: 'space-y-1.5 shrink-0',
                                children: [
                                  e.jsx('span', {
                                    className:
                                      'text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-550',
                                    children: A('quickActions') || 'Quick Actions',
                                  }),
                                  !V.trim() &&
                                    W &&
                                    e.jsxs('div', {
                                      className:
                                        'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 text-[8.5px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide',
                                      children: [
                                        e.jsx(kt, { size: 9, className: 'shrink-0' }),
                                        A('uploadContractToEnable') ||
                                          'Upload a contract to enable AI actions',
                                      ],
                                    }),
                                  e.jsx('div', {
                                    className: 'grid grid-cols-1 sm:grid-cols-2 gap-1.5',
                                    children: [
                                      {
                                        id: 'summary',
                                        name: A('analyze') || 'Analyze',
                                        icon: Oa,
                                        runAudit: !0,
                                      },
                                      {
                                        id: 'heatmap',
                                        name: A('riskScan') || 'Risk Scan',
                                        icon: jt,
                                      },
                                      { id: 'clauses', name: A('clauses') || 'Clauses', icon: Pa },
                                      {
                                        id: 'compliance',
                                        name: A('compliance') || 'Compliance',
                                        icon: ns,
                                      },
                                      {
                                        id: 'negotiation',
                                        name: A('negotiate') || 'Negotiate',
                                        icon: rs,
                                      },
                                      { id: 'redraft', name: A('redraft') || 'Redraft', icon: Ki },
                                    ].map(t => {
                                      const s = t.icon,
                                        a = F === t.id,
                                        l = !V.trim();
                                      return e.jsxs(
                                        'div',
                                        {
                                          className: 'relative group',
                                          children: [
                                            e.jsxs('button', {
                                              disabled: B || l,
                                              onClick: async () => {
                                                if (l) return;
                                                ($t(t.id), Ts(t.id));
                                                let o =
                                                  A('auditLoading') ||
                                                  'AI Platform auditing contract parameters...';
                                                (t.id === 'heatmap' &&
                                                  (o =
                                                    A('riskScanLoading') ||
                                                    'AI Platform scanning risk vectors & heatmap matrix...'),
                                                  t.id === 'clauses' &&
                                                    (o =
                                                      A('clausesLoading') ||
                                                      'AI Platform detecting active clauses & replacement standards...'),
                                                  t.id === 'compliance' &&
                                                    (o =
                                                      A('complianceLoading') ||
                                                      'AI Platform checking compliance against Indian Contract Act & related statutes...'),
                                                  t.id === 'negotiation' &&
                                                    (o =
                                                      A('negotiationLoading') ||
                                                      'AI Platform building negotiation suggestions & fallback language...'),
                                                  t.id === 'redraft' &&
                                                    (o =
                                                      A('redraftLoading') ||
                                                      'AI Platform generating side-by-side redrafted contract drafts...'),
                                                  await $e(M, V, I, Y, _, o, t.id));
                                              },
                                              className: `w-full flex items-center gap-1.5 px-2.5 py-2 border rounded-lg text-[9px] font-black uppercase tracking-wider transition-all min-h-[36px] ${l ? 'border-slate-200/40 dark:border-zinc-800/40 bg-slate-50/50 dark:bg-zinc-900/20 text-slate-300 dark:text-zinc-700 cursor-not-allowed' : a ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-500 shadow-[0_2px_8px_rgba(99,102,241,0.15)]' : 'border-slate-200/60 dark:border-zinc-800/80 bg-white/5 text-slate-600 dark:text-slate-400 hover:border-indigo-500/30 hover:bg-indigo-500/5 hover:text-indigo-500'}`,
                                              children: [
                                                e.jsx(s, {
                                                  size: 11,
                                                  className: `${l ? 'text-slate-300 dark:text-zinc-700' : a ? 'text-indigo-500' : 'text-slate-400'} ${t.id === 'summary' && B ? 'animate-spin' : ''}`,
                                                }),
                                                e.jsx('span', { children: t.name }),
                                              ],
                                            }),
                                            l &&
                                              e.jsxs('div', {
                                                className:
                                                  'absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2.5 py-1.5 bg-slate-900 dark:bg-zinc-800 text-white text-[8px] font-bold rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-lg',
                                                children: [
                                                  'Upload a contract to enable this feature.',
                                                  e.jsx('div', {
                                                    className:
                                                      'absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-zinc-800',
                                                  }),
                                                ],
                                              }),
                                          ],
                                        },
                                        t.id
                                      );
                                    }),
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                className: 'space-y-1.5 pt-1 shrink-0 font-bold',
                                children: [
                                  e.jsx('span', {
                                    className:
                                      'text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500',
                                    children: 'Activity Log',
                                  }),
                                  e.jsx('div', {
                                    className:
                                      'space-y-1.5 max-h-24 overflow-y-auto pr-1 custom-scrollbar text-[8.5px] font-bold text-slate-400',
                                    children:
                                      _.length > 0
                                        ? _.map((t, s) =>
                                            e.jsxs(
                                              'div',
                                              {
                                                className:
                                                  'flex items-start gap-1.5 border-l border-indigo-500/30 pl-2',
                                                children: [
                                                  e.jsx('span', {
                                                    className:
                                                      'w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1 shrink-0 animate-pulse',
                                                  }),
                                                  e.jsxs('div', {
                                                    className: 'flex-1 space-y-0.5',
                                                    children: [
                                                      e.jsx('p', {
                                                        className:
                                                          'text-slate-700 dark:text-slate-350',
                                                        children: t.action,
                                                      }),
                                                      e.jsx('span', {
                                                        className: 'text-[7px] text-slate-400',
                                                        children: new Date(
                                                          t.timestamp
                                                        ).toLocaleTimeString(),
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              },
                                              s
                                            )
                                          )
                                        : e.jsx('div', {
                                            className: 'text-center py-2 text-slate-450',
                                            children: 'No activities logged.',
                                          }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                    ],
                  }),
                  e.jsx('div', {
                    className:
                      'flex-1 flex flex-col min-w-0 overflow-y-auto custom-scrollbar px-3 py-4 sm:px-4 sm:py-5 md:px-6 md:py-6 space-y-4 md:space-y-6',
                    children: e.jsxs('div', {
                      className: 'max-w-6xl w-full mx-auto space-y-4 md:space-y-6',
                      children: [
                        W &&
                          (() => {
                            var p, v;
                            const t = De.find(m => m._id === W) || S;
                            if (!t) return null;
                            const s = t.caseStatus || t.status || 'Active',
                              a = t.caseType || 'General Matter',
                              l = t.clientName || 'N/A',
                              o = t.accused || 'N/A',
                              r =
                                ((p = t.hearings) == null ? void 0 : p.length) > 0
                                  ? new Date(t.hearings[0].date).toLocaleDateString()
                                  : 'No upcoming hearing',
                              g =
                                ((v = t.tasks) == null
                                  ? void 0
                                  : v.filter(m => !m.completed).length) || 0;
                            return e.jsxs('div', {
                              className: `border rounded-2xl p-4 shadow-sm space-y-3 ${k ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`,
                              children: [
                                e.jsxs('div', {
                                  className:
                                    'flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 dark:border-zinc-800 pb-2',
                                  children: [
                                    e.jsxs('div', {
                                      className: 'space-y-0.5',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'flex items-center gap-2',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'px-2 py-0.5 rounded text-[8px] font-black uppercase text-white bg-indigo-500',
                                              children: s,
                                            }),
                                            e.jsxs('span', {
                                              className: 'text-[10px] font-bold text-slate-400',
                                              children: ['Case No: ', t._id || 'N/A'],
                                            }),
                                          ],
                                        }),
                                        e.jsxs('h2', {
                                          className:
                                            'text-sm font-black text-slate-800 dark:text-white flex items-center gap-1.5 mt-1',
                                          children: [
                                            e.jsx(Ze, { size: 14, className: 'text-indigo-500' }),
                                            t.name,
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'text-[9.5px] font-bold text-slate-400',
                                      children: [
                                        'Opponent:',
                                        ' ',
                                        e.jsx('span', {
                                          className:
                                            'font-black text-slate-700 dark:text-slate-200',
                                          children: o,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className:
                                    'grid grid-cols-2 md:grid-cols-4 gap-3 text-[10px] pt-1',
                                  children: [
                                    e.jsxs('div', {
                                      className:
                                        'p-2.5 bg-slate-500/5 rounded-xl border border-slate-200/40 dark:border-zinc-800/40 space-y-0.5',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-[8px] uppercase font-black text-slate-400 tracking-wider',
                                          children: 'Client Name',
                                        }),
                                        e.jsx('p', {
                                          className:
                                            'text-slate-800 dark:text-slate-250 font-extrabold',
                                          children: l,
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className:
                                        'p-2.5 bg-slate-500/5 rounded-xl border border-slate-200/40 dark:border-zinc-800/40 space-y-0.5',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-[8px] uppercase font-black text-slate-400 tracking-wider',
                                          children: 'Matter Type',
                                        }),
                                        e.jsx('p', {
                                          className:
                                            'text-slate-800 dark:text-slate-250 font-extrabold',
                                          children: a,
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className:
                                        'p-2.5 bg-slate-500/5 rounded-xl border border-slate-200/40 dark:border-zinc-800/40 space-y-0.5',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-[8px] uppercase font-black text-slate-400 tracking-wider',
                                          children: 'Contracts Linked',
                                        }),
                                        e.jsxs('p', {
                                          className: 'text-indigo-500 font-black',
                                          children: [I.length, ' Staged'],
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className:
                                        'p-2.5 bg-slate-500/5 rounded-xl border border-slate-200/40 dark:border-zinc-800/40 space-y-0.5',
                                      children: [
                                        e.jsx('span', {
                                          className:
                                            'text-[8px] uppercase font-black text-slate-400 tracking-wider',
                                          children: 'Overall Legal Risk',
                                        }),
                                        e.jsx('p', {
                                          className: `font-black ${P.riskScore > 60 ? 'text-red-500' : P.riskScore > 30 ? 'text-amber-500' : 'text-emerald-500'}`,
                                          children:
                                            P.riskScore !== '--'
                                              ? `${P.riskScore}%`
                                              : 'Not Analyzed',
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsxs('div', {
                                  className:
                                    'grid grid-cols-1 md:grid-cols-3 gap-3 text-[9px] font-semibold text-slate-400 pt-1',
                                  children: [
                                    e.jsxs('div', {
                                      className: 'flex items-center gap-1.5',
                                      children: [
                                        e.jsx(Xi, { size: 11, className: 'text-indigo-500' }),
                                        e.jsxs('span', {
                                          children: [
                                            'Hearing Date:',
                                            ' ',
                                            e.jsx('strong', {
                                              className: 'text-slate-700 dark:text-slate-300',
                                              children: r,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'flex items-center gap-1.5',
                                      children: [
                                        e.jsx(Qi, { size: 11, className: 'text-indigo-500' }),
                                        e.jsxs('span', {
                                          children: [
                                            'Tasks Pending:',
                                            ' ',
                                            e.jsxs('strong', {
                                              className: 'text-slate-700 dark:text-slate-300',
                                              children: [g, ' case tasks'],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'flex items-center gap-1.5',
                                      children: [
                                        e.jsx(Zi, { size: 11, className: 'text-indigo-500' }),
                                        e.jsxs('span', {
                                          children: [
                                            'Last Audit:',
                                            ' ',
                                            e.jsx('strong', {
                                              className: 'text-slate-700 dark:text-slate-300',
                                              children:
                                                _.length > 0
                                                  ? new Date(_[0].timestamp).toLocaleString()
                                                  : 'No audits yet',
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            });
                          })(),
                        W &&
                          I.length === 0 &&
                          ps &&
                          e.jsxs('div', {
                            className:
                              'flex flex-col items-center justify-center min-h-[50vh] space-y-5 px-4 py-8',
                            children: [
                              e.jsx('div', {
                                className:
                                  'w-12 h-12 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin',
                              }),
                              e.jsxs('div', {
                                className: 'text-center space-y-1',
                                children: [
                                  e.jsx('h3', {
                                    className:
                                      'text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider animate-pulse',
                                    children: 'Extracting Contract Text...',
                                  }),
                                  e.jsx('p', {
                                    className:
                                      'text-[10px] text-slate-400 dark:text-slate-500 font-medium',
                                    children:
                                      'Running structural OCR engine & preparing analysis workspace.',
                                  }),
                                ],
                              }),
                            ],
                          }),
                        !ps &&
                          !ci &&
                          I.length === 0 &&
                          !V.trim() &&
                          e.jsxs('div', {
                            className:
                              'flex flex-col items-center justify-center min-h-[60vh] space-y-6 px-4 py-8',
                            children: [
                              e.jsxs('div', {
                                className: 'relative animate-in fade-in zoom-in-95 duration-300',
                                children: [
                                  e.jsx('div', {
                                    className:
                                      'w-24 h-24 rounded-3xl bg-gradient-to-br from-slate-100 to-slate-50 dark:from-zinc-800 dark:to-zinc-900 flex items-center justify-center shadow-inner border-2 border-dashed border-slate-300 dark:border-zinc-700',
                                    children: e.jsx(ls, {
                                      size: 36,
                                      className: 'text-slate-400 dark:text-zinc-500 animate-pulse',
                                    }),
                                  }),
                                  e.jsx('div', {
                                    className:
                                      'absolute -bottom-2 -right-2 w-8 h-8 rounded-xl bg-amber-500 flex items-center justify-center shadow-lg',
                                    children: e.jsx(kt, { size: 14, className: 'text-white' }),
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                className: 'text-center space-y-2 max-w-md',
                                children: [
                                  e.jsx('h3', {
                                    className:
                                      'text-base font-black text-slate-800 dark:text-white uppercase tracking-wider',
                                    children: 'No Contract Uploaded',
                                  }),
                                  e.jsx('p', {
                                    className:
                                      'text-sm text-slate-550 dark:text-slate-400 font-semibold leading-relaxed',
                                    children:
                                      'The selected case does not contain any contract document.',
                                  }),
                                  e.jsx('p', {
                                    className:
                                      'text-xs text-slate-400 dark:text-slate-500 font-medium leading-relaxed max-w-sm mx-auto',
                                    children:
                                      'Upload a contract to start AI-powered contract review, clause analysis, compliance verification, and legal risk assessment.',
                                  }),
                                ],
                              }),
                              q &&
                                e.jsxs('div', {
                                  className:
                                    'w-full max-w-sm bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800/40 rounded-2xl p-4 text-left space-y-2',
                                  children: [
                                    e.jsxs('p', {
                                      className:
                                        'text-[9px] font-black uppercase tracking-widest text-indigo-500 flex items-center gap-1.5',
                                      children: [e.jsx(Ma, { size: 10 }), ' Case Context Ready'],
                                    }),
                                    e.jsx('p', {
                                      className:
                                        'text-xs font-bold text-slate-700 dark:text-slate-300 truncate',
                                      children: q.title,
                                    }),
                                    e.jsx('p', {
                                      className: 'text-[10px] text-slate-400 font-medium',
                                      children:
                                        'Case details will be used as supporting context during analysis.',
                                    }),
                                    e.jsxs('div', {
                                      className: 'flex flex-wrap gap-2 pt-1',
                                      children: [
                                        q.caseType &&
                                          e.jsx('span', {
                                            className:
                                              'px-2 py-0.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-full text-[9px] font-bold',
                                            children: q.caseType,
                                          }),
                                        q.client &&
                                          e.jsx('span', {
                                            className:
                                              'px-2 py-0.5 bg-slate-200 dark:bg-zinc-800 text-slate-600 dark:text-slate-400 rounded-full text-[9px] font-bold',
                                            children: q.client,
                                          }),
                                        q.court &&
                                          e.jsx('span', {
                                            className:
                                              'px-2 py-0.5 bg-slate-200 dark:bg-zinc-800 text-slate-655 dark:text-slate-400 rounded-full text-[9px] font-bold',
                                            children: q.court,
                                          }),
                                      ],
                                    }),
                                  ],
                                }),
                              e.jsxs('div', {
                                className: 'flex flex-col sm:flex-row gap-3 pt-2',
                                children: [
                                  e.jsxs('button', {
                                    onClick: ki,
                                    className:
                                      'px-6 py-3 bg-[#5B3DF5] hover:bg-indigo-700 active:scale-95 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/25',
                                    children: [e.jsx(kt, { size: 14 }), ' Upload Contract'],
                                  }),
                                  e.jsx('button', {
                                    onClick: () => Ge(!0),
                                    className:
                                      'px-6 py-3 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-black uppercase tracking-wider transition-all',
                                    children: 'Choose Another Case',
                                  }),
                                ],
                              }),
                              e.jsx('p', {
                                className:
                                  'text-[9px] text-slate-400 font-bold uppercase tracking-widest pt-1',
                                children: 'Supported: PDF · DOCX · TXT · DOC · Images (OCR)',
                              }),
                            ],
                          }),
                        I.length > 0 &&
                          (() => {
                            let t = [...I];
                            if (Dt) {
                              const i = Dt.toLowerCase();
                              t = t.filter(u => {
                                var x;
                                return (x = u.name) == null ? void 0 : x.toLowerCase().includes(i);
                              });
                            }
                            (Et !== 'All' && Et !== 'READY' && (t = []),
                              Ot !== 'All' &&
                                (t = t.filter(i => {
                                  var x, w, j, N;
                                  return (
                                    ((x = i.name) != null && x.toLowerCase().includes('nda')
                                      ? 'NDA'
                                      : (w = i.name) != null &&
                                          w.toLowerCase().includes('employment')
                                        ? 'Employment'
                                        : (j = i.name) != null && j.toLowerCase().includes('lease')
                                          ? 'Lease'
                                          : (N = i.name) != null &&
                                              N.toLowerCase().includes('vendor')
                                            ? 'Vendor'
                                            : 'Tech'
                                    ).toLowerCase() === Ot.toLowerCase()
                                  );
                                })),
                              Ft !== 'All' &&
                                (t = t.filter(
                                  i =>
                                    (P.riskScore > 60
                                      ? 'High'
                                      : P.riskScore > 30
                                        ? 'Medium'
                                        : 'Low'
                                    ).toLowerCase() === Ft.toLowerCase()
                                )),
                              t.sort((i, u) => {
                                let x, w;
                                return (
                                  le === 'name'
                                    ? ((x = i.name || ''), (w = u.name || ''))
                                    : le === 'version'
                                      ? ((x =
                                          Y.filter(j => {
                                            var N;
                                            return (N = j.note) == null
                                              ? void 0
                                              : N.includes(i.name);
                                          }).length || 1),
                                        (w =
                                          Y.filter(j => {
                                            var N;
                                            return (N = j.note) == null
                                              ? void 0
                                              : N.includes(u.name);
                                          }).length || 1))
                                      : le === 'pages'
                                        ? ((x = i.pages || 1), (w = u.pages || 1))
                                        : le === 'size'
                                          ? ((x = i.size || 0), (w = u.size || 0))
                                          : le === 'date' &&
                                            ((x = new Date(i.uploadDate || 0)),
                                            (w = new Date(u.uploadDate || 0))),
                                  x < w
                                    ? Ae === 'asc'
                                      ? -1
                                      : 1
                                    : x > w
                                      ? Ae === 'asc'
                                        ? 1
                                        : -1
                                      : 0
                                );
                              }));
                            const s = 5,
                              a = t.length,
                              l = Math.ceil(a / s) || 1,
                              o = Math.min(ti, l),
                              r = (o - 1) * s,
                              g = Math.min(r + s, a),
                              p = t.slice(r, g),
                              v = i => {
                                le === i
                                  ? fs(u => (u === 'asc' ? 'desc' : 'asc'))
                                  : (ei(i), fs('asc'));
                              },
                              m = () => {
                                Le.length === p.length ? nt([]) : nt(p.map(i => i.id));
                              },
                              y = i => {
                                nt(u => (u.includes(i) ? u.filter(x => x !== i) : [...u, i]));
                              };
                            return e.jsxs('div', {
                              className: `border rounded-2xl p-6 shadow-sm space-y-6 ${k ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`,
                              children: [
                                e.jsxs('div', {
                                  className:
                                    'flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-zinc-800',
                                  children: [
                                    e.jsxs('div', {
                                      className: 'space-y-1',
                                      children: [
                                        e.jsxs('h3', {
                                          className:
                                            'text-sm font-black uppercase text-indigo-500 tracking-wider flex items-center gap-1.5',
                                          children: [
                                            e.jsx(os, { size: 14, className: 'text-indigo-500' }),
                                            ' Case Contract Catalog',
                                          ],
                                        }),
                                        e.jsx('p', {
                                          className: 'text-[10px] text-slate-400 font-medium',
                                          children:
                                            'Staged contracts, document compliance scopes, and active litigation risk ratings.',
                                        }),
                                      ],
                                    }),
                                    Le.length > 0 &&
                                      e.jsxs('div', {
                                        className:
                                          'flex items-center gap-2 p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-[10px] animate-fade-in shrink-0',
                                        children: [
                                          e.jsxs('span', {
                                            className: 'font-extrabold text-indigo-500 ml-1',
                                            children: [Le.length, ' Selected'],
                                          }),
                                          e.jsx('button', {
                                            onClick: () => {
                                              (Le.forEach(i => wt(i)),
                                                nt([]),
                                                C.success('Bulk Deleted!'));
                                            },
                                            className:
                                              'px-2.5 py-1 bg-red-500/15 hover:bg-red-500/25 text-red-500 rounded-lg font-black uppercase tracking-wider text-[8.5px] transition-all',
                                            children: 'Bulk Delete',
                                          }),
                                          e.jsx('button', {
                                            onClick: () => {
                                              C.success('Bulk Download Triggered!');
                                            },
                                            className:
                                              'px-2.5 py-1 bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-500 rounded-lg font-black uppercase tracking-wider text-[8.5px] transition-all',
                                            children: 'Bulk Download',
                                          }),
                                        ],
                                      }),
                                  ],
                                }),
                                (() => {
                                  var j, N, z, R, f, $, D;
                                  const i = I.find(H => H.id === ee);
                                  if (!i)
                                    return e.jsxs('div', {
                                      className:
                                        'p-8 rounded-2xl border border-dashed border-indigo-500/20 bg-indigo-500/5 text-center space-y-3.5 animate-in fade-in duration-200',
                                      children: [
                                        e.jsx('div', {
                                          className:
                                            'w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center mx-auto border border-indigo-500/20',
                                          children: e.jsx(os, {
                                            size: 18,
                                            className: 'animate-pulse',
                                          }),
                                        }),
                                        e.jsxs('div', {
                                          className: 'space-y-1',
                                          children: [
                                            e.jsx('h4', {
                                              className:
                                                'text-[10px] font-black uppercase text-slate-800 dark:text-white tracking-wider',
                                              children: 'No Active Contract Selected',
                                            }),
                                            e.jsx('p', {
                                              className:
                                                'text-[9px] text-slate-500 max-w-sm mx-auto leading-relaxed',
                                              children:
                                                'Please search or select a contract from the catalog below to launch the AI workspace.',
                                            }),
                                          ],
                                        }),
                                      ],
                                    });
                                  const u =
                                      Y.filter(H => {
                                        var J;
                                        return (J = H.note) == null ? void 0 : J.includes(i.name);
                                      }).length || 1,
                                    x = i.size ? `${(i.size / 1024).toFixed(1)} MB` : '1.2 MB',
                                    w = i.uploadDate || new Date().toLocaleDateString();
                                  return (
                                    ((j = i.name) != null && j.toLowerCase().includes('nda')) ||
                                      ((N = i.name) != null &&
                                        N.toLowerCase().includes('disclosure')) ||
                                      ((z = i.name) != null && z.toLowerCase().includes('lease')) ||
                                      ((R = i.name) != null && R.toLowerCase().includes('rent')) ||
                                      ((f = i.name) != null &&
                                        f.toLowerCase().includes('vendor')) ||
                                      (($ = i.name) != null &&
                                        $.toLowerCase().includes('service')) ||
                                      ((D = i.name) != null && D.toLowerCase().includes('msa')),
                                    e.jsxs('div', {
                                      className: `p-5 rounded-2xl border flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4 transition-all shadow-sm ${k ? 'bg-indigo-950/10 border-indigo-500/20 text-white' : 'bg-indigo-50/20 border-indigo-500/20 text-slate-800'}`,
                                      children: [
                                        e.jsxs('div', {
                                          className: 'flex items-start gap-3.5 min-w-0',
                                          children: [
                                            e.jsx('div', {
                                              className:
                                                'w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center shrink-0 border border-indigo-500/20',
                                              children: e.jsx(en, { size: 24 }),
                                            }),
                                            e.jsxs('div', {
                                              className: 'min-w-0 space-y-1',
                                              children: [
                                                e.jsxs('div', {
                                                  className: 'flex items-center gap-2',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'px-2 py-0.5 rounded bg-indigo-500 text-white text-[8px] font-black uppercase tracking-wider',
                                                      children: 'Active Contract',
                                                    }),
                                                    e.jsxs('span', {
                                                      className:
                                                        'px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700/50 text-slate-500 dark:text-slate-400 text-[8px] font-bold',
                                                      children: ['Version ', u],
                                                    }),
                                                  ],
                                                }),
                                                e.jsx('h4', {
                                                  className: 'font-black text-sm truncate',
                                                  title: i.name,
                                                  children: i.name,
                                                }),
                                                e.jsxs('div', {
                                                  className:
                                                    'flex flex-wrap gap-x-3 gap-y-1 text-[9.5px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide',
                                                  children: [
                                                    e.jsxs('span', {
                                                      children: [
                                                        'Size:',
                                                        ' ',
                                                        e.jsx('strong', {
                                                          className:
                                                            'text-slate-600 dark:text-slate-300 font-bold',
                                                          children: x,
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsx('span', { children: '•' }),
                                                    e.jsxs('span', {
                                                      children: [
                                                        'Uploaded:',
                                                        ' ',
                                                        e.jsx('strong', {
                                                          className:
                                                            'text-slate-600 dark:text-slate-300 font-bold',
                                                          children: w,
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsx('span', { children: '•' }),
                                                    e.jsx('span', {
                                                      className: 'text-emerald-500 font-bold',
                                                      children: 'OCR: SUCCESS (READY)',
                                                    }),
                                                    e.jsx('span', { children: '•' }),
                                                    e.jsxs('span', {
                                                      className: c
                                                        ? 'text-indigo-500 font-bold'
                                                        : 'text-amber-500 font-bold',
                                                      children: [
                                                        'STATUS:',
                                                        ' ',
                                                        B
                                                          ? 'Analyzing...'
                                                          : c
                                                            ? 'AI Reviewed'
                                                            : 'Ready for AI review',
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e.jsx('div', {
                                          className:
                                            'flex flex-wrap items-center gap-2 w-full xl:w-auto border-t xl:border-t-0 pt-3 xl:pt-0 border-slate-100 dark:border-zinc-850',
                                          children: e.jsxs('button', {
                                            onClick: () => Xe(),
                                            disabled: B,
                                            className:
                                              'flex-1 xl:flex-initial px-4 py-2 bg-[#5B3DF5] hover:bg-indigo-700 disabled:bg-slate-450 active:scale-95 text-white rounded-xl text-[10.5px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-md shadow-indigo-500/25',
                                            title: 'Analyze Contract',
                                            children: [
                                              e.jsx(cs, {
                                                size: 12,
                                                className: B ? 'animate-spin' : '',
                                              }),
                                              B ? 'Analyzing...' : 'Analyze Contract',
                                            ],
                                          }),
                                        }),
                                      ],
                                    })
                                  );
                                })(),
                                e.jsxs('div', {
                                  className:
                                    'flex flex-col gap-3 md:flex-row md:items-center md:justify-between',
                                  children: [
                                    e.jsxs('div', {
                                      className:
                                        'flex items-center bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 max-w-sm w-full',
                                      children: [
                                        e.jsx(is, {
                                          size: 14,
                                          className: 'text-slate-400 mr-2 shrink-0',
                                        }),
                                        e.jsx('input', {
                                          type: 'text',
                                          placeholder: 'Search contracts...',
                                          className:
                                            'bg-transparent border-none text-[11px] font-bold outline-none text-slate-800 dark:text-white w-full placeholder:text-slate-400',
                                          value: Dt,
                                          onChange: i => {
                                            (Ka(i.target.value), Re(1));
                                          },
                                        }),
                                      ],
                                    }),
                                    e.jsxs('div', {
                                      className: 'flex flex-wrap items-center gap-2',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-0.5',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[7.5px] uppercase font-black text-slate-400 tracking-wider',
                                              children: 'Type',
                                            }),
                                            e.jsxs('select', {
                                              value: Ot,
                                              onChange: i => {
                                                (Qa(i.target.value), Re(1));
                                              },
                                              className: `p-1.5 border rounded-lg text-[9px] font-black uppercase outline-none ${k ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-200 text-slate-800'}`,
                                              children: [
                                                e.jsx('option', {
                                                  value: 'All',
                                                  children: 'All Types',
                                                }),
                                                e.jsx('option', { value: 'NDA', children: 'NDA' }),
                                                e.jsx('option', {
                                                  value: 'Employment',
                                                  children: 'Employment',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Lease',
                                                  children: 'Lease',
                                                }),
                                                e.jsx('option', {
                                                  value: 'Vendor',
                                                  children: 'Vendor',
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-0.5',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[7.5px] uppercase font-black text-slate-400 tracking-wider',
                                              children: 'Risk',
                                            }),
                                            e.jsxs('select', {
                                              value: Ft,
                                              onChange: i => {
                                                (Za(i.target.value), Re(1));
                                              },
                                              className: `p-1.5 border rounded-lg text-[9px] font-black uppercase outline-none ${k ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-200 text-slate-800'}`,
                                              children: [
                                                e.jsx('option', {
                                                  value: 'All',
                                                  children: 'All Risks',
                                                }),
                                                e.jsx('option', { value: 'Low', children: 'Low' }),
                                                e.jsx('option', {
                                                  value: 'Medium',
                                                  children: 'Medium',
                                                }),
                                                e.jsx('option', {
                                                  value: 'High',
                                                  children: 'High',
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'flex flex-col gap-0.5',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[7.5px] uppercase font-black text-slate-400 tracking-wider',
                                              children: 'Status',
                                            }),
                                            e.jsxs('select', {
                                              value: Et,
                                              onChange: i => {
                                                (Xa(i.target.value), Re(1));
                                              },
                                              className: `p-1.5 border rounded-lg text-[9px] font-black uppercase outline-none ${k ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-slate-200 text-slate-800'}`,
                                              children: [
                                                e.jsx('option', {
                                                  value: 'All',
                                                  children: 'All Statuses',
                                                }),
                                                e.jsx('option', {
                                                  value: 'READY',
                                                  children: 'Ready',
                                                }),
                                                e.jsx('option', {
                                                  value: 'DRAFT',
                                                  children: 'Draft',
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                I.length === 0
                                  ? e.jsxs('div', {
                                      className:
                                        'text-center py-12 space-y-4 border border-dashed border-slate-200 dark:border-zinc-800 rounded-2xl bg-slate-500/5',
                                      children: [
                                        e.jsx(vt, {
                                          className: 'mx-auto text-indigo-500 animate-pulse',
                                          size: 32,
                                        }),
                                        e.jsxs('div', {
                                          className: 'space-y-1',
                                          children: [
                                            e.jsx('h4', {
                                              className:
                                                'text-xs font-black text-slate-800 dark:text-white uppercase',
                                              children: 'Upload Contract Documents',
                                            }),
                                            e.jsx('p', {
                                              className:
                                                'text-[10px] text-slate-455 max-w-xs mx-auto leading-relaxed',
                                              children:
                                                'Drag and drop contract files in the left sidebar to start AI litigation audits.',
                                            }),
                                          ],
                                        }),
                                      ],
                                    })
                                  : e.jsxs(e.Fragment, {
                                      children: [
                                        e.jsx('div', {
                                          className:
                                            'hidden xl:block overflow-x-auto custom-scrollbar w-full rounded-2xl border border-slate-200 dark:border-zinc-800/80',
                                          children: e.jsxs('div', {
                                            className: 'min-w-[1698px]',
                                            children: [
                                              e.jsxs('div', {
                                                className:
                                                  'grid grid-cols-[48px_340px_150px_90px_70px_90px_160px_140px_120px_140px_110px_180px] bg-[#FAFAFC] dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 text-[9px] font-black uppercase tracking-wider text-slate-400 h-[60px] items-center select-none sticky top-0 z-10',
                                                children: [
                                                  e.jsx('div', {
                                                    className: 'px-4 text-center',
                                                    children: e.jsx('input', {
                                                      type: 'checkbox',
                                                      className:
                                                        'rounded border-slate-300 text-indigo-650 focus:ring-indigo-500 cursor-pointer w-3.5 h-3.5',
                                                      checked:
                                                        p.length > 0 && Le.length === p.length,
                                                      onChange: m,
                                                    }),
                                                  }),
                                                  e.jsxs('div', {
                                                    onClick: () => v('name'),
                                                    className:
                                                      'px-4 cursor-pointer hover:bg-slate-500/5 transition-colors h-full flex items-center gap-1 select-none',
                                                    children: [
                                                      e.jsx('span', { children: '📄 Contract' }),
                                                      le === 'name' && (Ae === 'asc' ? '↑' : '↓'),
                                                    ],
                                                  }),
                                                  e.jsx('div', {
                                                    className: 'px-4',
                                                    children: 'Type',
                                                  }),
                                                  e.jsxs('div', {
                                                    onClick: () => v('version'),
                                                    className:
                                                      'px-4 cursor-pointer hover:bg-slate-500/5 transition-colors h-full flex items-center gap-1 select-none',
                                                    children: [
                                                      e.jsx('span', { children: 'Version' }),
                                                      le === 'version' &&
                                                        (Ae === 'asc' ? '↑' : '↓'),
                                                    ],
                                                  }),
                                                  e.jsxs('div', {
                                                    onClick: () => v('pages'),
                                                    className:
                                                      'px-4 cursor-pointer hover:bg-slate-500/5 transition-colors h-full flex items-center justify-center gap-1 select-none text-center',
                                                    children: [
                                                      e.jsx('span', { children: 'Pages' }),
                                                      le === 'pages' && (Ae === 'asc' ? '↑' : '↓'),
                                                    ],
                                                  }),
                                                  e.jsxs('div', {
                                                    onClick: () => v('size'),
                                                    className:
                                                      'px-4 cursor-pointer hover:bg-slate-500/5 transition-colors h-full flex items-center justify-end gap-1 select-none text-right',
                                                    children: [
                                                      e.jsx('span', { children: 'Size' }),
                                                      le === 'size' && (Ae === 'asc' ? '↑' : '↓'),
                                                    ],
                                                  }),
                                                  e.jsx('div', {
                                                    className: 'px-4',
                                                    children: 'Uploaded By',
                                                  }),
                                                  e.jsxs('div', {
                                                    onClick: () => v('date'),
                                                    className:
                                                      'px-4 cursor-pointer hover:bg-slate-500/5 transition-colors h-full flex items-center gap-1 select-none',
                                                    children: [
                                                      e.jsx('span', { children: 'Date' }),
                                                      le === 'date' && (Ae === 'asc' ? '↑' : '↓'),
                                                    ],
                                                  }),
                                                  e.jsx('div', {
                                                    className: 'px-4',
                                                    children: 'Status',
                                                  }),
                                                  e.jsx('div', {
                                                    className: 'px-4',
                                                    children: 'AI Analysis',
                                                  }),
                                                  e.jsx('div', {
                                                    className: 'px-4',
                                                    children: 'Risk',
                                                  }),
                                                  e.jsx('div', {
                                                    className: 'px-4 text-right pr-6',
                                                    children: 'Actions',
                                                  }),
                                                ],
                                              }),
                                              e.jsx('div', {
                                                className:
                                                  'divide-y divide-slate-150 dark:divide-zinc-800 bg-transparent',
                                                children: p.map(i => {
                                                  var H, J, te, ge, Ne, se, ne;
                                                  const u =
                                                      Y.filter(L => {
                                                        var h;
                                                        return (h = L.note) == null
                                                          ? void 0
                                                          : h.includes(i.name);
                                                      }).length || 1,
                                                    x = _.filter(L => {
                                                      var h;
                                                      return (h = L.details) == null
                                                        ? void 0
                                                        : h.includes(i.name);
                                                    }),
                                                    w =
                                                      x.length > 0
                                                        ? x[x.length - 1].editedBy.split(' (')[0]
                                                        : 'Admin Ji',
                                                    j = w.charAt(0).toUpperCase();
                                                  let N = i.uploadDate || 'N/A';
                                                  try {
                                                    if (N.includes('/')) {
                                                      const L = N.split('/'),
                                                        h = [
                                                          'Jan',
                                                          'Feb',
                                                          'Mar',
                                                          'Apr',
                                                          'May',
                                                          'Jun',
                                                          'Jul',
                                                          'Aug',
                                                          'Sep',
                                                          'Oct',
                                                          'Nov',
                                                          'Dec',
                                                        ],
                                                        re = parseInt(L[1], 10),
                                                        T = parseInt(L[0], 10) - 1,
                                                        b = L[2];
                                                      !isNaN(re) &&
                                                        !isNaN(T) &&
                                                        T >= 0 &&
                                                        T < 12 &&
                                                        (N = `${re < 10 ? '0' + re : re} ${h[T]} ${b}`);
                                                    }
                                                  } catch (L) {
                                                    console.error(L);
                                                  }
                                                  const z = ee === i.id,
                                                    R = i.size
                                                      ? `${(i.size / 1024).toFixed(1)} MB`
                                                      : '1.2 MB',
                                                    f = i.pages || 1;
                                                  let $ = 'Employment Contract';
                                                  ((H = i.name) != null &&
                                                    H.toLowerCase().includes('nda')) ||
                                                  ((J = i.name) != null &&
                                                    J.toLowerCase().includes('disclosure'))
                                                    ? ($ = 'NDA Agreement')
                                                    : ((te = i.name) != null &&
                                                          te.toLowerCase().includes('lease')) ||
                                                        ((ge = i.name) != null &&
                                                          ge.toLowerCase().includes('rent'))
                                                      ? ($ = 'Lease Deed')
                                                      : (Ne = i.name) != null &&
                                                          Ne.toLowerCase().includes('vendor')
                                                        ? ($ = 'Vendor Agreement')
                                                        : (((se = i.name) != null &&
                                                            se.toLowerCase().includes('service')) ||
                                                            ((ne = i.name) != null &&
                                                              ne.toLowerCase().includes('msa'))) &&
                                                          ($ = 'Master Service Agreement');
                                                  const D = Le.includes(i.id);
                                                  return e.jsxs(
                                                    'div',
                                                    {
                                                      className: `grid grid-cols-[48px_340px_150px_90px_70px_90px_160px_140px_120px_140px_110px_180px] h-[76px] items-center transition-all hover:bg-slate-500/5 hover:border-l-2 hover:border-l-indigo-500 select-none ${z ? 'bg-indigo-50/10 dark:bg-indigo-500/5 border-l-2 border-l-indigo-500' : 'border-l-2 border-l-transparent'}`,
                                                      children: [
                                                        e.jsx('div', {
                                                          className: 'px-4 text-center',
                                                          children: e.jsx('input', {
                                                            type: 'checkbox',
                                                            className:
                                                              'rounded border-slate-300 text-indigo-650 focus:ring-indigo-500 cursor-pointer w-3.5 h-3.5',
                                                            checked: D,
                                                            onChange: () => y(i.id),
                                                          }),
                                                        }),
                                                        e.jsx('div', {
                                                          className: 'px-4 text-left min-w-0',
                                                          children: e.jsxs('div', {
                                                            className:
                                                              'flex items-center gap-2.5 min-w-0',
                                                            children: [
                                                              e.jsx(ls, {
                                                                size: 16,
                                                                className:
                                                                  'text-indigo-500 shrink-0',
                                                              }),
                                                              e.jsxs('div', {
                                                                className: 'min-w-0 flex-1',
                                                                children: [
                                                                  e.jsx('button', {
                                                                    onClick: () => {
                                                                      (U(i.id),
                                                                        O(i.name),
                                                                        E(i.ocrText),
                                                                        C.success(
                                                                          `Loaded: ${i.name}`
                                                                        ));
                                                                    },
                                                                    className:
                                                                      'font-extrabold text-[12.5px] text-slate-800 dark:text-slate-200 block truncate whitespace-nowrap hover:text-indigo-500 hover:underline text-left w-full',
                                                                    title: i.name,
                                                                    children: i.name,
                                                                  }),
                                                                  e.jsx('span', {
                                                                    className:
                                                                      'text-[9.5px] font-semibold text-slate-455 uppercase block mt-0.5 tracking-wider truncate whitespace-nowrap',
                                                                    children: $,
                                                                  }),
                                                                ],
                                                              }),
                                                            ],
                                                          }),
                                                        }),
                                                        e.jsx('div', {
                                                          className: 'px-4 text-left min-w-0',
                                                          children: e.jsx('span', {
                                                            className:
                                                              'px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-500 text-[8px] font-black uppercase tracking-wider truncate whitespace-nowrap',
                                                            children: $.split(' ')[0],
                                                          }),
                                                        }),
                                                        e.jsx('div', {
                                                          className: 'px-4 min-w-0',
                                                          children: e.jsxs('span', {
                                                            className:
                                                              'px-2 py-0.5 bg-slate-100 dark:bg-zinc-800/80 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-zinc-700/50 rounded-md text-[9px] font-black uppercase truncate whitespace-nowrap',
                                                            children: ['Version ', u],
                                                          }),
                                                        }),
                                                        e.jsx('div', {
                                                          className: 'px-4 text-center min-w-0',
                                                          children: e.jsx('span', {
                                                            className:
                                                              'px-2 py-0.5 rounded-full bg-slate-500/10 text-slate-600 dark:text-slate-355 text-[9px] font-black truncate whitespace-nowrap',
                                                            children: f,
                                                          }),
                                                        }),
                                                        e.jsx('div', {
                                                          className:
                                                            'px-4 text-right font-mono font-bold text-slate-500 dark:text-slate-400 truncate whitespace-nowrap',
                                                          children: R,
                                                        }),
                                                        e.jsx('div', {
                                                          className: 'px-4 min-w-0',
                                                          children: e.jsxs('div', {
                                                            className:
                                                              'flex items-center gap-1.5 min-w-0',
                                                            children: [
                                                              e.jsx('div', {
                                                                className:
                                                                  'w-5 h-5 rounded-full bg-indigo-500 text-white flex items-center justify-center text-[8.5px] font-black shrink-0 shadow-sm shadow-indigo-500/10 select-none',
                                                                children: j,
                                                              }),
                                                              e.jsx('span', {
                                                                className:
                                                                  'text-slate-600 dark:text-slate-350 font-bold truncate whitespace-nowrap',
                                                                children: w,
                                                              }),
                                                            ],
                                                          }),
                                                        }),
                                                        e.jsx('div', {
                                                          className:
                                                            'px-4 font-bold text-slate-455 truncate whitespace-nowrap',
                                                          children: N,
                                                        }),
                                                        e.jsx('div', {
                                                          className: 'px-4 min-w-0',
                                                          children: e.jsx('span', {
                                                            className:
                                                              'px-2.5 py-1.5 rounded-full text-[8px] font-black uppercase bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 tracking-wider truncate whitespace-nowrap',
                                                            children: 'READY',
                                                          }),
                                                        }),
                                                        e.jsx('div', {
                                                          className: 'px-4 min-w-0',
                                                          children: e.jsx('span', {
                                                            className: `inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[8px] font-black uppercase tracking-wider truncate whitespace-nowrap ${c ? 'bg-indigo-500/10 text-indigo-500 border border-indigo-500/20' : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'}`,
                                                            children: c
                                                              ? e.jsxs(e.Fragment, {
                                                                  children: [
                                                                    e.jsx('span', {
                                                                      children: '🧠',
                                                                    }),
                                                                    e.jsx('span', {
                                                                      children: 'Completed',
                                                                    }),
                                                                  ],
                                                                })
                                                              : e.jsxs(e.Fragment, {
                                                                  children: [
                                                                    e.jsx('span', {
                                                                      children: '⏳',
                                                                    }),
                                                                    e.jsx('span', {
                                                                      children: 'Pending',
                                                                    }),
                                                                  ],
                                                                }),
                                                          }),
                                                        }),
                                                        e.jsx('div', {
                                                          className: 'px-4 min-w-0',
                                                          children: e.jsx('span', {
                                                            className: `px-2.5 py-1.5 rounded-full text-[8.5px] font-black uppercase border tracking-wider text-center block w-max truncate whitespace-nowrap ${P.riskScore > 60 ? 'bg-red-500/10 text-red-500 border-red-500/20' : P.riskScore > 30 ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'}`,
                                                            children:
                                                              P.riskScore !== '--'
                                                                ? `${P.riskScore}% Risk`
                                                                : 'Pending',
                                                          }),
                                                        }),
                                                        e.jsx('div', {
                                                          className: 'px-4 text-right pr-6',
                                                          children: e.jsxs('div', {
                                                            className:
                                                              'flex items-center justify-end gap-1.5',
                                                            children: [
                                                              e.jsx('button', {
                                                                onClick: () => {
                                                                  (U(i.id),
                                                                    O(i.name),
                                                                    E(i.ocrText),
                                                                    C.success(`Loaded: ${i.name}`));
                                                                },
                                                                className:
                                                                  'w-[34px] h-[34px] flex items-center justify-center rounded-xl bg-slate-500/5 hover:bg-slate-500/15 text-slate-500 hover:text-indigo-500 border border-slate-200/40 dark:border-zinc-800 transition-all',
                                                                title: 'View Document',
                                                                children: e.jsx(Nt, { size: 13 }),
                                                              }),
                                                              e.jsx('button', {
                                                                onClick: () => {
                                                                  (U(i.id),
                                                                    O(i.name),
                                                                    E(i.ocrText),
                                                                    Xe());
                                                                },
                                                                className:
                                                                  'w-[34px] h-[34px] flex items-center justify-center rounded-xl bg-indigo-500/5 hover:bg-indigo-500/15 text-indigo-500 hover:bg-indigo-650 hover:text-white border border-indigo-500/20 transition-all',
                                                                title: 'Start Audit',
                                                                children: e.jsx(cs, { size: 13 }),
                                                              }),
                                                              e.jsx('button', {
                                                                onClick: () => {
                                                                  U(i.id);
                                                                  const L =
                                                                    document.getElementById(
                                                                      'contract-upload-input'
                                                                    );
                                                                  L && L.click();
                                                                },
                                                                className:
                                                                  'w-[34px] h-[34px] flex items-center justify-center rounded-xl bg-amber-500/5 hover:bg-amber-500/15 text-amber-500 hover:text-white hover:bg-amber-500/80 border border-amber-500/20 transition-all',
                                                                title: 'Replace Document',
                                                                children: e.jsx(vt, { size: 13 }),
                                                              }),
                                                              e.jsx('button', {
                                                                onClick: () => Ys(i),
                                                                className:
                                                                  'w-[34px] h-[34px] flex items-center justify-center rounded-xl bg-slate-500/5 hover:bg-slate-500/15 text-slate-500 hover:text-indigo-500 border border-slate-200/40 dark:border-zinc-800 transition-all',
                                                                title: 'Download Doc',
                                                                children: e.jsx(_a, { size: 13 }),
                                                              }),
                                                              e.jsx('button', {
                                                                onClick: () => wt(i.id),
                                                                className:
                                                                  'w-[34px] h-[34px] flex items-center justify-center rounded-xl bg-red-500/5 hover:bg-red-500/15 text-red-500 hover:text-white hover:bg-red-500/80 border border-red-500/20 transition-all',
                                                                title: 'Delete Document',
                                                                children: e.jsx(ds, { size: 13 }),
                                                              }),
                                                            ],
                                                          }),
                                                        }),
                                                      ],
                                                    },
                                                    i.id
                                                  );
                                                }),
                                              }),
                                            ],
                                          }),
                                        }),
                                        e.jsx('div', {
                                          className: 'block xl:hidden space-y-4',
                                          children: p.map(i => {
                                            var H, J, te, ge, Ne, se, ne;
                                            const u =
                                                Y.filter(L => {
                                                  var h;
                                                  return (h = L.note) == null
                                                    ? void 0
                                                    : h.includes(i.name);
                                                }).length || 1,
                                              x = _.filter(L => {
                                                var h;
                                                return (h = L.details) == null
                                                  ? void 0
                                                  : h.includes(i.name);
                                              }),
                                              w =
                                                x.length > 0
                                                  ? x[x.length - 1].editedBy.split(' (')[0]
                                                  : 'Admin Ji',
                                              j = w.charAt(0).toUpperCase();
                                            let N = i.uploadDate || 'N/A';
                                            try {
                                              if (N.includes('/')) {
                                                const L = N.split('/'),
                                                  h = [
                                                    'Jan',
                                                    'Feb',
                                                    'Mar',
                                                    'Apr',
                                                    'May',
                                                    'Jun',
                                                    'Jul',
                                                    'Aug',
                                                    'Sep',
                                                    'Oct',
                                                    'Nov',
                                                    'Dec',
                                                  ],
                                                  re = parseInt(L[1], 10),
                                                  T = parseInt(L[0], 10) - 1,
                                                  b = L[2];
                                                !isNaN(re) &&
                                                  !isNaN(T) &&
                                                  T >= 0 &&
                                                  T < 12 &&
                                                  (N = `${re < 10 ? '0' + re : re} ${h[T]} ${b}`);
                                              }
                                            } catch (L) {
                                              console.error(L);
                                            }
                                            const z = ee === i.id,
                                              R = i.size
                                                ? `${(i.size / 1024).toFixed(1)} MB`
                                                : '1.2 MB',
                                              f = i.pages || 1;
                                            let $ = 'Employment Contract';
                                            ((H = i.name) != null &&
                                              H.toLowerCase().includes('nda')) ||
                                            ((J = i.name) != null &&
                                              J.toLowerCase().includes('disclosure'))
                                              ? ($ = 'NDA Agreement')
                                              : ((te = i.name) != null &&
                                                    te.toLowerCase().includes('lease')) ||
                                                  ((ge = i.name) != null &&
                                                    ge.toLowerCase().includes('rent'))
                                                ? ($ = 'Lease Deed')
                                                : (Ne = i.name) != null &&
                                                    Ne.toLowerCase().includes('vendor')
                                                  ? ($ = 'Vendor Agreement')
                                                  : (((se = i.name) != null &&
                                                      se.toLowerCase().includes('service')) ||
                                                      ((ne = i.name) != null &&
                                                        ne.toLowerCase().includes('msa'))) &&
                                                    ($ = 'Master Service Agreement');
                                            const D = Le.includes(i.id);
                                            return e.jsxs(
                                              'div',
                                              {
                                                className: `p-4 border rounded-2xl space-y-3.5 transition-all ${z ? 'border-indigo-500 bg-indigo-50/5' : k ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`,
                                                children: [
                                                  e.jsxs('div', {
                                                    className:
                                                      'flex items-start justify-between gap-3',
                                                    children: [
                                                      e.jsxs('div', {
                                                        className: 'flex items-center gap-2',
                                                        children: [
                                                          e.jsx('input', {
                                                            type: 'checkbox',
                                                            className:
                                                              'rounded border-slate-300 text-indigo-650 focus:ring-indigo-500 cursor-pointer w-3.5 h-3.5',
                                                            checked: D,
                                                            onChange: () => y(i.id),
                                                          }),
                                                          e.jsxs('div', {
                                                            className: 'min-w-0',
                                                            children: [
                                                              e.jsx('button', {
                                                                onClick: () => {
                                                                  (U(i.id),
                                                                    O(i.name),
                                                                    E(i.ocrText),
                                                                    C.success(`Loaded: ${i.name}`));
                                                                },
                                                                className:
                                                                  'font-extrabold text-xs text-slate-800 dark:text-slate-200 truncate hover:text-indigo-500 hover:underline text-left block w-full',
                                                                children: i.name,
                                                              }),
                                                              e.jsx('span', {
                                                                className:
                                                                  'text-[8.5px] font-black text-slate-400 uppercase tracking-wider',
                                                                children: $,
                                                              }),
                                                            ],
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsx('span', {
                                                        className:
                                                          'px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-500 text-[8px] font-black uppercase',
                                                        children: $.split(' ')[0],
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsxs('div', {
                                                    className:
                                                      'grid grid-cols-2 gap-2 text-[9px] font-semibold text-slate-455 uppercase border-y border-slate-100 dark:border-zinc-800 py-2',
                                                    children: [
                                                      e.jsxs('div', {
                                                        children: [
                                                          'Version:',
                                                          ' ',
                                                          e.jsxs('span', {
                                                            className:
                                                              'font-black text-slate-700 dark:text-slate-300',
                                                            children: ['V', u],
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsxs('div', {
                                                        children: [
                                                          'Pages:',
                                                          ' ',
                                                          e.jsx('span', {
                                                            className:
                                                              'font-black text-slate-700 dark:text-slate-300',
                                                            children: f,
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsxs('div', {
                                                        children: [
                                                          'Size:',
                                                          ' ',
                                                          e.jsx('span', {
                                                            className:
                                                              'font-black text-slate-700 dark:text-slate-300',
                                                            children: R,
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsxs('div', {
                                                        children: [
                                                          'Date:',
                                                          ' ',
                                                          e.jsx('span', {
                                                            className:
                                                              'font-black text-slate-700 dark:text-slate-300',
                                                            children: N,
                                                          }),
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsxs('div', {
                                                    className:
                                                      'flex flex-wrap items-center gap-2 text-[8px] font-black uppercase',
                                                    children: [
                                                      e.jsx('span', {
                                                        className:
                                                          'px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20',
                                                        children: 'READY',
                                                      }),
                                                      e.jsx('span', {
                                                        className: `inline-flex items-center gap-1 px-2.5 py-1 rounded-full ${c ? 'bg-indigo-500/10 text-indigo-500 border border-indigo-500/20' : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'}`,
                                                        children: c ? '🧠 Completed' : '⏳ Pending',
                                                      }),
                                                      e.jsx('span', {
                                                        className: `px-2.5 py-1 rounded-full border ${P.riskScore > 60 ? 'bg-red-500/10 text-red-500 border-red-500/20' : P.riskScore > 30 ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'}`,
                                                        children:
                                                          P.riskScore !== '--'
                                                            ? `${P.riskScore}% Risk`
                                                            : 'Pending',
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsxs('div', {
                                                    className:
                                                      'flex items-center justify-between pt-2 border-t border-slate-100 dark:border-zinc-800',
                                                    children: [
                                                      e.jsxs('div', {
                                                        className: 'flex items-center gap-1',
                                                        children: [
                                                          e.jsx('div', {
                                                            className:
                                                              'w-5 h-5 rounded-full bg-indigo-500 text-white flex items-center justify-center text-[8.5px] font-black uppercase',
                                                            children: j,
                                                          }),
                                                          e.jsx('span', {
                                                            className:
                                                              'text-[10px] text-slate-500 font-bold',
                                                            children: w,
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsxs('div', {
                                                        className: 'flex items-center gap-1.5',
                                                        children: [
                                                          e.jsx('button', {
                                                            onClick: () => {
                                                              (U(i.id),
                                                                O(i.name),
                                                                E(i.ocrText),
                                                                C.success(`Loaded: ${i.name}`));
                                                            },
                                                            className:
                                                              'w-[30px] h-[30px] flex items-center justify-center rounded-lg bg-slate-500/5 text-slate-500 hover:text-indigo-500 transition-colors',
                                                            title: 'View',
                                                            children: e.jsx(Nt, { size: 12 }),
                                                          }),
                                                          e.jsx('button', {
                                                            onClick: () => {
                                                              (U(i.id),
                                                                O(i.name),
                                                                E(i.ocrText),
                                                                Xe());
                                                            },
                                                            className:
                                                              'w-[30px] h-[30px] flex items-center justify-center rounded-lg bg-indigo-500/5 text-indigo-500 hover:bg-indigo-655 hover:text-white transition-colors',
                                                            title: 'Analyze',
                                                            children: e.jsx(cs, { size: 12 }),
                                                          }),
                                                          e.jsx('button', {
                                                            onClick: () => {
                                                              U(i.id);
                                                              const L =
                                                                document.getElementById(
                                                                  'contract-upload-input'
                                                                );
                                                              L && L.click();
                                                            },
                                                            className:
                                                              'w-[30px] h-[30px] flex items-center justify-center rounded-lg bg-amber-500/5 text-amber-500 hover:bg-amber-500/80 hover:text-white transition-colors',
                                                            title: 'Replace',
                                                            children: e.jsx(vt, { size: 12 }),
                                                          }),
                                                          e.jsx('button', {
                                                            onClick: () => Ys(i),
                                                            className:
                                                              'w-[30px] h-[30px] flex items-center justify-center rounded-lg bg-slate-500/5 text-slate-500 hover:text-indigo-500 transition-colors',
                                                            title: 'Download',
                                                            children: e.jsx(_a, { size: 12 }),
                                                          }),
                                                          e.jsx('button', {
                                                            onClick: () => wt(i.id),
                                                            className:
                                                              'w-[30px] h-[30px] flex items-center justify-center rounded-lg bg-red-500/5 text-red-500 hover:bg-red-500/80 hover:text-white transition-colors',
                                                            title: 'Delete',
                                                            children: e.jsx(ds, { size: 12 }),
                                                          }),
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              },
                                              i.id
                                            );
                                          }),
                                        }),
                                      ],
                                    }),
                                a > 0 &&
                                  e.jsxs('div', {
                                    className:
                                      'flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-3 border-t border-slate-100 dark:border-zinc-800 text-[10px] font-black text-slate-400 uppercase select-none',
                                    children: [
                                      e.jsxs('span', {
                                        children: [
                                          'Showing ',
                                          r + 1,
                                          '–',
                                          g,
                                          ' of ',
                                          a,
                                          ' Contracts',
                                        ],
                                      }),
                                      e.jsxs('div', {
                                        className: 'flex items-center gap-1.5 self-end',
                                        children: [
                                          e.jsx('button', {
                                            onClick: () => Re(i => Math.max(i - 1, 1)),
                                            disabled: o === 1,
                                            className:
                                              'px-3 py-1.5 rounded-lg border border-slate-250 dark:border-zinc-850 bg-white/20 dark:bg-black/10 hover:bg-slate-500/5 disabled:opacity-40 transition-colors uppercase text-[9px]',
                                            children: 'Previous',
                                          }),
                                          e.jsx('div', {
                                            className: 'flex items-center gap-1',
                                            children: Array.from({ length: l }).map((i, u) =>
                                              e.jsx(
                                                'button',
                                                {
                                                  onClick: () => Re(u + 1),
                                                  className: `w-6 h-6 rounded-lg text-[9px] font-black uppercase transition-all ${o === u + 1 ? 'bg-indigo-650 text-white' : 'bg-slate-500/5 hover:bg-slate-500/15 text-slate-500'}`,
                                                  children: u + 1,
                                                },
                                                u
                                              )
                                            ),
                                          }),
                                          e.jsx('button', {
                                            onClick: () => Re(i => Math.min(i + 1, l)),
                                            disabled: o === l,
                                            className:
                                              'px-3 py-1.5 rounded-lg border border-slate-250 dark:border-zinc-850 bg-white/20 dark:bg-black/10 hover:bg-slate-500/5 disabled:opacity-40 transition-colors uppercase text-[9px]',
                                            children: 'Next',
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                              ],
                            });
                          })(),
                        e.jsx('div', { id: 'section-live-progress' }),
                        B &&
                          (() => {
                            const t = {
                                summary: {
                                  name: 'Executive Review',
                                  color: 'text-indigo-500',
                                  bg: 'bg-indigo-500/10',
                                  pillars: [
                                    'OCR Complete',
                                    'Clause Parse',
                                    'Risk Analysis',
                                    'Legal Opinion',
                                    'AI Verdict',
                                  ],
                                },
                                heatmap: {
                                  name: 'Risk Scan',
                                  color: 'text-red-500',
                                  bg: 'bg-red-500/10',
                                  pillars: [
                                    'OCR Complete',
                                    'Risk Detection',
                                    'Heatmap Build',
                                    'Severity Score',
                                    'Vector Map',
                                  ],
                                },
                                clauses: {
                                  name: 'Clause Intelligence',
                                  color: 'text-violet-500',
                                  bg: 'bg-violet-500/10',
                                  pillars: [
                                    'OCR Complete',
                                    'Clause Detect',
                                    'Category Match',
                                    'Gap Analysis',
                                    'Standards Check',
                                  ],
                                },
                                compliance: {
                                  name: 'Compliance Review',
                                  color: 'text-emerald-500',
                                  bg: 'bg-emerald-500/10',
                                  pillars: [
                                    'OCR Complete',
                                    'Act Mapping',
                                    'DPDP Check',
                                    'Labour Law',
                                    'Status Report',
                                  ],
                                },
                                negotiation: {
                                  name: 'Negotiation Strategy',
                                  color: 'text-amber-500',
                                  bg: 'bg-amber-500/10',
                                  pillars: [
                                    'OCR Complete',
                                    'Priority Sort',
                                    'Fallback Draft',
                                    'Leverage Map',
                                    'Wording Build',
                                  ],
                                },
                                redraft: {
                                  name: 'Redraft Review',
                                  color: 'text-pink-500',
                                  bg: 'bg-pink-500/10',
                                  pillars: [
                                    'OCR Complete',
                                    'Clause Parse',
                                    'Redraft Build',
                                    'Plain English',
                                    'Compare Layout',
                                  ],
                                },
                              },
                              s = t[F] || t.summary,
                              a = Ga || 'OCR Scanning Document...',
                              l = a.split(' ')[0].toLowerCase(),
                              o = s.pillars.findIndex(p => p.split(' ')[0].toLowerCase() === l),
                              r =
                                o >= 0
                                  ? o
                                  : s.pillars.findIndex(p =>
                                      a.toLowerCase().includes(p.split(' ')[0].toLowerCase())
                                    ),
                              g = Math.max(
                                10,
                                r >= 0 ? Math.round(((r + 1) / s.pillars.length) * 100) : 15
                              );
                            return e.jsxs('div', {
                              className: `border rounded-2xl p-4 sm:p-5 shadow-sm space-y-4 ${k ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'} border-l-4 ${F === 'heatmap' ? 'border-l-red-500' : F === 'clauses' ? 'border-l-violet-500' : F === 'compliance' ? 'border-l-emerald-500' : F === 'negotiation' ? 'border-l-amber-500' : F === 'redraft' ? 'border-l-pink-500' : 'border-l-indigo-500'}`,
                              children: [
                                e.jsxs('div', {
                                  className: 'flex items-center justify-between',
                                  children: [
                                    e.jsxs('div', {
                                      className: 'flex items-center gap-2',
                                      children: [
                                        e.jsx('span', {
                                          className: `w-1.5 h-1.5 rounded-full animate-pulse ${F === 'heatmap' ? 'bg-red-500' : F === 'clauses' ? 'bg-violet-500' : F === 'compliance' ? 'bg-emerald-500' : F === 'negotiation' ? 'bg-amber-500' : F === 'redraft' ? 'bg-pink-500' : 'bg-indigo-500'}`,
                                        }),
                                        e.jsxs('span', {
                                          className: `text-[10px] font-black uppercase tracking-wider ${s.color}`,
                                          children: [s.name, ' · AI Processing'],
                                        }),
                                      ],
                                    }),
                                    e.jsx('span', {
                                      className: `px-2 py-0.5 rounded text-[9px] font-black uppercase animate-pulse ${s.bg} ${s.color}`,
                                      children: a,
                                    }),
                                  ],
                                }),
                                e.jsx('div', {
                                  className:
                                    'w-full bg-slate-100 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden',
                                  children: e.jsx('div', {
                                    className: `h-full rounded-full transition-all duration-1000 ${F === 'heatmap' ? 'bg-red-500' : F === 'clauses' ? 'bg-violet-500' : F === 'compliance' ? 'bg-emerald-500' : F === 'negotiation' ? 'bg-amber-500' : F === 'redraft' ? 'bg-pink-500' : 'bg-indigo-500'}`,
                                    style: { width: `${g}%` },
                                  }),
                                }),
                                e.jsx('div', {
                                  className: 'grid grid-cols-5 gap-2',
                                  children: s.pillars.map((p, v) => {
                                    const m = o >= v,
                                      y = o === v;
                                    return e.jsxs(
                                      'div',
                                      {
                                        className: `text-center text-[8px] font-extrabold uppercase tracking-wider px-1 py-1.5 rounded-lg transition-all ${m ? `${s.bg} ${s.color} ${y ? 'animate-pulse' : ''}` : 'text-slate-400 dark:text-slate-600'}`,
                                        children: [m && !y ? '✓ ' : '', p],
                                      },
                                      p
                                    );
                                  }),
                                }),
                              ],
                            });
                          })(),
                        !B &&
                          ms &&
                          !c &&
                          e.jsxs('div', {
                            className: `border rounded-2xl p-4 sm:p-5 shadow-sm space-y-3 border-l-4 border-l-red-500 ${k ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`,
                            children: [
                              e.jsxs('div', {
                                className: 'flex items-center gap-2',
                                children: [
                                  e.jsx('span', {
                                    className: 'w-2 h-2 rounded-full bg-red-500 shrink-0',
                                  }),
                                  e.jsx('span', {
                                    className:
                                      'text-[10px] font-black uppercase tracking-wider text-red-500',
                                    children: 'Report Generation Failed',
                                  }),
                                ],
                              }),
                              e.jsxs('p', {
                                className: `text-xs font-semibold ${k ? 'text-slate-300' : 'text-slate-700'}`,
                                children: [e.jsx('strong', { children: 'Reason:' }), ' ', ms],
                              }),
                              e.jsxs('div', {
                                className: 'flex gap-2 flex-wrap',
                                children: [
                                  e.jsx('button', {
                                    onClick: () => Xe(),
                                    className:
                                      'px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all',
                                    children: '↩ Retry Analysis',
                                  }),
                                  e.jsx('button', {
                                    onClick: () => St(null),
                                    className: `px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${k ? 'bg-zinc-800 text-slate-400 hover:bg-zinc-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`,
                                    children: 'Dismiss',
                                  }),
                                ],
                              }),
                            ],
                          }),
                        I.length > 0 &&
                          e.jsxs('div', {
                            className:
                              'flex flex-wrap items-center justify-between gap-2 p-2.5 sm:p-3 bg-slate-500/5 border border-slate-200/40 dark:border-zinc-800 rounded-2xl',
                            children: [
                              e.jsx('span', {
                                className:
                                  'text-[10px] font-black uppercase text-indigo-500 tracking-wider hidden sm:block',
                                children: 'Analysis Controls',
                              }),
                              e.jsxs('div', {
                                className: 'flex items-center gap-1 flex-wrap',
                                children: [
                                  e.jsx('button', {
                                    onClick: Li,
                                    disabled: !c,
                                    className: `p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-500 hover:text-indigo-650 transition-colors disabled:opacity-40 ${k ? 'hover:bg-zinc-800' : 'hover:bg-slate-100'}`,
                                    title: 'Share Summary',
                                    children: e.jsx(tn, { size: 14 }),
                                  }),
                                  e.jsx('button', {
                                    onClick: zi,
                                    disabled: !c,
                                    className: `p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg transition-colors disabled:opacity-40 ${gs ? 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/20' : 'text-slate-500'} ${k ? 'hover:bg-zinc-800' : 'hover:bg-slate-100'}`,
                                    title: 'Read Aloud',
                                    children: e.jsx(Va, { size: 14 }),
                                  }),
                                  e.jsx('button', {
                                    onClick: $i,
                                    disabled: !c,
                                    className: `p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-indigo-600 hover:text-indigo-750 transition-colors disabled:opacity-40 ${k ? 'hover:bg-zinc-800' : 'hover:bg-slate-100'}`,
                                    title: 'Print PDF',
                                    children: e.jsx(sn, { size: 14 }),
                                  }),
                                  e.jsx('button', {
                                    onClick: Ii,
                                    disabled: !c,
                                    className: `p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-emerald-600 hover:text-emerald-700 transition-colors disabled:opacity-40 ${k ? 'hover:bg-zinc-800' : 'hover:bg-slate-100'}`,
                                    title: 'Download Report',
                                    children: e.jsx(an, { size: 14 }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        I.length > 0 &&
                          e.jsxs('div', {
                            id: 'section-summary',
                            className: `border rounded-2xl p-4 sm:p-5 shadow-sm space-y-4 ${k ? 'bg-slate-900/40' : 'bg-white'} ${Me('summary')}`,
                            children: [
                              e.jsxs('button', {
                                onClick: () => Pe('summary'),
                                className:
                                  'w-full flex items-center justify-between text-left font-black text-xs uppercase tracking-wider text-indigo-500',
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2',
                                    children: [
                                      e.jsx(nn, { size: 14 }),
                                      e.jsx('span', { children: 'Executive Summary & Opinion' }),
                                      _e('summary', 'Executive Opinion'),
                                    ],
                                  }),
                                  ie.summary ? e.jsx(Te, { size: 14 }) : e.jsx(Ue, { size: 14 }),
                                ],
                              }),
                              !ie.summary &&
                                (c
                                  ? e.jsxs('div', {
                                      className:
                                        'space-y-4 pt-2 border-t border-slate-100 dark:border-zinc-800 text-[10.5px]',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'grid grid-cols-2 sm:grid-cols-4 gap-3',
                                          children: [
                                            e.jsxs('div', {
                                              className:
                                                'p-2.5 bg-slate-500/5 rounded-xl border border-slate-200/40 dark:border-zinc-800/40 space-y-0.5',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase font-black text-slate-400 tracking-wider',
                                                  children: 'Overall Legal Risk',
                                                }),
                                                e.jsx('p', {
                                                  className:
                                                    'text-slate-800 dark:text-slate-250 font-extrabold',
                                                  children:
                                                    ((Xs = c.stats) == null
                                                      ? void 0
                                                      : Xs.reviewStatus) ||
                                                    ((Qs = c.finalOpinion) == null
                                                      ? void 0
                                                      : Qs.status) ||
                                                    'Assessment Pending',
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'p-2.5 bg-red-500/5 rounded-xl border border-red-500/10 space-y-0.5',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase font-black text-red-500 tracking-wider',
                                                  children: 'Risk Score',
                                                }),
                                                e.jsx('p', {
                                                  className: 'text-red-500 font-extrabold text-xs',
                                                  children: (() => {
                                                    var a;
                                                    const t =
                                                      ((a = c.stats) == null
                                                        ? void 0
                                                        : a.riskScore) ?? P.riskScore;
                                                    if (t == null) return '--';
                                                    const s = String(t).trim();
                                                    return s.includes('%') || s.includes('/')
                                                      ? s
                                                      : `${s}%`;
                                                  })(),
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'p-2.5 bg-slate-500/5 rounded-xl border border-slate-200/40 dark:border-zinc-800/40 space-y-0.5',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase font-black text-slate-400 tracking-wider',
                                                  children: 'Estimated Review Accuracy',
                                                }),
                                                e.jsxs('p', {
                                                  className: 'text-indigo-500 font-extrabold',
                                                  children: [
                                                    ((Zs = c.stats) == null
                                                      ? void 0
                                                      : Zs.confidenceRate) ?? P.confidenceRate,
                                                    '%',
                                                  ],
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'p-2.5 bg-slate-500/5 rounded-xl border border-slate-200/40 dark:border-zinc-800/40 space-y-0.5',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase font-black text-slate-400 tracking-wider',
                                                  children: 'Est. Review Time',
                                                }),
                                                e.jsx('p', {
                                                  className:
                                                    'text-slate-800 dark:text-slate-250 font-extrabold',
                                                  children:
                                                    ((ea = c.stats) == null
                                                      ? void 0
                                                      : ea.timeSaved) ?? P.timeSaved,
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className:
                                            'p-3 bg-slate-500/5 rounded-xl border border-slate-200/40 dark:border-zinc-800/40 flex flex-wrap items-center justify-between gap-3 text-[10px] font-black uppercase text-slate-400 select-none',
                                          children: [
                                            e.jsx('span', {
                                              className: 'tracking-wider',
                                              children: 'Risk Distribution:',
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'flex flex-wrap items-center gap-x-4 gap-y-1',
                                              children: [
                                                e.jsxs('span', {
                                                  className: 'flex items-center gap-1.5',
                                                  children: [
                                                    e.jsx('span', {
                                                      className: 'w-2.5 h-2.5 rounded bg-red-650',
                                                    }),
                                                    ' Critical:',
                                                    ' ',
                                                    ((ta = c.clauses) == null
                                                      ? void 0
                                                      : ta.filter(t => t.risk === 'Critical')
                                                          .length) ||
                                                      ((sa = c.stats) == null
                                                        ? void 0
                                                        : sa.highRiskClausesCount) ||
                                                      0,
                                                  ],
                                                }),
                                                e.jsxs('span', {
                                                  className: 'flex items-center gap-1.5',
                                                  children: [
                                                    e.jsx('span', {
                                                      className: 'w-2.5 h-2.5 rounded bg-red-400',
                                                    }),
                                                    ' High:',
                                                    ' ',
                                                    ((aa = c.clauses) == null
                                                      ? void 0
                                                      : aa.filter(t => t.risk === 'High').length) ||
                                                      0,
                                                  ],
                                                }),
                                                e.jsxs('span', {
                                                  className: 'flex items-center gap-1.5',
                                                  children: [
                                                    e.jsx('span', {
                                                      className: 'w-2.5 h-2.5 rounded bg-amber-550',
                                                    }),
                                                    ' Medium:',
                                                    ' ',
                                                    ((ia = c.clauses) == null
                                                      ? void 0
                                                      : ia.filter(t => t.risk === 'Medium')
                                                          .length) ||
                                                      ((na = c.stats) == null
                                                        ? void 0
                                                        : na.mediumRiskClausesCount) ||
                                                      0,
                                                  ],
                                                }),
                                                e.jsxs('span', {
                                                  className: 'flex items-center gap-1.5',
                                                  children: [
                                                    e.jsx('span', {
                                                      className:
                                                        'w-2.5 h-2.5 rounded bg-indigo-500',
                                                    }),
                                                    ' Low:',
                                                    ' ',
                                                    ((ra = c.clauses) == null
                                                      ? void 0
                                                      : ra.filter(t => t.risk === 'Low').length) ||
                                                      ((la = c.stats) == null
                                                        ? void 0
                                                        : la.lowRiskClausesCount) ||
                                                      0,
                                                  ],
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className:
                                            'p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10 space-y-2',
                                          children: [
                                            e.jsxs('div', {
                                              className: 'flex justify-between items-center',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase tracking-widest text-indigo-500 font-black',
                                                  children: 'Overall Recommendation Verdict',
                                                }),
                                                e.jsxs('span', {
                                                  className:
                                                    'px-2 py-0.5 rounded text-[8px] font-black bg-indigo-500/10 text-indigo-500',
                                                  children: [
                                                    'AI Confidence: ',
                                                    ((oa = c.stats) == null
                                                      ? void 0
                                                      : oa.confidenceRate) ?? '96',
                                                    '%',
                                                  ],
                                                }),
                                              ],
                                            }),
                                            e.jsx('h4', {
                                              className:
                                                'text-xs font-black text-slate-850 dark:text-slate-200',
                                              children:
                                                ((ca = c.finalOpinion) == null
                                                  ? void 0
                                                  : ca.status) ||
                                                ((da = c.stats) == null ? void 0 : da.reviewStatus),
                                            }),
                                            e.jsx('p', {
                                              className:
                                                'leading-relaxed text-slate-550 dark:text-slate-400 mt-1 font-semibold',
                                              children:
                                                qt ||
                                                ((pa = c.finalOpinion) == null
                                                  ? void 0
                                                  : pa.reasoning),
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'grid grid-cols-1 md:grid-cols-3 gap-4',
                                          children: [
                                            e.jsxs('div', {
                                              className:
                                                'p-3 bg-slate-500/5 rounded-xl border border-slate-200/40 dark:border-zinc-850 space-y-1.5',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase tracking-wider text-slate-400 font-black',
                                                  children: 'Contract Overview',
                                                }),
                                                e.jsxs('div', {
                                                  className: 'space-y-1 font-semibold',
                                                  children: [
                                                    e.jsxs('p', {
                                                      children: [
                                                        e.jsx('span', {
                                                          className: 'text-slate-400',
                                                          children: 'Classification:',
                                                        }),
                                                        ' ',
                                                        (xa = c.summary) == null
                                                          ? void 0
                                                          : xa.contractType,
                                                      ],
                                                    }),
                                                    e.jsxs('p', {
                                                      children: [
                                                        e.jsx('span', {
                                                          className: 'text-slate-400',
                                                          children: 'Duration:',
                                                        }),
                                                        ' ',
                                                        (ma = c.summary) == null
                                                          ? void 0
                                                          : ma.duration,
                                                      ],
                                                    }),
                                                    e.jsxs('p', {
                                                      children: [
                                                        e.jsx('span', {
                                                          className: 'text-slate-400',
                                                          children: 'Governing Law:',
                                                        }),
                                                        ' ',
                                                        (ua = c.summary) == null
                                                          ? void 0
                                                          : ua.governingLaw,
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'p-3 bg-slate-500/5 rounded-xl border border-slate-200/40 dark:border-zinc-850 space-y-1.5',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase tracking-wider text-slate-400 font-black',
                                                  children: 'Business Purpose',
                                                }),
                                                e.jsx('p', {
                                                  className:
                                                    'font-semibold leading-relaxed text-slate-655 dark:text-slate-350',
                                                  children:
                                                    ((ga = c.summary) == null
                                                      ? void 0
                                                      : ga.businessPurpose) ||
                                                    'The commercial object is SaaS licenses procurement and software services integration.',
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'p-3 bg-slate-500/5 rounded-xl border border-slate-200/40 dark:border-zinc-850 space-y-1.5',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase tracking-wider text-slate-400 font-black',
                                                  children: 'Key Parties',
                                                }),
                                                e.jsx('p', {
                                                  className:
                                                    'font-semibold leading-relaxed text-slate-655 dark:text-slate-350',
                                                  children:
                                                    ((ha = c.summary) == null
                                                      ? void 0
                                                      : ha.parties) ||
                                                    'Rajesh Sharma (Client), Amit Verma (Opposing Party)',
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'grid grid-cols-1 md:grid-cols-2 gap-4',
                                          children: [
                                            e.jsxs('div', {
                                              className:
                                                'p-3 bg-red-500/5 rounded-xl border border-red-500/10 space-y-1.5',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase tracking-wider text-red-500 font-black',
                                                  children: 'Top Legal & Financial Risks',
                                                }),
                                                e.jsxs('ul', {
                                                  className:
                                                    'list-disc pl-4 space-y-1 font-semibold text-slate-655 dark:text-slate-450',
                                                  children: [
                                                    (() => {
                                                      var s, a, l;
                                                      const t = [
                                                        ...(Array.isArray(
                                                          (s = c.executiveSummary) == null
                                                            ? void 0
                                                            : s.majorLegalRisks
                                                        )
                                                          ? c.executiveSummary.majorLegalRisks
                                                          : []),
                                                        ...(Array.isArray(
                                                          (a = c.executiveSummary) == null
                                                            ? void 0
                                                            : a.commercialRisks
                                                        )
                                                          ? c.executiveSummary.commercialRisks
                                                          : []),
                                                        ...(Array.isArray(
                                                          (l = c.executiveSummary) == null
                                                            ? void 0
                                                            : l.financialRisks
                                                        )
                                                          ? c.executiveSummary.financialRisks
                                                          : []),
                                                      ].slice(0, 4);
                                                      return t.length > 0
                                                        ? t.map((o, r) =>
                                                            e.jsx('li', { children: o }, r)
                                                          )
                                                        : e.jsx('li', {
                                                            children:
                                                              'No critical risks identified.',
                                                          });
                                                    })(),
                                                    !(
                                                      ((ba = c.executiveSummary) == null
                                                        ? void 0
                                                        : ba.majorLegalRisks) || []
                                                    ).length &&
                                                      e.jsx('li', {
                                                        children: 'No critical risks flags.',
                                                      }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10 space-y-1.5',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase tracking-wider text-emerald-500 font-black',
                                                  children: 'Top Commercial Opportunities',
                                                }),
                                                e.jsx('ul', {
                                                  className:
                                                    'list-disc pl-4 space-y-1 font-semibold text-slate-655 dark:text-slate-450',
                                                  children:
                                                    ((ya =
                                                      (fa = c.executiveSummary) == null
                                                        ? void 0
                                                        : fa.topOpportunities) == null
                                                      ? void 0
                                                      : ya.map((t, s) =>
                                                          e.jsx('li', { children: t }, s)
                                                        )) ||
                                                    [
                                                      'Favorable arbitration rules location',
                                                      'Standard termination notices duration option',
                                                      'Reciprocal confidentiality exclusions terms',
                                                    ].map((t, s) =>
                                                      e.jsx('li', { children: t }, s)
                                                    ),
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    })
                                  : B
                                    ? e.jsxs('div', {
                                        className:
                                          'space-y-3 pt-2 border-t border-slate-100 dark:border-zinc-800 animate-pulse',
                                        children: [
                                          e.jsx('div', {
                                            className: 'grid grid-cols-2 sm:grid-cols-4 gap-3',
                                            children: [1, 2, 3, 4].map(t =>
                                              e.jsx(
                                                'div',
                                                {
                                                  className:
                                                    'h-14 rounded-xl bg-slate-100 dark:bg-zinc-800',
                                                },
                                                t
                                              )
                                            ),
                                          }),
                                          e.jsx('div', {
                                            className:
                                              'h-20 rounded-xl bg-indigo-500/5 border border-indigo-500/10',
                                          }),
                                          e.jsx('div', {
                                            className: 'grid grid-cols-1 md:grid-cols-3 gap-4',
                                            children: [1, 2, 3].map(t =>
                                              e.jsx(
                                                'div',
                                                {
                                                  className:
                                                    'h-24 rounded-xl bg-slate-100 dark:bg-zinc-800',
                                                },
                                                t
                                              )
                                            ),
                                          }),
                                          e.jsx('div', {
                                            className: 'grid grid-cols-1 md:grid-cols-2 gap-4',
                                            children: [1, 2].map(t =>
                                              e.jsx(
                                                'div',
                                                {
                                                  className:
                                                    'h-28 rounded-xl bg-slate-100 dark:bg-zinc-800',
                                                },
                                                t
                                              )
                                            ),
                                          }),
                                          e.jsx('p', {
                                            className:
                                              'text-center text-[9px] text-indigo-500 font-black uppercase tracking-widest',
                                            children: 'Generating Executive Legal Opinion...',
                                          }),
                                        ],
                                      })
                                    : e.jsxs('div', {
                                        className:
                                          'py-6 text-center text-slate-400 font-semibold text-[10px] uppercase tracking-wider space-y-1',
                                        children: [
                                          e.jsx(rn, {
                                            size: 24,
                                            className: 'mx-auto mb-2 text-indigo-500 animate-pulse',
                                          }),
                                          e.jsx('span', {
                                            children:
                                              'Run AI Review to generate executive legal findings.',
                                          }),
                                        ],
                                      })),
                            ],
                          }),
                        I.length > 0 &&
                          e.jsxs('div', {
                            id: 'section-findings',
                            className: `border rounded-2xl p-4 sm:p-5 shadow-sm space-y-4 ${k ? 'bg-slate-900/40' : 'bg-white'} ${Me('heatmap')}`,
                            children: [
                              e.jsxs('button', {
                                onClick: () => Pe('findings'),
                                className:
                                  'w-full flex items-center justify-between text-left font-black text-xs uppercase tracking-wider text-indigo-500',
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2',
                                    children: [
                                      e.jsx(Da, { size: 14 }),
                                      e.jsxs('span', {
                                        children: [
                                          'AI Review Findings Summary (',
                                          Zt.reduce((t, s) => t + s.count, 0),
                                          ' Items)',
                                        ],
                                      }),
                                      _e('heatmap', 'Risk Findings'),
                                    ],
                                  }),
                                  ie.findings ? e.jsx(Te, { size: 14 }) : e.jsx(Ue, { size: 14 }),
                                ],
                              }),
                              !ie.findings &&
                                e.jsx('div', {
                                  className:
                                    'space-y-4 pt-2 border-t border-slate-100 dark:border-zinc-800',
                                  children: e.jsx('div', {
                                    className:
                                      'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4',
                                    children: Zt.map((t, s) =>
                                      e.jsxs(
                                        'div',
                                        {
                                          onClick: () => {
                                            let a = 'heatmap';
                                            (t.title.includes('Missing') ||
                                            t.title.includes('Unusual') ||
                                            t.title.includes('One-Sided')
                                              ? (a = 'clauses')
                                              : t.title.includes('Compliance') &&
                                                (a = 'compliance'),
                                              mt(l => ({
                                                ...l,
                                                [a === 'heatmap'
                                                  ? 'heatmap'
                                                  : a === 'clauses'
                                                    ? 'clauses'
                                                    : 'compliance']: !1,
                                              })),
                                              setTimeout(() => {
                                                const l = document.getElementById(`section-${a}`);
                                                l &&
                                                  l.scrollIntoView({
                                                    behavior: 'smooth',
                                                    block: 'start',
                                                  });
                                              }, 150));
                                          },
                                          className: `p-4 rounded-xl border flex flex-col justify-between space-y-3 cursor-pointer hover:shadow-md transition-all active:scale-[0.99] ${t.color}`,
                                          children: [
                                            e.jsxs('div', {
                                              className: 'flex items-center justify-between',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[9px] font-black uppercase tracking-wider',
                                                  children: t.title,
                                                }),
                                                e.jsxs('span', {
                                                  className:
                                                    'px-2 py-0.5 rounded text-[8px] font-black bg-white dark:bg-black/20',
                                                  children: [t.count, ' Items'],
                                                }),
                                              ],
                                            }),
                                            e.jsx('div', {
                                              className:
                                                'space-y-2 max-h-36 overflow-y-auto pr-1 custom-scrollbar text-[10px]',
                                              children:
                                                t.items.length > 0
                                                  ? t.items.map((a, l) =>
                                                      e.jsxs(
                                                        'div',
                                                        {
                                                          className:
                                                            'p-2 bg-white/20 dark:bg-black/10 rounded-lg space-y-1',
                                                          children: [
                                                            e.jsx('h5', {
                                                              className:
                                                                'font-extrabold text-[9px] uppercase',
                                                              children: a.name,
                                                            }),
                                                            e.jsx('p', {
                                                              className:
                                                                'opacity-90 font-medium text-slate-550 dark:text-slate-350',
                                                              children: a.desc,
                                                            }),
                                                            a.action &&
                                                              e.jsxs('p', {
                                                                className:
                                                                  'text-[8.5px] font-black text-indigo-650 mt-1',
                                                                children: ['Action: ', a.action],
                                                              }),
                                                          ],
                                                        },
                                                        l
                                                      )
                                                    )
                                                  : B
                                                    ? e.jsx('div', {
                                                        className: 'space-y-1.5 animate-pulse',
                                                        children: [1, 2, 3].map(a =>
                                                          e.jsx(
                                                            'div',
                                                            {
                                                              className:
                                                                'h-10 rounded-lg bg-white/30 dark:bg-black/20',
                                                            },
                                                            a
                                                          )
                                                        ),
                                                      })
                                                    : e.jsx('p', {
                                                        className:
                                                          'text-[9px] opacity-70 italic py-2 text-center',
                                                        children: 'No AI findings available yet.',
                                                      }),
                                            }),
                                          ],
                                        },
                                        s
                                      )
                                    ),
                                  }),
                                }),
                            ],
                          }),
                        I.length > 0 &&
                          e.jsxs('div', {
                            id: 'section-heatmap',
                            className: `border rounded-2xl p-4 sm:p-5 shadow-sm space-y-4 ${k ? 'bg-slate-900/40' : 'bg-white'} ${Me('heatmap')}`,
                            children: [
                              e.jsxs('button', {
                                onClick: () => Pe('heatmap'),
                                className:
                                  'w-full flex items-center justify-between text-left font-black text-xs uppercase tracking-wider text-indigo-500',
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2',
                                    children: [
                                      e.jsx(jt, { size: 14 }),
                                      e.jsx('span', {
                                        children: 'Risk Severity Matrix & Assessment',
                                      }),
                                      _e('heatmap', 'Risk Matrix'),
                                    ],
                                  }),
                                  ie.heatmap ? e.jsx(Te, { size: 14 }) : e.jsx(Ue, { size: 14 }),
                                ],
                              }),
                              !ie.heatmap &&
                                (c
                                  ? e.jsxs('div', {
                                      className:
                                        'space-y-6 pt-2 border-t border-slate-100 dark:border-zinc-800',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'space-y-4',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[9px] font-black text-slate-400 uppercase tracking-widest block',
                                              children: 'Risk Assessment Overview',
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'grid grid-cols-1 md:grid-cols-2 gap-3 text-[10.5px]',
                                              children: [
                                                e.jsxs('div', {
                                                  className:
                                                    'p-3 bg-red-500/5 rounded-xl border border-red-500/10',
                                                  children: [
                                                    e.jsx('h4', {
                                                      className:
                                                        'font-black text-red-500 uppercase tracking-wider text-[11px]',
                                                      children: 'Financial Risks',
                                                    }),
                                                    e.jsx('p', {
                                                      className:
                                                        'text-slate-500 mt-1 font-semibold',
                                                      children:
                                                        ((wa = c.financials) == null
                                                          ? void 0
                                                          : wa.summaryText) ||
                                                        'Penalties, late fees, and high compound interest exposures detected.',
                                                    }),
                                                  ],
                                                }),
                                                e.jsxs('div', {
                                                  className:
                                                    'p-3 bg-amber-500/5 rounded-xl border border-amber-500/10',
                                                  children: [
                                                    e.jsx('h4', {
                                                      className:
                                                        'font-black text-amber-500 uppercase tracking-wider text-[11px]',
                                                      children: 'Operational Risks',
                                                    }),
                                                    e.jsx('p', {
                                                      className:
                                                        'text-slate-500 mt-1 font-semibold',
                                                      children:
                                                        ((ka =
                                                          (va = c.executiveSummary) == null
                                                            ? void 0
                                                            : va.commercialRisks) == null
                                                          ? void 0
                                                          : ka.join(', ')) ||
                                                        'Service uptime liabilities and intellectual property transfer rules.',
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className:
                                            'border-t border-slate-100 dark:border-zinc-800 pt-4 mt-2',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-2',
                                              children: 'Detailed Risk Vectors Registry',
                                            }),
                                            e.jsx('div', {
                                              className: 'block md:hidden space-y-3',
                                              children: (c.clauses || []).map((t, s) => {
                                                var a, l;
                                                return e.jsxs(
                                                  'div',
                                                  {
                                                    className: `p-4 rounded-xl border space-y-2.5 text-[9.5px] ${k ? 'bg-zinc-950/40 border-zinc-800/80 text-white' : 'bg-slate-50/50 border-slate-200 text-slate-800'}`,
                                                    children: [
                                                      e.jsxs('div', {
                                                        className:
                                                          'flex items-start justify-between gap-2',
                                                        children: [
                                                          e.jsx('span', {
                                                            className:
                                                              'font-extrabold text-[11px] text-slate-800 dark:text-slate-100 leading-tight',
                                                            children: t.name,
                                                          }),
                                                          e.jsx('span', {
                                                            className: `px-1.5 py-0.5 rounded text-[8px] font-black uppercase shrink-0 ${t.risk === 'Critical' || t.risk === 'High' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'}`,
                                                            children: t.risk,
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsxs('div', {
                                                        className:
                                                          'grid grid-cols-3 gap-2 text-[9px] font-bold uppercase tracking-wider border-t border-b dark:border-white/5 py-1.5',
                                                        children: [
                                                          e.jsxs('div', {
                                                            children: [
                                                              e.jsx('span', {
                                                                className:
                                                                  'block text-[7.5px] text-slate-400 font-semibold lowercase',
                                                                children: 'Impact',
                                                              }),
                                                              e.jsx('span', {
                                                                className:
                                                                  'text-slate-700 dark:text-slate-350 font-extrabold',
                                                                children: t.legalImpact || 'Medium',
                                                              }),
                                                            ],
                                                          }),
                                                          e.jsxs('div', {
                                                            children: [
                                                              e.jsx('span', {
                                                                className:
                                                                  'block text-[7.5px] text-slate-400 font-semibold lowercase',
                                                                children: 'Severity',
                                                              }),
                                                              e.jsxs('span', {
                                                                className:
                                                                  'text-indigo-500 font-black',
                                                                children: [
                                                                  t.confidence || '94',
                                                                  '%',
                                                                ],
                                                              }),
                                                            ],
                                                          }),
                                                          e.jsxs('div', {
                                                            children: [
                                                              e.jsx('span', {
                                                                className:
                                                                  'block text-[7.5px] text-slate-400 font-semibold lowercase',
                                                                children: 'Governing Law',
                                                              }),
                                                              e.jsx('span', {
                                                                className:
                                                                  'text-slate-700 dark:text-slate-350 truncate block',
                                                                title:
                                                                  (a = t.indianLawMapping) == null
                                                                    ? void 0
                                                                    : a.actName,
                                                                children:
                                                                  ((l = t.indianLawMapping) == null
                                                                    ? void 0
                                                                    : l.actName) || 'ICA 1872',
                                                              }),
                                                            ],
                                                          }),
                                                        ],
                                                      }),
                                                      e.jsxs('div', {
                                                        className:
                                                          'text-[10px] text-slate-500 dark:text-slate-450 leading-relaxed',
                                                        children: [
                                                          e.jsx('span', {
                                                            className:
                                                              'font-bold text-slate-400 block text-[8px] uppercase tracking-wider mb-0.5',
                                                            children: 'Mitigation / Recommendation',
                                                          }),
                                                          t.suggestion ||
                                                            'Use balanced reciprocal indemnity.',
                                                        ],
                                                      }),
                                                    ],
                                                  },
                                                  s
                                                );
                                              }),
                                            }),
                                            e.jsx('div', {
                                              className:
                                                'hidden md:block overflow-x-auto custom-scrollbar',
                                              children: e.jsxs('table', {
                                                className:
                                                  'w-full text-left border-collapse text-[9.5px]',
                                                style: { minWidth: '700px' },
                                                children: [
                                                  e.jsx('thead', {
                                                    children: e.jsxs('tr', {
                                                      className:
                                                        'border-b border-slate-100 dark:border-zinc-800 text-[8px] uppercase tracking-widest text-slate-400',
                                                      children: [
                                                        e.jsx('th', {
                                                          className: 'py-2 px-3',
                                                          children: 'Affected Clause',
                                                        }),
                                                        e.jsx('th', {
                                                          className: 'py-2 px-3',
                                                          children: 'Likelihood',
                                                        }),
                                                        e.jsx('th', {
                                                          className: 'py-2 px-3',
                                                          children: 'Impact',
                                                        }),
                                                        e.jsx('th', {
                                                          className: 'py-2 px-3',
                                                          children: 'Severity',
                                                        }),
                                                        e.jsx('th', {
                                                          className: 'py-2 px-3',
                                                          children: 'Mitigation / Recommendation',
                                                        }),
                                                        e.jsx('th', {
                                                          className: 'py-2 px-3',
                                                          children: 'Applicable Law',
                                                        }),
                                                      ],
                                                    }),
                                                  }),
                                                  e.jsx('tbody', {
                                                    className:
                                                      'divide-y divide-slate-150 dark:divide-zinc-800',
                                                    children: (c.clauses || []).map((t, s) => {
                                                      var a;
                                                      return e.jsxs(
                                                        'tr',
                                                        {
                                                          className:
                                                            'hover:bg-slate-500/5 transition-colors',
                                                          children: [
                                                            e.jsx('td', {
                                                              className:
                                                                'py-2 px-3 font-bold text-slate-805 dark:text-slate-200',
                                                              children: t.name,
                                                            }),
                                                            e.jsx('td', {
                                                              className: 'py-2 px-3',
                                                              children: e.jsx('span', {
                                                                className: `px-1.5 py-0.5 rounded text-[8px] font-black uppercase ${t.risk === 'Critical' || t.risk === 'High' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'}`,
                                                                children: t.risk,
                                                              }),
                                                            }),
                                                            e.jsx('td', {
                                                              className:
                                                                'py-2 px-3 uppercase font-extrabold text-slate-705 dark:text-slate-300',
                                                              children: t.legalImpact || 'Medium',
                                                            }),
                                                            e.jsxs('td', {
                                                              className:
                                                                'py-2 px-3 font-extrabold text-indigo-500',
                                                              children: [t.confidence || '94', '%'],
                                                            }),
                                                            e.jsx('td', {
                                                              className:
                                                                'py-2 px-3 font-medium text-slate-500',
                                                              children:
                                                                t.suggestion ||
                                                                'Use balanced reciprocal indemnity.',
                                                            }),
                                                            e.jsx('td', {
                                                              className:
                                                                'py-2 px-3 font-extrabold text-slate-450',
                                                              children:
                                                                ((a = t.indianLawMapping) == null
                                                                  ? void 0
                                                                  : a.actName) ||
                                                                'Indian Contract Act 1872',
                                                            }),
                                                          ],
                                                        },
                                                        s
                                                      );
                                                    }),
                                                  }),
                                                ],
                                              }),
                                            }),
                                          ],
                                        }),
                                      ],
                                    })
                                  : B
                                    ? e.jsxs('div', {
                                        className:
                                          'space-y-4 pt-2 border-t border-slate-100 dark:border-zinc-800 animate-pulse',
                                        children: [
                                          e.jsxs('div', {
                                            className: 'grid grid-cols-1 md:grid-cols-2 gap-6',
                                            children: [
                                              e.jsx('div', {
                                                className:
                                                  'h-48 rounded-2xl bg-slate-100 dark:bg-zinc-800',
                                              }),
                                              e.jsx('div', {
                                                className: 'space-y-3',
                                                children: [1, 2].map(t =>
                                                  e.jsx(
                                                    'div',
                                                    {
                                                      className:
                                                        'h-20 rounded-xl bg-slate-100 dark:bg-zinc-800',
                                                    },
                                                    t
                                                  )
                                                ),
                                              }),
                                            ],
                                          }),
                                          e.jsx('div', {
                                            className:
                                              'h-32 rounded-xl bg-slate-100 dark:bg-zinc-800',
                                          }),
                                          e.jsx('p', {
                                            className:
                                              'text-center text-[9px] text-red-500 font-black uppercase tracking-widest',
                                            children: 'Calculating Risk Vectors...',
                                          }),
                                        ],
                                      })
                                    : e.jsxs('div', {
                                        className:
                                          'py-6 text-center text-slate-400 font-semibold text-[10px] uppercase tracking-wider space-y-1',
                                        children: [
                                          e.jsx(jt, {
                                            size: 24,
                                            className: 'mx-auto mb-2 text-amber-500 animate-pulse',
                                          }),
                                          e.jsx('span', {
                                            children: 'Likelihood severity matrix pending.',
                                          }),
                                          e.jsx('p', {
                                            className:
                                              'text-[9px] text-slate-400 font-medium lowercase',
                                            children:
                                              'Run the AI audit to display mapped risk parameters.',
                                          }),
                                        ],
                                      })),
                            ],
                          }),
                        I.length > 0 &&
                          e.jsxs('div', {
                            id: 'section-clauses',
                            className: `border rounded-2xl p-4 sm:p-5 shadow-sm space-y-4 ${k ? 'bg-slate-900/40' : 'bg-white'} ${Me('clauses')}`,
                            children: [
                              e.jsxs('button', {
                                onClick: () => Pe('clauses'),
                                className:
                                  'w-full flex items-center justify-between text-left font-black text-xs uppercase tracking-wider text-indigo-500',
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2',
                                    children: [
                                      e.jsx(Pa, { size: 14 }),
                                      e.jsxs('span', {
                                        children: [
                                          'Clause Intelligence & Extractions (',
                                          ((ja = c == null ? void 0 : c.clauses) == null
                                            ? void 0
                                            : ja.length) || 0,
                                          ' ',
                                          'Clauses Evaluated)',
                                        ],
                                      }),
                                      _e('clauses', 'Clause Intelligence'),
                                    ],
                                  }),
                                  ie.clauses ? e.jsx(Te, { size: 14 }) : e.jsx(Ue, { size: 14 }),
                                ],
                              }),
                              !ie.clauses &&
                                e.jsxs('div', {
                                  className:
                                    'space-y-3 pt-2 border-t border-slate-100 dark:border-zinc-800 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar',
                                  children: [
                                    B && !c
                                      ? e.jsxs('div', {
                                          className: 'space-y-3 animate-pulse',
                                          children: [
                                            [1, 2, 3, 4, 5, 6].map(t =>
                                              e.jsxs(
                                                'div',
                                                {
                                                  className:
                                                    'p-4 rounded-xl bg-slate-500/5 border border-slate-200/55 dark:border-zinc-800/80 space-y-2.5',
                                                  children: [
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex items-center justify-between',
                                                      children: [
                                                        e.jsx('div', {
                                                          className:
                                                            'h-4 w-32 rounded bg-slate-200 dark:bg-zinc-700',
                                                        }),
                                                        e.jsxs('div', {
                                                          className: 'flex gap-1.5',
                                                          children: [
                                                            e.jsx('div', {
                                                              className:
                                                                'h-4 w-20 rounded bg-slate-200 dark:bg-zinc-700',
                                                            }),
                                                            e.jsx('div', {
                                                              className:
                                                                'h-4 w-16 rounded bg-slate-200 dark:bg-zinc-700',
                                                            }),
                                                          ],
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsx('div', {
                                                      className:
                                                        'h-12 rounded-lg bg-slate-100 dark:bg-zinc-800',
                                                    }),
                                                    e.jsx('div', {
                                                      className:
                                                        'h-4 w-3/4 rounded bg-slate-100 dark:bg-zinc-800',
                                                    }),
                                                    e.jsx('div', {
                                                      className:
                                                        'h-10 rounded-lg bg-emerald-500/5 border border-emerald-500/10',
                                                    }),
                                                  ],
                                                },
                                                t
                                              )
                                            ),
                                            e.jsx('p', {
                                              className:
                                                'text-center text-[9px] text-violet-500 font-black uppercase tracking-widest py-2',
                                              children: 'Extracting & Classifying Clauses...',
                                            }),
                                          ],
                                        })
                                      : null,
                                    (!B || c) &&
                                      [
                                        'Payment Terms',
                                        'Termination',
                                        'Confidentiality',
                                        'Indemnity',
                                        'Force Majeure',
                                        'Arbitration',
                                        'Jurisdiction',
                                        'Dispute Resolution',
                                        'Notice',
                                        'Intellectual Property',
                                        'Data Privacy',
                                        'Non Compete',
                                        'Warranty',
                                        'Limitation of Liability',
                                        'Assignment',
                                        'Entire Agreement',
                                        'Renewal',
                                        'Default',
                                        'Penalty',
                                      ].map(s => {
                                        var i, u, x, w, j, N;
                                        const a =
                                            (i = c == null ? void 0 : c.clauses) == null
                                              ? void 0
                                              : i.find(
                                                  z =>
                                                    z.name
                                                      .toLowerCase()
                                                      .includes(s.toLowerCase()) ||
                                                    s.toLowerCase().includes(z.name.toLowerCase())
                                                ),
                                          l =
                                            (u = c == null ? void 0 : c.missingClauses) == null
                                              ? void 0
                                              : u.find(z => {
                                                  var R, f;
                                                  return (
                                                    ((R = z.name) == null
                                                      ? void 0
                                                      : R.toLowerCase().includes(
                                                          s.toLowerCase()
                                                        )) ||
                                                    ((f = z.clause) == null
                                                      ? void 0
                                                      : f.toLowerCase().includes(s.toLowerCase()))
                                                  );
                                                });
                                        let o = {
                                            text: 'Standard',
                                            color:
                                              'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20',
                                          },
                                          r = {
                                            text: 'Industry standard wording detected or clause operates under standard regulatory defaults.',
                                            explanation:
                                              'Evaluated compliant against standard commercial terms.',
                                          };
                                        if (!c)
                                          ((o = {
                                            text: 'Pending',
                                            color:
                                              'bg-slate-100 dark:bg-zinc-800 text-slate-500 border border-slate-200/20',
                                          }),
                                            (r = {
                                              text: 'Run analysis to extract contract clauses.',
                                              explanation:
                                                'Clause analysis will audit risk exposure parameters upon analysis trigger.',
                                              suggestion: '',
                                              comparison: '',
                                            }));
                                        else if (a) {
                                          const z = a.risk === 'High' || a.risk === 'Critical';
                                          ((o = {
                                            text: z ? 'Needs Review' : 'Safe',
                                            color: z
                                              ? 'bg-red-500 text-white'
                                              : 'bg-emerald-500 text-white',
                                          }),
                                            (r = {
                                              text: a.text,
                                              explanation: a.explanation,
                                              suggestion: a.suggestion,
                                              comparison:
                                                a.industryStandard ||
                                                'Standard commercial drafting deviation detected.',
                                            }));
                                        } else
                                          l &&
                                            ((o = {
                                              text: 'Missing',
                                              color: 'bg-amber-500 text-white animate-pulse',
                                            }),
                                            (r = {
                                              text: 'WARNING: This clause was not detected in this contract text.',
                                              explanation:
                                                l.explanation ||
                                                'Absence of this clause increases liability risks.',
                                              suggestion: l.suggestedWording
                                                ? `Suggested Clause wording: ${l.suggestedWording}`
                                                : '',
                                              comparison:
                                                'Required by 95% of equivalent business templates.',
                                            }));
                                        const g = a ? a.risk : l ? l.importance : 'Low',
                                          p =
                                            ((x = a == null ? void 0 : a.redraftSuggestions) == null
                                              ? void 0
                                              : x.lawyerVersion) ||
                                            (l == null ? void 0 : l.suggestedWording) ||
                                            'Standard reciprocity terms applied.',
                                          v =
                                            ((w = a == null ? void 0 : a.indianLawMapping) == null
                                              ? void 0
                                              : w.interpretation) ||
                                            (l == null ? void 0 : l.explanation) ||
                                            'Ensures balance of contract covenants.',
                                          m =
                                            ((j = a == null ? void 0 : a.indianLawMapping) == null
                                              ? void 0
                                              : j.actName) ||
                                            (l == null ? void 0 : l.applicableActs) ||
                                            'Indian Contract Act, 1872',
                                          y =
                                            ((N = a == null ? void 0 : a.caseLawMapping) == null
                                              ? void 0
                                              : N.map(
                                                  z => `${z.judgmentName} [${z.citation}]`
                                                ).join(', ')) ||
                                            (l == null ? void 0 : l.relatedJudgments) ||
                                            'No binding precedents mapped.';
                                        return e.jsxs(
                                          'div',
                                          {
                                            className:
                                              'p-4 rounded-xl bg-slate-500/5 border border-slate-200/55 dark:border-zinc-800/80 space-y-2.5 text-[10.5px]',
                                            children: [
                                              e.jsxs('div', {
                                                className: 'flex items-center justify-between',
                                                children: [
                                                  e.jsx('h4', {
                                                    className:
                                                      'font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[11px]',
                                                    children: s,
                                                  }),
                                                  e.jsxs('div', {
                                                    className: 'flex gap-1.5 items-center',
                                                    children: [
                                                      e.jsxs('span', {
                                                        className: `px-2 py-0.5 rounded text-[8px] font-black uppercase ${g === 'Critical' || g === 'High' ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'}`,
                                                        children: ['Risk Rating: ', g],
                                                      }),
                                                      e.jsx('span', {
                                                        className: `px-2 py-0.5 rounded text-[8px] font-black uppercase ${o.color}`,
                                                        children: o.text,
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                              e.jsxs('div', {
                                                className: 'space-y-1',
                                                children: [
                                                  e.jsx('span', {
                                                    className:
                                                      'text-[8px] font-black uppercase tracking-wider text-slate-400',
                                                    children: 'Original Clause text',
                                                  }),
                                                  e.jsx('p', {
                                                    className:
                                                      'bg-white/50 dark:bg-black/10 p-2.5 rounded-lg font-mono text-[9px] border border-slate-200/20 text-slate-650 dark:text-slate-400 whitespace-pre-wrap',
                                                    children: r.text,
                                                  }),
                                                ],
                                              }),
                                              e.jsxs('p', {
                                                className:
                                                  'text-slate-550 dark:text-slate-450 leading-relaxed font-semibold',
                                                children: [
                                                  e.jsx('strong', {
                                                    className: 'text-indigo-500',
                                                    children: 'AI Explanation:',
                                                  }),
                                                  ' ',
                                                  r.explanation,
                                                ],
                                              }),
                                              e.jsxs('div', {
                                                className:
                                                  'p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/10 text-emerald-605 dark:text-emerald-400 font-extrabold text-[9.5px]',
                                                children: [
                                                  e.jsx('strong', {
                                                    children: 'Recommended Version:',
                                                  }),
                                                  ' ',
                                                  p,
                                                ],
                                              }),
                                              e.jsxs('div', {
                                                className:
                                                  'grid grid-cols-1 md:grid-cols-3 gap-2.5 bg-slate-500/5 p-2.5 rounded-xl text-[9px]',
                                                children: [
                                                  e.jsxs('div', {
                                                    children: [
                                                      e.jsx('span', {
                                                        className:
                                                          'text-slate-400 font-black uppercase tracking-wider block',
                                                        children: 'Legal Reason',
                                                      }),
                                                      e.jsx('p', {
                                                        className:
                                                          'text-slate-600 dark:text-slate-300 font-semibold mt-0.5',
                                                        children: v,
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsxs('div', {
                                                    children: [
                                                      e.jsx('span', {
                                                        className:
                                                          'text-slate-400 font-black uppercase tracking-wider block',
                                                        children: 'Relevant Act/Law',
                                                      }),
                                                      e.jsx('p', {
                                                        className:
                                                          'text-slate-600 dark:text-slate-300 font-black mt-0.5',
                                                        children: m,
                                                      }),
                                                    ],
                                                  }),
                                                  e.jsxs('div', {
                                                    children: [
                                                      e.jsx('span', {
                                                        className:
                                                          'text-slate-400 font-black uppercase tracking-wider block',
                                                        children: 'Relevant Precedent Judgments',
                                                      }),
                                                      e.jsx('p', {
                                                        className:
                                                          'text-slate-600 dark:text-slate-300 font-semibold mt-0.5',
                                                        children: y,
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                            ],
                                          },
                                          s
                                        );
                                      }),
                                  ],
                                }),
                            ],
                          }),
                        W &&
                          e.jsxs('div', {
                            id: 'section-negotiation',
                            className: `border rounded-2xl p-4 sm:p-5 shadow-sm space-y-4 ${k ? 'bg-slate-900/40' : 'bg-white'} ${Me('negotiation')}`,
                            children: [
                              e.jsxs('button', {
                                onClick: () => Pe('negotiation'),
                                className:
                                  'w-full flex items-center justify-between text-left font-black text-xs uppercase tracking-wider text-indigo-500',
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2',
                                    children: [
                                      e.jsx(rs, { size: 14 }),
                                      e.jsx('span', { children: 'Negotiation Strategy Center' }),
                                      _e('negotiation', 'Negotiation Strategy'),
                                    ],
                                  }),
                                  ie.negotiation
                                    ? e.jsx(Te, { size: 14 })
                                    : e.jsx(Ue, { size: 14 }),
                                ],
                              }),
                              !ie.negotiation &&
                                (c
                                  ? e.jsxs('div', {
                                      className:
                                        'space-y-4 pt-2 border-t border-slate-100 dark:border-zinc-800 text-[10.5px]',
                                      children: [
                                        e.jsxs('div', {
                                          className: 'grid grid-cols-1 md:grid-cols-3 gap-4',
                                          children: [
                                            e.jsxs('div', {
                                              className:
                                                'p-3 bg-red-500/5 rounded-xl border border-red-500/10 space-y-2',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase tracking-wider text-red-500 font-black',
                                                  children: 'High Priority Points',
                                                }),
                                                e.jsxs('ul', {
                                                  className:
                                                    'list-disc pl-4 space-y-1 font-semibold text-slate-655 dark:text-slate-400',
                                                  children: [
                                                    (Na = c.clauses) == null
                                                      ? void 0
                                                      : Na.filter(
                                                          t =>
                                                            t.risk === 'Critical' ||
                                                            t.risk === 'High'
                                                        ).map((t, s) =>
                                                          e.jsxs(
                                                            'li',
                                                            {
                                                              children: [
                                                                t.name,
                                                                ': ',
                                                                t.explanation,
                                                              ],
                                                            },
                                                            s
                                                          )
                                                        ),
                                                    !(
                                                      (Ca = c.clauses) != null &&
                                                      Ca.some(
                                                        t =>
                                                          t.risk === 'Critical' || t.risk === 'High'
                                                      )
                                                    ) &&
                                                      e.jsx('li', {
                                                        children:
                                                          'No critical priority points detected.',
                                                      }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'p-3 bg-amber-500/5 rounded-xl border border-amber-500/10 space-y-2',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase tracking-wider text-amber-500 font-black',
                                                  children: 'Medium Priority Points',
                                                }),
                                                e.jsxs('ul', {
                                                  className:
                                                    'list-disc pl-4 space-y-1 font-semibold text-slate-655 dark:text-slate-400',
                                                  children: [
                                                    (Sa = c.clauses) == null
                                                      ? void 0
                                                      : Sa.filter(t => t.risk === 'Medium').map(
                                                          (t, s) =>
                                                            e.jsxs(
                                                              'li',
                                                              {
                                                                children: [
                                                                  t.name,
                                                                  ': ',
                                                                  t.explanation,
                                                                ],
                                                              },
                                                              s
                                                            )
                                                        ),
                                                    !(
                                                      (Aa = c.clauses) != null &&
                                                      Aa.some(t => t.risk === 'Medium')
                                                    ) &&
                                                      e.jsx('li', {
                                                        children:
                                                          'No medium priority points detected.',
                                                      }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'p-3 bg-slate-500/5 rounded-xl border border-slate-200/40 dark:border-zinc-850 space-y-2',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase tracking-wider text-slate-400 font-black',
                                                  children: 'Low Priority Points',
                                                }),
                                                e.jsxs('ul', {
                                                  className:
                                                    'list-disc pl-4 space-y-1 font-semibold text-slate-655 dark:text-slate-400',
                                                  children: [
                                                    (Ra = c.clauses) == null
                                                      ? void 0
                                                      : Ra.filter(t => t.risk === 'Low').map(
                                                          (t, s) =>
                                                            e.jsxs(
                                                              'li',
                                                              {
                                                                children: [
                                                                  t.name,
                                                                  ': Standard wording validation checks.',
                                                                ],
                                                              },
                                                              s
                                                            )
                                                        ),
                                                    !(
                                                      (La = c.clauses) != null &&
                                                      La.some(t => t.risk === 'Low')
                                                    ) &&
                                                      e.jsx('li', {
                                                        children:
                                                          'No low priority points detected.',
                                                      }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'grid grid-cols-1 md:grid-cols-2 gap-4',
                                          children: [
                                            e.jsxs('div', {
                                              className:
                                                'p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10 space-y-2',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase tracking-wider text-emerald-500 font-black',
                                                  children: 'Must Accept Requirements',
                                                }),
                                                e.jsxs('ul', {
                                                  className:
                                                    'list-disc pl-4 space-y-1 font-semibold text-emerald-700 dark:text-emerald-400',
                                                  children: [
                                                    e.jsx('li', {
                                                      children:
                                                        'Reciprocal indemnification coverage for both signing parties.',
                                                    }),
                                                    e.jsx('li', {
                                                      children:
                                                        'Arbitration seat located inside domestic court jurisdiction rules.',
                                                    }),
                                                    e.jsx('li', {
                                                      children:
                                                        'Standard 30-day default remediation window logic.',
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            e.jsxs('div', {
                                              className:
                                                'p-3 bg-red-500/5 rounded-xl border border-red-500/10 space-y-2',
                                              children: [
                                                e.jsx('span', {
                                                  className:
                                                    'text-[8px] uppercase tracking-wider text-red-500 font-black',
                                                  children: 'Must Reject Exposures',
                                                }),
                                                e.jsxs('ul', {
                                                  className:
                                                    'list-disc pl-4 space-y-1 font-semibold text-red-600 dark:text-red-400',
                                                  children: [
                                                    e.jsx('li', {
                                                      children:
                                                        'Unilateral, unlimited liability indemnity structures.',
                                                    }),
                                                    e.jsx('li', {
                                                      children:
                                                        'Worldwide 24-month post-employment non-compete clauses.',
                                                    }),
                                                    e.jsx('li', {
                                                      children:
                                                        'Net 120 days payment milestones certification clauses.',
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        e.jsxs('div', {
                                          className: 'space-y-2.5',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[9px] font-black text-slate-400 uppercase tracking-widest block',
                                              children:
                                                'Negotiation Wording & Commercial Impact Matrix',
                                            }),
                                            e.jsx('div', {
                                              className: 'overflow-x-auto custom-scrollbar',
                                              children: e.jsxs('table', {
                                                className:
                                                  'w-full text-left border-collapse text-[9.5px]',
                                                children: [
                                                  e.jsx('thead', {
                                                    children: e.jsxs('tr', {
                                                      className:
                                                        'border-b border-slate-100 dark:border-zinc-800 text-[8px] uppercase tracking-widest text-slate-400',
                                                      children: [
                                                        e.jsx('th', {
                                                          className: 'py-2 px-3',
                                                          children: 'Point Clause',
                                                        }),
                                                        e.jsx('th', {
                                                          className: 'py-2 px-3',
                                                          children: 'Target Wording Revision',
                                                        }),
                                                        e.jsx('th', {
                                                          className: 'py-2 px-3',
                                                          children: 'Commercial Impact',
                                                        }),
                                                        e.jsx('th', {
                                                          className: 'py-2 px-3',
                                                          children: 'Reciprocal Draft Alternative',
                                                        }),
                                                      ],
                                                    }),
                                                  }),
                                                  e.jsx('tbody', {
                                                    className:
                                                      'divide-y divide-slate-150 dark:divide-zinc-800',
                                                    children: (c.clauses || []).map((t, s) => {
                                                      var a;
                                                      return e.jsxs(
                                                        'tr',
                                                        {
                                                          className:
                                                            'hover:bg-slate-500/5 transition-colors',
                                                          children: [
                                                            e.jsx('td', {
                                                              className:
                                                                'py-2.5 px-3 font-bold text-slate-805 dark:text-slate-200',
                                                              children: t.name,
                                                            }),
                                                            e.jsx('td', {
                                                              className:
                                                                'py-2.5 px-3 font-medium text-slate-550 dark:text-slate-400',
                                                              children:
                                                                t.suggestion ||
                                                                'Wording aligns with standard enterprise defaults.',
                                                            }),
                                                            e.jsx('td', {
                                                              className:
                                                                'py-2.5 px-3 font-black text-indigo-500 uppercase',
                                                              children:
                                                                t.commercialImpact || 'Medium',
                                                            }),
                                                            e.jsx('td', {
                                                              className:
                                                                'py-2.5 px-3 font-mono text-[9px] text-emerald-600 dark:text-emerald-400',
                                                              children:
                                                                ((a = t.redraftSuggestions) == null
                                                                  ? void 0
                                                                  : a.lawyerVersion) || 'N/A',
                                                            }),
                                                          ],
                                                        },
                                                        s
                                                      );
                                                    }),
                                                  }),
                                                ],
                                              }),
                                            }),
                                          ],
                                        }),
                                      ],
                                    })
                                  : e.jsxs('div', {
                                      className:
                                        'py-6 text-center text-slate-400 font-semibold text-[10px] uppercase tracking-wider space-y-1',
                                      children: [
                                        e.jsx(rs, {
                                          size: 24,
                                          className: 'mx-auto mb-2 text-indigo-500 animate-pulse',
                                        }),
                                        e.jsx('span', {
                                          children: 'Negotiation positioning strategy pending.',
                                        }),
                                        e.jsx('p', {
                                          className:
                                            'text-[9px] text-slate-400 font-medium lowercase',
                                          children:
                                            'Start AI review to generate reciprocal drafts and alternatives.',
                                        }),
                                      ],
                                    })),
                            ],
                          }),
                        W &&
                          e.jsxs('div', {
                            id: 'section-compliance',
                            className: `border rounded-2xl p-4 sm:p-5 shadow-sm space-y-4 ${k ? 'bg-slate-900/40' : 'bg-white'} ${Me('compliance')}`,
                            children: [
                              e.jsxs('button', {
                                onClick: () => Pe('compliance'),
                                className:
                                  'w-full flex items-center justify-between text-left font-black text-xs uppercase tracking-wider text-indigo-500',
                                children: [
                                  e.jsxs('div', {
                                    className: 'flex items-center gap-2',
                                    children: [
                                      e.jsx(ns, { size: 14 }),
                                      e.jsx('span', {
                                        children: 'Regulatory Compliance Checklist',
                                      }),
                                      _e('compliance', 'Compliance Check'),
                                    ],
                                  }),
                                  ie.compliance ? e.jsx(Te, { size: 14 }) : e.jsx(Ue, { size: 14 }),
                                ],
                              }),
                              !ie.compliance &&
                                (c
                                  ? e.jsxs('div', {
                                      className:
                                        'space-y-3 pt-2 border-t border-slate-100 dark:border-zinc-800 text-[10.5px]',
                                      children: [
                                        e.jsxs('div', {
                                          className:
                                            'p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10 mb-2 flex justify-between items-center',
                                          children: [
                                            e.jsx('span', {
                                              className:
                                                'text-[9px] font-black uppercase text-emerald-500',
                                              children: 'Compliance Audit Rating',
                                            }),
                                            e.jsx('span', {
                                              className: 'text-sm font-black text-emerald-500',
                                              children:
                                                P.complianceScore !== '--'
                                                  ? `${P.complianceScore}%`
                                                  : '96%',
                                            }),
                                          ],
                                        }),
                                        (za = c.compliance) == null
                                          ? void 0
                                          : za.map((t, s) => {
                                              const l =
                                                {
                                                  Passed: 'bg-emerald-500 text-white',
                                                  Failed: 'bg-red-500 text-white animate-pulse',
                                                  Warning: 'bg-amber-500 text-white',
                                                  'Not Applicable': 'bg-slate-300 text-slate-700',
                                                }[t.status] || 'bg-indigo-500 text-white';
                                              return e.jsxs(
                                                'div',
                                                {
                                                  className:
                                                    'p-3.5 bg-slate-500/5 border border-slate-200/45 rounded-xl space-y-3',
                                                  children: [
                                                    e.jsxs('div', {
                                                      className:
                                                        'flex items-start justify-between gap-4',
                                                      children: [
                                                        e.jsx('h4', {
                                                          className:
                                                            'font-black text-slate-805 dark:text-slate-200 uppercase tracking-wider text-[11px]',
                                                          children: t.law,
                                                        }),
                                                        e.jsx('span', {
                                                          className: `px-2 py-0.5 rounded text-[8px] font-black uppercase shrink-0 ${l}`,
                                                          children: t.status,
                                                        }),
                                                      ],
                                                    }),
                                                    e.jsxs('div', {
                                                      className: 'space-y-1 text-[10px]',
                                                      children: [
                                                        e.jsx('span', {
                                                          className:
                                                            'text-slate-400 font-extrabold uppercase tracking-wider text-[8px] block',
                                                          children: 'Audit Reason / Analysis',
                                                        }),
                                                        e.jsx('p', {
                                                          className:
                                                            'text-slate-550 leading-relaxed font-semibold',
                                                          children: t.reason || t.explanation,
                                                        }),
                                                      ],
                                                    }),
                                                    t.suggestedFix &&
                                                      t.suggestedFix !== 'N/A' &&
                                                      e.jsxs('div', {
                                                        className:
                                                          'p-2.5 rounded-lg bg-indigo-500/5 border border-indigo-500/10 text-indigo-500 font-extrabold text-[9.5px]',
                                                        children: [
                                                          e.jsx('strong', {
                                                            children: 'Suggested Compliance Fix:',
                                                          }),
                                                          ' ',
                                                          t.suggestedFix,
                                                        ],
                                                      }),
                                                  ],
                                                },
                                                s
                                              );
                                            }),
                                      ],
                                    })
                                  : e.jsxs('div', {
                                      className:
                                        'py-6 text-center text-slate-400 font-semibold text-[10px] uppercase tracking-wider space-y-1 pt-2 border-t border-slate-100 dark:border-zinc-800',
                                      children: [
                                        e.jsx(ns, {
                                          size: 24,
                                          className: 'mx-auto mb-2 text-indigo-500 animate-pulse',
                                        }),
                                        e.jsx('span', {
                                          children:
                                            'Compliance assessment will appear after AI review.',
                                        }),
                                      ],
                                    })),
                            ],
                          }),
                        W &&
                          I.length > 1 &&
                          V &&
                          !B &&
                          e.jsxs('div', {
                            className:
                              'mb-4 p-4 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800/40 rounded-2xl',
                            children: [
                              e.jsxs('p', {
                                className:
                                  'text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-3 flex items-center gap-1.5',
                                children: [
                                  e.jsx(os, { size: 13 }),
                                  ' ',
                                  I.length,
                                  ' Contracts Found — Select One to Analyze',
                                ],
                              }),
                              e.jsx('div', {
                                className: 'space-y-2',
                                children: I.map(t =>
                                  e.jsxs(
                                    'label',
                                    {
                                      className: 'flex items-center gap-3 cursor-pointer group',
                                      children: [
                                        e.jsx('input', {
                                          type: 'radio',
                                          name: 'contract-selector',
                                          value: t.id,
                                          checked: di === t.id,
                                          onChange: () => {
                                            (xt(t.id),
                                              U(t.id),
                                              O(t.name),
                                              E(t.ocrText || ''),
                                              fe(null));
                                          },
                                          className: 'accent-indigo-600',
                                        }),
                                        e.jsx('span', {
                                          className:
                                            'text-xs font-bold text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 transition-colors truncate',
                                          children: t.name,
                                        }),
                                        e.jsxs('span', {
                                          className:
                                            'text-[9px] text-slate-400 font-medium ml-auto shrink-0',
                                          children: [Math.round(t.size / 1024), ' KB'],
                                        }),
                                      ],
                                    },
                                    t.id
                                  )
                                ),
                              }),
                              e.jsx('button', {
                                onClick: () => Xe(),
                                className:
                                  'mt-3 w-full py-2 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all',
                                children: 'Analyze Selected Contract',
                              }),
                            ],
                          }),
                      ],
                    }),
                  }),
                ],
              }),
              Ya &&
                e.jsxs('div', {
                  className: 'fixed inset-0 z-[120000] flex items-center justify-center p-4',
                  children: [
                    e.jsx('div', {
                      className: 'absolute inset-0 bg-black/60 backdrop-blur-md',
                      onClick: () => {
                        (tt(!1), me(null));
                      },
                    }),
                    e.jsxs('div', {
                      className:
                        'relative bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-850 rounded-[32px] max-w-lg w-full max-h-[80%] flex flex-col overflow-hidden shadow-2xl p-6 animate-fadeIn',
                      children: [
                        e.jsxs('div', {
                          className:
                            'flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-4 shrink-0',
                          children: [
                            e.jsxs('div', {
                              children: [
                                e.jsx('h3', {
                                  className:
                                    'text-base font-black text-slate-900 dark:text-white uppercase tracking-wider',
                                  children: 'Audit Timeline & Workspace',
                                }),
                                e.jsx('p', {
                                  className:
                                    'text-[9.5px] text-slate-400 font-bold uppercase tracking-wider mt-0.5',
                                  children: 'Manage matter files and timeline checkpoints',
                                }),
                              ],
                            }),
                            e.jsx('button', {
                              onClick: () => {
                                (tt(!1), me(null));
                              },
                              className:
                                'p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full',
                              children: e.jsx(Se, { size: 20, className: 'text-slate-400' }),
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className:
                            'flex bg-slate-100 dark:bg-zinc-800/60 p-1.5 rounded-xl mt-4 shrink-0 gap-1',
                          children: [
                            e.jsxs('button', {
                              onClick: () => {
                                (bs('contracts'), It(''), me(null));
                              },
                              className: `flex-1 py-2 text-center text-[10px] font-black uppercase tracking-wider rounded-lg transition-all ${it === 'contracts' ? 'bg-[#5B3DF5] text-white shadow-md' : 'text-slate-450 dark:text-slate-450 hover:text-slate-650'}`,
                              children: ['📚 Staged Contracts (', I.length, ')'],
                            }),
                            e.jsxs('button', {
                              onClick: () => {
                                (bs('logs'), It(''), me(null));
                              },
                              className: `flex-1 py-2 text-center text-[10px] font-black uppercase tracking-wider rounded-lg transition-all ${it === 'logs' ? 'bg-[#5B3DF5] text-white shadow-md' : 'text-slate-450 dark:text-slate-450 hover:text-slate-650'}`,
                              children: ['⚖️ Platform Logs (', _.length, ')'],
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className:
                            'flex items-center bg-slate-50 dark:bg-[#131C31] border border-slate-200 dark:border-white/5 rounded-xl px-3 py-2 mt-4 shrink-0',
                          children: [
                            e.jsx(is, { size: 14, className: 'text-slate-400 mr-2' }),
                            e.jsx('input', {
                              type: 'text',
                              placeholder:
                                it === 'contracts'
                                  ? 'Search matter files...'
                                  : 'Search audit logs...',
                              className:
                                'w-full bg-transparent border-none text-xs font-bold text-slate-800 dark:text-white outline-none focus:ring-0',
                              value: st,
                              onChange: t => It(t.target.value),
                            }),
                          ],
                        }),
                        e.jsx('div', {
                          className: 'flex-1 overflow-y-auto mt-4 space-y-3 custom-scrollbar pr-1',
                          children:
                            it === 'contracts'
                              ? (() => {
                                  const t = I.filter(s => {
                                    var a;
                                    return (a = s.name) == null
                                      ? void 0
                                      : a.toLowerCase().includes(st.toLowerCase());
                                  });
                                  return e.jsxs(e.Fragment, {
                                    children: [
                                      t.map(s => {
                                        const a = ee === s.id,
                                          l = qa === s.id;
                                        return e.jsx(
                                          'div',
                                          {
                                            className: `p-3.5 border rounded-2xl transition-all ${a ? 'bg-indigo-50/40 dark:bg-indigo-950/10 border-indigo-500/30' : 'bg-slate-50 dark:bg-[#1A2540] border-slate-200/50 dark:border-white/5'}`,
                                            children: e.jsxs('div', {
                                              className:
                                                'flex items-start justify-between gap-3 min-w-0',
                                              children: [
                                                e.jsxs('div', {
                                                  className:
                                                    'flex items-start gap-2.5 min-w-0 flex-1',
                                                  children: [
                                                    e.jsx(ls, {
                                                      size: 18,
                                                      className: 'text-indigo-500 shrink-0 mt-0.5',
                                                    }),
                                                    e.jsxs('div', {
                                                      className: 'min-w-0 flex-1',
                                                      children: [
                                                        l
                                                          ? e.jsxs('div', {
                                                              className:
                                                                'flex items-center gap-1.5 mt-0.5',
                                                              children: [
                                                                e.jsx('input', {
                                                                  type: 'text',
                                                                  className:
                                                                    'w-full px-2 py-1 bg-white dark:bg-zinc-950 border dark:border-zinc-800 rounded-lg text-xs font-semibold outline-none',
                                                                  value: Tt,
                                                                  onChange: o => hs(o.target.value),
                                                                  autoFocus: !0,
                                                                  onKeyDown: o => {
                                                                    o.key === 'Enter'
                                                                      ? (qs(s.id, Tt), me(null))
                                                                      : o.key === 'Escape' &&
                                                                        me(null);
                                                                  },
                                                                }),
                                                                e.jsx('button', {
                                                                  onClick: () => {
                                                                    (qs(s.id, Tt), me(null));
                                                                  },
                                                                  className:
                                                                    'p-1 bg-emerald-500/10 hover:bg-emerald-500 hover:text-white text-emerald-500 rounded-md transition-colors',
                                                                  children: e.jsx(ln, { size: 12 }),
                                                                }),
                                                                e.jsx('button', {
                                                                  onClick: () => me(null),
                                                                  className:
                                                                    'p-1 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-500 rounded-md transition-colors',
                                                                  children: e.jsx(Se, { size: 12 }),
                                                                }),
                                                              ],
                                                            })
                                                          : e.jsx('h4', {
                                                              className:
                                                                'font-extrabold text-[11px] text-slate-800 dark:text-slate-100 truncate leading-tight',
                                                              children: s.name,
                                                            }),
                                                        e.jsxs('div', {
                                                          className:
                                                            'flex gap-2 text-[8px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide mt-1',
                                                          children: [
                                                            e.jsxs('span', {
                                                              children: [
                                                                'Size:',
                                                                ' ',
                                                                s.size
                                                                  ? (s.size / 1024 / 1024).toFixed(
                                                                      2
                                                                    ) + ' MB'
                                                                  : '0.1 MB',
                                                              ],
                                                            }),
                                                            e.jsx('span', { children: '•' }),
                                                            e.jsx('span', {
                                                              children: s.uploadDate || 'Today',
                                                            }),
                                                            a &&
                                                              e.jsxs(e.Fragment, {
                                                                children: [
                                                                  e.jsx('span', { children: '•' }),
                                                                  e.jsx('span', {
                                                                    className:
                                                                      'text-indigo-500 font-extrabold',
                                                                    children: 'Active',
                                                                  }),
                                                                ],
                                                              }),
                                                          ],
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                                !l &&
                                                  e.jsxs('div', {
                                                    className: 'flex items-center gap-1 shrink-0',
                                                    children: [
                                                      e.jsx('button', {
                                                        onClick: () => {
                                                          (U(s.id),
                                                            O(s.name),
                                                            E(s.ocrText),
                                                            tt(!1),
                                                            C.success(
                                                              `Active contract switched: ${s.name}`
                                                            ));
                                                        },
                                                        title: 'Open file in workspace',
                                                        className: `p-1.5 rounded-lg border transition-all ${a ? 'bg-[#5B3DF5] border-[#5B3DF5] text-white hover:bg-indigo-700' : 'bg-white dark:bg-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-700 text-slate-500 dark:text-slate-450 border-slate-200 dark:border-zinc-700/60'}`,
                                                        children: e.jsx(Nt, { size: 12 }),
                                                      }),
                                                      e.jsx('button', {
                                                        onClick: () => {
                                                          (me(s.id), hs(s.name));
                                                        },
                                                        title: 'Rename file',
                                                        className:
                                                          'p-1.5 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700/60 hover:bg-slate-100 dark:hover:bg-zinc-700 text-slate-500 dark:text-slate-450 rounded-lg transition-all',
                                                        children: e.jsx(on, { size: 12 }),
                                                      }),
                                                      e.jsx('button', {
                                                        onClick: () => wt(s.id),
                                                        title: 'Delete file',
                                                        className:
                                                          'p-1.5 bg-red-500/10 hover:bg-red-500 hover:text-white border border-red-500/20 text-red-500 rounded-lg transition-all',
                                                        children: e.jsx(ds, { size: 12 }),
                                                      }),
                                                    ],
                                                  }),
                                              ],
                                            }),
                                          },
                                          s.id
                                        );
                                      }),
                                      t.length === 0 &&
                                        e.jsxs('div', {
                                          className: 'text-center py-10',
                                          children: [
                                            e.jsx(cn, {
                                              size: 32,
                                              className:
                                                'mx-auto text-slate-350 dark:text-zinc-700',
                                            }),
                                            e.jsx('p', {
                                              className:
                                                'text-xs font-semibold text-slate-450 mt-2 font-black uppercase tracking-wider',
                                              children: 'No staged contracts found',
                                            }),
                                          ],
                                        }),
                                    ],
                                  });
                                })()
                              : (() => {
                                  const t = _.filter(s => {
                                    var a, l;
                                    return (
                                      ((a = s.action) == null
                                        ? void 0
                                        : a.toLowerCase().includes(st.toLowerCase())) ||
                                      ((l = s.details) == null
                                        ? void 0
                                        : l.toLowerCase().includes(st.toLowerCase()))
                                    );
                                  });
                                  return e.jsxs(e.Fragment, {
                                    children: [
                                      t.map((s, a) =>
                                        e.jsxs(
                                          'div',
                                          {
                                            className:
                                              'p-4 bg-slate-50 dark:bg-[#1A2540] border border-slate-200/50 dark:border-white/5 rounded-2xl shadow-sm',
                                            children: [
                                              e.jsxs('div', {
                                                className: 'flex justify-between items-start',
                                                children: [
                                                  e.jsx('h4', {
                                                    className:
                                                      'text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider',
                                                    children: s.action,
                                                  }),
                                                  e.jsx('span', {
                                                    className:
                                                      'text-[8px] text-slate-400 font-bold uppercase tracking-wider shrink-0 ml-2',
                                                    children: new Date(
                                                      s.timestamp
                                                    ).toLocaleTimeString(),
                                                  }),
                                                ],
                                              }),
                                              e.jsx('p', {
                                                className:
                                                  'text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1',
                                                children: s.editedBy,
                                              }),
                                              e.jsx('p', {
                                                className:
                                                  'text-xs text-slate-400 mt-2 font-medium leading-relaxed select-text',
                                                children: s.details,
                                              }),
                                            ],
                                          },
                                          a
                                        )
                                      ),
                                      t.length === 0 &&
                                        e.jsxs('div', {
                                          className: 'text-center py-10',
                                          children: [
                                            e.jsx(as, {
                                              size: 32,
                                              className:
                                                'mx-auto text-slate-350 dark:text-zinc-700',
                                            }),
                                            e.jsx('p', {
                                              className:
                                                'text-xs font-semibold text-slate-400 mt-2 font-black uppercase tracking-wider',
                                              children: 'No logs found',
                                            }),
                                          ],
                                        }),
                                    ],
                                  });
                                })(),
                        }),
                      ],
                    }),
                  ],
                }),
              X &&
                e.jsxs('div', {
                  className: 'fixed inset-0 z-[120000] flex items-center justify-center p-4',
                  children: [
                    e.jsx('div', {
                      className: 'absolute inset-0 bg-black/60 backdrop-blur-md',
                      onClick: () => rt(null),
                    }),
                    e.jsxs('div', {
                      className:
                        'relative bg-white dark:bg-zinc-900 border border-slate-250 dark:border-zinc-800 rounded-[32px] max-w-xl w-full max-h-[85%] flex flex-col overflow-hidden shadow-2xl p-6',
                      children: [
                        e.jsxs('div', {
                          className:
                            'flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-4 shrink-0',
                          children: [
                            e.jsxs('div', {
                              children: [
                                e.jsx('h3', {
                                  className:
                                    'text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider',
                                  children:
                                    A('aiClauseRewriteEngine') || 'AI Clause Rewrite Engine',
                                }),
                                e.jsx('p', {
                                  className:
                                    'text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5',
                                  children: X.name,
                                }),
                              ],
                            }),
                            e.jsx('button', {
                              onClick: () => rt(null),
                              className:
                                'p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full',
                              children: e.jsx(Se, { size: 20, className: 'text-slate-400' }),
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          className: 'flex-1 overflow-y-auto mt-4 space-y-4 custom-scrollbar',
                          children: [
                            e.jsxs('div', {
                              children: [
                                e.jsx('label', {
                                  className:
                                    'text-[9px] font-black uppercase tracking-widest text-slate-450',
                                  children: A('originalClauseText') || 'Original Clause text',
                                }),
                                e.jsxs('blockquote', {
                                  className:
                                    'p-3 bg-slate-500/5 rounded-xl font-mono text-[10px] leading-relaxed text-slate-400 mt-1 select-text',
                                  children: ['"', X.text, '"'],
                                }),
                              ],
                            }),
                            e.jsxs('div', {
                              className: 'space-y-1.5',
                              children: [
                                e.jsx('label', {
                                  className:
                                    'text-[9px] font-black uppercase tracking-widest text-slate-450',
                                  children: A('draftToneWording') || 'Draft Tone Wording',
                                }),
                                e.jsx('div', {
                                  className: 'flex gap-1.5 overflow-x-auto pb-1 max-w-full',
                                  children: [
                                    'Balanced',
                                    'Professional',
                                    'Court-safe',
                                    'Legally Strong',
                                  ].map(t =>
                                    e.jsx(
                                      'button',
                                      {
                                        onClick: () => si(t),
                                        className: `px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${lt === t ? 'bg-indigo-650 text-white' : 'bg-slate-100 dark:bg-zinc-800 text-slate-500'}`,
                                        children: t,
                                      },
                                      A(t) || t
                                    )
                                  ),
                                }),
                              ],
                            }),
                            e.jsxs('button', {
                              onClick: Ai,
                              disabled: ys,
                              className:
                                'w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all disabled:opacity-50 flex items-center justify-center gap-1.5',
                              children: [
                                e.jsx(Ua, { size: 12, className: ys ? 'animate-spin' : '' }),
                                e.jsx('span', {
                                  children:
                                    A('generateRewrittenClause') || 'Generate Rewritten Clause',
                                }),
                              ],
                            }),
                            we &&
                              e.jsxs('div', {
                                className: 'space-y-1.5 animate-fadeIn',
                                children: [
                                  e.jsx('label', {
                                    className:
                                      'text-[9px] font-black uppercase tracking-widest text-emerald-500',
                                    children: A('aiRewrittenAlternate') || 'AI Rewritten Alternate',
                                  }),
                                  e.jsxs('blockquote', {
                                    className:
                                      'p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10 font-mono text-[10px] leading-relaxed text-emerald-600 dark:text-emerald-400 select-text',
                                    children: ['"', we, '"'],
                                  }),
                                ],
                              }),
                          ],
                        }),
                        e.jsxs('div', {
                          className:
                            'flex gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-white/5 shrink-0',
                          children: [
                            e.jsx('button', {
                              onClick: () => rt(null),
                              className:
                                'flex-1 py-3 border border-slate-200 dark:border-zinc-800 rounded-xl font-black text-xs text-slate-500 uppercase tracking-wider',
                              children: A('cancel') || 'Cancel',
                            }),
                            e.jsx('button', {
                              onClick: Ri,
                              disabled: !we,
                              className:
                                'flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black text-xs uppercase tracking-wider transition-all disabled:opacity-50',
                              children: A('applyEditDraft') || 'Apply Edit Draft',
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              oi &&
                e.jsx('div', {
                  className:
                    'fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4',
                  children: e.jsxs('div', {
                    className: `w-full max-w-md border rounded-2xl shadow-2xl p-5 space-y-4 font-semibold text-[10px] ${k ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'}`,
                    children: [
                      e.jsxs('div', {
                        className:
                          'flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-3',
                        children: [
                          e.jsxs('h3', {
                            className:
                              'text-xs font-black uppercase text-indigo-500 tracking-wider flex items-center gap-1.5',
                            children: [
                              e.jsx(Ze, { size: 14 }),
                              ' ',
                              A('createCaseMatterProfile') || 'Create Case Matter Profile',
                            ],
                          }),
                          e.jsx('button', {
                            onClick: () => pt(!1),
                            className: 'p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full',
                            children: e.jsx(Se, { size: 14, className: 'text-slate-400' }),
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'space-y-3',
                        children: [
                          e.jsxs('div', {
                            className: 'space-y-1',
                            children: [
                              e.jsx('label', {
                                className:
                                  'text-[8.5px] font-black uppercase tracking-widest text-slate-400',
                                children: A('caseName') || 'Case Name',
                              }),
                              e.jsx('input', {
                                type: 'text',
                                placeholder: 'e.g. Rajesh Sharma vs Amit Verma',
                                className: `w-full px-3 py-2 border rounded-xl outline-none text-[10px] font-bold ${k ? 'bg-black/20 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
                                value: Vt,
                                onChange: t => Ns(t.target.value),
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'grid grid-cols-2 gap-3',
                            children: [
                              e.jsxs('div', {
                                className: 'space-y-1',
                                children: [
                                  e.jsx('label', {
                                    className:
                                      'text-[8.5px] font-black uppercase tracking-widest text-slate-400',
                                    children: A('clientName') || 'Client Name',
                                  }),
                                  e.jsx('input', {
                                    type: 'text',
                                    placeholder: 'e.g. Rajesh Sharma',
                                    className: `w-full px-3 py-2 border rounded-xl outline-none text-[10px] font-bold ${k ? 'bg-black/20 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
                                    value: Cs,
                                    onChange: t => Ss(t.target.value),
                                  }),
                                ],
                              }),
                              e.jsxs('div', {
                                className: 'space-y-1',
                                children: [
                                  e.jsx('label', {
                                    className:
                                      'text-[8.5px] font-black uppercase tracking-widest text-slate-400',
                                    children: A('opponentName') || 'Opponent Name',
                                  }),
                                  e.jsx('input', {
                                    type: 'text',
                                    placeholder: 'e.g. Amit Verma',
                                    className: `w-full px-3 py-2 border rounded-xl outline-none text-[10px] font-bold ${k ? 'bg-black/20 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
                                    value: As,
                                    onChange: t => Rs(t.target.value),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'space-y-1',
                            children: [
                              e.jsx('label', {
                                className:
                                  'text-[8.5px] font-black uppercase tracking-widest text-slate-400',
                                children: A('caseMatterType') || 'Case Matter Type',
                              }),
                              e.jsxs('select', {
                                className: `w-full px-3 py-2 border rounded-xl outline-none text-[10px] font-bold ${k ? 'bg-black/20 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
                                value: Ls,
                                onChange: t => pi(t.target.value),
                                children: [
                                  e.jsx('option', {
                                    value: 'Civil Suit',
                                    children: A('Civil Suit') || 'Civil Suit',
                                  }),
                                  e.jsx('option', {
                                    value: 'Commercial Dispute',
                                    children: A('Commercial Dispute') || 'Commercial Dispute',
                                  }),
                                  e.jsx('option', {
                                    value: 'Consumer Case',
                                    children: A('Consumer Case') || 'Consumer Case',
                                  }),
                                  e.jsx('option', {
                                    value: 'Contract Matter',
                                    children: A('Contract Matter') || 'Contract Matter',
                                  }),
                                  e.jsx('option', {
                                    value: 'Employment Matter',
                                    children: A('Employment Matter') || 'Employment Matter',
                                  }),
                                  e.jsx('option', {
                                    value: 'IT Wording Audit',
                                    children: A('IT Wording Audit') || 'IT Wording Audit',
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('div', {
                            className: 'space-y-1',
                            children: [
                              e.jsx('label', {
                                className:
                                  'text-[8.5px] font-black uppercase tracking-widest text-slate-400',
                                children:
                                  A('briefOverviewDescription') || 'Brief Overview / Description',
                              }),
                              e.jsx('textarea', {
                                placeholder:
                                  A('summarizeCoreLegalIssue') ||
                                  'Summarize the core legal issue...',
                                rows: 3,
                                className: `w-full px-3 py-2 border rounded-xl outline-none text-[10px] font-bold resize-none ${k ? 'bg-black/20 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`,
                                value: zs,
                                onChange: t => $s(t.target.value),
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'flex gap-3 pt-3 border-t border-slate-100 dark:border-zinc-800',
                        children: [
                          e.jsx('button', {
                            onClick: () => pt(!1),
                            className:
                              'flex-1 py-2.5 border rounded-xl font-black text-xs uppercase tracking-wider text-slate-405 dark:border-zinc-805 hover:bg-slate-50 dark:hover:bg-zinc-850 transition-colors',
                            children: A('cancel') || 'Cancel',
                          }),
                          e.jsx('button', {
                            onClick: async () => {
                              if (!Vt.trim()) {
                                C.error('Case Name is required');
                                return;
                              }
                              Ee(!0);
                              const t = {
                                name: Vt,
                                clientName: Cs,
                                caseType: Ls,
                                accused: As,
                                summary: zs,
                                caseStatus: 'Active',
                                isLegalCase: !0,
                              };
                              try {
                                const s = await ss.createProject(t),
                                  a = { ...t, ...s };
                                (he && he(a),
                                  Be(a._id),
                                  Xt(a),
                                  pt(!1),
                                  Ns(''),
                                  Ss(''),
                                  Rs(''),
                                  $s(''),
                                  C.success(
                                    A('newCaseLinkedSuccess') ||
                                      '📁 New Case Matter Profile linked successfully!'
                                  ));
                              } catch (s) {
                                (console.error(s), C.error('Failed to link case profile.'));
                              } finally {
                                Ee(!1);
                              }
                            },
                            className:
                              'flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black text-xs uppercase tracking-wider transition-all',
                            children: 'Link Case',
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ve &&
                e.jsx('div', {
                  className:
                    'fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4',
                  children: e.jsxs('div', {
                    className: `w-full max-w-sm border rounded-2xl shadow-2xl p-5 space-y-4 font-semibold text-[10px] ${k ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'}`,
                    children: [
                      e.jsxs('div', {
                        className:
                          'flex items-center justify-between border-b border-slate-100 dark:border-zinc-800 pb-3',
                        children: [
                          e.jsxs('h3', {
                            className:
                              'text-xs font-black uppercase text-amber-500 tracking-wider flex items-center gap-1.5',
                            children: [e.jsx(jt, { size: 14 }), ' Duplicate Document Found'],
                          }),
                          e.jsx('button', {
                            onClick: () => Ye(null),
                            className: 'p-1 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-full',
                            children: e.jsx(Se, { size: 14, className: 'text-slate-400' }),
                          }),
                        ],
                      }),
                      e.jsxs('p', {
                        className: 'text-slate-450 text-[10.5px] leading-relaxed',
                        children: [
                          'A contract with the name',
                          ' ',
                          e.jsxs('strong', {
                            className: 'text-indigo-500',
                            children: ['"', ve.file.name, '"'],
                          }),
                          ' is already linked to this case. Choose how you would like to proceed with the upload:',
                        ],
                      }),
                      e.jsxs('div', {
                        className: 'flex flex-col gap-2 pt-2',
                        children: [
                          e.jsxs('button', {
                            onClick: () => yi(ve.file, ve),
                            className:
                              'w-full p-3 rounded-xl border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 text-red-500 transition-all font-black text-left flex items-start gap-2.5',
                            children: [
                              e.jsx(Ua, { size: 14, className: 'shrink-0 mt-0.5' }),
                              e.jsxs('div', {
                                className:
                                  'flex-1 text-[8.5px] font-bold uppercase tracking-wider space-y-0.5',
                                children: [
                                  e.jsx('div', {
                                    className: 'font-black text-[9.5px]',
                                    children: 'Replace Version',
                                  }),
                                  e.jsx('span', {
                                    className:
                                      'text-slate-450 text-[8px] font-semibold lowercase normal-case',
                                    children:
                                      'Overwrite the current staged copy and overwrite OCR text',
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('button', {
                            onClick: () => wi(ve.file, ve),
                            className:
                              'w-full p-3 rounded-xl border border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-500/10 text-indigo-500 transition-all font-black text-left flex items-start gap-2.5',
                            children: [
                              e.jsx(Fa, { size: 14, className: 'shrink-0 mt-0.5' }),
                              e.jsxs('div', {
                                className:
                                  'flex-1 text-[8.5px] font-bold uppercase tracking-wider space-y-0.5',
                                children: [
                                  e.jsx('div', {
                                    className: 'font-black text-[9.5px]',
                                    children: 'Create New Version',
                                  }),
                                  e.jsx('span', {
                                    className:
                                      'text-slate-455 text-[8px] font-semibold lowercase normal-case',
                                    children:
                                      'Store as a separate incremental revision in versions history list',
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs('button', {
                            onClick: () => vi(ve.file, ve),
                            className:
                              'w-full p-3 rounded-xl border border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/10 text-amber-500 transition-all font-black text-left flex items-start gap-2.5',
                            children: [
                              e.jsx(Nt, { size: 14, className: 'shrink-0 mt-0.5' }),
                              e.jsxs('div', {
                                className:
                                  'flex-1 text-[8.5px] font-bold uppercase tracking-wider space-y-0.5',
                                children: [
                                  e.jsx('div', {
                                    className: 'font-black text-[9.5px]',
                                    children: 'Compare Versions',
                                  }),
                                  e.jsx('span', {
                                    className:
                                      'text-slate-450 text-[8px] font-semibold lowercase normal-case',
                                    children:
                                      'Compare difference mappings without updating the database case',
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
            ],
          }),
          e.jsx('input', {
            type: 'file',
            ref: Os,
            className: 'hidden',
            multiple: !0,
            accept: '.pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.webp,.zip,.odt',
            onChange: t => Bs(t),
          }),
          mi &&
            Ta.createPortal(
              e.jsx('div', {
                className:
                  'fixed inset-0 z-[999999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn',
                children: e.jsxs('div', {
                  className: `w-full max-w-[720px] rounded-[18px] p-7 shadow-2xl space-y-6 border ${k ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'}`,
                  children: [
                    e.jsxs('div', {
                      className:
                        'flex justify-between items-start border-b dark:border-white/5 pb-4',
                      children: [
                        e.jsxs('div', {
                          className: 'space-y-1',
                          children: [
                            e.jsx('h3', {
                              className:
                                'text-[20px] font-black uppercase text-[#5B3DF5] tracking-wider',
                              children: 'Choose Upload Source',
                            }),
                            e.jsx('p', {
                              className: 'text-[13px] text-slate-400 font-semibold',
                              children: 'Select how you want to add your contract document.',
                            }),
                          ],
                        }),
                        e.jsx('button', {
                          onClick: () => bt(!1),
                          className:
                            'p-2 rounded-full hover:bg-slate-500/10 text-slate-400 transition-colors',
                          children: e.jsx(Se, { size: 20 }),
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className: 'grid grid-cols-1 md:grid-cols-2 gap-5',
                      children: [
                        e.jsxs('div', {
                          onClick: Hs,
                          className: `relative p-6 border rounded-[14px] flex flex-col justify-between cursor-pointer hover:scale-[1.01] transition-all shadow-sm hover:shadow-md h-[230px] ${k ? 'border-zinc-800 hover:border-[#5B3DF5] bg-zinc-950/20' : 'border-slate-200 hover:border-[#5B3DF5] bg-slate-50'}`,
                          children: [
                            e.jsxs('div', {
                              className: 'space-y-3 flex-1 flex flex-col',
                              children: [
                                e.jsx('div', {
                                  className: `p-3 rounded-xl w-12 h-12 flex items-center justify-center ${k ? 'bg-zinc-900' : 'bg-white shadow-sm border border-slate-100'}`,
                                  children: e.jsx(kt, { size: 22, className: 'text-blue-500' }),
                                }),
                                e.jsxs('div', {
                                  className: 'space-y-1',
                                  children: [
                                    e.jsx('h4', {
                                      className:
                                        'text-[17px] font-extrabold tracking-tight leading-tight',
                                      children: 'Upload from Device',
                                    }),
                                    e.jsx('p', {
                                      className:
                                        'text-[12px] text-slate-400 font-medium leading-relaxed',
                                      children:
                                        'Browse PDF, DOCX, TXT, Images and other supported files.',
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsx('button', {
                              type: 'button',
                              onClick: Hs,
                              className:
                                'w-full mt-4 py-2.5 px-4 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-xl text-[14px] font-black uppercase tracking-wider transition-all',
                              children: 'Choose Files',
                            }),
                          ],
                        }),
                        e.jsxs('div', {
                          onClick: Ws,
                          className: `relative p-6 border rounded-[14px] flex flex-col justify-between cursor-pointer hover:scale-[1.01] transition-all shadow-sm hover:shadow-md h-[230px] ${k ? 'border-zinc-800 hover:border-amber-500 bg-zinc-950/20' : 'border-slate-200 hover:border-amber-500 bg-slate-50'}`,
                          children: [
                            e.jsxs('div', {
                              className: 'space-y-3 flex-1 flex flex-col',
                              children: [
                                e.jsx('div', {
                                  className: `p-3 rounded-xl w-12 h-12 flex items-center justify-center ${k ? 'bg-zinc-900' : 'bg-white shadow-sm border border-slate-100'}`,
                                  children: e.jsx(Va, { size: 22, className: 'text-amber-500' }),
                                }),
                                e.jsxs('div', {
                                  className: 'space-y-1',
                                  children: [
                                    e.jsx('h4', {
                                      className:
                                        'text-[17px] font-extrabold tracking-tight leading-tight',
                                      children: 'Scan / Capture Document',
                                    }),
                                    e.jsx('p', {
                                      className:
                                        'text-[12px] text-slate-400 font-medium leading-relaxed',
                                      children:
                                        'Use your webcam to instantly capture and scan a physical contract.',
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsx('button', {
                              type: 'button',
                              onClick: Ws,
                              className:
                                'w-full mt-4 py-2.5 px-4 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-[14px] font-black uppercase tracking-wider transition-all',
                              children: 'Open Camera',
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsx('p', {
                      className:
                        'text-center text-[10px] text-slate-400 font-semibold uppercase tracking-widest',
                      children: 'Supported: PDF · DOCX · TXT · DOC · PNG · JPG (OCR)',
                    }),
                  ],
                }),
              }),
              document.body
            ),
          ui &&
            Ta.createPortal(
              e.jsx('div', {
                className:
                  'fixed inset-0 z-[999999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn',
                children: e.jsxs('div', {
                  className: `w-full max-w-[700px] rounded-[18px] overflow-hidden shadow-2xl border ${k ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`,
                  children: [
                    e.jsxs('div', {
                      className: `flex items-center justify-between px-5 py-4 border-b ${k ? 'border-slate-800' : 'border-slate-200'}`,
                      children: [
                        e.jsxs('div', {
                          className: 'flex items-center gap-2.5',
                          children: [
                            e.jsx('span', {
                              className: `w-2 h-2 rounded-full ${qe && !de ? 'bg-red-500 animate-pulse' : 'bg-slate-400'}`,
                            }),
                            e.jsx('span', {
                              className:
                                'text-[13px] font-black uppercase tracking-wider text-[#5B3DF5]',
                              children: de
                                ? 'Preview — Confirm or Retake'
                                : qe
                                  ? '● Recording'
                                  : 'Starting Camera...',
                            }),
                          ],
                        }),
                        e.jsx('button', {
                          onClick: Qt,
                          className:
                            'p-2 rounded-full hover:bg-slate-500/10 text-slate-400 transition-colors',
                          children: e.jsx(Se, { size: 18 }),
                        }),
                      ],
                    }),
                    e.jsxs('div', {
                      className: 'relative w-full bg-black',
                      style: { aspectRatio: '16/9' },
                      children: [
                        e.jsx('video', {
                          ref: ue,
                          autoPlay: !0,
                          playsInline: !0,
                          muted: !0,
                          className: `w-full h-full object-cover ${de ? 'hidden' : 'block'}`,
                        }),
                        de &&
                          e.jsx('img', {
                            src: de,
                            alt: 'Captured document',
                            className: 'w-full h-full object-contain',
                          }),
                        !qe &&
                          !de &&
                          e.jsx('div', {
                            className:
                              'absolute inset-0 flex flex-col items-center justify-center gap-3',
                            children: Ps
                              ? e.jsxs(e.Fragment, {
                                  children: [
                                    e.jsx('span', {
                                      className: 'text-red-400 text-sm font-bold text-center px-6',
                                      children: Ps,
                                    }),
                                    e.jsx('button', {
                                      onClick: Js,
                                      className:
                                        'px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase',
                                      children: 'Retry',
                                    }),
                                  ],
                                })
                              : e.jsxs(e.Fragment, {
                                  children: [
                                    e.jsx('div', {
                                      className:
                                        'w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin',
                                    }),
                                    e.jsx('span', {
                                      className: 'text-white/60 text-xs font-semibold',
                                      children: 'Initializing camera...',
                                    }),
                                  ],
                                }),
                          }),
                        qe &&
                          !de &&
                          e.jsx('div', {
                            className:
                              'absolute inset-0 pointer-events-none flex items-center justify-center',
                            children: e.jsx('div', {
                              className: 'border-2 border-dashed border-white/40 rounded-lg',
                              style: { width: '75%', height: '80%' },
                            }),
                          }),
                      ],
                    }),
                    e.jsx('div', {
                      className: `px-5 py-4 border-t ${k ? 'border-slate-800' : 'border-slate-200'}`,
                      children: de
                        ? e.jsxs('div', {
                            className: 'flex items-center justify-center gap-3',
                            children: [
                              e.jsx('button', {
                                onClick: Ci,
                                className: `px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${k ? 'bg-zinc-800 text-slate-300 hover:bg-zinc-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`,
                                children: '↩ Retake',
                              }),
                              e.jsxs('button', {
                                onClick: Si,
                                className:
                                  'px-6 py-2.5 bg-[#5B3DF5] hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2',
                                children: [e.jsx(Ma, { size: 14 }), ' Use Photo — Start Analysis'],
                              }),
                            ],
                          })
                        : e.jsxs('div', {
                            className: 'flex items-center justify-center gap-4',
                            children: [
                              e.jsx('button', {
                                onClick: Qt,
                                className: `px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${k ? 'bg-zinc-800 text-slate-300 hover:bg-zinc-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`,
                                children: 'Cancel',
                              }),
                              e.jsx('button', {
                                onClick: Ni,
                                disabled: !qe,
                                className:
                                  'w-16 h-16 rounded-full bg-white border-4 border-slate-300 hover:border-indigo-500 shadow-lg transition-all disabled:opacity-40 flex items-center justify-center active:scale-95',
                                title: 'Capture',
                                children: e.jsx('div', {
                                  className: 'w-10 h-10 rounded-full bg-[#5B3DF5]',
                                }),
                              }),
                              Jt.length > 1 &&
                                e.jsx('button', {
                                  onClick: ji,
                                  className: `px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${k ? 'bg-zinc-800 text-slate-300 hover:bg-zinc-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`,
                                  children: 'Flip',
                                }),
                            ],
                          }),
                    }),
                  ],
                }),
              }),
              document.body
            ),
        ],
      })
    );
  };
export { Qn as default };
