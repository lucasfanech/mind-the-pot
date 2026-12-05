// Parole e componenti condivisi (it). Stessa forma di ../fr/common.ts.
import type { Dict } from '../fr/index.ts';

export default {
  back: 'Indietro',
  cancel: 'Annulla',
  undo: 'Annulla',
  save: 'Salva',
  delete: 'Elimina',
  edit: 'Modifica',
  close: 'Chiudi',
  ok: 'OK',
  add: 'Aggiungi',
  continue: 'Continua',
  labelValue: (label: string, value: string) => `${label}: ${value}`,
  /** « A, B e C » */
  list: (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} e ${items[items.length - 1]}`),
  themeToggle: 'Cambia tema chiaro/scuro',
  /** Interrupteur (PillToggle). */
  on: 'Attivo',
  off: 'Disattivo',
  /** Pas-à-pas (Stepper), libellé d'accessibilité. */
  decrease: (label: string) => `Riduci ${label}`,
  increase: (label: string) => `Aumenta ${label}`,
  ad: 'Annuncio',
  tabs: {
    index: 'Oggi',
    plantes: 'Piante',
    calendrier: 'Calendario',
    suivi: 'Storico',
    reglages: 'Opzioni',
  },
  allDone: {
    title: 'Nessuna ha più sete',
    body: (time: string) => `Niente più da controllare oggi. Goditi la giornata, ci vediamo domani alle ${time}.`,
  },
  emptyPlants: {
    title: 'Il tuo davanzale è pronto',
    body: 'Aggiungi la tua prima pianta in 15 secondi per iniziare un ritmo su misura.',
    add: 'Aggiungi una pianta',
    samples: 'Esplora con degli esempi',
  },
} satisfies Dict['common'];
