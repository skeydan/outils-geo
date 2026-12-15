// Figures of the crystal-systems tab: for each of the seven systems, one
// schematic from Donald B. Peck's mindat.org "Crystallography" article and
// one or more specimen photographs from the same article, plus a link to
// mindat's interactive 3D Crystal Editor. Every figure keeps its photo id so
// the caption can link to the mindat page it comes from. Photographer credits
// are the ones printed in the article's "Photo Credits" line.

const ARTICLE = 'https://www.mindat.org/article.php/';

export const MINDAT_ARTICLES = {
  triclinic: { id: 2879, url: `${ARTICLE}2879/Crystallography%3A+The+Triclinic+System` },
  monoclinic: { id: 2787, url: `${ARTICLE}2787/Crystallography%3A+The+Monoclinic+System` },
  orthorhombic: { id: 2793, url: `${ARTICLE}2793/Crystallography%3A+The+Orthorhombic+System` },
  tetragonal: { id: 2874, url: `${ARTICLE}2874/Crystallography%3A+The+Tetragonal+System` },
  trigonal: { id: 2810, url: `${ARTICLE}2810/Crystallography%3A+The+Trigonal+System` },
  hexagonal: { id: 2850, url: `${ARTICLE}2850/Crystallography%3A+The+Hexagonal+System` },
  cubic: { id: 2823, url: `${ARTICLE}2823/Crystallography%3A+The+Isometric+System` },
};

// The article diagrams are drawn by Donald B. Peck; the specimen photographs
// are credited to the photographers listed in the article.
const DIAGRAM_CREDIT = 'Donald B. Peck, mindat.org';

export const FIGURES = {
  triclinic: {
    forms: {
      file: 'tri-forms.jpg', photo: 919470, credit: DIAGRAM_CREDIT,
      caption: {
        en: 'Axes of the triclinic system: three unequal, obliquely inclined axes; no rotation axis and, in the pinacoidal class, at most a centre of inversion.',
        fr: 'Axes du système triclinique : trois axes inégaux et obliques ; aucun axe de rotation et, dans la classe pinacoïdale, au plus un centre d’inversion.',
      },
    },
    specimens: [
      {
        file: 'tri-chabazite.jpg', photo: 153540, mineral: 'Chabazite-Ca', credit: 'Rob Lavinsky',
        caption: {
          en: 'Chabazite-Ca, a triclinic zeolite: its rhombohedral-looking crystals hide a triclinic cell.',
          fr: 'Chabazite-Ca, zéolite triclinique : ses cristaux d’allure rhomboédrique cachent une maille triclinique.',
        },
      },
      {
        file: 'tri-kyanite.jpg', photo: 154995, mineral: 'Kyanite', credit: 'Rob Lavinsky & irocks',
        caption: {
          en: 'Kyanite: triclinic, pinacoidal class, in blue bladed crystals.',
          fr: 'Disthène (kyanite) : triclinique, classe pinacoïdale, en cristaux lamellaires bleus.',
        },
      },
    ],
  },
  monoclinic: {
    forms: {
      file: 'mono-forms.jpg', photo: 885235, credit: DIAGRAM_CREDIT,
      caption: {
        en: 'Axes of the monoclinic system: b is the unique axis and β ≠ 90°; a and c are inclined with respect to it.',
        fr: 'Axes du système monoclinique : b est l’axe unique et β ≠ 90° ; a et c sont inclinés par rapport à lui.',
      },
    },
    specimens: [
      {
        file: 'mono-diopside.jpg', photo: 33338, mineral: 'Diopside', credit: 'Scott M. Whittemore',
        caption: {
          en: 'Diopside, monoclinic prismatic class, in a short green prism.',
          fr: 'Diopside, classe prismatique monoclinique, en prisme vert trapu.',
        },
      },
      {
        file: 'mono-uranophane.jpg', photo: 98607, mineral: 'Uranophane', credit: 'SMS',
        caption: {
          en: 'Uranophane, monoclinic sphenoidal class, in radiating acicular sprays.',
          fr: 'Uranophane, classe sphénoïdale monoclinique, en aiguilles rayonnantes.',
        },
      },
    ],
  },
  orthorhombic: {
    forms: {
      file: 'ortho-forms.jpg', photo: 889717, credit: DIAGRAM_CREDIT,
      caption: {
        en: 'A generalized orthorhombic crystal: three perpendicular 2-fold axes and three unequal edge lengths; the faces are labelled {100}, {010} and {001}.',
        fr: 'Cristal orthorhombique généralisé : trois axes binaires perpendiculaires et trois longueurs inégales ; les faces sont notées {100}, {010} et {001}.',
      },
    },
    specimens: [
      {
        file: 'ortho-barite.jpg', photo: 27514, mineral: 'Barite', credit: 'Rob Lavinsky',
        caption: {
          en: 'Barite, orthorhombic dipyramidal class, in tabular crystals.',
          fr: 'Barytine, classe dipyramidale orthorhombique, en cristaux tabulaires.',
        },
      },
    ],
  },
  tetragonal: {
    forms: {
      file: 'tetra-forms.jpg', photo: 427762, mineral: 'Apophyllite', credit: 'Quebul Fine Minerals',
      caption: {
        en: 'Apophyllite, tetragonal ditetragonal dipyramidal class: a prism capped by a pyramid around the 4-fold c axis. The article diagram for this system is not reproduced here; this crystal shows the same symmetry.',
        fr: 'Apophyllite, classe dipyramidale ditétragonale : un prisme coiffé d’une pyramide autour de l’axe quaternaire c. Le schéma de l’article pour ce système n’est pas reproduit ici ; ce cristal montre la même symétrie.',
      },
    },
    specimens: [
      {
        file: 'tetra-wulfenite.jpg', photo: 270818, mineral: 'Wulfenite', credit: 'Weinrich Minerals',
        caption: {
          en: 'Wulfenite, tetragonal pyramidal class, in thin orange tabular crystals.',
          fr: 'Wulfénite, classe pyramidale tétragonale, en fines plaquettes orange.',
        },
      },
      {
        file: 'tetra-diaboleite.jpg', photo: 402333, mineral: 'Diaboleite', credit: 'Rolf Luetcke',
        caption: {
          en: 'Diaboleite, tetragonal dipyramidal class, in blue crystals that look cubic.',
          fr: 'Diaboléite, classe dipyramidale tétragonale, en cristaux bleus d’allure cubique.',
        },
      },
    ],
  },
  trigonal: {
    forms: {
      file: 'trig-forms.jpg', photo: 898836, credit: DIAGRAM_CREDIT,
      caption: {
        en: 'A first-order trigonal dipyramid: a 3-fold c axis and three 2-fold axes in the horizontal plane.',
        fr: 'Une dipyramide trigonale de premier ordre : un axe ternaire c et trois axes binaires dans le plan horizontal.',
      },
    },
    specimens: [
      {
        file: 'trig-quartz.jpg', photo: 256, mineral: 'Quartz', credit: 'John H. Betts',
        caption: {
          en: 'Quartz, trigonal trapezohedral class: a six-sided prism capped by pyramids.',
          fr: 'Quartz, classe trapézoédrique trigonale : un prisme à six faces coiffé de pyramides.',
        },
      },
      {
        file: 'trig-elbaite.jpg', photo: 179988, mineral: 'Elbaite', credit: 'Michael C. Roarke',
        caption: {
          en: 'Elbaite (tourmaline), trigonal ditrigonal pyramidal class, in a striated prism.',
          fr: 'Elbaïte (tourmaline), classe pyramidale ditrigonale trigonale, en prisme strié.',
        },
      },
    ],
  },
  hexagonal: {
    forms: {
      file: 'hex-forms.jpg', photo: 905812, credit: DIAGRAM_CREDIT,
      caption: {
        en: 'A dihexagonal dipyramid: a 6-fold c axis, with the hexagonal prism and the dipyramid around it.',
        fr: 'Une dipyramide dihexagonale : un axe sénaire c, avec le prisme hexagonal et la dipyramide autour de lui.',
      },
    },
    specimens: [
      {
        file: 'hex-beryl.jpg', photo: 277159, mineral: 'Beryl', credit: 'Mark Mauthner',
        caption: {
          en: 'Beryl, hexagonal dihexagonal dipyramidal class, in a short hexagonal column.',
          fr: 'Béryl, classe dipyramidale dihexagonale, en colonne hexagonale courte.',
        },
      },
      {
        file: 'hex-vanadinite.jpg', photo: 62811, mineral: 'Vanadinite', credit: 'Dominik Schläfli',
        caption: {
          en: 'Vanadinite, hexagonal dipyramidal class, in red barrel-shaped hexagonal crystals.',
          fr: 'Vanadinite, classe dipyramidale hexagonale, en cristaux hexagonaux rouges en tonnelet.',
        },
      },
    ],
  },
  cubic: {
    forms: {
      file: 'cubic-forms.jpg', photo: 896150, credit: DIAGRAM_CREDIT,
      caption: {
        en: 'An octahedron {111}, one of the regular forms of the isometric system, around its four 3-fold axes.',
        fr: 'Un octaèdre {111}, l’une des formes régulières du système isométrique, autour de ses quatre axes ternaires.',
      },
    },
    specimens: [
      {
        file: 'cubic-fluorite.jpg', photo: 2266, mineral: 'Fluorite', credit: 'Jesse Fisher',
        caption: {
          en: 'Fluorite, cubic hexoctahedral class, in green cubes.',
          fr: 'Fluorine, classe hexoctaédrique cubique, en cubes verts.',
        },
      },
      {
        file: 'cubic-pyrite.jpg', photo: 82723, mineral: 'Pyrite', credit: 'Joseph A. Freilich',
        caption: {
          en: 'Pyrite, cubic diploidal class, in striated crystals.',
          fr: 'Pyrite, classe diploïdale cubique, en cristaux striés.',
        },
      },
    ],
  },
};

// mindat's interactive 3D crystal models. We link out rather than copy the
// animation; the thumbnail is one of the diagrams already on this page.
export const MINDAT_3D = {
  url: 'https://www.mindat.org/guides/crystal_editor.php',
  thumb: 'cubic-forms.jpg',
  caption: {
    en: 'Rotate crystal models in mindat’s Crystal Editor (3D, opens on mindat.org).',
    fr: 'Faites tourner les modèles de cristaux dans le Crystal Editor de mindat (3D, s’ouvre sur mindat.org).',
  },
};

export const photoUrl = (id) => `https://www.mindat.org/photo-${id}.html`;
