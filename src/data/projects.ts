export interface ProjectSummary {
  slug: string;
  title: string;
  status: string;
  context: string;
  contribution?: string;
  caseStudyUrl?: string;
  tags: string[];
}

export interface Project extends ProjectSummary {
  metaDescription: string;
  role: string;
  image?: string;
  imageAlt?: string;
  sourceUrl?: string;
  caseStudyUrl: string;
  privateSource?: boolean;
  sections: { title: string; text?: string; items?: string[] }[];
}

export const professionalProjects = [
  {
    title: 'Château La Canorgue',
    url: 'https://chateaulacanorgue.com/',
    capture: 'canorgue',
    alt: 'Page Au cœur du parc du Luberon, avec le jardin du domaine viticole.',
    summary: 'J’ai développé les pages intérieures du site et sa version anglaise. Pour la boutique privée, j’ai créé le parcours de commande, du panier à l’enregistrement de la commande.',
    tags: ['PHP', 'MVC interne', 'MySQL', 'JavaScript'],
    details: {
      title: 'Boutique et site bilingue',
      paragraphs: [
        'Le parcours regroupe le panier, la saisie des informations client et la validation de la commande. J’ai aussi travaillé sur l’interface d’administration de la boutique.',
        'Pour le site bilingue, j’ai géré les traductions, les adresses des pages en français et en anglais et les redirections. Un développeur senior de l’équipe a réalisé la page d’accueil.',
      ],
    },
  },
  {
    title: 'GRCA',
    url: 'https://grca-courtier-assurance.fr/',
    capture: 'grca',
    alt: 'Accueil du cabinet GRCA présentant ses solutions d’assurance.',
    summary: 'J’ai repris le site d’un cabinet de courtage en assurances pour en refaire l’interface sous WordPress. Avec Elementor, j’ai retravaillé la mise en page et la hiérarchie des contenus.',
    tags: ['WordPress', 'Elementor'],
  },
];

export const clarifyCheck = {
  slug: 'clarifycheck',
  title: 'ClarifyCheck',
  metaDescription: 'ClarifyCheck aide à préparer une démission ou une location. Deux questionnaires adaptent les points à vérifier aux réponses de chacun.',
  status: 'Projet personnel · code source disponible',
  context: 'Préparer une démission ou une location avec des points à vérifier ciblés.',
  role: 'Conception, développement et déploiement',
  tags: ['PHP', 'Symfony', 'Twig', 'PHPUnit'],
  image: '/images/projects/clarifycheck/clarifycheck-home.png',
  imageAlt: 'Accueil de ClarifyCheck avec les questionnaires démission et location.',
  sourceUrl: 'https://github.com/MrFOX17000/clarifycheck',
  caseStudyUrl: '/projets/clarifycheck/',
  sections: [],
} satisfies Project;

type LocalProject = ProjectSummary & { caseStudyUrl?: never };

export const personalProjects: (Project | LocalProject)[] = [
  {
    slug: 'lifeplay',
    title: 'LIFEPLAY',
    metaDescription: 'LIFEPLAY simule un premier emménagement ou un premier emploi. On peut revenir sur une décision pour découvrir les conséquences d’un autre choix.',
    status: 'En développement · Fonctionnel en local',
    context: 'Que se passe-t-il si je fais un autre choix ? Dans LIFEPLAY, on peut rejouer son premier emménagement ou ses débuts dans un emploi et découvrir les conséquences de ses décisions.',
    contribution: 'J’ai séparé le moteur de décisions de Symfony pour pouvoir tester les parcours indépendamment de l’interface.',
    role: 'Conception et développement',
    tags: ['PHP', 'Symfony', 'PHPUnit', 'Playwright'],
    caseStudyUrl: '/projets/lifeplay/',
    privateSource: true,
    sections: [
      { title: 'Mon premier appartement', text: 'Dans ce parcours, on simule un premier emménagement avec un budget fictif. On peut ensuite préparer son propre projet à l’aide d’une liste de démarches classées par priorité, avec les sources à consulter.' },
      { title: 'Revenir sur un choix', text: 'On peut reprendre une décision passée pour essayer une autre option. Le moteur rejoue l’historique des décisions jusqu’à ce point pour retrouver la situation de départ.' },
      { title: 'Le moteur de décisions', text: 'J’ai isolé les règles de décision dans du code PHP indépendant de Symfony. Les contenus des parcours sont versionnés en YAML. Symfony 7.4 et Twig assurent la présentation. La progression reste en session, sans compte ni base de données.' },
      { title: 'Ce que je vérifie', items: [
        'Avec PHPUnit, je teste la logique du moteur indépendamment de l’interface. D’autres tests portent sur les contenus et les parcours HTTP.',
        'Avec Playwright, je vérifie les interactions dans le navigateur, notamment la navigation au clavier, l’accessibilité et le fonctionnement sans JavaScript.',
      ] },
    ],
  },
  {
    slug: 'pousse-co',
    title: 'Pousse & Co',
    status: 'En développement · Projet local',
    context: 'Je fais évoluer un site vitrine de plantes et d’ateliers vers une boutique en ligne.',
    contribution: 'J’ai travaillé sur le catalogue et son interface d’administration avec Symfony. Ces deux éléments sont en place. La vente en ligne est encore en développement. Des tests automatisés m’aident à repérer les changements d’affichage.',
    tags: ['PHP', 'Symfony 7.4 LTS', 'PostgreSQL', 'Docker'],
  },
  clarifyCheck,
  {
    slug: 'reelics',
    title: 'REELICS',
    metaDescription: 'Avec REELICS, on ouvre des packs de cartes de films et de séries pour constituer sa collection. Je développe ce prototype avec Symfony et Nuxt.',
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
    metaDescription: 'Atelier Moka est un prototype de café céramique fictif. On y choisit une pièce dans le catalogue et on simule une réservation en quatre étapes.',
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

// Seules les fiches existantes alimentent les routes et le sitemap.
export const projects = personalProjects.filter((project): project is Project => 'sections' in project);
