// Guides en allemand (texte de base : src/lib/guides.ts).
import type { GuideText } from '../types.ts';

const guides: Record<string, GuideText> = {
  'verifier-terre': {
    title: 'Ist die Erde trocken?',
    summary: 'Der Handgriff, der die meisten Gießfehler verhindert.',
    steps: [
      { title: 'Finger hineinstecken', text: 'Steck den Zeigefinger bis zum zweiten Fingerglied in die Erde, also 2 bis 3 cm tief, nahe am Topfrand.' },
      { title: 'Erde fühlen', text: 'Trocken und krümelig: Zeit zum Gießen. Kühl oder klebrig: Die Pflanze hat noch Wasser.' },
      { title: 'Topf anheben', text: 'Ein trockener Topf ist deutlich leichter. Heb ihn direkt nach dem Gießen an, um dir den Unterschied zu merken.' },
      { title: 'Pflanze ansehen', text: 'Schlaffe Blätter oder Erde, die sich vom Topf löst: Zeichen von Durst. Gelbe Blätter auf feuchter Erde: zu viel Wasser.' },
      { title: 'Sag es Mind the Pot', text: 'Noch feucht? Tippe auf „Noch feucht“: Der Rhythmus wird beim nächsten Mal länger, ganz ohne schlechtes Gewissen.' },
    ],
  },
  'bien-arroser': {
    title: 'Richtig gießen',
    summary: 'Seltener, aber gründlich: Das lieben die Wurzeln.',
    steps: [
      { title: 'Zimmerwarmes Wasser', text: 'Kaltes Wasser kann die Wurzeln schocken. Lass die Gießkanne ein paar Stunden stehen: So verfliegt auch ein Teil des Chlors.' },
      { title: 'Gießen, bis es abläuft', text: 'Gieß langsam über die ganze Oberfläche, bis Wasser aus dem Abzugsloch kommt: So wird der ganze Wurzelballen feucht.' },
      { title: 'Untersetzer leeren', text: 'Gieß nach 15 Minuten das Wasser im Untersetzer oder Übertopf weg. Wurzeln, die im Wasser stehen, faulen mit der Zeit.' },
      { title: 'Am besten morgens', text: 'Die Pflanze nutzt das Wasser tagsüber, und die Blätter trocknen vor der Nacht.' },
      { title: 'An die Jahreszeit anpassen', text: 'Weniger im Winter, mehr im Sommer. Mit der saisonalen Anpassung ziehen die Erinnerungen von selbst mit.' },
    ],
  },
  'exces-eau': {
    title: 'Zu viel Wasser erkennen',
    summary: 'Der häufigste Grund, warum Pflanzen eingehen, und wie du sie rettest.',
    steps: [
      { title: 'Die Anzeichen', text: 'Gelbe Blätter unten an der Pflanze, weiche Stängel, muffig riechende Erde, kleine Fliegen rund um den Topf.' },
      { title: 'Gießpause einlegen', text: 'Lass die Erde tief durchtrocknen, auch wenn die Erinnerung kommt: Tippe auf „Noch feucht“, und der Rhythmus passt sich an.' },
      { title: 'Abfluss prüfen', text: 'Der Topf braucht ein Loch im Boden. Ein Übertopf ohne Loch hält das Wasser: Leere ihn nach jedem Gießen.' },
      { title: 'Wurzeln prüfen', text: 'Erholt sich die Pflanze nicht, nimm sie aus dem Topf. Gesunde Wurzeln sind fest und hell; braune, weiche Wurzeln faulen.' },
      { title: 'Bei Bedarf umtopfen', text: 'Schneide beschädigte Wurzeln mit einer sauberen Schere ab und topfe die Pflanze in frische, durchlässige Erde um.' },
    ],
  },
  lumiere: {
    title: 'Der richtige Standort',
    summary: 'Lichtangaben verstehen und die Signale der Pflanze deuten.',
    steps: [
      { title: 'Lichtangabe lesen', text: 'Volle Sonne: direkt am Südfenster. Helles Licht: nah am Fenster. Indirekt: 1 bis 2 m entfernt. Halbschatten: hinten in einem hellen Raum.' },
      { title: 'Pflanze beobachten', text: 'Lange, dünne Triebe und blasse Blätter: zu wenig Licht. Braune, trockene Flecken: Sonnenbrand.' },
      { title: 'Topf drehen', text: 'Bei jeder Erinnerung zum Drehen eine Vierteldrehung: So wächst die Pflanze gerade, statt sich zum Fenster zu neigen.' },
      { title: 'Im Winter näher ans Licht', text: 'Das Licht nimmt ab: Rück die Pflanzen näher ans Fenster und entstaube die Blätter, damit sie mehr Licht aufnehmen.' },
    ],
  },
  brumiser: {
    title: 'Luftfeuchtigkeit und Besprühen',
    summary: 'Für tropische Pflanzen, wenn die Heizung die Luft austrocknet.',
    steps: [
      { title: 'Wer es braucht', text: 'Calathea, Farne, Alocasia und andere tropische Pflanzen lieben feuchte Luft; Sukkulenten und Kakteen nicht.' },
      { title: 'Morgens', text: 'Besprühe die Blätter morgens mit zimmerwarmem Wasser, damit sie im Laufe des Tages trocknen.' },
      { title: 'Stell sie zusammen', text: 'Mehrere Pflanzen nebeneinander schaffen ein kleines, feuchtes Mikroklima, wirksamer als Besprühen.' },
      { title: 'Die Blähton-Schale', text: 'Stell den Topf auf Blähton in einer Schale mit etwas Wasser, ohne dass der Topf das Wasser berührt.' },
    ],
  },
  engrais: {
    title: 'Richtig düngen',
    summary: 'Wann, wie viel und welcher Dünger.',
    steps: [
      { title: 'Im Frühling und Sommer', text: 'Das ist die Wachstumszeit. Im Winter ruhen die meisten Pflanzen: Mind the Pot pausiert dann den Dünger.' },
      { title: 'Auf feuchte Erde', text: 'Misch den Dünger ins Gießwasser: Auf trockener Erde kann er die Wurzeln verbrennen.' },
      { title: 'Im Zweifel halbe Dosis', text: 'Lieber etwas weniger als zu viel. Zu viel Dünger hinterlässt weiße Krusten auf der Erde.' },
      { title: 'Der richtige Dünger', text: 'Grünpflanzendünger für Blattpflanzen, Blühpflanzen- oder Tomatendünger für Blüten und Gemüse.' },
    ],
  },
  tailler: {
    title: 'Schneiden und Entspitzen',
    summary: 'Für eine buschigere, gesündere Pflanze.',
    steps: [
      { title: 'Sauberes Werkzeug', text: 'Eine scharfe Schere oder Gartenschere, mit Alkohol gereinigt: Ein glatter Schnitt heilt besser.' },
      { title: 'Beschädigtes entfernen', text: 'Gelbe, trockene oder fleckige Blätter: Schneide sie am Ansatz ihres Stiels ab.' },
      { title: 'Entspitzen für mehr Fülle', text: 'Schneide die Spitze eines Triebs knapp über einem Blatt ab: Dort treiben zwei neue Triebe aus.' },
      { title: 'Nicht übertreiben', text: 'Entferne nie mehr als ein Drittel der Blätter auf einmal.' },
      { title: 'Reste aufheben', text: 'Ein Trieb mit zwei oder drei Blättern kann eine neue Pflanze werden: siehe Anleitung „Stecklinge ziehen“.' },
    ],
  },
  rempoter: {
    title: 'Stressfrei umtopfen',
    summary: 'Der richtige Zeitpunkt, der richtige Topf, die richtigen Handgriffe.',
    steps: [
      { title: 'Der richtige Zeitpunkt', text: 'Im Frühling, wenn Wurzeln aus dem Abzugsloch wachsen oder das Wasser durch den Ballen läuft, ohne ihn zu befeuchten.' },
      { title: 'Nur etwas größer', text: '2 bis 3 cm mehr Durchmesser, mit Loch im Boden. Ein zu großer Topf hält zu viel Wasser.' },
      { title: 'Pflanze austopfen', text: 'Gieß am Vortag, dreh dann den Topf um und halte die Pflanze unten an den Stängeln. Lockere im Kreis wachsende Wurzeln vorsichtig.' },
      { title: 'Einsetzen', text: 'Gib eine Schicht Erde auf den Boden, setz die Pflanze so tief wie vorher ein, füll die Seiten auf und drück sie leicht an.' },
      { title: 'Gießen und ruhen lassen', text: 'Gieß kräftig und stell die Pflanze ein paar Tage vor direkter Sonne geschützt. Einen Monat lang nicht düngen.' },
    ],
  },
  bouturer: {
    title: 'Stecklinge ziehen',
    summary: 'Pflanzen kostenlos vermehren und verschenken.',
    steps: [
      { title: 'Gesunden Trieb wählen', text: 'Ein 10 bis 15 cm langer Trieb mit mindestens einem Knoten, der kleinen Verdickung, aus der Blätter und Wurzeln wachsen.' },
      { title: 'Unter einem Knoten schneiden', text: 'Schneide sauber 1 cm unter dem Knoten und entferne die unteren Blätter.' },
      { title: 'In Wasser oder Erde', text: 'Efeutute, Philodendron und Tradescantia bewurzeln sich in einem Glas Wasser; ein Sukkulenten-Steckling trocknet zwei Tage und kommt dann auf trockene Erde.' },
      { title: 'Sanftes Licht', text: 'Stell den Steckling nah ans Fenster, ohne direkte Sonne. Wechsle das Wasser jede Woche.' },
      { title: 'Eintopfen', text: 'Sind die Wurzeln 3 bis 5 cm lang, setz ihn in einen kleinen Topf und halte die Erde ein paar Wochen leicht feucht.' },
    ],
  },
  'potager-balcon': {
    title: 'Gemüse auf dem Balkon',
    summary: 'Tomaten, Salat und Kräuter im Topf, auch ohne Garten.',
    steps: [
      { title: 'Sonne finden', text: 'Tomaten, Zucchini und Chilis brauchen mindestens 6 Stunden Sonne. Salat, Petersilie und Minze kommen mit Halbschatten aus.' },
      { title: 'Große Töpfe', text: 'Mindestens 20 Liter für eine Tomate, 10 Liter für eine Zwergzucchini, ein Balkonkasten für Salat und Radieschen.' },
      { title: 'Gute Erde', text: 'Gemüseerde mit etwas Kompost, dazu Blähton am Boden für den Wasserabfluss.' },
      { title: 'Zur richtigen Zeit säen', text: 'Jeder Katalogeintrag zeigt die Monate für Aussaat und Ernte. Fang mit Radieschen an: In einem Monat sind sie reif.' },
      { title: 'Oft gießen', text: 'Im Topf trocknet die Erde im Sommer schnell aus: Gieß alle 1 bis 2 Tage, morgens, direkt an den Fuß der Pflanze.' },
      { title: 'Ernten festhalten', text: 'Aktiviere die Pflege „Ernte“: eine Erinnerung nur während der Saison und ein Eintrag für jede Ernte.' },
    ],
  },
  recolter: {
    title: 'Zur richtigen Zeit ernten',
    summary: 'Oft pflücken, um länger zu ernten.',
    steps: [
      { title: 'Morgens', text: 'In der Morgenkühle sind Gemüse und Kräuter fester und aromatischer.' },
      { title: 'Oft', text: 'Regelmäßiges Pflücken regt die Pflanze an: Zucchini, Bohnen und Kirschtomaten tragen dann mehr.' },
      { title: 'Die richtigen Zeichen', text: 'Tomate: gleichmäßige Farbe, leicht nachgiebig. Zucchini: 15 bis 20 cm. Radieschen: Die Knolle schaut aus der Erde.' },
      { title: 'Kräuter', text: 'Schneide über einem Blattpaar, nie mehr als ein Drittel der Pflanze, und knipse beim Basilikum die Blüten ab.' },
      { title: 'Festhalten', text: 'Tippe auf „Geerntet“: Der Verlauf speichert Datum und Uhrzeit jeder Ernte.' },
    ],
  },
  vacances: {
    title: 'Vor dem Urlaub',
    summary: 'Ein, zwei Wochen weg von deinen Pflanzen, ganz entspannt.',
    steps: [
      { title: 'Am Vortag gießen', text: 'Gieß kurz vor der Abreise noch einmal gründlich und leere die Untersetzer.' },
      { title: 'Zusammenstellen', text: 'Stell die Pflanzen zusammen, fern von direkter Sonne: Gemeinsam halten sie die Feuchtigkeit besser.' },
      { title: 'Ein Wasservorrat', text: 'Für ein bis zwei Wochen: ein Baumwolldocht zwischen einer Wasserflasche und der Erde oder eine Schale mit feuchtem Blähton.' },
      { title: 'In gute Hände geben', text: 'Bist du länger weg, erstelle einen Pflanzensitter-Link: Dein Pflanzensitter bekommt eine Checkliste für jeden Tag, ganz ohne Konto.' },
    ],
  },
};

export default guides;
