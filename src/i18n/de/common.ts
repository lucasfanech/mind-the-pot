// Gemeinsame Wörter und Komponenten (de). Gleiche Form wie ../fr/common.ts.
import type { Dict } from '../fr/index.ts';

export default {
  back: 'Zurück',
  cancel: 'Abbrechen',
  undo: 'Rückgängig',
  save: 'Speichern',
  delete: 'Löschen',
  edit: 'Bearbeiten',
  close: 'Schließen',
  ok: 'OK',
  add: 'Hinzufügen',
  continue: 'Weiter',
  labelValue: (label: string, value: string) => `${label}: ${value}`,
  /** „A, B und C“ */
  list: (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} und ${items[items.length - 1]}`),
  themeToggle: 'Hell-/Dunkelmodus umschalten',
  /** Interrupteur (PillToggle). */
  on: 'An',
  off: 'Aus',
  /** Pas-à-pas (Stepper), libellé d'accessibilité. */
  decrease: (label: string) => `${label} verringern`,
  increase: (label: string) => `${label} erhöhen`,
  ad: 'Anzeige',
  tabs: {
    index: 'Heute',
    plantes: 'Pflanzen',
    calendrier: 'Kalender',
    suivi: 'Verlauf',
    reglages: 'Optionen',
  },
  allDone: {
    title: 'Alle haben genug getrunken',
    body: (time: string) => `Heute gibt es nichts mehr zu prüfen. Genieß deinen Tag, bis morgen um ${time}.`,
  },
  emptyPlants: {
    title: 'Deine Fensterbank ist bereit',
    body: 'Füg in 15 Sekunden deine erste Pflanze hinzu und starte einen Rhythmus, der zu ihr passt.',
    add: 'Pflanze hinzufügen',
    samples: 'Mit Beispielen ausprobieren',
  },
} satisfies Dict['common'];
