// Shared words and components (en). Same shape as ../fr/common.ts.
import type { Dict } from '../fr/index.ts';

export default {
  back: 'Back',
  cancel: 'Cancel',
  undo: 'Undo',
  save: 'Save',
  delete: 'Delete',
  edit: 'Edit',
  close: 'Close',
  ok: 'OK',
  add: 'Add',
  continue: 'Continue',
  labelValue: (label: string, value: string) => `${label}: ${value}`,
  /** "A, B and C" */
  list: (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`),
  themeToggle: 'Toggle light/dark mode',
  /** Interrupteur (PillToggle). */
  on: 'On',
  off: 'Off',
  /** Pas-à-pas (Stepper), libellé d'accessibilité. */
  decrease: (label: string) => `Decrease ${label}`,
  increase: (label: string) => `Increase ${label}`,
  ad: 'Ad',
  tabs: {
    index: 'Today',
    plantes: 'Plants',
    calendrier: 'Calendar',
    suivi: 'History',
    reglages: 'Settings',
  },
  allDone: {
    title: "Everyone's had their fill",
    body: (time: string) => `Nothing left to check today. Enjoy your day, see you tomorrow at ${time}.`,
  },
  emptyPlants: {
    title: 'Your windowsill is ready',
    body: 'Add your first plant in 15 seconds to start a rhythm tailored to it.',
    add: 'Add a plant',
    samples: 'Explore with examples',
  },
} satisfies Dict['common'];
