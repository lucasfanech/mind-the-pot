import type { Dict } from '../fr/index.ts';

export default {
  title: 'Ratgeber',
  intro: 'Einfache Handgriffe, ein Schritt nach dem anderen.',
  progress: (done: number, total: number) => `${done} von ${total} schon gelesen.`,
  count: (total: number) => `${total} Anleitungen, je 2 bis 10 Minuten.`,

  notFound: 'Diese Anleitung gibt es nicht.',
  close: 'Anleitung schließen',
  meta: (steps: number, minutes: number) => `${steps} ${steps === 1 ? 'Schritt' : 'Schritte'} · ${minutes} Min.`,
  stepOf: (step: number, total: number) => `Schritt ${step} von ${total}`,
  showAll: 'Alle Schritte anzeigen',
  stepByStep: 'Zurück zu Schritt für Schritt',
  previous: 'Zurück',
  next: 'Weiter',
  done: 'Erledigt',
  finished: (title: string) => `Anleitung abgeschlossen: ${title}`,
} satisfies Dict['guides'];
