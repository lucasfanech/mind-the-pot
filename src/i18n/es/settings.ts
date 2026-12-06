// Pantalla de ajustes (es). Misma forma que ../fr/settings.ts.
import type { Dict } from '../fr/index.ts';

export default {
  title: 'Ajustes',

  reminders: {
    header: 'Recordatorios tranquilos',
    grouped: 'Notificación agrupada',
    off: 'Desactivada: no suena nada',
    twicePerDay: 'Máximo 2 notificaciones al día: por la mañana, y por la tarde si hace falta',
    oncePerDay: 'Máximo 1 notificación al día',
    hour: 'Hora',
    minutes: 'Minutos',
    hourValue: (h: string) => `${h} h`,
    minuteValue: (m: string) => `${m} min`,
    evening: 'Recordatorio de la tarde',
    eveningSubtitle: 'Solo si queda algún cuidado pendiente hoy',
    eveningHour: 'Hora de la tarde',
    eveningHourA11y: 'Hora del recordatorio de la tarde',
    seasonal: 'Ajuste estacional',
    seasonalSubtitle: 'Alarga los intervalos en invierno (+30 %), los acorta un poco en verano y pausa el abono',
    hemisphere: 'Hemisferio',
    hemisphereAuto: 'Auto',
    hemisphereNorth: 'Norte',
    hemisphereSouth: 'Sur',
    winterNorth: 'Invierno de diciembre a febrero',
    winterSouth: 'Invierno de junio a agosto',
    fromRegion: (winter: string) => `${winter}, según la región del teléfono`,
    blockedTitle: 'Notificaciones bloqueadas',
    blockedBody: 'Activa las notificaciones de Mind the Pot en los ajustes de Android para recibir el recordatorio de la mañana.',
    later: 'Más tarde',
    openSettings: 'Abrir ajustes',
  },

  appearance: {
    header: 'Apariencia',
    theme: 'Tema',
    themeAuto: 'Auto',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    accent: 'Color de acento',
    accentA11y: (name: string) => `Color ${name}`,
    accents: {
      sarcelle: 'Petróleo',
      sauge: 'Salvia',
      prune: 'Ciruela',
      ocre: 'Ocre',
      nuit: 'Noche',
    },
    language: 'Idioma',
    languageSystem: (name: string) => `Idioma del teléfono (${name})`,
  },

  sharing: {
    header: 'Compartir y hogar',
    sitter: 'Modo cuidador',
    sitterSubtitle: 'Enlace protegido con PIN, sin cuenta',
    household: 'Hogar compartido y Mind the Pot+',
    householdSubtitle: 'Hogar compartido en preparación',
  },

  ads: {
    header: 'Publicidad y privacidad',
    plusActive: 'Mind the Pot+ activo',
    plusActiveSubtitle: 'Sin anuncios · Gestiona la suscripción en Google Play',
    plusSimulated: 'Mind the Pot+ simulado',
    plusSimulatedSubtitle: 'Build de desarrollo: sin anuncios',
    removeAds: 'Quitar los anuncios',
    removeAdsSubtitle: 'Con Mind the Pot+',
    adPrivacy: 'Privacidad de los anuncios',
    adPrivacySubtitle: 'Revisa o retira tu consentimiento',
    privacyPolicy: 'Política de privacidad',
    privacyPolicySubtitle: 'Lo que la app guarda y lo que envía',
  },

  dev: {
    header: 'Desarrollo',
    simulatePlus: 'Simular Mind the Pot+',
    simulatePlusSubtitle: 'Solo en build de desarrollo: quita todos los anuncios',
    showInterstitial: 'Mostrar el intersticial de prueba',
    showInterstitialSubtitle: 'Sin esperar el ritmo de los anuncios',
    interstitialNotLoaded: 'Intersticial aún no cargado',
    resetConsent: 'Restablecer el consentimiento de anuncios',
    resetConsentSubtitle: 'El formulario vuelve en el próximo inicio',
    consentReset: 'Consentimiento borrado: reinicia la app',
  },

  data: {
    header: 'Datos',
    samples: 'Añadir plantas de ejemplo',
    samplesSubtitle: 'Para descubrir la app con un hogar de ejemplo',
    samplesAdded: 'Plantas de ejemplo añadidas',
    reset: 'Borrar todo',
    resetSubtitle: (n: number) =>
      n === 1 ? '1 planta · guardada solo en este teléfono' : `${n} plantas · guardadas solo en este teléfono`,
    resetConfirmTitle: '¿Borrar todo?',
    resetConfirmBody: 'Se borrarán de este teléfono todas tus plantas, recordatorios e historiales. No se puede deshacer.',
    resetConfirm: 'Borrar todo',
  },

  footer: (version: string) => `Mind the Pot ${version} · gratis, por la vida de las plantas`,
} satisfies Dict['settings'];
