import type { Dict } from '../fr/index.ts';

export default {
  monstera: {
    location: 'Janela leste',
    notes: 'Gosta de secar nos 2 primeiros centímetros. Tutor de fibra de coco colocado em setembro.',
    sitterNote: '1 copo de água se a terra estiver seca',
  },
  ficusLyrata: {
    location: 'Perto do sofá',
    sitterNote: 'Não mudar de lugar · 1 copo de água se a terra estiver seca',
  },
  calathea: { sitterNote: 'Borrifar as folhas · água filtrada' },
  pothos: { sitterNote: 'Regar se as folhas murcharem' },
  pilea: { sitterNote: 'Meio copo se a terra estiver seca' },
  zamioculcas: { sitterNote: 'Sem água, a não ser que a terra esteja bem seca' },
  sansevieria: { sitterNote: 'Sem água enquanto eu estiver fora' },
  orchid: { sitterNote: 'Mergulhar o vaso 10 min se as raízes estiverem cinzentas' },
} satisfies Dict['sample'];
