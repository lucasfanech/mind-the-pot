import type { Dict } from '../fr/index.ts';

export default {
  title: 'Guide',
  intro: 'Gesti semplici, un passo alla volta.',
  progress: (done: number, total: number) => `${done} su ${total} già lette.`,
  count: (total: number) => `${total} guide da 2 a 10 minuti.`,

  notFound: 'Questa guida non esiste.',
  close: 'Chiudi la guida',
  meta: (steps: number, minutes: number) => `${steps} ${steps === 1 ? 'passaggio' : 'passaggi'} · ${minutes} min`,
  stepOf: (step: number, total: number) => `Passaggio ${step} di ${total}`,
  showAll: 'Vedi tutti i passaggi',
  stepByStep: 'Torna passo passo',
  previous: 'Indietro',
  next: 'Avanti',
  done: 'Fatto',
  finished: (title: string) => `Guida completata: ${title}`,
} satisfies Dict['guides'];
