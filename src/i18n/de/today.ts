// Heute-Bildschirm, Pflegetipps und Pflege-Hinweise (de).
import type { Dict } from '../fr/index.ts';

/** Akkusativ: „um 3 Tage“. */
const days = (n: number) => (n === 1 ? '1 Tag' : `${n} Tage`);
/** Dativ: „in 3 Tagen“. */
const inDays = (n: number) => (n === 1 ? 'morgen' : `in ${n} Tagen`);
const adjusted = (interval?: string) => (interval ? ` (Rhythmus angepasst: ${interval})` : '');

export default {
  title: 'Heute',
  addPlant: 'Pflanze hinzufügen',
  checkNow: 'Jetzt prüfen',
  plantCount: (n: number) => (n === 1 ? '1 Pflanze' : `${n} Pflanzen`),
  overdue: 'Etwas überfällig',
  upcoming: 'Diese Woche geplant',
  pastCare: '+ Vergessene Pflege',
  nothingUpcoming: 'In den nächsten 7 Tagen steht nichts an.',
  seeMore: (n: number) => `${n} weitere im Kalender`,
  hero: {
    todo: 'Zu tun',
    stillMoist: 'Noch feucht',
    snooze: 'Verschieben',
    dryWatered: 'Trocken, gegossen',
    done: 'Erledigt',
  },
  plannedAgo: (n: number) => (n === 1 ? 'Fällig seit gestern' : `Fällig seit ${n} Tagen`),
  rhythm: (interval: string) => `Rhythmus: ${interval}`,
  hints: {
    water: 'Prüf die oberen 2 cm Erde: Fühlt sie sich trocken an, gieß sanft.',
    mist: 'Besprüh die Blätter morgens mit zimmerwarmem Wasser.',
    fertilize: 'Gib den Dünger ins Gießwasser, im Zweifel in halber Dosis.',
    rotate: 'Dreh den Topf um eine Vierteldrehung, damit die Pflanze gerade wächst.',
    prune: 'Entferne trockene oder beschädigte Blätter mit einer sauberen Schere.',
    repot: 'Setz sie in einen 2–3 cm größeren Topf mit frischer Erde.',
    harvest: 'Ernte, was reif ist, am besten morgens: Die Pflanze trägt weiter.',
  },
  actions: {
    water: 'Erde prüfen',
    mist: 'Besprühen',
    fertilize: 'Dünger',
    rotate: 'Topf drehen',
    prune: 'Schneiden',
    repot: 'Umtopfen',
    harvest: 'Ernten',
  },
  toast: {
    done: 'Pflege gespeichert · Rhythmus bleibt',
    doneNext: (done: string, n: number) => `${done} · nächste Erinnerung ${inDays(n)}`,
    snoozedWater: (n: number, interval?: string) =>
      `Alles klar, die Erde darf atmen. Nächster Check ${inDays(n)}${adjusted(interval)}.`,
    snoozed: (n: number, interval?: string) => `Um ${days(n)} verschoben${adjusted(interval)}.`,
  },
} satisfies Dict['today'];
