import type { Dict } from '../fr/index.ts';

export default {
  title: 'Modalità plant sitter',
  backToSettings: 'Torna alle opzioni',
  ownerSide: 'Per te',
  intro: 'Condividi una checklist chiara senza costringere nessuno a creare un account.',
  nameLabel: 'Il tuo nome (visibile al plant sitter)',
  namePlaceholder: 'Es. Giulia',
  start: 'Partenza',
  duration: 'Durata',
  pinLabel: 'PIN di accesso',
  copyLink: 'Copia link',
  share: 'Condividi',
  newPin: 'Nuovo codice',
  howItWorks:
    'Chi bada alle tue piante apre il link con Mind the Pot (gratuita), inserisce il codice e spunta man mano. Invia il codice su un canale diverso dal link.',
  previewTitle: 'Anteprima per il plant sitter',
  noPlants: 'Aggiungi delle piante per preparare la checklist.',
  /** «Da un amico»: «me» non funziona in `dayTitle`. */
  ownerFallback: 'un amico',
  copied: (pin: string) => `Link copiato · invia il codice ${pin} a parte`,
  shareMessage: (range: string, link: string) =>
    `Grazie per badare alle mie piante (${range}) 🌿\nApri questo link con l'app Mind the Pot (gratuita, senza account):\n${link}\n\nTi mando il codice PIN a parte.`,

  noAccount: 'Senza account',
  dayTitle: (owner: string, day: number) => `Da ${owner} · Giorno ${day}`,
  dayTitleYours: (day: number) => `Da te · Giorno ${day}`,
  dayChip: (day: number, date: string) => `G${day} · ${date}`,
  unavailableTitle: 'Link non disponibile',
  unavailableBody: "Questo link è scaduto o è incompleto. Chiedine uno nuovo a chi te l'ha mandato.",
  sitterTitle: 'Cura delle piante',
  lockHeader: (owner: string, range: string) => `Da ${owner} · ${range}`,
  enterPin: 'Inserisci il PIN ricevuto a parte per aprire la checklist. Nessun account richiesto.',
  pinInputLabel: 'Codice PIN',
  wrongPin: 'PIN errato. Controlla il messaggio che hai ricevuto.',
  openChecklist: 'Apri la checklist',
  doubtTip: 'Nel dubbio, tocca la terra: se si attacca ancora alle dita, aspetta.',

  nothingThatDay: 'Niente da fare quel giorno. Goditela!',
  doneAt: (time: string) => `Fatto alle ${time}`,
  careList: (labels: string[]) => labels.map((l) => l.toLowerCase()).join(', '),

  checkSoilInstruction: 'Controllare la terra, annaffiare se è asciutta',
} satisfies Dict['sitter'];
