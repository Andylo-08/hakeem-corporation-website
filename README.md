# Hakeem Corporation SARL — Site corporate & L’École des Bâtisseurs

Site institutionnel et commercial de **HAKEEM CORPORATION SARL** et de son établissement de formation **L’École des Bâtisseurs**, conçu en React, TypeScript, Vite et Tailwind CSS.

Aucune donnée fictive n’est intégrée : les coordonnées manquantes, les liens sociaux, la carte de localisation et l’historique détaillé s’affichent de manière neutre tant qu’ils n’ont pas été confirmés par l’entreprise.

## Architecture du projet

- `src/config/siteConfig.ts` : source unique pour les coordonnées, réseaux sociaux, frais d’inscription (`10 000 FCFA`, tenue comprise) et helpers WhatsApp / formatage FCFA.
- `src/data/programs.ts` : catalogue centralisé des **19 formations officielles**, des **7 catégories**, des durées, stages, tarifs et du calcul automatique du coût total.
- `src/data/services.ts` : présentation des services de l’entreprise (pâtisserie et conception de gâteaux, cuisine, restauration et activités complémentaires).
- `src/lib/router.tsx` : routage client propre (`History API`) avec mise à jour dynamique des balises SEO (`title`, `meta description`, `og:*`, `twitter:*`, `canonical`).
- `src/components/` : en-tête responsive à trois zones (wordmark typographique sans faux logo), pied de page institutionnel, composant d’image résilient et visuels typographiques des domaines.
- `src/pages/` :
  1. `HomePage.tsx` (`/`) — Accueil
  2. `AboutPage.tsx` (`/a-propos`) — À propos
  3. `ProgramsPage.tsx` (`/formations`) — Catalogue interactif (recherche, filtres, tri prix/durée)
  4. `ProgramDetailPage.tsx` (`/formations/:slug`) — Fiche détaillée de chaque programme
  5. `SchoolPage.tsx` (`/ecole-des-batisseurs`) — L’École des Bâtisseurs et cycle de l’écosystème
  6. `ServicesPage.tsx` (`/services`) — Nos services et demandes de devis
  7. `RegistrationPage.tsx` (`/inscription`) — Formulaire de demande d’inscription avec calcul automatique et transmission WhatsApp
  8. `ContactPage.tsx` (`/contact`) — Coordonnées, formulaire et emplacement carte conditionnel
- `vercel.json` : réécriture SPA permettant l’accès direct à toutes les URLs propres en production.
- `public/robots.txt` et `public/sitemap.xml` : base SEO prête pour la mise en ligne (mettre à jour le domaine avant publication).

## Installation locale

```bash
npm install
npm run dev
```

Pour générer la version de production :

```bash
npm run build
```

## Variables de configuration

Copiez `.env.example` vers `.env` (ou configurez-les dans l’interface de votre hébergeur) et renseignez uniquement les valeurs officielles :

| Variable | Description |
| --- | --- |
| `VITE_SITE_URL` | URL publique définitive du site (ex. `https://votre-domaine.ne`) |
| `VITE_COMPANY_PHONE` | Numéro de téléphone officiel affiché et cliquable |
| `VITE_WHATSAPP_NUMBER` | Numéro WhatsApp international sans `+` ni espaces (ex. `227XXXXXXXX`) |
| `VITE_COMPANY_EMAIL` | Adresse e-mail officielle de contact |
| `VITE_COMPANY_ADDRESS` | Adresse physique confirmée |
| `VITE_COMPANY_CITY` | Ville confirmée (ex. Niamey) |
| `VITE_OPENING_HOURS` | Horaires d’ouverture confirmés |
| `VITE_MAPS_EMBED_URL` | URL d’intégration iframe de la carte (après confirmation de l’adresse) |
| `VITE_SOCIAL_FACEBOOK` | Lien officiel Facebook |
| `VITE_SOCIAL_INSTAGRAM` | Lien officiel Instagram |
| `VITE_SOCIAL_LINKEDIN` | Lien officiel LinkedIn |
| `VITE_SOCIAL_TIKTOK` | Lien officiel TikTok |

Aucune clé secrète n’est nécessaire côté client.

## Déploiement sur Vercel

1. Publiez le dépôt sur GitHub (ou GitLab / Bitbucket).
2. Importez le projet depuis le tableau de bord Vercel.
3. Vérifiez les paramètres de build :
   - **Framework Preset** : `Vite`
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`
4. Ajoutez les variables d’environnement `VITE_*` disponibles dans **Settings → Environment Variables**.
5. Le fichier `vercel.json` inclus gère automatiquement la réécriture vers `index.html` pour que les routes (`/formations`, `/ecole-des-batisseurs`, `/services`, `/inscription`, etc.) fonctionnent en accès direct et au rechargement.
6. Après liaison du nom de domaine final, remplacez `https://hakeem-corporation.example` dans `public/robots.txt` et `public/sitemap.xml`.

## Informations de l’entreprise encore manquantes (à confirmer avant mise en ligne)

- [ ] Logo officiel de **HAKEEM CORPORATION SARL** (et déclinaison éventuelle de L’École des Bâtisseurs)
- [ ] Numéro de téléphone officiel
- [ ] Numéro WhatsApp officiel (format international)
- [ ] Adresse e-mail professionnelle
- [ ] Adresse physique complète et ville d’implantation au Niger
- [ ] Coordonnées / lien d’intégration pour la carte de localisation
- [ ] Horaires d’ouverture
- [ ] Liens officiels vers les réseaux sociaux (Facebook, Instagram, LinkedIn, TikTok)
- [ ] Nom de domaine définitif (pour `canonical`, `sitemap.xml` et `robots.txt`)
- [ ] Date de création, historique validé et mentions légales (RCCM, NIF, siège social)
- [ ] Confirmation définitive de la tarification et de la durée du programme **Chinois mandarin A1, A2 et A3** (affiché à 130 000 FCFA / 3 mois avec mention de confirmation)
- [ ] Photographies réelles des locaux, des ateliers, de l’équipe et des réalisations de pâtisserie / restauration (actuellement remplacées par des visuels illustratifs neutres)
- [ ] Conditions commerciales générales de prestation (délais, modalités de devis et de paiement)
