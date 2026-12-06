// Guides en espagnol (texte de base : src/lib/guides.ts).
import type { GuideText } from '../types.ts';

const guides: Record<string, GuideText> = {
  'verifier-terre': {
    title: 'Saber si la tierra está seca',
    summary: 'El gesto que evita la mayoría de los errores de riego.',
    steps: [
      { title: 'Mete un dedo', text: 'Hunde el índice en la tierra hasta la segunda falange, unos 2 a 3 cm, cerca del borde de la maceta.' },
      { title: 'Siente la textura', text: 'Seca y polvorienta: es momento de regar. Fresca o pegajosa: la planta todavía tiene agua.' },
      { title: 'Sopesa la maceta', text: 'Una maceta seca pesa bastante menos. Levántala justo después de regar para recordar la diferencia.' },
      { title: 'Mira la planta', text: 'Hojas blandas o tierra que se despega de la maceta: señales de sed. Hojas amarillas con la tierra húmeda: demasiada agua.' },
      { title: 'Cuéntaselo a Mind the Pot', text: '¿Aún húmeda? Toca «Aún húmeda»: el ritmo se alarga para la próxima vez, sin culpa.' },
    ],
  },
  'bien-arroser': {
    title: 'Regar bien',
    summary: 'Menos a menudo, pero a fondo: a las raíces les encanta.',
    steps: [
      { title: 'Agua a temperatura ambiente', text: 'El agua fría puede causar un choque a las raíces. Deja reposar la regadera unas horas: así también se evapora parte del cloro.' },
      { title: 'Riega hasta que escurra', text: 'Vierte despacio sobre toda la superficie hasta que el agua salga por el agujero de drenaje: así se humedece todo el cepellón.' },
      { title: 'Vacía el plato', text: 'Después de 15 minutos, tira el agua que quede en el plato o el cubremacetas. Las raíces encharcadas acaban pudriéndose.' },
      { title: 'Mejor por la mañana', text: 'La planta aprovecha el agua durante el día y las hojas se secan antes de la noche.' },
      { title: 'Adáptalo a la estación', text: 'Menos en invierno, más en verano. Con el ajuste estacional, los recordatorios se adaptan solos.' },
    ],
  },
  'exces-eau': {
    title: 'Detectar un exceso de agua',
    summary: 'La primera causa de que una planta decaiga, y cómo salvarla.',
    steps: [
      { title: 'Las señales', text: 'Hojas amarillas en la parte baja de la planta, tallos blandos, tierra con olor a moho, mosquitas alrededor de la maceta.' },
      { title: 'Haz una pausa en el riego', text: 'Deja que la tierra se seque en profundidad, aunque llegue el recordatorio: toca «Aún húmeda» y el ritmo se adapta.' },
      { title: 'Revisa el drenaje', text: 'La maceta debe tener agujeros en el fondo. Un cubremacetas sin agujero retiene el agua: vacíalo después de cada riego.' },
      { title: 'Revisa las raíces', text: 'Si la planta no se recupera, sácala de la maceta. Las raíces sanas son firmes y claras; si están marrones y blandas, se están pudriendo.' },
      { title: 'Trasplanta si hace falta', text: 'Corta las raíces dañadas con tijeras limpias y trasplanta en sustrato nuevo y con buen drenaje.' },
    ],
  },
  lumiere: {
    title: 'Ubicar bien tus plantas',
    summary: 'Entender las etiquetas de luz y leer las señales de la planta.',
    steps: [
      { title: 'Lee la ficha de luz', text: 'Pleno sol: junto a la ventana más soleada. Luz intensa: cerca de una ventana. Indirecta: a 1 o 2 m. Semisombra: al fondo de una habitación luminosa.' },
      { title: 'Observa la planta', text: 'Tallos que se alargan y hojas pálidas: le falta luz. Manchas marrones y secas: quemaduras de sol.' },
      { title: 'Gira la maceta', text: 'Un cuarto de vuelta en cada recordatorio de rotación: la planta crece recta en vez de inclinarse hacia la ventana.' },
      { title: 'En invierno, acércalas', text: 'Hay menos luz: acerca las plantas a las ventanas y quita el polvo de las hojas para que capten mejor la luz.' },
    ],
  },
  brumiser: {
    title: 'Humedad y pulverización',
    summary: 'Para las plantas tropicales cuando la calefacción reseca el aire.',
    steps: [
      { title: '¿Quién lo necesita?', text: 'Las calatheas, los helechos, las alocasias y las plantas tropicales aman el aire húmedo; las suculentas y los cactus, no.' },
      { title: 'Por la mañana', text: 'Pulveriza las hojas por la mañana con agua a temperatura ambiente, para que se sequen durante el día.' },
      { title: 'Agrúpalas', text: 'Varias plantas juntas crean un pequeño microclima húmedo, más eficaz que pulverizar.' },
      { title: 'La bandeja de arcilla', text: 'Pon la maceta sobre bolas de arcilla expandida en un poco de agua, sin que la maceta toque el agua.' },
    ],
  },
  engrais: {
    title: 'Abonar',
    summary: 'Cuándo, cuánto y cuál elegir.',
    steps: [
      { title: 'En primavera y verano', text: 'Es la temporada de crecimiento. En invierno, la mayoría de las plantas descansan: Mind the Pot pone el abono en pausa.' },
      { title: 'Con la tierra húmeda', text: 'Mezcla el abono con el agua de riego: sobre tierra seca, puede quemar las raíces.' },
      { title: 'Media dosis si dudas', text: 'Mejor un poco menos que demasiado. El exceso deja costras blancas sobre la tierra.' },
      { title: 'El abono adecuado', text: 'Abono para «plantas verdes» para el follaje; para «plantas con flor» o «tomates» para las flores y las hortalizas.' },
    ],
  },
  tailler: {
    title: 'Podar y despuntar',
    summary: 'Una planta más frondosa y más sana.',
    steps: [
      { title: 'Herramientas limpias', text: 'Tijeras o podadera bien afiladas y limpias con alcohol: un corte limpio cicatriza mejor.' },
      { title: 'Quita lo dañado', text: 'Hojas amarillas, secas o manchadas: córtalas en la base de su tallo.' },
      { title: 'Despunta para que se ramifique', text: 'Corta la punta de un tallo justo por encima de una hoja: de ahí saldrán dos brotes nuevos.' },
      { title: 'Sin pasarte', text: 'Nunca quites más de un tercio del follaje de una vez.' },
      { title: 'Guarda los trozos', text: 'Un tallo con dos o tres hojas puede convertirse en una planta nueva: mira la guía «Hacer un esqueje».' },
    ],
  },
  rempoter: {
    title: 'Trasplantar sin estrés',
    summary: 'El momento justo, la maceta adecuada, los gestos correctos.',
    steps: [
      { title: 'El momento justo', text: 'En primavera, cuando salen raíces por el agujero de la maceta o el agua atraviesa el cepellón sin humedecerlo.' },
      { title: 'Una maceta apenas más grande', text: 'De 2 a 3 cm más de diámetro, con agujero en el fondo. Una maceta demasiado grande retiene demasiada agua.' },
      { title: 'Saca la planta', text: 'Riega el día anterior y luego da la vuelta a la maceta sujetando la base de los tallos. Desenreda con cuidado las raíces que dan vueltas.' },
      { title: 'Colócala', text: 'Una capa de sustrato en el fondo, la planta al mismo nivel que antes, y luego rellena los lados presionando un poco.' },
      { title: 'Riega y deja reposar', text: 'Riega abundantemente y protégela del sol directo unos días. Nada de abono durante un mes.' },
    ],
  },
  bouturer: {
    title: 'Hacer un esqueje',
    summary: 'Multiplica tus plantas gratis, y regálalas.',
    steps: [
      { title: 'Elige un tallo sano', text: 'Un tallo de 10 a 15 cm con al menos un nudo, el pequeño abultamiento del que salen hojas y raíces.' },
      { title: 'Corta bajo un nudo', text: 'Haz un corte limpio 1 cm por debajo del nudo y quita las hojas de abajo.' },
      { title: 'En agua o en tierra', text: 'El pothos, el filodendro y la tradescantia enraízan en un vaso de agua; un esqueje de suculenta se deja secar dos días y luego se pone sobre sustrato seco.' },
      { title: 'Luz suave', text: 'Pon el esqueje cerca de una ventana, sin sol directo. Cambia el agua cada semana.' },
      { title: 'A la maceta', text: 'Cuando las raíces midan de 3 a 5 cm, plántalo en una maceta pequeña y mantén la tierra ligeramente húmeda unas semanas.' },
    ],
  },
  'potager-balcon': {
    title: 'Empezar un huerto en el balcón',
    summary: 'Tomates, lechugas y hierbas en maceta, aunque no tengas jardín.',
    steps: [
      { title: 'Busca el sol', text: 'Los tomates, los calabacines y los chiles necesitan al menos 6 horas de sol. Las lechugas, el perejil y la menta se conforman con semisombra.' },
      { title: 'Macetas bien grandes', text: 'Al menos 20 litros para una tomatera, 10 litros para un calabacín enano, una jardinera para lechugas y rábanos.' },
      { title: 'Un buen sustrato', text: 'Sustrato para huerto mezclado con un poco de compost, y bolas de arcilla expandida en el fondo para el drenaje.' },
      { title: 'Siembra en el momento justo', text: 'Cada ficha del catálogo muestra los meses de siembra y de cosecha. Empieza por los rábanos: listos en un mes.' },
      { title: 'Riega a menudo', text: 'En maceta, la tierra se seca rápido en verano: riega cada 1 o 2 días, por la mañana, al pie de la planta.' },
      { title: 'Sigue tus cosechas', text: 'Activa el cuidado «Cosecha»: un recordatorio solo durante la temporada, y un registro de cada recolección.' },
    ],
  },
  recolter: {
    title: 'Cosechar en el momento justo',
    summary: 'Recoge a menudo para cosechar durante más tiempo.',
    steps: [
      { title: 'Por la mañana', text: 'Las hortalizas y las hierbas están más firmes y aromáticas con el fresco.' },
      { title: 'A menudo', text: 'Recoger con regularidad estimula la producción: los calabacines, las judías verdes y los tomates cherry dan más.' },
      { title: 'Las señales', text: 'Tomate: color uniforme y ligeramente blando al tacto. Calabacín: de 15 a 20 cm. Rábano: la parte de arriba asoma de la tierra.' },
      { title: 'Hierbas aromáticas', text: 'Corta por encima de un par de hojas, nunca más de un tercio de la planta, y despunta las flores de la albahaca.' },
      { title: 'Lleva un registro', text: 'Toca «Cosecha hecha»: el historial guarda la fecha y la hora de cada recolección.' },
    ],
  },
  vacances: {
    title: 'Antes de irte de vacaciones',
    summary: 'Una o dos semanas lejos de tus plantas, sin estrés.',
    steps: [
      { title: 'Riega el día antes', text: 'Un riego completo justo antes de salir, vaciando los platos.' },
      { title: 'Júntalas', text: 'Agrupa las plantas lejos del sol directo: juntas conservan mejor la humedad.' },
      { title: 'Una reserva de agua', text: 'Para una o dos semanas: una mecha de algodón entre una botella de agua y la tierra, o una bandeja con bolas de arcilla húmedas.' },
      { title: 'Déjalas en buenas manos', text: 'Para una ausencia más larga, crea un enlace para tu cuidador de plantas: recibe una lista de tareas día a día, sin necesidad de cuenta.' },
    ],
  },
};

export default guides;
