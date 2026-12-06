// Fiches du catalogue en allemand (texte de base : src/lib/species.ts).
import type { SpeciesText } from '../types.ts';

const species: Record<string, SpeciesText> = {
  // ---------- Intérieur ----------
  monstera: {
    name: 'Monstera Deliciosa',
    water: 'Wenn die obersten 3 cm Erde trocken sind.',
    tip: 'Ein Kokosstab hilft ihr, große, geschlitzte Blätter zu bilden.',
    tags: ['Helles Licht'],
    sitterNote: '1 Glas Wasser, wenn die Erde trocken ist',
  },
  'ficus-lyrata': {
    name: 'Geigenfeige',
    water: 'Wenn die obere Hälfte des Topfs trocken ist.',
    tip: 'Sie hasst Umzüge: Gib ihr einen hellen Platz und lass sie dort stehen.',
    tags: ['Empfindlich'],
    sitterNote: 'Nicht umstellen · 1 Glas Wasser, wenn die Erde trocken ist',
  },
  'ficus-elastica': {
    name: 'Gummibaum',
    water: 'Wenn die obersten 3 cm trocken sind.',
    tip: 'Wisch seine großen Blätter mit einem feuchten Tuch ab: So nehmen sie mehr Licht auf.',
  },
  calathea: {
    name: 'Calathea Orbifolia',
    water: 'Erde leicht feucht, nie durchnässt.',
    tip: 'Gefiltertes Wasser oder Regenwasser: Kalk färbt die Blattspitzen braun.',
    tags: ['Gefiltertes Wasser', 'Tierfreundlich'],
    sitterNote: 'Blätter besprühen · gefiltertes Wasser',
  },
  maranta: {
    name: 'Maranta',
    water: 'Erde stets leicht feucht halten.',
    tip: 'Abends falten sich ihre Blätter zusammen: ganz normal, man nennt sie auch Gebetspflanze.',
  },
  pothos: {
    name: 'Efeutute',
    water: 'Wenn die Erde bis zur Topfmitte trocken ist.',
    tip: 'Schlaffe Blätter zeigen Durst; nach dem Gießen erholt sie sich schnell.',
    sitterNote: 'Gießen, wenn die Blätter schlaff werden',
  },
  philodendron: {
    name: 'Philodendron',
    water: 'Wenn die obersten 3 cm trocken sind.',
    tip: 'Kneif zu lange Triebe ab, dann wird er buschiger.',
  },
  pilea: {
    name: 'Pilea Peperomioides',
    water: 'Wenn die Erde 2 bis 3 cm tief trocken ist.',
    tip: 'Dreh sie jede Woche: Sie neigt sich schnell zum Fenster. Ableger lassen sich leicht eintopfen.',
    sitterNote: 'Ein halbes Glas, wenn die Erde trocken ist',
  },
  peperomia: {
    name: 'Peperomia',
    water: 'Wenn die Erde fast trocken ist.',
    tip: 'Ihre fleischigen Blätter speichern Wasser: lieber vergessen als ertränken.',
  },
  zamioculcas: {
    name: 'Zamioculcas',
    water: 'Nur wenn die Erde komplett trocken ist.',
    tip: 'Ihre Rhizome speichern Wasser: Zu viel Gießen ist ihr einziger echter Feind.',
    tags: ['Halbschatten'],
    sitterNote: 'Kein Wasser, außer bei sehr trockener Erde',
  },
  sansevieria: {
    name: 'Bogenhanf',
    water: 'Wenn die Erde bis unten trocken ist, im Winter noch seltener.',
    tip: 'Er verträgt Schatten und Vergesslichkeit, aber keine nassen Füße.',
    tags: ['Halbschatten'],
    sitterNote: 'Während meiner Abwesenheit nicht gießen',
  },
  strelitzia: {
    name: 'Paradiesvogelblume',
    water: 'Wenn die obersten 5 cm trocken sind.',
    tip: 'Je mehr Licht sie bekommt, desto mehr wächst sie; eingerissene Blätter sind normal.',
    tags: ['Helles Licht'],
  },
  orchidee: {
    name: 'Phalaenopsis-Orchidee',
    water: 'Topf 10 Min. in Wasser tauchen, wenn die Wurzeln grau werden.',
    tip: 'Schneide den Stiel nach der Blüte über dem 2. Knoten ab, dann blüht sie erneut.',
    tags: ['Empfindlich'],
    sitterNote: 'Topf 10 Min. in Wasser tauchen, wenn die Wurzeln grau sind',
  },
  'fougere-boston': {
    name: 'Schwertfarn',
    water: 'Erde immer feucht, nie trocken.',
    tip: 'Ein helles Badezimmer ist ideal für ihn.',
    tags: ['Halbschatten'],
  },
  asplenium: {
    name: 'Nestfarn',
    water: 'Erde leicht feucht; um die Mitte herum gießen, nicht hinein.',
    tip: 'Gieß kein Wasser in die Mitte der Rosette: Sie würde faulen.',
  },
  alocasia: {
    name: 'Alocasia',
    water: 'Wenn die obersten 2 cm trocken sind.',
    tip: 'Im Winter kann sie ihre Blätter verlieren und im Frühling neu austreiben: Geduld.',
    tags: ['Empfindlich'],
  },
  spathiphyllum: {
    name: 'Einblatt',
    water: 'Wenn die Oberfläche trocken ist.',
    tip: 'Bei Durst lässt es die Blätter hängen und richtet sich wenige Stunden nach dem Gießen wieder auf.',
  },
  chlorophytum: {
    name: 'Grünlilie',
    water: 'Wenn die obersten 2 cm trocken sind.',
    tip: 'Ihre hängenden Kindel bewurzeln sich in einem Glas Wasser: perfekt zum Verschenken.',
  },
  dracaena: {
    name: 'Drachenbaum',
    water: 'Wenn der Topf zur Hälfte trocken ist.',
    tip: 'Braune Spitzen kommen oft vom Chlor: Lass das Wasser über Nacht stehen.',
  },
  areca: {
    name: 'Goldfruchtpalme',
    water: 'Erde im Frühling und Sommer leicht feucht halten.',
    tip: 'Schneide trockene Wedel unten ab; besprüh sie, wenn die Heizung die Luft austrocknet.',
  },
  kentia: {
    name: 'Kentiapalme',
    water: 'Wenn die obersten 3 cm trocken sind.',
    tip: 'Eine elegante Palme, die auch dunklere Räume verträgt.',
  },
  hoya: {
    name: 'Hoya',
    water: 'Wenn die Erde komplett trocken ist.',
    tip: 'Schneide verblühte Stiele nicht ab: Die Blüten kommen an derselben Stelle wieder.',
  },
  anthurium: {
    name: 'Anthurie',
    water: 'Wenn die obersten 2 cm trocken sind.',
    tip: 'Dünger für Blühpflanzen verlängert ihre Blüte.',
  },
  begonia: {
    name: 'Forellenbegonie',
    water: 'Wenn die Oberfläche trocken ist, ohne die Blätter zu benetzen.',
    tip: 'Besprüh ihre Blätter nicht: Eine Schale mit feuchten Blähtonkugeln reicht.',
  },
  fittonia: {
    name: 'Fittonia',
    water: 'Erde stets leicht feucht halten.',
    tip: 'Bei Durst sackt sie zusammen und richtet sich in einer Stunde wieder auf: ein echter Durstanzeiger.',
  },
  tradescantia: {
    name: 'Tradeskantie',
    water: 'Wenn die obersten 2 cm trocken sind.',
    tip: 'Ihre Stecklinge bewurzeln sich in wenigen Tagen im Wasser; Entspitzen macht sie buschiger.',
  },
  lierre: {
    name: 'Efeu',
    water: 'Wenn die Oberfläche trocken ist.',
    tip: 'Er mag es kühl: Meide die Fensterbank über der Heizung.',
  },
  schefflera: {
    name: 'Schefflera',
    water: 'Wenn die obersten 3 cm trocken sind.',
    tip: 'Kapp die Spitze, damit sie sich verzweigt, statt nur einen Stamm zu bilden.',
  },
  yucca: {
    name: 'Yucca',
    water: 'Wenn zwei Drittel der Erde trocken sind.',
    tip: 'Sie liebt direkte Sonne und darf den Sommer draußen verbringen.',
  },

  // ---------- Succulentes ----------
  aloe: {
    name: 'Aloe Vera',
    water: 'Wenn die Erde komplett trocken ist.',
    tip: 'Ein Terrakottatopf und durchlässiges Substrat beugen Fäulnis vor.',
    tags: ['Helles Licht'],
  },
  cactus: {
    name: 'Kaktus',
    water: 'Im Sommer alle 2 bis 3 Wochen, im Winter fast gar nicht.',
    tip: 'Ein kühler, trockener Winter fördert die Blüte im Frühling.',
    tags: ['Helles Licht'],
  },
  crassula: {
    name: 'Geldbaum',
    water: 'Wenn die Erde bis unten trocken ist.',
    tip: 'Schrumpelige Blätter zeigen Durst; weiche, glasige zu viel Wasser.',
  },
  echeveria: {
    name: 'Echeveria',
    water: 'Wenn die Erde komplett trocken ist, ohne die Rosette zu benetzen.',
    tip: 'Wird sie lang und blass, fehlt ihr Licht.',
  },
  haworthia: {
    name: 'Haworthia',
    water: 'Wenn die Erde trocken ist.',
    tip: 'Eine kleine Sukkulente, die mit einem Fenster ohne direkte Sonne zufrieden ist.',
  },
  senecio: {
    name: 'Erbsenpflanze',
    water: 'Wenn die Perlen schrumpelig werden.',
    tip: 'Gieß über den Untersetzer, damit die Triebe am Topfrand nicht faulen.',
  },

  // ---------- Balcon ----------
  olivier: {
    name: 'Olivenbaum im Topf',
    water: 'Wenn die Erde 5 cm tief trocken ist, im Sommer öfter.',
    tip: 'Schütz im Topf seine Wurzeln mit Vlies vor Frost, oder hol ihn bei strengem Winter rein.',
  },
  citronnier: {
    name: 'Zitronenbaum',
    water: 'Sobald die Oberfläche trocken ist, mit kalkarmem Wasser.',
    tip: 'Im Sommer draußen, im Winter in einem kühlen, hellen Raum.',
  },
  lavande: {
    name: 'Lavendel',
    water: 'Wenn die Erde trocken ist, im Winter sehr wenig.',
    tip: 'Schneide ihn nach der Blüte zurück, aber nicht ins alte Holz.',
  },
  geranium: {
    name: 'Geranie',
    water: 'Wenn die Erde oben trocken ist.',
    tip: 'Zupf Verblühtes ab, dann blüht sie den ganzen Sommer.',
  },

  // ---------- Aromatiques ----------
  basilic: {
    name: 'Basilikum',
    water: 'Erde immer feucht; morgens an der Wurzel gießen.',
    tip: 'Knips die Blüten gleich ab: So bleiben die Blätter zart und aromatisch.',
    tags: ['Helles Licht'],
  },
  persil: {
    name: 'Petersilie',
    water: 'Erde feucht, aber nicht zu nass.',
    tip: 'Schneide die äußeren Stiele unten ab: Das Herz wächst weiter.',
  },
  ciboulette: {
    name: 'Schnittlauch',
    water: 'Sobald die Oberfläche abtrocknet.',
    tip: 'Schneide ihn 3 cm über der Erde ab: Er treibt mehrmals pro Saison neu aus.',
  },
  menthe: {
    name: 'Minze',
    water: 'Erde immer feucht halten.',
    tip: 'Pflanz sie allein in einen Topf: Sie überwuchert schnell ihre Nachbarn.',
  },
  thym: {
    name: 'Thymian',
    water: 'Wenn die Erde gut abgetrocknet ist.',
    tip: 'Magere, durchlässige Erde verstärkt sein Aroma. Kann das ganze Jahr geerntet werden.',
  },
  romarin: {
    name: 'Rosmarin',
    water: 'Wenn die Erde gut abgetrocknet ist.',
    tip: 'Ernte die jungen Triebe: So verzweigt er sich und bleibt kompakt.',
  },
  coriandre: {
    name: 'Koriander',
    water: 'Erde feucht, aber nicht zu nass.',
    tip: 'Bei Hitze schießt er schnell in Blüte: Säe alle 3 Wochen etwas nach.',
  },

  // ---------- Potager ----------
  tomate: {
    name: 'Tomate',
    water: 'Regelmäßig an der Wurzel gießen, ohne das Laub zu benetzen.',
    tip: 'Entferne jede Woche die Geiztriebe, die in den Blattachseln wachsen.',
  },
  'tomate-cerise': {
    name: 'Kirschtomate',
    water: 'An der Wurzel, im Sommer im Topf alle 1 bis 2 Tage.',
    tip: 'Die einfachste im Topf auf dem sonnigen Balkon; gib ihr gleich beim Pflanzen einen Stab.',
  },
  fraisier: {
    name: 'Erdbeere',
    water: 'Erde feucht; morgens an der Wurzel gießen.',
    tip: "Schneide die Ausläufer ab, dann gibt's mehr Erdbeeren, oder zieh daraus neue Pflanzen.",
  },
  laitue: {
    name: 'Salat',
    water: 'Erde immer feucht, besonders bei Hitze.',
    tip: 'Ernte Blatt für Blatt von außen: Der Salat wächst weiter.',
  },
  radis: {
    name: 'Radieschen',
    water: 'Regelmäßig: Bei Wassermangel werden sie scharf und hohl.',
    tip: 'Erntereif in 3 bis 4 Wochen: Säe alle 15 Tage eine Reihe.',
  },
  courgette: {
    name: 'Zucchini',
    water: 'Großzügig an der Wurzel gießen, ohne die Blätter zu benetzen.',
    tip: 'Ernte sie jung (15 bis 20 cm): Dann trägt die Pflanze mehr.',
  },
  piment: {
    name: 'Chili',
    water: 'Wenn die Oberfläche trocken ist; lieber etwas zu trocken als zu nass.',
    tip: 'Im Topf kann er drinnen überwintern und mehrere Jahre tragen.',
  },
  haricot: {
    name: 'Grüne Bohne',
    water: 'Ab der Blüte regelmäßig.',
    tip: 'Ernte alle 2 bis 3 Tage, bevor die Kerne dick werden.',
  },
  concombre: {
    name: 'Gurke',
    water: 'Oft und an der Wurzel, mit zimmerwarmem Wasser.',
    tip: 'Lass sie an einem Rankgitter klettern: Die Früchte bleiben sauber und gerade.',
  },
};

export default species;
