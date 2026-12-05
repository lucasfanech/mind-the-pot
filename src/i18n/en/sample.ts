import type { Dict } from '../fr/index.ts';

export default {
  monstera: {
    location: 'East window',
    notes: 'Likes to dry out in the top 2 cm. Coir moss pole added in September.',
    sitterNote: '1 glass of water if the soil is dry',
  },
  ficusLyrata: {
    location: 'By the sofa',
    sitterNote: 'Don’t move it · 1 glass of water if the soil is dry',
  },
  calathea: { sitterNote: 'Mist the leaves · filtered water' },
  pothos: { sitterNote: 'Water if the leaves droop' },
  pilea: { sitterNote: 'Half a glass if the soil is dry' },
  zamioculcas: { sitterNote: 'No water unless the soil is bone dry' },
  sansevieria: { sitterNote: 'No water needed while I’m away' },
  orchid: { sitterNote: 'Soak the pot for 10 min if the roots look grey' },
} satisfies Dict['sample'];
