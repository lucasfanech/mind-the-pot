import type { Dict } from '../fr/index.ts';

export default {
  title: 'Guias',
  intro: 'Gestos simples, um passo de cada vez.',
  progress: (done: number, total: number) => `${done} de ${total} já lidos.`,
  count: (total: number) => `${total} guias de 2 a 10 minutos.`,

  notFound: 'Este guia não existe.',
  close: 'Fechar o guia',
  meta: (steps: number, minutes: number) => `${steps} ${steps === 1 ? 'etapa' : 'etapas'} · ${minutes} min`,
  stepOf: (step: number, total: number) => `Etapa ${step} de ${total}`,
  showAll: 'Ver todas as etapas',
  stepByStep: 'Voltar ao passo a passo',
  previous: 'Anterior',
  next: 'Próximo',
  done: 'Pronto',
  finished: (title: string) => `Guia concluído: ${title}`,
} satisfies Dict['guides'];
