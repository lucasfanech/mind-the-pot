import type { Dict } from '../fr/index.ts';

export default {
  stepOf: (current: number, total: number) => `Passaggio ${current} di ${total}`,
  skip: 'Salta',

  checkSoil: 'Controlla la terra',
  notRigid: 'Invece di un calendario rigido',
  headline: 'Un ritmo tranquillo che impara dalle tue piante.',
  body: 'La terra è ancora umida? Rimanda con un tocco: Mind the Pot regola da solo il prossimo promemoria. Zero sensi di colpa, una sola notifica al giorno.',
  freeTitle: 'Gratis per tutta la vita delle tue piante',
  freeBody: 'Piante illimitate · Nessun account',
  addFirst: 'Aggiungi la mia prima pianta',
  explore: 'Esplora con degli esempi',

  now: 'Ora',
  previewMany: "Buongiorno! 3 piante vorrebbero che dessi un'occhiata alla loro terra oggi.",
  previewOne: "Buongiorno! La tua pianta vorrebbe che dessi un'occhiata alla sua terra oggi.",
  notifHeadline: 'Una sola notifica, al mattino.',
  notifBody: (time: string) =>
    `Mind the Pot raccoglie tutto ciò che è in scadenza in un solo promemoria alle ${time}. Nessun avviso per ogni pianta, mai un «URGENTE». Puoi cambiare l'orario nelle opzioni.`,
  enable: 'Attiva il promemoria del mattino',
  later: 'Più tardi',
} satisfies Dict['onboarding'];
