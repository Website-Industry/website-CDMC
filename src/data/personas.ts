export interface Persona {
  id: string;
  slug: string;
  name: string;
  emoji: string;
  slogan: string; // accroche punchy, constat de la situation actuelle — cards + hero
  facts: string[];
  contradiction: string;
  struggles: string[];
  desire: string; // texte complet, utilisé pour la meta description de la page
  desireHeadline: string; // accroche courte, affichée en grand dans l'encart Aspiration
  desireDetail: string; // complément, affiché en dessous de l'accroche
  trigger: string; // citation tournée vers l'envie/le changement — distincte du slogan, sert de bascule vers "desire"
  likelyModuleSlugs: string[];
  likelyModuleNote: string;
}

export const personas: Persona[] = [
  {
    id: 'intuitif',
    slug: 'intuitif',
    name: "Les Intuitif·ves",
    emoji: '👂',
    slogan: "Je fais ce que je peux au feeling, mais je sais que je pourrais être plus juste, plus carré.",
    facts: [
      "Tu pratiques le chant ou un instrument au feeling",
      "Souvent dans des cadres informels : impro, jam, chant improvisé",
      "Un niveau musical léger à moyen, sans recherche de performance",
    ],
    contradiction: "tu vis la musique plus que tu ne la maîtrises techniquement : la justesse, le rythme et la précision restent approximatifs.",
    struggles: [
      "Une sensation de stagner, de tourner en rond dans ton feeling",
      "La frustration de faire \"un peu au hasard\", sans repères pour t'améliorer",
      "La peur que \"faire de la théorie\" soit trop scolaire, trop éloigné de ta pratique spontanée",
    ],
    desire: "Comprendre ce que tu fais pour mieux le faire. Pas juste mettre des mots sur une pratique déjà solide, mais vraiment monter en niveau : gagner en justesse, en rythme, en contrôle, grâce à la compréhension plutôt qu'au seul feeling.",
    desireHeadline: "Comprendre ce que tu fais, pour mieux le faire.",
    desireDetail: "Pas juste mettre des mots sur une pratique déjà solide : vraiment monter en niveau, en justesse, en rythme, en contrôle — grâce à la compréhension plutôt qu'au seul feeling.",
    trigger: "J'aimerais comprendre ce que je fais pour progresser, pas juste refaire pareil.",
    likelyModuleSlugs: ['theorie-debutant-1', 'theorie-debutant-2', 'theorie-intermediaire-1'],
    likelyModuleNote: "Le Déclic, Les Repères ou La Structure, selon les repères que tu as déjà.",
  },
  {
    id: 'diplome-frustre',
    slug: 'diplome-frustre',
    name: "Les Diplômé·es Frustré·es",
    emoji: '🎼',
    slogan: "Sept ans de conservatoire et je ne saurais pas improviser trois accords.",
    facts: [
      "Plusieurs années de conservatoire ou d'école de musique, souvent dans l'enfance",
      "Tu lis couramment une partition",
      "Une technique instrumentale solide, parfois même à un niveau avancé",
    ],
    contradiction: "tout a été appris par l'exécution et la reproduction, pas par la compréhension.",
    struggles: [
      "Un vide entre \"je sais jouer\" et \"je comprends ce que je joue\"",
      "Une forme de honte à l'idée d'admettre que des notions de base restent floues",
      "La peur de perdre du temps sur des choses que tu penses \"déjà savoir\"",
      "À l'inverse, la gêne de te retrouver dans un module trop basique pour ton niveau",
    ],
    desire: "Combler ce vide sans repartir de zéro, sans te sentir gêné ni traité comme un grand débutant.",
    desireHeadline: "Combler ce vide, sans repartir de zéro.",
    desireDetail: "Sans te sentir gêné, ni traité comme un grand débutant.",
    trigger: "Ce que je veux, c'est enfin comprendre ce que je joue depuis toutes ces années — sans repartir de zéro.",
    likelyModuleSlugs: ['theorie-intermediaire-1', 'theorie-intermediaire-2'],
    likelyModuleNote: "La Structure ou L'Exploration — le quiz permet d'éviter de te caser en débutant à cause d'un vocabulaire qui manque, pas d'un niveau qui manque.",
  },
  {
    id: 'curieux-debutant',
    slug: 'curieux-debutant',
    name: "Les Curieux·ses Débutant·es",
    emoji: '🌱',
    slogan: "Ce serait bien de comprendre un peu la musique avant de mourir.",
    facts: [
      "Aucune pratique musicale sérieuse, ou très occasionnelle",
      "Tu t'intéresses à la musique en tant qu'auditeur",
      "Une envie latente, parfois depuis longtemps",
    ],
    contradiction: "tu n'as jamais osé franchir le pas.",
    struggles: [
      "La peur du jugement",
      "Le syndrome du \"c'est trop tard pour moi\"",
      "Un mauvais souvenir de solfège scolaire : ennui, notation, pression",
      "L'appréhension de te retrouver mêlé à des gens qui ont déjà un niveau",
    ],
    desire: "Un premier pas accessible, dans un cadre où l'erreur est normale, sans enjeu de performance.",
    desireHeadline: "Un premier pas accessible.",
    desireDetail: "Dans un cadre où l'erreur est normale, sans enjeu de performance.",
    trigger: "Je n'y connais rien, mais j'ai toujours eu envie d'essayer.",
    likelyModuleSlugs: ['theorie-debutant-1'],
    likelyModuleNote: "Le Déclic, le point de départ pensé pour ça — aucun prérequis, aucune pression.",
  },
  {
    id: 'producteur-autodidacte',
    slug: 'producteur-autodidacte',
    name: "Les Producteur·rices Autodidactes",
    emoji: '🎛️',
    slogan: "Je fais de la musique depuis 15 ans sur Ableton, mais je ne saurais pas dire ce qu'est un accord de septième.",
    facts: [
      "Tu fais de la MAO depuis longtemps, parfois plus d'une décennie",
      "Tu maîtrises parfaitement ton DAW (Ableton, FL Studio...)",
      "Tu sais construire un morceau, un beat, une structure de production",
    ],
    contradiction: "tu as tout appris par tâtonnement, tutoriels et copier-coller de patterns qui sonnent bien, sans jamais poser de vocabulaire théorique dessus.",
    struggles: [
      "Un plafond de verre créatif : tu refais souvent les mêmes patterns d'accords ou de mélodies",
      "La frustration de \"chercher au pif\" dans ton piano roll jusqu'à ce que ça sonne juste",
      "Le sentiment que la théorie musicale est un monde acoustique, déconnecté de ta pratique sur écran",
      "La peur que ce soit trop abstrait, pas transposable à ton usage",
    ],
    desire: "Comprendre l'harmonie et la théorie pour débloquer ta créativité en production : composer plus vite, plus consciemment, oser des choix moins évidents plutôt que de rester sur les mêmes formules qui marchent par hasard.",
    desireHeadline: "Débloquer ta créativité en production.",
    desireDetail: "Comprendre l'harmonie pour composer plus vite, plus consciemment, et oser des choix moins évidents — plutôt que rester sur les mêmes formules qui marchent par hasard.",
    trigger: "Ce que je veux, c'est comprendre pourquoi ça marche, pour sortir enfin des mêmes patterns.",
    likelyModuleSlugs: ['theorie-debutant-2', 'theorie-intermediaire-1', 'theorie-intermediaire-2'],
    likelyModuleNote: "Variable selon ton expérience réelle : ça va des Repères (pour consolider les bases) jusqu'à L'Exploration (si ton oreille de producteur a déjà développé une bonne intuition harmonique).",
  },
];

export function getPersonaBySlug(slug: string): Persona | undefined {
  return personas.find((p) => p.slug === slug);
}
