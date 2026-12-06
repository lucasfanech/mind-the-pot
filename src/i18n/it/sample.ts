import type { Dict } from '../fr/index.ts';

export default {
  monstera: {
    location: 'Finestra a est',
    notes: 'Le piace asciugarsi nei primi 2 centimetri. Tutore in fibra di cocco messo a settembre.',
    sitterNote: "1 bicchiere d'acqua se la terra è secca",
  },
  ficusLyrata: {
    location: 'Vicino al divano',
    sitterNote: "Non spostarla · 1 bicchiere d'acqua se la terra è secca",
  },
  calathea: { sitterNote: 'Nebulizzare le foglie · acqua filtrata' },
  pothos: { sitterNote: 'Annaffiare se le foglie si afflosciano' },
  pilea: { sitterNote: 'Mezzo bicchiere se la terra è secca' },
  zamioculcas: { sitterNote: 'Niente acqua, salvo terra molto secca' },
  sansevieria: { sitterNote: 'Niente acqua mentre sono via' },
  orchid: { sitterNote: 'Immergere il vaso 10 min se le radici sono grigie' },
} satisfies Dict['sample'];
