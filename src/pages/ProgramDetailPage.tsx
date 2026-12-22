import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, usePageSeo } from '../lib/router';
import { SafeImage } from '../components/SafeImage';
import { DomainVisual } from '../components/DomainVisual';
import {
  PROGRAMS,
  formatProgramDurationSummary,
  getCategoryById,
  getProgramBySlug,
  getProgramTotalFee,
} from '../data/programs';
import { SITE_CONFIG, formatFCFA } from '../config/siteConfig';

interface ProgramDetailPageProps {
  slug: string;
}

export function ProgramDetailPage({ slug }: ProgramDetailPageProps) {
  const program = getProgramBySlug(slug);

  usePageSeo(
    program
      ? `${program.title} – Formation | Hakeem Corporation SARL`
      : 'Formation introuvable – Hakeem Corporation SARL',
    program
      ? `${program.title} : ${formatProgramDurationSummary(program)}. Frais de formation ${formatFCFA(
          program.tuitionFeeFCFA
        )}, inscription ${formatFCFA(SITE_CONFIG.registrationFeeFCFA)} (tenue comprise), total ${formatFCFA(
          getProgramTotalFee(program)
        )}.`
      : 'Le programme demandé est introuvable dans le catalogue officiel.'
  );

  if (!program) {
    return (
      <section className="page-enter mx-auto max-w-[1280px] px-5 py-24 text-center sm:px-8">
        <h1 className="font-display text-3xl font-semibold text-[#0B1F3A]">
          Programme introuvable
        </h1>
        <p className="mt-3 text-base text-slate-600">
          La fiche demandée n’existe pas ou a été déplacée.
        </p>
        <Link
          to="/formations"
          className="mt-8 inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#0B1F3A] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#132D52]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour au catalogue</span>
        </Link>
      </section>
    );
  }

  const category = getCategoryById(program.categoryId);
  const totalFee = getProgramTotalFee(program);
  const related = PROGRAMS.filter(
    (p) => p.categoryId === program.categoryId && p.id !== program.id
  ).slice(0, 3);

  return (
    <div className="page-enter">
      {/* En-tête fiche */}
      <section className="bg-[#0B1F3A] py-14 text-white lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Link
            to="/formations"
            className="inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Retour aux 19 formations</span>
          </Link>

          <p className="mt-6 text-sm font-medium text-[#D9B44A]">
            <span className="tabular-nums">Formation n° {String(program.id).padStart(2, '0')}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{category.label}</span>
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight text-white">
            {program.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            {program.description}
          </p>
        </div>
      </section>

      {/* Contenu détaillé + récapitulatif tarifaire */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-slate-200">
              <div className="aspect-[16/10]">
                {program.image ? (
                  <SafeImage
                    src={program.image}
                    alt={program.imageAlt ?? program.title}
                    fallbackTitle={program.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <DomainVisual categoryId={program.categoryId} label={category.label} />
                )}
              </div>
              {program.image && (
                <p className="bg-[#F6F8FB] px-4 py-2 text-xs text-slate-500">
                  Photographie illustrative du domaine enseigné.
                </p>
              )}
            </div>

            <div className="mt-10">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Objectifs de la formation
              </h2>
              <ul className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
                {program.objectives.map((obj, idx) => (
                  <li key={obj} className="flex items-baseline gap-4 py-4 text-base text-slate-700">
                    <span className="text-xs font-semibold text-[#9F7308] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {program.levelOptions && (
              <div className="mt-10">
                <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                  Niveaux sélectionnables à la demande
                </h2>
                <p className="mt-3 text-sm text-slate-600">
                  {program.levelOptions.join(' · ')}
                </p>
              </div>
            )}

            <div className="mt-10 rounded-lg border border-slate-200 bg-[#F6F8FB] p-6">
              <h2 className="font-sans text-sm font-semibold text-[#0B1F3A]">
                Attestation et cadre pédagogique
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {program.attestation}. Ce document atteste du suivi du parcours au sein de{' '}
                {SITE_CONFIG.companyName}. Il ne s’agit pas d’un diplôme reconnu par l’État.
              </p>
            </div>
          </div>

          {/* Panneau tarifaire latéral */}
          <aside className="lg:col-span-5">
            <div className="rounded-lg border border-slate-200 bg-[#F6F8FB] p-7 lg:sticky lg:top-24">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Durée et tarification
              </h2>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="text-slate-600">Durée de formation</dt>
                  <dd className="text-right font-medium text-[#0B1F3A]">{program.durationLabel}</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="text-slate-600">Stage pratique</dt>
                  <dd className="text-right font-medium text-[#0B1F3A]">
                    {program.internshipLabel ?? 'Non prévu pour ce module'}
                  </dd>
                </div>
                {program.totalDurationNote && (
                  <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
                    <dt className="text-slate-600">Repère global</dt>
                    <dd className="text-right font-medium text-[#0B1F3A]">
                      {program.totalDurationNote}
                    </dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="text-slate-600">Frais de formation</dt>
                  <dd className="font-medium text-[#0B1F3A] tabular-nums">
                    {formatFCFA(program.tuitionFeeFCFA)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 pb-3">
                  <dt className="text-slate-600">
                    Frais d’inscription
                    <span className="block text-xs text-slate-500">Tenue comprise</span>
                  </dt>
                  <dd className="font-medium text-[#0B1F3A] tabular-nums">
                    {formatFCFA(SITE_CONFIG.registrationFeeFCFA)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-1">
                  <dt className="text-base font-semibold text-[#0B1F3A]">Coût total</dt>
                  <dd className="font-display text-2xl font-semibold text-[#0B1F3A] tabular-nums">
                    {formatFCFA(totalFee)}
                  </dd>
                </div>
              </dl>

              {program.pricingNotice && (
                <p className="mt-5 rounded-md border border-[#C59B27]/40 bg-white p-3.5 text-xs leading-relaxed text-slate-700">
                  {program.pricingNotice}
                </p>
              )}

              <div className="mt-7 space-y-3">
                <Link
                  to={`/inscription?formation=${program.slug}`}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#132D52]"
                >
                  <span>Demander une inscription</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/contact?sujet=information&formation=${encodeURIComponent(program.title)}`}
                  className="flex min-h-[46px] w-full items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#0B1F3A] transition-colors hover:border-[#0B1F3A]"
                >
                  Poser une question
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Autres programmes du même domaine */}
      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-[#F6F8FB] py-16">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Autres formations dans le domaine {category.label.toLowerCase()}
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/formations/${item.slug}`}
                  className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-[#0B1F3A]/40"
                >
                  <div>
                    <p className="text-xs text-slate-500">
                      {formatProgramDurationSummary(item)}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-[#0B1F3A] group-hover:text-[#1D4ED8]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-5 text-sm font-semibold text-[#0B1F3A] tabular-nums">
                    Total : {formatFCFA(getProgramTotalFee(item))}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
