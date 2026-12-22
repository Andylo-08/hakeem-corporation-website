/**
 * Configuration centralisée de Hakeem Corporation SARL.
 * Modifiez ce fichier (ou les variables d'environnement VITE_*) pour mettre à jour
 * les coordonnées officielles sans toucher à l'interface utilisateur.
 * Ne jamais renseigner de fausses coordonnées.
 */

export interface SocialLinks {
  facebook: string;
  instagram: string;
  linkedin: string;
  tiktok: string;
}

export interface SiteConfig {
  companyName: string;
  schoolName: string;
  country: string;
  registrationFeeFCFA: number;
  currency: string;
  uniformIncludedLabel: string;
  attestationLabel: string;
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappDigits: string; // Format international sans "+" ni espaces, ex: 227XXXXXXXX
    email: string;
    address: string;
    city: string;
    hours: string;
    mapsEmbedUrl: string;
  };
  social: SocialLinks;
  siteUrl: string;
}

const env = import.meta.env as Record<string, string | undefined>;

const rawWhatsapp = (env.VITE_WHATSAPP_NUMBER ?? '').replace(/[^\d]/g, '');
const rawPhone = (env.VITE_COMPANY_PHONE ?? '').trim();

export const SITE_CONFIG: SiteConfig = {
  companyName: 'HAKEEM CORPORATION SARL',
  schoolName: "L'École des Bâtisseurs",
  country: 'Niger',
  registrationFeeFCFA: 10000,
  currency: 'FCFA',
  uniformIncludedLabel: "Tenue comprise dans les frais d'inscription",
  attestationLabel: 'Attestation de fin de formation délivrée à l’issue du parcours',
  contact: {
    phoneDisplay: rawPhone,
    phoneHref: rawPhone ? `tel:${rawPhone.replace(/[^\d+]/g, '')}` : '',
    whatsappDigits: rawWhatsapp,
    email: (env.VITE_COMPANY_EMAIL ?? '').trim(),
    address: (env.VITE_COMPANY_ADDRESS ?? '').trim(),
    city: (env.VITE_COMPANY_CITY ?? '').trim(),
    hours: (env.VITE_OPENING_HOURS ?? '').trim(),
    mapsEmbedUrl: (env.VITE_MAPS_EMBED_URL ?? '').trim(),
  },
  social: {
    facebook: (env.VITE_SOCIAL_FACEBOOK ?? '').trim(),
    instagram: (env.VITE_SOCIAL_INSTAGRAM ?? '').trim(),
    linkedin: (env.VITE_SOCIAL_LINKEDIN ?? '').trim(),
    tiktok: (env.VITE_SOCIAL_TIKTOK ?? '').trim(),
  },
  siteUrl: (env.VITE_SITE_URL ?? '').trim(),
};

export function hasConfiguredWhatsapp(): boolean {
  return SITE_CONFIG.contact.whatsappDigits.length >= 8;
}

export function buildWhatsappUrl(message: string): string | null {
  if (!hasConfiguredWhatsapp()) return null;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappDigits}?text=${encoded}`;
}

export function formatFCFA(amount: number): string {
  return `${new Intl.NumberFormat('fr-FR').format(amount)} ${SITE_CONFIG.currency}`;
}

export function hasAnySocialLink(): boolean {
  const { facebook, instagram, linkedin, tiktok } = SITE_CONFIG.social;
  return Boolean(facebook || instagram || linkedin || tiktok);
}
