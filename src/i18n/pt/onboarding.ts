import type { Dict } from '../fr/index.ts';

export default {
  stepOf: (current: number, total: number) => `Etapa ${current} de ${total}`,
  skip: 'Pular',

  checkSoil: 'Confira a terra',
  notRigid: 'Em vez de um horário rígido',
  headline: 'Um ritmo tranquilo que aprende com suas plantas.',
  body: 'A terra ainda está úmida? Adie com um toque: o Mind the Pot ajusta sozinho o próximo lembrete. Zero culpa, uma única notificação por dia.',
  freeTitle: 'Grátis por toda a vida das suas plantas',
  freeBody: 'Plantas ilimitadas · Sem precisar de conta',
  addFirst: 'Adicionar minha primeira planta',
  explore: 'Explorar com exemplos',

  now: 'Agora',
  previewMany: 'Bom dia! 3 plantas adorariam que você desse uma olhada na terra delas hoje.',
  previewOne: 'Bom dia! Sua planta adoraria que você desse uma olhada na terra dela hoje.',
  notifHeadline: 'Uma única notificação, de manhã.',
  notifBody: (time: string) =>
    `O Mind the Pot reúne tudo o que vence no dia em um único lembrete às ${time}. Nada de alerta por planta, nunca um "URGENTE". Você muda o horário nos ajustes.`,
  enable: 'Ativar o lembrete da manhã',
  later: 'Mais tarde',
} satisfies Dict['onboarding'];
