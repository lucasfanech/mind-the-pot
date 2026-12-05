// Guides en italien (texte de base : src/lib/guides.ts).
import type { GuideText } from '../types.ts';

const guides: Record<string, GuideText> = {
  'verifier-terre': {
    title: 'Capire se la terra è asciutta',
    summary: "Il gesto che evita la maggior parte degli errori di annaffiatura.",
    steps: [
      { title: 'Infila un dito', text: "Affonda l'indice nella terra fino alla seconda falange, cioè 2-3 cm, vicino al bordo del vaso." },
      { title: 'Senti la consistenza', text: "Asciutta e polverosa: è il momento di annaffiare. Fresca o appiccicosa: la pianta ha ancora acqua." },
      { title: 'Soppesa il vaso', text: "Un vaso asciutto è molto più leggero. Sollevalo subito dopo un'annaffiatura per memorizzare la differenza." },
      { title: 'Guarda la pianta', text: 'Foglie molli o terra che si stacca dal vaso: segni di sete. Foglie gialle con la terra umida: troppa acqua.' },
      { title: 'Dillo a Mind the Pot', text: 'Ancora umida? Tocca «Ancora umida»: il ritmo si allunga per la prossima volta, senza sensi di colpa.' },
    ],
  },
  'bien-arroser': {
    title: 'Annaffiare bene',
    summary: 'Meno spesso, ma a fondo: le radici ringraziano.',
    steps: [
      { title: 'Acqua a temperatura ambiente', text: "L'acqua fredda può stressare le radici. Lascia riposare l'annaffiatoio qualche ora: evapora anche parte del cloro." },
      { title: 'Annaffia finché non cola', text: "Versa lentamente su tutta la superficie finché l'acqua non esce dal foro di drenaggio: così tutta la zolla si inumidisce." },
      { title: 'Svuota il sottovaso', text: "Dopo 15 minuti, butta l'acqua rimasta nel sottovaso o nel coprivaso. Le radici a bagno finiscono per marcire." },
      { title: 'Meglio al mattino', text: "La pianta sfrutta l'acqua durante il giorno e le foglie si asciugano prima di sera." },
      { title: 'Adatta alla stagione', text: 'Meno in inverno, più in estate. Con la regolazione stagionale, i promemoria si adeguano da soli.' },
    ],
  },
  'exces-eau': {
    title: "Riconoscere l'eccesso d'acqua",
    summary: 'La prima causa di piante che deperiscono, e come rimediare.',
    steps: [
      { title: 'I segnali', text: 'Foglie gialle nella parte bassa della pianta, steli molli, terra che sa di muffa, moscerini intorno al vaso.' },
      { title: 'Sospendi le annaffiature', text: 'Lascia asciugare la terra in profondità, anche se arriva il promemoria: tocca «Ancora umida» e il ritmo si adatta.' },
      { title: 'Controlla il drenaggio', text: "Il vaso deve avere un foro sul fondo. Un coprivaso senza foro trattiene l'acqua: svuotalo dopo ogni annaffiatura." },
      { title: 'Controlla le radici', text: 'Se la pianta non si riprende, estraila dal vaso. Le radici sane sono sode e chiare; se sono marroni e molli, stanno marcendo.' },
      { title: 'Rinvasa se serve', text: 'Taglia le radici danneggiate con forbici pulite e rinvasa in terriccio fresco e drenante.' },
    ],
  },
  lumiere: {
    title: 'Dove mettere le piante',
    summary: 'Capire le etichette della luce e leggere i segnali della pianta.',
    steps: [
      { title: 'Leggi la scheda luce', text: "Pieno sole: davanti a una finestra esposta a sud. Luce intensa: vicino a una finestra. Indiretta: a 1-2 m. Mezz'ombra: in fondo a una stanza luminosa." },
      { title: 'Osserva la pianta', text: 'Steli che si allungano e foglie pallide: poca luce. Macchie marroni e secche: scottature.' },
      { title: 'Gira il vaso', text: 'Un quarto di giro a ogni promemoria di rotazione: la pianta cresce dritta invece di piegarsi verso la finestra.' },
      { title: "D'inverno, avvicinale", text: 'La luce cala: avvicina le piante alle finestre e spolvera le foglie perché ne catturino di più.' },
    ],
  },
  brumiser: {
    title: 'Umidità e nebulizzazione',
    summary: "Per le piante tropicali quando il riscaldamento secca l'aria.",
    steps: [
      { title: 'Chi ne ha bisogno', text: "Calathea, felci, alocasia e piante tropicali amano l'aria umida; succulente e cactus no." },
      { title: 'Al mattino', text: 'Nebulizza le foglie al mattino con acqua a temperatura ambiente, così si asciugano durante il giorno.' },
      { title: 'Raggruppale', text: 'Più piante vicine creano un piccolo microclima umido, più efficace della nebulizzazione.' },
      { title: "Il sottovaso con l'argilla", text: "Appoggia il vaso su palline d'argilla espansa immerse in un fondo d'acqua, senza che il vaso tocchi l'acqua." },
    ],
  },
  engrais: {
    title: 'Concimare',
    summary: 'Quando, quanto e quale scegliere.',
    steps: [
      { title: 'In primavera e in estate', text: "È la stagione di crescita. D'inverno la maggior parte delle piante riposa: Mind the Pot mette in pausa il concime." },
      { title: 'Su terra umida', text: "Mescola il concime all'acqua di annaffiatura: su terra asciutta può bruciare le radici." },
      { title: 'Mezza dose nel dubbio', text: "Meglio un po' meno che troppo. Un eccesso lascia croste bianche sulla terra." },
      { title: 'Il concime giusto', text: 'Concime per «piante verdi» per il fogliame, per «piante da fiore» o «pomodori» per fiori e ortaggi.' },
    ],
  },
  tailler: {
    title: 'Potare e cimare',
    summary: 'Una pianta più folta e più sana.',
    steps: [
      { title: 'Attrezzi puliti', text: 'Forbici o cesoie ben affilate, pulite con alcol: un taglio netto cicatrizza meglio.' },
      { title: 'Togli le parti rovinate', text: 'Foglie gialle, secche o macchiate: tagliale alla base del loro stelo.' },
      { title: 'Cima per infoltire', text: 'Taglia la punta di uno stelo appena sopra una foglia: da lì ripartiranno due nuovi germogli.' },
      { title: 'Senza esagerare', text: 'Non togliere mai più di un terzo del fogliame in una volta.' },
      { title: 'Tieni i pezzi', text: 'Uno stelo con due o tre foglie può diventare una nuova pianta: vedi la guida «Fare una talea».' },
    ],
  },
  rempoter: {
    title: 'Rinvasare senza stress',
    summary: 'Il momento giusto, il vaso giusto, i gesti giusti.',
    steps: [
      { title: 'Il momento giusto', text: "In primavera, quando le radici escono dal foro del vaso o l'acqua attraversa la zolla senza inumidirla." },
      { title: 'Un vaso appena più grande', text: '2-3 cm in più di diametro, forato sul fondo. Un vaso troppo grande trattiene troppa acqua.' },
      { title: 'Estrai la pianta', text: 'Annaffia il giorno prima, poi capovolgi il vaso tenendo la base degli steli. Districa delicatamente le radici che girano in tondo.' },
      { title: 'Sistemala', text: 'Uno strato di terriccio sul fondo, la pianta allo stesso livello di prima, poi riempi i lati premendo leggermente.' },
      { title: 'Annaffia e lascia riposare', text: 'Annaffia abbondantemente e tienila al riparo dal sole diretto per qualche giorno. Niente concime per un mese.' },
    ],
  },
  bouturer: {
    title: 'Fare una talea',
    summary: 'Moltiplicare le piante gratis, e regalarle.',
    steps: [
      { title: 'Scegli uno stelo sano', text: 'Uno stelo di 10-15 cm con almeno un nodo, il piccolo rigonfiamento da cui nascono foglie e radici.' },
      { title: 'Taglia sotto un nodo', text: 'Taglia con un colpo netto 1 cm sotto il nodo e togli le foglie in basso.' },
      { title: "In acqua o in terra", text: "Pothos, filodendro e tradescantia radicano in un bicchiere d'acqua; una talea di succulenta asciuga per due giorni, poi si appoggia su terriccio asciutto." },
      { title: 'Luce delicata', text: "Metti la talea vicino a una finestra, senza sole diretto. Cambia l'acqua ogni settimana." },
      { title: 'Nel vaso', text: 'Quando le radici sono lunghe 3-5 cm, piantala in un vasetto e tieni la terra leggermente umida per qualche settimana.' },
    ],
  },
  'potager-balcon': {
    title: 'Creare un orto sul balcone',
    summary: 'Pomodori, insalate ed erbe aromatiche in vaso, anche senza giardino.',
    steps: [
      { title: 'Trova il sole', text: "Pomodori, zucchine e peperoncini vogliono almeno 6 ore di sole. Insalate, prezzemolo e menta si accontentano della mezz'ombra." },
      { title: 'Vasi abbastanza grandi', text: 'Almeno 20 litri per un pomodoro, 10 litri per una zucchina nana, una fioriera per insalate e ravanelli.' },
      { title: 'Un buon terriccio', text: "Terriccio per orto mescolato a un po' di compost, con argilla espansa sul fondo per il drenaggio." },
      { title: 'Semina al momento giusto', text: 'Ogni scheda del catalogo mostra i mesi di semina e di raccolta. Inizia dai ravanelli: pronti in un mese.' },
      { title: 'Annaffia spesso', text: "In vaso la terra si asciuga in fretta d'estate: annaffia ogni 1-2 giorni, al mattino, alla base della pianta." },
      { title: 'Segui i raccolti', text: 'Attiva la cura «Raccolto»: un promemoria solo durante la stagione, e una traccia di ogni raccolta.' },
    ],
  },
  recolter: {
    title: 'Raccogliere al momento giusto',
    summary: 'Raccogli spesso per raccogliere più a lungo.',
    steps: [
      { title: 'Al mattino', text: 'Ortaggi ed erbe sono più sodi e profumati con il fresco.' },
      { title: 'Spesso', text: 'Raccogliere regolarmente stimola la produzione: zucchine, fagiolini e pomodorini ne danno di più.' },
      { title: 'I segnali giusti', text: 'Pomodoro: colore uniforme e leggermente morbido. Zucchina: 15-20 cm. Ravanello: la parte alta spunta dalla terra.' },
      { title: 'Erbe aromatiche', text: 'Taglia sopra una coppia di foglie, mai più di un terzo della pianta, e cima i fiori del basilico.' },
      { title: 'Tieni traccia', text: "Tocca «Raccolto fatto»: lo storico conserva la data e l'ora di ogni raccolta." },
    ],
  },
  vacances: {
    title: 'Prima di partire per le vacanze',
    summary: 'Una o due settimane lontano dalle tue piante, senza stress.',
    steps: [
      { title: 'Annaffia il giorno prima', text: 'Una bella annaffiatura appena prima di partire, svuotando i sottovasi.' },
      { title: 'Riuniscile', text: "Raggruppa le piante lontano dal sole diretto: insieme conservano meglio l'umidità." },
      { title: "Una riserva d'acqua", text: "Per una o due settimane: uno stoppino di cotone tra una bottiglia d'acqua e la terra, o un sottovaso con argilla espansa umida." },
      { title: 'Affidale a qualcuno', text: "Per un'assenza più lunga, crea un link Plant Sitter: chi bada alle tue piante riceve una checklist giorno per giorno, senza account." },
    ],
  },
};

export default guides;
