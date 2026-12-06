// Fiches du catalogue en italien (texte de base : src/lib/species.ts).
import type { SpeciesText } from '../types.ts';

const species: Record<string, SpeciesText> = {
  // ---------- Intérieur ----------
  monstera: {
    name: 'Monstera Deliciosa',
    water: 'Quando i primi 3 cm di terra sono asciutti.',
    tip: 'Un tutore in fibra di cocco la aiuta a fare foglie grandi e frastagliate.',
    tags: ['Luce intensa'],
    sitterNote: "1 bicchiere d'acqua se la terra è asciutta",
  },
  'ficus-lyrata': {
    name: 'Ficus lyrata',
    water: 'Quando la metà superiore del vaso è asciutta.',
    tip: 'Odia essere spostato: trovagli un posto luminoso e non toccarlo più.',
    tags: ['Delicata'],
    sitterNote: "Non spostare · 1 bicchiere d'acqua se la terra è asciutta",
  },
  'ficus-elastica': {
    name: 'Albero della gomma',
    water: 'Quando i primi 3 cm sono asciutti.',
    tip: 'Pulisci le sue grandi foglie con un panno umido: catturano meglio la luce.',
  },
  calathea: {
    name: 'Calathea Orbifolia',
    water: 'Terra leggermente umida, mai fradicia.',
    tip: 'Acqua filtrata o piovana: il calcare fa scurire le punte delle foglie.',
    tags: ['Acqua filtrata', 'Sicura per gli animali'],
    sitterNote: 'Nebulizzare le foglie · acqua filtrata',
  },
  maranta: {
    name: 'Maranta',
    water: 'Terra sempre leggermente umida.',
    tip: 'La sera le foglie si chiudono: è normale, la chiamano pianta della preghiera.',
  },
  pothos: {
    name: 'Pothos',
    water: 'Quando la terra è asciutta fino a metà vaso.',
    tip: "Foglie afflosciate segnalano sete; dopo un'annaffiatura si riprende in fretta.",
    sitterNote: 'Annaffiare se le foglie si afflosciano',
  },
  philodendron: {
    name: 'Filodendro',
    water: 'Quando i primi 3 cm sono asciutti.',
    tip: 'Cima gli steli troppo lunghi per renderlo più folto.',
  },
  pilea: {
    name: 'Pilea Peperomioides',
    water: 'Quando la terra è asciutta per 2-3 cm.',
    tip: 'Girala ogni settimana: si piega presto verso la finestra. Le piantine figlie si rinvasano facilmente.',
    sitterNote: 'Mezzo bicchiere se la terra è asciutta',
  },
  peperomia: {
    name: 'Peperomia',
    water: 'Quando la terra è quasi asciutta.',
    tip: "Le sue foglie carnose fanno scorta d'acqua: meglio dimenticarla che affogarla.",
  },
  zamioculcas: {
    name: 'Zamioculcas',
    water: 'Solo quando la terra è completamente asciutta.',
    tip: "I suoi rizomi fanno scorta d'acqua: l'eccesso di annaffiature è il suo unico vero nemico.",
    tags: ["Mezz'ombra"],
    sitterNote: 'Niente acqua, salvo terra molto asciutta',
  },
  sansevieria: {
    name: 'Sansevieria',
    water: "Quando la terra è asciutta fino in fondo, ancora meno d'inverno.",
    tip: "Sopporta l'ombra e le dimenticanze, ma non i ristagni d'acqua.",
    tags: ["Mezz'ombra"],
    sitterNote: 'Niente acqua durante la mia assenza',
  },
  strelitzia: {
    name: 'Strelitzia',
    water: 'Quando i primi 5 cm sono asciutti.',
    tip: 'Più luce riceve, più cresce; le foglie strappate sono naturali.',
    tags: ['Luce intensa'],
  },
  orchidee: {
    name: 'Orchidea Phalaenopsis',
    water: 'Immergere il vaso per 10 min quando le radici diventano grigie.',
    tip: 'Dopo la fioritura, taglia lo stelo sopra il 2° nodo per farla rifiorire.',
    tags: ['Delicata'],
    sitterNote: 'Immergere il vaso 10 min se le radici sono grigie',
  },
  'fougere-boston': {
    name: 'Felce di Boston',
    water: 'Terra sempre umida, mai asciutta.',
    tip: 'Un bagno luminoso è il posto perfetto per lei.',
    tags: ["Mezz'ombra"],
  },
  asplenium: {
    name: "Felce nido d'uccello",
    water: 'Terra leggermente umida; annaffiare intorno al cuore, non dentro.',
    tip: "Non versare l'acqua al centro della rosetta: marcirebbe.",
  },
  alocasia: {
    name: 'Alocasia',
    water: 'Quando i primi 2 cm sono asciutti.',
    tip: "Può perdere le foglie d'inverno e ripartire in primavera: pazienza.",
    tags: ['Delicata'],
  },
  spathiphyllum: {
    name: 'Spatifillo',
    water: 'Quando la superficie è asciutta.',
    tip: "Si affloscia quando ha sete e si rialza poche ore dopo l'annaffiatura.",
  },
  chlorophytum: {
    name: 'Falangio',
    water: 'Quando i primi 2 cm sono asciutti.',
    tip: "Le sue piantine pendenti radicano in un bicchiere d'acqua: perfette da regalare.",
  },
  dracaena: {
    name: 'Dracena',
    water: 'Quando metà del vaso è asciutta.',
    tip: "Le punte marroni dipendono spesso dal cloro: lascia riposare l'acqua per una notte.",
  },
  areca: {
    name: 'Palma Areca',
    water: 'Terra leggermente umida in primavera e in estate.',
    tip: "Taglia le foglie secche alla base; nebulizzala quando il riscaldamento secca l'aria.",
  },
  kentia: {
    name: 'Palma Kentia',
    water: 'Quando i primi 3 cm sono asciutti.',
    tip: 'Una palma elegante che tollera le stanze poco luminose.',
  },
  hoya: {
    name: 'Hoya',
    water: 'Quando la terra è completamente asciutta.',
    tip: 'Non tagliare gli steli che hanno fiorito: i fiori ricompaiono nello stesso punto.',
  },
  anthurium: {
    name: 'Anthurium',
    water: 'Quando i primi 2 cm sono asciutti.',
    tip: 'Un concime per piante da fiore prolunga la sua fioritura.',
  },
  begonia: {
    name: 'Begonia maculata',
    water: 'Quando la superficie è asciutta, senza bagnare le foglie.',
    tip: 'Non nebulizzare le sue foglie: basta un sottovaso con argilla espansa umida.',
  },
  fittonia: {
    name: 'Fittonia',
    water: 'Terra sempre leggermente umida.',
    tip: "Crolla quando ha sete e si rialza in un'ora: un vero indicatore.",
  },
  tradescantia: {
    name: 'Tradescantia',
    water: 'Quando i primi 2 cm sono asciutti.',
    tip: 'Le sue talee radicano in acqua in pochi giorni; cimala per un portamento più folto.',
  },
  lierre: {
    name: 'Edera',
    water: 'Quando la superficie è asciutta.',
    tip: 'Ama il fresco: evita il davanzale sopra un termosifone.',
  },
  schefflera: {
    name: 'Schefflera',
    water: 'Quando i primi 3 cm sono asciutti.',
    tip: 'Pota la cima perché si ramifichi invece di crescere con un solo fusto.',
  },
  yucca: {
    name: 'Yucca',
    water: 'Quando la terra è asciutta per due terzi.',
    tip: "Adora il sole diretto e può passare l'estate all'aperto.",
  },

  // ---------- Succulentes ----------
  aloe: {
    name: 'Aloe vera',
    water: 'Quando la terra è completamente asciutta.',
    tip: 'Un vaso in terracotta e un terriccio drenante evitano il marciume.',
    tags: ['Luce intensa'],
  },
  cactus: {
    name: 'Cactus',
    water: "Ogni 2-3 settimane d'estate, quasi mai d'inverno.",
    tip: "Un inverno al fresco e all'asciutto favorisce la fioritura in primavera.",
    tags: ['Luce intensa'],
  },
  crassula: {
    name: 'Albero di giada',
    water: 'Quando la terra è asciutta fino in fondo.',
    tip: 'Foglie raggrinzite segnalano sete; molli e traslucide, troppa acqua.',
  },
  echeveria: {
    name: 'Echeveria',
    water: 'Quando la terra è completamente asciutta, senza bagnare la rosetta.',
    tip: 'Se si allunga e impallidisce, le manca luce.',
  },
  haworthia: {
    name: 'Haworthia',
    water: 'Quando la terra è asciutta.',
    tip: "Una piccola succulenta che si accontenta di una finestra senza sole diretto.",
  },
  senecio: {
    name: 'Collana di perle',
    water: 'Quando le perle iniziano a raggrinzirsi.',
    tip: 'Annaffia dal sottovaso per non far marcire gli steli a filo del terriccio.',
  },

  // ---------- Balcon ----------
  olivier: {
    name: 'Olivo in vaso',
    water: "Quando la terra è asciutta per 5 cm, più spesso d'estate.",
    tip: "In vaso, proteggi le radici dal gelo con un telo, o portalo dentro se l'inverno è rigido.",
  },
  citronnier: {
    name: 'Limone',
    water: 'Appena la superficie è asciutta, con acqua poco calcarea.',
    tip: "All'aperto d'estate, in una stanza fresca e luminosa d'inverno.",
  },
  lavande: {
    name: 'Lavanda',
    water: "Quando la terra è asciutta, pochissimo d'inverno.",
    tip: 'Potala dopo la fioritura, senza tagliare il legno vecchio.',
  },
  geranium: {
    name: 'Geranio',
    water: 'Quando la terra è asciutta in superficie.',
    tip: "Togli i fiori appassiti perché rifiorisca per tutta l'estate.",
  },

  // ---------- Aromatiques ----------
  basilic: {
    name: 'Basilico',
    water: 'Terra sempre umida; annaffiare al mattino, alla base.',
    tip: 'Cima i fiori appena spuntano: le foglie restano tenere e profumate.',
    tags: ['Luce intensa'],
  },
  persil: {
    name: 'Prezzemolo',
    water: 'Terra umida, senza esagerare.',
    tip: 'Taglia gli steli esterni alla base: il cuore continua a produrre.',
  },
  ciboulette: {
    name: 'Erba cipollina',
    water: 'Appena la superficie si asciuga.',
    tip: 'Taglia a 3 cm dal terreno: ricresce più volte in una stagione.',
  },
  menthe: {
    name: 'Menta',
    water: 'Terra sempre umida.',
    tip: 'Coltivala da sola nel suo vaso: invade in fretta le vicine.',
  },
  thym: {
    name: 'Timo',
    water: 'Quando la terra è ben asciutta.',
    tip: "Un terreno povero e drenante ne esalta il profumo. Si raccoglie tutto l'anno.",
  },
  romarin: {
    name: 'Rosmarino',
    water: 'Quando la terra è ben asciutta.',
    tip: 'Raccogli i germogli giovani: si ramifica e resta compatto.',
  },
  coriandre: {
    name: 'Coriandolo',
    water: 'Terra umida, senza esagerare.',
    tip: "Con il caldo va presto a seme: seminane un po' ogni 3 settimane.",
  },

  // ---------- Potager ----------
  tomate: {
    name: 'Pomodoro',
    water: 'Alla base, con regolarità, senza bagnare le foglie.',
    tip: "Togli ogni settimana le femminelle, i germogli che nascono all'ascella delle foglie.",
  },
  'tomate-cerise': {
    name: 'Pomodoro ciliegino',
    water: "Alla base, ogni 1-2 giorni in vaso d'estate.",
    tip: 'Il più facile da coltivare in vaso su un balcone soleggiato; mettigli un tutore appena lo pianti.',
  },
  fraisier: {
    name: 'Fragola',
    water: 'Terra umida; annaffiare alla base al mattino.',
    tip: 'Taglia gli stoloni per avere più fragole, o tienili per fare nuove piantine.',
  },
  laitue: {
    name: 'Lattuga',
    water: 'Terra sempre umida, soprattutto quando fa caldo.',
    tip: "Raccogli una foglia alla volta partendo dall'esterno: l'insalata continua a crescere.",
  },
  radis: {
    name: 'Ravanello',
    water: "Con regolarità: la mancanza d'acqua li rende piccanti e vuoti.",
    tip: 'Pronti in 3-4 settimane: semina una fila ogni 15 giorni.',
  },
  courgette: {
    name: 'Zucchina',
    water: 'Abbondantemente alla base, senza bagnare le foglie.',
    tip: 'Raccoglile giovani (15-20 cm): la pianta ne produce di più.',
  },
  piment: {
    name: 'Peperoncino',
    water: "Quando la superficie è asciutta; preferisce un po' di secco al troppo bagnato.",
    tip: 'In vaso può svernare in casa e produrre per diversi anni.',
  },
  haricot: {
    name: 'Fagiolino',
    water: 'Con regolarità a partire dalla fioritura.',
    tip: 'Raccogli ogni 2 o 3 giorni, prima che i semi si gonfino.',
  },
  concombre: {
    name: 'Cetriolo',
    water: 'Spesso e alla base, con acqua a temperatura ambiente.',
    tip: 'Fallo arrampicare su un traliccio: i frutti restano puliti e dritti.',
  },
};

export default species;
