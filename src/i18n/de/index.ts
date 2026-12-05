// Dictionnaire de : même forme que le français (type Dict), vérifiée par TypeScript et par i18n.test.ts.
import type { Dict } from '../fr/index.ts';
import calendar from './calendar.ts';
import care from './care.ts';
import catalogue from './catalogue.ts';
import check from './check.ts';
import common from './common.ts';
import dates from './dates.ts';
import guides from './guides.ts';
import guidesData from './guidesData.ts';
import labels from './labels.ts';
import onboarding from './onboarding.ts';
import plants from './plants.ts';
import plus from './plus.ts';
import sample from './sample.ts';
import settings from './settings.ts';
import sitter from './sitter.ts';
import speciesData from './speciesData.ts';
import stats from './stats.ts';
import today from './today.ts';

export const de: Dict = {
  common,
  dates,
  care,
  labels,
  today,
  plants,
  calendar,
  stats,
  check,
  catalogue,
  guides,
  onboarding,
  sitter,
  settings,
  plus,
  sample,
  species: speciesData,
  guideTexts: guidesData,
};
