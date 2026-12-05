// Tela de ajustes (pt-BR). Mesma forma de ../fr/settings.ts.
import type { Dict } from '../fr/index.ts';

export default {
  title: 'Ajustes',

  reminders: {
    header: 'Lembretes tranquilos',
    grouped: 'Notificação agrupada',
    off: 'Desativada: nada toca',
    twicePerDay: 'No máximo 2 notificações por dia: de manhã, e no fim do dia se precisar',
    oncePerDay: 'No máximo 1 notificação por dia',
    hour: 'Hora',
    minutes: 'Minutos',
    hourValue: (h: string) => `${h}h`,
    minuteValue: (m: string) => `${m} min`,
    evening: 'Lembrete de fim de dia',
    eveningSubtitle: 'Só se ainda faltar algum cuidado do dia',
    eveningHour: 'Horário do fim do dia',
    eveningHourA11y: 'Horário do lembrete de fim de dia',
    seasonal: 'Ajuste sazonal',
    seasonalSubtitle: 'Aumenta os intervalos no inverno (+30%), encurta um pouco no verão e pausa o adubo',
    blockedTitle: 'Notificações bloqueadas',
    blockedBody: 'Ative as notificações do Mind the Pot nas configurações do Android para receber o lembrete da manhã.',
    later: 'Mais tarde',
    openSettings: 'Abrir configurações',
  },

  appearance: {
    header: 'Aparência',
    theme: 'Tema',
    themeAuto: 'Auto',
    themeLight: 'Claro',
    themeDark: 'Escuro',
    accent: 'Cor de destaque',
    accentA11y: (name: string) => `Cor ${name}`,
    accents: {
      sarcelle: 'Petróleo',
      sauge: 'Sálvia',
      prune: 'Ameixa',
      ocre: 'Ocre',
      nuit: 'Noite',
    },
    language: 'Idioma',
    languageSystem: (name: string) => `Idioma do celular (${name})`,
  },

  sharing: {
    header: 'Compartilhar e casa',
    sitter: 'Modo cuidador das plantas',
    sitterSubtitle: 'Link protegido por PIN, sem conta',
    household: 'Casa compartilhada e Mind the Pot+',
    householdSubtitle: 'Compartilhamento da casa em preparação',
  },

  ads: {
    header: 'Anúncios e privacidade',
    plusActive: 'Mind the Pot+ ativo',
    plusActiveSubtitle: 'Sem anúncios · Gerencie a assinatura no Google Play',
    plusSimulated: 'Mind the Pot+ simulado',
    plusSimulatedSubtitle: 'Build de desenvolvimento: sem anúncios',
    removeAds: 'Remover os anúncios',
    removeAdsSubtitle: 'Com o Mind the Pot+',
    adPrivacy: 'Privacidade dos anúncios',
    adPrivacySubtitle: 'Revise ou retire seu consentimento',
    privacyPolicy: 'Política de privacidade',
    privacyPolicySubtitle: 'O que o app guarda e o que ele envia',
  },

  dev: {
    header: 'Desenvolvimento',
    simulatePlus: 'Simular Mind the Pot+',
    simulatePlusSubtitle: 'Só no build de desenvolvimento: desliga todos os anúncios',
    showInterstitial: 'Mostrar o intersticial de teste',
    showInterstitialSubtitle: 'Sem esperar o ritmo dos anúncios',
    interstitialNotLoaded: 'Intersticial ainda não carregado',
    resetConsent: 'Redefinir o consentimento de anúncios',
    resetConsentSubtitle: 'O formulário volta na próxima abertura',
    consentReset: 'Consentimento apagado: reinicie o app',
  },

  data: {
    header: 'Dados',
    samples: 'Adicionar plantas de exemplo',
    samplesSubtitle: 'Para conhecer o app com uma casa de exemplo',
    samplesAdded: 'Plantas de exemplo adicionadas',
    reset: 'Apagar tudo',
    resetSubtitle: (n: number) => (n === 1 ? '1 planta · salva só neste celular' : `${n} plantas · salvas só neste celular`),
    resetConfirmTitle: 'Apagar tudo?',
    resetConfirmBody: 'Todas as suas plantas, lembretes e históricos serão apagados deste celular. Não dá para desfazer.',
    resetConfirm: 'Apagar tudo',
  },

  footer: (version: string) => `Mind the Pot ${version} · grátis, pela vida das plantas`,
} satisfies Dict['settings'];
