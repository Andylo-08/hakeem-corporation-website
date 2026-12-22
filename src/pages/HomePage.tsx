import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, usePageSeo } from '../lib/router';
import { SafeImage } from '../components/SafeImage';
import { DomainVisual } from '../components/DomainVisual';
import { WaitlistModal } from '../components/WaitlistModal';
import { IMAGES, PROGRAM_CATEGORIES, PROGRAMS } from '../data/programs';
import { CORPORATE_SERVICES } from '../data/services';
import { SITE_CONFIG, formatFCFA } from '../config/siteConfig';

export function HomePage() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  usePageSeo(
    'Hakeem Corporation SARL – Formation professionnelle & Services',
    'Hakeem Corporation SARL propose 19 formations professionnelles pratiques au Niger, des services spécialisés et prépare le projet L’École des Bâtisseurs.'
  );

  const primaryCategories = PROGRAM_CATEGORIES.slice(0, 4);
  const secondaryCategories = PROGRAM_CATEGORIES.slice(4);
  const countForCategory = (id: string) => PROGRAMS.filter((p) => p.categoryId === id).length;

  return (
    <div className="page-enter">
      {/* B. Hero Section */}
      <section className="relative overflow-hidden bg-[#0B1F3A] text-white">
        <div className="mx-auto grid max-w-[1280px] items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:col-span-6 lg:py-24 lg:pr-12">
            <p className="text-sm font-medium text-[#D9B44A]">
              Hakeem Corporation SARL · Niger
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.25rem,3.8vw,3.5rem)] font-semibold leading-[1.1] tracking-tight text-white">
              Former aujourd’hui. Construire les compétences de demain.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Hakeem Corporation SARL accompagne le développement des compétences à travers des
              formations professionnelles, des services spécialisés et une vision tournée vers les
              opportunités économiques.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/formations"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#1D4ED8] px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1E40AF]"
              >
                <span>Découvrir nos formations</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/a-propos"
                className="inline-flex min-h-[48px] items-center rounded-md border border-white/25 px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:border-white/50 hover:bg-white/5"
              >
                Découvrir notre entreprise
              </Link>
            </div>
          </div>

          <div className="relative min-h-[300px] lg:col-span-6 lg:min-h-full">
            <SafeImage
              src={IMAGES.hero}
              alt="Illustration d’un atelier pluridisciplinaire réunissant métiers culinaires, maintenance technique et couture"
              loading="eager"
              fallbackTitle="Univers de formation professionnelle"
              className="h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0B1F3A]/45 lg:via-transparent lg:to-transparent"
              aria-hidden="true"
            />
            <p className="absolute bottom-3 right-4 text-[11px] text-white/80">
              Illustration des métiers représentés
            </p>
          </div>
        </div>
      </section>

      {/* Repères factuels (100% issus des données officielles fournies) */}
      <section className="border-b border-slate-200 bg-[#F6F8FB]" aria-label="Repères clés du catalogue">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 divide-y divide-slate-200 px-5 sm:px-8 md:grid-cols-4 md:divide-x md:divide-y-0">
          <div className="py-7 pr-4 md:px-6 md:first:pl-0">
            <p className="font-display text-3xl font-semibold text-[#0B1F3A] tabular-nums">19</p>
            <p className="mt-1 text-sm text-slate-600">Programmes de formation</p>
          </div>
          <div className="py-7 pl-4 md:px-6">
            <p className="font-display text-3xl font-semibold text-[#0B1F3A] tabular-nums">7</p>
            <p className="mt-1 text-sm text-slate-600">Domaines professionnels</p>
          </div>
          <div className="py-7 pr-4 md:px-6">
            <p className="font-display text-2xl font-semibold text-[#0B1F3A] tabular-nums sm:text-3xl">
              {formatFCFA(SITE_CONFIG.registrationFeeFCFA)}
            </p>
            <p className="mt-1 text-sm text-slate-600">Inscription, tenue comprise</p>
          </div>
          <div className="py-7 pl-4 md:px-6 md:last:pr-0">
            <p className="font-display text-2xl font-semibold text-[#0B1F3A] sm:text-3xl">
              Attestation
            </p>
            <p className="mt-1 text-sm text-slate-600">Délivrée en fin de formation</p>
          </div>
        </div>
      </section>

      {/* C. Présentation rapide */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="mb-4 h-px w-12 bg-[#C59B27]" aria-hidden="true" />
            <h2 className="font-display text-3xl font-semibold leading-tight text-[#0B1F3A] sm:text-4xl">
              Un écosystème reliant compétences et activités réelles
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pl-6">
            <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
              <strong>Hakeem Corporation SARL</strong> développe conjointement des services
              spécialisés — notamment en pâtisserie, conception de gâteaux, cuisine et restauration
              — ainsi que son catalogue actuel de formations professionnelles accessibles dès
              maintenant.
            </p>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              En parallèle de ses activités existantes, l’entreprise prépare progressivement un
              futur projet éducatif distinct : <strong>L’École des Bâtisseurs</strong>, actuellement
              en phase de réflexion et de préparation.
            </p>
            <div className="mt-8">
              <Link
                to="/a-propos"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] transition-colors hover:text-[#1E40AF]"
              >
                <span>Lire la présentation de l’entreprise</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* D. Nos domaines de formation */}
      <section className="bg-[#F6F8FB] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 h-px w-12 bg-[#C59B27]" aria-hidden="true" />
              <h2 className="font-display text-3xl font-semibold text-[#0B1F3A] sm:text-4xl">
                Nos domaines de formation
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Sept pôles complémentaires réunissant 19 programmes pratiques, avec des tarifs
                clairement affichés.
              </p>
            </div>
            <Link
              to="/formations"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] whitespace-nowrap transition-colors hover:text-[#1E40AF]"
            >
              <span>Voir les 19 programmes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 4 domaines avec photographie éditoriale */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
            {primaryCategories.map((cat, idx) => {
              const span = idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              const count = countForCategory(cat.id);
              return (
                <Link
                  key={cat.id}
                  to={`/formations?categorie=${cat.id}`}
                  className={`group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors duration-200 hover:border-[#0B1F3A]/40 ${span}`}
                >
                  <div className="relative h-56 overflow-hidden bg-slate-100 sm:h-64">
                    {cat.image && (
                      <SafeImage
                        src={cat.image}
                        alt={cat.imageAlt ?? cat.label}
                        fallbackTitle={cat.label}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    )}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        {count} {count > 1 ? 'programmes' : 'programme'}
                        <span className="mx-2" aria-hidden="true">
                          ·
                        </span>
                        Domaine 0{idx + 1}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#0B1F3A] group-hover:text-[#1D4ED8] transition-colors">
                        {cat.label}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {cat.description}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#0B1F3A] group-hover:text-[#1D4ED8]">
                      <span>Explorer le catalogue</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* 3 domaines secondaires traités en cartes typographiques architecturales */}
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {secondaryCategories.map((cat) => {
              const count = countForCategory(cat.id);
              return (
                <Link
                  key={cat.id}
                  to={`/formations?categorie=${cat.id}`}
                  className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors duration-200 hover:border-[#0B1F3A]/40"
                >
                  <div className="h-44">
                    <DomainVisual categoryId={cat.id} label={cat.label} compact />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        {count} {count > 1 ? 'programmes' : 'programme'}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {cat.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0B1F3A] group-hover:text-[#1D4ED8]">
                      <span>Voir les formations</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. L'École des Bâtisseurs — Projet en préparation */}
      <section className="bg-[#0B1F3A] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="inline-block rounded border border-[#D9B44A]/50 bg-[#D9B44A]/10 px-3 py-1 text-xs font-semibold tracking-widest text-[#D9B44A] uppercase">
                Projet en préparation
              </span>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
                L’École des Bâtisseurs
              </h2>
              <p className="mt-3 font-display text-xl italic text-[#E2C269] sm:text-2xl">
                Apprendre aujourd’hui. Construire demain.
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200">
                Portée par Hakeem Corporation SARL, l’École des Bâtisseurs est une initiative
                ambitieuse visant à développer les compétences professionnelles, encourager la
                pratique et faciliter l’accès aux opportunités économiques. Son lancement se prépare
                progressivement.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:col-span-4 lg:flex-col lg:items-end">
              <button
                type="button"
                onClick={() => setWaitlistOpen(true)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#D9B44A] px-6 py-3 text-sm font-semibold tracking-wide text-[#071528] uppercase whitespace-nowrap transition-colors duration-150 hover:bg-[#E2C269]"
              >
                <span>Être informé du lancement</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                to="/ecole-des-batisseurs"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-200 whitespace-nowrap transition-colors hover:text-[#D9B44A]"
              >
                <span>Découvrir le projet</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <p className="mt-10 max-w-3xl border-t border-white/15 pt-6 text-xs leading-relaxed text-slate-300">
            Ce futur établissement n’est pas encore ouvert et n’enregistre pas d’inscriptions
            définitives. La liste d’intérêt permet uniquement d’être informé(e) des prochaines
            étapes de préparation. Les formations actuellement disponibles restent accessibles dans
            le catalogue de {SITE_CONFIG.companyName}.
          </p>
        </div>
      </section>

      <WaitlistModal open={waitlistOpen} onClose={() => setWaitlistOpen(false)} />

      {/* F. Nos services */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 h-px w-12 bg-[#C59B27]" aria-hidden="true" />
              <h2 className="font-display text-3xl font-semibold text-[#0B1F3A] sm:text-4xl">
                Nos services spécialisés
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Des prestations concrètes portées par Hakeem Corporation SARL, sur demande de devis
                personnalisé.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] whitespace-nowrap transition-colors hover:text-[#1E40AF]"
            >
              <span>Tous nos services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
            {CORPORATE_SERVICES.slice(0, 3).map((service) => (
              <div
                key={service.id}
                className="grid gap-6 py-8 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-1">
                  <span className="text-sm font-medium text-[#9F7308] tabular-nums">
                    {service.index}.
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                    {service.title}
                  </h3>
                </div>
                <div className="md:col-span-5">
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="md:col-span-2 md:flex md:justify-end">
                  <Link
                    to={`/contact?sujet=devis&service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] whitespace-nowrap transition-colors hover:text-[#1E40AF]"
                  >
                    <span>Demander un devis</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. Appel à l'action final */}
      <section className="border-t border-slate-200 bg-[#F6F8FB] py-20">
        <div className="mx-auto max-w-[1280px] px-5 text-center sm:px-8">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold leading-tight text-[#0B1F3A] sm:text-4xl">
            Une compétence peut changer votre avenir. Découvrez votre prochaine formation.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-600">
            Consultez les durées, les stages prévus et les tarifs complets incluant les frais
            d’inscription et la tenue.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/formations"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#0B1F3A] px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#132D52]"
            >
              <span>Consulter le catalogue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/inscription"
              className="inline-flex min-h-[48px] items-center rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-[#0B1F3A] whitespace-nowrap transition-colors hover:border-[#0B1F3A]"
            >
              Déposer une demande d’inscription
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
