export interface SessionBlock {
  title: string;
  items: string[];
  type?: 'rappel' | 'nouveau'; // 'rappel' = notion déjà vue (style neutre), 'nouveau' = notion de la séance (style accentué). Défaut : 'nouveau'.
}

export interface ModuleSession {
  number: number;
  title: string;
  objective: string;
  bonus?: boolean; // Si true, séance jouée uniquement sur un cycle de 5 mois
  blocks: SessionBlock[];
}

export interface Module {
  id: string;
  slug: string;
  title: string;
  technicalName?: string; // niveau sans "Théorie" (ex: "Débutant 1") — affiché en badge à côté du nom de branding
  emoji?: string;
  slogan?: string;
  shortDescription: string;
  fullDescription: string;
  targetAudience: string;
  whatYouDo: string[];
  highlights: string[];
  sessionContent?: ModuleSession[]; // Contenu détaillé séance par séance, affiché sur la page du module
  schedule: {
    day: string;
    week: string;
  };
  dates: string[];
  niveau: 1 | 2 | 3 | 4; // 1 = débutant 1, 2 = débutant 2, 3 = intermédiaire 1, 4 = intermédiaire 2
  capacity: {
    min: number;
    max: number;
  };
  comingSoon?: boolean; // Si true, le module est en pause et affiché avec un style atténué
  almostFull?: boolean; // Si true, le module est bientôt complet
  hidden?: boolean; // Si true, le module est masqué du site (non affiché, page non générée) mais conservé en données
}

export function formatCapacity(capacity: { min: number; max: number }): string {
  if (capacity.min === capacity.max) {
    return `${capacity.max} participant·es`;
  }
  return `${capacity.min} à ${capacity.max} participant·es`;
}

export const modules: Module[] = [
  {
    // TODO: contenu de premier jet à retravailler (programme réel à définir)
    id: 'theorie-debutant-1',
    slug: 'theorie-debutant-1',
    title: 'Le Déclic',
    technicalName: 'Débutant 1',
    emoji: '💡',
    slogan: "Aucune notion, aucune pression, juste l'envie de comprendre.",
    niveau: 1,
    shortDescription: 'Pose les tout premiers repères pour aborder la musique sans aucune connaissance préalable.',
    fullDescription: 'Le point de départ absolu pour découvrir la musique. On démystifie le vocabulaire, on apprend à écouter activement, on pose les repères sonores de base (grave/aigu, pulsation, notes) avant d\'aborder la moindre notion technique. Aucune connaissance préalable n\'est nécessaire, pas même savoir ce qu\'est une gamme.',
    targetAudience: 'Débutant·es absolu·es qui n\'ont jamais touché à la théorie musicale, ou qui veulent poser des bases solides avant d\'aller plus loin. Aucun prérequis nécessaire.',
    whatYouDo: [
      'Découvrir le vocabulaire de base de la musique sans jargon',
      'Apprendre à repérer une pulsation et un rythme simple',
      'Différencier grave et aigu, comprendre ce qu\'est une note',
      'S\'exercer à l\'écoute active sur des exemples concrets',
      'Poser toutes tes questions, même les plus basiques, sans jugement',
    ],
    highlights: [
      'Point de départ accessible à 100 %, aucun prérequis',
      'Rythme très progressif, zéro pression',
      'Prépare en douceur au module Débutant 2',
      'Groupe de 4 à 9 personnes maximum',
    ],
    sessionContent: [
      {
        number: 1,
        title: 'Écouter et nommer : les bases du son',
        objective: 'poser le vocabulaire de base sans jargon.',
        blocks: [
          {
            title: 'Le son en musique',
            type: 'nouveau',
            items: [
              'Grave et aigu, fort et faible : les repères de base',
              'Le timbre : reconnaître un instrument à l\'oreille',
            ],
          },
          {
            title: 'La pulsation',
            type: 'nouveau',
            items: [
              'Sentir un battement régulier',
              'Taper dans les mains en rythme',
              'Différencier rapide et lent',
            ],
          },
          {
            title: 'Premiers repères',
            type: 'nouveau',
            items: [
              'Qu\'est-ce qu\'une note',
              'À quoi sert le nom des notes (do ré mi...)',
              'Pas besoin de les lire pour les entendre',
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'La note et la hauteur',
        objective: 'distinguer et nommer les notes à l\'oreille.',
        blocks: [
          {
            title: 'Rappel',
            type: 'rappel',
            items: ['Grave/aigu, timbre'],
          },
          {
            title: 'Les 7 notes',
            type: 'nouveau',
            items: [
              'Do ré mi fa sol la si, un alphabet sonore',
              'L\'octave : la même note, plus haut ou plus bas',
            ],
          },
          {
            title: 'Reconnaître à l\'oreille',
            type: 'nouveau',
            items: [
              'Chanter une note et la retrouver',
              'Petits jeux d\'écoute',
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Le rythme, pas à pas',
        objective: 'sentir et compter un rythme simple.',
        blocks: [
          {
            title: 'Rappel',
            type: 'rappel',
            items: ['Pulsation'],
          },
          {
            title: 'Compter en musique',
            type: 'nouveau',
            items: [
              'Temps forts et temps faibles',
              'Compter à 4 temps',
              'Taper un rythme simple',
            ],
          },
          {
            title: 'Mise en pratique',
            type: 'nouveau',
            items: [
              'Exercices corporels (frapper, marcher en rythme)',
              'Repérer la pulsation dans des morceaux connus',
            ],
          },
        ],
      },
      {
        number: 4,
        title: 'Premiers accords, premières gammes',
        objective: 'comprendre ce qu\'est un accord et une gamme, sans les jouer techniquement.',
        blocks: [
          {
            title: 'Rappel',
            type: 'rappel',
            items: ['Les notes'],
          },
          {
            title: 'Qu\'est-ce qu\'une gamme',
            type: 'nouveau',
            items: [
              'Une suite de notes organisées',
              'La gamme majeure comme premier exemple',
              'Ça sonne "joyeux" ou "triste" selon la gamme',
            ],
          },
          {
            title: 'Qu\'est-ce qu\'un accord',
            type: 'nouveau',
            items: [
              'Plusieurs notes jouées ensemble',
              'Accord majeur vs mineur à l\'oreille',
            ],
          },
        ],
      },
      {
        number: 5,
        title: 'Mettre des mots sur ce que tu entends',
        objective: 'appliquer le vocabulaire à de la vraie musique.',
        bonus: true,
        blocks: [
          {
            title: 'Écoute active',
            type: 'nouveau',
            items: [
              'Repérer pulsation, notes, accords majeurs/mineurs dans un morceau',
              'Mettre des mots sur ce que tu entends au quotidien',
            ],
          },
          {
            title: 'Bilan et suite',
            type: 'nouveau',
            items: [
              'Récap des notions du Déclic',
              'Aperçu de ce qui suit dans Les Repères',
            ],
          },
        ],
      },
    ],
    schedule: {
      day: 'Lundi',
      week: 'Semaine Théorie',
    },
    dates: [
      '14 septembre',
      '19 octobre',
      '16 novembre',
      '14 décembre',
    ],
    capacity: {
      min: 4,
      max: 9,
    },
  },
  {
    id: 'theorie-debutant-2',
    slug: 'theorie-debutant-2',
    title: 'Les Repères',
    technicalName: 'Débutant 2',
    emoji: '🧭',
    slogan: "Tu commences à sentir les choses, je te les rends claires.",
    niveau: 2,
    shortDescription: 'Découvre les bases de la musique de manière décomplexée et pratique.',
    fullDescription: 'Un module pour découvrir les fondamentaux de la musique sans pression. On explore les notes, les intervalles, les accords de base, le tout en jouant, en écoutant et en discutant. Pas de récitation par cœur, juste de la compréhension et du plaisir.',
    targetAudience: 'Personnes qui ont déjà quelques repères de base (ou ont suivi Débutant 1) et veulent commencer à explorer la musique concrètement. Aucun prérequis technique nécessaire.',
    whatYouDo: [
      'Découvrir les notes et leur organisation',
      'Comprendre les intervalles de manière intuitive',
      'Explorer les accords de base (majeurs, mineurs)',
      'Jouer et écouter pour ancrer les concepts',
      'Discuter et poser toutes tes questions sans jugement',
    ],
    highlights: [
      'Approche pratique et sensorielle',
      'Pas de solfège rébarbatif',
      'Ambiance décontractée et bienveillante',
      'Groupe de 4 à 9 personnes maximum',
    ],
    sessionContent: [
      {
        number: 1,
        title: 'Bases gammes & accords + mineure naturelle',
        objective: 'consolider le socle commun.',
        blocks: [
          {
            title: 'Rappels',
            type: 'rappel',
            items: [
              'Qu\'est-ce qu\'une gamme',
              'Intervalles de la gamme majeure',
              'Gammes majeures dans tous les tons',
              'Harmonisation de la gamme majeure',
              'Accords de triades : M / m / dim',
              'Fonctions des degrés I, IV, V, VII',
              'Accords majeurs, mineurs, diminués',
            ],
          },
          {
            title: 'Découverte de la gamme mineure naturelle',
            type: 'nouveau',
            items: ['Intervalles', 'Harmonisation', 'Mise en pratique (clavier / MAO)'],
          },
        ],
      },
      {
        number: 2,
        title: 'Les gammes mineures',
        objective: 'comprendre les variantes de la mineure et leur rôle harmonique.',
        blocks: [
          { title: 'Rappel', type: 'rappel', items: ['Gamme mineure naturelle'] },
          { title: 'Gamme mineure harmonique', type: 'nouveau', items: ['Sensible, tension'] },
          { title: 'Gamme mineure mélodique', type: 'nouveau', items: ['Logique fonctionnelle'] },
          {
            title: 'Comparaison des 3 gammes mineures',
            type: 'nouveau',
            items: ['Harmonisation (triades)', 'Écoute et applications musicales'],
          },
        ],
      },
      {
        number: 3,
        title: 'Accords de 7e & fonctions harmoniques',
        objective: 'enrichir l\'harmonie et structurer les progressions.',
        blocks: [
          {
            title: 'Construction des accords de 7e',
            type: 'nouveau',
            items: ['Maj7, 7, m7, m7♭5, dim7 (approche simple)'],
          },
          {
            title: 'Harmonisation',
            type: 'nouveau',
            items: ['Harmonisation de la gamme majeure en accords de 7e'],
          },
          {
            title: 'Fonctions harmoniques',
            type: 'nouveau',
            items: ['Tonique / Sous-dominante / Dominante', 'Introduction du II – V – I', 'En majeur', 'Mise en pratique et écoute'],
          },
        ],
      },
      {
        number: 4,
        title: 'Accords suspendus & enrichis',
        objective: 'comprendre la couleur et la tension non fonctionnelle.',
        blocks: [
          { title: 'Accords sus2 / sus4', type: 'nouveau', items: ['Notion de suspension / résolution'] },
          {
            title: 'Accords enrichis',
            type: 'nouveau',
            items: ['add9, 9, 11, 13 (logique générale)', 'Couleur vs fonction', 'Analyse de progressions courantes'],
          },
        ],
      },
      {
        number: 5,
        title: 'Gammes pentatoniques, blues & synthèse',
        objective: 'relier théorie, jeu et improvisation.',
        bonus: true,
        blocks: [
          { title: 'Gammes pentatoniques', type: 'nouveau', items: ['Majeure / mineure'] },
          { title: 'Gamme blues', type: 'nouveau', items: ['Blue note'] },
          {
            title: 'Synthèse',
            type: 'nouveau',
            items: ['Lien gammes ↔ accords', 'Impro guidée', 'Synthèse globale du cycle'],
          },
        ],
      },
    ],
    schedule: {
      day: 'Mardi',
      week: 'Semaine Théorie',
    },
    dates: [
      '15 septembre',
      '20 octobre',
      '17 novembre',
      '15 décembre',
    ],
    capacity: {
      min: 4,
      max: 9,
    },
  },
  {
    id: 'theorie-intermediaire-1',
    slug: 'theorie-intermediaire-1',
    title: 'La Structure',
    technicalName: 'Intermédiaire 1',
    emoji: '🧱',
    slogan: "Tu sais jouer, mais sais-tu vraiment pourquoi ça marche ?",
    niveau: 3,
    shortDescription: 'Approfondis ta compréhension musicale et développe ton autonomie.',
    fullDescription: 'Pour celles et ceux qui maîtrisent déjà les bases et veulent aller plus loin. On explore les modes, les fonctions harmoniques, les cadences, les substitutions. Toujours avec une approche pratique et une pédagogie adaptée au groupe.',
    targetAudience: 'Personnes qui connaissent déjà les bases (notes, intervalles, accords majeurs/mineurs) et veulent approfondir.',
    whatYouDo: [
      'Explorer les modes et leurs couleurs',
      'Comprendre les fonctions harmoniques',
      'Découvrir les cadences et leurs usages',
      'Expérimenter les substitutions d\'accords',
      'Analyser des morceaux pour comprendre leur structure',
    ],
    highlights: [
      'Approfondissement progressif et adapté',
      'Analyse de morceaux concrets',
      'Outils pour composer et improviser',
      'Groupe de 4 à 9 personnes maximum',
    ],
    sessionContent: [
      {
        number: 1,
        title: 'Les degrés de la gamme',
        objective: 'comprendre comment on nomme et utilise chaque degré.',
        blocks: [
          { title: 'Rappel', type: 'rappel', items: ['Gammes majeures/mineures, accords de base'] },
          {
            title: 'Les degrés',
            type: 'nouveau',
            items: [
              'Du I au VII, chaque degré porte un accord',
              'Le degré comme repère de position dans la gamme',
            ],
          },
          {
            title: 'Fonctions de base',
            type: 'nouveau',
            items: ['Tonique (I), sous-dominante (IV), dominante (V) : les 3 piliers'],
          },
        ],
      },
      {
        number: 2,
        title: 'Pourquoi un accord amène au suivant',
        objective: 'comprendre la logique des enchaînements.',
        blocks: [
          { title: 'Rappel', type: 'rappel', items: ['Degrés I, IV, V'] },
          {
            title: 'Tension et résolution',
            type: 'nouveau',
            items: [
              'La dominante (V) crée une tension',
              'La tonique (I) la résout',
              'Sentir cette tension à l\'oreille',
            ],
          },
          {
            title: 'Progressions courantes',
            type: 'nouveau',
            items: ['I-IV-V, I-V-vi-IV', 'Reconnaissance dans des morceaux connus'],
          },
        ],
      },
      {
        number: 3,
        title: 'Les cadences',
        objective: 'reconnaître les "ponctuations" d\'un morceau.',
        blocks: [
          { title: 'Rappel', type: 'rappel', items: ['Tension et résolution'] },
          { title: 'Cadence parfaite', type: 'nouveau', items: ['V-I, la conclusion classique'] },
          {
            title: 'Autres cadences',
            type: 'nouveau',
            items: [
              'Cadence plagale (IV-I)',
              'Cadence rompue (V-vi)',
              'À quoi ça sert dans un morceau (fin de phrase, surprise...)',
            ],
          },
        ],
      },
      {
        number: 4,
        title: 'Premiers pas dans les modes',
        objective: 'découvrir une autre couleur que majeur/mineur.',
        blocks: [
          { title: 'Rappel', type: 'rappel', items: ['Gamme majeure'] },
          {
            title: 'Qu\'est-ce qu\'un mode',
            type: 'nouveau',
            items: [
              'Une gamme majeure "décalée"',
              'Chaque mode a sa couleur (dorien, mixolydien...)',
            ],
          },
          {
            title: 'Reconnaître à l\'oreille',
            type: 'nouveau',
            items: ['Exemples de morceaux en mode dorien/mixolydien', 'Sentir la différence avec majeur/mineur classique'],
          },
        ],
      },
      {
        number: 5,
        title: 'Analyser un morceau',
        objective: 'mettre tout en pratique sur un vrai morceau.',
        bonus: true,
        blocks: [
          {
            title: 'Analyse guidée',
            type: 'nouveau',
            items: [
              'Repérer les degrés d\'un morceau simple',
              'Identifier les cadences',
              'Repérer la fonction de chaque accord',
            ],
          },
          {
            title: 'Vers l\'autonomie',
            type: 'nouveau',
            items: ['Outils pour analyser seul·e', 'Aperçu de ce qui suit dans L\'Exploration'],
          },
        ],
      },
    ],
    schedule: {
      day: 'Mercredi',
      week: 'Semaine Théorie',
    },
    dates: [
      '16 septembre',
      '21 octobre',
      '18 novembre',
      '16 décembre',
    ],
    capacity: {
      min: 4,
      max: 6,
    },
  },
  {
    id: 'theorie-intermediaire-2',
    slug: 'theorie-intermediaire-2',
    title: "L'Exploration",
    technicalName: 'Intermédiaire 2',
    emoji: '🔭',
    slogan: 'Un sujet, creusé à fond, à ton rythme.',
    niveau: 4,
    shortDescription: 'Creuse un sujet spécifique à chaque cours et explore-le dans tous les sens pour une compréhension approfondie.',
    fullDescription: 'Un module pour celles et ceux qui maîtrisent déjà les concepts d\'Intermédiaire 1 et veulent aller plus loin. À chaque séance, on prend un sujet précis et on le détricote dans tous les sens. Une approche de spécialité : un sujet, une séance, une exploration en profondeur.',
    targetAudience: 'Personnes qui ont maîtrisé les concepts du module Intermédiaire 1 (fonctions harmoniques, cadences, accords enrichis de base) et souhaitent approfondir des sujets spécifiques de manière détaillée. Ce module suppose que ces bases sont acquises et maîtrisées.',
    whatYouDo: [
      'Explorer un sujet spécifique par séance en profondeur',
      'Détricoter chaque concept dans tous les sens',
      'Découvrir les modes des gammes mineures (naturelle, harmonique, mélodique)',
      'Explorer le triton et toutes ses utilisations possibles',
      'Varier les approches d\'un même concept (6 façons de faire un II-V-I)',
    ],
    highlights: [
      'Approche de spécialité : un sujet, une séance',
      'Exploration approfondie plutôt que survol',
      'Compréhension complète de chaque concept',
      'Groupe de 4 à 6 personnes maximum',
    ],
    // Le contenu réel varie selon les envies du groupe (voir fullDescription) — exemples de sujets types ci-dessous
    sessionContent: [
      {
        number: 1,
        title: 'Les gammes mineures, en profondeur',
        objective: 'maîtriser les 3 mineures et leurs usages.',
        blocks: [
          { title: 'Rappel', type: 'rappel', items: ['Gamme mineure naturelle (vue dans Les Repères)'] },
          {
            title: 'Gamme mineure harmonique',
            type: 'nouveau',
            items: ['La sensible qui change tout', 'Une sonorité orientale, dramatique'],
          },
          {
            title: 'Gamme mineure mélodique',
            type: 'nouveau',
            items: ['Montée vs descente', 'Sa logique fonctionnelle en jazz'],
          },
        ],
      },
      {
        number: 2,
        title: 'Le triton, cet intervalle qui fait tout basculer',
        objective: 'comprendre et utiliser le triton.',
        blocks: [
          { title: 'Rappel', type: 'rappel', items: ['Les intervalles de base'] },
          {
            title: 'Qu\'est-ce que le triton',
            type: 'nouveau',
            items: ['L\'intervalle le plus instable', 'Pourquoi il crée une tension aussi forte'],
          },
          {
            title: 'Usages concrets',
            type: 'nouveau',
            items: ['Dans l\'accord de dominante 7', 'La substitution tritonique', 'Exemples dans des morceaux connus'],
          },
        ],
      },
      {
        number: 3,
        title: 'Un II-V-I, six façons de le jouer',
        objective: 'varier un enchaînement archi-classique.',
        blocks: [
          { title: 'Rappel', type: 'rappel', items: ['La cadence II-V-I'] },
          {
            title: 'Variations d\'accords',
            type: 'nouveau',
            items: ['Substitutions', 'Accords enrichis', 'Renversements'],
          },
          {
            title: 'Variations de couleur',
            type: 'nouveau',
            items: ['En majeur, en mineur', 'Avec des emprunts modaux'],
          },
        ],
      },
      {
        number: 4,
        title: 'Une esthétique au choix',
        objective: 'creuser un style musical précis (jazz, lo-fi, musique modale...).',
        blocks: [
          {
            title: 'Décortiquer une esthétique',
            type: 'nouveau',
            items: [
              'Écoute analytique de morceaux représentatifs',
              'Repérer les éléments harmoniques récurrents',
              'Comment les reproduire',
            ],
          },
        ],
      },
      {
        number: 5,
        title: 'La question qui te travaille',
        objective: 'séance libre, portée par les questions du groupe.',
        bonus: true,
        blocks: [
          {
            title: 'Sujet libre',
            type: 'nouveau',
            items: ['Une question ou un morceau apporté par le groupe', 'Exploration en profondeur, guidée'],
          },
        ],
      },
    ],
    schedule: {
      day: 'Jeudi',
      week: 'Semaine Théorie',
    },
    dates: [
      '17 septembre',
      '22 octobre',
      '19 novembre',
      '17 décembre',
    ],
    capacity: {
      min: 4,
      max: 6,
    },
  },
  {
    id: 'mao',
    slug: 'mao',
    title: 'MAO (Musique Assistée par Ordinateur)',
    niveau: 1,
    hidden: true,
    shortDescription: 'Crée ta musique avec les outils modernes, de manière accessible et créative.',
    fullDescription: 'Un module pour découvrir la création musicale avec un ordinateur. On explore les DAW (Logic, Ableton, Reaper...), les plugins, la composition, l\'arrangement, le mixage de base. L\'objectif : te donner les clés pour créer ta musique, même si tu débutes.',
    targetAudience: 'Débutant·es ou intermédiaires en MAO. Pas besoin d\'être un·e pro, juste avoir envie de créer.',
    whatYouDo: [
      'Découvrir les DAW et leur fonctionnement',
      'Composer tes premières pistes',
      'Explorer les plugins et effets',
      'Apprendre les bases du mixage',
      'Partager tes créations et recevoir des retours bienveillants',
    ],
    highlights: [
      'Approche pratique et créative',
      'Pas de jargon technique inutile',
      'Outils accessibles et modernes',
      'Groupe de 4 à 9 personnes maximum',
    ],
    schedule: {
      day: 'Mercredi',
      week: 'Semaine Pratique',
    },
    dates: [
      '16 septembre',
      '21 octobre',
      '18 novembre',
      '16 décembre',
    ],
    capacity: {
      min: 2,
      max: 4,
    },
  },
  {
    id: 'piano',
    slug: 'piano',
    title: 'Piano',
    niveau: 1,
    hidden: true,
    shortDescription: 'Apprends le piano dans une ambiance chill, avec une pédagogie moderne.',
    fullDescription: 'Un module pour découvrir ou progresser au piano. On travaille la technique de base, la lecture (sans pression), l\'accompagnement, l\'improvisation. Toujours en lien avec la théorie, mais de manière pratique et sensorielle.',
    targetAudience: 'Débutant·es ou personnes qui ont quelques bases et veulent progresser. Pas besoin d\'apporter de matériel, piano et synthé disponibles sur place.',
    whatYouDo: [
      'Développer ta technique de base',
      'Explorer l\'accompagnement et les accords',
      'Improviser et créer tes propres mélodies',
      'Jouer ensemble et partager des moments musicaux',
      'Pratiquer en rotation sur les instruments disponibles',
    ],
    highlights: [
      'Pédagogie adaptée à chacun·e',
      'Pas de pression sur la performance',
      'Lien constant avec la théorie',
      'Groupe de 4 à 9 personnes maximum',
    ],
    schedule: {
      day: 'Mardi',
      week: 'Semaine Pratique',
    },
    dates: [
      '15 septembre',
      '20 octobre',
      '17 novembre',
      '15 décembre',
    ],
    capacity: {
      min: 2,
      max: 4,
    },
  },
  {
    id: 'rythmique',
    slug: 'rythmique',
    title: 'Rythmique',
    niveau: 1,
    comingSoon: true,
    hidden: true,
    shortDescription: 'Développe ton sens du rythme de manière ludique et efficace.',
    fullDescription: 'Un module pour travailler le rythme, la pulsation, les patterns. On utilise le corps, la voix, des instruments de percussion, des outils visuels. L\'objectif : développer ton feeling rythmique de manière naturelle et agréable.',
    targetAudience: 'Tous niveaux. Que tu aies des difficultés avec le rythme ou que tu veuilles approfondir, ce module est fait pour toi.',
    whatYouDo: [
      'Développer ta pulsation interne',
      'Explorer les patterns rythmiques de base',
      'Travailler avec le corps et la voix',
      'Jouer ensemble sur des rythmes variés',
      'Comprendre les signatures rythmiques sans stress',
    ],
    highlights: [
      'Approche corporelle et sensorielle',
      'Pas de métronome oppressant',
      'Ambiance ludique et bienveillante',
      'Groupe de 4 à 9 personnes maximum',
    ],
    schedule: {
      day: 'Jeudi',
      week: 'Semaine Pratique',
    },
    dates: [
      '17 septembre',
      '22 octobre',
      '19 novembre',
      '17 décembre',
    ],
    capacity: {
      min: 4,
      max: 9,
    },
  },
];

export function getModuleBySlug(slug: string): Module | undefined {
  return modules.find((m) => m.slug === slug);
}
