// Plantes en motion design, dans le style plat de l'app (illustrations PlantAvatar / onboarding) :
// aplats sarcelle / sauge, pot terre cuite à rebord. Chaque plante est une fonction pure de
// (growth, wilt, frame, seed) : les tiges se dessinent (pathLength), les feuilles se déplient avec
// un léger dépassement, ondulent doucement, et fanent (inclinaison + couleur) quand wilt -> 1.
import React, { useId } from 'react';
import { C } from '../theme';
import { EASE, clamp, hash01, mix, mixColor, ramp } from '../lib/motion';

export type Species = 'monstera' | 'snake' | 'pilea' | 'fern' | 'cactus' | 'pothos' | 'calathea';

type LeafKind = 'monstera' | 'heart' | 'blade' | 'round' | 'oval' | 'frond';

interface LeafSpec {
  kind: LeafKind;
  bx: number; // base de la tige (x, au niveau de la terre)
  ex: number; // extrémité de tige saine
  ey: number;
  wx: number; // extrémité de tige fanée
  wy: number;
  a: number; // angle de la feuille (deg, 0 = vers le haut)
  wa: number; // angle fanée
  len: number;
  wid: number;
  tone: number; // index dans C.leaf
  start: number; // moment d'apparition dans growth (0–1)
  curve?: number; // courbure de la tige
  stemW?: number;
}

const SPECIES: Record<Species, LeafSpec[]> = {
  monstera: [
    { kind: 'monstera', bx: -6, ex: -118, ey: -150, wx: -150, wy: -70, a: -52, wa: -120, len: 150, wid: 78, tone: 1, start: 0.0, curve: -30 },
    { kind: 'monstera', bx: 8, ex: 112, ey: -178, wx: 150, wy: -90, a: 46, wa: 118, len: 160, wid: 84, tone: 0, start: 0.12, curve: 34 },
    { kind: 'monstera', bx: 0, ex: -26, ey: -236, wx: -70, wy: -150, a: -10, wa: -95, len: 170, wid: 90, tone: 2, start: 0.28, curve: -10 },
    { kind: 'monstera', bx: 4, ex: 54, ey: -112, wx: 90, wy: -40, a: 72, wa: 140, len: 128, wid: 66, tone: 1, start: 0.46, curve: 18 },
    { kind: 'monstera', bx: -4, ex: -140, ey: -56, wx: -150, wy: 10, a: -86, wa: -150, len: 118, wid: 60, tone: 0, start: 0.62, curve: -16 },
    { kind: 'monstera', bx: 2, ex: 30, ey: -300, wx: -10, wy: -210, a: 16, wa: -70, len: 150, wid: 80, tone: 3, start: 0.78, curve: 6 },
  ],
  snake: [
    { kind: 'blade', bx: -34, ex: -34, ey: 0, wx: -34, wy: 0, a: -14, wa: -62, len: 300, wid: 30, tone: 0, start: 0.0 },
    { kind: 'blade', bx: 6, ex: 6, ey: 0, wx: 6, wy: 0, a: 3, wa: 40, len: 360, wid: 34, tone: 1, start: 0.1 },
    { kind: 'blade', bx: 40, ex: 40, ey: 0, wx: 40, wy: 0, a: 20, wa: 72, len: 270, wid: 28, tone: 5, start: 0.25 },
    { kind: 'blade', bx: -12, ex: -12, ey: 0, wx: -12, wy: 0, a: -4, wa: -30, len: 240, wid: 26, tone: 2, start: 0.45 },
    { kind: 'blade', bx: 22, ex: 22, ey: 0, wx: 22, wy: 0, a: 9, wa: 55, len: 200, wid: 24, tone: 0, start: 0.65 },
  ],
  pilea: [
    { kind: 'round', bx: 0, ex: -84, ey: -150, wx: -120, wy: -60, a: -20, wa: -80, len: 66, wid: 66, tone: 2, start: 0.0, curve: -26, stemW: 4 },
    { kind: 'round', bx: 0, ex: 92, ey: -160, wx: 128, wy: -64, a: 22, wa: 80, len: 68, wid: 68, tone: 4, start: 0.1, curve: 26, stemW: 4 },
    { kind: 'round', bx: 0, ex: -10, ey: -230, wx: -50, wy: -150, a: -4, wa: -60, len: 72, wid: 72, tone: 3, start: 0.22, curve: -6, stemW: 4 },
    { kind: 'round', bx: 0, ex: 130, ey: -84, wx: 140, wy: -10, a: 60, wa: 120, len: 58, wid: 58, tone: 2, start: 0.36, curve: 30, stemW: 4 },
    { kind: 'round', bx: 0, ex: -136, ey: -78, wx: -140, wy: 0, a: -60, wa: -120, len: 58, wid: 58, tone: 4, start: 0.5, curve: -30, stemW: 4 },
    { kind: 'round', bx: 0, ex: 48, ey: -246, wx: 10, wy: -170, a: 12, wa: 70, len: 62, wid: 62, tone: 3, start: 0.64, curve: 10, stemW: 4 },
    { kind: 'round', bx: 0, ex: -54, ey: -116, wx: -80, wy: -50, a: -30, wa: -90, len: 54, wid: 54, tone: 2, start: 0.78, curve: -12, stemW: 4 },
  ],
  fern: [
    { kind: 'frond', bx: -10, ex: -150, ey: -120, wx: -170, wy: -20, a: 0, wa: 0, len: 210, wid: 26, tone: 3, start: 0.0, curve: -90 },
    { kind: 'frond', bx: 10, ex: 150, ey: -130, wx: 170, wy: -24, a: 0, wa: 0, len: 210, wid: 26, tone: 4, start: 0.12, curve: 90 },
    { kind: 'frond', bx: -4, ex: -60, ey: -230, wx: -130, wy: -110, a: 0, wa: 0, len: 240, wid: 28, tone: 2, start: 0.26, curve: -50 },
    { kind: 'frond', bx: 4, ex: 70, ey: -236, wx: 130, wy: -110, a: 0, wa: 0, len: 240, wid: 28, tone: 3, start: 0.4, curve: 50 },
    { kind: 'frond', bx: 0, ex: 6, ey: -280, wx: -40, wy: -170, a: 0, wa: 0, len: 260, wid: 28, tone: 5, start: 0.56, curve: 10 },
  ],
  cactus: [
    { kind: 'oval', bx: 0, ex: 0, ey: 0, wx: 0, wy: 0, a: 0, wa: -8, len: 250, wid: 86, tone: 4, start: 0, stemW: 0 },
  ],
  pothos: [
    { kind: 'heart', bx: -70, ex: -150, ey: 60, wx: -150, wy: 120, a: -150, wa: -175, len: 56, wid: 34, tone: 2, start: 0.0, curve: -60 },
    { kind: 'heart', bx: 70, ex: 150, ey: 90, wx: 150, wy: 140, a: 150, wa: 175, len: 56, wid: 34, tone: 4, start: 0.1, curve: 60 },
    { kind: 'heart', bx: -20, ex: -70, ey: -110, wx: -110, wy: -40, a: -30, wa: -100, len: 70, wid: 44, tone: 3, start: 0.2, curve: -20 },
    { kind: 'heart', bx: 20, ex: 72, ey: -100, wx: 110, wy: -30, a: 34, wa: 100, len: 70, wid: 44, tone: 2, start: 0.3, curve: 20 },
    { kind: 'heart', bx: 0, ex: 4, ey: -160, wx: -30, wy: -90, a: 4, wa: -60, len: 74, wid: 46, tone: 5, start: 0.42, curve: 6 },
    { kind: 'heart', bx: -70, ex: -130, ey: 150, wx: -130, wy: 190, a: -170, wa: -180, len: 50, wid: 30, tone: 3, start: 0.55, curve: -50 },
    { kind: 'heart', bx: 70, ex: 126, ey: 190, wx: 126, wy: 210, a: 170, wa: 180, len: 50, wid: 30, tone: 3, start: 0.66, curve: 50 },
    { kind: 'heart', bx: -10, ex: -100, ey: -40, wx: -120, wy: 10, a: -70, wa: -130, len: 60, wid: 38, tone: 4, start: 0.78, curve: -30 },
  ],
  calathea: [
    { kind: 'oval', bx: -6, ex: -96, ey: -160, wx: -140, wy: -70, a: -34, wa: -110, len: 150, wid: 50, tone: 1, start: 0.0, curve: -16, stemW: 5 },
    { kind: 'oval', bx: 6, ex: 100, ey: -170, wx: 140, wy: -80, a: 36, wa: 110, len: 150, wid: 50, tone: 0, start: 0.12, curve: 16, stemW: 5 },
    { kind: 'oval', bx: 0, ex: -10, ey: -220, wx: -60, wy: -140, a: -6, wa: -80, len: 160, wid: 54, tone: 5, start: 0.26, curve: -4, stemW: 5 },
    { kind: 'oval', bx: 4, ex: 140, ey: -70, wx: 150, wy: 0, a: 74, wa: 140, len: 130, wid: 44, tone: 1, start: 0.42, curve: 30, stemW: 5 },
    { kind: 'oval', bx: -4, ex: -140, ey: -60, wx: -150, wy: 6, a: -76, wa: -140, len: 130, wid: 44, tone: 0, start: 0.58, curve: -30, stemW: 5 },
  ],
};

// Contours de feuilles, base en (0,0), pointe vers -y.
const heartPath = (L: number, w: number) =>
  `M0 0 C ${w * 0.35} ${L * 0.12} ${w * 1.05} ${L * 0.02} ${w * 0.95} ${-L * 0.4} ` +
  `C ${w * 0.85} ${-L * 0.8} ${w * 0.3} ${-L * 0.98} 0 ${-L} ` +
  `C ${-w * 0.3} ${-L * 0.98} ${-w * 0.85} ${-L * 0.8} ${-w * 0.95} ${-L * 0.4} ` +
  `C ${-w * 1.05} ${L * 0.02} ${-w * 0.35} ${L * 0.12} 0 0 Z`;

const lancePath = (L: number, w: number) =>
  `M0 0 C ${w * 0.95} ${-L * 0.22} ${w * 0.7} ${-L * 0.78} 0 ${-L} C ${-w * 0.7} ${-L * 0.78} ${-w * 0.95} ${-L * 0.22} 0 0 Z`;

const bladePath = (L: number, w: number) =>
  `M${-w} 0 C ${-w * 1.15} ${-L * 0.45} ${-w * 0.55} ${-L * 0.82} 0 ${-L} C ${w * 0.45} ${-L * 0.8} ${w * 1.12} ${-L * 0.42} ${w} 0 Z`;

const ovalPath = (L: number, w: number) =>
  `M0 0 C ${w * 1.05} ${-L * 0.1} ${w * 0.95} ${-L * 0.86} 0 ${-L} C ${-w * 0.95} ${-L * 0.86} ${-w * 1.05} ${-L * 0.1} 0 0 Z`;

// Fenêtres de la monstera : coins fins côté nervure, larges vers le bord.
const monsteraSlits = (L: number, w: number) => {
  const out: string[] = [];
  for (let k = 0; k < 3; k++) {
    const y0 = -L * (0.3 + 0.18 * k);
    const y1 = -L * (0.18 + 0.2 * k);
    for (const s of [-1, 1]) {
      const xr = s * w * 0.18;
      const xe = s * w * 1.2;
      out.push(`M${xr} ${y0 - 2} L${xe} ${y1 - 9} L${xe} ${y1 + 5} L${xr} ${y0 + 2} Z`);
    }
  }
  return out;
};

const quad = (x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, t: number) => {
  const u = 1 - t;
  return { x: u * u * x0 + 2 * u * t * cx + t * t * x1, y: u * u * y0 + 2 * u * t * cy + t * t * y1 };
};

interface PlantProps {
  species: Species;
  growth?: number; // 0 -> 1
  wilt?: number; // 0 -> 1
  frame?: number; // pour l'ondulation
  seed?: number;
  size?: number; // largeur rendue en px
  showPot?: boolean;
  potScale?: number;
  sway?: number; // amplitude d'ondulation (deg)
  style?: React.CSSProperties;
  bloom?: number; // fleur du cactus 0 -> 1
  leafScale?: number; // taille du feuillage (croissance réelle : les feuilles grandissent, le pot non)
}

export const Plant: React.FC<PlantProps> = ({
  species, growth = 1, wilt = 0, frame = 0, seed = 1, size = 400, showPot = true, potScale = 1, sway = 1.8, style, bloom, leafScale = 1,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const leaves = SPECIES[species];
  const jit = (i: number, k: number) => hash01(seed * 31.7 + i * 7.3 + k * 1.91) - 0.5;
  const leafColor = (tone: number) => mixColor(C.leaf[tone % C.leaf.length], C.wilt, wilt * 0.85);

  const nodes: React.ReactNode[] = [];

  if (species === 'cactus') {
    const g = clamp(growth, 0, 1);
    const grow = ramp(g, 0, 0.75, EASE.land);
    const arm1 = ramp(g, 0.35, 0.4, EASE.land);
    const arm2 = ramp(g, 0.55, 0.4, EASE.land);
    const lean = wilt * -9 + Math.sin(frame * 0.05 + seed) * sway * 0.25;
    const col = leafColor(4);
    const colD = mixColor(col, '#0a2a26', 0.25);
    const H = 250 * grow;
    const bl = bloom ?? ramp(g, 0.8, 0.2, EASE.land);
    nodes.push(
      <g key="cactus" transform={`rotate(${lean}) scale(1 ${1 - wilt * 0.12})`}>
        {/* bras gauche */}
        <g transform={`translate(-38 ${-H * 0.42}) scale(${arm1})`}>
          <path d="M0 0 H-34 a22 22 0 0 1 -22 -22 V-70 a22 22 0 0 1 44 0 V-22 H0 Z" fill={colD} />
        </g>
        {/* bras droit */}
        <g transform={`translate(38 ${-H * 0.6}) scale(${arm2})`}>
          <path d="M0 0 H34 a22 22 0 0 0 22 -22 V-60 a22 22 0 0 0 -44 0 V-22 H0 Z" fill={colD} />
        </g>
        <rect x={-44} y={-H} width={88} height={H + 10} rx={44} fill={col} />
        <rect x={-6} y={-H + 26} width={12} height={Math.max(0, H - 30)} rx={6} fill="#ffffff" opacity={0.12} />
        {Array.from({ length: 10 }, (_, k) => (
          <circle key={k} cx={(k % 2 ? 1 : -1) * 22} cy={-H + 40 + k * (H / 11)} r={2.6} fill="#F2F0ED" opacity={0.8 * grow} />
        ))}
        {/* fleur corail (accent) */}
        <g transform={`translate(0 ${-H + 4}) scale(${bl})`}>
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <ellipse key={k} cx={0} cy={-14} rx={9} ry={16} fill={C.accent} transform={`rotate(${k * 60})`} opacity={0.95} />
          ))}
          <circle r={8} fill="#F6C9A8" />
        </g>
      </g>,
    );
  } else {
    leaves.forEach((s, i) => {
      // Fenêtre de croissance de cette feuille.
      const span = 0.32;
      const lp = clamp((growth - s.start * (1 - span)) / span, 0, 1);
      if (lp <= 0) return;
      const stemP = ramp(lp, 0, 0.55, EASE.out);
      const leafP = ramp(lp, 0.3, 0.7, EASE.land);
      const ex = (mix(s.ex, s.wx, wilt) + jit(i, 1) * 16) * leafScale;
      const ey = (mix(s.ey, s.wy, wilt) + jit(i, 2) * 14) * leafScale;
      const sw = Math.sin(frame * 0.07 + i * 1.37 + seed) * sway * (1 - wilt * 0.6);
      const ang = mix(s.a, s.wa, wilt) + jit(i, 3) * 8 + sw + (1 - leafP) * -s.a * 0.35;
      const col = leafColor(s.tone);
      const L = s.len * (1 + jit(i, 4) * 0.12) * leafScale;
      const Wd = s.wid * (1 + jit(i, 5) * 0.1) * leafScale;

      if (s.kind === 'blade') {
        // Feuilles de sansevieria : pas de tige, la lame sort de la terre.
        const scY = leafP * (1 - wilt * 0.15);
        nodes.push(
          <g key={i} transform={`translate(${s.bx} 6) rotate(${ang}) scale(${Math.min(1, leafP * 1.1)} ${scY})`}>
            <path d={bladePath(L, Wd)} fill={col} />
            <path d={bladePath(L * 0.9, Wd * 0.42)} fill="#ffffff" opacity={0.1} />
            {[0.25, 0.45, 0.65].map((y, k) => (
              <path key={k} d={`M${-Wd * 0.8} ${-L * y} q ${Wd * 0.8} ${-10} ${Wd * 1.6} 0`} stroke="#ffffff" strokeOpacity={0.12} strokeWidth={4} fill="none" />
            ))}
          </g>,
        );
        return;
      }

      if (s.kind === 'frond') {
        // Fronde de fougère : tige arquée + folioles qui se déroulent de la base vers la pointe.
        const cx = s.bx + (s.curve ?? 0);
        const cy = ey * 0.9 - 40;
        const stemLen = stemP;
        const pts: React.ReactNode[] = [];
        const n = 11;
        for (let k = 1; k <= n; k++) {
          const t = k / (n + 1);
          if (t > stemLen) break;
          const p = quad(s.bx, 6, cx, cy, ex, ey, t);
          const p2 = quad(s.bx, 6, cx, cy, ex, ey, Math.min(1, t + 0.01));
          const dir = (Math.atan2(p2.y - p.y, p2.x - p.x) * 180) / Math.PI + 90;
          const unf = ramp(stemLen - t, 0, 0.18, EASE.land);
          const fl = (1 - t * 0.7) * 46 * unf;
          for (const side of [-1, 1]) {
            pts.push(
              <path key={`${k}${side}`} d={lancePath(fl, 9 * (1 - t * 0.5))} fill={col}
                transform={`translate(${p.x} ${p.y}) rotate(${dir + side * (62 + wilt * 30)})`} />,
            );
          }
        }
        nodes.push(
          <g key={i}>
            <path d={`M${s.bx} 6 Q ${cx} ${cy} ${ex} ${ey}`} stroke={col} strokeWidth={4} fill="none" strokeLinecap="round"
              pathLength={1} strokeDasharray="1" strokeDashoffset={1 - stemLen} />
            {pts}
          </g>,
        );
        return;
      }

      // Tige + feuille.
      const cxp = s.bx + (ex - s.bx) * 0.15 + (s.curve ?? 0);
      const cyp = ey * 0.55;
      const stemCol = mixColor(col, '#0b2f2b', 0.15);
      const stemW = s.stemW ?? 6;
      const tip = quad(s.bx, 8, cxp, cyp, ex, ey, stemP);
      let leaf: React.ReactNode = null;
      const sc = leafP;
      if (s.kind === 'monstera') {
        const mid = `${uid}m${i}`;
        leaf = (
          <g>
            <defs>
              <mask id={mid} maskUnits="userSpaceOnUse" x={-L * 2} y={-L * 2} width={L * 4} height={L * 4}>
                <path d={heartPath(L, Wd)} fill="#fff" />
                {monsteraSlits(L, Wd).map((d, k) => <path key={k} d={d} fill="#000" />)}
                <ellipse cx={Wd * 0.42} cy={-L * 0.72} rx={4} ry={7} fill="#000" />
                <ellipse cx={-Wd * 0.45} cy={-L * 0.6} rx={4} ry={7} fill="#000" />
              </mask>
            </defs>
            <g mask={`url(#${mid})`}>
              <path d={heartPath(L, Wd)} fill={col} />
              <path d={`M0 0 L0 ${-L * 0.92}`} stroke="#ffffff" strokeOpacity={0.16} strokeWidth={3} />
            </g>
          </g>
        );
      } else if (s.kind === 'heart') {
        leaf = (
          <g>
            <path d={heartPath(L, Wd)} fill={col} />
            <path d={`M0 -4 L0 ${-L * 0.85}`} stroke="#ffffff" strokeOpacity={0.18} strokeWidth={2.5} />
            <path d={heartPath(L * 0.6, Wd * 0.35)} fill="#ffffff" opacity={0.08} transform={`translate(${Wd * 0.25} ${-L * 0.25})`} />
          </g>
        );
      } else if (s.kind === 'round') {
        leaf = (
          <g>
            <ellipse cx={0} cy={-L * 0.5} rx={Wd * 0.5} ry={L * 0.44} fill={col} />
            <circle cx={0} cy={-L * 0.52} r={3.2} fill="#ffffff" opacity={0.35} />
            <path d={`M0 ${-L * 0.52} L0 ${-L * 0.88}`} stroke="#ffffff" strokeOpacity={0.16} strokeWidth={2} />
          </g>
        );
      } else if (s.kind === 'oval') {
        const cid = `${uid}c${i}`;
        leaf = (
          <g clipPath={`url(#${cid})`}>
            <defs>
              <clipPath id={cid}><path d={ovalPath(L, Wd)} /></clipPath>
            </defs>
            <path d={ovalPath(L, Wd)} fill={col} />
            <path d={ovalPath(L * 0.86, Wd * 0.42)} fill={mixColor(col, C.inversePrimary, 0.35)} opacity={0.7} transform={`translate(0 ${-L * 0.06})`} />
            {[0.2, 0.34, 0.48, 0.62, 0.76].map((y, k) => (
              <g key={k}>
                <path d={`M0 ${-L * y} q ${Wd * 0.4} ${-L * 0.03} ${Wd * 0.72} ${-L * 0.09}`} stroke={C.primary} strokeOpacity={0.45} strokeWidth={3} fill="none" />
                <path d={`M0 ${-L * y} q ${-Wd * 0.4} ${-L * 0.03} ${-Wd * 0.72} ${-L * 0.09}`} stroke={C.primary} strokeOpacity={0.45} strokeWidth={3} fill="none" />
              </g>
            ))}
            <path d={`M0 0 L0 ${-L * 0.95}`} stroke="#ffffff" strokeOpacity={0.25} strokeWidth={2} />
          </g>
        );
      }
      nodes.push(
        <g key={i}>
          <path d={`M${s.bx} 8 Q ${cxp} ${cyp} ${ex} ${ey}`} stroke={stemCol} strokeWidth={stemW} fill="none" strokeLinecap="round"
            pathLength={1} strokeDasharray="1" strokeDashoffset={1 - stemP} />
          {sc > 0.001 && (
            <g transform={`translate(${tip.x} ${tip.y}) rotate(${ang}) scale(${sc} ${sc * (1 - wilt * 0.08)})`}>{leaf}</g>
          )}
        </g>,
      );
    });
  }

  const potW = 210 * potScale;
  return (
    <svg width={size} height={size * 1.25} viewBox="-200 -420 400 500" style={{ overflow: 'visible', ...style }}>
      {nodes}
      {showPot && (
        <g transform={`scale(${potScale})`}>
          <path d={`M-95 18 L95 18 L80 140 Q78 150 68 150 L-68 150 Q-78 150 -80 140 Z`} fill={C.pot} />
          <path d={`M30 18 L95 18 L80 140 Q78 150 68 150 L22 150 Z`} fill={C.potShade} opacity={0.35} />
          <rect x={-potW / 2 / potScale} y={-10} width={potW / potScale} height={32} rx={8} fill={C.potRim} />
          <rect x={-potW / 2 / potScale + 8} y={-8} width={potW / potScale - 16} height={4} rx={2} fill="#ffffff" opacity={0.16} />
        </g>
      )}
    </svg>
  );
};

/** Goutte d'eau (forme de l'icône « water » de l'app). */
export const Drop: React.FC<{ size: number; color?: string; style?: React.CSSProperties }> = ({ size, color = C.primary, style }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 40 52" style={style}>
    <path d="M20 2 C 26 14 36 24 36 34 A16 16 0 0 1 4 34 C 4 24 14 14 20 2 Z" fill={color} />
    <path d="M12 34 a8 8 0 0 0 6 8" stroke="#ffffff" strokeOpacity={0.5} strokeWidth={3} fill="none" strokeLinecap="round" />
  </svg>
);
