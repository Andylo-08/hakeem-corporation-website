import React, { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Link, usePageSeo } from '../lib/router';
import { WaitlistModal } from '../components/WaitlistModal';
import { WAITLIST_DOMAINS } from '../lib/waitlistService';
import { SITE_CONFIG } from '../config/siteConfig';

const FOUR_PILLARS = [
  {
    index: '01',
    title: 'Apprendre',
    summary: 'Des bases structurées et compréhensibles.',
    description:
      'Le projet vise à proposer un socle de connaissances techniques adaptées afin de donner aux futurs apprenants des repères solides dès le départ.',
  },
  {
    index: '02',
    title: 'Pratiquer',
    summary: 'Une orientation tournée vers le geste réel.',
    description:
      'L’ambition pédagogique accorde une place centrale à la mise en pratique et à l’encadrement progressif des compétences.',
  },
  {
    index: '03',
    title: 'Se professionnaliser',
    summary: 'Préparer les exigences du terrain.',
    description:
      'Organisation, hygiène, sécurité, respect des engagements et qualité de présentation constituent des axes essentiels du futur projet.',
  },
  {
    index: '04',
    title: 'Accéder aux opportunités',
    summary: 'Une passerelle envisagée selon les besoins.',
    description:
      'À terme, selon les activités disponibles, les compétences démontrées et les critères de sélection, certains participants pourront être sollicités sur des missions encadrées.',
  },
];

export function SchoolPage() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  usePageSeo(
    "L'École des Bâtisseurs — Projet en préparation | Hakeem Corporation SARL",
    "L'École des Bâtisseurs est un projet éducatif en cours de préparation porté par Hakeem Corporation SARL. Rejoignez la liste d'intérêt pour être informé du lancement."
  );

  return (
    <div className="page-enter">
      {/* En-tête : Projet en préparation */}
      <section className="relative overflow-hidden bg-[#071528] py-20 text-white lg:py-24">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#D9B44A]"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="inline-block rounded border border-[#D9B44A]/50 bg-[#D9B44A]/10 px-3 py-1 text-xs font-semibold tracking-widest text-[#D9B44A] uppercase">
            Projet en préparation
          </span>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-[1.1] tracking-tight text-white">
            L’École des Bâtisseurs
          </h1>
          <p className="mt-4 max-w-2xl font-display text-xl italic text-[#E2C269] sm:text-2xl">
            Apprendre aujourd’hui. Construire demain.
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200">
            Portée par Hakeem Corporation SARL, l’École des Bâtisseurs est une initiative
            ambitieuse visant à développer les compétences professionnelles, encourager la pratique
            et faciliter l’accès aux opportunités économiques. Son lancement se prépare
            progressivement.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setWaitlistOpen(true)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#D9B44A] px-6 py-3 text-sm font-semibold tracking-wide text-[#071528] uppercase whitespace-nowrap transition-colors hover:bg-[#E2C269]"
            >
              <span>Être informé du lancement</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              to="/formations"
              className="inline-flex min-h-[48px] items-center rounded-md border border-white/25 px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:border-white/50 hover:bg-white/5"
            >
              Voir les formations actuelles de l’entreprise
            </Link>
          </div>
        </div>
      </section>

      {/* Mise au point transparente sur le statut actuel */}
      <section className="border-b border-slate-200 bg-[#F6F8FB] py-12">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="font-sans text-base font-semibold text-[#0B1F3A]">
              Statut actuel du projet
            </h2>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600">
              L’École des Bâtisseurs est actuellement en cours de réflexion et de préparation par{' '}
              <strong>{SITE_CONFIG.companyName}</strong>. Elle n’est pas encore officiellement
              lancée et ne propose aucune inscription définitive ni date d’ouverture confirmée à ce
              jour. Rejoindre la liste d’intérêt vous permet simplement d’être tenu(e) informé(e)
              des prochaines annonces officielles.
            </p>
          </div>
        </div>
      </section>

      {/* Orientation pédagogique envisagée */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="mb-4 h-px w-12 bg-[#C59B27]" aria-hidden="true" />
            <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">
              Les quatre piliers imaginés pour le projet
            </h2>
            <p className="mt-3 text-base text-slate-600">
              La vision éducative en cours d’élaboration repose sur une progression en quatre
              étapes.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FOUR_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="flex flex-col rounded-lg border border-slate-200 bg-[#F6F8FB] p-6"
              >
                <span className="text-sm font-semibold text-[#9F7308] tabular-nums">
                  {pillar.index}.
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#0B1F3A]">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#1D4ED8]">{pillar.summary}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schéma du modèle cible */}
      <section className="border-y border-slate-200 bg-[#F6F8FB] py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 h-px w-12 bg-[#C59B27]" aria-hidden="true" />
            <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">
              L’articulation envisagée avec {SITE_CONFIG.companyName}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              L’École des Bâtisseurs n’est pas une société indépendante : elle est conçue comme un
              futur pôle éducatif appartenant à {SITE_CONFIG.companyName}.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <div className="flex flex-col justify-between rounded-lg bg-[#0B1F3A] p-7 text-white">
              <div>
                <p className="text-xs font-medium text-[#D9B44A]">Société porteuse</p>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {SITE_CONFIG.companyName}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-200">
                  Identifie les besoins du marché, développe son portefeuille de clients et
                  recherche des opportunités commerciales.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center text-[#9F7308]" aria-hidden="true">
              <ArrowRight className="hidden h-6 w-6 lg:block" />
              <ArrowDown className="h-6 w-6 lg:hidden" />
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-[#0B1F3A]/20 bg-white p-7">
              <div>
                <p className="text-xs font-medium text-[#1D4ED8]">Futur pôle éducatif</p>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#0B1F3A]">
                  {SITE_CONFIG.schoolName}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  Aura vocation à structurer des parcours pratiques et à préparer progressivement
                  les apprenants aux exigences professionnelles.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center text-[#9F7308]" aria-hidden="true">
              <ArrowRight className="hidden h-6 w-6 lg:block" />
              <ArrowDown className="h-6 w-6 lg:hidden" />
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-[#C59B27]/50 bg-white p-7">
              <div>
                <p className="text-xs font-medium text-[#9F7308]">Ambition à terme</p>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#0B1F3A]">
                  Retour vers l’entreprise
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  Selon les besoins disponibles, les compétences et les conditions de collaboration,
                  certains apprenants pourraient participer à des prestations rémunérées.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-slate-600">
            Rappel : toute rémunération éventuelle dépend des activités disponibles, des
            compétences, des critères de sélection et des conditions de collaboration. Elle n’est
            ni automatique ni garantie.
          </p>
        </div>
      </section>

      {/* Domaines d'intérêt envisagés + CTA liste d'intérêt */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="mb-4 h-px w-12 bg-[#C59B27]" aria-hidden="true" />
              <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">
                Domaines envisagés à l’étude
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Ces domaines servent actuellement à recueillir vos attentes via la liste d’intérêt
                préalable au lancement. Ils ne représentent pas encore un calendrier de rentrée
                arrêté.
              </p>
              <button
                type="button"
                onClick={() => setWaitlistOpen(true)}
                className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#0B1F3A] px-6 py-3 text-sm font-semibold tracking-wide text-white uppercase whitespace-nowrap transition-colors hover:bg-[#132D52]"
              >
                <span>Être informé du lancement</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-slate-200 border-y border-slate-200">
                {WAITLIST_DOMAINS.map((domain, idx) => (
                  <li
                    key={domain}
                    className="flex items-center justify-between gap-4 py-4 text-sm text-slate-800"
                  >
                    <span className="flex items-baseline gap-3 font-medium">
                      <span className="text-xs text-[#9F7308] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{domain}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setWaitlistOpen(true)}
                      className="text-xs font-medium text-[#1D4ED8] whitespace-nowrap hover:text-[#1E40AF]"
                    >
                      Manifester mon intérêt
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Séparation claire vers le catalogue actuel de Hakeem Corporation SARL */}
      <section className="border-t border-slate-200 bg-[#F6F8FB] py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-5 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Vous cherchez une formation dès maintenant ?
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Consultez le catalogue des formations actuellement proposées par{' '}
              {SITE_CONFIG.companyName}, distinct de la liste d’intérêt du futur établissement.
            </p>
          </div>
          <Link
            to="/formations"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#0B1F3A] whitespace-nowrap transition-colors hover:border-[#0B1F3A]"
          >
            <span>Catalogue actuel</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <WaitlistModal open={waitlistOpen} onClose={() => setWaitlistOpen(false)} />
    </div>
  );
}
