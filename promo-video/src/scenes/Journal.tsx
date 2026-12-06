// Plan 8 : journal photo. La vraie fiche « Monstera Deliciosa » (photos injectées) zoome dans la photo de mars,
// qui devient la première carte d'une frise (timeline-travel) : la même plante grandit de mars à aujourd'hui,
// la caméra accélère, freine sur « Aujourd'hui » et pousse.
import React, { useId } from 'react';
import { AbsoluteFill, interpolate, Easing, useCurrentFrame } from 'remotion';
import { C, FONT } from '../theme';
import { EASE, clamp, mix, ramp, softShadow, springAt } from '../lib/motion';
import { Paper, Phone, Screen, WordsIn } from '../components/kit';
import { GrowthScene } from '../GrowthPhoto';
import { SHOTS } from '../timeline';

const DUR = SHOTS.journal.dur;

// Partie A : téléphone + zoom dans la photo.
const PHONE_W = 600;
const SCROLL = 860;
const ZOOM_A = 24;
const ZOOM_B = 52;
const K = (PHONE_W - PHONE_W * 0.028 * 2) / 390;
const SCREEN_LEFT = 540 - PHONE_W / 2 + PHONE_W * 0.028;
const SCREEN_TOP = 1200 - (844 * K + PHONE_W * 0.028 * 2) / 2 + PHONE_W * 0.028;
const PHOTO_C = { x: SCREEN_LEFT + (138 + 55) * K, y: SCREEN_TOP + (1172 + 48 - SCROLL) * K };

// Partie B : frise.
const T0 = 44; // début du fondu vers la frise
const AXIS_Y = 1420;
const GAP = 700;
const CARD_W = 600;
const PHOTO_W = 560;
const PHOTO_H = 420;
const CARD_H = PHOTO_H + 20 + 150;
const CARD_TOP = AXIS_Y - 70 - CARD_H;
const STOPS = [
  { g: 0.22, month: 'Mars', note: '1re photo' },
  { g: 0.42, month: 'Mai', note: '+2 feuilles' },
  { g: 0.6, month: 'Juillet', note: 'Plus touffue' },
  { g: 0.8, month: 'Septembre', note: '+1 feuille' },
  { g: 1, month: 'Aujourd’hui', note: '6 feuilles' },
];
const TRAVEL_A = 66;
const TRAVEL_B = 188;
const ZOOM_END = 198;

const camXAt = (f: number) => {
  const total = GAP * (STOPS.length - 1);
  const t = clamp((f - TRAVEL_A) / (TRAVEL_B - TRAVEL_A), 0, 1);
  return interpolate(t, [0, 0.15, 0.88, 1], [0, 0.055, 0.9, 1], { easing: Easing.inOut(Easing.quad) }) * total;
};
/** Première image où la caméra a parcouru i·GAP − lead (lead > 0 : avant que la carte soit centrée). */
const camReach = (i: number, lead: number) => {
  if (i === 0) return -100;
  for (let f = TRAVEL_A; f <= TRAVEL_B; f++) if (camXAt(f) >= i * GAP - lead) return f;
  return TRAVEL_B;
};
// La carte jaillit quand elle entre par la droite ; son point s'allume quand elle passe au centre.
export const popFrameOf = (i: number) => camReach(i, 560);
const litFrameOf = (i: number) => camReach(i, 1);

const HBlur: React.FC<{ amount: number; children: React.ReactNode }> = ({ amount, children }) => {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  if (amount < 0.4) return <>{children}</>;
  return (
    <div style={{ position: 'absolute', inset: 0, filter: `url(#hb${id})` }}>
      <svg width={0} height={0} style={{ position: 'absolute' }}>
        <filter id={`hb${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={`${amount.toFixed(2)} 0`} /></filter>
      </svg>
      {children}
    </div>
  );
};

const Card: React.FC<{ i: number; f: number }> = ({ i, f }) => {
  const s = STOPS[i];
  const hero = i === STOPS.length - 1;
  return (
    <div style={{ width: CARD_W, height: CARD_H, boxSizing: 'border-box', padding: 20, borderRadius: 26, background: '#FFFFFF', border: hero ? `3px solid ${C.primary}` : `1px solid rgba(27,28,26,0.08)`, boxShadow: `inset 0 1px 0 #fff, ${softShadow(hero ? 28 : 14, { color: '#1b3a36', strength: 1.2 })}` }}>
      <div style={{ width: PHOTO_W, height: PHOTO_H, borderRadius: 16, overflow: 'hidden' }}>
        <GrowthScene growth={s.g} width={PHOTO_W} height={PHOTO_H} frame={f} light={i / 4} />
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 26, padding: '0 8px' }}>
        <div style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 58, color: hero ? C.primary : C.onSurface, letterSpacing: '-0.02em' }}>{s.month}</div>
        <div style={{ fontFamily: FONT.sans, fontWeight: 500, fontSize: 34, color: C.onSurfaceVariant }}>{s.note}</div>
      </div>
    </div>
  );
};

export const Journal: React.FC = () => {
  const f = useCurrentFrame();

  // ── Partie A
  const enter = ramp(f, 0, 16, EASE.snappy);
  const zoomA = mix(1, 7, ramp(f, ZOOM_A, ZOOM_B - ZOOM_A, EASE.swift));
  const aOpacity = 1 - ramp(f, T0, 10, EASE.linear);
  const pose = { x: 540, y: 1200 + (1 - enter) * 700, w: PHONE_W, rx: mix(14, 0, enter), ry: mix(-16, 0, enter) };
  const scrollA = mix(SCROLL - 260, SCROLL, ramp(f, 2, 22, EASE.out));

  // ── Partie B
  const bIn = ramp(f, T0, 12, EASE.linear);
  const landZoom = mix(1.95, 1, ramp(f, T0, 24, EASE.out));
  const camX = camXAt(f);
  const vx = Math.abs(camXAt(f + 0.5) - camXAt(f - 0.5));
  const push = interpolate(f, [TRAVEL_B, ZOOM_END], [1, 1.16], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const photoCY = CARD_TOP + 20 + PHOTO_H / 2;

  return (
    <AbsoluteFill>
      <Paper light={{ x: 0.5, y: 0.3 }} />

      {f >= T0 - 1 && (
        <AbsoluteFill style={{ opacity: bIn }}>
          {/* mois en très grand, en parallaxe */}
          {STOPS.map((s, i) => {
            const dd = Math.abs(camX - i * GAP) / GAP;
            const op = Math.max(0, 1 - dd / 0.6);
            if (op <= 0) return null;
            return (
              <div key={i} style={{ position: 'absolute', left: 540 + (i * GAP - camX) * 0.35 - 700, width: 1400, top: 1490, textAlign: 'center', fontFamily: FONT.serif, fontWeight: 600, fontSize: 250, color: `rgba(0,70,66,${(0.06 * op).toFixed(3)})`, letterSpacing: '-0.04em', whiteSpace: 'nowrap' }}>{s.month}</div>
            );
          })}
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${landZoom * push})`, transformOrigin: `540px ${photoCY}px` }}>
            <HBlur amount={Math.min(9, vx * 0.16)}>
              <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateX(${-camX}px)` }}>
                {/* axe */}
                <div style={{ position: 'absolute', left: -200, top: AXIS_Y - 2, width: GAP * STOPS.length + 600, height: 4, borderRadius: 2, background: `linear-gradient(90deg, rgba(0,70,66,0) 0%, rgba(0,70,66,0.3) 6%, rgba(0,70,66,0.3) 94%, rgba(0,70,66,0) 100%)` }} />
                {Array.from({ length: (STOPS.length - 1) * 5 + 1 }, (_, k) => (k % 5 === 0 ? null : (
                  <div key={k} style={{ position: 'absolute', left: 540 + k * (GAP / 5) - 2, top: AXIS_Y - 12, width: 4, height: 24, borderRadius: 2, background: 'rgba(0,70,66,0.22)' }} />
                )))}
                {STOPS.map((s, i) => {
                  const pop = popFrameOf(i);
                  const sp = i === 0 ? 1 : springAt(f, pop, { damping: 11, stiffness: 160, mass: 0.9 });
                  const lit = i === 0 ? 1 : ramp(f, litFrameOf(i) - 4, 6, EASE.linear);
                  const hero = i === STOPS.length - 1;
                  const x = 540 + i * GAP;
                  return (
                    <React.Fragment key={i}>
                      <div style={{ position: 'absolute', left: x - 22, top: AXIS_Y - 22, width: 44, height: 44, borderRadius: 22, background: hero ? 'rgba(199,91,75,0.18)' : 'rgba(0,70,66,0.12)', transform: `scale(${0.6 + 0.4 * lit})` }} />
                      <div style={{ position: 'absolute', left: x - 11, top: AXIS_Y - 11, width: 22, height: 22, borderRadius: 11, boxSizing: 'border-box', border: `4px solid ${hero ? C.accent : C.primary}`, background: lit > 0.5 ? (hero ? C.accent : C.primary) : C.background }} />
                      {f >= pop && (
                        <>
                          <div style={{ position: 'absolute', left: x - 1.5, top: AXIS_Y - 11 - 59 * Math.min(1, sp), width: 3, height: 59 * Math.min(1, sp), background: 'rgba(0,70,66,0.35)' }} />
                          <div style={{ position: 'absolute', left: x - CARD_W / 2, top: CARD_TOP, transform: `scaleY(${sp}) scaleX(${0.85 + 0.15 * sp})`, transformOrigin: '50% 100%', opacity: Math.min(1, sp * 2) }}>
                            <Card i={i} f={f} />
                          </div>
                        </>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </HBlur>
          </div>
        </AbsoluteFill>
      )}

      {aOpacity > 0 && (
        <AbsoluteFill style={{ opacity: aOpacity, transform: `scale(${zoomA})`, transformOrigin: `${PHOTO_C.x}px ${PHOTO_C.y}px` }}>
          <Phone pose={pose}>
            <Screen src="plante-tall.png" scroll={scrollA} cssH={2400} />
          </Phone>
        </AbsoluteFill>
      )}

      {/* voile papier derrière la légende pendant le zoom, pour la lisibilité */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 760, background: `linear-gradient(180deg, ${C.background} 0%, ${C.background} 52%, rgba(251,249,245,0) 100%)`, opacity: ramp(f, ZOOM_A - 6, 12, EASE.out) * (1 - ramp(f, T0 + 2, 12, EASE.linear)) }} />
      <div style={{ position: 'absolute', left: 60, right: 60, top: 260 }}>
        {f < 132 ? (
          <WordsIn words={['Une', 'photo', '\n', 'à', 'chaque', 'fois.']} start={4} each={4} size={108} lineHeight={1.02} exitAt={124} />
        ) : (
          <WordsIn words={['Regarde-la', '\n', { t: 'grandir.', italic: true, color: C.accent }]} start={132} each={6} size={124} lineHeight={1.0} exitAt={DUR - 7} />
        )}
      </div>
    </AbsoluteFill>
  );
};
