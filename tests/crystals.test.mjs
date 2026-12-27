// Integrity of the crystal-systems data: counts, cross-references, sources.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  FAMILIES, SYSTEMS, CLASSES, CLASS_DETAILS, BRAVAIS, BRAVAIS_MATRIX, MATRIX_CENTRINGS,
  CENTRING, FORMS, MINERALS, AMORPHOUS, CHEM, CONFUSIONS,
} from '../site/tabs/crystals/js/data.js';
import { SOURCES } from '../site/tabs/crystals/js/sources.js';
import { FIGURES, MINDAT_ARTICLES, MINDAT_3D } from '../site/tabs/crystals/js/figures.js';

const SRC = new Set(SOURCES.map((s) => s.id));
const SYS = new Map(SYSTEMS.map((s) => [s.id, s]));
const MIN = new Map(MINERALS.map((m) => [m.id, m]));
const FAM = new Map(FAMILIES.map((f) => [f.id, f]));
const IMG = new URL('../site/tabs/crystals/img/', import.meta.url);

test('crystals: the canonical counts', () => {
  assert.equal(FAMILIES.length, 6);
  assert.equal(SYSTEMS.length, 7);
  assert.equal(CLASSES.length, 32);
  assert.equal(BRAVAIS.length, 14);
  assert.equal(FORMS.length, 4);
  assert.equal(MINERALS.length, 39);
  assert.equal(AMORPHOUS.length, 3);
  assert.equal(MINERALS.filter((m) => m.chem).length, 25);
});

test('crystals: families group the systems and their counts add up', () => {
  const covered = FAMILIES.flatMap((f) => f.systems);
  assert.deepEqual([...covered].sort(), SYSTEMS.map((s) => s.id).sort());
  assert.equal(new Set(covered).size, covered.length);
  assert.equal(FAMILIES.reduce((n, f) => n + f.classes, 0), 32);
  assert.equal(FAMILIES.reduce((n, f) => n + f.space, 0), 230);
  assert.equal(FAMILIES.reduce((n, f) => n + f.lattices, 0), 14);
  for (const f of FAMILIES) {
    const members = f.systems.map((id) => SYS.get(id));
    assert.equal(f.classes, members.reduce((n, s) => n + s.classes.length, 0), f.id);
    assert.equal(f.space, members.reduce((n, s) => n + s.space, 0), f.id);
    assert.ok(f.en && f.fr, f.id);
  }
});

test('crystals: the seven systems are complete and bilingual', () => {
  const expected = ['triclinic', 'monoclinic', 'orthorhombic', 'tetragonal', 'trigonal', 'hexagonal', 'cubic'];
  assert.deepEqual(SYSTEMS.map((s) => s.id), expected);
  const classes = [2, 3, 3, 7, 5, 7, 5];
  const space = [2, 13, 59, 68, 25, 27, 36];
  SYSTEMS.forEach((s, i) => {
    assert.ok(s.en && s.fr, s.id);
    assert.ok(FAM.has(s.family), s.id);
    assert.equal(s.classes.length, classes[i], s.id);
    assert.equal(s.space, space[i], s.id);
    assert.ok(s.constraints.en && s.constraints.fr, s.id);
    assert.ok(s.symmetry.en && s.symmetry.fr, s.id);
    assert.ok(s.look.en && s.look.fr, s.id);
    for (const k of ['a', 'b', 'c', 'alpha', 'beta', 'gamma']) {
      assert.ok(Number.isFinite(s.cell[k]), `${s.id}.cell.${k}`);
    }
    for (const id of s.classes) {
      assert.ok(CLASSES.some((c) => c.sys === s.id && c.id === id), `${s.id}:${id}`);
    }
    for (const id of s.examples) {
      assert.ok(MIN.has(id), `${s.id} example ${id}`);
      assert.equal(MIN.get(id).sys, s.id, `${id} should belong to ${s.id}`);
    }
    for (const l of s.lattices) assert.ok(l, s.id);
  });
  assert.equal(SYSTEMS.reduce((n, s) => n + s.classes.length, 0), 32);
  assert.equal(SYSTEMS.reduce((n, s) => n + s.space, 0), 230);
});

test('crystals: each of the 32 classes is unique, bilingual and placed', () => {
  const keys = CLASSES.map((c) => `${c.sys}:${c.id}`);
  assert.equal(new Set(keys).size, keys.length);
  for (const c of CLASSES) {
    assert.ok(SYS.has(c.sys), c.id);
    assert.ok(c.hm && c.schoen, c.id);
    assert.ok(c.en && c.fr, c.id);
    assert.ok(c.what.en && c.what.fr, c.id);
  }
  for (const s of SYSTEMS) {
    assert.equal(CLASSES.filter((c) => c.sys === s.id).length, s.classes.length, s.id);
  }
});

test('crystals: the 14 Bravais lattices and their examples', () => {
  const ids = BRAVAIS.map((b) => b.id);
  assert.equal(new Set(ids).size, ids.length);
  const perSys = new Map();
  for (const b of BRAVAIS) {
    assert.ok(SYS.has(b.sys), b.id);
    assert.ok(CENTRING[b.centring], b.id);
    assert.equal(b.id[1], b.centring, b.id);
    assert.ok(b.symbol, b.id);
    if (b.example) {
      assert.ok(MIN.has(b.example), b.id);
      assert.equal(MIN.get(b.example).sys, b.sys, b.id);
    }
    perSys.set(b.sys, (perSys.get(b.sys) ?? 0) + 1);
  }
  assert.deepEqual(Object.fromEntries(perSys), {
    triclinic: 1, monoclinic: 2, orthorhombic: 4, tetragonal: 2, trigonal: 1, hexagonal: 1, cubic: 3,
  });
  assert.equal(BRAVAIS.filter((b) => !b.example).length, 4);
});

test('crystals: minerals are consistent and every one is an example', () => {
  const ids = MINERALS.map((m) => m.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const m of MINERALS) {
    assert.ok(SYS.has(m.sys), m.id);
    assert.ok(m.en && m.fr, m.id);
    assert.ok(m.formula, m.id);
    assert.ok(m.forms.en && m.forms.fr, m.id);
    assert.ok(m.cleavage.en && m.cleavage.fr, m.id);
    assert.ok(SRC.has(m.src), `${m.id} source ${m.src}`);
    const sys = SYS.get(m.sys);
    assert.ok(sys.examples.includes(m.id), `${m.id} missing from ${m.sys}.examples`);
    assert.ok(sys.classes.some((id) => CLASSES.some((c) => c.sys === m.sys && c.id === id && c.hm === m.cls)), `${m.id}: class ${m.cls}`);
  }
});

test('crystals: forms and confusions cite known sources', () => {
  for (const f of FORMS) {
    assert.ok(f.en && f.fr, f.id);
    assert.ok(f.index && f.body.en && f.body.fr, f.id);
  }
  for (const c of CONFUSIONS) {
    assert.ok(c.en && c.fr && c.body.en && c.body.fr);
    assert.ok(c.src.length, c.en);
    for (const id of c.src) assert.ok(SRC.has(id), id);
  }
});

test('crystals: source ids are unique and have full URLs', () => {
  const ids = SOURCES.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const s of SOURCES) {
    assert.match(s.url, /^https:\/\//, s.id);
    assert.ok(s.text.length > 20, s.id);
  }
});

test('crystals: families and systems carry their bilingual descriptions', () => {
  for (const f of FAMILIES) {
    assert.ok(f.description?.en && f.description?.fr, f.id);
    assert.ok(f.latticeSystem?.en && f.latticeSystem?.fr, f.id);
  }
  for (const s of SYSTEMS) {
    assert.ok(s.intuition?.en && s.intuition?.fr, s.id);
    assert.ok(s.hmOrder?.en && s.hmOrder?.fr, s.id);
    assert.ok(s.latticeSystem?.en && s.latticeSystem?.fr, s.id);
  }
});

test('crystals: every system has mindat figures, each on disk and sourced', () => {
  assert.deepEqual(Object.keys(FIGURES).sort(), SYSTEMS.map((s) => s.id).sort());
  assert.deepEqual(Object.keys(MINDAT_ARTICLES).sort(), SYSTEMS.map((s) => s.id).sort());
  for (const s of SYSTEMS) {
    const fig = FIGURES[s.id];
    assert.ok(fig.forms?.file, `${s.id}: forms figure`);
    assert.ok(fig.forms.caption?.en && fig.forms.caption?.fr, `${s.id}: forms caption`);
    assert.equal(typeof fig.forms.photo, 'number', `${s.id}: forms photo id`);
    assert.ok(fig.specimens.length >= 1, `${s.id}: needs a specimen`);
    for (const f of [fig.forms, ...fig.specimens]) {
      assert.match(f.file, /^[a-z0-9-]+\.jpg$/, `${s.id}: ${f.file}`);
      assert.ok(existsSync(fileURLToPath(new URL(f.file, IMG))), `${s.id}: missing ${f.file}`);
      assert.ok(f.caption?.en && f.caption?.fr, `${s.id}: ${f.file} caption`);
      assert.equal(typeof f.photo, 'number', `${s.id}: ${f.file} photo id`);
      assert.ok(f.credit && f.credit.length >= 2, `${s.id}: ${f.file} credit`);
    }
    assert.ok(SRC.has(`mindat-${s.id}`), `${s.id}: mindat source`);
    assert.match(MINDAT_ARTICLES[s.id].url, /^https:\/\/www\.mindat\.org\/article\.php\/\d+\//);
  }
  assert.ok(existsSync(fileURLToPath(new URL(MINDAT_3D.thumb, IMG))), `3D thumbnail ${MINDAT_3D.thumb}`);
  assert.ok(SRC.has('mindat3d'), 'Crystal Editor source');
});

test('crystals: every class has a Pearson symbol and typical forms', () => {
  const keys = CLASSES.map((c) => `${c.sys}:${c.id}`);
  assert.deepEqual(Object.keys(CLASS_DETAILS).sort(), keys.sort());
  for (const c of CLASSES) {
    const d = CLASS_DETAILS[`${c.sys}:${c.id}`];
    assert.ok(d, `${c.sys}:${c.id}`);
    assert.match(d.pearson, /^[amothc][PSCIFR]$/, `${c.sys}:${c.id}`);
    assert.ok(d.forms.en && d.forms.fr, `${c.sys}:${c.id}`);
  }
});

test('crystals: the Bravais matrix matches the 14 lattices', () => {
  assert.equal(BRAVAIS_MATRIX.length, 7);
  assert.deepEqual(BRAVAIS_MATRIX.map((r) => r.sys), SYSTEMS.map((s) => s.id));
  for (const row of BRAVAIS_MATRIX) {
    assert.ok(SYS.has(row.sys), row.sys);
    for (const c of row.centrings) assert.ok(MATRIX_CENTRINGS.includes(c) && CENTRING[c], `${row.sys}:${c}`);
  }
  for (const row of BRAVAIS_MATRIX) {
    if (row.sys === 'trigonal') continue;
    assert.equal(BRAVAIS.filter((b) => b.sys === row.sys).length, row.centrings.length, row.sys);
  }
  // Trigonal shares the hexagonal P lattice; its own Bravais entry is hR.
  const trigonal = BRAVAIS_MATRIX.find((r) => r.sys === 'trigonal');
  assert.deepEqual(trigonal.centrings, ['P', 'R']);
  assert.ok(BRAVAIS.some((b) => b.sys === 'trigonal' && b.centring === 'R'));
  assert.ok(BRAVAIS.some((b) => b.sys === 'hexagonal' && b.centring === 'P'));
  // 15 system-centring pairs, 14 lattices: hP is counted in both rows.
  assert.equal(BRAVAIS_MATRIX.reduce((n, r) => n + r.centrings.length, 0), 15);
  assert.equal(BRAVAIS.length, 14);
});

test('crystals: the chemical mineral data are complete and sourced', () => {
  for (const key of Object.keys(CHEM)) {
    assert.ok(CHEM[key].en && CHEM[key].fr, key);
  }
  for (const m of MINERALS.filter((x) => x.chem)) {
    assert.ok(CHEM[m.chem], `${m.id}: chem ${m.chem}`);
    assert.ok(m.hardness, `${m.id}: hardness`);
    assert.ok(m.density, `${m.id}: density`);
    assert.ok(m.fluor?.en && m.fluor?.fr, `${m.id}: fluorescence`);
    assert.ok(m.origin?.en && m.origin?.fr, `${m.id}: origin`);
    assert.ok(SRC.has(m.src), `${m.id}: source`);
  }
  for (const m of AMORPHOUS) {
    assert.equal(m.sys, undefined, `${m.id} is amorphous`);
    assert.ok(CHEM[m.chem], `${m.id}: chem`);
    assert.ok(m.hardness && m.density, m.id);
    assert.ok(m.fluor?.en && m.fluor?.fr, m.id);
    assert.ok(m.origin?.en && m.origin?.fr, m.id);
    assert.ok(m.forms?.en && m.forms?.fr, m.id);
    assert.ok(m.cleavage?.en && m.cleavage?.fr, m.id);
    assert.ok(SRC.has(m.src), `${m.id}: source ${m.src}`);
  }
  assert.equal(MINERALS.filter((m) => m.chem).length + AMORPHOUS.length, 28);
});
