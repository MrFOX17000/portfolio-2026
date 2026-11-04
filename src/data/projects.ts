export interface Project {
  slug: string;
  title: string;
  status: string;
  context: string;
  role: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  demoUrl?: string;
  sourceUrl?: string;
  caseStudyUrl: string;
  privateSource?: boolean;
  sections: { title: string; text?: string; items?: string[] }[];
}

export const projects: Project[] = [
  {
    slug: 'lifeplay',
    title: 'LIFEPLAY',
    status: 'En développement · fonctionnel en local',
    context: 'Explorer les choix du quotidien à travers des aventures interactives.',
    role: 'Conception et développement',
    tags: ['PHP', 'Symfony', 'Twig', 'PHPUnit', 'Playwright'],
    caseStudyUrl: '/projets/lifeplay/',
    privateSource: true,
    sections: [
      { title: 'Deux façons d’apprendre', text: 'Simuler un premier appartement ou un premier emploi, puis préparer sa situation avec une checklist sourcée.' },
      { title: 'Mon travail', items: ['Moteur de décisions et de conséquences, avec budget fictif.', 'Reprise d’une décision par rejeu de son historique.', 'Carnet de notions, questionnaires et checklists priorisées.'] },
      { title: 'Choix techniques', text: 'Symfony 7.4, Twig et contenus YAML versionnés. Le moteur métier est indépendant du framework. L’état des parcours reste temporairement en session, sans compte ni base de données.' },
      { title: 'Vérification', text: 'Le dépôt contient des tests PHPUnit du moteur, des contenus et des parcours HTTP, ainsi que des tests Playwright du clavier, de l’accessibilité et du fonctionnement sans JavaScript.' },
      { title: 'Statut', text: 'Projet personnel en développement. Versions locales fonctionnelles ; aucune démonstration publique confirmée. Code source privé.' },
    ],
  },
  {
    slug: 'clarifycheck',
    title: 'ClarifyCheck',
    status: 'En production · démo publique',
    context: 'Préparer une démission ou une location avec des points à vérifier ciblés.',
    role: 'Conception, développement et déploiement',
    tags: ['PHP', 'Symfony', 'Twig', 'PHPUnit'],
    image: '/images/projects/clarifycheck/clarifycheck-home.png',
    imageAlt: 'Accueil de ClarifyCheck : questionnaires démission et location.',
    demoUrl: 'https://clarifycheck.alwaysdata.net',
    sourceUrl: 'https://github.com/MrFOX17000/clarifycheck',
    caseStudyUrl: '/projets/clarifycheck/',
    sections: [],
  },
  {
    slug: 'reelics',
    title: 'REELICS',
    status: 'Prototype en développement',
    context: 'Collectionner des cartes de films et de séries, de l’ouverture du pack à la collection.',
    role: 'Conception et développement',
    tags: ['Symfony', 'Nuxt', 'TypeScript', 'PostgreSQL', 'Three.js'],
    caseStudyUrl: '/projets/reelics/',
    privateSource: true,
    sections: [
      { title: 'Le projet', text: 'Une application de collection autour du cinéma et des séries. Le premier jalon relie création de compte, ouverture de pack et consultation des cartes obtenues.' },
      { title: 'Mon travail', items: ['API Symfony et interface Nuxt.', 'Génération des cartes côté serveur et persistance dans la collection.', 'Expérience d’ouverture, présentation des cartes et effets avec Three.js.'] },
      { title: 'Choix techniques', text: 'Symfony 7.4 et Doctrine pour l’API ; Nuxt, Vue et TypeScript pour le frontend ; PostgreSQL avec Docker Compose. L’ouverture d’un pack est transactionnelle et conserve son résultat.' },
      { title: 'Vérification', text: 'Le dépôt contient des tests PHPUnit du domaine, de la persistance et de l’ouverture concurrente des packs, ainsi que des outils de tests frontend Vitest et Playwright.' },
      { title: 'Statut', text: 'Prototype personnel en développement, sans démonstration publique confirmée. Code source privé.' },
    ],
  },
  {
    slug: 'atelier-moka',
    title: 'Atelier Moka',
    status: 'Prototype fonctionnel · concept fictif',
    context: 'Choisir une céramique et préparer une réservation dans un café fictif.',
    role: 'Développement frontend',
    tags: ['TypeScript', 'Vite', 'HTML', 'CSS'],
    caseStudyUrl: '/projets/atelier-moka/',
    sourceUrl: 'https://github.com/MrFOX17000/atelier-moka',
    sections: [
      { title: 'Le projet', text: 'Un café céramique fictif à Aix-en-Provence : catalogue filtrable et parcours de réservation en quatre étapes.' },
      { title: 'Mon travail', items: ['Filtres, tri, recherche et sélection de pièces.', 'Validation des créneaux, participants, coordonnées et estimation du prix.', 'Sauvegarde et restauration du brouillon dans le navigateur.'] },
      { title: 'Choix techniques', text: 'TypeScript strict, Vite et CSS natif, sans framework ni backend. L’état, les règles de validation et les fonctions de rendu sont séparés.' },
      { title: 'Vérification', text: 'Les tests Node couvrent calculs, filtres, validations et stockage. Le dépôt documente aussi les vérifications responsive et clavier.' },
      { title: 'Limites', text: 'Le formulaire ne réserve aucune table, n’envoie aucun e-mail et ne déclenche aucun paiement. Les disponibilités sont des données de démonstration ; certains visuels du projet sont générés et documentés dans le dépôt.' },
    ],
  },
];
