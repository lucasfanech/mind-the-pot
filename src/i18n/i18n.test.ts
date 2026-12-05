import assert from 'node:assert/strict';
import { test } from 'node:test';

import { GUIDES } from '../lib/guides.ts';
import { SPECIES } from '../lib/species.ts';
import { LANGS, dictFor, getLang, resolveLang, setLang, tr, type Dict } from './index.ts';

test('langue : choix des réglages, sinon le téléphone, sinon anglais', () => {
  assert.equal(resolveLang('it', ['fr-FR']), 'it');
  assert.equal(resolveLang('system', ['pt-BR', 'fr-FR']), 'pt');
  assert.equal(resolveLang('system', ['ja-JP', 'de-AT']), 'de');
  assert.equal(resolveLang('system', ['ja-JP', null]), 'en');
  assert.equal(resolveLang(undefined, []), 'en');
  assert.equal(resolveLang('system', ['ES']), 'es');
});

/** Chemins de toutes les feuilles d'un dictionnaire (tableaux comparés par longueur). */
function shape(value: unknown, path = ''): string[] {
  if (typeof value === 'function') return [`${path}()`];
  if (Array.isArray(value)) return [`${path}[${value.length}]`];
  if (value && typeof value === 'object') {
    return Object.keys(value)
      .sort()
      .flatMap((k) => shape((value as Record<string, unknown>)[k], path ? `${path}.${k}` : k));
  }
  return [path];
}

test('chaque langue a exactement les mêmes clés que le français', () => {
  const { species: _s, guideTexts: _g, ...frRest } = dictFor('fr');
  const ref = shape(frRest);
  for (const lang of LANGS) {
    const { species: _ls, guideTexts: _lg, ...rest } = dictFor(lang) as Dict;
    const got = shape(rest);
    assert.deepEqual(
      got.filter((k) => !ref.includes(k)),
      [],
      `${lang} : clés en trop`,
    );
    assert.deepEqual(
      ref.filter((k) => !got.includes(k)),
      [],
      `${lang} : clés manquantes`,
    );
  }
});

test('aucun texte vide ; les fonctions renvoient du texte', () => {
  for (const lang of LANGS) {
    const walk = (v: unknown, path: string) => {
      if (typeof v === 'string') assert.ok(v.trim().length > 0, `${lang} ${path} vide`);
      else if (typeof v === 'function') {
        // Les paramètres ne sont pas typés à l'exécution : on essaie quelques jeux d'arguments plausibles.
        const n = v.length;
        const tries: unknown[][] = [
          Array.from({ length: n }, (_, i) => (i === 0 ? 'X' : 2)),
          Array.from({ length: n }, () => 2),
          Array.from({ length: n }, () => 'X'),
          Array.from({ length: n }, (_, i) => (i === 0 ? ['A', 'B', 'C'] : 2)),
          Array.from({ length: n }, (_, i) => (i === 0 ? 2 : 'X')),
        ];
        const ok = tries.some((args) => {
          try {
            const out = (v as (...a: unknown[]) => unknown)(...args);
            return typeof out === 'string' && out.trim().length > 0;
          } catch {
            return false;
          }
        });
        assert.ok(ok, `${lang} ${path}() ne renvoie pas de texte`);
      } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
      else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`);
    };
    walk(dictFor(lang), lang);
  }
});

test('fiches et guides : chaque langue autre que le français les traduit tous, à l’identique en forme', () => {
  for (const lang of LANGS.filter((l) => l !== 'fr')) {
    const d = dictFor(lang);
    if (d === dictFor('fr')) continue; // langue pas encore traduite
    for (const s of SPECIES) {
      const t = d.species[s.id];
      assert.ok(t, `${lang} : fiche ${s.id} manquante`);
      assert.ok(t.water && t.tip, `${lang} : fiche ${s.id} incomplète`);
      setLang('fr');
      const base = SPECIES.find((x) => x.id === s.id)!;
      assert.equal(t.tags?.length ?? 0, base.tags?.length ?? 0, `${lang} : étiquettes de ${s.id}`);
      assert.equal(!!t.sitterNote, !!base.sitterNote, `${lang} : consigne gardien de ${s.id}`);
    }
    assert.deepEqual(Object.keys(d.species).filter((id) => !SPECIES.some((s) => s.id === id)), [], `${lang} : fiches inconnues`);
    setLang('fr');
    for (const g of GUIDES) {
      const t = d.guideTexts[g.id];
      assert.ok(t, `${lang} : guide ${g.id} manquant`);
      assert.equal(t.steps.length, g.steps.length, `${lang} : étapes du guide ${g.id}`);
    }
    assert.deepEqual(Object.keys(d.guideTexts).filter((id) => !GUIDES.some((g) => g.id === id)), [], `${lang} : guides inconnus`);
  }
});

test('les textes des fiches suivent la langue courante, avec repli sur le français', () => {
  const monstera = SPECIES.find((s) => s.id === 'monstera')!;
  setLang('fr');
  const frTip = monstera.tip;
  for (const lang of LANGS) {
    setLang(lang);
    assert.equal(getLang(), lang);
    assert.equal(monstera.tip, tr().species.monstera?.tip ?? frTip);
  }
  setLang('fr');
  assert.equal(monstera.tip, frTip);
});
