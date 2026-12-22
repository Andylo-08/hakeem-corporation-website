import { SITE_CONFIG } from '../config/siteConfig';

export type ProgramCategoryId =
  | 'hotellerie-restauration'
  | 'informatique-maintenance'
  | 'electricite-technique'
  | 'mode-stylisme'
  | 'beaute-esthetique'
  | 'graphisme'
  | 'langues';

export interface ProgramCategory {
  id: ProgramCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  image?: string;
  imageAlt?: string;
  accentTone: 'navy' | 'blue' | 'gold' | 'slate';
}

export interface Program {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  categoryId: ProgramCategoryId;
  trainingDurationMonths: number;
  internshipDurationMonths: number;
  durationLabel: string;
  internshipLabel: string | null;
  totalDurationNote?: string;
  tuitionFeeFCFA: number;
  description: string;
  objectives: string[];
  levelOptions?: string[];
  attestation: string;
  image?: string;
  imageAlt?: string;
  pricingNotice?: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_vocational_training_1797786639795.jpg',
  pastry: '/src/assets/images/domain_pastry_cake_1797786637912.jpg',
  culinary: '/src/assets/images/domain_culinary_hospitality_1797786640659.jpg',
  it: '/src/assets/images/domain_it_maintenance_1797786639910.jpg',
  electrical: '/src/assets/images/domain_electrical_craft_1797786640492.jpg',
  fashion: '/src/assets/images/domain_fashion_atelier_1797786641672.jpg',
} as const;

export const PROGRAM_CATEGORIES: ProgramCategory[] = [
  {
    id: 'hotellerie-restauration',
    label: 'Hôtellerie et restauration',
    shortLabel: 'Hôtellerie & restauration',
    description:
      'Pâtisserie, cuisine et métiers de l’accueil et du service structurés autour de la pratique.',
    image: IMAGES.culinary,
    imageAlt: 'Illustration des métiers de la cuisine professionnelle et du service de restauration',
    accentTone: 'gold',
  },
  {
    id: 'informatique-maintenance',
    label: 'Informatique et maintenance',
    shortLabel: 'Informatique & maintenance',
    description:
      'Diagnostic matériel, maintenance d’équipements informatiques et réparation téléphonique.',
    image: IMAGES.it,
    imageAlt: 'Illustration d’un atelier de maintenance informatique et électronique',
    accentTone: 'blue',
  },
  {
    id: 'electricite-technique',
    label: 'Électricité et métiers techniques',
    shortLabel: 'Électricité bâtiment',
    description:
      'Installation électrique bâtiment, lecture de schémas et règles de sécurité sur chantier.',
    image: IMAGES.electrical,
    imageAlt: 'Illustration d’un tableau électrique bâtiment et des gestes de contrôle technique',
    accentTone: 'navy',
  },
  {
    id: 'mode-stylisme',
    label: 'Mode et stylisme',
    shortLabel: 'Mode & stylisme',
    description:
      'Couture, coupe, modélisme et création textile orientés vers la confection professionnelle.',
    image: IMAGES.fashion,
    imageAlt: 'Illustration d’un atelier de couture, modélisme et création textile',
    accentTone: 'gold',
  },
  {
    id: 'beaute-esthetique',
    label: 'Beauté et esthétique',
    shortLabel: 'Beauté & esthétique',
    description:
      'Techniques de coiffure, soins esthétiques, maquillage professionnel et onglerie.',
    accentTone: 'slate',
  },
  {
    id: 'graphisme',
    label: 'Graphisme',
    shortLabel: 'Graphisme',
    description:
      'Conception de supports visuels imprimés et numériques pour la communication des organisations.',
    accentTone: 'blue',
  },
  {
    id: 'langues',
    label: 'Langues',
    shortLabel: 'Langues',
    description:
      'Parcours linguistiques en arabe, anglais et chinois mandarin orientés vers la communication.',
    accentTone: 'navy',
  },
];

const DEFAULT_ATTESTATION = 'Attestation de fin de formation délivrée par Hakeem Corporation SARL';

export const PROGRAMS: Program[] = [
  {
    id: 1,
    slug: 'patisserie',
    title: 'Pâtisserie',
    shortTitle: 'Pâtisserie',
    categoryId: 'hotellerie-restauration',
    trainingDurationMonths: 1,
    internshipDurationMonths: 1,
    durationLabel: '1 mois de formation',
    internshipLabel: '1 mois de stage',
    tuitionFeeFCFA: 45000,
    description:
      'Apprentissage pratique des bases de la pâtisserie artisanale, des préparations sucrées, du montage et de la finition de gâteaux.',
    objectives: [
      'Maîtriser les pâtes de base, crèmes et glaçages courants.',
      'Appliquer les règles d’hygiène et de sécurité alimentaire en atelier.',
      'Réaliser des présentations soignées adaptées à une clientèle exigeante.',
    ],
    attestation: DEFAULT_ATTESTATION,
    image: IMAGES.pastry,
    imageAlt: 'Illustration du métier de pâtissier lors de la finition d’un gâteau',
  },
  {
    id: 2,
    slug: 'cuisine',
    title: 'Cuisine',
    shortTitle: 'Cuisine',
    categoryId: 'hotellerie-restauration',
    trainingDurationMonths: 1,
    internshipDurationMonths: 1,
    durationLabel: '1 mois de formation',
    internshipLabel: '1 mois de stage',
    tuitionFeeFCFA: 40000,
    description:
      'Initiation et mise en pratique des techniques culinaires essentielles, de la préparation des ingrédients jusqu’au dressage.',
    objectives: [
      'Organiser son poste de travail et gérer les préparations préliminaires.',
      'Maîtriser les cuissons fondamentales et l’assaisonnement équilibré.',
      'Respecter les normes d’hygiène et de conservation des denrées.',
    ],
    attestation: DEFAULT_ATTESTATION,
    image: IMAGES.culinary,
    imageAlt: 'Illustration d’un chef dressant une assiette en cuisine professionnelle',
  },
  {
    id: 3,
    slug: 'pack-complet-hotellerie-restauration',
    title: 'Pack complet hôtellerie-restauration',
    shortTitle: 'Pack hôtellerie-restauration',
    categoryId: 'hotellerie-restauration',
    trainingDurationMonths: 3,
    internshipDurationMonths: 2,
    durationLabel: '3 mois de formation',
    internshipLabel: '2 mois de stage',
    tuitionFeeFCFA: 80000,
    description:
      'Parcours polyvalent combinant bases culinaires, pâtisserie, organisation du service et accueil client en environnement hôtelier.',
    objectives: [
      'Acquérir une vision transversale de la cuisine, de la pâtisserie et de la salle.',
      'Adopter une posture professionnelle d’accueil et de service.',
      'Consolider ses acquis lors d’un stage pratique de deux mois.',
    ],
    attestation: DEFAULT_ATTESTATION,
    image: IMAGES.culinary,
    imageAlt: 'Illustration des métiers polyvalents de l’hôtellerie et de la restauration',
  },
  {
    id: 4,
    slug: 'hotellerie-restauration-cursus-approfondi',
    title: 'Hôtellerie-restauration — Cursus approfondi',
    shortTitle: 'Hôtellerie (Cursus approfondi)',
    categoryId: 'hotellerie-restauration',
    trainingDurationMonths: 9,
    internshipDurationMonths: 3,
    durationLabel: '9 mois de formation',
    internshipLabel: '3 mois de stage',
    totalDurationNote: 'Durée totale indicative : 1 an',
    tuitionFeeFCFA: 260000,
    description:
      'Formation longue structurée autour des techniques approfondies de cuisine, pâtisserie, service en salle et organisation opérationnelle.',
    objectives: [
      'Approfondir la production culinaire et pâtissière à cadence professionnelle.',
      'Comprendre les standards de gestion de service et d’accueil en hôtellerie.',
      'Développer son autonomie durant trois mois d’immersion pratique.',
    ],
    attestation: DEFAULT_ATTESTATION,
    image: IMAGES.pastry,
    imageAlt: 'Illustration d’un cursus approfondi en arts culinaires et pâtisserie',
  },
  {
    id: 5,
    slug: 'maintenance-informatique-standard',
    title: 'Maintenance informatique — Standard',
    shortTitle: 'Maintenance IT — Standard',
    categoryId: 'informatique-maintenance',
    trainingDurationMonths: 3,
    internshipDurationMonths: 2,
    durationLabel: '3 mois de formation',
    internshipLabel: '2 mois de stage',
    tuitionFeeFCFA: 110000,
    description:
      'Formation pratique axée sur le diagnostic, l’entretien préventif, le dépannage matériel et l’installation de systèmes courants.',
    objectives: [
      'Identifier et remplacer les composants défectueux d’un poste informatique.',
      'Installer, configurer et sécuriser un environnement bureautique courant.',
      'Mettre en pratique les méthodes de diagnostic lors d’un stage de deux mois.',
    ],
    attestation: DEFAULT_ATTESTATION,
    image: IMAGES.it,
    imageAlt: 'Illustration d’un poste de diagnostic et maintenance informatique',
  },
  {
    id: 6,
    slug: 'maintenance-informatique-cursus-approfondi',
    title: 'Maintenance informatique — Cursus approfondi',
    shortTitle: 'Maintenance IT — Approfondi',
    categoryId: 'informatique-maintenance',
    trainingDurationMonths: 9,
    internshipDurationMonths: 3,
    durationLabel: '9 mois de formation',
    internshipLabel: '3 mois de stage',
    totalDurationNote: 'Durée totale indicative : 1 an',
    tuitionFeeFCFA: 280000,
    description:
      'Parcours complet couvrant la maintenance matérielle avancée, la résolution de pannes complexes, les systèmes et le suivi d’un parc.',
    objectives: [
      'Réaliser des diagnostics approfondis sur postes fixes et ordinateurs portables.',
      'Structurer des interventions de maintenance corrective et préventive.',
      'Renforcer son expérience terrain par trois mois de stage encadré.',
    ],
    attestation: DEFAULT_ATTESTATION,
    image: IMAGES.it,
    imageAlt: 'Illustration d’une intervention technique approfondie sur matériel informatique',
  },
  {
    id: 7,
    slug: 'electricite-batiment-standard',
    title: 'Électricité bâtiment — Standard',
    shortTitle: 'Électricité — Standard',
    categoryId: 'electricite-technique',
    trainingDurationMonths: 6,
    internshipDurationMonths: 2,
    durationLabel: '6 mois de formation',
    internshipLabel: '2 mois de stage',
    tuitionFeeFCFA: 160000,
    description:
      'Acquisition des compétences fondamentales en installation électrique domestique et tertiaire simple, dans le respect des consignes de sécurité.',
    objectives: [
      'Lire et exécuter un schéma électrique de base pour le bâtiment.',
      'Poser, raccorder et tester les circuits d’éclairage et prises de courant.',
      'Appliquer systématiquement les règles de prévention des risques électriques.',
    ],
    attestation: DEFAULT_ATTESTATION,
    image: IMAGES.electrical,
    imageAlt: 'Illustration d’une installation de tableau électrique bâtiment',
  },
  {
    id: 8,
    slug: 'electricite-batiment-cursus-approfondi',
    title: 'Électricité bâtiment — Cursus approfondi',
    shortTitle: 'Électricité — Approfondi',
    categoryId: 'electricite-technique',
    trainingDurationMonths: 9,
    internshipDurationMonths: 3,
    durationLabel: '9 mois de formation',
    internshipLabel: '3 mois de stage',
    totalDurationNote: 'Durée totale indicative : 1 an',
    tuitionFeeFCFA: 280000,
    description:
      'Formation complète dédiée aux installations électriques bâtiment plus complexes, au câblage de tableaux et au contrôle de conformité.',
    objectives: [
      'Dimensionner et assembler un tableau de distribution soigné et sécurisé.',
      'Diagnostiquer et corriger les défauts sur une installation existante.',
      'Valider les réflexes professionnels grâce à trois mois de stage.',
    ],
    attestation: DEFAULT_ATTESTATION,
    image: IMAGES.electrical,
    imageAlt: 'Illustration d’un contrôle au multimètre sur armoire électrique',
  },
  {
    id: 9,
    slug: 'couture-styliste-modeliste-standard',
    title: 'Couture styliste-modéliste — Standard',
    shortTitle: 'Couture — Standard',
    categoryId: 'mode-stylisme',
    trainingDurationMonths: 6,
    internshipDurationMonths: 2,
    durationLabel: '6 mois de formation',
    internshipLabel: '2 mois de stage',
    tuitionFeeFCFA: 180000,
    description:
      'Apprentissage structuré de la prise de mesures, du patronage de base, de la coupe et de l’assemblage de vêtements sur mesure.',
    objectives: [
      'Élaborer des patrons de base adaptés à différentes morphologies.',
      'Maîtriser les techniques de coupe et de piquage sur machine.',
      'Perfectionner les finitions en situation réelle lors d’un stage de deux mois.',
    ],
    attestation: DEFAULT_ATTESTATION,
    image: IMAGES.fashion,
    imageAlt: 'Illustration d’un atelier de stylisme, patronage et couture',
  },
  {
    id: 10,
    slug: 'couture-styliste-modeliste-cursus-approfondi',
    title: 'Couture styliste-modéliste — Cursus approfondi',
    shortTitle: 'Couture — Approfondi',
    categoryId: 'mode-stylisme',
    trainingDurationMonths: 9,
    internshipDurationMonths: 3,
    durationLabel: '9 mois de formation',
    internshipLabel: '3 mois de stage',
    totalDurationNote: 'Durée totale indicative : 1 an',
    tuitionFeeFCFA: 260000,
    description:
      'Parcours complet approfondissant la création de modèles, le modélisme élaboré, le montage soigné et la préparation d’une ligne de confection.',
    objectives: [
      'Concevoir et adapter des modèles variés du croquis à la pièce finie.',
      'Soigner le tombé, les doublures et les finitions haut de gamme.',
      'Développer sa régularité d’atelier pendant trois mois de stage.',
    ],
    attestation: DEFAULT_ATTESTATION,
    image: IMAGES.fashion,
    imageAlt: 'Illustration de tissus, ciseaux et mannequin dans un atelier de couture',
  },
  {
    id: 11,
    slug: 'reparation-telephonique',
    title: 'Réparation téléphonique',
    shortTitle: 'Réparation téléphonique',
    categoryId: 'informatique-maintenance',
    trainingDurationMonths: 2,
    internshipDurationMonths: 0,
    durationLabel: '2 mois de formation',
    internshipLabel: null,
    tuitionFeeFCFA: 80000,
    description:
      'Formation pratique ciblée sur le démontage soigné, le diagnostic des pannes courantes et le remplacement de composants mobiles.',
    objectives: [
      'Identifier les pannes matérielles et logicielles les plus fréquentes.',
      'Manipuler les outils de précision avec soin lors du démontage.',
      'Effectuer les vérifications fonctionnelles avant restitution au client.',
    ],
    attestation: DEFAULT_ATTESTATION,
    image: IMAGES.it,
    imageAlt: 'Illustration d’outillage de précision pour réparation électronique',
  },
  {
    id: 12,
    slug: 'esthetique-et-coiffure',
    title: 'Esthétique et coiffure',
    shortTitle: 'Esthétique & coiffure',
    categoryId: 'beaute-esthetique',
    trainingDurationMonths: 3,
    internshipDurationMonths: 0,
    durationLabel: '3 mois de formation',
    internshipLabel: null,
    tuitionFeeFCFA: 110000,
    description:
      'Programme combinant les fondamentaux des soins esthétiques et des techniques de coiffure pour intervenir en salon ou à son compte.',
    objectives: [
      'Acquérir les gestes essentiels en soins esthétiques et hygiène du poste.',
      'Réaliser des prestations de coiffure structurées et adaptées.',
      'Soigner l’accueil, le conseil client et la présentation professionnelle.',
    ],
    attestation: DEFAULT_ATTESTATION,
  },
  {
    id: 13,
    slug: 'coiffure-simple-femme',
    title: 'Coiffure simple femme',
    shortTitle: 'Coiffure simple femme',
    categoryId: 'beaute-esthetique',
    trainingDurationMonths: 2,
    internshipDurationMonths: 0,
    durationLabel: '2 mois de formation',
    internshipLabel: null,
    tuitionFeeFCFA: 60000,
    description:
      'Apprentissage pratique des techniques de coiffure féminine courante, de l’entretien capillaire et de la mise en forme.',
    objectives: [
      'Maîtriser la préparation du cheveu et les bases du coiffage.',
      'Réaliser avec netteté les prestations de coiffure du quotidien.',
      'Appliquer les règles d’hygiène et de désinfection du matériel.',
    ],
    attestation: DEFAULT_ATTESTATION,
  },
  {
    id: 14,
    slug: 'make-up-et-onglerie',
    title: 'Make-up et onglerie',
    shortTitle: 'Make-up & onglerie',
    categoryId: 'beaute-esthetique',
    trainingDurationMonths: 2,
    internshipDurationMonths: 0,
    durationLabel: '2 mois de formation',
    internshipLabel: null,
    tuitionFeeFCFA: 70000,
    description:
      'Formation dédiée aux techniques de maquillage harmonieux et aux soins et finitions d’onglerie dans un cadre professionnel.',
    objectives: [
      'Adapter le maquillage aux traits du visage et au contexte de l’événement.',
      'Réaliser la préparation et les finitions soignées en onglerie.',
      'Maintenir un espace de travail propre, organisé et rassurant.',
    ],
    attestation: DEFAULT_ATTESTATION,
  },
  {
    id: 15,
    slug: 'graphisme',
    title: 'Graphisme',
    shortTitle: 'Graphisme',
    categoryId: 'graphisme',
    trainingDurationMonths: 2,
    internshipDurationMonths: 0,
    durationLabel: '2 mois de formation',
    internshipLabel: null,
    tuitionFeeFCFA: 60000,
    description:
      'Initiation pratique à la conception visuelle pour créer des supports de communication cohérents destinés à l’impression et au numérique.',
    objectives: [
      'Appliquer les fondamentaux de la mise en page, de la typographie et des couleurs.',
      'Concevoir des affiches, flyers et visuels de communication lisibles.',
      'Préparer correctement ses fichiers pour la diffusion imprimée ou digitale.',
    ],
    attestation: DEFAULT_ATTESTATION,
  },
  {
    id: 16,
    slug: 'arabe-coranique-et-conversation',
    title: 'Arabe coranique et conversation',
    shortTitle: 'Arabe coranique & conversation',
    categoryId: 'langues',
    trainingDurationMonths: 3,
    internshipDurationMonths: 0,
    durationLabel: '3 mois de formation',
    internshipLabel: null,
    tuitionFeeFCFA: 60000,
    description:
      'Parcours progressif associant lecture et compréhension de l’arabe coranique à la pratique de la conversation courante.',
    objectives: [
      'Consolidation de la lecture et de la prononciation.',
      'Acquisition d’un vocabulaire usuel pour échanger au quotidien.',
      'Pratique régulière de la compréhension et de l’expression orale.',
    ],
    levelOptions: ['Débutant', 'Intermédiaire', 'À évaluer'],
    attestation: DEFAULT_ATTESTATION,
  },
  {
    id: 17,
    slug: 'anglais-parle',
    title: 'Anglais parlé',
    shortTitle: 'Anglais parlé',
    categoryId: 'langues',
    trainingDurationMonths: 1,
    internshipDurationMonths: 0,
    durationLabel: '1 mois de formation',
    internshipLabel: null,
    tuitionFeeFCFA: 30000,
    description:
      'Session intensive centrée sur l’expression orale et la compréhension de situations simples de la vie courante.',
    objectives: [
      'Prendre la parole avec davantage d’aisance dans des échanges courants.',
      'Enrichir le vocabulaire de base et les structures usuelles.',
      'Développer l’écoute active à travers des mises en situation.',
    ],
    levelOptions: ['Débutant', 'Faux débutant', 'Intermédiaire'],
    attestation: DEFAULT_ATTESTATION,
  },
  {
    id: 18,
    slug: 'anglais-professionnel',
    title: 'Anglais professionnel',
    shortTitle: 'Anglais professionnel',
    categoryId: 'langues',
    trainingDurationMonths: 3,
    internshipDurationMonths: 0,
    durationLabel: '3 mois de formation',
    internshipLabel: null,
    tuitionFeeFCFA: 50000,
    description:
      'Formation orientée vers la communication écrite et orale en contexte professionnel : accueil, réunions, correspondance et présentation.',
    objectives: [
      'Conduire un échange professionnel clair à l’oral et à l’écrit.',
      'Acquérir le lexique utile en entreprise et dans le service client.',
      'Structurer une présentation ou un courriel professionnel simple.',
    ],
    levelOptions: ['Débutant', 'Intermédiaire', 'Avancé', 'À évaluer'],
    attestation: DEFAULT_ATTESTATION,
  },
  {
    id: 19,
    slug: 'chinois-mandarin-a1-a2-a3',
    title: 'Chinois mandarin A1, A2 et A3',
    shortTitle: 'Chinois mandarin A1–A3',
    categoryId: 'langues',
    trainingDurationMonths: 3,
    internshipDurationMonths: 0,
    durationLabel: '3 mois (durée annoncée)',
    internshipLabel: null,
    tuitionFeeFCFA: 130000,
    description:
      'Parcours structuré de chinois mandarin couvrant les niveaux annoncés A1, A2 et A3, axé sur la prononciation, le vocabulaire et la communication progressive.',
    objectives: [
      'S’initier aux sons, tons et bases de l’échange en mandarin.',
      'Développer progressivement la compréhension et la conversation.',
      'Préparer les bases utiles pour des interactions académiques ou commerciales.',
    ],
    levelOptions: ['A1', 'A2', 'A3', 'À confirmer'],
    attestation: DEFAULT_ATTESTATION,
    pricingNotice:
      'Tarif et durée annoncés : 130 000 FCFA pour 3 mois. Tarification susceptible d’être confirmée par l’entreprise lors du traitement de votre demande.',
  },
];

export function getProgramTotalFee(program: Program): number {
  return program.tuitionFeeFCFA + SITE_CONFIG.registrationFeeFCFA;
}

export function getProgramTotalMonths(program: Program): number {
  return program.trainingDurationMonths + program.internshipDurationMonths;
}

export function getCategoryById(id: ProgramCategoryId): ProgramCategory {
  return PROGRAM_CATEGORIES.find((cat) => cat.id === id) ?? PROGRAM_CATEGORIES[0];
}

export function getProgramBySlug(slug: string): Program | undefined {
  return PROGRAMS.find((p) => p.slug === slug);
}

export function formatProgramDurationSummary(program: Program): string {
  if (program.internshipLabel) {
    return `${program.durationLabel} + ${program.internshipLabel}`;
  }
  return program.durationLabel;
}
