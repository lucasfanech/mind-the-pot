// Noms de mois et de jours, formats de date et de durée.
export default {
  months: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  monthsShort: ['janv', 'févr', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'],
  /** Dimanche d'abord (ordre de `Date.getDay()`). */
  weekdays: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
  /** Initiales des colonnes du calendrier, lundi d'abord. */
  weekLetters: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
  /** « vendredi 4 décembre » (la majuscule initiale est ajoutée ensuite). */
  long: (weekday: string, day: number, month: string) => `${weekday} ${day} ${month}`,
  /** « 24 nov » */
  short: (day: number, monthShort: string) => `${day} ${monthShort}`,
  /** « 12–20 déc » */
  rangeSameMonth: (from: number, to: number, monthShort: string) => `${from}–${to} ${monthShort}`,
  /** « décembre 2026 » (majuscule ajoutée ensuite) */
  monthYear: (month: string, year: number) => `${month} ${year}`,
  today: "Aujourd'hui",
  tomorrow: 'Demain',
  yesterday: 'Hier',
  inDays: (n: number) => `Dans ${n} j`,
  daysAgo: (n: number) => `Il y a ${n} j`,
  /** Échéance dépassée de n jours, en version compacte : « -2 j ». */
  late: (n: number) => `-${n} j`,
  /** Rythme ou durée : « 7 j » */
  days: (n: number) => `${n} j`,
  /** « 12 mois » */
  months_: (n: number) => `${n} mois`,
};
