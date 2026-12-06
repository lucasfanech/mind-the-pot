// Plan 8 : journal photo. La vraie fiche « Monstera Deliciosa » (6 photos injectées) zoome dans la photo de mars.
// Raccord : à la fin du zoom, la photo occupe exactement la place de la photo de la première carte de la frise
// (timeline-travel), coupe franche, puis recul : la même plante grandit de mars à aujourd'hui.
import React, { useId } from 'react';
import { AbsoluteFill, interpolate, Easing } from 'remotion';
import { useSceneFrame } from '../lib/time';
import { C, FONT } from '../theme';
import { EASE, bezier, clamp, mix, ramp, softShadow, springAt } from '../lib/motion';
import { Paper, Phone, Screen, STATUS_H, WordsIn } from '../components/kit';
import { GrowthScene } from '../GrowthPhoto';
import { designDur } from '../timeline';

const DUR = designDur('journal'); // durée de conception (le plan est joué accéléré, voir timeline.ts)

// Partie A : téléphone + zoom dans la photo de mars (capture plante-tall.png, coordonnées CSS mesurées).
const PHONE_W = 600;
const PHONE_Y = 1200;
const SCROLL = 806; // capture anglaise : le journal photo est 54 px plus haut qu'en français
const BEZEL = PHONE_W * 0.028;
const K = (PHONE_W - BEZEL * 2) / 390;
const SCREEN_LEFT = 540 - PHONE_W / 2 + BEZEL;
const SCREEN_TOP = PHONE_Y - (844 * K + BEZEL * 2) / 2 + BEZEL;
const THUMB = { x: 257, y: 1118, w: 110, h: 96, r: 16 }; // « Mar 2026 », 6e vignette du journal
const thumbTop = (scroll: number) => THUMB.y + STATUS_H - scroll;
const PHOTO_C = { x: SCREEN_LEFT + (THUMB.x + THUMB.w / 2) * K, y: SCREEN_TOP + (thumbTop(SCROLL) + THUMB.h / 2) * K };
const ZOOM_A = 20;
const T0 = 44; // coupe franche vers la frise
const ZOOM_EASE = bezier(0.55, 0, 0.3, 1);

// Partie B : frise. La photo des cartes a le ratio de la vignette de l'app pour que le raccord soit exact.
const AXIS_Y = 1420;
const GAP = 700;
const CARD_W = 600;
const PHOTO_W = 560;
const PHOTO_H = Math.round((PHOTO_W * THUMB.h) / THUMB.w); // 489
const PHOTO_R = 16;
const CARD_H = PHOTO_H + 20 + 150;
const CARD_TOP = AXIS_Y - 70 - CARD_H;
const PHOTO_CY = CARD_TOP + 20 + PHOTO_H / 2;
const LAND_FROM = 1.6; // zoom de la frise au moment de la coupe
// Zoom de la partie A tel que la vignette (110 px CSS) couvre la photo de la carte (560 px × LAND_FROM).
const Z_END = (PHOTO_W * LAND_FROM) / (THUMB.w * K);
const SHIFT = { x: 540 - PHOTO_C.x, y: PHOTO_CY - PHOTO_C.y };
const STOPS = [
  { g: 0.22, month: 'March', note: '1st photo' },
  { g: 0.42, month: 'May', note: 'New leaves' },
  { g: 0.6, month: 'July', note: 'Fuller' },
  { g: 0.8, month: 'September', note: 'One more leaf' },
  { g: 1, month: 'Today', note: '6 leaves' },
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

/** Carte de la frise. reveal < 1 : seule la photo est là, le cadre blanc et la légende se construisent autour. */
const Card: React.FC<{ i: number; f: number; reveal?: number }> = ({ i, f, reveal = 1 }) => {
  const s = STOPS[i];
  const hero = i === STOPS.length - 1;
  return (
    <div style={{ position: 'relative', width: CARD_W, height: CARD_H, boxSizing: 'border-box', padding: 20 }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 26, background: '#FFFFFF', border: hero ? `3px solid ${C.primary}` : `1px solid rgba(27,28,26,0.08)`, boxShadow: `inset 0 1px 0 #fff, ${softShadow(hero ? 28 : 14, { color: '#1b3a36', strength: 1.2 })}`, opacity: reveal, transform: `scale(${mix(0.94, 1, reveal)})` }} />
      <div style={{ position: 'relative', width: PHOTO_W, height: PHOTO_H, borderRadius: PHOTO_R, overflow: 'hidden' }}>
        <GrowthScene growth={s.g} width={PHOTO_W} height={PHOTO_H} frame={f} light={0} />
      </div>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 26, padding: '0 8px', opacity: reveal, transform: `translateY(${(1 - reveal) * 20}px)` }}>
        <div style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 58, color: hero ? C.primary : C.onSurface, letterSpacing: '-0.02em' }}>{s.month}</div>
        <div style={{ fontFamily: FONT.sans, fontWeight: 500, fontSize: 34, color: C.onSurfaceVariant }}>{s.note}</div>
      </div>
    </div>
  );
};

export const Journal: React.FC = () => {
  const f = useSceneFrame();

  // ── Partie A : le téléphone monte, la fiche défile jusqu'au journal, zoom dans la photo de mars.
  const enter = ramp(f, -4, 16, EASE.snappy); // pré-lancée : pas d'image vide à la coupe
  const zp = ramp(f, ZOOM_A, T0 - ZOOM_A, ZOOM_EASE);
  const zoomA = mix(1, Z_END, zp);
  const pose = { x: 540, y: PHONE_Y + (1 - enter) * 700, w: PHONE_W, rx: mix(14, 0, enter), ry: mix(-16, 0, enter) };
  const scrollA = mix(SCROLL - 260, SCROLL, ramp(f, 0, 20, EASE.out));
  const shotFade = 1 - ramp(f, T0 - 12, 12, EASE.linear); // la capture s'efface, la photo (vectorielle) reste
  const thumbR = mix(THUMB.r, (PHOTO_R * LAND_FROM) / (K * Z_END), zp);

  // ── Partie B : la frise, à partir de la coupe.
  const bIn = ramp(f, T0, 12, EASE.linear);
  const landZoom = mix(LAND_FROM, 1, ramp(f, T0, 28, EASE.smooth));
  const camX = camXAt(f);
  const vx = Math.abs(camXAt(f + 0.5) - camXAt(f - 0.5));
  const push = interpolate(f, [TRAVEL_B, ZOOM_END], [1, 1.16], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <Paper light={{ x: 0.5, y: 0.3 }} />

      {f >= T0 && (
        <AbsoluteFill>
          {/* mois en très grand, en parallaxe */}
          {STOPS.map((s, i) => {
            const dd = Math.abs(camX - i * GAP) / GAP;
            const op = Math.max(0, 1 - dd / 0.6) * bIn;
            if (op <= 0) return null;
            return (
              <div key={i} style={{ position: 'absolute', left: 540 + (i * GAP - camX) * 0.35 - 700, width: 1400, top: 1490, textAlign: 'center', fontFamily: FONT.serif, fontWeight: 600, fontSize: 250, color: `rgba(0,70,66,${(0.06 * op).toFixed(3)})`, letterSpacing: '-0.04em', whiteSpace: 'nowrap' }}>{s.month}</div>
            );
          })}
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${landZoom * push})`, transformOrigin: `540px ${PHOTO_CY}px` }}>
            <HBlur amount={Math.min(9, vx * 0.16)}>
              <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateX(${-camX}px)` }}>
                {/* axe */}
                <div style={{ position: 'absolute', left: -200, top: AXIS_Y - 2, width: GAP * STOPS.length + 600, height: 4, borderRadius: 2, opacity: bIn, background: `linear-gradient(90deg, rgba(0,70,66,0) 0%, rgba(0,70,66,0.3) 6%, rgba(0,70,66,0.3) 94%, rgba(0,70,66,0) 100%)` }} />
                {Array.from({ length: (STOPS.length - 1) * 5 + 1 }, (_, k) => (k % 5 === 0 ? null : (
                  <div key={k} style={{ position: 'absolute', left: 540 + k * (GAP / 5) - 2, top: AXIS_Y - 12, width: 4, height: 24, borderRadius: 2, opacity: bIn, background: 'rgba(0,70,66,0.22)' }} />
                )))}
                {STOPS.map((s, i) => {
                  const pop = popFrameOf(i);
                  const sp = i === 0 ? 1 : springAt(f, pop, { damping: 11, stiffness: 160, mass: 0.9 });
                  const lit = i === 0 ? 1 : ramp(f, litFrameOf(i) - 4, 6, EASE.linear);
                  const reveal = i === 0 ? ramp(f, T0 + 2, 12, EASE.out) : 1;
                  const hero = i === STOPS.length - 1;
                  const x = 540 + i * GAP;
                  return (
                    <React.Fragment key={i}>
                      <div style={{ position: 'absolute', left: x - 22, top: AXIS_Y - 22, width: 44, height: 44, borderRadius: 22, opacity: bIn, background: hero ? 'rgba(199,91,75,0.18)' : 'rgba(0,70,66,0.12)', transform: `scale(${0.6 + 0.4 * lit})` }} />
                      <div style={{ position: 'absolute', left: x - 11, top: AXIS_Y - 11, width: 22, height: 22, borderRadius: 11, opacity: bIn, boxSizing: 'border-box', border: `4px solid ${hero ? C.accent : C.primary}`, background: lit > 0.5 ? (hero ? C.accent : C.primary) : C.background }} />
                      {f >= pop && (
                        <>
                          <div style={{ position: 'absolute', left: x - 1.5, top: AXIS_Y - 11 - 59 * Math.min(1, sp), width: 3, height: 59 * Math.min(1, sp), opacity: i === 0 ? bIn : 1, background: 'rgba(0,70,66,0.35)' }} />
                          <div style={{ position: 'absolute', left: x - CARD_W / 2, top: CARD_TOP, transform: `scaleY(${sp}) scaleX(${0.85 + 0.15 * sp})`, transformOrigin: '50% 100%', opacity: Math.min(1, sp * 2) }}>
                            <Card i={i} f={f} reveal={reveal} />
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

      {f < T0 && (
        <AbsoluteFill style={{ transform: `translate(${SHIFT.x * zp}px, ${SHIFT.y * zp}px) scale(${zoomA})`, transformOrigin: `${PHOTO_C.x}px ${PHOTO_C.y}px` }}>
          <Phone pose={pose}>
            <Screen src="plante-tall.png" scroll={scrollA} cssH={2400} style={{ opacity: shotFade }} />
            {/* la photo de mars, en vectoriel : nette quel que soit le zoom (la capture, elle, est en @3x) */}
            <div style={{ position: 'absolute', left: THUMB.x, top: thumbTop(scrollA), width: THUMB.w, height: THUMB.h, borderRadius: thumbR, overflow: 'hidden', opacity: mix(0.7, 1, zp) }}>
              <GrowthScene growth={STOPS[0].g} width={THUMB.w} height={THUMB.h} frame={f} light={0} />
            </div>
          </Phone>
        </AbsoluteFill>
      )}

      {/* voile papier derrière la légende pendant le zoom, pour la lisibilité */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 640, background: `linear-gradient(180deg, ${C.background} 0%, ${C.background} 88%, rgba(251,249,245,0) 100%)`, opacity: ramp(f, ZOOM_A - 4, 12, EASE.out) * (1 - ramp(f, T0, 10, EASE.linear)) }} />
      <div style={{ position: 'absolute', left: 60, right: 60, top: 260 }}>
        {f < 132 ? (
          <WordsIn words={['Track', 'your', '\n', 'plants’', 'growth', '\n', { t: 'in', italic: true, color: C.primary }, { t: 'photos.', italic: true, color: C.primary }]} start={0} each={3} size={94} lineHeight={1.04} exitAt={124} />
        ) : (
          <WordsIn words={['Watch', 'it', '\n', { t: 'grow.', italic: true, color: C.accent }]} start={132} each={6} size={124} lineHeight={1.0} exitAt={DUR - 7} />
        )}
      </div>
    </AbsoluteFill>
  );
};
