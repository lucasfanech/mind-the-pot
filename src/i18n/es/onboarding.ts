import type { Dict } from '../fr/index.ts';

export default {
  stepOf: (current: number, total: number) => `Paso ${current} de ${total}`,
  skip: 'Omitir',

  checkSoil: 'Revisa la tierra',
  notRigid: 'En lugar de un horario rígido',
  headline: 'Un ritmo tranquilo que aprende de tus plantas.',
  body: '¿La tierra sigue húmeda? Pospón con un toque: Mind the Pot ajusta solo el próximo recordatorio. Cero culpa, una sola notificación al día.',
  freeTitle: 'Gratis toda la vida de tus plantas',
  freeBody: 'Plantas ilimitadas · Sin cuenta',
  addFirst: 'Añadir mi primera planta',
  explore: 'Explorar con ejemplos',

  now: 'Ahora',
  previewMany: '¡Buenos días! A 3 plantas les gustaría que revisaras su tierra hoy.',
  previewOne: '¡Buenos días! A tu planta le gustaría que revisaras su tierra hoy.',
  notifHeadline: 'Una sola notificación, por la mañana.',
  notifBody: (time: string) =>
    `Mind the Pot reúne todo lo pendiente en un solo recordatorio a las ${time}. Nada de alertas por planta, nunca un «URGENTE». Puedes cambiar la hora en los ajustes.`,
  enable: 'Activar el recordatorio matutino',
  later: 'Más tarde',
} satisfies Dict['onboarding'];
