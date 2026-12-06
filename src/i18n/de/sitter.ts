import type { Dict } from '../fr/index.ts';

export default {
  title: 'Pflanzensitter-Modus',
  backToSettings: 'Zurück zu den Optionen',
  ownerSide: 'Für dich',
  intro: 'Teile eine klare Checkliste, ohne dass jemand ein Konto anlegen muss.',
  nameLabel: 'Dein Vorname (für den Pflanzensitter sichtbar)',
  namePlaceholder: 'z. B. Lena',
  start: 'Abreise',
  duration: 'Dauer',
  pinLabel: 'Zugangs-PIN',
  copyLink: 'Link kopieren',
  share: 'Teilen',
  newPin: 'Neuer Code',
  howItWorks:
    'Dein Pflanzensitter öffnet den Link in Mind the Pot (kostenlos), gibt den Code ein und hakt nach und nach ab. Schick den Code auf einem anderen Weg als den Link.',
  previewTitle: 'Vorschau für den Pflanzensitter',
  noPlants: 'Füg Pflanzen hinzu, um die Checkliste vorzubereiten.',
  /** „Bei mir“, wie „Chez moi“. */
  ownerFallback: 'mir',
  copied: (pin: string) => `Link kopiert · schick den Code ${pin} separat`,
  shareMessage: (range: string, link: string) =>
    `Danke, dass du dich um meine Pflanzen kümmerst (${range}) 🌿\nÖffne diesen Link mit der App Mind the Pot (kostenlos, ohne Konto):\n${link}\n\nDen PIN schicke ich dir separat.`,

  noAccount: 'Ohne Konto',
  dayTitle: (owner: string, day: number) => `Bei ${owner} · Tag ${day}`,
  dayTitleYours: (day: number) => `Bei dir · Tag ${day}`,
  dayChip: (day: number, date: string) => `T${day} · ${date}`,
  unavailableTitle: 'Link nicht verfügbar',
  unavailableBody: 'Dieser Link ist abgelaufen oder unvollständig. Bitte um einen neuen Link.',
  sitterTitle: 'Pflanzenbetreuung',
  lockHeader: (owner: string, range: string) => `Bei ${owner} · ${range}`,
  enterPin: 'Gib den separat erhaltenen PIN ein, um die Checkliste zu öffnen. Kein Konto nötig.',
  pinInputLabel: 'PIN-Code',
  wrongPin: 'Falscher PIN. Schau noch mal in die Nachricht.',
  openChecklist: 'Checkliste öffnen',
  doubtTip: 'Im Zweifel die Erde anfassen: Klebt sie noch an den Fingern, warte noch.',

  nothingThatDay: 'An diesem Tag gibt es nichts zu tun. Genieß es!',
  doneAt: (time: string) => `Erledigt um ${time}`,
  /** Nomen bleiben großgeschrieben. */
  careList: (labels: string[]) => labels.join(', '),

  checkSoilInstruction: 'Erde prüfen, gießen, wenn sie trocken ist',
} satisfies Dict['sitter'];
