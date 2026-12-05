import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps } from 'react';
import Svg, { Path } from 'react-native-svg';

type McName = ComponentProps<typeof MaterialCommunityIcons>['name'];

// Noms "Material Symbols" des maquettes → glyphes MaterialCommunityIcons (outline / rempli).
const MAP: Record<string, [McName, McName]> = {
  water_drop: ['water-outline', 'water'],
  eco: ['sprout-outline', 'sprout'],
  humidity_low: ['spray-bottle', 'spray-bottle'],
  content_cut: ['content-cut', 'content-cut'],
  autorenew: ['autorenew', 'autorenew'],
  today: ['calendar-today-outline', 'calendar-today'],
  calendar_month: ['calendar-month-outline', 'calendar-month'],
  tune: ['tune-variant', 'tune'],
  contrast: ['circle-half-full', 'circle-half-full'],
  add: ['plus', 'plus'],
  check: ['check', 'check'],
  schedule: ['clock-outline', 'clock-outline'],
  snooze: ['alarm-snooze', 'alarm-snooze'],
  touch_app: ['gesture-tap', 'gesture-tap'],
  arrow_back: ['arrow-left', 'arrow-left'],
  edit: ['pencil-outline', 'pencil-outline'],
  add_a_photo: ['camera-plus-outline', 'camera-plus-outline'],
  close: ['close', 'close'],
  share: ['share-variant-outline', 'share-variant-outline'],
  group: ['account-group-outline', 'account-group-outline'],
  chevron_right: ['chevron-right', 'chevron-right'],
  chevron_left: ['chevron-left', 'chevron-left'],
  expand_more: ['chevron-down', 'chevron-down'],
  expand_less: ['chevron-up', 'chevron-up'],
  radio_button_unchecked: ['checkbox-blank-circle-outline', 'checkbox-blank-circle-outline'],
  check_circle: ['check-circle', 'check-circle'],
  photo_camera: ['camera-outline', 'camera-outline'],
  healing: ['bandage', 'bandage'],
  wb_sunny: ['white-balance-sunny', 'white-balance-sunny'],
  spa: ['spa-outline', 'spa'],
  cloud_off: ['cloud-off-outline', 'cloud-off-outline'],
  search: ['magnify', 'magnify'],
  delete: ['trash-can-outline', 'trash-can-outline'],
  remove: ['minus', 'minus'],
  notifications: ['bell-outline', 'bell-outline'],
  history: ['history', 'history'],
  link: ['link-variant', 'link-variant'],
  content_copy: ['content-copy', 'content-copy'],
  lock: ['lock-outline', 'lock-outline'],
  image: ['image-outline', 'image-outline'],
  restore: ['restore', 'restore'],
  sparkle: ['star-four-points-outline', 'star-four-points-outline'],
  view_compact: ['view-headline', 'view-headline'],
  view_comfy: ['view-agenda-outline', 'view-agenda-outline'],
  lightbulb: ['lightbulb-outline', 'lightbulb-outline'],
  event: ['calendar-clock-outline', 'calendar-clock-outline'],
  snowflake: ['snowflake', 'snowflake'],
  info: ['information-outline', 'information-outline'],
  more: ['dots-horizontal', 'dots-horizontal'],
  theme: ['theme-light-dark', 'theme-light-dark'],
  person: ['account-outline', 'account-outline'],
  gallery: ['image-multiple-outline', 'image-multiple-outline'],
  palette: ['palette-outline', 'palette'],
  harvest: ['basket-outline', 'basket'],
  book: ['book-open-page-variant-outline', 'book-open-page-variant'],
  school: ['school-outline', 'school'],
  insights: ['chart-box-outline', 'chart-box'],
  paw: ['paw', 'paw'],
  humidity: ['water-percent', 'water-percent'],
  night: ['weather-night', 'weather-night'],
  shovel: ['shovel', 'shovel'],
  water_saved: ['water-off-outline', 'water-off-outline'],
  gauge: ['gauge', 'gauge'],
  trending_up: ['trending-up', 'trending-up'],
  list: ['format-list-bulleted', 'format-list-bulleted'],
  carrot: ['carrot', 'carrot'],
  leaf: ['leaf', 'leaf'],
  flower: ['flower-outline', 'flower'],
  warning: ['alert-outline', 'alert'],
  seed: ['seed-outline', 'seed'],
  arrow_forward: ['arrow-right', 'arrow-right'],
  calendar_check: ['calendar-check-outline', 'calendar-check'],
  tip: ['lightbulb-on-outline', 'lightbulb-on'],
  ad_off: ['advertisements-off', 'advertisements-off'],
  privacy: ['shield-account-outline', 'shield-account'],
  policy: ['file-document-outline', 'file-document'],
  code: ['code-tags', 'code-tags'],
  translate: ['translate', 'translate'],
};

export type IconName = keyof typeof MAP | 'potted_plant';

interface Props {
  name: IconName | string;
  size?: number;
  color: string;
  filled?: boolean;
}

export function Icon({ name, size = 20, color, filled }: Props) {
  if (name === 'potted_plant') return <PottedPlant size={size} color={color} filled={filled} />;
  const pair = MAP[name] ?? MAP.spa;
  return <MaterialCommunityIcons name={filled ? pair[1] : pair[0]} size={size} color={color} />;
}

/** Glyphe "plante en pot" dessiné à la main (absent des polices d'icônes disponibles). */
function PottedPlant({ size, color, filled }: { size: number; color: string; filled?: boolean }) {
  const fill = filled ? color : 'none';
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M5.5 13.5h13l-1.6 7.1a1 1 0 0 1-1 .9H8.1a1 1 0 0 1-1-.9z" stroke={color} strokeWidth={1.8} strokeLinejoin="round" fill={fill} />
      <Path d="M12 13.5V9" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <Path d="M12 9.5C12 6.4 9.9 4.2 6 4.2c0 3.2 2.2 5.3 6 5.3z" stroke={color} strokeWidth={1.8} strokeLinejoin="round" fill={fill} />
      <Path d="M12 8.6c0-2.7 1.9-4.8 5.6-4.8 0 2.9-2 4.8-5.6 4.8z" stroke={color} strokeWidth={1.8} strokeLinejoin="round" fill={fill} />
    </Svg>
  );
}
