// Jeu d'exemple « Explorer avec des exemples » (src/lib/sample.ts) : emplacements, notes et consignes
// pour le gardien. Les noms, pièces et étiquettes viennent du catalogue et de `labels`.
export default {
  monstera: {
    location: 'Fenêtre est',
    notes: 'Aime bien sécher sur les 2 premiers centimètres. Tuteur en fibre de coco installé en septembre.',
    sitterNote: "1 verre d'eau si terre sèche",
  },
  ficusLyrata: {
    location: 'Près du canapé',
    sitterNote: "Ne pas déplacer · 1 verre d'eau si terre sèche",
  },
  calathea: { sitterNote: 'Brumiser les feuilles · eau filtrée' },
  pothos: { sitterNote: 'Arroser si les feuilles ramollissent' },
  pilea: { sitterNote: 'Un demi-verre si terre sèche' },
  zamioculcas: { sitterNote: "Pas d'eau sauf terre très sèche" },
  sansevieria: { sitterNote: "Pas d'eau pendant la garde" },
  orchid: { sitterNote: 'Tremper le pot 10 min si racines grises' },
};
