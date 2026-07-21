const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/KnowledgeUpload-CU3V9qfE.js',
      'assets/vendor-core-CQEPDqS3.js',
      'assets/vendor-core-DvB2Xm2x.css',
      'assets/index-BI8F-Wud.js',
      'assets/vendor-file-parsers-DQ4sFpHz.js',
      'assets/vendor-icons-BFUnkxgD.js',
      'assets/vendor-animation-BxjMrqk0.js',
      'assets/index-Uz9vGLen.css',
      'assets/KnowledgeManagement-vDeZsiNy.js',
    ])
) => i.map(i => d[i]);
import { _ as r } from './vendor-file-parsers-DQ4sFpHz.js';
import { r as t, a as e, a3 as o, a1 as i } from './vendor-core-CQEPDqS3.js';
import { u } from './index-BI8F-Wud.js';
import { a } from './AdminDashboard-CsJ68KyX.js';
import './vendor-icons-BFUnkxgD.js';
import './vendor-animation-BxjMrqk0.js';
const m = o.lazy(() =>
    r(
      () => import('./KnowledgeUpload-CU3V9qfE.js'),
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7])
    ).catch(() => ({
      default: () =>
        e.jsx('div', {
          className: 'p-8 text-center text-subtext',
          children: 'AI Base Module not found.',
        }),
    }))
  ),
  x = o.lazy(() =>
    r(
      () => import('./KnowledgeManagement-vDeZsiNy.js'),
      __vite__mapDeps([8, 1, 2, 3, 4, 5, 6, 7])
    ).catch(() => ({
      default: () =>
        e.jsx('div', {
          className: 'p-8 text-center text-subtext',
          children: 'AI Base Module not found.',
        }),
    }))
  ),
  b = () => {
    const { t: s } = u(),
      [n, d] = t.useState(0),
      c = () => {
        (d(l => l + 1), i.success(s('uploadSuccessKnowledge')));
      };
    return e.jsx('div', {
      className: 'space-y-6',
      children: e.jsxs(t.Suspense, {
        fallback: e.jsx('div', {
          className: 'p-8 text-center',
          children: e.jsx('div', {
            className:
              'w-8 h-8 border-3 border-primary/30 border-t-primary rounded-full animate-spin mx-auto',
          }),
        }),
        children: [
          e.jsx(a, {
            title: s('ingestNewKnowledge'),
            action: e.jsx('span', {
              className: 'text-xs text-subtext font-medium',
              children: s('addFilesWebsitesRAG'),
            }),
            children: e.jsx(m, { onUploadSuccess: c }),
          }),
          e.jsx(a, { title: s('knowledgeAssetsManagement'), children: e.jsx(x, {}, n) }),
        ],
      }),
    });
  };
export { b as default };
