import type { Dict } from '../fr/index.ts';

export default {
  title: 'Guías',
  intro: 'Gestos sencillos, un paso a la vez.',
  progress: (done: number, total: number) => `${done} de ${total} ya leídas.`,
  count: (total: number) => `${total} guías de 2 a 10 minutos.`,

  notFound: 'Esta guía no existe.',
  close: 'Cerrar la guía',
  meta: (steps: number, minutes: number) => `${steps} paso${steps === 1 ? '' : 's'} · ${minutes} min`,
  stepOf: (step: number, total: number) => `Paso ${step} de ${total}`,
  showAll: 'Ver todos los pasos',
  stepByStep: 'Volver al paso a paso',
  previous: 'Anterior',
  next: 'Siguiente',
  done: '¡Listo!',
  finished: (title: string) => `Guía terminada: ${title}`,
} satisfies Dict['guides'];
