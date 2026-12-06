// Écran Calendrier (src/app/(tabs)/calendrier.tsx).
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export default {
  title: 'Calendrier',
  month: 'Mois',
  week: 'Sem.',
  prevMonth: 'Mois précédent',
  nextMonth: 'Mois suivant',
  prevWeek: 'Semaine précédente',
  nextWeek: 'Semaine suivante',
  /** `date` : date longue du lundi (« Lundi 30 novembre »). */
  weekOf: (date: string) => `Semaine du ${lowerFirst(date)}`,
  status: {
    todo: 'À faire',
    overdue: 'En retard',
    postponed: 'Reporté',
    done: 'Fait',
  },
  /** Légende des points, version courte de `status.overdue`. */
  legendOverdue: 'Retard',
  /** Lecteur d'écran sur une case du mois : « Vendredi 4 décembre, 2 soins ». */
  dayA11y: (date: string, n: number) => (n > 0 ? `${date}, ${n} soin${n > 1 ? 's' : ''}` : date),
  /** Titre d'une journée : « Vendredi 4 décembre · 2 soins ». */
  dayTitle: (date: string, n: number) => `${date} · ${n} soin${n > 1 ? 's' : ''}`,
  /** Journée vide en vue semaine. */
  nothingPlanned: (date: string) => `${date} · rien de prévu`,
  calmDay: 'Journée calme : aucun soin prévu.',
};
