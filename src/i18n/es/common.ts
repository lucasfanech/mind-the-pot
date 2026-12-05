// Palabras y componentes compartidos (es). Misma forma que ../fr/common.ts.
import type { Dict } from '../fr/index.ts';

/** « y » pasa a « e » ante un sonido /i/ (« Monstera e Ixora »), pero no ante « hie- » (« y hiedra »). */
const and = (word: string) => (/^h?i(?![aeiou])/i.test(word.normalize('NFD')) ? 'e' : 'y');

export default {
  back: 'Volver',
  cancel: 'Cancelar',
  undo: 'Deshacer',
  save: 'Guardar',
  delete: 'Eliminar',
  edit: 'Editar',
  close: 'Cerrar',
  ok: 'OK',
  add: 'Añadir',
  continue: 'Continuar',
  labelValue: (label: string, value: string) => `${label}: ${value}`,
  /** « A, B y C » */
  list: (items: string[]) => {
    if (items.length < 2) return items.join('');
    const last = items[items.length - 1];
    return `${items.slice(0, -1).join(', ')} ${and(last)} ${last}`;
  },
  themeToggle: 'Cambiar modo claro/oscuro',
  /** Interrupteur (PillToggle). */
  on: 'Activado',
  off: 'Desactivado',
  /** Pas-à-pas (Stepper), libellé d'accessibilité. */
  decrease: (label: string) => `Reducir ${label}`,
  increase: (label: string) => `Aumentar ${label}`,
  ad: 'Anuncio',
  tabs: {
    index: 'Hoy',
    plantes: 'Plantas',
    calendrier: 'Calendario',
    suivi: 'Historial',
    reglages: 'Ajustes',
  },
  allDone: {
    title: 'Nadie se queda con sed',
    body: (time: string) => `No queda nada por revisar hoy. Disfruta del día, nos vemos mañana a las ${time}.`,
  },
  emptyPlants: {
    title: 'Tu rincón verde está listo',
    body: 'Añade tu primera planta en 15 segundos y empieza un ritmo a su medida.',
    add: 'Añadir una planta',
    samples: 'Explorar con ejemplos',
  },
} satisfies Dict['common'];
