// Crystal-systems tab: the seven systems with a unit cell drawn from its
// parameters, the six families, the 14 Bravais lattices, the 32 crystal
// classes, Miller indices and forms, a filterable table of reference minerals,
// a short identification method, common confusions and the corrections made to
// the course notes. Mounted by the one-page shell (site/app/main.js); the state
// is kept in the route (#/crystals?s=cubic&m=cubic).
import { lang } from '../../../assets/site.js';
import { h, citer, select, fmtn } from '../../../assets/ui.js';
import {
  FAMILIES, SYSTEMS, CLASSES, CLASS_DETAILS, BRAVAIS, BRAVAIS_MATRIX, MATRIX_CENTRINGS,
  CENTRING, FORMS, MINERALS, AMORPHOUS, CHEM, CONFUSIONS, FIXES,
} from './data.js';
import { SOURCES } from './sources.js';
import { cellSvg, symmetrySvg, formSvg } from './draw.js';

const T = (en, fr) => (lang() === 'fr' ? fr : en);
const tr = (o) => (o ? o[lang()] ?? o.en : '');
const { cite } = citer(SOURCES, 'c-');
const PLATE = (name) => new URL(`../img/${name}`, import.meta.url).href;

// Hermann–Mauguin symbols use a bar over a digit (3̄, 4̄, m3̄m). The combining
// macron of the data is turned into a span with a CSS overline, which sits
// centred over the digit in every font (a bare U+0304 drifts or vanishes).
function barNodes(text) {
  const nodes = [];
  let pending = '';
  for (const ch of String(text)) {
    if (ch === '̄' || ch === '̅') {
      if (pending) {
        const chars = [...pending];
        const last = chars.pop();
        if (chars.length) nodes.push(chars.join(''));
        nodes.push(h('span', { class: 'cx-bar', text: last }));
        pending = '';
      }
    } else {
      pending += ch;
    }
  }
  if (pending) nodes.push(pending);
  return nodes;
}

const CLASS_BY = new Map(CLASSES.map((c) => [`${c.sys}:${c.id}`, c]));
const MIN_BY = new Map(MINERALS.map((m) => [m.id, m]));
const SYS_BY = new Map(SYSTEMS.map((s) => [s.id, s]));
const FAM_BY = new Map(FAMILIES.map((f) => [f.id, f]));

let ctx = null;
let sysId = 'cubic';
let mineralSys = 'all';
let query = '';
let sysView = 'cards';
const out = {};

// ---------------------------------------------------------------- route state
function validSystem(id) { return SYS_BY.has(id); }

function readParams(p) {
  const s = p.get('s') ?? 'cubic';
  const m = p.get('m') ?? 'all';
  const v = p.get('v') ?? 'cards';
  const okS = validSystem(s);
  const okM = m === 'all' || validSystem(m);
  const okV = v === 'cards' || v === 'table';
  sysId = okS ? s : 'cubic';
  mineralSys = okM ? m : 'all';
  sysView = okV ? v : 'cards';
  return okS && okM && okV && [...p.keys()].every((k) => k === 's' || k === 'm' || k === 'v');
}

function writeParams() {
  const p = new URLSearchParams();
  p.set('s', sysId);
  if (mineralSys !== 'all') p.set('m', mineralSys);
  if (sysView === 'table') p.set('v', 'table');
  ctx.setParams(p);
}

// ---------------------------------------------------------------- small pieces
const num = (v) => fmtn(v, lang(), 2);

function cellParamsText(sys, { short = false } = {}) {
  const c = sys.cell;
  if (short) return `a = ${num(c.a)}, b = ${num(c.b)}, c = ${num(c.c)}; α = ${c.alpha}°, β = ${c.beta}°, γ = ${c.gamma}°`;
  return `a = ${num(c.a)}, b = ${num(c.b)}, c = ${num(c.c)} · α = ${c.alpha}°, β = ${c.beta}°, γ = ${c.gamma}°`;
}

function mineralNames(sys) {
  return sys.examples.map((id) => MIN_BY.get(id)).filter(Boolean);
}

function chemLabel(key) {
  return tr(CHEM[key]);
}

// Classes that contain at least one mineral of this tab, derived from MINERALS.
function classMinerals(sys, cls) {
  return MINERALS.filter((m) => m.sys === sys.id && m.cls === cls.hm);
}

function scrollToId(id, block = 'start') {
  const el = document.getElementById(id);
  if (!el) return;
  const smooth = matchMedia('(prefers-reduced-motion: no-preference)').matches;
  el.scrollIntoView({ block, behavior: smooth ? 'smooth' : 'auto' });
}

function filterMinerals(id) {
  if (!validSystem(id)) return;
  mineralSys = id;
  writeParams();
  renderMinerals();
  scrollToId('cx-minerals');
}

function mineralLink(id) {
  const m = MIN_BY.get(id);
  if (!m) return null;
  return h('button', {
    type: 'button',
    class: 'cx-chip',
    onclick: () => filterMinerals(m.sys),
    title: T('Show the minerals of this system', 'Afficher les minéraux de ce système'),
  }, tr(m));
}

function systemExamples(sys) {
  return h('div', { class: 'cx-examples' },
    h('p', { class: 'small muted', text: T('Common minerals of this system (click one to filter the table below):', 'Minéraux courants de ce système (cliquez pour filtrer le tableau plus bas) :') }),
    h('div', { class: 'cx-chips' }, ...sys.examples.map(mineralLink)));
}

// ---------------------------------------------------------------- system panel
function fact(term, value) {
  return h('div', { class: 'cx-fact' }, h('dt', { text: term }), h('dd', {}, value));
}

function systemDetail(sys) {
  const fam = FAM_BY.get(sys.family);
  const params = cellParamsText(sys);
  const classItems = [];
  for (const id of sys.classes) {
    const cls = CLASS_BY.get(`${sys.id}:${id}`);
    if (!cls) continue;
    if (classItems.length) classItems.push(' · ');
    classItems.push(h('a', { class: 'cx-class-link', href: '#cx-classes', title: tr(cls) }, ...barNodes(cls.hm)));
  }

  return h('div', { class: 'cx-sys-inner' },
    h('div', { class: 'cx-sys-head' },
      h('div', {},
        h('p', { class: 'cx-kicker small muted', text: T('Crystal system', 'Système cristallin') }),
        h('h3', { tabindex: '-1', class: 'cx-sys-name' }, tr(sys), h('span', { class: 'cx-sys-fam', text: ` · ${tr(fam)}` }))),
      h('p', { class: 'cx-cell-params' }, h('strong', { text: T('Illustrative cell: ', 'Maille illustrative : ') }), params)),
    h('div', { class: 'cx-sys-figs' },
      h('figure', { class: 'cx-fig' }, cellSvg(sys), h('figcaption', { class: 'small muted', text: T('Unit cell built from a, b, c, α, β, γ. The axes a (green), b (blue) and c (yellow) are drawn beyond the cell.', 'Maille construite à partir de a, b, c, α, β, γ. Les axes a (vert), b (bleu) et c (jaune) dépassent la maille.') })),
      h('figure', { class: 'cx-fig cx-fig-sym' }, symmetrySvg(sys), h('figcaption', { class: 'small muted', text: T('Schematic of the rotation axes: a lens is 2-fold, a triangle 3-fold, a square 4-fold, a hexagon 6-fold, a dot a centre of inversion. This is a diagram, not a stereogram.', 'Schéma des axes de rotation : une lentille vaut 2, un triangle 3, un carré 4, un hexagone 6, un point un centre d’inversion. C’est un schéma, pas un stéréogramme.') }))),
    h('dl', { class: 'cx-facts' },
      fact(T('Cell constraints', 'Contraintes de la maille'), tr(sys.constraints)),
      fact(T('Why these constraints', 'Pourquoi ces contraintes'), tr(sys.intuition)),
      fact(T('Symmetry', 'Symétrie'), tr(sys.symmetry)),
      fact(T('Bravais lattices', 'Réseaux de Bravais'), sys.lattices.join(', ')),
      fact(T('Lattice system', 'Système de réseau'), tr(sys.latticeSystem)),
      fact(T('Crystal classes', 'Classes cristallines'), h('span', {}, `${sys.classes.length} : `, ...classItems)),
      fact(T('Space groups', 'Groupes d’espace'), String(sys.space)),
      fact(T('H–M positions', 'Positions H–M'), tr(sys.hmOrder)),
      fact(T('Crystal family', 'Famille cristalline'), tr(fam))),
    h('p', { class: 'cx-look' }, tr(sys.look)),
    h('p', { class: 'small muted' }, T('Sources: ', 'Sources : '), ...cite('sys', 'struct', 'iucr')),
    h('p', { class: 'small' }, h('a', { href: '#cx-gallery' }, T(`Forms plate for the ${tr(sys).toLowerCase()} system`, `Planche de formes du système ${tr(sys).toLowerCase()}`))),
    systemExamples(sys));
}

function updateTabs() {
  if (!out.sysButtons) return;
  for (const [id, b] of out.sysButtons) {
    const on = id === sysId;
    b.setAttribute('aria-selected', String(on));
    b.tabIndex = on ? 0 : -1;
  }
}

function renderSystem() {
  const sys = SYS_BY.get(sysId);
  if (!out.sysDetail) return;
  out.sysDetail.replaceChildren(systemDetail(sys));
  out.sysDetail.setAttribute('aria-labelledby', `cx-tab-${sysId}`);
  updateTabs();
  if (out.classGroups?.[sysId]) out.classGroups[sysId].open = true;
  renderPrint();
}

function selectSystem(id, { write = true } = {}) {
  if (!validSystem(id)) return;
  sysId = id;
  if (write) writeParams();
  if (sysView !== 'cards') {
    sysView = 'cards';
    if (write) writeParams();
    renderSystems();
    return;
  }
  renderSystem();
}

function openFiche(id) {
  selectSystem(id);
  scrollToId('cx-systems');
}

function setView(view) {
  if (view !== 'cards' && view !== 'table') return;
  if (sysView === view) return;
  sysView = view;
  writeParams();
  renderSystems();
  scrollToId('cx-systems');
}

function onTabKey(e, i) {
  const n = SYSTEMS.length;
  let next = null;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % n;
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + n) % n;
  else if (e.key === 'Home') next = 0;
  else if (e.key === 'End') next = n - 1;
  if (next === null) return;
  e.preventDefault();
  const id = SYSTEMS[next].id;
  selectSystem(id);
  out.sysButtons?.get(id)?.focus();
}

function sysTabs() {
  const listEl = h('div', {
    class: 'cx-sys-tabs',
    role: 'tablist',
    'aria-label': T('Crystal systems', 'Systèmes cristallins'),
    'aria-orientation': 'vertical',
  });
  out.sysButtons = new Map();
  SYSTEMS.forEach((sys, i) => {
    const b = h('button', {
      type: 'button',
      role: 'tab',
      id: `cx-tab-${sys.id}`,
      'aria-controls': 'cx-sys-panel',
      'aria-selected': String(sys.id === sysId),
      tabindex: sys.id === sysId ? '0' : '-1',
      class: 'cx-sys-tab',
      onclick: () => selectSystem(sys.id),
    },
    h('span', { class: 'cx-sys-tab-name', text: tr(sys) }),
    h('span', { class: 'cx-sys-tab-fam small', text: tr(FAM_BY.get(sys.family)) }));
    b.addEventListener('keydown', (e) => onTabKey(e, i));
    out.sysButtons.set(sys.id, b);
    listEl.append(b);
  });
  return listEl;
}

// A comparison table of the seven systems. In the page it is interactive
// (buttons open a data sheet and chips filter the mineral table); in print it
// is plain text.
function comparisonTable({ interactive = true } = {}) {
  const head = [T('System', 'Système'), T('Cell parameters (a, b, c, α, β, γ)', 'Paramètres de maille (a, b, c, α, β, γ)'), T('Minimum symmetry', 'Symétrie minimale'), T('Point groups (H–M)', 'Groupes ponctuels (H–M)'), T('Example mineral', 'Minéral exemple')];
  if (interactive) head.push(T('Data sheet', 'Fiche'));
  const rows = SYSTEMS.map((sys) => {
    const cells = [];
    cells.push(interactive
      ? h('th', { scope: 'row' }, h('button', { type: 'button', class: 'cx-linkbtn', onclick: () => openFiche(sys.id) }, tr(sys)))
      : h('th', { scope: 'row', text: tr(sys) }));
    cells.push(h('td', { class: 'cx-mono', text: cellParamsText(sys, { short: true }) }));
    cells.push(h('td', { text: tr(sys.symmetry) }));
    cells.push(h('td', { class: 'cx-mono' }, ...sys.classes.flatMap((id, i) => {
      const cls = CLASS_BY.get(`${sys.id}:${id}`);
      if (!cls) return [];
      return [i ? ' · ' : '', ...barNodes(cls.hm)];
    })));
    const examples = mineralNames(sys).slice(0, 3);
    cells.push(h('td', {}, interactive
      ? h('div', { class: 'cx-chips' }, ...examples.map((m) => mineralLink(m.id)))
      : h('span', { text: examples.map((m) => tr(m)).join(', ') })));
    if (interactive) cells.push(h('td', {}, h('button', { type: 'button', class: 'cx-linkbtn', onclick: () => openFiche(sys.id) }, T('Open', 'Ouvrir'))));
    return h('tr', {}, ...cells);
  });
  return h('div', { class: 'table-scroll' }, h('table', { class: 'data cx-compare' },
    h('caption', { class: 'visually-hidden', text: T('Comparison of the seven crystal systems', 'Comparaison des sept systèmes cristallins') }),
    h('thead', {}, h('tr', {}, ...head.map((x) => h('th', { scope: 'col', text: x })))),
    h('tbody', {}, ...rows)));
}

function viewToggle() {
  return h('div', { class: 'cx-viewtoggle', role: 'group', 'aria-label': T('Display mode', 'Mode d’affichage') },
    h('button', { type: 'button', 'aria-pressed': String(sysView === 'cards'), onclick: () => setView('cards') }, T('Data sheets', 'Fiches')),
    h('button', { type: 'button', 'aria-pressed': String(sysView === 'table'), onclick: () => setView('table') }, T('Comparison table', 'Tableau comparatif')));
}

function renderSystems() {
  if (sysView === 'table') {
    out.sysButtons = null;
    out.sysDetail = null;
    out.sysHost.replaceChildren(comparisonTable());
  } else {
    out.sysDetail = h('div', { class: 'cx-sys-panel', id: 'cx-sys-panel', role: 'tabpanel', tabindex: '0' });
    out.sysHost.replaceChildren(h('div', { class: 'cx-sys-layout' }, sysTabs(), out.sysDetail));
    renderSystem();
  }
  if (out.viewToggleHost) out.viewToggleHost.replaceChildren(viewToggle());
  renderPrint();
}

// ---------------------------------------------------------------- sections
function stats() {
  const items = [
    ['6', T('crystal families', 'familles cristallines')],
    ['7', T('crystal systems', 'systèmes cristallins')],
    ['14', T('Bravais lattices', 'réseaux de Bravais')],
    ['32', T('crystal classes', 'classes cristallines')],
    ['230', T('space groups', 'groupes d’espace')],
  ];
  return h('ul', { class: 'cx-stats' }, ...items.map(([n, label]) => h('li', {}, h('strong', { text: n }), h('span', { text: label }))));
}

function intro() {
  return h('section', { class: 'card cx-intro', id: 'cx-intro' },
    h('h2', { text: T('Key numbers', 'Repères') }),
    h('p', {}, T('A crystal is described by a unit cell, repeated periodically in three dimensions. The cell has six parameters: three lengths a, b, c and three angles α, β, γ. The symmetry of the cell places the crystal in one of the seven systems; the way the points repeat gives one of the 14 Bravais lattices; the symmetry around a point gives one of the 32 classes; and the full symmetry, translations included, gives one of the 230 space groups.', 'Un cristal se décrit par une maille, répétée périodiquement dans les trois dimensions. La maille a six paramètres : trois longueurs a, b, c et trois angles α, β, γ. La symétrie de la maille range le cristal dans l’un des sept systèmes ; la façon dont les nœuds se répètent donne l’un des 14 réseaux de Bravais ; la symétrie autour d’un point donne l’une des 32 classes ; la symétrie complète, translations comprises, donne l’un des 230 groupes d’espace.'), ' ', ...cite('sys', 'bravais', 'point', 'struct')),
    h('p', {}, T('A space group combines a point group with a Bravais lattice, then adds translations, screw axes and glide planes. Not every combination is allowed: the result is 230 space groups, not 32 × 14 = 448. A crystal family gathers the systems that share a lattice system; the hexagonal family holds two systems (trigonal and hexagonal) and two lattice settings (hexagonal and rhombohedral).', 'Un groupe d’espace combine un groupe ponctuel avec un réseau de Bravais, puis ajoute translations, axes hélicoïdaux et plans de glissement. Toutes les combinaisons ne sont pas permises : il en résulte 230 groupes d’espace, et non 32 × 14 = 448. Une famille cristalline regroupe les systèmes qui partagent un système de réseau ; la famille hexagonale contient deux systèmes (trigonal et hexagonal) et deux mailles (hexagonale et rhomboédrique).'), ' ', ...cite('iucr', 'inttables')),
    stats(),
    h('p', { class: 'note small' }, T('The lengths drawn in this tab are illustrative: they are chosen so that the seven cells can be compared on screen, not measured on a real crystal. Only the constraints (equalities, right angles, 120°) matter.', 'Les longueurs dessinées dans cet onglet sont illustratives : elles sont choisies pour comparer les sept mailles à l’écran, pas mesurées sur un cristal réel. Seules les contraintes (égalités, angles droits, 120°) comptent.')),
    h('p', { class: 'small muted' }, T('The PDF course notes this tab starts from contained several classification errors; they are listed and corrected at the end of the page.', 'Le document PDF à l’origine de cet onglet contenait plusieurs erreurs de classement ; elles sont listées et corrigées en bas de page.')));
}

function systemsSection() {
  out.sysHost = h('div', { class: 'cx-sys-host' });
  out.viewToggleHost = h('div', { class: 'cx-section-tools' });
  return h('section', { class: 'card', id: 'cx-systems' },
    h('div', { class: 'cx-sec-head' },
      h('h2', { text: T('The seven crystal systems', 'Les sept systèmes cristallins') }),
      out.viewToggleHost),
    h('p', {}, T('Pick a system: the cell is drawn from its a, b, c, α, β, γ, and the rotation axes are sketched beside it. The three systems with right angles (orthorhombic, tetragonal, cubic) are easiest to read; monoclinic has one slanted angle and triclinic three. The comparison table puts the seven systems side by side.', 'Choisissez un système : la maille est dessinée à partir de a, b, c, α, β, γ, et les axes de rotation sont schématisés à côté. Les trois systèmes à angles droits (orthorhombique, tétragonal, cubique) se lisent le plus facilement ; le monoclinique a un seul angle oblique et le triclinique trois. Le tableau comparatif place les sept systèmes côte à côte.')),
    out.sysHost);
}

function familyCard(fam) {
  const systems = fam.systems.map((id) => SYS_BY.get(id));
  return h('div', { class: `cx-fam-card cx-fam-${fam.id}` },
    h('h3', { text: tr(fam) }),
    h('div', { class: 'cx-chips' }, ...systems.map((s) => h('button', {
      type: 'button',
      class: 'cx-chip',
      onclick: () => { selectSystem(s.id); scrollToId('cx-systems'); },
    }, tr(s)))),
    h('p', { class: 'cx-fam-desc' }, tr(fam.description)),
    h('p', { class: 'small muted', text: T(`Lattice system: ${tr(fam.latticeSystem)} · ${fam.classes} classes · ${fam.space} space groups · ${fam.lattices} lattice${fam.lattices > 1 ? 's' : ''}`, `Système de réseau : ${tr(fam.latticeSystem)} · ${fam.classes} classes · ${fam.space} groupes d’espace · ${fam.lattices} réseau${fam.lattices > 1 ? 'x' : ''}`) }));
}

function familiesSection() {
  return h('section', { class: 'card', id: 'cx-families' },
    h('h2', { text: T('Six families, seven systems', 'Six familles, sept systèmes') }),
    h('p', {}, T('A crystal family groups the systems that share the same Bravais lattice type. Five families contain one system; the hexagonal family contains two, trigonal and hexagonal, because a 3-fold axis and a 6-fold axis share the same hexagonal lattice.', 'Une famille cristalline regroupe les systèmes qui partagent le même type de réseau de Bravais. Cinq familles ne contiennent qu’un système ; la famille hexagonale en contient deux, trigonal et hexagonal, car un axe ternaire et un axe sénaire partagent le même réseau hexagonal.'), ' ', ...cite('sys', 'bravais')),
    h('div', { class: 'cx-fam-grid' }, ...FAMILIES.map(familyCard)));
}

function bravaisMatrix() {
  const rows = BRAVAIS_MATRIX.map((row) => {
    const sys = SYS_BY.get(row.sys);
    const cells = [h('th', { scope: 'row' }, tr(sys), row.sys === 'trigonal' ? h('span', { class: 'small muted', text: T(' · hexagonal or rhombohedral cell', ' · maille hexagonale ou rhomboédrique') }) : null)];
    for (const c of MATRIX_CENTRINGS) {
      const has = row.centrings.includes(c);
      cells.push(h('td', { class: has ? 'cx-yes' : 'cx-no' }, has ? h('span', { class: 'visually-hidden', text: T('yes', 'oui') }) : h('span', { class: 'visually-hidden', text: T('no', 'non') }), has ? c : '—'));
    }
    return h('tr', {}, ...cells);
  });
  return h('div', { class: 'table-scroll' }, h('table', { class: 'data cx-matrix' },
    h('caption', { class: 'small muted', text: T('Which centrings exist in each system (P primitive, C base-centred, I body-centred, F face-centred, R rhombohedral). The hexagonal P lattice is shared by the trigonal and hexagonal systems, so the table has 15 system-centring pairs for 14 lattices.', 'Quels centrages existent dans chaque système (P primitif, C centré sur une base, I centré, F à faces centrées, R rhomboédrique). Le réseau hexagonal P est partagé par les systèmes trigonal et hexagonal : le tableau compte donc 15 couples système-centrage pour 14 réseaux.') }),
    h('thead', {}, h('tr', {},
      h('th', { scope: 'col', text: T('System', 'Système') }),
      ...MATRIX_CENTRINGS.map((c) => h('th', { scope: 'col', class: 'cx-mono', text: c })))),
    h('tbody', {}, ...rows)));
}

function bravaisSection() {
  return h('section', { class: 'card', id: 'cx-bravais' },
    h('h2', { text: T('The 14 Bravais lattices', 'Les 14 réseaux de Bravais') }),
    h('p', {}, T('A Bravais lattice describes how the points repeat. The centring symbol says where the extra points sit: P primitive, C base-centred, I body-centred, F face-centred, R rhombohedral. Not every centring is possible in every system: the table below shows which ones exist. The full crystal structure adds the basis (the atoms or ions) to the lattice.', 'Un réseau de Bravais décrit la répétition des nœuds. Le symbole de centrage indique où se trouvent les nœuds supplémentaires : P primitif, C centré sur une base, I centré, F à faces centrées, R rhomboédrique. Tous les centrages ne sont pas possibles dans tous les systèmes : le tableau ci-dessous indique ceux qui existent. La structure cristalline complète ajoute le motif (les atomes ou ions) au réseau.'), ' ', ...cite('bravais', 'struct', 'iucr')),
    bravaisMatrix(),
    h('div', { class: 'table-scroll' }, h('table', { class: 'data cx-bravais' },
      h('thead', {}, h('tr', {},
        h('th', { scope: 'col', text: T('System', 'Système') }),
        h('th', { scope: 'col', text: T('Symbol', 'Symbole') }),
        h('th', { scope: 'col', text: T('Centring', 'Centrage') }),
        h('th', { scope: 'col', text: T('Example in this tab', 'Exemple dans cet onglet') }))),
      h('tbody', {}, ...BRAVAIS.map((b) => {
        const m = b.example ? MIN_BY.get(b.example) : null;
        return h('tr', {},
          h('td', { text: tr(SYS_BY.get(b.sys)) }),
          h('td', { class: 'cx-mono', text: b.symbol }),
          h('td', { text: tr(CENTRING[b.centring]) }),
          h('td', {}, m ? mineralLink(b.example) : h('span', { class: 'muted', text: T('no common example here', 'pas d’exemple courant ici') })));
      })))),
    h('p', { class: 'small muted' }, T('Pearson notation writes the base-centred lattices mS and oS; C and S are the same lattice, just a different choice of cell. Monoclinic crystals are sometimes described in an I-centred cell (gypsum, I2/a), which is equivalent to a C-centred cell.', 'La notation de Pearson écrit mS et oS pour les réseaux centrés sur une base ; C et S sont le même réseau, avec un autre choix de maille. Les cristaux monocliniques se décrivent parfois dans une maille centrée I (le gypse, I2/a), équivalente à une maille centrée C.')));
}

function classesSection() {
  out.classGroups = {};
  return h('section', { class: 'card', id: 'cx-classes' },
    h('h2', { text: T('The 32 crystal classes', 'Les 32 classes cristallines') }),
    h('p', {}, T('A crystal class (or point group) describes the symmetry around a point: the rotations, mirrors and inversion that leave the crystal unchanged when you turn it in your hand. There are 32, shared between the seven systems. The Hermann–Mauguin symbol is the one used on mineral pages; the Schönflies symbol is common in chemistry and physics.', 'Une classe cristalline (ou groupe ponctuel) décrit la symétrie autour d’un point : les rotations, miroirs et l’inversion qui laissent le cristal inchangé quand on le tourne dans la main. Il y en a 32, réparties entre les sept systèmes. Le symbole de Hermann–Mauguin est celui des fiches minéralogiques ; le symbole de Schönflies est courant en chimie et en physique.'), ' ', ...cite('point', 'sys', 'crystalforms')),
    h('p', { class: 'small muted' }, T('The typical forms and the Pearson symbol start from the course sheet; form indices that were wrong there (pinacoids called prisms, for instance) are corrected and listed at the end of the page. The Pearson symbol is the lattice most often used by minerals of the class; it is indicative, because a point group does not impose one lattice. Mineral examples are taken from the checked reference table below, not from the sheet: many examples there were wrong.', 'Les formes typiques et le symbole de Pearson partent de la fiche de cours ; les indices de formes qui y étaient faux (des pinacoïdes appelés prismes, par exemple) sont corrigés et listés en bas de page. Le symbole de Pearson est le réseau le plus souvent utilisé par les minéraux de la classe ; il est indicatif, car un groupe ponctuel n’impose pas un réseau. Les exemples minéraux viennent du tableau de référence vérifié plus bas, et non de la fiche : beaucoup d’exemples y étaient faux.')),
    h('div', { class: 'cx-class-groups' }, ...SYSTEMS.map((sys) => {
      const rows = sys.classes.map((id) => CLASS_BY.get(`${sys.id}:${id}`)).filter(Boolean);
      const det = h('details', { class: 'cx-classes-group', 'data-sys': sys.id, open: sys.id === sysId },
        h('summary', {}, h('strong', { text: tr(sys) }), ' ', h('span', { class: 'small muted', text: T(`${rows.length} classes · ${sys.space} space groups`, `${rows.length} classes · ${sys.space} groupes d’espace`) })),
        h('div', { class: 'table-scroll' }, h('table', { class: 'data cx-classes' },
          h('thead', {}, h('tr', {},
            h('th', { scope: 'col', text: 'H–M' }),
            h('th', { scope: 'col', text: 'Schönflies' }),
            h('th', { scope: 'col', text: T('Class', 'Classe') }),
            h('th', { scope: 'col', text: T('Symmetry elements', 'Éléments de symétrie') }),
            h('th', { scope: 'col', text: T('Typical forms', 'Formes typiques') }),
            h('th', { scope: 'col', text: T('Pearson', 'Pearson') }),
            h('th', { scope: 'col', text: T('Mineral example', 'Minéral exemple') }))),
          h('tbody', {}, ...rows.map((c) => {
            const detail = CLASS_DETAILS[`${sys.id}:${c.id}`];
            const mins = classMinerals(sys, c);
            return h('tr', {},
              h('td', { class: 'cx-mono' }, ...barNodes(c.hm)),
              h('td', { class: 'cx-mono' }, ...barNodes(c.schoen)),
              h('td', { text: tr(c) }),
              h('td', {}, ...barNodes(tr(c.what))),
              h('td', { text: detail ? tr(detail.forms) : '—' }),
              h('td', { class: 'cx-mono', text: detail?.pearson ?? '—' }),
              h('td', { text: mins.length ? mins.map((m) => tr(m)).join(', ') : '—' }));
          })))));
      out.classGroups[sys.id] = det;
      return det;
    })));
}

function formsSection() {
  return h('section', { class: 'card', id: 'cx-forms' },
    h('h2', { text: T('Miller indices and crystal forms', 'Indices de Miller et formes cristallines') }),
    h('p', {}, T('A lattice plane is written (hkl): the indices are the inverses of the plane’s intercepts with the axes, reduced to the smallest integers. Braces {hkl} collect all the faces equivalent by the symmetry of the system; square brackets [uvw] give a direction. In the cubic system, the spacing between the planes of a family is d = a / √(h² + k² + l²).', 'Un plan réticulaire s’écrit (hkl) : les indices sont les inverses des intersections du plan avec les axes, ramenés aux plus petits entiers. Les accolades {hkl} rassemblent toutes les faces équivalentes par la symétrie du système ; les crochets [uvw] donnent une direction. Dans le système cubique, la distance entre les plans d’une famille vaut d = a / √(h² + k² + l²).'), ' ', ...cite('miller')),
    h('div', { class: 'cx-forms' }, ...FORMS.map((f) => h('div', { class: 'cx-form-card' },
      h('div', { class: 'cx-form-fig' }, formSvg(f.id)),
      h('div', {}, h('h3', {}, tr(f), ' ', h('span', { class: 'cx-form-index', text: f.index })), h('p', { text: tr(f.body) }))))),
    h('p', { class: 'note small' }, T('The same indices do not give the same shape in every system: {111} is an octahedron in the cubic system but a four-sided dipyramid in the tetragonal system. A form is defined by its face set within one system.', 'Les mêmes indices ne donnent pas la même forme dans tous les systèmes : {111} est un octaèdre dans le cubique, mais une dipyramide à quatre faces dans le tétragonal. Une forme se définit par son ensemble de faces dans un système donné.')),
    h('p', { class: 'small' }, h('a', { href: '#cx-gallery' }, T('See the seven plates of forms, one per system', 'Voir les sept planches de formes, une par système'))));
}

function mineralRow(m) {
  const sys = SYS_BY.get(m.sys);
  const other = lang() === 'fr' ? m.en : m.fr;
  return h('tr', {},
    h('td', {}, h('strong', { text: tr(m) }), other && other !== tr(m) ? h('span', { class: 'cx-other', text: ` · ${other}` }) : null),
    h('td', { class: 'cx-mono', text: m.formula }),
    h('td', { text: tr(sys) }),
    h('td', { class: 'cx-mono' }, ...barNodes(m.cls)),
    h('td', { class: 'cx-mono' }, ...barNodes(m.space)),
    h('td', { text: tr(m.forms) }),
    h('td', { text: tr(m.cleavage) }),
    h('td', { class: 'cx-src-cell' }, ...cite(m.src)));
}

function renderMinerals() {
  const q = query.trim().toLowerCase();
  const rows = MINERALS.filter((m) => {
    if (mineralSys !== 'all' && m.sys !== mineralSys) return false;
    if (!q) return true;
    return [m.en, m.fr, m.formula, m.cls, m.space, tr(m.forms)].join(' ').toLowerCase().includes(q);
  }).sort((a, b) => tr(a).localeCompare(tr(b), lang()));
  out.mineralBody.replaceChildren(...rows.map(mineralRow));
  out.mineralCount.textContent = T(`${rows.length} of ${MINERALS.length} minerals shown.`, `${rows.length} minéraux sur ${MINERALS.length} affichés.`);
  if (out.mineralSelect && out.mineralSelect.value !== mineralSys) out.mineralSelect.value = mineralSys;
}

function mineralsSection() {
  const opts = [{ value: 'all', label: T('All systems', 'Tous les systèmes') },
    ...SYSTEMS.map((s) => ({ value: s.id, label: tr(s) }))];
  const sel = select({ id: 'cx-min-sys', label: T('System', 'Système'), options: opts, value: mineralSys });
  out.mineralSelect = sel.input;
  sel.input.addEventListener('change', (e) => { mineralSys = e.target.value; writeParams(); renderMinerals(); });
  const search = h('input', {
    id: 'cx-min-q',
    type: 'search',
    autocomplete: 'off',
    placeholder: T('Name, formula, space group…', 'Nom, formule, groupe d’espace…'),
    value: query,
  });
  search.addEventListener('input', (e) => { query = e.target.value; renderMinerals(); });
  out.mineralBody = h('tbody');
  out.mineralCount = h('p', { class: 'small muted', 'aria-live': 'polite' });

  return h('section', { class: 'card', id: 'cx-minerals' },
    h('h2', { text: T(`${MINERALS.length} reference minerals`, `${MINERALS.length} minéraux de référence`) }),
    h('p', {}, T('Each mineral is given with its system, class, space group, habit and cleavage. The examples were checked one by one against the mineral pages listed in the sources; several examples given in the course notes were wrong, and have been replaced. Additional minerals from the sheet (galena, goethite, variscite, almandine, vesuvianite, bronzite, talc, heulandite, chalcedony, anapaite, ferroselite) keep its chemical and occurrence data in the next section.', 'Chaque minéral est donné avec son système, sa classe, son groupe d’espace, son habit et son clivage. Les exemples ont été vérifiés un par un sur les pages minéralogiques listées dans les sources ; plusieurs exemples du document de départ étaient faux et ont été remplacés. Les minéraux supplémentaires de la fiche (galène, goethite, variscite, almandin, vésuvianite, bronzite, talc, heulandite, chalcédoine, anapaïte, ferrosélite) conservent ses données chimiques et de gisement dans la section suivante.')),
    h('div', { class: 'cx-filters' },
      sel.wrap,
      h('div', { class: 'field' }, h('label', { for: 'cx-min-q', text: T('Search', 'Rechercher') }), h('div', { class: 'field-in' }, search))),
    out.mineralCount,
    h('div', { class: 'table-scroll' }, h('table', { class: 'data cx-minerals' },
      h('thead', {}, h('tr', {},
        h('th', { scope: 'col', text: T('Mineral', 'Minéral') }),
        h('th', { scope: 'col', text: T('Formula', 'Formule') }),
        h('th', { scope: 'col', text: T('System', 'Système') }),
        h('th', { scope: 'col', text: T('Class', 'Classe') }),
        h('th', { scope: 'col', text: T('Space group', 'Groupe d’espace') }),
        h('th', { scope: 'col', text: T('Habit', 'Habit') }),
        h('th', { scope: 'col', text: T('Cleavage', 'Clivage') }),
        h('th', { scope: 'col', text: T('Source', 'Source') }))),
      out.mineralBody)));
}

// The seven plates reproduced from the course sheet. Their labels are in
// English; the caption gives the correct cell constraints and a short French
// gloss of the rows.
const PLATE_CAPTIONS = {
  triclinic: {
    en: 'Pinacoids and pedions: the open forms of a crystal with no rotation axis.',
    fr: 'Pinacoïdes et pédions : les formes ouvertes d’un cristal sans axe de rotation.',
  },
  monoclinic: {
    en: 'Prisms, domes and pinacoids, with the unique b axis and one slanted angle.',
    fr: 'Prismes, dômes et pinacoïdes, avec l’axe b unique et un seul angle oblique.',
  },
  orthorhombic: {
    en: 'Dipyramids, prisms, domes and pinacoids around the three perpendicular 2-fold axes.',
    fr: 'Dipyramides, prismes, dômes et pinacoïdes autour des trois axes binaires perpendiculaires.',
  },
  tetragonal: {
    en: 'Pyramids, prisms, trapezohedra and disphenoids around the 4-fold c axis.',
    fr: 'Pyramides, prismes, trapézoèdres et disphénoïdes autour de l’axe quaternaire c.',
  },
  trigonal: {
    en: 'Pyramids, prisms, rhombohedra and scalenohedra around the 3-fold c axis; the lower rows also give the hexagonal forms for comparison.',
    fr: 'Pyramides, prismes, rhomboèdres et scalénoèdres autour de l’axe ternaire c ; les rangées du bas donnent aussi les formes hexagonales pour comparaison.',
  },
  hexagonal: {
    en: 'Pyramids, prisms and trapezohedra around the 6-fold c axis.',
    fr: 'Pyramides, prismes et trapézoèdres autour de l’axe sénaire c.',
  },
  cubic: {
    en: 'Tetrahedra, cubes, octahedra, dodecahedra and hexoctahedra in the four 3-fold directions.',
    fr: 'Tétraèdres, cubes, octaèdres, dodécaèdres et hexoctaèdres dans les quatre directions ternaires.',
  },
};

function gallerySection() {
  return h('section', { class: 'card', id: 'cx-gallery' },
    h('h2', { text: T('Plates of forms, one per system', 'Planches de formes, une par système') }),
    h('p', {}, T('These seven plates are reproduced from the course sheet. Their labels are in English; the rows show the families of forms (pyramids and dipyramids, prisms and diprisms, trapezohedra, disphenoids and scalenohedra, pinacoids and pedions, prisms and domes). Each caption gives the correct cell constraints, including the trigonal plate whose original header is wrong.', 'Ces sept planches sont reproduites depuis la fiche de cours. Leurs libellés sont en anglais ; les rangées montrent les familles de formes (pyramides et dipyramides, prismes et diprismes, trapézoèdres, disphénoïdes et scalénoèdres, pinacoïdes et pédions, prismes et dômes). Chaque légende donne les contraintes de maille correctes, y compris la planche trigonale dont l’en-tête d’origine est faux.')),
    h('div', { class: 'cx-gallery' }, ...SYSTEMS.map((sys) => h('figure', { class: 'cx-plate' },
      h('img', {
        src: PLATE(sys.plate),
        alt: `${tr(sys)}: ${tr(PLATE_CAPTIONS[sys.id])}`,
        loading: 'lazy',
        decoding: 'async',
      }),
      h('figcaption', {},
        h('strong', { text: tr(sys) }),
        ' ', h('span', { class: 'small muted', text: tr(PLATE_CAPTIONS[sys.id]) }),
        h('br'),
        h('span', { class: 'cx-plate-params small', text: cellParamsText(sys, { short: true }) }))))),
    h('p', { class: 'note small' }, T('Glossary of the English row labels: Pyramids & Dipyramids = pyramids and dipyramids; Prisms & Diprisms = prisms and diprisms; Trapezohedrons, Disphenoid & Scalenohedron = trapezohedra, disphenoids and scalenohedra; Rhombohedrons & Trapezohedrons = rhombohedra and trapezohedra; Pinacoids & Pedions = pinacoids and pedions; Prisms & Domes = prisms and domes; Hexoctahedral / Hextetrahedral / Diploidal / Tetartoidal Class = the four cubic classes. The original trigonal header (a = b, α = β = γ = 90°) is a tetragonal cell; the correct trigonal cell is a = b, α = β = 90°, γ = 120°.', 'Glossaire des libellés anglais : Pyramids & Dipyramids = pyramides et dipyramides ; Prisms & Diprisms = prismes et diprismes ; Trapezohedrons, Disphenoid & Scalenohedron = trapézoèdres, disphénoïdes et scalénoèdres ; Rhombohedrons & Trapezohedrons = rhomboèdres et trapézoèdres ; Pinacoids & Pedions = pinacoïdes et pédions ; Prisms & Domes = prismes et dômes ; Hexoctahedral / Hextetrahedral / Diploidal / Tetartoidal Class = les quatre classes cubiques. L’en-tête trigonal d’origine (a = b, α = β = γ = 90°) est une maille tétragonale ; la maille trigonale correcte est a = b, α = β = 90°, γ = 120°.')),
    h('p', { class: 'small muted' }, T('Source: the course sheet systemescristallins, reproduced as supplied; captions, corrections and translations are ours.', 'Source : la fiche de cours systemescristallins, reproduite telle que fournie ; les légendes, corrections et traductions sont les nôtres.')));
}

function chemistryRow(m) {
  const sys = m.sys ? SYS_BY.get(m.sys) : null;
  return h('tr', {},
    h('td', {}, h('strong', { text: tr(m) })),
    h('td', { text: chemLabel(m.chem) }),
    h('td', { class: 'cx-mono', text: m.formula }),
    h('td', { class: 'cx-mono', text: m.hardness }),
    h('td', { class: 'cx-mono', text: m.density }),
    h('td', { text: tr(m.fluor) }),
    h('td', { text: tr(sys) || T('amorphous', 'amorphe') }),
    h('td', { text: tr(m.origin) }),
    h('td', { class: 'cx-src-cell' }, ...cite(m.src)));
}

function chemistrySection() {
  const order = Object.keys(CHEM);
  const rows = [
    ...MINERALS.filter((m) => m.chem),
    ...AMORPHOUS,
  ].sort((a, b) => (order.indexOf(a.chem) - order.indexOf(b.chem)) || tr(a).localeCompare(tr(b), lang()));
  return h('section', { class: 'card', id: 'cx-chemistry' },
    h('h2', { text: T('Chemical classification and geological occurrence', 'Classification chimique et gisement géologique') }),
    h('p', {}, T('This is the second mineral table of the sheet: chemical class, formula, Mohs hardness, density, fluorescence and geological occurrence. All 28 entries are kept. The sheet’s heading says “20 minerals” but it lists 27 (28 with moss opal); the count is corrected here. Fluorescence is indicative only: many specimens of a fluorescent species do not fluoresce, and the colour varies.', 'C’est le second tableau de minéraux de la fiche : classe chimique, formule, dureté de Mohs, densité, fluorescence et gisement géologique. Les 28 entrées sont conservées. L’en-tête de la fiche annonce « 20 minéraux » mais en liste 27 (28 avec l’opale mousse) ; le décompte est corrigé ici. La fluorescence n’est qu’indicative : beaucoup d’échantillons d’une espèce fluorescente ne le sont pas, et la couleur varie.')),
    h('div', { class: 'table-scroll' }, h('table', { class: 'data cx-chem' },
      h('thead', {}, h('tr', {},
        h('th', { scope: 'col', text: T('Mineral', 'Minéral') }),
        h('th', { scope: 'col', text: T('Chemical class', 'Classe chimique') }),
        h('th', { scope: 'col', text: T('Formula', 'Formule') }),
        h('th', { scope: 'col', text: T('Hardness', 'Dureté') }),
        h('th', { scope: 'col', text: T('Density (g/cm³)', 'Densité (g/cm³)') }),
        h('th', { scope: 'col', text: T('Fluorescence', 'Fluorescence') }),
        h('th', { scope: 'col', text: T('System', 'Système') }),
        h('th', { scope: 'col', text: T('Geological occurrence', 'Gisement géologique') }),
        h('th', { scope: 'col', text: T('Source', 'Source') }))),
      h('tbody', {}, ...rows.map(chemistryRow)))),
    h('p', { class: 'small muted' }, T('Obsidian, opal and moss opal are amorphous: they are listed here because the sheet lists them, but they have no crystal system, unit cell or space group. Chalcedony is a microcrystalline variety of quartz, not a single crystal; its crystal data are those of quartz. Talc is described in its usual monoclinic setting (C2/c); triclinic polytypes exist. “Ferrosélénite” in the sheet is ferroselite, FeSe₂, orthorhombic. “Iridescent goethite” is a variety of goethite; the species data are those of goethite. Hardness and density ranges are those of the sources; a single specimen can fall outside a range.', 'L’obsidienne, l’opale et l’opale mousse sont amorphes : elles figurent ici parce que la fiche les liste, mais elles n’ont ni système cristallin, ni maille, ni groupe d’espace. La chalcédoine est une variété microcristalline de quartz, pas un cristal unique ; ses données cristallines sont celles du quartz. Le talc est décrit dans sa maille monoclinique usuelle (C2/c) ; des polytypes tricliniques existent. La « ferrosélénite » de la fiche est la ferrosélite, FeSe₂, orthorhombique. La « goethite irisée » est une variété de goethite ; les données de l’espèce sont celles de la goethite. Les intervalles de dureté et de densité sont ceux des sources ; un échantillon peut sortir d’un intervalle.')));
}

function hmSection() {
  return h('section', { class: 'card', id: 'cx-hm' },
    h('h2', { text: T('Reading a Hermann–Mauguin symbol', 'Lire un symbole de Hermann–Mauguin') }),
    h('p', {}, T('The positions in a Hermann–Mauguin symbol are not arbitrary: each position refers to a family of symmetry directions, and the order depends on the system. A bar over a digit means a roto-inversion axis (3̄ is a 3-fold roto-inversion, not a mirror).', 'Les positions d’un symbole de Hermann–Mauguin ne sont pas arbitraires : chaque position renvoie à une famille de directions de symétrie, et l’ordre dépend du système. Une barre sur un chiffre note un axe de roto-inversion (3̄ est une roto-inversion ternaire, pas un miroir).'), ' ', ...cite('iucr', 'inttables')),
    h('div', { class: 'table-scroll' }, h('table', { class: 'data cx-hm' },
      h('thead', {}, h('tr', {},
        h('th', { scope: 'col', text: T('System', 'Système') }),
        h('th', { scope: 'col', text: T('Positions, in order', 'Positions, dans l’ordre') }))),
      h('tbody', {}, ...SYSTEMS.map((sys) => h('tr', {},
        h('th', { scope: 'row', text: tr(sys) }),
        h('td', { text: tr(sys.hmOrder) })))))),
    h('p', { class: 'small muted' }, T('In the cubic system the first position is the four 3-fold axes along the body diagonals; the second is the 4-fold or 2-fold axes along a, b, c; the third is the 2-fold axes or mirrors along the face diagonals. This is why m3̄m and 4̄3m have three positions but different meanings.', 'Dans le système cubique, la première position est celle des quatre axes ternaires le long des diagonales du cube ; la deuxième, celle des axes quaternaires ou binaires le long de a, b, c ; la troisième, celle des axes binaires ou miroirs le long des diagonales de face. C’est pourquoi m3̄m et 4̄3m ont trois positions mais des significations différentes.')));
}

function findSection() {
  const steps = [
    T('Look for four 3-fold axes. If you find them, the crystal is cubic. Cubes, octahedra and dodecahedra suggest it, but a pseudocubic crystal such as leucite is in fact tetragonal.', 'Cherchez quatre axes ternaires. Si vous en trouvez, le cristal est cubique. Les cubes, octaèdres et dodécaèdres le suggèrent, mais un cristal pseudocubique comme la leucite est en fait tétragonal.'),
    T('Otherwise, look for a 6-fold axis: the crystal is hexagonal.', 'Sinon, cherchez un axe sénaire : le cristal est hexagonal.'),
    T('If there is a 3-fold axis but no 6-fold axis, it is trigonal. A six-sided prism can be trigonal (quartz) or hexagonal (beryl); the symmetry, not the number of faces, decides.', 'S’il y a un axe ternaire mais pas d’axe sénaire, il est trigonal. Un prisme à six faces peut être trigonal (quartz) ou hexagonal (béryl) ; c’est la symétrie, pas le nombre de faces, qui tranche.'),
    T('If there is a 4-fold axis, it is tetragonal.', 'S’il y a un axe quaternaire, il est tétragonal.'),
    T('If there are three perpendicular 2-fold axes, or the cell has three unequal lengths and right angles, it is orthorhombic.', 'S’il y a trois axes binaires perpendiculaires, ou si la maille a trois longueurs inégales et des angles droits, il est orthorhombique.'),
    T('If there is a single 2-fold axis or a single mirror plane, it is monoclinic.', 'S’il n’y a qu’un axe binaire ou un seul plan miroir, il est monoclinique.'),
    T('If there is no rotation axis, at most a centre of inversion, it is triclinic.', 'S’il n’y a aucun axe de rotation, au plus un centre d’inversion, il est triclinique.'),
  ];
  return h('section', { class: 'card', id: 'cx-find' },
    h('h2', { text: T('Finding the system of a crystal', 'Reconnaître le système d’un cristal') }),
    h('p', {}, T('Start from the symmetry, not from the overall shape, and go from the most symmetric case to the least. On a well-formed crystal, the angles between faces are measured with a goniometer; X-ray diffraction gives the space group without ambiguity. A broken fragment, an aggregate or a twinned crystal can mislead.', 'Partez de la symétrie, pas de la forme générale, et allez du cas le plus symétrique au moins symétrique. Sur un cristal bien formé, on mesure les angles entre faces au goniomètre ; la diffraction des rayons X donne le groupe d’espace sans ambiguïté. Un éclat cassé, un agrégat ou un cristal maclé peuvent tromper.'), ' ', ...cite('sys', 'struct', 'miller')),
    h('ol', { class: 'cx-steps' }, ...steps.map((s) => h('li', { text: s }))),
    h('p', { class: 'note small' }, h('strong', { text: T('Care: ', 'Prudence : ') }), T('a crystal that looks like a cube may be tetragonal, and aragonite twins can look hexagonal. Twinning adds apparent symmetry that the single crystal does not have.', 'un cristal qui ressemble à un cube peut être tétragonal, et les macles de l’aragonite peuvent sembler hexagonales. Le maclage ajoute une symétrie apparente que le cristal unique n’a pas.')));
}

function confusionsSection() {
  return h('section', { class: 'card', id: 'cx-confusions' },
    h('h2', { text: T('Common confusions', 'Confusions fréquentes') }),
    h('dl', { class: 'cx-confusions' }, ...CONFUSIONS.flatMap((c) => [
      h('dt', {}, ...barNodes(tr(c)), c.src?.length ? h('span', { class: 'cx-cite' }, ...cite(...c.src)) : null),
      h('dd', {}, ...barNodes(tr(c.body))),
    ])));
}

function fixesSection() {
  return h('section', { class: 'card', id: 'cx-fixes' },
    h('h2', { text: T('What we corrected in the starting document', 'Ce que nous avons corrigé dans le document de départ') }),
    h('p', {}, T('The course notes distributed as systemescristallins.pdf mix the six families and the seven systems, put pyrite and gypsum in the wrong class, and give several wrong mineral examples. Each correction below is sourced. The wrong statements are quoted only to explain what changed.', 'Le document distribué sous le nom systemescristallins.pdf mélange les six familles et les sept systèmes, place la pyrite et le gypse dans la mauvaise classe et donne plusieurs exemples minéraux faux. Chaque correction ci-dessous est sourcée. Les affirmations erronées ne sont citées que pour expliquer ce qui a changé.')),
    h('ul', { class: 'cx-fixes' }, ...FIXES.map((f) => h('li', {},
      h('strong', {}, ...barNodes(tr(f.what))), ' ', ...barNodes(tr(f.how)), f.src?.length ? ' ' : null, ...(f.src?.length ? cite(...f.src) : [])))));
}

function sourceList() {
  return h('ol', {}, ...SOURCES.map((s) => h('li', { id: `c-src-${s.id}` },
    ...barNodes(s.text), ' ',
    h('a', { href: s.url, rel: 'noopener', target: '_blank' }, s.url.replace(/^https?:\/\//, '').replace(/\/$/, '')))));
}

function sourcesSection() {
  return h('section', { class: 'card sources', id: 'cx-sources' },
    h('h2', { text: 'Sources' }),
    sourceList(),
    h('p', { class: 'small muted' }, T('The texts and drawings of this page are our own, except the seven plates of forms, which are reproduced from the course sheet supplied. The facts, counts and mineral data come from the sources listed; no text or table was copied. The unit cells are drawn from the parameters given, with an oblique projection written for this page.', 'Les textes et dessins de cette page sont les nôtres, à l’exception des sept planches de formes, reproduites depuis la fiche de cours fournie. Les faits, les décomptes et les données minéralogiques viennent des sources listées ; aucun texte ni tableau n’a été recopié. Les mailles sont dessinées à partir des paramètres indiqués, avec une projection oblique écrite pour cette page.')));
}

// ---------------------------------------------------------------- print view
// The PDF export prints a clean data sheet for the selected system plus the
// seven-system comparison table and the sources. It is built from data, not
// cloned from the screen, so it does not depend on the current view or on
// which collapsible groups are open.
function printSources() {
  return h('section', { class: 'card sources' },
    h('h2', { text: 'Sources' }),
    h('ol', {}, ...SOURCES.map((s) => h('li', {},
      ...barNodes(s.text), ' ',
      h('a', { href: s.url, rel: 'noopener' }, s.url.replace(/^https?:\/\//, '').replace(/\/$/, ''))))));
}

function printBlock() {
  if (!out.printHost) return;
  const sys = SYS_BY.get(sysId);
  const fam = FAM_BY.get(sys.family);
  const classText = sys.classes.map((id) => CLASS_BY.get(`${sys.id}:${id}`))
    .filter(Boolean).map((c) => c.hm).join(' · ');
  const body = h('section', { class: 'cx-print' },
    h('header', { class: 'cx-print-head' },
      h('h1', { text: T('Crystal systems', 'Systèmes cristallins') }),
      h('p', { text: T('Data sheet of the selected system, comparison of the seven systems, and sources.', 'Fiche du système sélectionné, comparaison des sept systèmes et sources.') })),
    h('section', { class: 'card' },
      h('h2', { text: `${T('Data sheet', 'Fiche')} : ${tr(sys)}` }),
      h('div', { class: 'cx-print-figs' },
        h('figure', { class: 'cx-fig' }, cellSvg(sys), h('figcaption', { class: 'small', text: T('Unit cell built from a, b, c, α, β, γ.', 'Maille construite à partir de a, b, c, α, β, γ.') })),
        h('figure', { class: 'cx-fig' }, symmetrySvg(sys), h('figcaption', { class: 'small', text: T('Schematic of the rotation axes.', 'Schéma des axes de rotation.') }))),
      h('dl', { class: 'cx-facts cx-print-facts' },
        fact(T('Cell parameters', 'Paramètres de maille'), cellParamsText(sys)),
        fact(T('Cell constraints', 'Contraintes de la maille'), tr(sys.constraints)),
        fact(T('Symmetry', 'Symétrie'), tr(sys.symmetry)),
        fact(T('Bravais lattices', 'Réseaux de Bravais'), sys.lattices.join(', ')),
        fact(T('Lattice system', 'Système de réseau'), tr(sys.latticeSystem)),
        fact(T('Crystal classes', 'Classes cristallines'), classText),
        fact(T('Space groups', 'Groupes d’espace'), String(sys.space)),
        fact(T('Crystal family', 'Famille cristalline'), tr(fam))),
      h('p', { text: tr(sys.look) }),
      h('p', { class: 'small' }, h('strong', { text: T('Common minerals: ', 'Minéraux courants : ') }), mineralNames(sys).map((m) => tr(m)).join(', ')),
      h('figure', { class: 'cx-plate cx-print-plate' },
        h('img', { src: PLATE(sys.plate), alt: `${tr(sys)}: ${tr(PLATE_CAPTIONS[sys.id])}` }),
        h('figcaption', { class: 'small' }, tr(PLATE_CAPTIONS[sys.id])))),
    h('section', { class: 'card' },
      h('h2', { text: T('Comparison of the seven crystal systems', 'Comparaison des sept systèmes cristallins') }),
      comparisonTable({ interactive: false })),
    printSources());
  out.printHost.replaceChildren(...body.childNodes);
}

function renderPrint() { printBlock(); }

// ---------------------------------------------------------------- build
function toolbar() {
  return h('div', { class: 'cx-toolbar cx-no-print' },
    h('button', {
      type: 'button',
      class: 'chip-btn cx-pdf-btn',
      onclick: () => window.print(),
    }, T('Export to PDF', 'Exporter en PDF')),
    h('span', { class: 'small muted', text: T('Prints the data sheet of the selected system, the comparison table and the sources.', 'Imprime la fiche du système sélectionné, le tableau comparatif et les sources.') }));
}

function build() {
  out.printHost = h('section', { class: 'cx-print' });
  ctx.root.replaceChildren(h('div', { class: 'cx' },
    h('h1', { text: T('Crystal systems', 'Systèmes cristallins') }),
    h('p', { class: 'lead muted', text: T('How to place a crystal in one of the seven systems, read its unit cell and symmetry, and connect this to the 14 Bravais lattices, the 32 classes and common minerals. The drawings are built from the cell parameters; the plates of forms come from the course sheet.', 'Comment ranger un cristal dans l’un des sept systèmes, lire sa maille et sa symétrie, et relier cela aux 14 réseaux de Bravais, aux 32 classes et aux minéraux courants. Les dessins sont construits à partir des paramètres de maille ; les planches de formes viennent de la fiche de cours.') }),
    toolbar(),
    intro(),
    systemsSection(),
    hmSection(),
    familiesSection(),
    bravaisSection(),
    classesSection(),
    formsSection(),
    gallerySection(),
    mineralsSection(),
    chemistrySection(),
    findSection(),
    confusionsSection(),
    fixesSection(),
    sourcesSection(),
    out.printHost));
  renderSystems();
  renderMinerals();
  renderPrint();
}

// ---------------------------------------------------------------- tab interface
export function mount(root, { params, setParams }) {
  ctx = { root, setParams };
  if (!readParams(params)) writeParams();
  build();
  return {
    show(p) {
      if (!readParams(p)) writeParams();
      renderSystems();
      renderMinerals();
    },
    relang() { build(); },
  };
}
