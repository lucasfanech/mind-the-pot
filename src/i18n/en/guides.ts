import type { Dict } from '../fr/index.ts';

export default {
  title: 'Guides',
  intro: 'Simple steps, one at a time.',
  progress: (done: number, total: number) => `${done} of ${total} already read.`,
  count: (total: number) => `${total} guides, 2 to 10 minutes each.`,

  notFound: "This guide doesn't exist.",
  close: 'Close guide',
  meta: (steps: number, minutes: number) => `${steps} step${steps === 1 ? '' : 's'} · ${minutes} min`,
  stepOf: (step: number, total: number) => `Step ${step} of ${total}`,
  showAll: 'See all steps',
  stepByStep: 'Back to step by step',
  previous: 'Previous',
  next: 'Next',
  done: 'Done',
  finished: (title: string) => `Guide completed: ${title}`,
} satisfies Dict['guides'];
