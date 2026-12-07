#!/usr/bin/env node
// Visuels Google Play de Mind the Pot : captures légendées (téléphone 1080x1920, tablette 1440x2560),
// image de présentation 1024x500 et icône 512, dans le style de l'app (« Botanical Calm » :
// parchemin, sarcelle, Fraunces / Commissioner / Red Hat Mono, icônes MaterialCommunityIcons).
//
//   node store/render-mockups.mjs [store/mockups.config.json] [filtre] [écran]
//     filtre : "phone-fr", "tablet-en", "feature-it", "icon" pour ne rendre qu'une partie ("all" : tout)
//     écran : clé d'un écran ("check") pour ne refaire que lui, sans image de présentation ni icône
//
// Entrées : captures brutes store/raw/<phone|tablet>/<langue>/<fichier> (voir store/capture.sh).
// Sorties : store/play/<langue>/{phone,tablet}/<n>-<clé>.jpg, store/play/<langue>/feature-graphic.jpg,
// store/play/icon-512.png. Rendu par Chrome sans interface ; JPEG via `sips` (macOS).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const cwd = process.cwd();
const cfgPath = resolve(cwd, process.argv[2] || 'store/mockups.config.json');
const only = process.argv[3] && process.argv[3] !== 'all' ? process.argv[3] : undefined;
const onlyScreen = process.argv[4];
const C = JSON.parse(readFileSync(cfgPath, 'utf8'));
const P = (p) => resolve(cwd, p);
const url = (p) => 'file://' + P(p);

const CHROME = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(
  (p) => p && existsSync(p),
);
if (!CHROME) throw new Error('Google Chrome introuvable (CHROME=/chemin/vers/chrome)');

const OUT = P(C.out || 'store/play');
const RAW = C.raw || 'store/raw';
const TMP = P('store/.tmp-mockups');
const GLYPHS = JSON.parse(readFileSync(P('node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/MaterialCommunityIcons.json'), 'utf8'));
const glyph = (name) => {
  const code = GLYPHS[name];
  if (code === undefined) throw new Error(`icône inconnue : ${name}`);
  return `&#${code};`;
};

const T = C.theme;
const VARIANTS = {
  light: { bg: T.parchment, ink: T.ink, muted: T.inkMuted, accent: T.teal, eyebrow: T.teal, chip: '#FFFFFF', chipInk: T.ink, chipSub: T.inkMuted, iconBg: T.tealContainer, iconInk: T.teal },
  sage: { bg: T.sage, ink: T.ink, muted: T.inkMuted, accent: T.teal, eyebrow: T.teal, chip: '#FFFFFF', chipInk: T.ink, chipSub: T.inkMuted, iconBg: T.tealContainer, iconInk: T.teal },
  dark: { bg: T.deep, ink: '#F2F0ED', muted: '#BFD3D0', accent: T.mint, eyebrow: T.mint, chip: '#FBF9F5', chipInk: T.ink, chipSub: T.inkMuted, iconBg: T.teal, iconInk: '#FFFFFF' },
};

// Téléphone : capture 1080x2400 dans un cadre de 760 px de large, qui déborde en bas du visuel.
// Tablette : capture 1600x2560 (barre des tâches rognée), cadre de 1120 px, entièrement visible.
const DEVICES = {
  phone: { w: 1080, h: 1920, scale: 1, frameW: 740, top: 520, bezel: 16, radius: 96, captureW: 1080, captureH: 2400, crop: 0, ...C.devices?.phone },
  tablet: { w: 1440, h: 2560, scale: 1.333, frameW: 1150, top: 800, bezel: 22, radius: 70, captureW: 1600, captureH: 2560, crop: 125, ...C.devices?.tablet },
};

const font = (family, file, weight = 400, style = 'normal') =>
  `@font-face { font-family: '${family}'; font-weight: ${weight}; font-style: ${style}; src: url('${url(file)}'); }`;
const FONTS = [
  font('Fraunces', C.fonts.display, 600),
  font('Fraunces', C.fonts.displayItalic, 600, 'italic'),
  font('Commissioner', C.fonts.body, 500),
  font('Commissioner', C.fonts.bodyBold, 600),
  font('RedHatMono', C.fonts.mono, 500),
  font('MDI', 'node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialCommunityIcons.ttf'),
].join('\n');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Feuilles décoratives (traits fins) : la signature visuelle de l'icône, en filigrane. */
const leaf = (x, y, size, rot, color, opacity) => `
  <svg class="leaf" style="left:${x}px;top:${y}px;width:${size}px;height:${size}px;transform:rotate(${rot}deg);opacity:${opacity}" viewBox="0 0 100 100" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round">
    <path d="M18 86 C18 40 46 14 90 10 C88 56 62 84 18 86 Z"/><path d="M18 86 C40 62 58 42 78 22"/>
  </svg>`;

/** Arc de l'icône (le « C » sarcelle), en grand derrière le téléphone. */
const arc = (cx, cy, r, color, width, opacity) => `
  <svg class="arc" style="left:${cx - r}px;top:${cy - r}px;width:${r * 2}px;height:${r * 2}px;opacity:${opacity}" viewBox="0 0 200 200" fill="none">
    <path d="M100 18 A82 82 0 1 0 182 100" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>
  </svg>`;

function chipHtml(chip, v, s) {
  const pos = chip.side === 'left' ? `left:${Math.round(48 * s)}px` : `right:${Math.round(48 * s)}px`;
  // `gap: n` : pastille centrée sur la n-ième bande vide gardée d'un écran resserré (voir `compact`).
  const at = chip.gap !== undefined ? `top:0px" data-gap="${chip.gap}` : `top:${Math.round(chip.y * s)}px`;
  return `<div class="chip" style="${pos};${at}">
    <div class="ic">${glyph(chip.icon)}</div>
    <div class="ct"><div class="cx">${esc(chip.text)}</div>${chip.sub ? `<div class="cs">${esc(chip.sub)}</div>` : ''}</div>
  </div>`;
}

function screenHtml(dev, lang, screen, index) {
  // `compact[appareil].device` : cadre propre à cet écran (ex. tablette plus large une fois resserrée).
  const d = { ...DEVICES[dev], ...screen.compact?.[dev]?.device };
  const s = d.scale;
  const v = VARIANTS[screen.variant || 'light'];
  const copy = C.copy[lang]?.[screen.key];
  if (!copy) throw new Error(`texte manquant : ${lang}.${screen.key}`);
  const [l1, l2] = copy.title;
  const capH = d.captureH - d.crop;
  const innerW = d.frameW - d.bezel * 2;
  const innerH = Math.round((innerW * capH) / d.captureW);
  const img = url(`${RAW}/${dev}/${lang}/${screen.file}`);
  // Titre : 92 px, réduit pour les langues longues (au-delà de ~17 caractères par ligne).
  const longest = Math.max(...copy.title.map((l) => [...l].length));
  const titlePx = Math.round(Math.min(92, (92 * 17.5) / Math.max(17.5, longest)) * s);
  // Position d'une pastille : `screens[].chips[i]` ; surcharges par appareil (`chips[i].tablet`) et,
  // pour une langue dont la mise en page décale l'écran, `copy[langue][écran].chips[i].phone`.
  // `screens[].compact[appareil]` : voir compactScript().
  const compact = screen.compact?.[dev];
  const chips = (copy.chips || [])
    .map((c, i) => {
      const base = screen.chips?.[i] || {};
      return chipHtml({ ...base, ...c, ...base[dev], ...c[dev] }, v, s);
    })
    .join('');
  const deco =
    screen.variant === 'dark'
      ? arc(d.w * 0.86, d.top + 260 * s, 430 * s, T.mint, 7, 0.16) + leaf(-40 * s, d.h - 520 * s, 380 * s, -8, T.mint, 0.18)
      : arc(d.w * 0.84, d.top + 240 * s, 430 * s, T.teal, 7, 0.08) + leaf(-50 * s, d.h - 560 * s, 400 * s, -6, T.teal, 0.12);
  return `<!doctype html><meta charset="utf-8"><style>${FONTS}
  * { box-sizing: border-box; margin: 0; }
  html, body { width: ${d.w}px; height: ${d.h}px; overflow: hidden; }
  body { position: relative; background: ${v.bg}; font-family: Commissioner, sans-serif; }
  .glow { position: absolute; inset: 0; background:
    radial-gradient(${Math.round(900 * s)}px ${Math.round(700 * s)}px at 85% 30%, ${screen.variant === 'dark' ? '#1B5E5A' : '#FFFFFF'}${screen.variant === 'dark' ? 'cc' : 'b3'} 0, transparent 70%),
    radial-gradient(${Math.round(800 * s)}px ${Math.round(800 * s)}px at 0% 100%, ${screen.variant === 'dark' ? '#002A27' : T.tealContainer}${screen.variant === 'dark' ? 'ff' : '99'} 0, transparent 70%); }
  .leaf, .arc { position: absolute; }
  .cap { position: absolute; left: ${Math.round(88 * s)}px; right: ${Math.round(88 * s)}px; top: ${Math.round(118 * s)}px; }
  .eyebrow { display: flex; align-items: center; gap: ${Math.round(18 * s)}px; font-family: RedHatMono, monospace; font-weight: 500;
    font-size: ${Math.round(27 * s)}px; letter-spacing: .16em; text-transform: uppercase; color: ${v.eyebrow}; }
  .num { display: inline-grid; place-items: center; height: ${Math.round(46 * s)}px; padding: 0 ${Math.round(16 * s)}px; border-radius: 999px;
    border: ${Math.max(2, Math.round(2 * s))}px solid ${v.eyebrow}; letter-spacing: .06em; }
  h1 { margin-top: ${Math.round(34 * s)}px; font-family: Fraunces, serif; font-weight: 600; font-size: ${titlePx}px; line-height: 1.04;
    letter-spacing: -0.022em; color: ${v.ink}; }
  h1 em { display: block; font-style: italic; color: ${v.accent}; }
  .frame { position: absolute; left: 50%; top: ${d.top}px; width: ${d.frameW}px; transform: translateX(-50%); padding: ${d.bezel}px;
    border-radius: ${d.radius}px; background: linear-gradient(145deg, #2A2C29, #121311 60%);
    box-shadow: 0 0 0 ${Math.round(2 * s)}px #3A3C38 inset, 0 ${Math.round(60 * s)}px ${Math.round(120 * s)}px -${Math.round(30 * s)}px rgba(0,40,36,.45), 0 ${Math.round(24 * s)}px ${Math.round(48 * s)}px -${Math.round(12 * s)}px rgba(0,0,0,.25); }
  .frame::before, .frame::after { content: ''; position: absolute; right: -${Math.round(5 * s)}px; width: ${Math.round(6 * s)}px; border-radius: 4px; background: #1D1F1C; }
  .frame::before { top: ${Math.round(220 * s)}px; height: ${Math.round(120 * s)}px; } .frame::after { top: ${Math.round(380 * s)}px; height: ${Math.round(70 * s)}px; }
  .screen { width: ${innerW}px; height: ${innerH}px; border-radius: ${d.radius - d.bezel}px; overflow: hidden; background: #FBF9F5 url('${img}') top / 100% auto no-repeat; }
  .chip { position: absolute; display: flex; align-items: center; gap: ${Math.round(22 * s)}px; max-width: ${Math.round(640 * s)}px;
    padding: ${Math.round(22 * s)}px ${Math.round(34 * s)}px ${Math.round(22 * s)}px ${Math.round(22 * s)}px; border-radius: ${Math.round(40 * s)}px;
    background: ${v.chip}; box-shadow: 0 ${Math.round(24 * s)}px ${Math.round(60 * s)}px -${Math.round(18 * s)}px rgba(0,40,36,.38), 0 ${Math.round(2 * s)}px ${Math.round(6 * s)}px rgba(0,0,0,.06); }
  .ic { flex: none; display: grid; place-items: center; width: ${Math.round(76 * s)}px; height: ${Math.round(76 * s)}px; border-radius: 50%;
    background: ${v.iconBg}; color: ${v.iconInk}; font-family: MDI; font-size: ${Math.round(42 * s)}px; line-height: 1; }
  .cx { font-weight: 600; font-size: ${Math.round(33 * s)}px; line-height: 1.15; color: ${v.chipInk}; }
  .cs { margin-top: ${Math.round(4 * s)}px; font-family: RedHatMono, monospace; font-weight: 500; font-size: ${Math.round(26 * s)}px; color: ${v.chipSub}; }
  </style>
  <div class="glow"></div>${deco}
  <div class="frame"><div class="screen"></div></div>
  ${chips}
  <div class="cap">
    <div class="eyebrow"><span class="num">${String(index + 1).padStart(2, '0')}</span><span>${esc(copy.eyebrow)}</span></div>
    <h1>${esc(l1)}${l2 ? `<em>${esc(l2)}</em>` : ''}</h1>
  </div>${
    compact
      ? compactScript({
          src: img,
          // "visible" : juste ce que le cadre montre (le téléphone déborde en bas du visuel).
          target: compact.height === 'visible' ? Math.round(((d.h - d.top - d.bezel) * d.captureW) / innerW) : compact.height,
          minRun: compact.minRun ?? 160,
          minKeep: compact.minKeep ?? 96,
          k: innerW / d.captureW,
          crop: d.crop,
          innerH,
          top: d.top,
          bezel: d.bezel,
          frame: compact.frame,
        })
      : ''
  }`;
}

/**
 * Écran resserré : certains écrans centrent peu de contenu, ce qui laisse de grandes bandes vides sur
 * un écran haut. Le script repère les bandes de fond uni (toute la largeur) d'au moins `minRun` px et les
 * raccourcit à parts égales, jamais sous `minKeep` px, jusqu'à la hauteur `target` (px de capture) :
 * c'est l'écran tel qu'il s'affiche sur un appareil plus court (contenu centré, boutons en bas).
 * `frame: "bottom" | "center"` raccourcit aussi le cadre (tablette, entièrement visible) en gardant son bas
 * en place, ou en le centrant entre le titre et le bas du visuel.
 * Les pastilles `gap: n` sont centrées sur la n-ième bande gardée.
 */
function compactScript(P) {
  return `<script>
  (async () => {
    const P = ${JSON.stringify(P)};
    const img = new Image();
    img.src = P.src;
    await img.decode();
    await document.fonts.ready;
    const w = img.naturalWidth, h = img.naturalHeight;
    const src = document.createElement('canvas');
    src.width = w; src.height = h;
    const g = src.getContext('2d');
    g.drawImage(img, 0, 0);
    const px = g.getImageData(0, 0, w, h).data;
    const empty = (y) => {
      const r = (y * w + 4) * 4;
      for (let x = 0; x < w; x += 3) {
        const i = (y * w + x) * 4;
        if (Math.abs(px[i] - px[r]) > 6 || Math.abs(px[i + 1] - px[r + 1]) > 6 || Math.abs(px[i + 2] - px[r + 2]) > 6) return false;
      }
      return true;
    };
    // Bandes vides intérieures (celle qui touche le bas de la capture n'est pas comptée).
    const runs = [];
    for (let y = 0, start = -1; y < h; y++) {
      const e = empty(y);
      if (e && start < 0) start = y;
      if (!e && start >= 0) { if (y - start >= P.minRun) runs.push({ start, len: y - start }); start = -1; }
    }
    const room = runs.reduce((t, r) => t + r.len - P.minKeep, 0);
    const ratio = room > 0 ? Math.min(1, Math.max(0, h - P.target) / room) : 0;
    const out = document.createElement('canvas');
    out.width = w;
    out.height = h - runs.reduce((t, r) => t + (r.cut = Math.round((r.len - P.minKeep) * ratio)), 0);
    const o = out.getContext('2d');
    const centers = [];
    let sy = 0, dy = 0;
    for (const r of runs) {
      const from = r.start + Math.round((r.len - r.cut) / 2);
      centers.push(dy + (r.start - sy) + (r.len - r.cut) / 2);
      o.drawImage(src, 0, sy, w, from - sy, 0, dy, w, from - sy);
      dy += from - sy;
      sy = from + r.cut;
    }
    o.drawImage(src, 0, sy, w, h - sy, 0, dy, w, h - sy);
    const screen = document.querySelector('.screen');
    const frame = document.querySelector('.frame');
    screen.style.backgroundImage = 'none';
    out.style.cssText = 'display:block;width:100%';
    screen.appendChild(out);
    let top = P.top;
    if (P.frame === 'bottom' || P.frame === 'center') {
      const innerH = Math.round((out.height - P.crop) * P.k);
      if (P.frame === 'bottom') top += P.innerH - innerH;
      else {
        // Centré entre le bas du titre et le bas du visuel.
        const cap = document.querySelector('.cap').getBoundingClientRect().bottom;
        top = Math.round(cap + (document.body.clientHeight - cap - innerH - 2 * P.bezel) / 2);
      }
      screen.style.height = innerH + 'px';
      frame.style.top = top + 'px';
    }
    for (const chip of document.querySelectorAll('.chip[data-gap]')) {
      const c = centers[+chip.dataset.gap];
      if (c !== undefined) chip.style.top = Math.round(top + P.bezel + c * P.k - chip.offsetHeight / 2) + 'px';
    }
    document.body.dataset.compact = JSON.stringify({ runs, height: out.height, centers });
  })();
  </script>`;
}

function featureHtml(lang) {
  const F = C.feature;
  const copy = C.copy[lang].feature;
  const img = url(`${RAW}/phone/${lang}/${F.screen}`);
  return `<!doctype html><meta charset="utf-8"><style>${FONTS}
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1024px; height: 500px; overflow: hidden; }
  body { position: relative; background: ${T.deep}; font-family: Commissioner, sans-serif; }
  .glow { position: absolute; inset: 0; background:
    radial-gradient(520px 420px at 78% 40%, #1B5E5Acc 0, transparent 70%),
    radial-gradient(420px 380px at 0% 100%, #002A27 0, transparent 70%); }
  .leaf, .arc { position: absolute; }
  .txt { position: absolute; left: 64px; top: 0; bottom: 0; width: 540px; display: flex; flex-direction: column; justify-content: center; }
  .brand { display: flex; align-items: center; gap: 18px; }
  .brand img { width: 64px; height: 64px; border-radius: 16px; box-shadow: 0 10px 24px -8px rgba(0,0,0,.5); }
  .brand span { font-family: RedHatMono, monospace; font-weight: 500; font-size: 18px; letter-spacing: .18em; text-transform: uppercase; color: ${T.mint}; }
  h1 { margin-top: 26px; font-family: Fraunces, serif; font-weight: 600; font-size: ${copy.size || 58}px; line-height: 1.04; letter-spacing: -0.02em; color: #F2F0ED; }
  h1 span, h1 em { display: block; width: max-content; }
  h1 em { font-style: italic; color: ${T.mint}; }
  .phone { position: absolute; right: 70px; top: 52px; width: 300px; padding: 8px; border-radius: 42px; transform: rotate(-7deg);
    background: linear-gradient(145deg, #2A2C29, #121311 60%); box-shadow: 0 0 0 1px #3A3C38 inset, 0 40px 80px -20px rgba(0,0,0,.55); }
  .screen { width: 284px; height: 631px; border-radius: 35px; background: #FBF9F5 url('${img}') top / 100% auto no-repeat; }
  </style>
  <div class="glow"></div>
  ${arc(800, 230, 260, T.mint, 7, 0.18)}${leaf(500, 300, 230, -10, T.mint, 0.16)}
  <div class="phone"><div class="screen"></div></div>
  <div class="txt">
    <div class="brand"><img src="${url(C.icon)}"><span>Mind the Pot</span></div>
    <h1><span>${esc(copy.title[0])}</span><em>${esc(copy.title[1])}</em></h1>
  </div>
  <script>
  // Chaque ligne du slogan tient sur une ligne : la taille baisse jusqu'à ce que la plus longue rentre.
  document.fonts.ready.then(() => {
    const h1 = document.querySelector('h1');
    const max = h1.parentElement.clientWidth;
    let size = parseFloat(getComputedStyle(h1).fontSize);
    while (size > 34 && Math.max(...[...h1.children].map((e) => e.offsetWidth)) > max) h1.style.fontSize = --size + 'px';
  });
  </script>`;
}

function shoot(html, name, w, h) {
  const page = join(TMP, `${name}.html`);
  const png = join(TMP, `${name}.png`);
  writeFileSync(page, html);
  execFileSync(
    CHROME,
    ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--force-device-scale-factor=1', `--window-size=${w},${h}`, '--virtual-time-budget=5000', `--screenshot=${png}`, 'file://' + page],
    { stdio: 'ignore' },
  );
  return png;
}

/** Google Play veut du JPEG ou du PNG 24 bits sans transparence. */
function toJpeg(png, out) {
  mkdirSync(dirname(out), { recursive: true });
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '92', png, '--out', out], { stdio: 'ignore' });
}

rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });
let n = 0;
for (const lang of C.languages) {
  for (const dev of C.devicesToRender) {
    if (only && only !== `${dev}-${lang}`) continue;
    C.screens.forEach((screen, i) => {
      if (onlyScreen && screen.key !== onlyScreen) return;
      if (!existsSync(P(`${RAW}/${dev}/${lang}/${screen.file}`))) {
        console.warn(`capture absente : ${RAW}/${dev}/${lang}/${screen.file}`);
        return;
      }
      const d = DEVICES[dev];
      toJpeg(shoot(screenHtml(dev, lang, screen, i), `${dev}-${lang}-${i}`, d.w, d.h), join(OUT, lang, dev, `${i + 1}-${screen.key}.jpg`));
      n++;
    });
  }
  if (!onlyScreen && (!only || only === `feature-${lang}`) && existsSync(P(`${RAW}/phone/${lang}/${C.feature.screen}`))) {
    toJpeg(shoot(featureHtml(lang), `feature-${lang}`, 1024, 500), join(OUT, lang, 'feature-graphic.jpg'));
    n++;
  }
}
if (!onlyScreen && (!only || only === 'icon')) {
  // Icône Play : carré plein (Google arrondit lui-même), PNG sans transparence.
  const out = join(OUT, 'icon-512.png');
  mkdirSync(OUT, { recursive: true });
  execFileSync('sips', ['-z', '512', '512', '-s', 'format', 'png', P(C.playIcon), '--out', out], { stdio: 'ignore' });
  n++;
}
rmSync(TMP, { recursive: true, force: true });
console.log(`${n} visuels écrits dans ${OUT}`);
