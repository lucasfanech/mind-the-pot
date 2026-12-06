import type { Dict } from '../fr/index.ts';

export default {
  title: 'Plant sitter mode',
  backToSettings: 'Back to settings',
  ownerSide: 'Your side',
  intro: 'Share a clear checklist without making your friend create an account.',
  nameLabel: 'Your first name (shown to your sitter)',
  namePlaceholder: 'e.g. Sam',
  start: 'Leaving',
  duration: 'Length',
  pinLabel: 'Access PIN',
  copyLink: 'Copy link',
  share: 'Share',
  newPin: 'New code',
  howItWorks:
    'Your plant sitter opens the link in Mind the Pot (free), enters the code and ticks things off as they go. Send the code separately from the link.',
  previewTitle: 'What your sitter sees',
  noPlants: 'Add plants to build the checklist.',
  /** "At a friend's": "me" would not fit `dayTitle` in English. */
  ownerFallback: 'a friend',
  copied: (pin: string) => `Link copied · send code ${pin} separately`,
  shareMessage: (range: string, link: string) =>
    `Thanks for looking after my plants (${range}) 🌿\nOpen this link with the Mind the Pot app (free, no account needed):\n${link}\n\nI'll send you the PIN separately.`,

  noAccount: 'No account',
  dayTitle: (owner: string, day: number) => `At ${owner}'s · Day ${day}`,
  dayTitleYours: (day: number) => `At your place · Day ${day}`,
  dayChip: (day: number, date: string) => `D${day} · ${date}`,
  unavailableTitle: 'Sitting link unavailable',
  unavailableBody: 'This link has expired or is incomplete. Ask your friend for a new one.',
  sitterTitle: 'Plant sitting',
  lockHeader: (owner: string, range: string) => `At ${owner}'s · ${range}`,
  enterPin: 'Enter the PIN you received separately to open the checklist. No account needed.',
  pinInputLabel: 'PIN code',
  wrongPin: "Wrong PIN. Check your friend's message.",
  openChecklist: 'Open checklist',
  doubtTip: 'When in doubt, touch the soil: if it still sticks to your fingers, wait.',

  nothingThatDay: 'Nothing to do that day. Enjoy!',
  doneAt: (time: string) => `Done at ${time}`,
  careList: (labels: string[]) => labels.map((l) => l.toLowerCase()).join(', '),

  checkSoilInstruction: 'Check the soil, water if dry',
} satisfies Dict['sitter'];
