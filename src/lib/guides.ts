// Guides pas à pas : contenus locaux, consultables hors ligne.
import { tr } from '../i18n/index.ts';
import type { SpeciesCategory } from './species.ts';
import type { CareType } from './types.ts';

export interface GuideStep {
  title: string;
  text: string;
}

export type GuideGroup = 'bases' | 'entretien' | 'potager' | 'sereinement';

export interface Guide {
  id: string;
  title: string;
  summary: string;
  icon: string;
  minutes: number;
  group: GuideGroup;
  /** Soins concernés : le guide est proposé sur la fiche des plantes qui les suivent. */
  care?: CareType[];
  categories?: SpeciesCategory[];
  steps: GuideStep[];
}

const group = (id: GuideGroup) => ({
  id,
  get label() {
    return tr().labels.guideGroups[id];
  },
});

export const GUIDE_GROUPS: { id: GuideGroup; label: string }[] = [group('bases'), group('entretien'), group('potager'), group('sereinement')];

export const GUIDES: Guide[] = [
  {
    id: 'verifier-terre',
    title: 'Savoir si la terre est sèche',
    summary: "Le geste qui évite la plupart des erreurs d'arrosage.",
    icon: 'water_drop',
    minutes: 2,
    group: 'bases',
    care: ['water'],
    steps: [
      { title: 'Enfonce un doigt', text: "Plonge l'index dans la terre jusqu'à la deuxième phalange, soit 2 à 3 cm, près du bord du pot." },
      { title: 'Sens la texture', text: "Sèche et poudreuse : c'est le moment d'arroser. Fraîche ou collante : la plante a encore de l'eau." },
      { title: 'Soupèse le pot', text: 'Un pot sec est nettement plus léger. Soulève-le juste après un arrosage pour mémoriser la différence.' },
      { title: 'Regarde la plante', text: "Feuilles molles ou terre qui se décolle du pot : signes de soif. Feuilles jaunes sur une terre humide : trop d'eau." },
      { title: 'Dis-le à Mind the Pot', text: "Encore humide ? Touche « Encore humide » : le rythme s'allonge pour la prochaine fois, sans culpabilité." },
    ],
  },
  {
    id: 'bien-arroser',
    title: 'Bien arroser',
    summary: 'Moins souvent, mais à fond : les racines adorent.',
    icon: 'water_drop',
    minutes: 3,
    group: 'bases',
    care: ['water'],
    steps: [
      { title: 'Une eau à température ambiante', text: "L'eau froide peut choquer les racines. Laisse reposer l'arrosoir quelques heures : une partie du chlore s'évapore aussi." },
      { title: "Arrose jusqu'à ce que ça coule", text: "Verse lentement sur toute la surface jusqu'à ce que l'eau sorte par le trou de drainage : toute la motte est humidifiée." },
      { title: 'Vide la soucoupe', text: "Après 15 minutes, jette l'eau restée dans la soucoupe ou le cache-pot. Des racines qui baignent finissent par pourrir." },
      { title: 'Plutôt le matin', text: "La plante profite de l'eau pendant la journée et le feuillage sèche avant la nuit." },
      { title: 'Adapte à la saison', text: "Moins en hiver, plus en été. Avec l'ajustement saisonnier, les rappels suivent tout seuls." },
    ],
  },
  {
    id: 'exces-eau',
    title: "Repérer un excès d'eau",
    summary: 'La première cause de plantes qui dépérissent, et comment la rattraper.',
    icon: 'warning',
    minutes: 3,
    group: 'bases',
    care: ['water'],
    steps: [
      { title: 'Les signes', text: 'Feuilles jaunes en bas de la plante, tiges molles, terre qui sent le moisi, petites mouches autour du pot.' },
      { title: "Fais une pause d'arrosage", text: "Laisse sécher la terre en profondeur, même si le rappel tombe : touche « Encore humide » et le rythme s'adapte." },
      { title: 'Vérifie le drainage', text: "Le pot doit être percé au fond. Un cache-pot sans trou retient l'eau : vide-le après chaque arrosage." },
      { title: 'Inspecte les racines', text: 'Si la plante ne se redresse pas, sors-la du pot. Des racines saines sont fermes et claires ; brunes et molles, elles pourrissent.' },
      { title: 'Rempote si besoin', text: 'Coupe les racines abîmées avec des ciseaux propres et rempote dans un terreau frais et drainant.' },
    ],
  },
  {
    id: 'lumiere',
    title: 'Bien placer ses plantes',
    summary: 'Comprendre les étiquettes de lumière et lire les signaux de la plante.',
    icon: 'wb_sunny',
    minutes: 3,
    group: 'bases',
    care: ['rotate'],
    steps: [
      { title: 'Lis la fiche lumière', text: "Plein soleil : contre une fenêtre sud. Lumière vive : près d'une fenêtre. Indirecte : à 1 ou 2 m. Mi-ombre : fond de pièce lumineux." },
      { title: 'Observe la plante', text: "Tiges qui s'allongent et feuilles pâles : pas assez de lumière. Taches brunes et sèches : coup de soleil." },
      { title: 'Tourne le pot', text: "Un quart de tour à chaque rappel de rotation : la plante pousse droit au lieu de pencher vers la fenêtre." },
      { title: "En hiver, rapproche-les", text: "La lumière baisse : approche les plantes des fenêtres et dépoussière les feuilles pour qu'elles captent mieux." },
    ],
  },
  {
    id: 'brumiser',
    title: 'Humidité et brumisation',
    summary: "Pour les plantes tropicales quand le chauffage assèche l'air.",
    icon: 'humidity_low',
    minutes: 2,
    group: 'bases',
    care: ['mist'],
    steps: [
      { title: 'Qui en a besoin', text: "Calathea, fougères, alocasia et plantes tropicales aiment l'air humide ; succulentes et cactus, non." },
      { title: 'Le matin', text: 'Brumise le feuillage le matin avec une eau à température ambiante, pour que les feuilles sèchent dans la journée.' },
      { title: 'Regroupe-les', text: "Plusieurs plantes rapprochées créent un petit microclimat humide, plus efficace qu'une brumisation." },
      { title: 'Le plateau de billes', text: "Pose le pot sur des billes d'argile baignant dans un fond d'eau, sans que le pot touche l'eau." },
    ],
  },
  {
    id: 'engrais',
    title: "Donner de l'engrais",
    summary: 'Quand, combien, et lequel choisir.',
    icon: 'eco',
    minutes: 2,
    group: 'entretien',
    care: ['fertilize'],
    steps: [
      { title: 'Au printemps et en été', text: "C'est la saison de croissance. En hiver, la plupart des plantes se reposent : Mind the Pot met l'engrais en pause." },
      { title: 'Sur une terre humide', text: "Mélange l'engrais à l'eau d'arrosage : sur une terre sèche, il peut brûler les racines." },
      { title: 'Demi-dose si tu hésites', text: 'Mieux vaut un peu moins que trop. Un excès laisse des croûtes blanches sur la terre.' },
      { title: 'Le bon engrais', text: 'Engrais « plantes vertes » pour le feuillage, « plantes fleuries » ou « tomates » pour les fleurs et les légumes.' },
    ],
  },
  {
    id: 'tailler',
    title: 'Tailler et pincer',
    summary: 'Une plante plus touffue et en meilleure santé.',
    icon: 'content_cut',
    minutes: 5,
    group: 'entretien',
    care: ['prune'],
    steps: [
      { title: 'Des outils propres', text: "Ciseaux ou sécateur bien affûtés, nettoyés à l'alcool : une coupe nette cicatrise mieux." },
      { title: 'Retire ce qui est abîmé', text: 'Feuilles jaunes, sèches ou tachées : coupe-les à la base de leur tige.' },
      { title: 'Pince pour densifier', text: "Coupe l'extrémité d'une tige juste au-dessus d'une feuille : deux nouvelles pousses repartiront de là." },
      { title: 'Sans excès', text: "Ne retire jamais plus d'un tiers du feuillage en une fois." },
      { title: 'Garde les morceaux', text: 'Une tige avec deux ou trois feuilles peut devenir une nouvelle plante : voir le guide « Faire une bouture ».' },
    ],
  },
  {
    id: 'rempoter',
    title: 'Rempoter sans stress',
    summary: 'Le bon moment, le bon pot, les bons gestes.',
    icon: 'potted_plant',
    minutes: 10,
    group: 'entretien',
    care: ['repot'],
    steps: [
      { title: 'Le bon moment', text: "Au printemps, quand des racines sortent par le trou du pot ou que l'eau traverse la motte sans l'humidifier." },
      { title: 'Un pot à peine plus grand', text: "2 à 3 cm de plus en diamètre, percé au fond. Un pot trop grand garde trop d'eau." },
      { title: 'Sors la plante', text: 'Arrose la veille, puis retourne le pot en tenant la base des tiges. Démêle doucement les racines qui tournent en rond.' },
      { title: 'Installe-la', text: "Une couche de terreau au fond, la plante au même niveau qu'avant, puis comble les côtés en tassant légèrement." },
      { title: 'Arrose et laisse reposer', text: "Arrose généreusement et garde-la à l'abri du soleil direct quelques jours. Pas d'engrais pendant un mois." },
    ],
  },
  {
    id: 'bouturer',
    title: 'Faire une bouture',
    summary: 'Multiplier ses plantes gratuitement, et les offrir.',
    icon: 'seed',
    minutes: 10,
    group: 'entretien',
    steps: [
      { title: 'Choisis une tige saine', text: "Une tige de 10 à 15 cm avec au moins un nœud, le petit renflement d'où partent feuilles et racines." },
      { title: 'Coupe sous un nœud', text: 'Coupe proprement 1 cm sous le nœud et retire les feuilles du bas.' },
      { title: "Dans l'eau ou en terre", text: "Pothos, philodendron et tradescantia s'enracinent dans un verre d'eau ; une bouture de succulente sèche deux jours puis se pose sur du terreau sec." },
      { title: 'Lumière douce', text: "Place la bouture près d'une fenêtre, sans soleil direct. Change l'eau chaque semaine." },
      { title: 'Mise en pot', text: 'Quand les racines font 3 à 5 cm, plante-la dans un petit pot et garde la terre fraîche quelques semaines.' },
    ],
  },
  {
    id: 'potager-balcon',
    title: 'Lancer un potager sur le balcon',
    summary: 'Tomates, salades et herbes en pot, même sans jardin.',
    icon: 'carrot',
    minutes: 8,
    group: 'potager',
    categories: ['potager', 'aromatique'],
    steps: [
      { title: 'Repère le soleil', text: 'Tomates, courgettes et piments veulent au moins 6 heures de soleil. Salades, persil et menthe se contentent de mi-ombre.' },
      { title: 'Des pots assez grands', text: '20 litres au moins pour une tomate, 10 litres pour une courgette naine, une jardinière pour les salades et les radis.' },
      { title: 'Un bon terreau', text: "Terreau potager mêlé d'un peu de compost, avec des billes d'argile au fond pour le drainage." },
      { title: 'Sème au bon moment', text: 'Chaque fiche du catalogue montre les mois de semis et de récolte. Commence par des radis : prêts en un mois.' },
      { title: 'Arrose souvent', text: "En pot, la terre sèche vite l'été : un arrosage tous les 1 à 2 jours, le matin, au pied." },
      { title: 'Suis tes récoltes', text: 'Active le soin « Récolte » : un rappel pendant la saison seulement, et une trace de chaque cueillette.' },
    ],
  },
  {
    id: 'recolter',
    title: 'Récolter au bon moment',
    summary: 'Cueillir souvent pour récolter plus longtemps.',
    icon: 'harvest',
    minutes: 3,
    group: 'potager',
    care: ['harvest'],
    categories: ['potager', 'aromatique'],
    steps: [
      { title: 'Le matin', text: 'Légumes et herbes sont plus fermes et plus parfumés à la fraîche.' },
      { title: 'Souvent', text: 'Cueillir régulièrement relance la production : courgettes, haricots et tomates cerises donnent davantage.' },
      { title: 'Les bons signes', text: 'Tomate : couleur uniforme et légère souplesse. Courgette : 15 à 20 cm. Radis : le haut dépasse de la terre.' },
      { title: 'Herbes aromatiques', text: "Coupe au-dessus d'une paire de feuilles, jamais plus d'un tiers de la plante, et pince les fleurs du basilic." },
      { title: 'Garde une trace', text: "Touche « Récolte faite » : l'historique garde la date et l'heure de chaque cueillette." },
    ],
  },
  {
    id: 'vacances',
    title: 'Avant de partir en vacances',
    summary: 'Une ou deux semaines loin de tes plantes, sans stress.',
    icon: 'event',
    minutes: 5,
    group: 'sereinement',
    steps: [
      { title: 'Arrose la veille', text: 'Un arrosage complet juste avant le départ, en vidant les soucoupes.' },
      { title: 'Rassemble-les', text: 'Regroupe les plantes loin du soleil direct : ensemble, elles gardent mieux leur humidité.' },
      { title: "Une réserve d'eau", text: "Pour une à deux semaines : une mèche de coton entre une bouteille d'eau et la terre, ou un plateau de billes d'argile humides." },
      { title: 'Confie-les', text: 'Pour une plus longue absence, crée un lien Plant-Sitter : ton gardien reçoit une checklist jour par jour, sans compte.' },
    ],
  },
];

/**
 * Les guides sont écrits en français ; dans une autre langue, titre, résumé et étapes sont relus
 * dans `tr().guideTexts[id]` à chaque accès (repli : le texte de base).
 */
for (const g of GUIDES) {
  const base = { title: g.title, summary: g.summary, steps: g.steps };
  const text = () => tr().guideTexts[g.id];
  Object.defineProperties(g, {
    title: { get: () => text()?.title ?? base.title, enumerable: true, configurable: true },
    summary: { get: () => text()?.summary ?? base.summary, enumerable: true, configurable: true },
    steps: { get: () => text()?.steps ?? base.steps, enumerable: true, configurable: true },
  });
}

const BY_ID = new Map(GUIDES.map((g) => [g.id, g]));

export function guideById(id: string | undefined): Guide | undefined {
  return id ? BY_ID.get(id) : undefined;
}

/** Guides utiles pour une plante : selon ses soins suivis et la catégorie de sa fiche. */
export function guidesFor(care: CareType[], category?: SpeciesCategory, max = 3): Guide[] {
  const scored = GUIDES.map((g) => {
    let score = 0;
    if (g.categories && category && g.categories.includes(category)) score += 2;
    for (const t of care) if (g.care?.includes(t)) score += t === 'water' ? 1 : 1.5;
    return { g, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, max).map((x) => x.g);
}
