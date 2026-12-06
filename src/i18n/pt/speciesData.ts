// Fiches du catalogue en portugais du Brésil (texte de base : src/lib/species.ts).
import type { SpeciesText } from '../types.ts';

const species: Record<string, SpeciesText> = {
  // ---------- Intérieur ----------
  monstera: {
    name: 'Monstera Deliciosa',
    water: 'Quando os primeiros 3 cm de terra estiverem secos.',
    tip: 'Um tutor de fibra de coco ajuda a planta a fazer folhas grandes e recortadas.',
    tags: ['Luz intensa'],
    sitterNote: "1 copo d'água se a terra estiver seca",
  },
  'ficus-lyrata': {
    name: 'Ficus lyrata',
    water: 'Quando a metade de cima do vaso estiver seca.',
    tip: 'Ele detesta mudar de lugar: escolha um cantinho iluminado e não mexa mais.',
    tags: ['Delicada'],
    sitterNote: "Não mudar de lugar · 1 copo d'água se a terra estiver seca",
  },
  'ficus-elastica': {
    name: 'Falsa-seringueira',
    water: 'Quando os primeiros 3 cm estiverem secos.',
    tip: 'Limpe as folhas grandes com um pano úmido: elas captam melhor a luz.',
  },
  calathea: {
    name: 'Calathea Orbifolia',
    water: 'Terra levemente úmida, nunca encharcada.',
    tip: 'Água filtrada ou de chuva: o calcário deixa as pontas das folhas marrons.',
    tags: ['Água filtrada', 'Segura para pets'],
    sitterNote: 'Borrifar as folhas · água filtrada',
  },
  maranta: {
    name: 'Maranta',
    water: 'Terra sempre levemente úmida.',
    tip: 'As folhas se fecham à noite: é normal, ela é conhecida como planta-que-reza.',
  },
  pothos: {
    name: 'Jiboia',
    water: 'Quando a terra estiver seca até a metade do vaso.',
    tip: 'Folhas murchas indicam sede; ela se recupera rápido depois de uma rega.',
    sitterNote: 'Regar se as folhas murcharem',
  },
  philodendron: {
    name: 'Filodendro',
    water: 'Quando os primeiros 3 cm estiverem secos.',
    tip: 'Corte as pontas dos ramos muito longos para ele ficar mais cheio.',
  },
  pilea: {
    name: 'Pilea Peperomioides',
    water: 'Quando a terra estiver seca nos primeiros 2 a 3 cm.',
    tip: 'Gire o vaso toda semana: ela se inclina rápido para a janela. As mudinhas que nascem em volta são fáceis de replantar.',
    sitterNote: 'Meio copo se a terra estiver seca',
  },
  peperomia: {
    name: 'Peperômia',
    water: 'Quando a terra estiver quase seca.',
    tip: 'As folhas carnudas armazenam água: é melhor esquecer de regar do que encharcar.',
  },
  zamioculcas: {
    name: 'Zamioculca',
    water: 'Só quando a terra estiver totalmente seca.',
    tip: 'Os rizomas armazenam água: o excesso de rega é seu único inimigo de verdade.',
    tags: ['Meia-sombra'],
    sitterNote: 'Sem água, a não ser que a terra esteja bem seca',
  },
  sansevieria: {
    name: 'Espada-de-são-jorge',
    water: 'Quando a terra estiver seca até o fundo; no inverno, menos ainda.',
    tip: 'Ela aguenta sombra e esquecimento, mas não raízes encharcadas.',
    tags: ['Meia-sombra'],
    sitterNote: 'Não regar enquanto eu estiver fora',
  },
  strelitzia: {
    name: 'Ave-do-paraíso',
    water: 'Quando os primeiros 5 cm estiverem secos.',
    tip: 'Quanto mais luz ela recebe, mais cresce; folhas rasgadas são naturais.',
    tags: ['Luz intensa'],
  },
  orchidee: {
    name: 'Orquídea Phalaenopsis',
    water: 'Mergulhar o vaso por 10 min quando as raízes ficarem cinza.',
    tip: 'Depois da floração, corte a haste acima do 2º nó para ela florescer de novo.',
    tags: ['Delicada'],
    sitterNote: 'Mergulhar o vaso 10 min se as raízes estiverem cinza',
  },
  'fougere-boston': {
    name: 'Samambaia-de-boston',
    water: 'Terra sempre úmida, nunca seca.',
    tip: 'Um banheiro bem iluminado é perfeito para ela.',
    tags: ['Meia-sombra'],
  },
  asplenium: {
    name: 'Asplênio',
    water: 'Terra levemente úmida; regar ao redor do centro, não dentro.',
    tip: 'Não despeje água no centro da roseta: ela apodreceria.',
  },
  alocasia: {
    name: 'Alocásia',
    water: 'Quando os primeiros 2 cm estiverem secos.',
    tip: 'Ela pode perder as folhas no inverno e rebrotar na primavera: paciência.',
    tags: ['Delicada'],
  },
  spathiphyllum: {
    name: 'Lírio-da-paz',
    water: 'Quando a superfície estiver seca.',
    tip: 'Ele murcha quando tem sede e se levanta poucas horas depois da rega.',
  },
  chlorophytum: {
    name: 'Clorofito',
    water: 'Quando os primeiros 2 cm estiverem secos.',
    tip: "As mudinhas penduradas criam raízes num copo d'água: ótimas para dar de presente.",
  },
  dracaena: {
    name: 'Dracena',
    water: 'Quando metade do vaso estiver seca.',
    tip: 'Pontas marrons muitas vezes vêm do cloro: deixe a água descansar por uma noite.',
  },
  areca: {
    name: 'Palmeira-areca',
    water: 'Terra levemente úmida na primavera e no verão.',
    tip: 'Corte as folhas secas na base; borrife a planta quando o aquecedor ressecar o ar.',
  },
  kentia: {
    name: 'Palmeira-kentia',
    water: 'Quando os primeiros 3 cm estiverem secos.',
    tip: 'Uma palmeira elegante que tolera ambientes pouco iluminados.',
  },
  hoya: {
    name: 'Hoya',
    water: 'Quando a terra estiver completamente seca.',
    tip: 'Não corte os ramos que já floresceram: as flores voltam no mesmo lugar.',
  },
  anthurium: {
    name: 'Antúrio',
    water: 'Quando os primeiros 2 cm estiverem secos.',
    tip: 'Um adubo para plantas com flores prolonga a floração.',
  },
  begonia: {
    name: 'Begônia maculata',
    water: 'Quando a superfície estiver seca, sem molhar as folhas.',
    tip: 'Não borrife as folhas: uma bandeja com argila expandida úmida já basta.',
  },
  fittonia: {
    name: 'Fitônia',
    water: 'Terra sempre levemente úmida.',
    tip: 'Ela desmaia quando tem sede e se recupera em uma hora: um ótimo indicador.',
  },
  tradescantia: {
    name: 'Tradescância',
    water: 'Quando os primeiros 2 cm estiverem secos.',
    tip: 'As mudas enraízam na água em poucos dias; corte as pontas para ela ficar mais cheia.',
  },
  lierre: {
    name: 'Hera',
    water: 'Quando a superfície estiver seca.',
    tip: 'Ela gosta de frescor: evite deixá-la perto de um aquecedor.',
  },
  schefflera: {
    name: 'Cheflera',
    water: 'Quando os primeiros 3 cm estiverem secos.',
    tip: 'Pode a ponta para ela se ramificar em vez de crescer num caule só.',
  },
  yucca: {
    name: 'Iúca',
    water: 'Quando dois terços da terra estiverem secos.',
    tip: 'Ela adora sol direto e pode passar o verão ao ar livre.',
  },

  // ---------- Succulentes ----------
  aloe: {
    name: 'Babosa',
    water: 'Quando a terra estiver totalmente seca.',
    tip: 'Um vaso de barro e um substrato bem drenado evitam o apodrecimento.',
    tags: ['Luz intensa'],
  },
  cactus: {
    name: 'Cacto',
    water: 'A cada 2 ou 3 semanas no verão, quase nada no inverno.',
    tip: 'Um inverno fresco e seco favorece a floração na primavera.',
    tags: ['Luz intensa'],
  },
  crassula: {
    name: 'Planta-jade',
    water: 'Quando a terra estiver seca até o fundo.',
    tip: 'Folhas enrugadas indicam sede; moles e translúcidas, excesso de água.',
  },
  echeveria: {
    name: 'Echevéria',
    water: 'Quando a terra estiver totalmente seca, sem molhar a roseta.',
    tip: 'Se ela se esticar e ficar pálida, está com falta de luz.',
  },
  haworthia: {
    name: 'Haworthia',
    water: 'Quando a terra estiver seca.',
    tip: 'Uma suculenta pequena que se contenta com uma janela sem sol direto.',
  },
  senecio: {
    name: 'Colar-de-pérolas',
    water: 'Quando as pérolas começarem a enrugar.',
    tip: 'Regue pelo pratinho para os ramos não apodrecerem rente ao vaso.',
  },

  // ---------- Balcon ----------
  olivier: {
    name: 'Oliveira em vaso',
    water: 'Quando a terra estiver seca nos primeiros 5 cm; com mais frequência no verão.',
    tip: 'Em vaso, proteja as raízes da geada com uma manta, ou leve a planta para dentro se o inverno for rigoroso.',
  },
  citronnier: {
    name: 'Limoeiro',
    water: 'Assim que a superfície estiver seca, com água pouco calcária.',
    tip: 'Ao ar livre no verão; no inverno, num cômodo fresco e iluminado.',
  },
  lavande: {
    name: 'Lavanda',
    water: 'Quando a terra estiver seca; no inverno, bem pouco.',
    tip: 'Pode a lavanda depois da floração, sem cortar os galhos lenhosos.',
  },
  geranium: {
    name: 'Gerânio',
    water: 'Quando a superfície da terra estiver seca.',
    tip: 'Tire as flores murchas para ele florescer o verão todo.',
  },

  // ---------- Aromatiques ----------
  basilic: {
    name: 'Manjericão',
    water: 'Terra sempre úmida; regar de manhã, direto na base.',
    tip: 'Tire as flores assim que aparecerem: as folhas continuam macias e perfumadas.',
    tags: ['Luz intensa'],
  },
  persil: {
    name: 'Salsinha',
    water: 'Terra úmida, sem exagero.',
    tip: 'Corte os talos de fora rente à base: o centro continua produzindo.',
  },
  ciboulette: {
    name: 'Cebolinha',
    water: 'Assim que a superfície secar.',
    tip: 'Corte a 3 cm da terra: ela rebrota várias vezes por estação.',
  },
  menthe: {
    name: 'Hortelã',
    water: 'Terra sempre úmida.',
    tip: 'Plante sozinha no vaso: ela invade rápido as vizinhas.',
  },
  thym: {
    name: 'Tomilho',
    water: 'Quando a terra estiver bem seca.',
    tip: 'Solo pobre e bem drenado deixa o aroma mais forte. Pode ser colhido o ano todo.',
  },
  romarin: {
    name: 'Alecrim',
    water: 'Quando a terra estiver bem seca.',
    tip: 'Colha os brotos novos: ele se ramifica e fica compacto.',
  },
  coriandre: {
    name: 'Coentro',
    water: 'Terra úmida, sem exagero.',
    tip: 'No calor, ele floresce e vai para semente rápido: semeie um pouco a cada 3 semanas.',
  },

  // ---------- Potager ----------
  tomate: {
    name: 'Tomate',
    water: 'Na base, com regularidade, sem molhar as folhas.',
    tip: 'Toda semana, tire os brotos ladrões, que nascem na axila das folhas.',
  },
  'tomate-cerise': {
    name: 'Tomate-cereja',
    water: 'Na base, a cada 1 ou 2 dias no vaso durante o verão.',
    tip: 'O mais fácil de cultivar em vaso numa varanda ensolarada; coloque um tutor logo no plantio.',
  },
  fraisier: {
    name: 'Morangueiro',
    water: 'Terra úmida; regar na base pela manhã.',
    tip: 'Corte os estolões para ter mais morangos, ou use-os para fazer novas mudas.',
  },
  laitue: {
    name: 'Alface',
    water: 'Terra sempre úmida, principalmente no calor.',
    tip: 'Colha folha por folha, de fora para dentro: a alface continua crescendo.',
  },
  radis: {
    name: 'Rabanete',
    water: 'Com regularidade: a falta de água deixa os rabanetes ardidos e ocos.',
    tip: 'Ficam prontos em 3 a 4 semanas: semeie uma fileira a cada 15 dias.',
  },
  courgette: {
    name: 'Abobrinha',
    water: 'Com generosidade, na base, sem molhar as folhas.',
    tip: 'Colha as abobrinhas novinhas (15 a 20 cm): a planta produz mais.',
  },
  piment: {
    name: 'Pimenta',
    water: 'Quando a superfície estiver seca; ela prefere ficar meio seca a receber água demais.',
    tip: 'Em vaso, pode passar o inverno dentro de casa e produzir por vários anos.',
  },
  haricot: {
    name: 'Vagem',
    water: 'Com regularidade a partir da floração.',
    tip: 'Colha a cada 2 ou 3 dias, antes que os grãos inchem.',
  },
  concombre: {
    name: 'Pepino',
    water: 'Com frequência e na base, com água em temperatura ambiente.',
    tip: 'Deixe a planta subir por uma treliça: os frutos ficam limpos e retos.',
  },
};

export default species;
