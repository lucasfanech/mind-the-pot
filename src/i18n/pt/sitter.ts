import type { Dict } from '../fr/index.ts';

export default {
  title: 'Modo cuidador',
  backToSettings: 'Voltar aos ajustes',
  ownerSide: 'Para você',
  intro: 'Compartilhe uma checklist clara sem obrigar ninguém a criar uma conta.',
  nameLabel: 'Seu nome (visível para o cuidador)',
  namePlaceholder: 'Ex.: Ana',
  start: 'Partida',
  duration: 'Duração',
  pinLabel: 'PIN de acesso',
  copyLink: 'Copiar link',
  share: 'Compartilhar',
  newPin: 'Novo código',
  howItWorks:
    'Quem for cuidar das plantas abre o link no Mind the Pot (grátis), digita o código e vai marcando as tarefas. Envie o código por outro canal, separado do link.',
  previewTitle: 'Prévia do cuidador',
  noPlants: 'Adicione plantas para montar a checklist.',
  /** "Na casa de um amigo": "mim" não cabe em `dayTitle`. */
  ownerFallback: 'um amigo',
  copied: (pin: string) => `Link copiado · envie o código ${pin} separadamente`,
  shareMessage: (range: string, link: string) =>
    `Agradeço por cuidar das minhas plantas (${range}) 🌿\nAbra este link com o app Mind the Pot (grátis, sem conta):\n${link}\n\nVou te mandar o código PIN separadamente.`,

  noAccount: 'Sem conta',
  dayTitle: (owner: string, day: number) => `Na casa de ${owner} · Dia ${day}`,
  dayTitleYours: (day: number) => `Na sua casa · Dia ${day}`,
  dayChip: (day: number, date: string) => `D${day} · ${date}`,
  unavailableTitle: 'Link indisponível',
  unavailableBody: 'Este link expirou ou está incompleto. Peça um novo para quem te mandou.',
  sitterTitle: 'Cuidado das plantas',
  lockHeader: (owner: string, range: string) => `Na casa de ${owner} · ${range}`,
  enterPin: 'Digite o PIN que você recebeu separadamente para abrir a checklist. Não precisa de conta.',
  pinInputLabel: 'Código PIN',
  wrongPin: 'PIN incorreto. Confira a mensagem que você recebeu.',
  openChecklist: 'Abrir checklist',
  doubtTip: 'Na dúvida, toque na terra: se ainda grudar nos dedos, espere.',

  nothingThatDay: 'Nada para fazer nesse dia. Aproveite!',
  doneAt: (time: string) => `Feito às ${time}`,
  careList: (labels: string[]) => labels.map((l) => l.toLowerCase()).join(', '),

  checkSoilInstruction: 'Verificar a terra, regar se estiver seca',
} satisfies Dict['sitter'];
