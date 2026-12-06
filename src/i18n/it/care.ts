// Cure, stagioni e notifiche (it).
import type { Dict } from '../fr/index.ts';

export default {
  labels: {
    water: 'Annaffiatura',
    fertilize: 'Concime',
    mist: 'Nebulizzazione',
    rotate: 'Rotazione',
    prune: 'Potatura',
    repot: 'Rinvaso',
    harvest: 'Raccolta',
  },
  done: {
    water: 'Annaffiata',
    fertilize: 'Concimata',
    mist: 'Nebulizzata',
    rotate: 'Girata verso la luce',
    prune: 'Potata',
    repot: 'Rinvasata',
    harvest: 'Raccolto fatto',
  },
  stillMoistNote: 'Terra umida',
  seasonWinter: 'Inverno (-30%)',
  seasonSummer: 'Estate (+15%)',
  notif: {
    channelName: 'Promemoria del giorno',
    channelDescription: 'Una notifica raggruppata al mattino, e una la sera se vuoi',
    morningTitle: 'Mind the Pot',
    morningTitleMany: (n: number) => (n === 1 ? 'Ciao! 1 pianta ti aspetta' : `Ciao! ${n} piante ti aspettano`),
    eveningTitle: 'Piccolo promemoria serale',
    checkOne: (plant: string) => `Controlla la terra di ${plant}. Ancora umida? Rimandiamo, nessun problema.`,
    careOne: (plant: string, care: string) => `${plant}: ${care.toLowerCase()} in programma oggi.`,
    checkMany: (plant: string, others: number) =>
      `Controlla la terra di ${plant} e di ${others === 1 ? "un'altra pianta" : `altre ${others} piante`}.`,
    careMany: (n: number) =>
      n === 1 ? "Ciao! 1 pianta vorrebbe un po' di attenzioni oggi." : `Ciao! ${n} piante vorrebbero un po' di attenzioni oggi.`,
    eveningCheckOne: (plant: string) => `La terra di ${plant} non è ancora stata controllata oggi. Bastano due secondi.`,
    eveningCareOne: (plant: string, care: string) => `${plant}: ${care.toLowerCase()} ancora da fare oggi. Puoi anche rimandare.`,
    eveningMany: (n: number) =>
      `${n === 1 ? 'Resta 1 pianta' : `Restano ${n} piante`} da guardare oggi. Senza fretta: anche rimandare è una risposta.`,
  },
} satisfies Dict['care'];
