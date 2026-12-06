// Plan 10 (outro-group-photo-launch) : un élément de chaque plan vole vers le centre et entoure le logo,
// le logo est tamponné sur le temps 96, mouvement de grue, lumière de scène, pollen qui monte, tenue finale.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useSceneFrame } from '../lib/time';
import { C, FONT } from '../theme';
import { EASE, bezier, clamp, hash01, mix, ramp, softShadow, springAt } from '../lib/motion';
import { AppIcon, Ico, Notif, Odometer, Paper, PlayLogo } from '../components/kit';
import { Plant, type Species } from '../components/Plant';
import { GrowthScene } from '../GrowthPhoto';
import { BEAT, SHOTS } from '../timeline';

const DUR = SHOTS.outro.dur;
const FLY = bezier(0.34, 1.4, 0.44, 1);
const STAMP = Math.round(2 * BEAT); // temps 96
const WORD = 'Mind the Pot';

type El = { cue: number; x: number; y: number; dx: number; dy: number; rot: number; node: React.ReactNode };

export const Outro: React.FC = () => {
  const f = useSceneFrame();
  const crane = ramp(f, 0, 40, EASE.out);
  const slowPush = 0.035 * ramp(f, 36, DUR - 36, EASE.smooth);
  const back = ramp(f, STAMP - 2, 8, EASE.out); // les éléments reculent quand le logo arrive

  // Un élément par grand moment du film ; tous à ≥ 96 px des bords, au-dessus du logo (zones sûres TikTok / Reels).
  const els: El[] = [
    { cue: -3, x: 540, y: 330, dx: 0, dy: -480, rot: -2.5, node: (
      <div style={{ borderRadius: 34, boxShadow: softShadow(20, { color: '#1b3a36' }) }}><Notif width={700} /></div>) },
    { cue: 0, x: 250, y: 650, dx: -460, dy: -120, rot: -6, node: (
      <div style={{ width: 300, padding: 14, paddingBottom: 18, background: '#fff', borderRadius: 20, boxShadow: softShadow(18, { color: '#1b3a36' }) }}>
        <div style={{ width: 272, height: 204, borderRadius: 12, overflow: 'hidden' }}><GrowthScene growth={1} width={272} height={204} frame={f} /></div>
        <div style={{ fontFamily: FONT.serif, fontSize: 36, marginTop: 10, color: C.onSurface }}>Aujourd’hui</div>
      </div>) },
    { cue: 3, x: 785, y: 575, dx: 520, dy: -100, rot: 5, node: (
      <div style={{ padding: '16px 32px', borderRadius: 34, background: C.primary, color: '#fff', boxShadow: softShadow(18, { color: '#0b2421' }), display: 'flex', alignItems: 'flex-end', gap: 12 }}>
        <Odometer value={150} digits={3} size={92} color="#fff" />
        <span style={{ fontFamily: FONT.serif, fontSize: 46, marginBottom: 14 }}>plantes</span>
      </div>) },
    { cue: 6, x: 735, y: 728, dx: 500, dy: 120, rot: 3, node: (
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 26px 14px 16px', borderRadius: 999, background: C.statusPostponed, color: '#fff', fontFamily: FONT.sans, fontWeight: 600, fontSize: 36, whiteSpace: 'nowrap', boxShadow: softShadow(18, { color: '#1B2C35' }) }}>
        <Ico k="snooze" size={38} /> Encore humide <span style={{ fontFamily: FONT.mono, background: C.statusPostponedContainer, color: C.statusPostponed, borderRadius: 999, padding: '2px 14px' }}>+4 j</span>
      </div>) },
  ];

  const iconS = springAt(f, STAMP, { damping: 12, stiffness: 180 });
  const stampPunch = f >= STAMP ? 1 + 0.05 * (1 - ramp(f, STAMP, 10, EASE.out)) : 1;
  const stage = ramp(f, STAMP, 10, EASE.out) * (1 - 0.4 * ramp(f, STAMP + 12, 20, EASE.smooth));
  const tagIn = ramp(f, STAMP + 22, 12, EASE.out);
  const rule = ramp(f, STAMP + 18, 12, EASE.out);
  const cta = springAt(f, STAMP + 34, { damping: 13, stiffness: 170 }); // appel à l'action tôt : ≥ 2,5 s à l'écran

  return (
    <AbsoluteFill>
      <Paper light={{ x: 0.5, y: 0.42 }} />
      {/* lumière de scène derrière le logo */}
      <div style={{ position: 'absolute', left: 540 - 650, top: 380, width: 1300, height: 1100, background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(147,210,204,0.55) 0%, rgba(147,210,204,0) 70%)', opacity: stage }} />
      {/* bande de lumière d'ouverture */}
      <div style={{ position: 'absolute', top: -200, left: mix(-700, 1500, ramp(f, 1, 14, EASE.linear)), width: 520, height: 2400, transform: 'rotate(14deg)', background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.6), rgba(255,255,255,0))', opacity: 0.5 }} />

      <AbsoluteFill style={{ perspective: 1400 }}>
        <AbsoluteFill style={{ transform: `rotateX(${mix(4, 0, crane)}deg) scale(${mix(1.06, 1, crane) + slowPush})`, transformOrigin: '50% 55%' }}>
          {/* rangée de plantes en bas */}
          {(['snake', 'monstera', 'pilea', 'fern', 'cactus', 'calathea'] as Species[]).map((sp, i) => {
            const g = ramp(f, 4 + i * 4, 30, EASE.out);
            const size = i === 1 ? 300 : 220;
            const x = [80, 300, 470, 640, 800, 960][i];
            return (
              <div key={sp} style={{ position: 'absolute', left: x - size / 2, top: 1880 - size * 1.425, opacity: 1 - back * 0.12 }}>
                <Plant species={sp} growth={g} frame={f} seed={i + 20} size={size} />
              </div>
            );
          })}
          {els.map((e, i) => {
            const t = ramp(f, e.cue, 12, FLY);
            if (f < e.cue) return null;
            const settle = ramp(f, e.cue + 9, 7, EASE.out);
            const press = 1 - 0.015 * Math.sin(settle * Math.PI);
            return (
              <div key={i} style={{ position: 'absolute', left: e.x, top: e.y, transform: `translate(-50%, -50%) translate(${(1 - t) * e.dx}px, ${(1 - t) * e.dy}px) rotate(${e.rot * (1 + (1 - t) * 2)}deg) scale(${mix(1.12, 1, t) * press})`, opacity: clamp(t * 3, 0, 1) * (1 - back * 0.12), filter: `saturate(${1 - back * 0.08})` }}>
                {e.node}
              </div>
            );
          })}
          {/* logo + mot-symbole */}
          <div style={{ position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', transform: `scale(${stampPunch})` }}>
            <div style={{ display: 'inline-block', transform: `scale(${mix(1.8, 1, iconS)})`, opacity: clamp(iconS * 3, 0, 1), filter: 'drop-shadow(0 30px 46px rgba(20,40,36,0.32))' }}>
              <AppIcon size={200} draw={ramp(f, STAMP, 14, EASE.swift)} leaf={ramp(f, STAMP + 6, 14, EASE.land)} />
            </div>
            <div style={{ marginTop: 30, fontFamily: FONT.serif, fontWeight: 600, fontSize: 132, color: C.onSurface, letterSpacing: '-0.025em', lineHeight: 1 }}>
              {WORD.split('').map((ch, i) => {
                const p = ramp(f, STAMP + 8 + i * 1.8, 8, EASE.out);
                return <span key={i} style={{ display: 'inline-block', whiteSpace: 'pre', opacity: p, transform: `scale(${mix(1.6, 1, p)})`, transformOrigin: '50% 100%', filter: p < 0.99 ? `blur(${(1 - p) * 6}px)` : undefined }}>{ch}</span>;
              })}
            </div>
            <div style={{ margin: '26px auto 0', width: 560 * rule, height: 4, borderRadius: 2, background: C.accent }} />
            {/* slogan : répond à l'accroche « Ta plante a soif » */}
            <div style={{ marginTop: 24, fontFamily: FONT.serif, fontWeight: 600, fontSize: 58, lineHeight: 1.1, letterSpacing: '-0.02em', color: C.onSurface, opacity: tagIn, transform: `translateY(${(1 - tagIn) * 16}px)` }}>
              Tes plantes n’auront
              <br />
              plus jamais <span style={{ fontFamily: FONT.serifItalic, color: C.accent }}>soif.</span>
            </div>
          </div>
          {/* appel à l'action */}
          <div style={{ position: 'absolute', left: 0, right: 0, top: 1372, display: 'flex', justifyContent: 'center', opacity: clamp(cta * 2, 0, 1), transform: `translateY(${(1 - cta) * 40}px) scale(${mix(0.9, 1, cta)})` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '18px 50px 18px 18px', borderRadius: 999, background: C.primary, color: '#fff', fontFamily: FONT.sans, fontWeight: 600, fontSize: 54, letterSpacing: '-0.015em', whiteSpace: 'nowrap', boxShadow: softShadow(22, { color: '#0b2421', strength: 1.2 }) }}>
              <span style={{ width: 72, height: 72, borderRadius: 36, background: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', paddingLeft: 4, boxSizing: 'border-box' }}>
                <PlayLogo size={38} />
              </span>
              Télécharge l’app
            </div>
          </div>
          {/* pollen qui monte */}
          {Array.from({ length: 22 }, (_, i) => {
            const sx = hash01(i * 3.3) * 1080;
            const sp = 0.6 + hash01(i * 7.1) * 1.2;
            const y = 1900 - ((f * sp * 4 + hash01(i * 9.9) * 1900) % 1900);
            const r = 2.5 + hash01(i * 1.7) * 3;
            const op = (0.3 + 0.4 * hash01(i * 5.5)) * (0.6 + 0.4 * Math.sin(f * 0.2 + i)) * ramp(f, STAMP - 6, 12, EASE.linear);
            return <div key={i} style={{ position: 'absolute', left: sx + Math.sin(f * 0.05 + i) * 20, top: y, width: r * 2, height: r * 2, borderRadius: r, background: '#E9C46A', boxShadow: `0 0 ${r * 3}px rgba(233,196,106,0.7)`, opacity: op }} />;
          })}
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
