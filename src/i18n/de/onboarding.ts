import type { Dict } from '../fr/index.ts';

export default {
  stepOf: (current: number, total: number) => `Schritt ${current} von ${total}`,
  skip: 'Überspringen',

  checkSoil: 'Prüf die Erde',
  notRigid: 'Statt starrer Vorgaben',
  headline: 'Ein ruhiger Rhythmus, der von deinen Pflanzen lernt.',
  body: 'Erde noch feucht? Mit einem Tipp verschieben: Mind the Pot passt die nächste Erinnerung automatisch an. Kein schlechtes Gewissen, nur eine Mitteilung am Tag.',
  freeTitle: 'Kostenlos – ein Pflanzenleben lang',
  freeBody: 'Unbegrenzt Pflanzen · Kein Konto nötig',
  addFirst: 'Meine erste Pflanze hinzufügen',
  explore: 'Mit Beispielen ausprobieren',

  now: 'Jetzt',
  previewMany: 'Guten Morgen! 3 Pflanzen freuen sich, wenn du heute ihre Erde prüfst.',
  previewOne: 'Guten Morgen! Deine Pflanze freut sich, wenn du heute ihre Erde prüfst.',
  notifHeadline: 'Nur eine Erinnerung, morgens.',
  notifBody: (time: string) =>
    `Mind the Pot fasst alles Fällige in einer einzigen Erinnerung um ${time} zusammen. Keine Meldung pro Pflanze, nie „DRINGEND“. Die Uhrzeit änderst du in den Optionen.`,
  enable: 'Morgen-Erinnerung aktivieren',
  later: 'Später',
} satisfies Dict['onboarding'];
