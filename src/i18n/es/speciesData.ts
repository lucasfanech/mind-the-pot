// Fiches du catalogue en espagnol (texte de base : src/lib/species.ts).
import type { SpeciesText } from '../types.ts';

const species: Record<string, SpeciesText> = {
  // ---------- Intérieur ----------
  monstera: {
    name: 'Monstera Deliciosa',
    water: 'Cuando los primeros 3 cm de tierra estén secos.',
    tip: 'Un tutor de fibra de coco la ayuda a sacar hojas grandes y recortadas.',
    tags: ['Luz intensa'],
    sitterNote: '1 vaso de agua si la tierra está seca',
  },
  'ficus-lyrata': {
    name: 'Ficus lyrata',
    water: 'Cuando la mitad superior de la maceta esté seca.',
    tip: 'Odia que lo cambien de sitio: búscale un lugar luminoso y no lo muevas más.',
    tags: ['Delicada'],
    sitterNote: 'No mover · 1 vaso de agua si la tierra está seca',
  },
  'ficus-elastica': {
    name: 'Árbol del caucho',
    water: 'Cuando los primeros 3 cm estén secos.',
    tip: 'Limpia sus hojas grandes con un paño húmedo: captarán mejor la luz.',
  },
  calathea: {
    name: 'Calathea Orbifolia',
    water: 'Tierra ligeramente húmeda, nunca encharcada.',
    tip: 'Agua filtrada o de lluvia: la cal oscurece las puntas de las hojas.',
    tags: ['Agua filtrada', 'Apta para mascotas'],
    sitterNote: 'Pulverizar las hojas · agua filtrada',
  },
  maranta: {
    name: 'Maranta',
    water: 'Tierra siempre ligeramente húmeda.',
    tip: 'Sus hojas se pliegan por la noche: es normal, la llaman la planta de la oración.',
  },
  pothos: {
    name: 'Potus',
    water: 'Cuando la tierra esté seca hasta la mitad de la maceta.',
    tip: 'Si las hojas se ablandan, tiene sed; se recupera rápido después de regarlo.',
    sitterNote: 'Regar si las hojas se ablandan',
  },
  philodendron: {
    name: 'Filodendro',
    water: 'Cuando los primeros 3 cm estén secos.',
    tip: 'Despunta los tallos demasiado largos para que se vuelva más frondoso.',
  },
  pilea: {
    name: 'Pilea Peperomioides',
    water: 'Cuando la tierra esté seca en los primeros 2 o 3 cm.',
    tip: 'Gírala cada semana: enseguida se inclina hacia la ventana. Sus hijuelos se trasplantan fácilmente.',
    sitterNote: 'Medio vaso si la tierra está seca',
  },
  peperomia: {
    name: 'Peperomia',
    water: 'Cuando la tierra esté casi seca.',
    tip: 'Sus hojas carnosas almacenan agua: mejor olvidarla que ahogarla.',
  },
  zamioculcas: {
    name: 'Zamioculca',
    water: 'Solo cuando la tierra esté completamente seca.',
    tip: 'Sus rizomas almacenan agua: el exceso de riego es su único enemigo de verdad.',
    tags: ['Semisombra'],
    sitterNote: 'Sin agua, salvo si la tierra está muy seca',
  },
  sansevieria: {
    name: 'Lengua de suegra',
    water: 'Cuando la tierra esté seca hasta el fondo; aún menos en invierno.',
    tip: 'Aguanta la sombra y el olvido, pero no el encharcamiento.',
    tags: ['Semisombra'],
    sitterNote: 'No regar durante mi ausencia',
  },
  strelitzia: {
    name: 'Ave del paraíso',
    water: 'Cuando los primeros 5 cm estén secos.',
    tip: 'Cuanta más luz recibe, más crece; las hojas rasgadas son naturales.',
    tags: ['Luz intensa'],
  },
  orchidee: {
    name: 'Orquídea Phalaenopsis',
    water: 'Sumergir la maceta 10 min cuando las raíces se pongan grises.',
    tip: 'Tras la floración, corta la vara por encima del 2.º nudo para que vuelva a florecer.',
    tags: ['Delicada'],
    sitterNote: 'Sumergir la maceta 10 min si las raíces están grises',
  },
  'fougere-boston': {
    name: 'Helecho de Boston',
    water: 'Tierra siempre húmeda, nunca seca.',
    tip: 'Un baño luminoso le viene perfecto.',
    tags: ['Semisombra'],
  },
  asplenium: {
    name: 'Helecho nido de ave',
    water: 'Tierra ligeramente húmeda; regar alrededor del centro, no dentro.',
    tip: 'No eches agua en el centro de la roseta: se pudriría.',
  },
  alocasia: {
    name: 'Alocasia',
    water: 'Cuando los primeros 2 cm estén secos.',
    tip: 'Puede perder las hojas en invierno y rebrotar en primavera: paciencia.',
    tags: ['Delicada'],
  },
  spathiphyllum: {
    name: 'Espatifilo',
    water: 'Cuando la superficie esté seca.',
    tip: 'Se desploma cuando tiene sed y se endereza unas horas después del riego.',
  },
  chlorophytum: {
    name: 'Planta araña',
    water: 'Cuando los primeros 2 cm estén secos.',
    tip: 'Sus hijuelos colgantes enraízan en un vaso de agua: perfectos para regalar.',
  },
  dracaena: {
    name: 'Dracena',
    water: 'Cuando la mitad de la maceta esté seca.',
    tip: 'Las puntas marrones suelen deberse al cloro: deja reposar el agua una noche.',
  },
  areca: {
    name: 'Palmera areca',
    water: 'Tierra ligeramente húmeda en primavera y verano.',
    tip: 'Corta las hojas secas por la base; pulverízala cuando la calefacción reseque el aire.',
  },
  kentia: {
    name: 'Palmera kentia',
    water: 'Cuando los primeros 3 cm estén secos.',
    tip: 'Una palmera elegante que tolera las habitaciones poco luminosas.',
  },
  hoya: {
    name: 'Hoya',
    water: 'Cuando la tierra esté completamente seca.',
    tip: 'No cortes los tallos que han florecido: las flores vuelven a salir en el mismo sitio.',
  },
  anthurium: {
    name: 'Anturio',
    water: 'Cuando los primeros 2 cm estén secos.',
    tip: 'Un abono para plantas con flor prolonga su floración.',
  },
  begonia: {
    name: 'Begonia maculata',
    water: 'Cuando la superficie esté seca, sin mojar las hojas.',
    tip: 'No pulverices sus hojas: basta con una bandeja de bolitas de arcilla húmedas.',
  },
  fittonia: {
    name: 'Fittonia',
    water: 'Tierra siempre ligeramente húmeda.',
    tip: 'Se desploma cuando tiene sed y se recupera en una hora: todo un indicador.',
  },
  tradescantia: {
    name: 'Tradescantia',
    water: 'Cuando los primeros 2 cm estén secos.',
    tip: 'Sus esquejes enraízan en agua en pocos días; despúntala para que crezca más tupida.',
  },
  lierre: {
    name: 'Hiedra',
    water: 'Cuando la superficie esté seca.',
    tip: 'Le gusta el fresco: evita el alféizar sobre un radiador.',
  },
  schefflera: {
    name: 'Schefflera',
    water: 'Cuando los primeros 3 cm estén secos.',
    tip: 'Recorta la punta para que se ramifique en vez de crecer en un solo tallo.',
  },
  yucca: {
    name: 'Yuca',
    water: 'Cuando dos tercios de la tierra estén secos.',
    tip: 'Le encanta el sol directo y puede pasar el verano fuera.',
  },

  // ---------- Succulentes ----------
  aloe: {
    name: 'Aloe vera',
    water: 'Cuando la tierra esté totalmente seca.',
    tip: 'Una maceta de barro y un sustrato con buen drenaje evitan la podredumbre.',
    tags: ['Luz intensa'],
  },
  cactus: {
    name: 'Cactus',
    water: 'Cada 2 o 3 semanas en verano, casi nada en invierno.',
    tip: 'Un invierno fresco y seco favorece la floración en primavera.',
    tags: ['Luz intensa'],
  },
  crassula: {
    name: 'Árbol de jade',
    water: 'Cuando la tierra esté seca hasta el fondo.',
    tip: 'Las hojas arrugadas indican sed; blandas y translúcidas, exceso de agua.',
  },
  echeveria: {
    name: 'Echeveria',
    water: 'Cuando la tierra esté totalmente seca, sin mojar la roseta.',
    tip: 'Si se estira y palidece, le falta luz.',
  },
  haworthia: {
    name: 'Haworthia',
    water: 'Cuando la tierra esté seca.',
    tip: 'Una pequeña suculenta que se conforma con una ventana sin sol directo.',
  },
  senecio: {
    name: 'Collar de perlas',
    water: 'Cuando las perlas empiecen a arrugarse.',
    tip: 'Riega por el plato para que los tallos no se pudran a ras de maceta.',
  },

  // ---------- Balcon ----------
  olivier: {
    name: 'Olivo en maceta',
    water: 'Cuando la tierra esté seca en los primeros 5 cm; más a menudo en verano.',
    tip: 'En maceta, protege sus raíces de las heladas con una manta térmica, o mételo en casa si el invierno es duro.',
  },
  citronnier: {
    name: 'Limonero',
    water: 'En cuanto la superficie esté seca, con agua poco calcárea.',
    tip: 'Fuera en verano; en invierno, en una habitación fresca y luminosa.',
  },
  lavande: {
    name: 'Lavanda',
    water: 'Cuando la tierra esté seca; muy poco en invierno.',
    tip: 'Pódala después de la floración, sin cortar la madera vieja.',
  },
  geranium: {
    name: 'Geranio',
    water: 'Cuando la superficie de la tierra esté seca.',
    tip: 'Quita las flores marchitas para que vuelva a florecer todo el verano.',
  },

  // ---------- Aromatiques ----------
  basilic: {
    name: 'Albahaca',
    water: 'Tierra siempre húmeda; regar por la mañana, al pie.',
    tip: 'Despunta las flores en cuanto aparezcan: las hojas se mantienen tiernas y aromáticas.',
    tags: ['Luz intensa'],
  },
  persil: {
    name: 'Perejil',
    water: 'Tierra húmeda, sin excesos.',
    tip: 'Corta los tallos exteriores por la base: el centro sigue produciendo.',
  },
  ciboulette: {
    name: 'Cebollino',
    water: 'En cuanto la superficie se seque.',
    tip: 'Corta a 3 cm del suelo: vuelve a brotar varias veces por temporada.',
  },
  menthe: {
    name: 'Menta',
    water: 'Tierra siempre húmeda.',
    tip: 'Cultívala sola en su maceta: invade enseguida a sus vecinas.',
  },
  thym: {
    name: 'Tomillo',
    water: 'Cuando la tierra esté bien seca.',
    tip: 'Un suelo pobre y drenante intensifica su aroma. Se cosecha todo el año.',
  },
  romarin: {
    name: 'Romero',
    water: 'Cuando la tierra esté bien seca.',
    tip: 'Recoge los brotes jóvenes: se ramifica y se mantiene compacto.',
  },
  coriandre: {
    name: 'Cilantro',
    water: 'Tierra húmeda, sin excesos.',
    tip: 'Con el calor se espiga rápido: siembra un poco cada 3 semanas.',
  },

  // ---------- Potager ----------
  tomate: {
    name: 'Tomate',
    water: 'Al pie, con regularidad, sin mojar las hojas.',
    tip: 'Quita cada semana los chupones, los brotes que salen en la axila de las hojas.',
  },
  'tomate-cerise': {
    name: 'Tomate cherry',
    water: 'Al pie, cada 1 o 2 días en maceta en verano.',
    tip: 'El más fácil en maceta en un balcón soleado; ponle un tutor desde que lo plantes.',
  },
  fraisier: {
    name: 'Fresa',
    water: 'Tierra húmeda; regar al pie por la mañana.',
    tip: 'Corta los estolones para tener más fresas, o guárdalos para sacar nuevas plantas.',
  },
  laitue: {
    name: 'Lechuga',
    water: 'Tierra siempre húmeda, sobre todo cuando hace calor.',
    tip: 'Cosecha hoja a hoja desde fuera: la lechuga sigue creciendo.',
  },
  radis: {
    name: 'Rábano',
    water: 'Con regularidad: la falta de agua los vuelve picantes y huecos.',
    tip: 'Listos en 3 o 4 semanas: siembra una hilera cada 15 días.',
  },
  courgette: {
    name: 'Calabacín',
    water: 'Abundantemente al pie, sin mojar las hojas.',
    tip: 'Recógelos jóvenes (15 a 20 cm): la planta dará más.',
  },
  piment: {
    name: 'Pimiento picante',
    water: 'Cuando la superficie esté seca; mejor un poco seco que demasiada agua.',
    tip: 'En maceta, puede pasar el invierno dentro y producir varios años.',
  },
  haricot: {
    name: 'Judía verde',
    water: 'Con regularidad a partir de la floración.',
    tip: 'Cosecha cada 2 o 3 días, antes de que engorden los granos.',
  },
  concombre: {
    name: 'Pepino',
    water: 'A menudo y al pie, con agua a temperatura ambiente.',
    tip: 'Hazlo trepar por un enrejado: los frutos quedan limpios y rectos.',
  },
};

export default species;
