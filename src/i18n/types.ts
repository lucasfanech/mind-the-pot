// Types partagés par les dictionnaires de traduction.

/** Texte d'une fiche du catalogue dans une autre langue que le français (langue de base des données). */
export interface SpeciesText {
  /** Nom courant ; absent : le nom de base (souvent un nom botanique, identique partout). */
  name?: string;
  water: string;
  tip: string;
  /** Même nombre et même ordre que les étiquettes de base. */
  tags?: string[];
  sitterNote?: string;
}

/** Texte d'un guide dans une autre langue que le français. Mêmes étapes, dans le même ordre. */
export interface GuideText {
  title: string;
  summary: string;
  steps: { title: string; text: string }[];
}
