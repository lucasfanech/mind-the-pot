// Palavras e componentes compartilhados (pt-BR). Mesma forma que ../fr/common.ts.
import type { Dict } from '../fr/index.ts';

export default {
  back: 'Voltar',
  cancel: 'Cancelar',
  undo: 'Desfazer',
  save: 'Salvar',
  delete: 'Excluir',
  edit: 'Editar',
  close: 'Fechar',
  ok: 'OK',
  add: 'Adicionar',
  continue: 'Continuar',
  labelValue: (label: string, value: string) => `${label}: ${value}`,
  /** « A, B e C » */
  list: (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} e ${items[items.length - 1]}`),
  themeToggle: 'Alternar modo claro/escuro',
  /** Interrupteur (PillToggle). */
  on: 'Ativado',
  off: 'Desativado',
  /** Pas-à-pas (Stepper), libellé d'accessibilité. */
  decrease: (label: string) => `Diminuir ${label}`,
  increase: (label: string) => `Aumentar ${label}`,
  ad: 'Anúncio',
  tabs: {
    index: 'Hoje',
    plantes: 'Plantas',
    calendrier: 'Calendário',
    suivi: 'Histórico',
    reglages: 'Ajustes',
  },
  allDone: {
    title: 'Todo mundo matou a sede',
    body: (time: string) => `Nada mais para conferir hoje. Aproveite o dia, até amanhã às ${time}.`,
  },
  emptyPlants: {
    title: 'Seu cantinho verde está pronto',
    body: 'Adicione sua primeira planta em 15 segundos para começar um ritmo sob medida.',
    add: 'Adicionar uma planta',
    samples: 'Explorar com exemplos',
  },
} satisfies Dict['common'];
