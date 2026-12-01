// Data of the crystal-systems tab: the seven systems, the six families, the
// 14 Bravais lattices, the 32 crystal classes (point groups), a gallery of
// forms, verified reference minerals and the corrections made to the course
// notes. Cell lengths in `cell` are illustrative, not measured: they are
// chosen so that the seven unit cells can be drawn side by side.

export const FAMILIES = [
  {
    id: 'triclinic',
    en: 'Triclinic',
    fr: 'Triclinique',
    systems: ['triclinic'],
    classes: 2,
    space: 2,
    lattices: 1,
    description: {
      en: 'Minimum symmetry: no rotation axis, at most a centre of inversion.',
      fr: 'Symétrie minimale : aucun axe de rotation, au plus un centre d’inversion.',
    },
    latticeSystem: { en: 'Triclinic', fr: 'Triclinique' },
  },
  {
    id: 'monoclinic',
    en: 'Monoclinic',
    fr: 'Monoclinique',
    systems: ['monoclinic'],
    classes: 3,
    space: 13,
    lattices: 2,
    description: {
      en: 'One 2-fold rotation axis (or one mirror plane): the b axis is unique.',
      fr: 'Un axe de rotation binaire (ou un plan miroir) : l’axe b est unique.',
    },
    latticeSystem: { en: 'Monoclinic', fr: 'Monoclinique' },
  },
  {
    id: 'orthorhombic',
    en: 'Orthorhombic',
    fr: 'Orthorhombique',
    systems: ['orthorhombic'],
    classes: 3,
    space: 59,
    lattices: 4,
    description: {
      en: 'Three mutually perpendicular 2-fold rotation axes (or one 2-fold axis and two mirrors).',
      fr: 'Trois axes de rotation binaires mutuellement perpendiculaires (ou un axe binaire et deux miroirs).',
    },
    latticeSystem: { en: 'Orthorhombic', fr: 'Orthorhombique' },
  },
  {
    id: 'tetragonal',
    en: 'Tetragonal',
    fr: 'Tétragonal',
    systems: ['tetragonal'],
    classes: 7,
    space: 68,
    lattices: 2,
    description: {
      en: 'One 4-fold rotation axis, along c.',
      fr: 'Un axe de rotation quaternaire, porté par c.',
    },
    latticeSystem: { en: 'Tetragonal', fr: 'Tétragonal' },
  },
  {
    id: 'hexagonal',
    en: 'Hexagonal',
    fr: 'Hexagonale',
    systems: ['trigonal', 'hexagonal'],
    classes: 12,
    space: 52,
    lattices: 2,
    description: {
      en: 'A 3-fold axis (trigonal) or a 6-fold axis (hexagonal); both share the hexagonal lattice, and the trigonal system can also use the rhombohedral setting.',
      fr: 'Un axe ternaire (trigonal) ou sénaire (hexagonal) ; les deux partagent le réseau hexagonal, et le système trigonal peut aussi s’écrire dans la maille rhomboédrique.',
    },
    latticeSystem: { en: 'Hexagonal and rhombohedral', fr: 'Hexagonal et rhomboédrique' },
  },
  {
    id: 'cubic',
    en: 'Cubic',
    fr: 'Cubique',
    systems: ['cubic'],
    classes: 5,
    space: 36,
    lattices: 3,
    description: {
      en: 'Maximum symmetry: four 3-fold axes and three 4-fold axes; the three cell lengths are equal and perpendicular.',
      fr: 'Symétrie maximale : quatre axes ternaires et trois axes quaternaires ; les trois longueurs de maille sont égales et perpendiculaires.',
    },
    latticeSystem: { en: 'Cubic (isometric)', fr: 'Cubique (isométrique)' },
  },
];

export const SYSTEMS = [
  {
    id: 'triclinic',
    en: 'Triclinic',
    fr: 'Triclinique',
    family: 'triclinic',
    latticeSystem: { en: 'Triclinic', fr: 'Triclinique' },
    intuition: {
      en: 'No equality and no right angle is imposed: the three lengths and the three angles are free. A crystal can still have a centre of inversion, but no rotation axis.',
      fr: 'Aucune égalité ni aucun angle droit n’est imposé : les trois longueurs et les trois angles sont libres. Un cristal peut néanmoins posséder un centre d’inversion, mais aucun axe de rotation.',
    },
    hmOrder: {
      en: 'One position only (1 or 1̄): there is no symmetry direction to order.',
      fr: 'Une seule position (1 ou 1̄) : il n’y a aucune direction de symétrie à ordonner.',
    },
    plate: 'triclinic-forms.png',
    cell: { a: 1, b: 0.82, c: 0.68, alpha: 78, beta: 74, gamma: 68 },
    constraints: {
      en: 'a ≠ b ≠ c; α ≠ β ≠ γ ≠ 90°',
      fr: 'a ≠ b ≠ c ; α ≠ β ≠ γ ≠ 90°',
    },
    symmetry: {
      en: 'No rotation; at most a centre of inversion',
      fr: 'Aucune rotation ; au plus un centre d’inversion',
    },
    lattices: ['P'],
    classes: ['1', '1bar'],
    space: 2,
    examples: ['kyanite', 'albite', 'anapaite'],
    look: {
      en: 'Faces in no special direction, no symmetry visible. Well-formed crystals are rare; kyanite and albite are examples.',
      fr: 'Des faces sans direction privilégiée, aucune symétrie visible. Les cristaux bien formés sont rares ; le disthène et l’albite en sont des exemples.',
    },
  },
  {
    id: 'monoclinic',
    en: 'Monoclinic',
    fr: 'Monoclinique',
    family: 'monoclinic',
    latticeSystem: { en: 'Monoclinic', fr: 'Monoclinique' },
    intuition: {
      en: 'A 180° rotation about b requires a and c to be perpendicular to b, so α = γ = 90°; the angle β between a and c remains free. This is the only system with a single slanted angle.',
      fr: 'Une rotation de 180° autour de b exige que a et c soient perpendiculaires à b, donc α = γ = 90° ; l’angle β entre a et c reste libre. C’est le seul système à un seul angle oblique.',
    },
    hmOrder: {
      en: 'One position, along b (the unique axis): 2, m or 2/m.',
      fr: 'Une position, le long de b (axe unique) : 2, m ou 2/m.',
    },
    plate: 'monoclinic-forms.png',
    cell: { a: 1, b: 0.8, c: 0.9, alpha: 90, beta: 115, gamma: 90 },
    constraints: {
      en: 'a ≠ b ≠ c; α = γ = 90°, β ≠ 90° (b is the unique axis)',
      fr: 'a ≠ b ≠ c ; α = γ = 90°, β ≠ 90° (b est l’axe unique)',
    },
    symmetry: {
      en: 'One 2-fold axis, or one mirror plane',
      fr: 'Un axe binaire, ou un plan miroir',
    },
    lattices: ['P', 'C'],
    classes: ['2', 'm', '2/m'],
    space: 13,
    examples: ['gypsum', 'orthoclase', 'augite', 'talc', 'heulandite'],
    look: {
      en: 'One direction of symmetry: tabular or prismatic crystals, often with a slanted end face. Gypsum, orthoclase and augite.',
      fr: 'Une seule direction de symétrie : cristaux tabulaires ou prismatiques, souvent avec une face terminale oblique. Gypse, orthose et augite.',
    },
  },
  {
    id: 'orthorhombic',
    en: 'Orthorhombic',
    fr: 'Orthorhombique',
    family: 'orthorhombic',
    latticeSystem: { en: 'Orthorhombic', fr: 'Orthorhombique' },
    intuition: {
      en: 'The monoclinic restriction is extended to the three directions: every angle is a right angle, while the three lengths stay free and unequal.',
      fr: 'La restriction monoclinique est étendue aux trois directions : tous les angles sont droits, tandis que les trois longueurs restent libres et inégales.',
    },
    hmOrder: {
      en: 'Three positions, along [100], [010] and [001] (a, b, c).',
      fr: 'Trois positions, le long de [100], [010] et [001] (a, b, c).',
    },
    plate: 'orthorhombic-forms.png',
    cell: { a: 1, b: 0.78, c: 0.92, alpha: 90, beta: 90, gamma: 90 },
    constraints: {
      en: 'a ≠ b ≠ c; α = β = γ = 90°',
      fr: 'a ≠ b ≠ c ; α = β = γ = 90°',
    },
    symmetry: {
      en: 'Three perpendicular 2-fold axes (or one 2-fold axis and two mirrors)',
      fr: 'Trois axes binaires perpendiculaires (ou un axe binaire et deux miroirs)',
    },
    lattices: ['P', 'C', 'I', 'F'],
    classes: ['222', 'mm2', 'mmm'],
    space: 59,
    examples: ['aragonite', 'topaz', 'barite', 'hemimorphite', 'goethite', 'variscite', 'bronzite', 'ferroselite'],
    look: {
      en: 'Three perpendicular symmetry directions: blocky or prismatic crystals with right-angled cross-sections. Aragonite, topaz, barite.',
      fr: 'Trois directions de symétrie perpendiculaires : cristaux massifs ou prismatiques à section droite. Aragonite, topaze, barytine.',
    },
  },
  {
    id: 'tetragonal',
    en: 'Tetragonal',
    fr: 'Tétragonal',
    family: 'tetragonal',
    latticeSystem: { en: 'Tetragonal', fr: 'Tétragonal' },
    intuition: {
      en: 'Two lengths are equal (a = b) and the third is free; the three angles are right angles. The 4-fold axis runs along c.',
      fr: 'Deux longueurs sont égales (a = b) et la troisième est libre ; les trois angles sont droits. L’axe quaternaire est porté par c.',
    },
    hmOrder: {
      en: 'Three positions: [001] (the 4-fold axis), then [100]/[010], then [110].',
      fr: 'Trois positions : [001] (l’axe quaternaire), puis [100]/[010], puis [110].',
    },
    plate: 'tetragonal-forms.png',
    cell: { a: 1, b: 1, c: 1.35, alpha: 90, beta: 90, gamma: 90 },
    constraints: {
      en: 'a = b ≠ c; α = β = γ = 90°',
      fr: 'a = b ≠ c ; α = β = γ = 90°',
    },
    symmetry: {
      en: 'One 4-fold axis (the c axis)',
      fr: 'Un axe quaternaire (l’axe c)',
    },
    lattices: ['P', 'I'],
    classes: ['4', '4bar', '4/m', '422', '4mm', '4bar2m', '4/mmm'],
    space: 68,
    examples: ['rutile', 'zircon', 'scheelite', 'leucite', 'chalcopyrite', 'vesuvianite'],
    look: {
      en: 'One 4-fold axis: square cross-sections, four-sided pyramids, or a prism capped by a four-sided pyramid. Rutile, zircon, scheelite.',
      fr: 'Un axe quaternaire : sections carrées, pyramides à quatre faces, ou prisme coiffé d’une pyramide à quatre faces. Rutile, zircon, scheelite.',
    },
  },
  {
    id: 'trigonal',
    en: 'Trigonal',
    fr: 'Trigonal',
    family: 'hexagonal',
    latticeSystem: { en: 'Hexagonal or rhombohedral setting', fr: 'Maille hexagonale ou rhomboédrique' },
    intuition: {
      en: 'The cell is hexagonal (a = b, α = β = 90°, γ = 120°) but the principal axis is 3-fold, not 6-fold. The same crystal can be described in a rhombohedral cell (a = b = c, α = β = γ ≠ 90°).',
      fr: 'La maille est hexagonale (a = b, α = β = 90°, γ = 120°) mais l’axe principal est ternaire, non sénaire. Le même cristal peut se décrire dans une maille rhomboédrique (a = b = c, α = β = γ ≠ 90°).',
    },
    hmOrder: {
      en: 'Three positions: [0001] (the 3-fold axis), then [10-10], then [11-20].',
      fr: 'Trois positions : [0001] (l’axe ternaire), puis [10-10], puis [11-20].',
    },
    plate: 'trigonal-forms.png',
    cell: { a: 1, b: 1, c: 1.25, alpha: 90, beta: 90, gamma: 120 },
    constraints: {
      en: 'Hexagonal setting: a = b ≠ c, α = β = 90°, γ = 120°. Rhombohedral setting: a = b = c, α = β = γ ≠ 90°',
      fr: 'Maille hexagonale : a = b ≠ c, α = β = 90°, γ = 120°. Maille rhomboédrique : a = b = c, α = β = γ ≠ 90°',
    },
    symmetry: {
      en: 'One 3-fold axis',
      fr: 'Un axe ternaire',
    },
    lattices: ['R', 'P (hexagonal setting)'],
    classes: ['3', '3bar', '32', '3m', '3barm'],
    space: 25,
    examples: ['quartz', 'calcite', 'corundum', 'hematite', 'ilmenite', 'dolomite', 'chalcedony'],
    look: {
      en: 'One 3-fold axis: triangular faces, three-sided pyramids or rhombohedra; six-sided prisms are common too. Quartz, calcite, corundum.',
      fr: 'Un axe ternaire : faces triangulaires, pyramides à trois faces ou rhomboèdres ; les prismes à six faces sont fréquents aussi. Quartz, calcite, corindon.',
    },
  },
  {
    id: 'hexagonal',
    en: 'Hexagonal',
    fr: 'Hexagonal',
    family: 'hexagonal',
    latticeSystem: { en: 'Hexagonal', fr: 'Hexagonal' },
    intuition: {
      en: 'Two lengths are equal (a = b) and γ = 120°; a and b lie in the plane perpendicular to c. The principal axis is 6-fold.',
      fr: 'Deux longueurs sont égales (a = b) et γ = 120° ; a et b sont dans le plan perpendiculaire à c. L’axe principal est sénaire.',
    },
    hmOrder: {
      en: 'Three positions: [0001] (the 6-fold axis), then [10-10], then [11-20].',
      fr: 'Trois positions : [0001] (l’axe sénaire), puis [10-10], puis [11-20].',
    },
    plate: 'hexagonal-forms.png',
    cell: { a: 1, b: 1, c: 1.25, alpha: 90, beta: 90, gamma: 120 },
    constraints: {
      en: 'a = b ≠ c; α = β = 90°, γ = 120°',
      fr: 'a = b ≠ c ; α = β = 90°, γ = 120°',
    },
    symmetry: {
      en: 'One 6-fold axis',
      fr: 'Un axe sénaire',
    },
    lattices: ['P'],
    classes: ['6', '6bar', '6/m', '622', '6mm', '6barm2', '6/mmm'],
    space: 27,
    examples: ['apatite', 'beryl'],
    look: {
      en: 'One 6-fold axis: six-sided prisms or pyramids, often with a flat basal face. Apatite, beryl.',
      fr: 'Un axe sénaire : prismes ou pyramides à six faces, souvent avec une face basale plane. Apatite, béryl.',
    },
  },
  {
    id: 'cubic',
    en: 'Cubic (isometric)',
    fr: 'Cubique (isométrique)',
    family: 'cubic',
    latticeSystem: { en: 'Cubic (isometric)', fr: 'Cubique (isométrique)' },
    intuition: {
      en: 'Three equal lengths and three right angles: the cell is a cube. The directions a, b and c are equivalent, and the four body diagonals are 3-fold axes.',
      fr: 'Trois longueurs égales et trois angles droits : la maille est un cube. Les directions a, b et c sont équivalentes, et les quatre diagonales du cube sont des axes ternaires.',
    },
    hmOrder: {
      en: 'Three positions: [111] (the four 3-fold axes), then [100] (the 4-fold or 2-fold axes), then [110].',
      fr: 'Trois positions : [111] (les quatre axes ternaires), puis [100] (les axes quaternaires ou binaires), puis [110].',
    },
    plate: 'cubic-forms.png',
    cell: { a: 1, b: 1, c: 1, alpha: 90, beta: 90, gamma: 90 },
    constraints: {
      en: 'a = b = c; α = β = γ = 90°',
      fr: 'a = b = c ; α = β = γ = 90°',
    },
    symmetry: {
      en: 'Four 3-fold axes (and three 4-fold axes)',
      fr: 'Quatre axes ternaires (et trois axes quaternaires)',
    },
    lattices: ['P', 'I', 'F'],
    classes: ['23', 'm3bar', '432', '4bar3m', 'm3barm'],
    space: 36,
    examples: ['pyrite', 'sphalerite', 'fluorite', 'diamond', 'halite', 'langbeinite', 'galena', 'almandine'],
    look: {
      en: 'Four 3-fold axes: cubes, octahedra, dodecahedra or combinations of these. Pyrite, fluorite, diamond.',
      fr: 'Quatre axes ternaires : cubes, octaèdres, dodécaèdres ou leurs combinaisons. Pyrite, fluorite, diamant.',
    },
  },
];

export const CLASSES = [
  // Triclinic
  { sys: 'triclinic', id: '1', hm: '1', schoen: 'C₁', en: 'Pedial', fr: 'Pédiale', what: { en: 'Identity only: no symmetry element besides the identity.', fr: 'Seulement l’identité : aucun élément de symétrie en dehors de l’identité.' } },
  { sys: 'triclinic', id: '1bar', hm: '1̄', schoen: 'Cᵢ', en: 'Pinacoidal', fr: 'Pinacoïdale', what: { en: 'One centre of inversion.', fr: 'Un centre d’inversion.' } },
  // Monoclinic
  { sys: 'monoclinic', id: '2', hm: '2', schoen: 'C₂', en: 'Sphenoidal', fr: 'Sphénoïdale', what: { en: 'One 2-fold rotation axis (180°).', fr: 'Un axe de rotation binaire (180°).' } },
  { sys: 'monoclinic', id: 'm', hm: 'm', schoen: 'Cₛ', en: 'Domatic', fr: 'Domatique', what: { en: 'One mirror plane.', fr: 'Un plan miroir.' } },
  { sys: 'monoclinic', id: '2/m', hm: '2/m', schoen: 'C₂ₕ', en: 'Prismatic', fr: 'Prismatique', what: { en: 'A 2-fold axis and a mirror plane perpendicular to it.', fr: 'Un axe binaire et un plan miroir perpendiculaire à cet axe.' } },
  // Orthorhombic
  { sys: 'orthorhombic', id: '222', hm: '222', schoen: 'D₂', en: 'Disphenoidal', fr: 'Disphénoïdale', what: { en: 'Three mutually perpendicular 2-fold axes.', fr: 'Trois axes binaires mutuellement perpendiculaires.' } },
  { sys: 'orthorhombic', id: 'mm2', hm: 'mm2', schoen: 'C₂ᵥ', en: 'Pyramidal', fr: 'Pyramidale', what: { en: 'One 2-fold axis and two mirror planes.', fr: 'Un axe binaire et deux plans miroirs.' } },
  { sys: 'orthorhombic', id: 'mmm', hm: 'mmm', schoen: 'D₂ₕ', en: 'Dipyramidal', fr: 'Dipyramidale', what: { en: 'Three 2-fold axes and three mirror planes, each perpendicular to an axis.', fr: 'Trois axes binaires et trois plans miroirs, chacun perpendiculaire à un axe.' } },
  // Tetragonal
  { sys: 'tetragonal', id: '4', hm: '4', schoen: 'C₄', en: 'Tetragonal pyramidal', fr: 'Pyramidale tétragonale', what: { en: 'One 4-fold rotation axis (90°).', fr: 'Un axe de rotation quaternaire (90°).' } },
  { sys: 'tetragonal', id: '4bar', hm: '4̄', schoen: 'S₄', en: 'Tetragonal disphenoidal', fr: 'Disphénoïdale tétragonale', what: { en: 'One 4-fold roto-inversion axis.', fr: 'Un axe de roto-inversion quaternaire.' } },
  { sys: 'tetragonal', id: '4/m', hm: '4/m', schoen: 'C₄ₕ', en: 'Tetragonal dipyramidal', fr: 'Dipyramidale tétragonale', what: { en: 'A 4-fold axis and a mirror plane perpendicular to it.', fr: 'Un axe quaternaire et un plan miroir perpendiculaire à cet axe.' } },
  { sys: 'tetragonal', id: '422', hm: '422', schoen: 'D₄', en: 'Tetragonal trapezohedral', fr: 'Trapézoédrique tétragonale', what: { en: 'A 4-fold axis and two 2-fold axes perpendicular to it.', fr: 'Un axe quaternaire et deux axes binaires perpendiculaires à l’axe quaternaire.' } },
  { sys: 'tetragonal', id: '4mm', hm: '4mm', schoen: 'C₄ᵥ', en: 'Ditetragonal pyramidal', fr: 'Pyramidale ditétragonale', what: { en: 'A 4-fold axis and two mirror planes.', fr: 'Un axe quaternaire et deux plans miroirs.' } },
  { sys: 'tetragonal', id: '4bar2m', hm: '4̄2m', schoen: 'D₂d', en: 'Tetragonal scalenohedral', fr: 'Scalénoédrique tétragonale', what: { en: 'A 4̄ axis, a 2-fold axis and a mirror plane.', fr: 'Un axe 4̄, un axe binaire et un plan miroir.' } },
  { sys: 'tetragonal', id: '4/mmm', hm: '4/mmm', schoen: 'D₄ₕ', en: 'Ditetragonal dipyramidal', fr: 'Dipyramidale ditétragonale', what: { en: 'A 4-fold axis, two 2-fold axes and three mirror planes.', fr: 'Un axe quaternaire, deux axes binaires et trois plans miroirs.' } },
  // Trigonal
  { sys: 'trigonal', id: '3', hm: '3', schoen: 'C₃', en: 'Trigonal pyramidal', fr: 'Pyramidale trigonale', what: { en: 'One 3-fold rotation axis (120°).', fr: 'Un axe de rotation ternaire (120°).' } },
  { sys: 'trigonal', id: '3bar', hm: '3̄', schoen: 'C₃ᵢ', en: 'Rhombohedral', fr: 'Rhomboédrique', what: { en: 'One 3-fold roto-inversion axis.', fr: 'Un axe de roto-inversion ternaire.' } },
  { sys: 'trigonal', id: '32', hm: '32', schoen: 'D₃', en: 'Trigonal trapezohedral', fr: 'Trapézoédrique trigonale', what: { en: 'A 3-fold axis and two 2-fold axes.', fr: 'Un axe ternaire et deux axes binaires.' } },
  { sys: 'trigonal', id: '3m', hm: '3m', schoen: 'C₃ᵥ', en: 'Ditrigonal pyramidal', fr: 'Pyramidale ditrigonale', what: { en: 'A 3-fold axis and two mirror planes.', fr: 'Un axe ternaire et deux plans miroirs.' } },
  { sys: 'trigonal', id: '3barm', hm: '3̄m', schoen: 'D₃d', en: 'Ditrigonal scalenohedral', fr: 'Scalénoédrique ditrigonale', what: { en: 'A 3̄ axis and two mirror planes.', fr: 'Un axe 3̄ et deux plans miroirs.' } },
  // Hexagonal
  { sys: 'hexagonal', id: '6', hm: '6', schoen: 'C₆', en: 'Hexagonal pyramidal', fr: 'Pyramidale hexagonale', what: { en: 'One 6-fold rotation axis (60°).', fr: 'Un axe de rotation sénaire (60°).' } },
  { sys: 'hexagonal', id: '6bar', hm: '6̄', schoen: 'C₃ₕ', en: 'Trigonal dipyramidal', fr: 'Dipyramidale trigonale', what: { en: 'One 6-fold roto-inversion axis.', fr: 'Un axe de roto-inversion sénaire.' } },
  { sys: 'hexagonal', id: '6/m', hm: '6/m', schoen: 'C₆ₕ', en: 'Hexagonal dipyramidal', fr: 'Dipyramidale hexagonale', what: { en: 'A 6-fold axis and a mirror plane perpendicular to it.', fr: 'Un axe sénaire et un plan miroir perpendiculaire à cet axe.' } },
  { sys: 'hexagonal', id: '622', hm: '622', schoen: 'D₆', en: 'Hexagonal trapezohedral', fr: 'Trapézoédrique hexagonale', what: { en: 'A 6-fold axis and two 2-fold axes.', fr: 'Un axe sénaire et deux axes binaires.' } },
  { sys: 'hexagonal', id: '6mm', hm: '6mm', schoen: 'C₆ᵥ', en: 'Dihexagonal pyramidal', fr: 'Pyramidale dihexagonale', what: { en: 'A 6-fold axis and two mirror planes.', fr: 'Un axe sénaire et deux plans miroirs.' } },
  { sys: 'hexagonal', id: '6barm2', hm: '6̄m2', schoen: 'D₃ₕ', en: 'Ditrigonal dipyramidal', fr: 'Dipyramidale ditrigonale', what: { en: 'A 6̄ axis, a 2-fold axis and a mirror plane.', fr: 'Un axe 6̄, un axe binaire et un plan miroir.' } },
  { sys: 'hexagonal', id: '6/mmm', hm: '6/mmm', schoen: 'D₆ₕ', en: 'Dihexagonal dipyramidal', fr: 'Dipyramidale dihexagonale', what: { en: 'A 6-fold axis, two 2-fold axes and three mirror planes.', fr: 'Un axe sénaire, deux axes binaires et trois plans miroirs.' } },
  // Cubic
  { sys: 'cubic', id: '23', hm: '23', schoen: 'T', en: 'Tetartoidal', fr: 'Tétartoïdale', what: { en: 'Four 3-fold axes.', fr: 'Quatre axes ternaires.' } },
  { sys: 'cubic', id: 'm3bar', hm: 'm3̄', schoen: 'Tₕ', en: 'Diploidal', fr: 'Diploïdale', what: { en: 'Four 3-fold axes and three mirror planes.', fr: 'Quatre axes ternaires et trois plans miroirs.' } },
  { sys: 'cubic', id: '432', hm: '432', schoen: 'O', en: 'Gyroidal', fr: 'Gyroïdale', what: { en: 'Four 3-fold axes and three 4-fold axes.', fr: 'Quatre axes ternaires et trois axes quaternaires.' } },
  { sys: 'cubic', id: '4bar3m', hm: '4̄3m', schoen: 'Td', en: 'Hextetrahedral', fr: 'Hexatétraédrique', what: { en: 'Four 3-fold axes, three 4̄ axes and six mirror planes.', fr: 'Quatre axes ternaires, trois axes 4̄ et six plans miroirs.' } },
  { sys: 'cubic', id: 'm3barm', hm: 'm3̄m', schoen: 'Oₕ', en: 'Hexoctahedral', fr: 'Hexoctaédrique', what: { en: 'Four 3-fold axes, three 4-fold axes, six 2-fold axes and nine mirror planes.', fr: 'Quatre axes ternaires, trois axes quaternaires, six axes binaires et neuf plans miroirs.' } },
];

// Forms and lattice hints for each of the 32 classes, from the course sheet
// and checked against the standard descriptions. The Pearson symbol is the
// lattice most often used by minerals of that class; it is indicative only:
// a point group does not impose one lattice (see the Bravais matrix).
export const CLASS_DETAILS = {
  'triclinic:1': {
    pearson: 'aP',
    forms: { en: 'pedion {hkl} (open form)', fr: 'pédion {hkl} (forme ouverte)' },
  },
  'triclinic:1bar': {
    pearson: 'aP',
    forms: { en: 'pinacoids {100}, {010}, {001}', fr: 'pinacoïdes {100}, {010}, {001}' },
  },
  'monoclinic:2': {
    pearson: 'mP',
    forms: { en: 'sphenoids {hkl}; prisms {hk0}; needles', fr: 'sphénoïdes {hkl} ; prismes {hk0} ; aiguilles' },
  },
  'monoclinic:m': {
    pearson: 'mP',
    forms: { en: 'pinacoids {100}, {010}, {001}; domes {h0l}', fr: 'pinacoïdes {100}, {010}, {001} ; dômes {h0l}' },
  },
  'monoclinic:2/m': {
    pearson: 'mP',
    forms: { en: 'pinacoids {100}, {010}, {001}; prisms {0kl}, {hk0}', fr: 'pinacoïdes {100}, {010}, {001} ; prismes {0kl}, {hk0}' },
  },
  'orthorhombic:222': {
    pearson: 'oP',
    forms: { en: 'disphenoids {hkl}; prisms {hk0}; pinacoids {100}, {010}, {001}', fr: 'disphénoïdes {hkl} ; prismes {hk0} ; pinacoïdes {100}, {010}, {001}' },
  },
  'orthorhombic:mm2': {
    pearson: 'oP',
    forms: { en: 'pyramids {hkl}; domes {0kl}, {h0l}; prisms {hk0}; pinacoids {100}, {010}, {001}', fr: 'pyramides {hkl} ; dômes {0kl}, {h0l} ; prismes {hk0} ; pinacoïdes {100}, {010}, {001}' },
  },
  'orthorhombic:mmm': {
    pearson: 'oP',
    forms: { en: 'dipyramids {hkl}; prisms {0kl}, {h0l}, {hk0}; pinacoids {100}, {010}, {001}', fr: 'dipyramides {hkl} ; prismes {0kl}, {h0l}, {hk0} ; pinacoïdes {100}, {010}, {001}' },
  },
  'tetragonal:4': {
    pearson: 'tP',
    forms: { en: 'pyramids {hkl}; prisms {100}, {110}; pinacoid {001}', fr: 'pyramides {hkl} ; prismes {100}, {110} ; pinacoïde {001}' },
  },
  'tetragonal:4bar': {
    pearson: 'tP',
    forms: { en: 'tetragonal disphenoids {hkl}; prisms {100}, {110}; pinacoid {001}', fr: 'disphénoïdes tétragonaux {hkl} ; prismes {100}, {110} ; pinacoïde {001}' },
  },
  'tetragonal:4/m': {
    pearson: 'tP',
    forms: { en: 'dipyramids {hkl}; prisms {100}, {110}; pinacoid {001}', fr: 'dipyramides {hkl} ; prismes {100}, {110} ; pinacoïde {001}' },
  },
  'tetragonal:422': {
    pearson: 'tP',
    forms: { en: 'trapezohedra {hkl}; prisms {100}, {110}', fr: 'trapézoèdres {hkl} ; prismes {100}, {110}' },
  },
  'tetragonal:4mm': {
    pearson: 'tP',
    forms: { en: 'pyramids {hkl}, {101}; prisms {100}, {110}', fr: 'pyramides {hkl}, {101} ; prismes {100}, {110}' },
  },
  'tetragonal:4bar2m': {
    pearson: 'tP',
    forms: { en: 'scalenohedra {101}; prisms {100}, {110}', fr: 'scalénoèdres {101} ; prismes {100}, {110}' },
  },
  'tetragonal:4/mmm': {
    pearson: 'tP',
    forms: { en: 'prisms {100}, {110}; dipyramids {101}, {111}', fr: 'prismes {100}, {110} ; dipyramides {101}, {111}' },
  },
  'trigonal:3': {
    pearson: 'hP',
    forms: { en: 'trigonal pyramids {hkl}; prisms {10-10}', fr: 'pyramides trigonales {hkl} ; prismes {10-10}' },
  },
  'trigonal:3bar': {
    pearson: 'hR',
    forms: { en: 'rhombohedra {10-11}', fr: 'rhomboèdres {10-11}' },
  },
  'trigonal:32': {
    pearson: 'hP',
    forms: { en: 'trigonal trapezohedra {hkl}; prisms {10-10}; rhombohedra {10-11}', fr: 'trapézoèdres trigonaux {hkl} ; prismes {10-10} ; rhomboèdres {10-11}' },
  },
  'trigonal:3m': {
    pearson: 'hP',
    forms: { en: 'trigonal pyramids {10-11}; prisms {10-10}', fr: 'pyramides trigonales {10-11} ; prismes {10-10}' },
  },
  'trigonal:3barm': {
    pearson: 'hR',
    forms: { en: 'rhombohedra {10-11}; scalenohedra {21-31}', fr: 'rhomboèdres {10-11} ; scalénoèdres {21-31}' },
  },
  'hexagonal:6': {
    pearson: 'hP',
    forms: { en: 'hexagonal pyramids {hkl}; prisms {10-10}', fr: 'pyramides hexagonales {hkl} ; prismes {10-10}' },
  },
  'hexagonal:6bar': {
    pearson: 'hP',
    forms: { en: 'trigonal dipyramids {10-11}; prisms {10-10}', fr: 'dipyramides trigonales {10-11} ; prismes {10-10}' },
  },
  'hexagonal:6/m': {
    pearson: 'hP',
    forms: { en: 'prisms {10-10}; dipyramids {10-11}', fr: 'prismes {10-10} ; dipyramides {10-11}' },
  },
  'hexagonal:622': {
    pearson: 'hP',
    forms: { en: 'hexagonal trapezohedra {10-11}; prisms {10-10}', fr: 'trapézoèdres hexagonaux {10-11} ; prismes {10-10}' },
  },
  'hexagonal:6mm': {
    pearson: 'hP',
    forms: { en: 'hexagonal pyramids {10-11}; prisms {10-10}', fr: 'pyramides hexagonales {10-11} ; prismes {10-10}' },
  },
  'hexagonal:6barm2': {
    pearson: 'hP',
    forms: { en: 'ditrigonal dipyramids {10-11}; prisms {10-10}', fr: 'dipyramides ditrigonales {10-11} ; prismes {10-10}' },
  },
  'hexagonal:6/mmm': {
    pearson: 'hP',
    forms: { en: 'hexagonal bipyramids {11-21}; prisms {10-10}', fr: 'bipyramides hexagonales {11-21} ; prismes {10-10}' },
  },
  'cubic:23': {
    pearson: 'cP',
    forms: { en: 'tetrahedra {111}', fr: 'tétraèdres {111}' },
  },
  'cubic:m3bar': {
    pearson: 'cP',
    forms: { en: 'cubes {100}; diploids {321}', fr: 'cubes {100} ; diploïdes {321}' },
  },
  'cubic:432': {
    pearson: 'cP',
    forms: { en: 'cubes {100}; octahedra {111}', fr: 'cubes {100} ; octaèdres {111}' },
  },
  'cubic:4bar3m': {
    pearson: 'cF',
    forms: { en: 'tetrahedra {111}; dodecahedra {110}; hextetrahedra {hkl}', fr: 'tétraèdres {111} ; dodécaèdres {110} ; hexatétraèdres {hkl}' },
  },
  'cubic:m3barm': {
    pearson: 'cF',
    forms: { en: 'cubes {100}; octahedra {111}; dodecahedra {110}', fr: 'cubes {100} ; octaèdres {111} ; dodécaèdres {110}' },
  },
};

export const FORMS = [
  {
    id: 'cube',
    index: '{100}',
    en: 'Cube',
    fr: 'Cube',
    body: {
      en: 'Six square faces, all equivalent in the cubic system. A cube is the typical habit of halite, fluorite and pyrite.',
      fr: 'Six faces carrées, toutes équivalentes dans le système cubique. Le cube est l’habit typique de la halite, de la fluorite et de la pyrite.',
    },
  },
  {
    id: 'octahedron',
    index: '{111}',
    en: 'Octahedron',
    fr: 'Octaèdre',
    body: {
      en: 'Eight equilateral triangles. In the cubic system it is the form of diamond and fluorite; in the tetragonal system the same indices give a four-sided dipyramid.',
      fr: 'Huit triangles équilatéraux. Dans le système cubique, c’est la forme du diamant et de la fluorite ; dans le système tétragonal, les mêmes indices donnent une dipyramide à quatre faces.',
    },
  },
  {
    id: 'prism',
    index: '{10-10}',
    en: 'Hexagonal prism',
    fr: 'Prisme hexagonal',
    body: {
      en: 'Six rectangular faces parallel to the c axis. Quartz, beryl and apatite commonly show it, often capped by a pyramid or a flat basal face.',
      fr: 'Six faces rectangulaires parallèles à l’axe c. Le quartz, le béryl et l’apatite le montrent souvent, coiffé d’une pyramide ou d’une face basale plane.',
    },
  },
  {
    id: 'rhombohedron',
    index: '{10-11}',
    en: 'Rhombohedron',
    fr: 'Rhomboèdre',
    body: {
      en: 'Six rhombic faces. Calcite and dolomite cleave into it; the angle between its faces is close to 75° or 105°, which is why calcite is said to have a rhombohedral cleavage.',
      fr: 'Six faces en losange. La calcite et la dolomite s’y clivent ; l’angle entre ses faces vaut environ 75° ou 105°, d’où le clivage rhomboédrique de la calcite.',
    },
  },
];

// The 14 Bravais lattices. `example` is a mineral of the tab whose space group
// uses that lattice; some lattices have no common example here and say so.
export const BRAVAIS = [
  { id: 'aP', sys: 'triclinic', centring: 'P', symbol: 'aP', example: 'kyanite' },
  { id: 'mP', sys: 'monoclinic', centring: 'P', symbol: 'mP', example: null },
  { id: 'mC', sys: 'monoclinic', centring: 'C', symbol: 'mC (mS)', example: 'orthoclase' },
  { id: 'oP', sys: 'orthorhombic', centring: 'P', symbol: 'oP', example: 'aragonite' },
  { id: 'oC', sys: 'orthorhombic', centring: 'C', symbol: 'oC (oS)', example: null },
  { id: 'oI', sys: 'orthorhombic', centring: 'I', symbol: 'oI', example: 'hemimorphite' },
  { id: 'oF', sys: 'orthorhombic', centring: 'F', symbol: 'oF', example: null },
  { id: 'tP', sys: 'tetragonal', centring: 'P', symbol: 'tP', example: 'rutile' },
  { id: 'tI', sys: 'tetragonal', centring: 'I', symbol: 'tI', example: 'zircon' },
  { id: 'hP', sys: 'hexagonal', centring: 'P', symbol: 'hP', example: 'apatite' },
  { id: 'hR', sys: 'trigonal', centring: 'R', symbol: 'hR', example: 'calcite' },
  { id: 'cP', sys: 'cubic', centring: 'P', symbol: 'cP', example: 'pyrite' },
  { id: 'cI', sys: 'cubic', centring: 'I', symbol: 'cI', example: null },
  { id: 'cF', sys: 'cubic', centring: 'F', symbol: 'cF', example: 'fluorite' },
];

export const CENTRING = {
  P: { en: 'primitive: one lattice point per cell', fr: 'primitif : un nœud par maille' },
  C: { en: 'base-centred: two lattice points, one at the centre of the C face', fr: 'centré sur une base : deux nœuds, un au centre de la face C' },
  I: { en: 'body-centred: two lattice points, one at the centre of the cell', fr: 'centré : deux nœuds, un au centre de la maille' },
  F: { en: 'face-centred: four lattice points, one at the centre of each face', fr: 'à faces centrées : quatre nœuds, un au centre de chaque face' },
  R: { en: 'rhombohedral centring: three lattice points, on the body diagonal', fr: 'centrage rhomboédrique : trois nœuds, sur la diagonale du corps' },
};

// Which centrings exist in each crystal system, from the course sheet's
// "Systèmes Cristallins et Réseaux de Bravais associés" table. The trigonal
// system has no lattice of its own: it uses the hexagonal cell (P) or the
// rhombohedral cell (R).
export const BRAVAIS_MATRIX = [
  { sys: 'triclinic', centrings: ['P'] },
  { sys: 'monoclinic', centrings: ['P', 'C'] },
  { sys: 'orthorhombic', centrings: ['P', 'C', 'I', 'F'] },
  { sys: 'tetragonal', centrings: ['P', 'I'] },
  { sys: 'trigonal', centrings: ['P', 'R'] },
  { sys: 'hexagonal', centrings: ['P'] },
  { sys: 'cubic', centrings: ['P', 'I', 'F'] },
];

export const MATRIX_CENTRINGS = ['P', 'C', 'I', 'F', 'R'];

// Chemical classes used by the reference-mineral table of the course sheet.
export const CHEM = {
  native: { en: 'Native element', fr: 'Élément natif' },
  sulfide: { en: 'Sulfide', fr: 'Sulfure' },
  halide: { en: 'Halide', fr: 'Halogénure' },
  oxide: { en: 'Oxide / hydroxide', fr: 'Oxyde / hydroxyde' },
  carbonate: { en: 'Carbonate', fr: 'Carbonate' },
  sulfate: { en: 'Sulfate', fr: 'Sulfate' },
  phosphate: { en: 'Phosphate', fr: 'Phosphate' },
  neso: { en: 'Silicate (nesosilicate)', fr: 'Silicate (nésosilicate)' },
  soro: { en: 'Silicate (sorosilicate)', fr: 'Silicate (sorosilicate)' },
  ino: { en: 'Silicate (inosilicate)', fr: 'Silicate (inosilicate)' },
  phyllo: { en: 'Silicate (phyllosilicate)', fr: 'Silicate (phyllosilicate)' },
  tecto: { en: 'Silicate (tectosilicate)', fr: 'Silicate (tectosilicate)' },
  glass: { en: 'Natural glass', fr: 'Verre naturel' },
  mineraloid: { en: 'Mineraloid', fr: 'Minéraloïde' },
};

// Amorphous solids of the course sheet: they have no crystal system, no unit
// cell and no space group. Kept apart from MINERALS, which lists crystals.
export const AMORPHOUS = [
  {
    id: 'obsidian', en: 'Obsidian', fr: 'Obsidienne', formula: 'SiO₂ + impurities', chem: 'glass',
    forms: { en: 'Vitreous mass, conchoidal fracture', fr: 'Masse vitreuse, cassure conchoïdale' },
    cleavage: { en: 'none; conchoidal fracture', fr: 'aucun ; cassure conchoïdale' },
    hardness: '5-6', density: '2.3-2.6',
    fluor: { en: 'not documented', fr: 'non documentée' },
    origin: {
      en: 'Volcanic: rapid cooling of silica-rich (rhyolitic) lava at flow margins, domes or dykes.',
      fr: 'Volcanique : refroidissement rapide d’une lave riche en silice (rhyolitique) en bordure de coulée, en dôme ou en dyke.',
    },
    src: 'obsidian',
  },
  {
    id: 'opal', en: 'Opal', fr: 'Opale', formula: 'SiO₂·nH₂O', chem: 'mineraloid',
    forms: { en: 'Amorphous mass, botryoidal or earthy', fr: 'Masse amorphe, botryoïdale ou terreuse' },
    cleavage: { en: 'none; conchoidal fracture', fr: 'aucun ; cassure conchoïdale' },
    hardness: '5.5-6.5', density: '1.9-2.3',
    fluor: { en: 'variable (inert to green)', fr: 'variable (inerte à verte)' },
    origin: {
      en: 'Low-temperature deposition in fissures and cavities, often with limonite, sandstone or basalt; also hot springs.',
      fr: 'Dépôt à basse température dans des fissures et cavités, souvent avec limonite, grès ou basalte ; aussi sources chaudes.',
    },
    src: 'opal',
  },
  {
    id: 'mossopal', en: 'Moss opal', fr: 'Opale mousse', formula: 'SiO₂·nH₂O + impurities', chem: 'mineraloid',
    forms: { en: 'Amorphous mass with dark dendritic inclusions', fr: 'Masse amorphe à inclusions dendritiques sombres' },
    cleavage: { en: 'none; conchoidal fracture', fr: 'aucun ; cassure conchoïdale' },
    hardness: '5.5-6.5', density: '1.9-2.2',
    fluor: { en: 'variable', fr: 'variable' },
    origin: {
      en: 'Sedimentary: silica deposited with impurities (moss-like dendrites), as in Australian opal fields.',
      fr: 'Sédimentaire : silice déposée avec des impuretés (dendrites en mousse), comme dans les gisements d’opale australiens.',
    },
    src: 'opal',
  },
];

export const CONFUSIONS = [
  {
    en: '“Isometric” is not a separate system.',
    fr: '« Isométrique » n’est pas un système à part.',
    body: {
      en: 'Isometric is an older synonym of cubic: the three axes are equal and perpendicular, so the cell is a cube. The seven systems are triclinic, monoclinic, orthorhombic, tetragonal, trigonal, hexagonal and cubic.',
      fr: 'Isométrique est un ancien synonyme de cubique : les trois axes sont égaux et perpendiculaires, donc la maille est un cube. Les sept systèmes sont triclinique, monoclinique, orthorhombique, tétragonal, trigonal, hexagonal et cubique.',
    },
    src: ['sys'],
  },
  {
    en: 'Six crystal families, seven crystal systems.',
    fr: 'Six familles cristallines, sept systèmes cristallins.',
    body: {
      en: 'The hexagonal family contains two systems: trigonal (a 3-fold axis) and hexagonal (a 6-fold axis). It has 12 point groups (5 + 7), 52 space groups (25 + 27) and two lattices, hP and hR. All other families contain a single system.',
      fr: 'La famille hexagonale contient deux systèmes : trigonal (axe ternaire) et hexagonal (axe sénaire). Elle compte 12 groupes ponctuels (5 + 7), 52 groupes d’espace (25 + 27) et deux réseaux, hP et hR. Les autres familles ne contiennent qu’un seul système.',
    },
    src: ['sys', 'point', 'bravais'],
  },
  {
    en: 'Rhombohedral is a lattice setting, not a seventh system.',
    fr: 'Rhomboédrique est une maille, pas un septième système.',
    body: {
      en: 'The rhombohedral lattice (symbol R) is one of the 14 Bravais lattices. A trigonal crystal can be described in a rhombohedral cell (a = b = c, α = β = γ ≠ 90°) or in a hexagonal cell (a = b, γ = 120°); both describe the same crystal. Some older texts call “rhombohedral” a system; the usual count keeps seven systems.',
      fr: 'Le réseau rhomboédrique (symbole R) est l’un des 14 réseaux de Bravais. Un cristal trigonal peut se décrire dans une maille rhomboédrique (a = b = c, α = β = γ ≠ 90°) ou dans une maille hexagonale (a = b, γ = 120°) ; les deux décrivent le même cristal. Des textes anciens font de « rhomboédrique » un système ; le décompte usuel garde sept systèmes.',
    },
    src: ['sys', 'bravais'],
  },
  {
    en: 'A Bravais lattice is not the full crystal structure.',
    fr: 'Un réseau de Bravais n’est pas la structure complète.',
    body: {
      en: 'The lattice is the periodic array of points; the structure is the lattice plus the basis (the atoms or ions attached to each point). Two crystals with the same lattice, such as halite and galena, have different structures because their basis differs.',
      fr: 'Le réseau est l’ensemble périodique de nœuds ; la structure est le réseau plus le motif (les atomes ou ions attachés à chaque nœud). Deux cristaux de même réseau, comme la halite et la galène, ont des structures différentes parce que leur motif diffère.',
    },
    src: ['struct', 'bravais'],
  },
  {
    en: '32 point groups, 230 space groups.',
    fr: '32 groupes ponctuels, 230 groupes d’espace.',
    body: {
      en: 'The 32 crystal classes are the point groups: they describe the symmetry of a crystal as seen from outside, around a point. The 230 space groups add the translations, screw axes and glide planes that repeat the pattern through space. A mineral page usually gives the space group, written in Hermann–Mauguin notation.',
      fr: 'Les 32 classes cristallines sont les groupes ponctuels : ils décrivent la symétrie du cristal vue de l’extérieur, autour d’un point. Les 230 groupes d’espace ajoutent les translations, les axes hélicoïdaux et les plans de glissement qui répètent le motif dans l’espace. Une fiche minéralogique donne généralement le groupe d’espace, en notation Hermann–Mauguin.',
    },
    src: ['point', 'sys'],
  },
  {
    en: 'Habit is not proof of the system.',
    fr: 'L’habit ne prouve pas le système.',
    body: {
      en: 'Leucite forms pseudocubic icositetrahedra but is tetragonal; aragonite twins can look hexagonal; gypsum twins look like a swallow tail. The system is read from the symmetry of the faces (or from X-ray diffraction), not from the overall shape alone.',
      fr: 'La leucite forme des icositétraèdres pseudocubiques mais elle est tétragonale ; les macles de l’aragonite peuvent sembler hexagonales ; celles du gypse dessinent une queue d’aronde. Le système se lit sur la symétrie des faces (ou par diffraction des rayons X), pas sur la seule forme générale.',
    },
    src: ['leucite', 'aragonite', 'gypsum'],
  },
  {
    en: 'Amorphous solids have no crystal system.',
    fr: 'Les solides amorphes n’ont pas de système cristallin.',
    body: {
      en: 'Opal, obsidian and glass lack long-range order: there is no unit cell to describe, so no crystal system, no Bravais lattice and no space group. A crystal needs a pattern that repeats periodically in three dimensions.',
      fr: 'L’opale, l’obsidienne et le verre n’ont pas d’ordre à longue distance : il n’y a pas de maille à décrire, donc pas de système cristallin, pas de réseau de Bravais ni de groupe d’espace. Un cristal suppose un motif qui se répète périodiquement dans les trois dimensions.',
    },
    src: ['struct'],
  },
  {
    en: 'A point group does not fix one lattice.',
    fr: 'Un groupe ponctuel n’impose pas un réseau unique.',
    body: {
      en: 'The Pearson symbol quoted for a class is the lattice most often met in that class, not a consequence of the point group. The same class can occur with different lattices; the Bravais matrix shows which centrings exist in each system.',
      fr: 'Le symbole de Pearson cité pour une classe est le réseau le plus souvent rencontré dans cette classe, pas une conséquence du groupe ponctuel. Une même classe peut apparaître avec des réseaux différents ; la matrice de Bravais montre quels centrages existent dans chaque système.',
    },
    src: ['point', 'bravais', 'iucr'],
  },
];

export const MINERALS = [
  {
    id: 'albite', en: 'Albite', fr: 'Albite', formula: 'NaAlSi₃O₈', sys: 'triclinic', cls: '1̄', space: 'C1̄',
    forms: { en: 'Tabular crystals, polysynthetic twinning', fr: 'Cristaux tabulaires, macles polysynthétiques' },
    cleavage: { en: '{001} perfect, {010} good', fr: '{001} parfait, {010} bon' }, src: 'albite',
  },
  {
    id: 'kyanite', en: 'Kyanite', fr: 'Disthène', formula: 'Al₂SiO₅', sys: 'triclinic', cls: '1̄', space: 'P1̄',
    forms: { en: 'Bladed, elongated crystals', fr: 'Cristaux lamellaires, allongés' },
    cleavage: { en: '{100} perfect, {010} good', fr: '{100} parfait, {010} bon' }, src: 'kyanite',
  },
  {
    id: 'gypsum', en: 'Gypsum', fr: 'Gypse', formula: 'CaSO₄·2H₂O', sys: 'monoclinic', cls: '2/m', space: 'I2/a',
    forms: { en: 'Tabular or prismatic, swallow-tail twins', fr: 'Tabulaires ou prismatiques, macles en queue d’aronde' },
    cleavage: { en: '{010} perfect', fr: '{010} parfait' }, src: 'gypsum',
    chem: 'sulfate', hardness: '2', density: '2.31-2.33',
    fluor: { en: 'pale blue, sometimes', fr: 'bleu pâle, parfois' },
    origin: {
      en: 'Sedimentary evaporites; also by hydration of anhydrite. Gypsum dehydrates to bassanite or anhydrite on heating.',
      fr: 'Évaporites sédimentaires ; aussi par hydratation de l’anhydrite. Le gypse se déshydrate en bassanite ou anhydrite au chauffage.',
    },
  },
  {
    id: 'orthoclase', en: 'Orthoclase', fr: 'Orthose', formula: 'KAlSi₃O₈', sys: 'monoclinic', cls: '2/m', space: 'C2/m',
    forms: { en: 'Tabular, Carlsbad twinning', fr: 'Tabulaire, macle de Carlsbad' },
    cleavage: { en: '{001} and {010} perfect', fr: '{001} et {010} parfaits' }, src: 'orthoclase',
    chem: 'tecto', hardness: '6', density: '2.54-2.57',
    fluor: { en: 'red-orange, variable', fr: 'rouge-orangé, variable' },
    origin: {
      en: 'Magmatic: crystallises in felsic rocks (granite, syenite) from potassium-rich magma; also in pegmatites.',
      fr: 'Magmatique : cristallise dans les roches felsiques (granite, syénite) à partir d’un magma riche en potassium ; aussi dans les pegmatites.',
    },
  },
  {
    id: 'augite', en: 'Augite', fr: 'Augite', formula: '(Ca,Na)(Mg,Fe,Al)(Si,Al)₂O₆', sys: 'monoclinic', cls: '2/m', space: 'C2/c',
    forms: { en: 'Short prismatic crystals, granular masses', fr: 'Cristaux prismatiques courts, masses grenues' },
    cleavage: { en: '{110} good', fr: '{110} bon' }, src: 'augite',
    chem: 'ino', hardness: '5-6', density: '3.2-3.5',
    fluor: { en: 'none', fr: 'aucune' },
    origin: {
      en: 'Magmatic: crystallises in mafic and volcanic rocks (basalt, gabbro, andesite) from rapid cooling of magma.',
      fr: 'Magmatique : cristallise dans les roches mafiques et volcaniques (basalte, gabbro, andésite) par refroidissement rapide du magma.',
    },
  },
  {
    id: 'aragonite', en: 'Aragonite', fr: 'Aragonite', formula: 'CaCO₃', sys: 'orthorhombic', cls: 'mmm', space: 'Pnma',
    forms: { en: 'Acicular, pseudo-hexagonal twins', fr: 'Aciculaires, macles pseudo-hexagonales' },
    cleavage: { en: '{010} distinct', fr: '{010} distinct' }, src: 'aragonite',
    chem: 'carbonate', hardness: '3.5-4', density: '2.93-2.95',
    fluor: { en: 'blue-white, variable', fr: 'bleu-blanc, variable' },
    origin: {
      en: 'Sedimentary and hydrothermal, often in hot marine waters (travertine); metastable and slowly transforms into calcite.',
      fr: 'Sédimentaire et hydrothermale, souvent en eaux marines chaudes (travertin) ; métastable, elle se transforme lentement en calcite.',
    },
  },
  {
    id: 'topaz', en: 'Topaz', fr: 'Topaze', formula: 'Al₂SiO₄(F,OH)₂', sys: 'orthorhombic', cls: 'mmm', space: 'Pbnm',
    forms: { en: 'Prismatic, chisel-shaped terminations', fr: 'Prismatiques, terminaisons en biseau' },
    cleavage: { en: '{001} perfect', fr: '{001} parfait' }, src: 'topaz',
    chem: 'neso', hardness: '8', density: '3.49-3.57',
    fluor: { en: 'golden yellow, common', fr: 'jaune doré, fréquente' },
    origin: {
      en: 'Granitic pegmatites and vapour cavities in rhyolite; also an accessory mineral of felsic igneous and hydrothermally altered rocks.',
      fr: 'Pegmatites granitiques et cavités à vapeur des rhyolites ; aussi minéral accessoire des roches ignées felsiques et des roches altérées hydrothermalement.',
    },
  },
  {
    id: 'barite', en: 'Barite', fr: 'Barytine', formula: 'BaSO₄', sys: 'orthorhombic', cls: 'mmm', space: 'Pnma',
    forms: { en: 'Tabular, prismatic, rose-like aggregates', fr: 'Tabulaires, prismatiques, agrégats en rosette' },
    cleavage: { en: '{001} perfect', fr: '{001} parfait' }, src: 'barite',
  },
  {
    id: 'hemimorphite', en: 'Hemimorphite', fr: 'Hémimorphite', formula: 'Zn₄Si₂O₇(OH)₂·H₂O', sys: 'orthorhombic', cls: 'mm2', space: 'Imm2',
    forms: { en: 'Hemimorphic crystals, coxcomb aggregates', fr: 'Cristaux hémimorphes, agrégats en crête de coq' },
    cleavage: { en: '{110} perfect', fr: '{110} parfait' }, src: 'hemimorphite',
  },
  {
    id: 'rutile', en: 'Rutile', fr: 'Rutile', formula: 'TiO₂', sys: 'tetragonal', cls: '4/mmm', space: 'P4₂/mnm',
    forms: { en: 'Prismatic, acicular, twinning on {011}', fr: 'Prismatiques, aciculaires, macles sur {011}' },
    cleavage: { en: '{110} good', fr: '{110} bon' }, src: 'rutile',
  },
  {
    id: 'zircon', en: 'Zircon', fr: 'Zircon', formula: 'ZrSiO₄', sys: 'tetragonal', cls: '4/mmm', space: 'I4₁/amd',
    forms: { en: 'Prismatic to tabular crystals', fr: 'Cristaux prismatiques à tabulaires' },
    cleavage: { en: '{110} indistinct', fr: '{110} indistinct' }, src: 'zircon',
  },
  {
    id: 'scheelite', en: 'Scheelite', fr: 'Schéelite', formula: 'CaWO₄', sys: 'tetragonal', cls: '4/m', space: 'I4₁/a',
    forms: { en: 'Dipyramidal pseudo-octahedra', fr: 'Pseudo-octaèdres dipyramidaux' },
    cleavage: { en: '{101} distinct', fr: '{101} distinct' }, src: 'scheelite',
  },
  {
    id: 'leucite', en: 'Leucite', fr: 'Leucite', formula: 'KAlSi₂O₆', sys: 'tetragonal', cls: '4/m', space: 'I4₁/a',
    forms: { en: 'Pseudocubic icositetrahedra', fr: 'Icositétraèdres pseudocubiques' },
    cleavage: { en: 'indistinct', fr: 'indistinct' }, src: 'leucite',
    chem: 'tecto', hardness: '5.5-6', density: '2.45-2.50',
    fluor: { en: 'none', fr: 'aucune' },
    origin: {
      en: 'Magmatic: crystallises in potassium-rich lavas (leucitite, phonolite).',
      fr: 'Magmatique : cristallise dans les laves riches en potassium (leucitite, phonolite).',
    },
  },
  {
    id: 'chalcopyrite', en: 'Chalcopyrite', fr: 'Chalcopyrite', formula: 'CuFeS₂', sys: 'tetragonal', cls: '4̄2m', space: 'I4̄2d',
    forms: { en: 'Disphenoids, massive', fr: 'Disphénoïdes, massif' },
    cleavage: { en: '{011} distinct', fr: '{011} distinct' }, src: 'chalcopyrite',
  },
  {
    id: 'quartz', en: 'Quartz', fr: 'Quartz', formula: 'SiO₂', sys: 'trigonal', cls: '32', space: 'P3₂21 (or P3₁21)',
    forms: { en: 'Six-sided prism capped by a pyramid', fr: 'Prisme à six faces coiffé d’une pyramide' },
    cleavage: { en: 'none; conchoidal fracture', fr: 'aucun ; cassure conchoïdale' }, src: 'quartz',
    chem: 'tecto', hardness: '7', density: '2.65',
    fluor: { en: 'variable, often absent', fr: 'variable, souvent absente' },
    origin: {
      en: 'Magmatic (granite, pegmatite), sedimentary (sand, sandstone) and hydrothermal (veins); also common in metamorphic rocks.',
      fr: 'Magmatique (granite, pegmatite), sédimentaire (sable, grès) et hydrothermale (filons) ; aussi courante dans les roches métamorphiques.',
    },
  },
  {
    id: 'calcite', en: 'Calcite', fr: 'Calcite', formula: 'CaCO₃', sys: 'trigonal', cls: '3̄m', space: 'R3̄c',
    forms: { en: 'Rhombohedra and scalenohedra', fr: 'Rhomboèdres et scalénoèdres' },
    cleavage: { en: '{10-11} perfect', fr: '{10-11} parfait' }, src: 'calcite',
    chem: 'carbonate', hardness: '3', density: '2.71',
    fluor: { en: 'red-orange, common', fr: 'rouge-orangé, fréquente' },
    origin: {
      en: 'Sedimentary (limestone, travertine), hydrothermal (veins) and metamorphic (recrystallised marble).',
      fr: 'Sédimentaire (calcaire, travertin), hydrothermale (filons) et métamorphique (marbres recristallisés).',
    },
  },
  {
    id: 'corundum', en: 'Corundum', fr: 'Corindon', formula: 'Al₂O₃', sys: 'trigonal', cls: '3̄m', space: 'R3̄c',
    forms: { en: 'Steep bipyramids, tabular or prismatic', fr: 'Bipyramides aiguës, tabulaires ou prismatiques' },
    cleavage: { en: 'none', fr: 'aucun' }, src: 'corundum',
    chem: 'oxide', hardness: '9', density: '3.9-4.1',
    fluor: { en: 'red (ruby), variable', fr: 'rouge (rubis), variable' },
    origin: {
      en: 'Metamorphic rocks (emery, corundum gneiss) and pegmatites; ruby and sapphire are gem varieties.',
      fr: 'Roches métamorphiques (émeri, gneiss à corindon) et pegmatites ; le rubis et le saphir en sont des variétés gemmes.',
    },
  },
  {
    id: 'hematite', en: 'Hematite', fr: 'Hématite', formula: 'Fe₂O₃', sys: 'trigonal', cls: '3̄m', space: 'R3̄c',
    forms: { en: 'Tabular, rhombohedral, micaceous', fr: 'Tabulaire, rhomboédrique, micacé' },
    cleavage: { en: 'none', fr: 'aucun' }, src: 'hematite',
    chem: 'oxide', hardness: '5-6', density: '5.26',
    fluor: { en: 'none', fr: 'aucune' },
    origin: {
      en: 'Sedimentary banded iron formations (BIF), hydrothermal veins and metamorphic schists; also a weathering product.',
      fr: 'Formations de fer rubanées (BIF) sédimentaires, filons hydrothermaux et schistes métamorphiques ; aussi produit d’altération.',
    },
  },
  {
    id: 'ilmenite', en: 'Ilmenite', fr: 'Ilménite', formula: 'FeTiO₃', sys: 'trigonal', cls: '3̄', space: 'R3̄',
    forms: { en: 'Thick tabular, lamellar exsolutions', fr: 'Tabulaires épais, exsolutions lamellaires' },
    cleavage: { en: 'none', fr: 'aucun' }, src: 'ilmenite',
  },
  {
    id: 'dolomite', en: 'Dolomite', fr: 'Dolomite', formula: 'CaMg(CO₃)₂', sys: 'trigonal', cls: '3̄', space: 'R3̄',
    forms: { en: 'Tabular, curved faces', fr: 'Tabulaire, faces courbes' },
    cleavage: { en: '{10-11} perfect', fr: '{10-11} parfait' }, src: 'dolomite',
  },
  {
    id: 'apatite', en: 'Apatite', fr: 'Apatite', formula: 'Ca₅(PO₄)₃(F,OH,Cl)', sys: 'hexagonal', cls: '6/m', space: 'P6₃/m',
    forms: { en: 'Tabular, prismatic, massive', fr: 'Tabulaires, prismatiques, massifs' },
    cleavage: { en: '{0001} indistinct', fr: '{0001} indistinct' }, src: 'apatite',
    chem: 'phosphate', hardness: '5', density: '3.16-3.22',
    fluor: { en: 'variable (purple-pink, blue, greenish-yellow)', fr: 'variable (violet-rose, bleu, jaune-vert)' },
    origin: {
      en: 'Accessory mineral of igneous and metamorphic rocks, pegmatites and skarns; concentrated in sedimentary phosphorites; main mineral of bones and teeth.',
      fr: 'Minéral accessoire des roches ignées et métamorphiques, des pegmatites et des skarns ; concentrée dans les phosphorites sédimentaires ; minéral principal des os et des dents.',
    },
  },
  {
    id: 'beryl', en: 'Beryl', fr: 'Béryl', formula: 'Be₃Al₂Si₆O₁₈', sys: 'hexagonal', cls: '6/mmm', space: 'P6/mcc',
    forms: { en: 'Hexagonal columns, prismatic to tabular', fr: 'Colonnes hexagonales, prismatiques à tabulaires' },
    cleavage: { en: '{0001} indistinct', fr: '{0001} indistinct' }, src: 'beryl',
  },
  {
    id: 'pyrite', en: 'Pyrite', fr: 'Pyrite', formula: 'FeS₂', sys: 'cubic', cls: 'm3̄', space: 'Pa3̄',
    forms: { en: 'Cubes with striated faces, pyritohedra', fr: 'Cubes à faces striées, pyritoèdres' },
    cleavage: { en: 'indistinct', fr: 'indistinct' }, src: 'pyrite',
    chem: 'sulfide', hardness: '6-6.5', density: '4.9-5.2',
    fluor: { en: 'none', fr: 'aucune' },
    origin: {
      en: 'Magmatic and hydrothermal (veins with quartz and galena); sedimentary nodules in black shales (framboidal pyrite).',
      fr: 'Magmatique et hydrothermale (filons avec quartz et galène) ; nodules sédimentaires dans les schistes noirs (pyrite framboïdale).',
    },
  },
  {
    id: 'sphalerite', en: 'Sphalerite', fr: 'Sphalérite', formula: 'ZnS', sys: 'cubic', cls: '4̄3m', space: 'F4̄3m',
    forms: { en: 'Tetrahedral crystals, granular', fr: 'Cristaux tétraédriques, grenus' },
    cleavage: { en: '{110} perfect', fr: '{110} parfait' }, src: 'sphalerite',
  },
  {
    id: 'fluorite', en: 'Fluorite', fr: 'Fluorite', formula: 'CaF₂', sys: 'cubic', cls: 'm3̄m', space: 'Fm3̄m',
    forms: { en: 'Cubes, octahedra, twinning on {111}', fr: 'Cubes, octaèdres, macles sur {111}' },
    cleavage: { en: '{111} perfect', fr: '{111} parfait' }, src: 'fluorite',
    chem: 'halide', hardness: '4', density: '3.18',
    fluor: { en: 'blue-violet, common (also green, yellow)', fr: 'bleu-violet, fréquente (aussi vert, jaune)' },
    origin: {
      en: 'Hydrothermal veins, often in limestone, with galena, sphalerite, barite and quartz; late-stage mineral of felsic igneous rocks and pegmatites.',
      fr: 'Filons hydrothermaux, souvent dans les calcaires, avec galène, sphalérite, barytine et quartz ; minéral tardif des roches ignées felsiques et des pegmatites.',
    },
  },
  {
    id: 'diamond', en: 'Diamond', fr: 'Diamant', formula: 'C', sys: 'cubic', cls: 'm3̄m', space: 'Fd3̄m',
    forms: { en: 'Octahedra, cubes, rounded dodecahedra', fr: 'Octaèdres, cubes, dodécaèdres arrondis' },
    cleavage: { en: '{111} perfect', fr: '{111} parfait' }, src: 'diamond',
    chem: 'native', hardness: '10', density: '3.51-3.53',
    fluor: { en: 'blue, common', fr: 'bleu, fréquente' },
    origin: {
      en: 'Mantle: formed at high pressure and temperature (>150 km deep), brought to the surface by kimberlite or lamproite eruptions.',
      fr: 'Mantellique : formé sous haute pression et haute température (>150 km de profondeur), amené en surface par les éruptions de kimberlite ou de lamproïte.',
    },
  },
  {
    id: 'halite', en: 'Halite', fr: 'Halite', formula: 'NaCl', sys: 'cubic', cls: 'm3̄m', space: 'Fm3̄m',
    forms: { en: 'Cubes, hopper crystals', fr: 'Cubes, cristaux en trémie' },
    cleavage: { en: '{001} perfect', fr: '{001} parfait' }, src: 'halite',
  },
  {
    id: 'langbeinite', en: 'Langbeinite', fr: 'Langbeinite', formula: 'K₂Mg₂(SO₄)₃', sys: 'cubic', cls: '23', space: 'P2₁3',
    forms: { en: 'Nodules, disseminated grains', fr: 'Nodules, grains disséminés' },
    cleavage: { en: 'none', fr: 'aucun' }, src: 'langbeinite',
  },
  {
    id: 'galena', en: 'Galena', fr: 'Galène', formula: 'PbS', sys: 'cubic', cls: 'm3̄m', space: 'Fm3̄m',
    forms: { en: 'Cubes, octahedra, granular masses', fr: 'Cubes, octaèdres, masses grenues' },
    cleavage: { en: '{100} perfect (three directions)', fr: '{100} parfait (trois directions)' }, src: 'galena',
    chem: 'sulfide', hardness: '2.5-2.75', density: '7.2-7.6',
    fluor: { en: 'none', fr: 'aucune' },
    origin: {
      en: 'Hydrothermal lead-zinc veins with sphalerite, pyrite, fluorite and barite; also low-temperature deposits in limestone.',
      fr: 'Filons hydrothermaux plomb-zinc avec sphalérite, pyrite, fluorite et barytine ; aussi gisements de basse température dans les calcaires.',
    },
  },
  {
    id: 'goethite', en: 'Goethite', fr: 'Goethite', formula: 'α-FeO(OH)', sys: 'orthorhombic', cls: 'mmm', space: 'Pbnm',
    forms: { en: 'Acicular, botryoidal, earthy masses', fr: 'Aciculaire, botryoïdale, masses terreuses' },
    cleavage: { en: '{010} perfect', fr: '{010} parfait' }, src: 'goethite',
    chem: 'oxide', hardness: '5-5.5', density: '3.3-4.3',
    fluor: { en: 'none', fr: 'aucune' },
    origin: {
      en: 'Supergene: weathering of iron-rich minerals and sulfides; common in soils, laterites, gossans and lake or marine sediments.',
      fr: 'Supergène : altération des minéraux riches en fer et des sulfures ; commune dans les sols, latérites, chapeaux de fer et sédiments lacustres ou marins.',
    },
  },
  {
    id: 'variscite', en: 'Variscite', fr: 'Variscite', formula: 'AlPO₄·2H₂O', sys: 'orthorhombic', cls: 'mmm', space: 'Pbca',
    forms: { en: 'Nodules, crusts, fine-grained masses', fr: 'Nodules, croûtes, masses à grain fin' },
    cleavage: { en: 'indistinct', fr: 'indistinct' }, src: 'variscite',
    chem: 'phosphate', hardness: '4.5', density: '2.57-2.61',
    fluor: { en: 'not documented', fr: 'non documentée' },
    origin: {
      en: 'Supergene: phosphate-bearing water reacts with aluminium-rich rocks near the surface (nodules, cavity fillings, crusts).',
      fr: 'Supergène : une eau phosphatée réagit avec des roches alumineuses près de la surface (nodules, remplissages de cavités, croûtes).',
    },
  },
  {
    id: 'almandine', en: 'Almandine', fr: 'Almandin', formula: 'Fe²⁺₃Al₂Si₃O₁₂', sys: 'cubic', cls: 'm3̄m', space: 'Ia3̄d',
    forms: { en: 'Dodecahedra, trapezohedra, massive', fr: 'Dodécaèdres, trapézoèdres, massif' },
    cleavage: { en: 'none', fr: 'aucun' }, src: 'almandine',
    chem: 'neso', hardness: '7-7.5', density: '4.05',
    fluor: { en: 'inert', fr: 'inerte' },
    origin: {
      en: 'Metamorphic: gneiss, mica schists and eclogites; also in gem gravels.',
      fr: 'Métamorphique : gneiss, micaschistes et éclogites ; aussi dans les graviers gemmifères.',
    },
  },
  {
    id: 'vesuvianite', en: 'Vesuvianite', fr: 'Vésuvianite', formula: 'Ca₁₀(Mg,Fe)₂Al₄(SiO₄)₅(Si₂O₇)₂(OH,F)₄', sys: 'tetragonal', cls: '4/mmm', space: 'P4/nnc',
    forms: { en: 'Short prisms, pyramidal crystals', fr: 'Prismes courts, cristaux pyramidaux' },
    cleavage: { en: 'indistinct', fr: 'indistinct' }, src: 'vesuvianite',
    chem: 'soro', hardness: '6-7', density: '3.32-3.43',
    fluor: { en: 'variable', fr: 'variable' },
    origin: {
      en: 'Contact metasomatism (skarns) between carbonate rocks and magma; also in ejected limestone blocks near Vesuvius.',
      fr: 'Métasomatisme de contact (skarns) entre roches carbonatées et magma ; aussi dans des blocs de calcaire éjectés près du Vésuve.',
    },
  },
  {
    id: 'bronzite', en: 'Bronzite', fr: 'Bronzite', formula: '(Mg,Fe)SiO₃', sys: 'orthorhombic', cls: 'mmm', space: 'Pbca',
    forms: { en: 'Prismatic, lamellar, bronze-like lustre', fr: 'Prismatique, lamellaire, éclat bronzé' },
    cleavage: { en: '{210} good', fr: '{210} bon' }, src: 'enstatite',
    chem: 'ino', hardness: '5-6', density: '3.2-3.3',
    fluor: { en: 'none', fr: 'aucune' },
    origin: {
      en: 'Magmatic: mafic rocks (basalt, gabbro, norite) and mantle peridotite; bronzite is an altered, iron-bearing enstatite.',
      fr: 'Magmatique : roches mafiques (basalte, gabbro, norite) et péridotite mantellique ; la bronzite est une enstatite altérée, riche en fer.',
    },
  },
  {
    id: 'talc', en: 'Talc', fr: 'Talc', formula: 'Mg₃Si₄O₁₀(OH)₂', sys: 'monoclinic', cls: '2/m', space: 'C2/c (polytypes include C1)',
    forms: { en: 'Foliated masses, flakes, soapy feel', fr: 'Masses foliacées, paillettes, toucher savonneux' },
    cleavage: { en: '{001} perfect', fr: '{001} parfait' }, src: 'talc',
    chem: 'phyllo', hardness: '1', density: '2.58-2.83',
    fluor: { en: 'yellow-orange', fr: 'jaune-orangé' },
    origin: {
      en: 'Metamorphic and hydrothermal: alteration of magnesium-rich rocks (serpentinite, pyroxenite, dolomite) in the presence of water and CO₂.',
      fr: 'Métamorphique et hydrothermale : altération de roches magnésiennes (serpentinite, pyroxénite, dolomie) en présence d’eau et de CO₂.',
    },
  },
  {
    id: 'heulandite', en: 'Heulandite', fr: 'Heulandite', formula: '(Ca,Na)₅(Si₂₇Al₉)O₇₂·26H₂O', sys: 'monoclinic', cls: '2/m', space: 'C2/m (heulandite-Ca)',
    forms: { en: 'Tabular, coffin-shaped crystals', fr: 'Cristaux tabulaires, en forme de cercueil' },
    cleavage: { en: '{010} perfect', fr: '{010} parfait' }, src: 'heulandite',
    chem: 'tecto', hardness: '3.5-4', density: '2.1-2.2',
    fluor: { en: 'not documented', fr: 'non documentée' },
    origin: {
      en: 'Hydrothermal: amygdaloidal cavities of basaltic rocks, gneiss and veins; forms below about 100 °C, also during shallow diagenesis.',
      fr: 'Hydrothermale : cavités amygdalaires des basaltes, gneiss et filons ; se forme sous environ 100 °C, aussi lors de la diagenèse peu profonde.',
    },
  },
  {
    id: 'chalcedony', en: 'Chalcedony', fr: 'Chalcédoine', formula: 'SiO₂', sys: 'trigonal', cls: '32', space: 'P3₂21 / P3₁21 (quartz)',
    forms: { en: 'Fibrous, botryoidal aggregates (a variety of quartz)', fr: 'Agrégats fibreux, botryoïdaux (une variété de quartz)' },
    cleavage: { en: 'none; conchoidal fracture', fr: 'aucun ; cassure conchoïdale' }, src: 'chalcedony',
    chem: 'tecto', hardness: '6-7', density: '2.59-2.61',
    fluor: { en: 'variable', fr: 'variable' },
    origin: {
      en: 'Sedimentary and hydrothermal: fills geodes and cavities, precipitates in marine or lacustrine environments and near hot springs.',
      fr: 'Sédimentaire et hydrothermale : remplit les géodes et cavités, précipite en milieu marin ou lacustre et près des sources chaudes.',
    },
  },
  {
    id: 'anapaite', en: 'Anapaite', fr: 'Anapaïte', formula: 'Ca₂Fe²⁺(PO₄)₂·4H₂O', sys: 'triclinic', cls: '1̄', space: 'P1',
    forms: { en: 'Tabular crystals, crusts', fr: 'Cristaux tabulaires, croûtes' },
    cleavage: { en: '{001} good', fr: '{001} bon' }, src: 'anapaite',
    chem: 'phosphate', hardness: '3.5', density: '2.8',
    fluor: { en: 'not documented', fr: 'non documentée' },
    origin: {
      en: 'Sedimentary: cavities in fossil-bearing rocks and phosphate-bearing iron ores, with goethite, siderite and vivianite.',
      fr: 'Sédimentaire : cavités de roches fossilifères et minerais de fer phosphatés, avec goethite, sidérite et vivianite.',
    },
  },
  {
    id: 'ferroselite', en: 'Ferroselite', fr: 'Ferrosélite', formula: 'FeSe₂', sys: 'orthorhombic', cls: 'mmm', space: 'Pnnm',
    forms: { en: 'Radiating aggregates, massive', fr: 'Agrégats radiés, massif' },
    cleavage: { en: 'indistinct', fr: 'indistinct' }, src: 'ferroselite',
    chem: 'sulfide', hardness: '6-6.5', density: '7.2',
    fluor: { en: 'not documented', fr: 'non documentée' },
    origin: {
      en: 'Reducing, anoxic conditions; selenium-bearing deposits, notably in uranium-bearing shales.',
      fr: 'Conditions réductrices et anoxiques ; gisements de sélénium, notamment dans les schistes uranifères.',
    },
  },
];

// Corrections made to the course notes; each one is sourced.
export const FIXES = [
  {
    what: { en: 'The trigonal unit cell was given as a = b, α = β = γ = 90°.', fr: 'La maille trigonale était donnée comme a = b, α = β = γ = 90°.' },
    how: {
      en: 'That is a tetragonal cell. In the hexagonal setting a trigonal cell has a = b, α = β = 90°, γ = 120°; in the rhombohedral setting a = b = c, α = β = γ ≠ 90°.',
      fr: 'C’est une maille tétragonale. En maille hexagonale, une maille trigonale a a = b, α = β = 90°, γ = 120° ; en maille rhomboédrique, a = b = c, α = β = γ ≠ 90°.',
    },
    src: ['sys'],
  },
  {
    what: { en: 'The five trigonal classes were listed under “Hexagonal”.', fr: 'Les cinq classes trigonales étaient rangées sous « Hexagonal ».' },
    how: {
      en: 'Trigonal and hexagonal are two crystal systems, both in the hexagonal crystal family. The trigonal classes (3, 3̄, 32, 3m, 3̄m) belong to the trigonal system.',
      fr: 'Trigonal et hexagonal sont deux systèmes cristallins, tous deux dans la famille hexagonale. Les classes trigonales (3, 3̄, 32, 3m, 3̄m) appartiennent au système trigonal.',
    },
    src: ['sys', 'point'],
  },
  {
    what: { en: 'Pyrite was listed as class 23 (tetartoidal) in the class table and as 2/m3̄ in the mineral table.', fr: 'La pyrite était classée 23 (tétartoïdale) dans le tableau des classes et 2/m3̄ dans celui des minéraux.' },
    how: {
      en: 'Pyrite is m3̄ (space group Pa3̄); the tetartoidal class 23 is that of langbeinite. Sphalerite is 4̄3m (F4̄3m).',
      fr: 'La pyrite est m3̄ (groupe d’espace Pa3̄) ; la classe tétartoïdale 23 est celle de la langbeinite. La sphalérite est 4̄3m (F4̄3m).',
    },
    src: ['pyrite', 'sphalerite', 'langbeinite'],
  },
  {
    what: { en: 'Gypsum was given as P2₁/c.', fr: 'Le gypse était donné comme P2₁/c.' },
    how: {
      en: 'The standard space group of gypsum is I2/a (a setting of C2/c); P2₁/c is not its space group.',
      fr: 'Le groupe d’espace standard du gypse est I2/a (une écriture de C2/c) ; P2₁/c n’est pas son groupe d’espace.',
    },
    src: ['gypsum'],
  },
  {
    what: { en: '“Ferrosélénite” was described as isometric, hexoctahedral, space group P2₁3.', fr: 'La « ferrosélénite » était décrite comme isométrique, hexoctaédrique, de groupe P2₁3.' },
    how: {
      en: 'The mineral is ferroselite, FeSe₂. It is orthorhombic (space group Pnnm, marcasite type); P2₁3 is cubic and tetartoidal (class 23), not hexoctahedral. The cubic P2₁3 example used here is langbeinite.',
      fr: 'Le minéral est la ferrosélite, FeSe₂. Elle est orthorhombique (groupe Pnnm, type marcasite) ; P2₁3 est cubique et tétartoïdal (classe 23), non hexoctaédrique. L’exemple cubique P2₁3 retenu ici est la langbeinite.',
    },
    src: ['ferroselite', 'langbeinite'],
  },
  {
    what: { en: 'Anapaite was given the formula Ca₂(PO₄)(OH).', fr: 'L’anapaïte recevait la formule Ca₂(PO₄)(OH).' },
    how: {
      en: 'Anapaite is Ca₂Fe²⁺(PO₄)₂·4H₂O. The wrong formula is not used in this tab.',
      fr: 'L’anapaïte est Ca₂Fe²⁺(PO₄)₂·4H₂O. La formule erronée n’est pas reprise dans cet onglet.',
    },
    src: ['anapaite'],
  },
  {
    what: { en: 'Many class examples repeated the same few minerals.', fr: 'De nombreux exemples de classes répétaient les mêmes quelques minéraux.' },
    how: {
      en: 'Quartz appeared under 6, 622, 6/m and 32; beryl under 6, 6̄, 6/m, 622 and 6mm; zircon and rutile under four tetragonal classes. The examples here are checked one by one against the mineral pages, and a class with no common mineral example is left without one.',
      fr: 'Le quartz apparaissait en 6, 622, 6/m et 32 ; le béryl en 6, 6̄, 6/m, 622 et 6mm ; le zircon et le rutile dans quatre classes tétragonales. Les exemples ici sont vérifiés un par un sur les pages des minéraux, et une classe sans exemple minéral courant reste sans exemple.',
    },
    src: ['quartz', 'beryl', 'zircon', 'rutile'],
  },
  {
    what: { en: 'Talc was given as triclinic, pinacoidal, P1̄.', fr: 'Le talc était donné comme triclinique, pinacoïdal, P1̄.' },
    how: {
      en: 'The usual talc is monoclinic, class 2/m, space group C2/c; triclinic polytypes (C1) also exist. The tab uses the monoclinic description and says so.',
      fr: 'Le talc usuel est monoclinique, classe 2/m, groupe C2/c ; des polytypes tricliniques (C1) existent aussi. L’onglet retient la description monoclinique et le précise.',
    },
    src: ['talc'],
  },
  {
    what: { en: 'Heulandite was given as C2/c.', fr: 'L’heulandite était donnée comme C2/c.' },
    how: {
      en: 'Heulandite is a group of zeolites with more than one space group; heulandite-Ca is usually C2/m. The tab gives the species and its usual group rather than a single value for the whole group.',
      fr: 'L’heulandite est un groupe de zéolites à plusieurs groupes d’espace ; l’heulandite-Ca est généralement C2/m. L’onglet donne l’espèce et son groupe usuel plutôt qu’une valeur unique pour tout le groupe.',
    },
    src: ['heulandite'],
  },
  {
    what: { en: 'Chalcedony was listed as a trigonal class 32 crystal.', fr: 'La chalcédoine était listée comme un cristal trigonal de classe 32.' },
    how: {
      en: 'Chalcedony is a microcrystalline aggregate, a variety of quartz (with minor moganite), not a single crystal with its own class. It is kept as a variety and its crystal data are those of quartz.',
      fr: 'La chalcédoine est un agrégat microcristallin, une variété de quartz (avec un peu de moganite), et non un cristal unique ayant sa propre classe. Elle est conservée comme variété et ses données cristallines sont celles du quartz.',
    },
    src: ['chalcedony', 'quartz'],
  },
  {
    what: { en: 'Calcite, corundum and hematite were labelled “rhombohedral class 3̄m”.', fr: 'La calcite, le corindon et l’hématite étaient étiquetés « classe rhomboédrique 3̄m ».' },
    how: {
      en: 'The rhombohedral class is 3̄; 3̄m is the ditrigonal scalenohedral class. The symbol 3̄m was right, the class name was not. These three minerals are 3̄m.',
      fr: 'La classe rhomboédrique est 3̄ ; 3̄m est la classe scalénoédrique ditrigonale. Le symbole 3̄m était juste, le nom de la classe non. Ces trois minéraux sont 3̄m.',
    },
    src: ['point', 'calcite', 'corundum', 'hematite'],
  },
  {
    what: { en: 'The mineral section is titled “20 reference minerals” but its table lists 27 (28 with moss opal).', fr: 'La partie minéraux est intitulée « 20 minéraux de référence » mais son tableau en liste 27 (28 avec l’opale mousse).' },
    how: {
      en: 'All 28 entries of the two mineral tables are integrated: 25 crystals in the reference table, plus obsidian, opal and moss opal, which are amorphous and therefore have no crystal system.',
      fr: 'Les 28 entrées des deux tableaux de minéraux sont intégrées : 25 cristaux dans le tableau de référence, plus l’obsidienne, l’opale et l’opale mousse, qui sont amorphes et n’ont donc pas de système cristallin.',
    },
    src: ['obsidian', 'opal', 'chalcedony'],
  },
  {
    what: { en: 'The triclinic system was given “no constraint”.', fr: 'Le système triclinique était donné « sans contrainte ».' },
    how: {
      en: 'For a primitive cell one still chooses the shortest vectors, so a ≠ b ≠ c and α ≠ β ≠ γ ≠ 90°; the symmetry itself is limited to 1 or 1̄. “No constraint” describes the symmetry, not the cell.',
      fr: 'Pour une maille primitive, on choisit encore les vecteurs les plus courts, donc a ≠ b ≠ c et α ≠ β ≠ γ ≠ 90° ; la symétrie elle-même se limite à 1 ou 1̄. « Aucune contrainte » décrit la symétrie, pas la maille.',
    },
    src: ['sys'],
  },
  {
    what: { en: 'Aragonite was given as Pmcn and orthoclase as B2/m.', fr: 'L’aragonite était donnée comme Pmcn et l’orthose comme B2/m.' },
    how: {
      en: 'These are non-standard settings: Pmcn is the same group as Pnma (No. 62), and B2/m is a setting of C2/m. The tab uses the standard symbols and keeps the alternative in a note.',
      fr: 'Ce sont des choix d’axes non standard : Pmcn est le même groupe que Pnma (n° 62), et B2/m est une écriture de C2/m. L’onglet utilise les symboles standard et conserve l’alternative en note.',
    },
    src: ['aragonite', 'orthoclase'],
  },
  {
    what: { en: 'Several class rows listed pinacoids as prisms, and gave the hextetrahedron as {110}.', fr: 'Plusieurs lignes de classes donnaient des pinacoïdes comme prismes, et l’hexatétraèdre comme {110}.' },
    how: {
      en: 'A prism is an open form whose faces are parallel to one axis: {hk0}, {0kl} or {h0l}. Faces {100}, {010}, {001} are pinacoids; {001} is the basal pinacoid. The tetragonal classes 4, 4̄ and 4/m therefore use prisms {100}, {110} and pinacoid {001}. Orthorhombic 222 uses prisms {hk0}; mm2 uses prisms {hk0} and domes {0kl}, {h0l}; mmm uses prisms {0kl}, {h0l}, {hk0}. In 4̄3m, {110} is a dodecahedron and the hextetrahedron is the general form {hkl}.',
      fr: 'Un prisme est une forme ouverte dont les faces sont parallèles à un axe : {hk0}, {0kl} ou {h0l}. Les faces {100}, {010}, {001} sont des pinacoïdes ; {001} est le pinacoïde basal. Les classes tétragonales 4, 4̄ et 4/m utilisent donc les prismes {100}, {110} et le pinacoïde {001}. L’orthorhombique 222 utilise les prismes {hk0} ; mm2 les prismes {hk0} et les dômes {0kl}, {h0l} ; mmm les prismes {0kl}, {h0l}, {hk0}. Dans 4̄3m, {110} est un dodécaèdre et l’hexatétraèdre est la forme générale {hkl}.',
    },
    src: ['point', 'inttables', 'crystalforms'],
  },
];
