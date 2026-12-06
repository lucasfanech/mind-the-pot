import type { Dict } from '../fr/index.ts';

export default {
  monstera: {
    location: 'Ventana este',
    notes: 'Le gusta secarse en los 2 primeros centímetros. Tutor de fibra de coco puesto en septiembre.',
    sitterNote: '1 vaso de agua si la tierra está seca',
  },
  ficusLyrata: {
    location: 'Junto al sofá',
    sitterNote: 'No moverla · 1 vaso de agua si la tierra está seca',
  },
  calathea: { sitterNote: 'Pulverizar las hojas · agua filtrada' },
  pothos: { sitterNote: 'Regar si las hojas se ablandan' },
  pilea: { sitterNote: 'Medio vaso si la tierra está seca' },
  zamioculcas: { sitterNote: 'Sin agua salvo si la tierra está muy seca' },
  sansevieria: { sitterNote: 'Sin agua mientras no estoy' },
  orchid: { sitterNote: 'Sumergir la maceta 10 min si las raíces están grises' },
} satisfies Dict['sample'];
