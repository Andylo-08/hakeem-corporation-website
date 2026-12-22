import { IMAGES } from './programs';

export interface ServiceOffering {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  details: string[];
  image?: string;
  imageAlt?: string;
  ctaLabel: string;
}

export const CORPORATE_SERVICES: ServiceOffering[] = [
  {
    id: 'patisserie-gateaux',
    index: '01',
    title: 'Pâtisserie et conception de gâteaux',
    shortDescription:
      'Réalisations pâtissières et gâteaux sur commande préparés avec soin pour les particuliers, cérémonies et événements professionnels.',
    details: [
      'Gâteaux sur mesure selon le format et l’occasion souhaités',
      'Assortiments sucrés et pièces pâtissières pour réceptions',
      'Étude personnalisée sur demande de devis',
    ],
    image: IMAGES.pastry,
    imageAlt: 'Illustration d’un travail artisanal de pâtisserie et de conception de gâteaux',
    ctaLabel: 'Demander un devis pâtisserie',
  },
  {
    id: 'cuisine',
    index: '02',
    title: 'Cuisine',
    shortDescription:
      'Prestations culinaires adaptées aux besoins des événements, réunions d’entreprise et commandes groupées.',
    details: [
      'Préparation de menus définis selon le nombre de convives',
      'Attention portée à la régularité et à l’hygiène de préparation',
      'Proposition établie après échange sur vos besoins',
    ],
    image: IMAGES.culinary,
    imageAlt: 'Illustration de préparation culinaire en cuisine professionnelle',
    ctaLabel: 'Demander un devis cuisine',
  },
  {
    id: 'restauration',
    index: '03',
    title: 'Restauration',
    shortDescription:
      'Organisation de prestations de restauration et de service pour accompagner vos rencontres, séminaires et célébrations.',
    details: [
      'Mise en place et organisation du service selon le lieu',
      'Coordination adaptée aux attentes de vos invités ou équipes',
      'Modalités logistiques et tarifaires communiquées sur devis',
    ],
    image: IMAGES.hero,
    imageAlt: 'Illustration d’un environnement structuré dédié aux métiers et services',
    ctaLabel: 'Demander un devis restauration',
  },
  {
    id: 'services-complementaires',
    index: '04',
    title: 'Services liés aux activités de l’entreprise',
    shortDescription:
      'Au fil du développement de ses pôles de compétences, Hakeem Corporation SARL étudie les demandes liées à ses autres domaines d’intervention.',
    details: [
      'Maintenance informatique et assistance technique de base',
      'Interventions liées à l’électricité bâtiment',
      'Confection, esthétique ou création graphique selon disponibilité',
    ],
    ctaLabel: 'Soumettre un besoin spécifique',
  },
];
