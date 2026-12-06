// Briques partagées : fond parchemin, téléphone Android 3D, texte cinétique, logo, puces, odomètre.
import React from 'react';
import { Img, staticFile } from 'remotion';
import { useSceneFrame } from '../lib/time';
import { C, FONT } from '../theme';
import { EASE, alpha, clamp, hash01, mix, ramp, softShadow, springAt } from '../lib/motion';

// ───────────────────────── Fond ─────────────────────────

/** Fond parchemin avec lumière douce, vignette légère et grain fixe (déterministe). */
export const Paper: React.FC<{ tone?: 'light' | 'teal' | 'dark'; light?: { x: number; y: number } }> = ({ tone = 'light', light = { x: 0.5, y: 0.22 } }) => {
  const base = tone === 'teal' ? C.primary : tone === 'dark' ? C.iconBg : C.background;
  const glow = tone === 'light' ? 'rgba(255,253,248,0.95)' : tone === 'teal' ? 'rgba(40,120,112,0.55)' : 'rgba(70,80,70,0.45)';
  const edge = tone === 'light' ? 'rgba(120,100,70,0.10)' : 'rgba(0,0,0,0.35)';
  return (
    <div style={{ position: 'absolute', inset: 0, background: base, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 80% 55% at ${light.x * 100}% ${light.y * 100}%, ${glow} 0%, rgba(255,255,255,0) 70%)` }} />
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 95% 80% at 50% 50%, rgba(0,0,0,0) 60%, ${edge} 100%)` }} />
      <Grain opacity={tone === 'light' ? 0.05 : 0.07} />
    </div>
  );
};

let grainUrl: string | null = null;
const grain = () => {
  if (grainUrl) return grainUrl;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' seed='7' stitchTiles='stitch'/><feColorMatrix values='0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>`;
  grainUrl = `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
  return grainUrl;
};
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.05 }) => {
  const f = useSceneFrame();
  const ox = Math.floor(hash01(Math.floor(f / 2)) * 240);
  const oy = Math.floor(hash01(Math.floor(f / 2) + 9) * 240);
  return <div style={{ position: 'absolute', inset: 0, backgroundImage: grain(), backgroundPosition: `${ox}px ${oy}px`, opacity, mixBlendMode: 'multiply', pointerEvents: 'none' }} />;
};

// ───────────────────────── Téléphone ─────────────────────────

export const SCREEN_CSS_W = 390; // largeur CSS des captures (rendu @3x)
export const SCREEN_CSS_H = 844;

export interface PhonePose {
  x: number; // centre écran (px)
  y: number;
  w: number; // largeur de l'appareil (px)
  rx?: number;
  ry?: number;
  rz?: number;
  scale?: number;
  opacity?: number;
}

/** Téléphone Android (bords fins, poinçon caméra), en CSS 3D avec épaisseur. children = contenu de l'écran (repère CSS 390×844). */
export const Phone: React.FC<{ pose: PhonePose; children: React.ReactNode; dark?: boolean; statusTime?: string; shadow?: number; glare?: number }> = ({
  pose, children, dark = false, statusTime = '08:30', shadow = 1, glare = 0.5,
}) => {
  const { x, y, w, rx = 0, ry = 0, rz = 0, scale = 1, opacity = 1 } = pose;
  const bezel = w * 0.028;
  const screenW = w - bezel * 2;
  const k = screenW / SCREEN_CSS_W; // échelle CSS -> px
  const screenH = SCREEN_CSS_H * k;
  const h = screenH + bezel * 2;
  const radius = w * 0.115;
  const depth = w * 0.022;
  const layers = 7;
  // Reflet qui glisse avec la rotation.
  const glareX = 30 + ry * 2.2;
  return (
    <div style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, perspective: 2400, opacity }}>
      <div style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${scale})` }}>
        {/* ombre portée au sol */}
        <div style={{ position: 'absolute', inset: 0, borderRadius: radius, transform: `translateZ(${-depth - 2}px)`, boxShadow: `0 ${w * 0.06}px ${w * 0.16}px ${-w * 0.02}px rgba(20,40,36,${0.42 * shadow}), 0 ${w * 0.015}px ${w * 0.03}px rgba(20,40,36,${0.25 * shadow})` }} />
        {/* tranche (épaisseur) */}
        {Array.from({ length: layers }, (_, i) => (
          <div key={i} style={{ position: 'absolute', inset: 0, borderRadius: radius, background: i === 0 ? '#3a3d3b' : '#26292a', transform: `translateZ(${-(depth * (i + 1)) / layers}px)` }} />
        ))}
        {/* face avant */}
        <div style={{ position: 'absolute', inset: 0, borderRadius: radius, background: 'linear-gradient(145deg, #4a4e4c 0%, #1d1f1f 40%, #2b2e2d 70%, #545856 100%)', padding: w * 0.006, boxSizing: 'border-box' }}>
          <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: radius - w * 0.006, background: '#0c0d0d', padding: bezel - w * 0.006, boxSizing: 'border-box' }}>
            <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: radius - bezel, overflow: 'hidden', background: dark ? C.darkBg : C.background }}>
              <div style={{ position: 'absolute', left: 0, top: 0, width: SCREEN_CSS_W, height: SCREEN_CSS_H, transform: `scale(${k})`, transformOrigin: '0 0' }}>
                {children}
                <StatusBar dark={dark} time={statusTime} />
              </div>
              {/* reflet de verre */}
              <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: `linear-gradient(115deg, rgba(255,255,255,0) ${glareX}%, rgba(255,255,255,${0.16 * glare}) ${glareX + 9}%, rgba(255,255,255,0) ${glareX + 22}%)` }} />
            </div>
          </div>
        </div>
        {/* boutons latéraux */}
        <div style={{ position: 'absolute', right: -w * 0.012, top: h * 0.2, width: w * 0.014, height: h * 0.1, borderRadius: 4, background: '#3b3f3d' }} />
        <div style={{ position: 'absolute', right: -w * 0.012, top: h * 0.33, width: w * 0.014, height: h * 0.06, borderRadius: 4, background: '#3b3f3d' }} />
      </div>
    </div>
  );
};

/** Barre d'état Android dessinée par-dessus la capture (le web n'en a pas). */
const StatusBar: React.FC<{ dark: boolean; time: string }> = ({ dark, time }) => {
  const ink = dark ? '#E4E2DE' : C.onSurface;
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: SCREEN_CSS_W, height: 26, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: 22, top: 6, fontFamily: FONT.sans, fontWeight: 600, fontSize: 12.5, color: ink, letterSpacing: 0.2 }}>{time}</div>
      {/* poinçon caméra */}
      <div style={{ position: 'absolute', left: SCREEN_CSS_W / 2 - 6, top: 7, width: 12, height: 12, borderRadius: 6, background: '#0a0a0a', boxShadow: 'inset 0 0 0 2px #1b1b1b' }} />
      <svg width={52} height={14} viewBox="0 0 52 14" style={{ position: 'absolute', right: 18, top: 7 }}>
        <path d="M1 11 L7 5 L13 11 Z" fill={ink} opacity={0.9} transform="translate(0 -1)" />
        <path d="M17 12 L27 2 L27 12 Z" fill={ink} />
        <rect x={32} y={3} width={16} height={9} rx={2.2} fill="none" stroke={ink} strokeWidth={1.3} />
        <rect x={33.8} y={4.8} width={10} height={5.4} rx={1} fill={ink} />
        <rect x={48.6} y={5.6} width={1.6} height={3.8} rx={0.6} fill={ink} />
      </svg>
    </div>
  );
};

/** Hauteur (px CSS) de la barre d'état dessinée : la capture web n'en a pas, son contenu est décalé d'autant. */
export const STATUS_H = 26;
const TABBAR_H = 61;

/**
 * Capture d'écran (rendu @3x) dans le repère CSS de l'écran, avec défilement optionnel.
 * Le contenu commence sous la barre d'état (bande pleine couleur de fond, comme sur un vrai téléphone).
 * pinTabbar : pour une capture 844 qui contient la barre d'onglets, la garde collée en bas.
 */
export const Screen: React.FC<{ src: string; scroll?: number; cssH?: number; tabbar?: string; pinTabbar?: boolean; dark?: boolean; style?: React.CSSProperties }> = ({
  src, scroll = 0, cssH = SCREEN_CSS_H, tabbar, pinTabbar, dark, style,
}) => {
  const bg = dark ? C.darkBg : C.background;
  const url = staticFile(`screens/${src}`);
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: bg, ...style }}>
      <Img src={url} style={{ position: 'absolute', left: 0, top: STATUS_H - scroll, width: SCREEN_CSS_W, height: cssH, display: 'block' }} />
      {pinTabbar && (
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: SCREEN_CSS_W, height: TABBAR_H, overflow: 'hidden' }}>
          <Img src={url} style={{ position: 'absolute', left: 0, top: -(cssH - TABBAR_H), width: SCREEN_CSS_W, height: cssH, display: 'block' }} />
        </div>
      )}
      {tabbar && <Img src={staticFile(`screens/${tabbar}`)} style={{ position: 'absolute', left: 0, bottom: 0, width: SCREEN_CSS_W, height: TABBAR_H, display: 'block' }} />}
      <div style={{ position: 'absolute', left: 0, top: 0, width: SCREEN_CSS_W, height: STATUS_H, background: bg }} />
    </div>
  );
};

/**
 * Notification Android de l'app, dessinée en vectoriel (nette à toute taille).
 * Texte identique à celui que l'app programme (src/lib/notifications.ts + groupedNotificationBody).
 */
export const NOTIF_TITLE = 'Bonjour ! 3 plantes t’attendent';
export const NOTIF_BODY = 'Vérifie la terre de ta Monstera Deliciosa et de 2 autres plantes.';
export const Notif: React.FC<{ width: number; style?: React.CSSProperties }> = ({ width, style }) => {
  const u = width / 700; // dessinée pour 700 px de large
  return (
    <div style={{ width, boxSizing: 'border-box', display: 'flex', gap: 22 * u, padding: `${24 * u}px ${28 * u}px ${26 * u}px`, borderRadius: 34 * u, background: '#FFFFFF', border: `${1.5 * u}px solid ${alpha(C.onSurface, 0.07)}`, fontFamily: FONT.sans, ...style }}>
      <div style={{ flex: 'none', marginTop: 2 * u }}>
        <AppIcon size={64 * u} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 26 * u, fontWeight: 500, color: C.onSurfaceVariant }}>
          <span>Mind the Pot · 08:30</span>
          <span>maintenant</span>
        </div>
        <div style={{ marginTop: 6 * u, fontSize: 34 * u, fontWeight: 700, color: C.onSurface, letterSpacing: '-0.01em', lineHeight: 1.15 }}>{NOTIF_TITLE}</div>
        <div style={{ marginTop: 6 * u, fontSize: 32 * u, fontWeight: 400, color: C.onSurfaceVariant, lineHeight: 1.25 }}>{NOTIF_BODY}</div>
      </div>
    </div>
  );
};

// ───────────────────────── Texte cinétique ─────────────────────────

export interface Word {
  t: string;
  italic?: boolean;
  color?: string;
}

/** Mots qui entrent un par un : y 0.38em -> 0, flou 18 -> 0, opacité (carte blur-slide). */
export const WordsIn: React.FC<{
  words: (string | Word)[];
  start: number;
  each?: number;
  size: number;
  color?: string;
  font?: 'serif' | 'sans';
  weight?: number;
  align?: 'left' | 'center';
  lineHeight?: number;
  width?: number;
  dur?: number;
  exitAt?: number;
  style?: React.CSSProperties;
}> = ({ words, start, each = 4, size, color = C.onSurface, font = 'serif', weight = 600, align = 'center', lineHeight = 1.05, width, dur = 14, exitAt, style }) => {
  const f = useSceneFrame();
  const out = exitAt !== undefined ? ramp(f, exitAt, 8, EASE.exit) : 0;
  return (
    <div style={{ width, textAlign: align, lineHeight, fontSize: size, letterSpacing: font === 'serif' ? '-0.02em' : '-0.01em', color, opacity: 1 - out, transform: `translateY(${-out * 40}px)`, filter: out > 0.01 ? `blur(${out * 10}px)` : undefined, ...style }}>
      {words.map((w0, i) => {
        const w = typeof w0 === 'string' ? { t: w0 } : w0;
        if (w.t === '\n') return <br key={i} />;
        const p = ramp(f, start + i * each, dur, EASE.out);
        const fam = w.italic ? FONT.serifItalic : font === 'serif' ? FONT.serif : FONT.sans;
        return (
          <span key={i} style={{ display: 'inline-block', whiteSpace: 'pre', fontFamily: fam, fontWeight: font === 'serif' ? 600 : weight, color: w.color ?? color, opacity: p, transform: `translateY(${(1 - p) * 0.38}em)`, filter: p < 0.99 ? `blur(${(1 - p) * 18}px)` : undefined }}>
            {w.t}
            {i < words.length - 1 && words[i + 1] !== '\n' ? ' ' : ''}
          </span>
        );
      })}
    </div>
  );
};

/** Trait de marqueur sous un mot (carte marker-underline-title). */
export const Marker: React.FC<{ start: number; width: number; color?: string; dur?: number; thickness?: number; style?: React.CSSProperties }> = ({ start, width, color = C.accent, dur = 14, thickness = 14, style }) => {
  const f = useSceneFrame();
  const p = ramp(f, start, dur, EASE.out);
  return (
    <svg width={width} height={thickness * 2.4} viewBox={`0 0 ${width} ${thickness * 2.4}`} style={{ overflow: 'visible', ...style }}>
      <path d={`M ${thickness * 0.5} ${thickness * 1.5} Q ${width * 0.5} ${thickness * 0.7} ${width - thickness * 0.5} ${thickness * 1.1}`} stroke={color} strokeWidth={thickness} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} opacity={0.9} />
    </svg>
  );
};

// ───────────────────────── Logo ─────────────────────────

/**
 * Icône de l'app, relevée sur assets/images/icon.png (1024 px → repère 100) : coins r 17,7, anneau de rayon 21,9 et
 * d'épaisseur 6,15 centré en (49,86 ; 50,04), ouvert de 12 h 30 à 3 h ; la feuille est découpée de l'icône réelle
 * (public/brand/leaf.png, nervure comprise). draw : tracé de l'anneau, leaf : pousse de la feuille depuis sa tige (0 → 1).
 */
const LEAF = { x: 400 / 10.24, y: 402 / 10.24, w: 220 / 10.24, h: 270 / 10.24, ox: 422 / 10.24, oy: 667 / 10.24 };
export const AppIcon: React.FC<{ size: number; draw?: number; leaf?: number; bg?: boolean }> = ({ size, draw = 1, leaf = 1, bg = true }) => {
  const k = size / 100;
  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'inline-block', verticalAlign: 'top' }}>
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
        {bg && <rect x={0} y={0} width={100} height={100} rx={17.7} fill={C.iconBg} />}
        <path d="M 50.13 28.14 A 21.9 21.9 0 1 0 71.76 49.77" stroke={C.iconRing} strokeWidth={6.15} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} opacity={draw > 0.001 ? 1 : 0} />
      </svg>
      {leaf > 0.001 && (
        <Img
          src={staticFile('brand/leaf.png')}
          style={{ position: 'absolute', left: LEAF.x * k, top: LEAF.y * k, width: LEAF.w * k, height: LEAF.h * k, transform: `scale(${leaf})`, transformOrigin: `${(LEAF.ox - LEAF.x) * k}px ${(LEAF.oy - LEAF.y) * k}px` }}
        />
      )}
    </div>
  );
};

// ───────────────────────── Puces ─────────────────────────

export const Chip: React.FC<{ children: React.ReactNode; icon?: React.ReactNode; size?: number; style?: React.CSSProperties; tone?: 'light' | 'teal' }> = ({ children, icon, size = 40, style, tone = 'light' }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: size * 0.45, padding: `${size * 0.32}px ${size * 0.8}px ${size * 0.32}px ${size * 0.32}px`, borderRadius: 999,
    background: tone === 'light' ? 'linear-gradient(180deg, #FFFFFF 0%, #F7F5F0 100%)' : C.primary, color: tone === 'light' ? C.onSurface : '#fff',
    fontFamily: FONT.sans, fontWeight: 600, fontSize: size, letterSpacing: '-0.015em', whiteSpace: 'nowrap',
    boxShadow: `inset 0 1px 0 #fff, 0 0 0 1px ${alpha(C.onSurface, 0.06)}, ${softShadow(22, { color: '#1b3a36', strength: 1.1 })}`, ...style,
  }}>
    {icon && (
      <div style={{ width: size * 1.5, height: size * 1.5, borderRadius: size, background: tone === 'light' ? C.primary : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>{icon}</div>
    )}
    {children}
  </div>
);

/** Pop de puce (spring damping 13 / stiffness 190, scale 0.8 -> 1, glisse depuis le téléphone), puis flottement. */
export const chipPop = (f: number, t0: number, side: -1 | 1, phase = 0): React.CSSProperties => {
  const s = springAt(f, t0, { damping: 13, stiffness: 190 });
  const slide = ramp(f, t0, 20, EASE.snappy);
  const floatIn = ramp(f, t0 + 18, 24, EASE.smooth);
  const fl = Math.sin(f * 0.07 + phase) * 8 * floatIn;
  return {
    opacity: clamp((f - t0) / 5, 0, 1),
    transform: `translateX(${(side * (1 - slide) * -28).toFixed(2)}px) translateY(${fl.toFixed(2)}px) scale(${(0.8 + 0.2 * s).toFixed(4)})`,
    transformOrigin: side < 0 ? 'right center' : 'left center',
  };
};

// ───────────────────────── Icônes (style Material de l'app) ─────────────────────────

export const Ico: React.FC<{ k: 'water' | 'bell' | 'snooze' | 'leaf' | 'camera' | 'calendar' | 'chart' | 'book' | 'key' | 'moon' | 'list' | 'heart' | 'sparkle'; size?: number; color?: string }> = ({ k, size = 40, color = '#fff' }) => {
  const p = { fill: 'none', stroke: color, strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      {k === 'water' && <path d="M12 3 C15 8 18.5 11 18.5 14.5 A6.5 6.5 0 0 1 5.5 14.5 C5.5 11 9 8 12 3 Z" {...p} fill={color} stroke="none" />}
      {k === 'bell' && (<><path d="M6 16 V11 a6 6 0 0 1 12 0 V16 l1.5 2 H4.5 Z" {...p} /><path d="M10 20.5 a2 2 0 0 0 4 0" {...p} /></>)}
      {k === 'snooze' && (<><circle cx={12} cy={13} r={7.5} {...p} /><path d="M9.5 10.5 H14.5 L9.5 15.5 H14.5" {...p} /><path d="M4 5 L7 2.5 M20 5 L17 2.5" {...p} /></>)}
      {k === 'leaf' && (<><path d="M5 19 C5 9 11 4 20 4 C20 13 15 19 5 19 Z" {...p} /><path d="M5 19 L13 11" {...p} /></>)}
      {k === 'camera' && (<><path d="M4 8 H8 L9.5 5.5 H14.5 L16 8 H20 V19 H4 Z" {...p} /><circle cx={12} cy={13} r={3.5} {...p} /></>)}
      {k === 'calendar' && (<><rect x={4} y={5.5} width={16} height={14.5} rx={2.5} {...p} /><path d="M4 10 H20 M8.5 3.5 V7 M15.5 3.5 V7" {...p} /></>)}
      {k === 'chart' && <path d="M5 19 V12 M10 19 V8 M15 19 V13 M20 19 V5" {...p} />}
      {k === 'book' && (<><path d="M4 5.5 C7 4.5 10 4.5 12 6.5 C14 4.5 17 4.5 20 5.5 V19 C17 18 14 18 12 20 C10 18 7 18 4 19 Z" {...p} /><path d="M12 6.5 V20" {...p} /></>)}
      {k === 'key' && (<><circle cx={8} cy={12} r={4} {...p} /><path d="M12 12 H20 M17 12 V15 M20 12 V14.5" {...p} /></>)}
      {k === 'moon' && <path d="M19 14.5 A7.5 7.5 0 1 1 9.5 5 A6 6 0 0 0 19 14.5 Z" {...p} />}
      {k === 'list' && <path d="M8 6.5 H20 M8 12 H20 M8 17.5 H20 M4 6.5 H4.5 M4 12 H4.5 M4 17.5 H4.5" {...p} />}
      {k === 'heart' && <path d="M12 19.5 C5 15 3.5 11.5 3.5 9 A4.2 4.2 0 0 1 12 7.2 A4.2 4.2 0 0 1 20.5 9 C20.5 11.5 19 15 12 19.5 Z" {...p} />}
      {k === 'sparkle' && (<><path d="M11 3.5 C11.7 8.2 14.3 10.8 19 11.5 C14.3 12.2 11.7 14.8 11 19.5 C10.3 14.8 7.7 12.2 3 11.5 C7.7 10.8 10.3 8.2 11 3.5 Z" {...p} fill={color} stroke="none" /><path d="M18.5 15.5 C18.8 17.4 19.6 18.2 21.5 18.5 C19.6 18.8 18.8 19.6 18.5 21.5 C18.2 19.6 17.4 18.8 15.5 18.5 C17.4 18.2 18.2 17.4 18.5 15.5 Z" {...p} fill={color} stroke="none" /></>)}
    </svg>
  );
};

/** Logo Google Play (version 2022, tracé officiel ; source : Wikimedia Commons, Google_Play_2022_icon.svg). */
export const PlayLogo: React.FC<{ size: number }> = ({ size }) => (
  <svg width={(size * 28.99) / 31.99} height={size} viewBox="0 0 28.99 31.99">
    <path d="M13.54 15.28.12 29.34a3.66 3.66 0 0 0 5.33 2.16l15.1-8.6Z" fill="#EA4335" />
    <path d="m27.11 12.89-6.53-3.74-7.35 6.45 7.38 7.28 6.48-3.7a3.54 3.54 0 0 0 1.5-4.79 3.62 3.62 0 0 0-1.5-1.5z" fill="#FBBC04" />
    <path d="M.12 2.66a3.57 3.57 0 0 0-.12.92v24.84a3.57 3.57 0 0 0 .12.92L14 15.64Z" fill="#4285F4" />
    <path d="m13.64 16 6.94-6.85L5.5.51A3.73 3.73 0 0 0 3.63 0 3.64 3.64 0 0 0 .12 2.65Z" fill="#34A853" />
  </svg>
);

// ───────────────────────── Odomètre ─────────────────────────

const DIGITS = '0123456789';
/** Colonne de chiffres continue (pos = position sur la bande, peut être fractionnaire). */
export const DigitColumn: React.FC<{ pos: number; size: number; color: string; font?: string; blur?: number }> = ({ pos, size, color, font = FONT.serif, blur = 0 }) => {
  const lineH = size * 1.08;
  const p = ((pos % 10) + 10) % 10;
  return (
    <span style={{ display: 'inline-block', overflow: 'hidden', height: lineH, verticalAlign: 'bottom' }}>
      <span style={{ display: 'block', transform: `translateY(${-p * lineH}px)`, filter: blur > 0.3 ? `blur(${blur.toFixed(2)}px)` : undefined }}>
        {(DIGITS + DIGITS).split('').map((d, j) => (
          <span key={j} style={{ display: 'block', height: lineH, lineHeight: `${lineH}px`, fontFamily: font, fontWeight: 600, fontSize: size, color, fontVariantNumeric: 'tabular-nums', textAlign: 'center' }}>{d}</span>
        ))}
      </span>
    </span>
  );
};

/** Nombre affiché par odomètre : value continue, chaque colonne roule selon sa puissance de 10. */
export const Odometer: React.FC<{ value: number; digits: number; size: number; color: string; font?: string; vel?: number; hideLeadingZeros?: boolean }> = ({ value, digits, size, color, font, vel = 0, hideLeadingZeros = true }) => {
  const cols = [] as React.ReactNode[];
  for (let d = digits - 1; d >= 0; d--) {
    const pw = Math.pow(10, d);
    // Les colonnes de rang supérieur ne roulent que lors du passage de la colonne inférieure (comme un vrai compteur).
    const lower = value % pw;
    const carry = pw > 1 ? clamp((lower - (pw - 1)) / 1, 0, 1) : 0;
    const pos = Math.floor(value / pw) + carry;
    const w = !hideLeadingZeros || d === 0 ? 1 : clamp(value - (pw - 1), 0, 1);
    cols.push(
      <span key={d} style={{ display: 'inline-flex', justifyContent: 'center', width: `${w * 0.62}em`, overflow: 'hidden', fontSize: size, opacity: w * w }}>
        <DigitColumn pos={pos} size={size} color={color} font={font} blur={d === 0 ? Math.min(6, vel * 4) : 0} />
      </span>,
    );
  }
  return <span style={{ display: 'inline-flex', alignItems: 'flex-end' }}>{cols}</span>;
};

export const lerp = mix;
