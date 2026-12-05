import type { Dict } from '../fr/index.ts';

export default {
  title: 'Modo cuidador',
  backToSettings: 'Volver a los ajustes',
  ownerSide: 'Tu parte',
  intro: 'Comparte una lista clara sin obligar a nadie a crear una cuenta.',
  nameLabel: 'Tu nombre (lo verá el cuidador)',
  namePlaceholder: 'Ej.: Lucía',
  start: 'Salida',
  duration: 'Duración',
  pinLabel: 'PIN de acceso',
  copyLink: 'Copiar enlace',
  share: 'Compartir',
  newPin: 'Nuevo código',
  howItWorks:
    'Quien cuide tus plantas abre el enlace con Mind the Pot (gratis), introduce el código y va marcando las tareas. Envía el código por un canal distinto al del enlace.',
  previewTitle: 'Lo que verá el cuidador',
  noPlants: 'Añade plantas para preparar la lista.',
  /** «En casa de un amigo»: «mí» no encaja en `dayTitle`. */
  ownerFallback: 'un amigo',
  copied: (pin: string) => `Enlace copiado · envía el código ${pin} por separado`,
  shareMessage: (range: string, link: string) =>
    `Gracias por cuidar mis plantas (${range}) 🌿\nAbre este enlace con la app Mind the Pot (gratis, sin cuenta):\n${link}\n\nTe mando el código PIN aparte.`,

  noAccount: 'Sin cuenta',
  dayTitle: (owner: string, day: number) => `En casa de ${owner} · Día ${day}`,
  dayTitleYours: (day: number) => `En tu casa · Día ${day}`,
  dayChip: (day: number, date: string) => `D${day} · ${date}`,
  unavailableTitle: 'Enlace no disponible',
  unavailableBody: 'Este enlace ha caducado o está incompleto. Pide uno nuevo a quien te lo envió.',
  sitterTitle: 'Cuidado de plantas',
  lockHeader: (owner: string, range: string) => `En casa de ${owner} · ${range}`,
  enterPin: 'Introduce el PIN que recibiste aparte para abrir la lista. No hace falta cuenta.',
  pinInputLabel: 'Código PIN',
  wrongPin: 'PIN incorrecto. Revisa el mensaje que te enviaron.',
  openChecklist: 'Abrir la lista',
  doubtTip: 'Si dudas, toca la tierra: si todavía se pega a los dedos, espera.',

  nothingThatDay: 'Nada que hacer ese día. ¡Disfruta!',
  doneAt: (time: string) => `Hecho a las ${time}`,
  careList: (labels: string[]) => labels.map((l) => l.toLowerCase()).join(', '),

  checkSoilInstruction: 'Revisar la tierra, regar si está seca',
} satisfies Dict['sitter'];
