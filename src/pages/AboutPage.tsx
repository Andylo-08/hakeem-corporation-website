import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, usePageSeo } from '../lib/router';
import { SafeImage } from '../components/SafeImage';
import { IMAGES, PROGRAM_CATEGORIES } from '../data/programs';
import { SITE_CONFIG } from '../config/siteConfig';

const VALUES = [
  {
    index: '01',
    title: 'Utilité pratique',
    description:
      'Chaque parcours privilégie des gestes concrets et des savoir-faire directement mobilisables dans un métier.',
  },
  {
    index: '02',
    title: 'Transparence',
    description:
      'Les durées, les stages prévus, les frais d’inscription et la nature des attestations sont communiqués sans ambiguïté.',
  },
  {
    index: '03',
    title: 'Rigueur professionnelle',
    description:
      'Sens de l’organisation, hygiène, sécurité et respect des engagements guident la progression de nos apprenants et nos prestations.',
  },
  {
    index: '04',
    title: 'Esprit bâtisseur',
    description:
      'Encourager l’autonomie, l’initiative et la persévérance afin de préparer des parcours économiques durables.',
  },
];

const INTERVENTION_FIELDS = [
  'Formation professionnelle pratique',
  'Pâtisserie et conception de gâteaux',
  'Cuisine et restauration',
  'Hôtellerie-restauration',
  'Maintenance informatique',
  'Électricité bâtiment',
  'Couture et stylisme-modélisme',
  'Réparation téléphonique',
  'Esthétique et coiffure',
  'Graphisme',
  'Formation linguistique',
];

export function AboutPage() {
  usePageSeo(
    'À propos – Hakeem Corporation SARL',
    'Découvrez la vision, la mission, les valeurs et les domaines d’intervention de Hakeem Corporation SARL et de son futur projet L’École des Bâtisseurs.'
  );

  return (
    <div className="page-enter">
      {/* En-tête institutionnel */}
      <section className="bg-[#0B1F3A] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-sm font-medium text-[#D9B44A]">Présentation institutionnelle</p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight text-white">
            À propos de {SITE_CONFIG.companyName}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Une entreprise structurée autour de deux dynamiques complémentaires : le développement
            des compétences professionnelles et la réalisation de prestations spécialisées.
          </p>
        </div>
      </section>

      {/* Présentation + illustration */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="mb-4 h-px w-12 bg-[#C59B27]" aria-hidden="true" />
            <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">
              Construire un lien durable entre formation et économie réelle
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-700">
              {SITE_CONFIG.companyName} développe un écosystème économique où l’apprentissage d’un
              métier, l’acquisition de compétences pratiques et l’ouverture vers des opportunités de
              travail sont pensés ensemble.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              L’entreprise propose déjà son propre catalogue de formations professionnelles ainsi
              que ses services de pâtisserie, conception de gâteaux, cuisine et restauration. En
              parallèle, elle prépare progressivement le projet <strong>{SITE_CONFIG.schoolName}</strong>,
              actuellement en phase de réflexion et de préparation.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              L’historique détaillé et les mentions juridiques complémentaires de la société seront
              publiés sur cette page dès leur validation officielle.
            </p>
          </div>
          <div className="overflow-hidden rounded-lg border border-slate-200 lg:col-span-6">
            <div className="aspect-[16/10]">
              <SafeImage
                src={IMAGES.hero}
                alt="Illustration d’un espace de formation pluridisciplinaire et de pratique métier"
                fallbackTitle="Hakeem Corporation SARL"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="bg-[#F6F8FB] px-4 py-2.5 text-xs text-slate-500">
              Photographie illustrative des métiers et environnements de formation.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-slate-200 bg-[#F6F8FB] py-20">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-8">
            <p className="text-xs font-semibold tracking-wide text-[#9F7308]">Vision</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B1F3A]">
              Contribuer à la professionnalisation et à l’insertion économique
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Développer un cadre sérieux dans lequel les jeunes et les adultes en reconversion
              peuvent acquérir des compétences utiles sur le marché, tout en bâtissant une offre de
              services fiable pour les clients et partenaires.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-8">
            <p className="text-xs font-semibold tracking-wide text-[#9F7308]">Mission</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B1F3A]">
              Former par la pratique et accompagner avec clarté
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Dispenser les formations professionnelles proposées par {SITE_CONFIG.companyName},
              offrir des prestations soignées dans nos métiers de bouche et préparer sereinement
              les conditions d’émergence du futur projet {SITE_CONFIG.schoolName}.
            </p>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="mb-4 h-px w-12 bg-[#C59B27]" aria-hidden="true" />
            <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">Nos valeurs</h2>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => (
              <div key={val.index} className="border-t border-slate-200 pt-5">
                <span className="text-sm font-medium text-[#9F7308] tabular-nums">{val.index}.</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#0B1F3A]">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Domaines d'intervention */}
      <section className="border-t border-slate-200 bg-[#F6F8FB] py-20">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-4 h-px w-12 bg-[#C59B27]" aria-hidden="true" />
            <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">
              Domaines d’intervention
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Nos activités couvrent {PROGRAM_CATEGORIES.length} catégories de formation et des
              prestations opérationnelles en cours de consolidation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/formations"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#132D52]"
              >
                <span>Découvrir les formations</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/ecole-des-batisseurs"
                className="inline-flex min-h-[44px] items-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#0B1F3A] transition-colors hover:border-[#0B1F3A]"
              >
                L’École des Bâtisseurs
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
              {INTERVENTION_FIELDS.map((field, idx) => (
                <li
                  key={field}
                  className="flex items-baseline gap-3 border-b border-slate-200 py-4 text-sm font-medium text-slate-800"
                >
                  <span className="text-xs text-[#9F7308] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{field}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Projet de développement */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="rounded-lg bg-[#0B1F3A] p-8 text-white sm:p-12">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#D9B44A]">Projet de développement</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-white">
                Relier progressivement les talents formés aux besoins du marché
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-200">
                L’ambition centrale de {SITE_CONFIG.companyName} consiste à structurer
                progressivement le futur projet {SITE_CONFIG.schoolName} en lien avec ses activités
                commerciales. À terme, lorsque les besoins, les compétences acquises et les
                conditions de collaboration le permettront, certains apprenants pourront être
                sollicités sur des prestations encadrées et rémunérées pour le travail réellement
                effectué.
              </p>
              <p className="mt-3 text-sm text-slate-300">
                Cette démarche est construite de façon réaliste et progressive, sans promesse de
                rémunération automatique.
              </p>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-white px-6 py-2.5 text-sm font-medium text-[#0B1F3A] transition-colors hover:bg-slate-100"
                >
                  <span>Échanger avec notre équipe</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
