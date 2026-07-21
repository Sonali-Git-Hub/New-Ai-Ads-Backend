import { r as o, a as t } from './vendor-core-CQEPDqS3.js';
import {
  G as w,
  cq as q,
  aZ as A,
  S as G,
  cr as Q,
  cs as X,
  ct as L,
  M as Y,
  V,
  o as S,
  w as H,
  c5 as ee,
  bm as te,
  b1 as ie,
  W as B,
  a0 as ae,
  aV as _,
  Z as oe,
  Q as ne,
  _ as se,
  X as re,
  j as T,
  cu as le,
  A as ce,
} from './vendor-icons-BFUnkxgD.js';
import { A as de, m as I } from './vendor-animation-BxjMrqk0.js';
const he = [
    { id: 'All', icon: w },
    { id: 'Realistic', icon: ne },
    { id: 'Fantasy / Sci-fi', icon: S },
    { id: 'Portraits', icon: H },
    { id: 'Social Media', icon: A },
    { id: 'Product / Branding', icon: G },
    { id: 'Cinematic', icon: se },
  ],
  me = [
    { id: 'All', icon: w },
    { id: 'Background Change', icon: ie },
    { id: 'Object Removal', icon: B },
    { id: 'Lighting', icon: S },
    { id: 'Style', icon: ae },
    { id: 'Face', icon: _ },
    { id: 'Color Grading', icon: oe },
  ],
  pe = [
    { id: 'All', icon: w },
    { id: 'Cinematic', icon: q },
    { id: 'Social Media', icon: A },
    { id: 'Product', icon: G },
    { id: 'Nature', icon: Q },
    { id: 'Travel', icon: X },
    { id: 'Sci-fi / Fantasy', icon: L },
    { id: 'Marketing', icon: Y },
  ],
  ge = [
    { id: 'All', icon: w },
    { id: 'Cinematic Motion', icon: A },
    { id: 'Camera Movement', icon: V },
    { id: 'Environment', icon: S },
    { id: 'Character', icon: H },
    { id: 'Fantasy', icon: L },
    { id: 'Loop', icon: ee },
    { id: 'Dramatic', icon: te },
  ],
  ue = {
    Realistic: {
      styles: [
        'Photorealistic',
        'Hyperrealistic',
        '8K Resolution',
        'Unreal Engine 5',
        'Street Photography',
        'National Geographic Style',
      ],
      subjects: [
        'Mountain Peaks at Dawn',
        'Rainy NYC Streets',
        'Ancient Grecian Temple',
        'Volcanic Eruption',
        'Modern Skyscraper',
        'Luxury Sports Car',
        'Dew Drop on Leaf',
      ],
    },
    'Fantasy / Sci-fi': {
      styles: [
        'Epic Fantasy',
        'Cyberpunk',
        'Surrealism',
        'Vaporwave',
        'Dark Fantasy',
        'Studio Ghibli style',
        'Steampunk',
      ],
      subjects: [
        'Dragon Horde',
        'Cyber Cityscape',
        'Neon Samurai',
        'Flying Castle',
        'Cosmic Whale',
        'Hidden Cave of Jewels',
        'Robot Soldier',
      ],
    },
    Portraits: {
      styles: [
        'Cinematic Portrait',
        'Black and White',
        'Macro Facials',
        'Renaissance Style',
        'Bokeh Background',
        'Soft Studio Lighting',
      ],
      subjects: [
        'Elderly Person with Wisdom',
        'Nordic Warrior',
        'Cybernetic Humanoid',
        'Fashion Model in Neon',
        'Historical Knight',
        'Astronaut in Helmet',
      ],
    },
    'Social Media': {
      styles: [
        'Instagram aesthetic',
        'Influencer style',
        'Aesthetic Flatlay',
        'Moody Teal/Orange',
        'Bright and Airy',
        'TikTok Viral Style',
      ],
      subjects: [
        'Morning Coffee Setup',
        'Luxury Travel Gear',
        'Sunset Beach Picnic',
        'Minimalist Desk Workspace',
        'Himalayan Hotel View',
      ],
    },
    'Product / Branding': {
      styles: [
        'Commercial Photography',
        'Studio Lighting',
        'Minimalist Product Shot',
        'Floating Presentation',
        'Clean Glossy Look',
      ],
      subjects: [
        'Sleek Smartphone',
        'Premium Sneaker',
        'Designer Watch',
        'Cosmetic Bottle with Splash',
        'High-end Headphones',
      ],
    },
    Cinematic: {
      styles: [
        'Movie Scene Lighting',
        'Widescreen Panavision',
        'Film Grain',
        'Dramatic Action Shot',
        'Volumetric Fog',
        'Cinema 4D',
      ],
      subjects: [
        'Action Hero Escape',
        'Noir Mystery Alley',
        'Epic Space Battle',
        'Interstellar Voyager',
        'Desert Oasis Discovery',
      ],
    },
  },
  ye = {
    'Background Change': {
      styles: [
        'Modern Office',
        'Tropical Beach',
        'Futuristic City',
        'Minimalist Studio',
        'Mountain View',
        'Outer Space',
      ],
      actions: [
        'Remove the background and replace with',
        'Swap the current background for',
        'Change the scene behind the subject to',
        'Set the backdrop as a',
      ],
    },
    'Object Removal': {
      styles: ['clean plate', 'flawless repair', 'natural fill', 'seamless removal'],
      actions: [
        'Remove the unwanted objects from',
        'Clean up the background and remove people from',
        'Delete the distracting elements in',
        'Erase the foreground objects and fill with',
      ],
    },
    Lighting: {
      styles: [
        'Cinematic Glow',
        'Golden Hour',
        'Neon Atmosphere',
        'Dramatic Shadows',
        'Soft Ambient',
        'Volumetric Light',
      ],
      actions: [
        'Enhance the lighting for a',
        'Add a dramatic lighting effect like',
        'Change the entire mood to',
        'Relight the scene with',
      ],
    },
    Style: {
      styles: [
        'Oil Painting',
        'Anime Sketch',
        'Cyberpunk Art',
        'Pop Art',
        'Vintage Film',
        'Watercolor',
      ],
      actions: [
        'Transform this image into a',
        'Apply a professional style like',
        'Convert the look to',
        'Redraw the image in the style of',
      ],
    },
    Face: {
      styles: [
        'HD Detail',
        'Skin Smoothing',
        'Studio Glamour',
        'Natural Retouch',
        'Cybernetic Augmentation',
      ],
      actions: [
        'Improve facial details and add',
        'Retouch the face for',
        'Enhance features and apply',
        'Make the face look more like',
      ],
    },
    'Color Grading': {
      styles: [
        'Moody Teal/Orange',
        'Vintage Sepia',
        'Cool Winter Blue',
        'Vibrant HDR',
        'Cinematic Film Grade',
      ],
      actions: [
        'Apply professional color grading for',
        'Modify the color palette to',
        'Enhance the saturation and add',
        'Apply a high-end film look like',
      ],
    },
  },
  fe = {
    Cinematic: {
      styles: [
        'Epic Slow Motion',
        'Aerial 4K Drone View',
        'Dramatic Low Angle',
        'Handheld Action Motion',
        'Cinematic Pan Right',
        'Steady Cam Chase',
      ],
      subjects: [
        'Warrior standing on cliff',
        'Steam train through forest',
        'Samurai duel in rain',
        'Falcon diving from sky',
        'Ship sailing through storm',
        'Ancient ruins at sunset',
      ],
    },
    'Social Media': {
      styles: [
        'ASMR Aesthetic',
        'Rapid Trendy Cuts',
        'Smooth Motion Blur',
        'Bright Lifestyle Vibe',
        'Stop Motion Style',
        'Vlog Style Panning',
      ],
      subjects: [
        'Coffee pouring in cup',
        'Street food cooking',
        'Skater doing tricks',
        'Model walking in city',
        'Sneaker unboxing',
        'Nature hiking montage',
      ],
    },
    Product: {
      styles: [
        'Macro Product Rotation',
        'Floating Studio Lighting',
        'High Speed Splash',
        'Exploded View Animation',
        'Sleek Minimal Pan',
        'Glitch Tech Showcase',
      ],
      subjects: [
        'Smartphone with glowing screen',
        'Luxury watch gears',
        'Diamond ring shimmering',
        'Perfume bottle with mist',
        'Mechanical keyboard typing',
        'Headphones rotating',
      ],
    },
    Nature: {
      styles: [
        'National Geographic Vibe',
        'Vibrant 8K Nature',
        'Time-lapse Flower Bloom',
        'Macro Insect Motion',
        'Wide Landscape Reveal',
        'Undersea World Exploration',
      ],
      subjects: [
        'Waterfall in jungle',
        'Aurora Borealis over ice',
        'Lion chasing prey',
        'Volcanic ash rising',
        'Deep sea bioluminescence',
        'Eagle soaring mountains',
      ],
    },
    'Sci-fi / Fantasy': {
      styles: [
        'Interstellar Warp Effect',
        'Cyberpunk Neon Glow',
        'Magic Portal Opening',
        'Holographic Interface',
        'Epic Space Battle',
        'Magical Creature Flight',
      ],
      subjects: [
        'Spaceship docking at station',
        'Dragon breathing blue fire',
        'Futuristic Tokyo at night',
        'Hidden wizard tower',
        'Alien landscape with two suns',
        'Teleportation beam down',
      ],
    },
    Marketing: {
      styles: [
        'Corporate Professional Panning',
        'High Energy Transitions',
        'Bold Graphics Overlay',
        'Clean Product Reveal',
        'Dynamic Text-focused Motion',
      ],
      subjects: [
        'Team working in modern office',
        'Factory robotic precision',
        'Handshaking business deal',
        'Global network connection',
        'Innovation lab experiments',
        'Sustainable energy park',
      ],
    },
  },
  xe = {
    'Cinematic Motion': {
      styles: [
        'Slow Cinematic Zoom',
        'Soft Depth of Field',
        'Gentle Lighting Changes',
        'Subtle Motion',
      ],
      actions: [
        'Add slow cinematic zoom-in with',
        'Animate the scene with',
        'Create a moving cinematic shot using',
        'Enhance with a soft',
      ],
    },
    'Camera Movement': {
      styles: [
        'Smooth Camera Pan',
        'Cinematic Motion Blur',
        'Depth Animation',
        'Drone-style Reveal',
      ],
      actions: [
        'Apply smooth left-to-right camera pan with',
        'Create a drone-style upward camera movement with',
        'Add a sweeping orbital camera shot with',
        'Animate with a professional',
      ],
    },
    Environment: {
      styles: [
        'Realistic Rain',
        'Natural Wind motion',
        'Floating Fog',
        'Magical Glowing Particles',
      ],
      actions: [
        'Add realistic environmental effects like',
        'Enhance the atmosphere with',
        'Animate the background using',
        'Apply natural looking',
      ],
    },
    Character: {
      styles: [
        'Natural Body Motion',
        'Hair and Cloth Swaying',
        'Energetic Action',
        'Facial Retouching',
      ],
      actions: [
        'Animate the character with',
        'Add realistic movement to',
        'Create dynamic life-like motion in',
        'Enhance the subject with',
      ],
    },
    Loop: {
      styles: ['Seamless Loop', 'Continuous Motion', 'Infinite Sway', 'Cyclic Animation'],
      actions: [
        'Create a seamless loop animation with',
        'Apply continuous repeating motion like',
        'Animate for an infinite loop with',
        'Enhance as a perfect',
      ],
    },
  },
  ve = ({ isOpen: v, onClose: $, onSelect: O, mode: a = 'generate', referenceImage: y }) => {
    const [f, j] = o.useState(''),
      [g, M] = o.useState('All'),
      [d, k] = o.useState(1);
    o.useRef(null);
    const W = o.useMemo(() => {
        if (a === 'video') return pe;
        if (a === 'i2v') return ge;
        let e = a === 'edit' ? [...me] : [...he];
        return (a === 'edit' && y && e.splice(1, 0, { id: 'Smart Edit', icon: _ }), e);
      }, [a, y]),
      u = 20;
    (o.useEffect(() => {
      (M('All'), j(''), k(e => 1));
    }, [a]),
      o.useEffect(
        () => (
          v && (document.body.style.overflow = 'hidden'),
          () => {
            document.querySelectorAll('.modal-open-indicator').length <= 1 &&
              (document.body.style.overflow = '');
          }
        ),
        [v]
      ));
    const x = o.useMemo(() => {
        let e = [],
          i = 1;
        a === 'generate'
          ? (e.push({
              id: i++,
              title: 'Cinematic Portrait',
              prompt:
                'A cinematic portrait of a man standing in rain, dramatic lighting, 4K, ultra realistic',
              category: 'Realistic',
            }),
            e.push({
              id: i++,
              title: 'Instagram Post',
              prompt:
                'Aesthetic flat lay with coffee, laptop and sunlight, soft shadows, Instagram style',
              category: 'Social Media',
            }))
          : a === 'edit'
            ? (e.push({
                id: i++,
                title: 'Remove Background',
                prompt: 'Remove the background and replace with a modern office environment',
                category: 'Background Change',
              }),
              e.push({
                id: i++,
                title: 'Enhance Quality',
                prompt: 'Increase image sharpness, upscale to HD, improve facial details',
                category: 'Face',
              }))
            : a === 'video'
              ? (e.push({
                  id: i++,
                  title: 'Cinematic Rain Scene',
                  prompt:
                    'A cinematic video of a man walking alone in heavy rain at night, neon lights reflecting on wet streets, slow motion, dramatic lighting, 4K',
                  category: 'Cinematic',
                }),
                e.push({
                  id: i++,
                  title: 'Instagram Reel Aesthetic',
                  prompt:
                    'Aesthetic lifestyle reel with coffee, books and sunlight, soft transitions, smooth camera motion, warm tones',
                  category: 'Social Media',
                }),
                e.push({
                  id: i++,
                  title: 'Product Showcase',
                  prompt:
                    'Professional product video of a smartphone rotating with glowing lights, clean background, smooth transitions, studio lighting',
                  category: 'Product',
                }),
                e.push({
                  id: i++,
                  title: 'Travel Vlog',
                  prompt:
                    'A travel video showing mountains, waterfalls and drone shots, bright daylight, smooth cinematic transitions',
                  category: 'Travel',
                }))
              : a === 'i2v' &&
                (e.push({
                  id: i++,
                  title: 'Slow Cinematic Zoom',
                  prompt:
                    'Add slow cinematic zoom-in with soft depth of field, gentle lighting changes, and subtle motion',
                  category: 'Cinematic Motion',
                }),
                e.push({
                  id: i++,
                  title: 'Wind Effect',
                  prompt:
                    'Add natural wind motion, hair and clothes slightly moving, realistic environmental animation',
                  category: 'Environment',
                }),
                e.push({
                  id: i++,
                  title: 'Camera Pan',
                  prompt:
                    'Apply smooth left-to-right camera pan with cinematic motion blur and depth',
                  category: 'Camera Movement',
                }),
                e.push({
                  id: i++,
                  title: 'Rain Effect',
                  prompt: 'Add realistic rain with water drops, reflections, and dramatic lighting',
                  category: 'Environment',
                }),
                e.push({
                  id: i++,
                  title: 'Drone Shot',
                  prompt:
                    'Create a drone-style upward camera movement revealing surroundings with cinematic feel',
                  category: 'Camera Movement',
                }),
                e.push({
                  id: i++,
                  title: 'Parallax Effect',
                  prompt:
                    'Add 3D parallax motion separating foreground and background with smooth depth animation',
                  category: 'Cinematic Motion',
                }),
                e.push({
                  id: i++,
                  title: 'Cinematic Lighting',
                  prompt:
                    'Animate lighting changes with soft glow, shadows, and dramatic highlights',
                  category: 'Cinematic Motion',
                }),
                e.push({
                  id: i++,
                  title: 'Loop Animation',
                  prompt: 'Create a seamless loop animation with subtle continuous motion',
                  category: 'Loop',
                }),
                e.push({
                  id: i++,
                  title: 'Fantasy Glow',
                  prompt: 'Add magical glowing particles, floating lights, and fantasy atmosphere',
                  category: 'Fantasy',
                }),
                e.push({
                  id: i++,
                  title: 'Action Movement',
                  prompt:
                    'Add dynamic motion with fast camera movement and energetic scene transitions',
                  category: 'Cinematic Motion',
                }));
        const c = {
          ...(a === 'i2v' ? xe : a === 'video' ? fe : a === 'edit' ? { ...ye } : { ...ue }),
        };
        return (
          a === 'edit' &&
            y &&
            (c['Smart Edit'] = {
              styles: [
                'Enhance Lighting',
                'Upscale Details',
                'Cinematic Re-touch',
                'Professional Color Grade',
                'Studio Retouch',
              ],
              actions: [
                'Analyze and improve this image with',
                'Refine the textures and add',
                'Stylize the existing scene for better',
                'Polish the current frame using',
              ],
            }),
          Object.keys(c).forEach(s => {
            var E, P, R, D;
            const r = c[s];
            for (let F = 0; F < 150; F++) {
              const m =
                ((E = r.styles) == null
                  ? void 0
                  : E[Math.floor(Math.random() * r.styles.length)]) || 'Professional';
              if (a === 'edit' || a === 'i2v') {
                const p =
                  ((P = r.actions) == null
                    ? void 0
                    : P[Math.floor(Math.random() * r.actions.length)]) || 'Animate';
                e.push({
                  id: i++,
                  title: `${s} - ${m}`,
                  prompt: `${p} ${m} style, ensure high quality and professional output.`,
                  category: s,
                });
              } else if (a === 'video') {
                const p =
                  ((R = r.subjects) == null
                    ? void 0
                    : R[Math.floor(Math.random() * r.subjects.length)]) || 'Scene';
                e.push({
                  id: i++,
                  title: `${m} ${s}`,
                  prompt: `${m} of ${p}, cinematic camera, professional color grading, high bitrate, 4K resolution.`,
                  category: s,
                });
              } else {
                const p =
                  ((D = r.subjects) == null
                    ? void 0
                    : D[Math.floor(Math.random() * r.subjects.length)]) || 'Subject';
                e.push({
                  id: i++,
                  title: `${m} ${p}`,
                  prompt: `${m} of ${p}, cinematic lighting, masterpiece, 8k, professional.`,
                  category: s,
                });
              }
            }
          }),
          e
        );
      }, [a, y]),
      [l, z] = o.useState(() => {
        const e = localStorage.getItem(`aisa_fav_${a}`);
        return e ? JSON.parse(e) : [];
      }),
      [b, K] = o.useState(() => {
        const e = localStorage.getItem(`aisa_recent_${a}`);
        return e ? JSON.parse(e) : [];
      }),
      U = e => {
        const i = l.includes(e) ? l.filter(n => n !== e) : [...l, e];
        (z(i), localStorage.setItem(`aisa_fav_${a}`, JSON.stringify(i)));
      },
      N = (e, i) => {
        const n = [i, ...b.filter(c => c !== i)].slice(0, 10);
        (K(n), localStorage.setItem(`aisa_recent_${a}`, JSON.stringify(n)), O(e));
      },
      h = o.useMemo(
        () => (
          k(1),
          x.filter(e => {
            if (g === 'Trending')
              return b.includes(e.id) || l.slice(0, 5).includes(e.id) || e.id % 40 === 0;
            const i =
                e.title.toLowerCase().includes(f.toLowerCase()) ||
                e.prompt.toLowerCase().includes(f.toLowerCase()),
              n = g === 'All' || e.category === g;
            return i && n;
          })
        ),
        [f, g, b, l, x]
      );
    o.useMemo(() => h.slice(0, d * u), [h, d]);
    const C = o.useRef(!1),
      J = e => {
        C.current ||
          (window.requestAnimationFrame(() => {
            const { scrollTop: i, scrollHeight: n, clientHeight: c } = e.target;
            (n - i <= c + 100 && h.length > d * u && k(s => s + 1), (C.current = !1));
          }),
          (C.current = !0));
      },
      Z = () => {
        const e = x[Math.floor(Math.random() * x.length)];
        N(e.prompt, e.id);
      };
    return t.jsx(de, {
      children:
        v &&
        t.jsx('div', {
          className:
            'fixed inset-0 z-[1300] flex items-center justify-center p-2 sm:p-4 bg-slate-950/40 dark:bg-black/60 backdrop-blur-[6px] sm:backdrop-blur-[8px] overflow-y-auto lg:!left-[280px] modal-open-indicator',
          children: t.jsxs(I.div, {
            initial: { opacity: 0, scale: 0.95, y: 30 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: { opacity: 0, scale: 0.95, y: 30 },
            className:
              'relative w-full max-w-4xl h-[90vh] sm:h-[85vh] bg-white/70 rounded-[30px] sm:rounded-[40px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden border border-white/40 flex flex-col my-auto',
            children: [
              t.jsxs('div', {
                className: 'p-5 sm:p-8 bg-white/40 border-b border-black/[0.05] relative space-y-5',
                children: [
                  t.jsxs('div', {
                    className: 'flex items-center justify-between',
                    children: [
                      t.jsxs('div', {
                        className: 'flex items-center gap-4',
                        children: [
                          t.jsx('div', {
                            className:
                              'p-3 rounded-2xl bg-gradient-to-br from-primary to-indigo-600 shadow-xl shadow-primary/20',
                            children:
                              a === 'video'
                                ? t.jsx(V, { size: 24, className: 'text-white' })
                                : t.jsx(S, { size: 24, className: 'text-white' }),
                          }),
                          t.jsxs('div', {
                            children: [
                              t.jsxs('h2', {
                                className:
                                  'text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-none mb-1.5 flex items-center gap-2',
                                children: [
                                  a === 'video'
                                    ? 'AI Video Showcase'
                                    : a === 'edit'
                                      ? 'Magic Editor Library'
                                      : 'Dynamic Prompt Library',
                                  t.jsx('div', {
                                    className:
                                      'px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] uppercase font-black tracking-widest border border-primary/20',
                                    children:
                                      a === 'video'
                                        ? 'Video Mode'
                                        : a === 'edit'
                                          ? 'Edit Mode'
                                          : 'Image Mode',
                                  }),
                                ],
                              }),
                              t.jsx('p', {
                                className:
                                  'text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em] opacity-70',
                                children:
                                  a === 'video'
                                    ? 'High-end Cinematic Video Synthesis'
                                    : a === 'edit'
                                      ? 'Smart Suggestions for Image Modification'
                                      : 'Procedurally Generated AI Masterpieces',
                              }),
                            ],
                          }),
                        ],
                      }),
                      t.jsxs('div', {
                        className: 'flex items-center gap-2',
                        children: [
                          t.jsxs('button', {
                            onClick: Z,
                            className:
                              'hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-500/10 text-orange-600 text-xs font-black uppercase tracking-widest border border-orange-500/20 hover:bg-orange-500 hover:text-white transition-all shadow-sm',
                            children: [t.jsx(B, { size: 14 }), 'Surprise Me'],
                          }),
                          t.jsx('button', {
                            onClick: $,
                            className:
                              'p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors',
                            children: t.jsx(re, { size: 20 }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  t.jsxs('div', {
                    className: 'space-y-4',
                    children: [
                      t.jsxs('div', {
                        className: 'relative group',
                        children: [
                          t.jsx(T, {
                            className:
                              'absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors',
                            size: 18,
                          }),
                          t.jsx('input', {
                            type: 'text',
                            placeholder:
                              a === 'video'
                                ? 'Search cinematic shots, action scenes, or reels...'
                                : a === 'edit'
                                  ? 'Search for edit styles, filters, or effects...'
                                  : 'Search styles, subjects, or keywords...',
                            value: f,
                            onChange: e => j(e.target.value),
                            className:
                              'w-full pl-12 pr-4 py-4 bg-white/80 border-2 border-transparent focus:border-primary/20 rounded-[22px] text-sm font-bold placeholder:text-slate-400 focus:outline-none transition-all shadow-sm',
                          }),
                        ],
                      }),
                      t.jsx('div', {
                        className:
                          'flex items-center gap-2 overflow-x-auto pb-2 px-1 scrollbar-hide custom-scrollbar',
                        children: W.map(e => {
                          const i = e.icon,
                            n = g === e.id;
                          return t.jsxs(
                            'button',
                            {
                              onClick: () => M(e.id),
                              className: `flex items-center gap-2 px-5 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-wider transition-all whitespace-nowrap border ${n ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25' : 'bg-white/50 text-slate-600 border-white/80 hover:bg-white/80'}`,
                              children: [
                                t.jsx(i, { size: 14, className: n ? 'animate-bounce' : '' }),
                                e.id,
                              ],
                            },
                            e.id
                          );
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              t.jsxs('div', {
                onScroll: J,
                className:
                  'flex-1 overflow-y-auto p-4 sm:p-8 space-y-4 bg-slate-50/20 scrollbar-hide',
                children: [
                  h.slice(0, d * u).length > 0
                    ? t.jsx('div', {
                        className: 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6',
                        children: h
                          .slice(0, d * u)
                          .map((e, i) =>
                            t.jsxs(
                              I.div,
                              {
                                initial: { opacity: 0, y: 20 },
                                animate: { opacity: 1, y: 0 },
                                transition: { delay: (i % 20) * 0.02 },
                                className:
                                  'group relative bg-white/70 hover:bg-white rounded-[24px] p-5 sm:p-6 border border-white/80 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col min-h-[180px]',
                                children: [
                                  t.jsxs('div', {
                                    className: 'flex justify-between items-start mb-4',
                                    children: [
                                      t.jsxs('div', {
                                        className: 'flex items-center gap-2',
                                        children: [
                                          t.jsx('span', {
                                            className:
                                              'px-2.5 py-1 bg-primary/10 text-primary text-[8px] font-black uppercase tracking-widest rounded-lg border border-primary/5',
                                            children: e.category,
                                          }),
                                          b.includes(e.id) &&
                                            t.jsx('span', {
                                              className:
                                                'px-2.5 py-1 bg-green-500/10 text-green-600 text-[8px] font-black uppercase tracking-widest rounded-lg',
                                              children: 'Recently Used',
                                            }),
                                        ],
                                      }),
                                      t.jsx('button', {
                                        onClick: () => U(e.id),
                                        className: `p-2 rounded-xl transition-all ${l.includes(e.id) ? 'bg-red-50 text-red-500 scale-110 shadow-sm' : 'bg-slate-50 text-slate-400 hover:text-slate-600'}`,
                                        children: t.jsx(le, {
                                          size: 16,
                                          fill: l.includes(e.id) ? 'currentColor' : 'none',
                                        }),
                                      }),
                                    ],
                                  }),
                                  t.jsx('h4', {
                                    className:
                                      'font-extrabold text-slate-800 text-[15px] mb-2 leading-tight group-hover:text-primary transition-colors',
                                    children: e.title,
                                  }),
                                  t.jsx('p', {
                                    className:
                                      'text-[11px] text-slate-500 font-semibold leading-relaxed mb-5 line-clamp-3 opacity-80 group-hover:opacity-100',
                                    children: e.prompt,
                                  }),
                                  t.jsx('div', {
                                    className: 'mt-auto',
                                    children: t.jsxs('button', {
                                      onClick: () => N(e.prompt, e.id),
                                      className:
                                        'w-full py-3 rounded-xl bg-primary text-white text-[10px] font-black uppercase tracking-[0.15em] flex items-center justify-center gap-2 shadow-md shadow-primary/25',
                                      children: ['Use Prompt', t.jsx(ce, { size: 14 })],
                                    }),
                                  }),
                                ],
                              },
                              `${e.id}-${i}`
                            )
                          ),
                      })
                    : t.jsxs('div', {
                        className:
                          'flex flex-col items-center justify-center h-full py-20 opacity-30 text-center',
                        children: [
                          t.jsx(T, { size: 64, className: 'text-slate-400 mb-6' }),
                          t.jsx('h3', {
                            className:
                              'text-lg font-black text-slate-900 uppercase tracking-widest',
                            children: 'No matching prompts',
                          }),
                          t.jsx('p', {
                            className: 'text-xs font-bold text-slate-500 mt-1',
                            children: 'Try broadening your search or choosing "All"',
                          }),
                        ],
                      }),
                  h.length > d * u &&
                    t.jsx('div', {
                      className: 'flex justify-center py-8',
                      children: t.jsxs('div', {
                        className:
                          'flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/40 border border-white/60 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]',
                        children: [
                          t.jsx('div', {
                            className:
                              'w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin',
                          }),
                          'Scanning more masterpieces...',
                        ],
                      }),
                    }),
                ],
              }),
            ],
          }),
        }),
    });
  };
export { ve as P };
