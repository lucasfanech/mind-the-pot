import type { Dict } from '../fr/index.ts';

export default {
  title: 'Katalog',
  intro: (count: number) =>
    `${count} Steckbriefe: Licht, Gießen, Giftigkeit für Haustiere und der Gemüsekalender. Alles funktioniert offline.`,
  introOnline: 'Ab 3 Buchstaben sucht die App zusätzlich in 400.000 Arten online.',
  searchPlaceholder: 'Monstera, Basilikum, Tomate…',
  searchLabel: 'Im Katalog suchen',
  allCategories: 'Alle',
  noResultOffline: (query: string) =>
    `Kein Steckbrief für „${query}“. Du kannst deine Pflanze trotzdem mit Namen hinzufügen und ihren Rhythmus wählen.`,
  noResult: (query: string) => `Kein Katalog-Steckbrief für „${query}“.`,
  allSpecies: 'Alle Arten',
  owned: 'Hast du',

  notFound: 'Diesen Steckbrief gibt es nicht.',
  backToCatalogue: 'Zurück zum Katalog',
  inYourPlants: 'Bei deinen Pflanzen',
  waterStart: (interval: string) => `Startwert: alle ${interval}, danach an deine Beobachtungen angepasst.`,
  calendar: 'Kalender',
  startingRhythms: 'Start-Rhythmus',
  trefleSource:
    'Steckbrief geschätzt aus botanischen Daten von Trefle (trefle.io, Lizenz CC BY 4.0) und den Katalog-Steckbriefen. Foto: Quelle siehe Trefle.',
  addAnother: 'Noch eine hinzufügen',
  addToPlants: 'Zu meinen Pflanzen',

  facts: {
    light: 'Licht',
    humidity: 'Luftfeuchte',
    pets: 'Haustiere',
    care: 'Pflege',
  },
  pet: {
    unknown: 'Unbekannt',
    safe: 'Unbedenklich',
    toxic: 'Giftig',
  },
  petNote: (label: string) => `${label} · allgemeiner Hinweis: Im Zweifel oder nach dem Fressen frag deine Tierarztpraxis.`,
  sow: 'Aussaat / Pflanzung',
  bloom: 'Blüte',
  harvest: 'Ernte',
  monthLetters: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],

  errors: {
    offline: 'Keine Verbindung: Nur die Katalog-Steckbriefe sind verfügbar.',
    quota: 'Viele Suchen auf einmal. Versuch es in einer Minute noch mal.',
    auth: 'Die Online-Suche ist falsch eingerichtet (Trefle-Token abgelehnt).',
    server: 'Die Trefle-Datenbank antwortet gerade nicht.',
  },
  searching: 'Suche in 400.000 Arten…',
  noOtherSpecies: (query: string) => `Keine weiteren Arten für „${query}“ gefunden.`,
  trefleCredit: 'Botanische Daten: Trefle (trefle.io), Lizenz CC BY 4.0',
  fullSheet: 'Ganzer Steckbrief',

  guidesTitle: 'Ratgeber',
  guideMeta: (steps: number, minutes: number) => `${steps} ${steps === 1 ? 'Schritt' : 'Schritte'} · ${minutes} Min.`,
} satisfies Dict['catalogue'];
