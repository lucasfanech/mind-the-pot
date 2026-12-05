// Dictionnaire français : la référence. Chaque autre langue reprend exactement la même forme (type `Dict`).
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

export const fr = {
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
  /** Fiches du catalogue traduites, par id. */
  species: speciesData,
  /** Guides traduits, par id. */
  guideTexts: guidesData,
};

export type Dict = typeof fr;
