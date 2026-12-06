// Plans 1–2 : accroche lisible dès l'image 0 (« Ta plante a soif depuis N jours », le compteur roule pendant que
// la Monstera fane), puis sur le drop une goutte la réveille et la marque se pose en 4 temps (tenue ≥ 1 s) :
// « Mind the Pot · L'app qui s'en souvient pour toi. » répond à « elle ne peut pas te le dire ».
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useSceneFrame } from '../lib/time';
import { C, FONT } from '../theme';
import { EASE, clamp, mix, mixColor, ramp, springAt } from '../lib/motion';
import { Plant, Drop } from '../components/Plant';
import { AppIcon, Odometer, Paper, WordsIn } from '../components/kit';
import { DROP_F } from '../timeline';

const PLANT_SIZE = 700;
const POT_BOTTOM_Y = 1660;
const plantTop = (size: number, bottom: number) => bottom - size * 0.175 - size * 1.25; // haut du SVG
const SOIL_Y = plantTop(PLANT_SIZE, POT_BOTTOM_Y) + PLANT_SIZE * 1.05; // niveau de la terre (y = 0 du repère Plant)

const WORD = 'Mind the Pot';
/** Jours sans eau : 2 à l'image 0, 12 juste avant la goutte (le compteur accélère). */
const DAYS_A = 2;
const DAYS_B = 12;
// Le compteur bouge dès les premières images (pente 0,7) puis accélère légèrement (pente 1,3 à la fin).
const daysAt = (f: number) => mix(DAYS_A, DAYS_B, ramp(f, 1, 86, (t) => t * (0.7 + 0.3 * t)));
const HEAD = 112; // taille du titre d'accroche (3 lignes en anglais)
const TEXT_OUT = DROP_F - 7;

export const Opening: React.FC = () => {
  const f = useSceneFrame();
  const d = f - DROP_F; // frames depuis le drop

  // Déjà fanée à l'image 0 (l'accroche se comprend sans attendre), elle s'affaisse au rythme des jours sans eau.
  const days = daysAt(f);
  const wiltHook = 0.5 + 0.48 * (days - DAYS_A) / (DAYS_B - DAYS_A);
  const revive = d >= 0 ? springAt(f, DROP_F + 1, { damping: 11, stiffness: 120 }) : 0;
  const wilt = d >= 0 ? clamp(wiltHook * (1 - revive), -0.15, 1) : wiltHook;

  // Poussée de caméra pendant l'accroche, petit coup au drop (impact plein cadre n°1).
  const push = 1 + 0.06 * ramp(f, 0, DROP_F, EASE.linear);
  const punch = d >= 0 && d < 10 ? 1 + 0.035 * (1 - ramp(f, DROP_F, 10, EASE.out)) : 1;
  // Image 0 : le titre est déjà entier et se pose d'un coup (punch-in, pas de fondu depuis le vide).
  const headIn = ramp(f, 0, 9, EASE.out);

  // Après le drop, la plante descend et rétrécit pour laisser la place au logo.
  const settle = ramp(f, DROP_F + 1, 14, EASE.out); // vite : le mot-symbole ne doit jamais recouvrir la plante
  const pScale = mix(1, 0.58, settle);
  const pY = mix(0, 120, settle);

  // Feuille qui tombe (une seule, pendant l'accroche).
  const leafT = ramp(f, 34, 56, EASE.linear);
  const leafY = mix(860, 1560, leafT * leafT);
  const leafX = 330 + Math.sin(leafT * 7) * 60;

  // Goutte : naît sous le sous-titre (elle ne le traverse pas), chute accélérée jusqu'à la terre pile sur le drop.
  const dropT = ramp(f, DROP_F - 18, 18, (t) => t * t);
  const dropY = mix(790, SOIL_Y - 60, dropT); // sous le sous-titre (accroche sur 3 lignes)
  const dropIn = ramp(f, DROP_F - 18, 4, EASE.out);

  // Éclaboussure.
  const splash = d >= 0 ? ramp(f, DROP_F, 26, EASE.out) : 0;

  // Marque, compressée en 4 temps : icône (ressort), lettres pressées, promesse ; coupe franche sur le temps 12.
  const iconIn = springAt(f, DROP_F + 1, { damping: 14, stiffness: 210 });
  const ringDraw = ramp(f, DROP_F + 2, 14, EASE.swift);
  const leafGrow = ramp(f, DROP_F + 9, 12, EASE.land);

  return (
    <AbsoluteFill>
      <Paper light={{ x: 0.5, y: 0.3 }} />
      {/* halo derrière la plante, qui se réchauffe au réveil */}
      <div style={{ position: 'absolute', left: 540 - 520, top: 820, width: 1040, height: 900, borderRadius: '50%', background: `radial-gradient(circle, ${mixColor('#E6DCC8', '#DBE4E3', d >= 0 ? revive : 0)} 0%, rgba(251,249,245,0) 68%)`, opacity: 0.9 }} />

      <AbsoluteFill style={{ transform: `scale(${push * punch})`, transformOrigin: '50% 60%' }}>
        {/* plante */}
        <div style={{ position: 'absolute', left: 540 - PLANT_SIZE / 2, top: plantTop(PLANT_SIZE, POT_BOTTOM_Y), transform: `translateY(${pY}px) scale(${pScale})`, transformOrigin: `50% ${PLANT_SIZE * 1.25 + PLANT_SIZE * 0.175}px` }}>
          <Plant species="monstera" growth={1} wilt={wilt} frame={f} seed={5} size={PLANT_SIZE} sway={d >= 0 ? 2.2 : 1.2} />
          {/* ondes de l'éclaboussure sur la terre */}
          {d >= 0 && splash < 1 && [0, 1].map((k) => {
            const s = ramp(f, DROP_F + k * 5, 22, EASE.out);
            return (
              <div key={k} style={{ position: 'absolute', left: PLANT_SIZE / 2 - 60 - s * 110, top: PLANT_SIZE * 1.25 * (420 / 500) - 14 - s * 18, width: 120 + s * 220, height: 30 + s * 36, borderRadius: '50%', border: `4px solid ${C.inversePrimary}`, opacity: (1 - s) * 0.9 }} />
            );
          })}
        </div>
        {/* feuille qui tombe */}
        {f >= 34 && f < 92 && (
          <svg width={70} height={70} viewBox="-35 -60 70 70" style={{ position: 'absolute', left: leafX, top: leafY, transform: `rotate(${leafT * 300}deg)`, opacity: 1 - ramp(f, 80, 10, EASE.linear) }}>
            <path d="M0 0 C 26 -6 28 -40 0 -56 C -28 -40 -26 -6 0 0 Z" fill={C.wilt} />
          </svg>
        )}
        {/* goutte */}
        {f >= DROP_F - 22 && f < DROP_F + 1 && (
          <div style={{ position: 'absolute', left: 540 - 30, top: dropY, opacity: dropIn, transform: `scale(${mix(0.4, 1, dropIn)}) scaleY(${1 + dropT * 0.35})` }}>
            <Drop size={60} color={C.primaryContainer} />
          </div>
        )}
        {/* gouttelettes */}
        {d >= 0 && d < 24 && [-1, -0.4, 0.4, 1].map((k, i) => {
          const t = ramp(f, DROP_F, 22, EASE.out);
          return <div key={i} style={{ position: 'absolute', left: 540 + k * 120 * t - 8, top: SOIL_Y - 40 - Math.sin(t * Math.PI) * (90 + i * 12), width: 16, height: 20, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: C.primaryContainer, opacity: 1 - t }} />;
        })}
      </AbsoluteFill>

      {/* Accroche : entière dès l'image 0 */}
      {d < 0 && (
        <div style={{ position: 'absolute', left: 60, right: 60, top: 220, textAlign: 'center', transform: `scale(${mix(1.1, 1, headIn)})`, transformOrigin: '50% 30%', opacity: 1 - ramp(f, TEXT_OUT, 7, EASE.exit) }}>
          <div style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: HEAD, lineHeight: 1.02, letterSpacing: '-0.025em', color: C.onSurface, whiteSpace: 'nowrap' }}>
            Your plant’s
            <br />
            been <span style={{ fontFamily: FONT.serifItalic, color: C.accent }}>thirsty</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 26, fontFamily: FONT.serif, fontWeight: 600, fontSize: HEAD, lineHeight: 1.02, letterSpacing: '-0.025em', color: C.onSurface, whiteSpace: 'nowrap' }}>
            <span>for</span>
            <span style={{ display: 'inline-flex', alignItems: 'flex-end', color: C.accent }}>
              <Odometer value={days} digits={2} size={HEAD} color={C.accent} vel={Math.abs(daysAt(f + 0.5) - daysAt(f - 0.5))} />
            </span>
            <span>days.</span>
          </div>
          <WordsIn words={['And', 'it', 'can’t', 'tell', 'you.']} start={30} each={3.5} size={62} font="sans" weight={500} color={C.onSurfaceVariant} lineHeight={1.15} style={{ marginTop: 34 }} />
        </div>
      )}

      {/* Marque */}
      {d >= 0 && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center' }}>
          <div style={{ display: 'inline-block', transform: `scale(${0.6 + 0.4 * iconIn})`, opacity: clamp(iconIn * 2.5, 0, 1), filter: 'drop-shadow(0 26px 40px rgba(20,40,36,0.28))' }}>
            <AppIcon size={230} draw={ringDraw} leaf={leafGrow} />
          </div>
          <div style={{ marginTop: 40, fontFamily: FONT.serif, fontWeight: 600, fontSize: 138, color: C.onSurface, letterSpacing: '-0.025em', lineHeight: 1 }}>
            {WORD.split('').map((ch, i) => {
              const p = ramp(f, DROP_F + 7 + i * 1.1, 9, EASE.out);
              return (
                <span key={i} style={{ display: 'inline-block', whiteSpace: 'pre', opacity: p, transform: `scale(${mix(1.6, 1, p)})`, transformOrigin: '50% 100%', filter: p < 0.99 ? `blur(${(1 - p) * 6}px)` : undefined }}>{ch}</span>
              );
            })}
          </div>
          <WordsIn words={['The', 'app', 'that', { t: 'remembers', color: C.primary }, 'for', 'you.']} start={DROP_F + 11} each={1.6} dur={10} size={54} font="sans" weight={600} color={C.onSurfaceVariant} style={{ marginTop: 34 }} />
        </div>
      )}
    </AbsoluteFill>
  );
};
