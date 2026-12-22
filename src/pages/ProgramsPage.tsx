import React, { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { Link, usePageSeo, useRouter } from '../lib/router';
import { SafeImage } from '../components/SafeImage';
import { DomainVisual } from '../components/DomainVisual';
import {
  PROGRAM_CATEGORIES,
  PROGRAMS,
  type ProgramCategoryId,
  getCategoryById,
  getProgramTotalFee,
  getProgramTotalMonths,
  formatProgramDurationSummary,
} from '../data/programs';
import { SITE_CONFIG, formatFCFA } from '../config/siteConfig';

type SortKey = 'default' | 'price-asc' | 'price-desc' | 'duration-asc' | 'duration-desc';

const VALID_CATEGORY_IDS = new Set<string>(PROGRAM_CATEGORIES.map((c) => c.id));

export function ProgramsPage() {
  usePageSeo(
    'Nos formations – 19 programmes | Hakeem Corporation SARL',
    'Explorez les 19 formations professionnelles proposées par Hakeem Corporation SARL : durées, stages, frais de formation, frais d’inscription (10 000 FCFA tenue comprise) et coût total.'
  );

  const { getSearchParam, navigate } = useRouter();
  const initialParam = getSearchParam('categorie');
  const activeCategory: ProgramCategoryId | 'all' =
    initialParam && VALID_CATEGORY_IDS.has(initialParam)
      ? (initialParam as ProgramCategoryId)
      : 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('default');

  const setCategory = (cat: ProgramCategoryId | 'all') => {
    if (cat === 'all') {
      navigate('/formations', { replace: true });
    } else {
      navigate(`/formations?categorie=${cat}`, { replace: true });
    }
  };

  const filteredPrograms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = PROGRAMS.filter((program) => {
      if (activeCategory !== 'all' && program.categoryId !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const category = getCategoryById(program.categoryId);
      const haystack = [
        program.title,
        program.description,
        category.label,
        program.durationLabel,
        program.internshipLabel ?? '',
        ...program.objectives,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...matches];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => getProgramTotalFee(a) - getProgramTotalFee(b));
        break;
      case 'price-desc':
        sorted.sort((a, b) => getProgramTotalFee(b) - getProgramTotalFee(a));
        break;
      case 'duration-asc':
        sorted.sort((a, b) => getProgramTotalMonths(a) - getProgramTotalMonths(b));
        break;
      case 'duration-desc':
        sorted.sort((a, b) => getProgramTotalMonths(b) - getProgramTotalMonths(a));
        break;
      default:
        sorted.sort((a, b) => a.id - b.id);
        break;
    }

    return sorted;
  }, [activeCategory, searchQuery, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSortBy('default');
    setCategory('all');
  };

  const hasActiveFilter = activeCategory !== 'all' || searchQuery.trim() !== '' || sortBy !== 'default';

  return (
    <div className="page-enter">
      {/* En-tête du catalogue */}
      <section className="bg-[#0B1F3A] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-sm font-medium text-[#D9B44A]">
            {SITE_CONFIG.companyName} · Catalogue officiel
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight text-white">
            Nos 19 programmes de formation
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Consultez facilement les durées, les stages prévus, les frais de formation et le coût
            total incluant les{' '}
            <span className="font-semibold text-white tabular-nums">
              {formatFCFA(SITE_CONFIG.registrationFeeFCFA)}
            </span>{' '}
            de frais d’inscription (tenue comprise).
          </p>
        </div>
      </section>

      {/* Conditions communes */}
      <section className="border-b border-slate-200 bg-[#F6F8FB]" aria-label="Conditions communes">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-5 py-5 text-sm text-slate-700 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              Inscription :{' '}
              <strong className="text-[#0B1F3A] tabular-nums">
                {formatFCFA(SITE_CONFIG.registrationFeeFCFA)}
              </strong>
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span>Tenue comprise dans les frais d’inscription</span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span>Attestation délivrée en fin de formation</span>
          </div>
          <p className="text-xs text-slate-500">
            Coût total = frais de formation + {formatFCFA(SITE_CONFIG.registrationFeeFCFA)}
          </p>
        </div>
      </section>

      {/* Barre de recherche, filtres par domaine et tri */}
      <section className="bg-white pb-20 pt-10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid gap-4 md:grid-cols-12 md:items-center">
            <div className="relative md:col-span-7 lg:col-span-8">
              <label htmlFor="program-search" className="sr-only">
                Rechercher une formation
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="program-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par métier, langue ou compétence (ex. pâtisserie, anglais, électricité)…"
                className="min-h-[46px] w-full rounded-md border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
              />
            </div>

            <div className="relative md:col-span-5 lg:col-span-4">
              <label htmlFor="program-sort" className="sr-only">
                Trier les formations
              </label>
              <SlidersHorizontal
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <select
                id="program-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="min-h-[46px] w-full rounded-md border border-slate-300 bg-white pl-10 pr-8 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
              >
                <option value="default">Ordre du catalogue officiel</option>
                <option value="price-asc">Prix total : du moins élevé au plus élevé</option>
                <option value="price-desc">Prix total : du plus élevé au moins élevé</option>
                <option value="duration-asc">Durée totale : la plus courte d’abord</option>
                <option value="duration-desc">Durée totale : la plus longue d’abord</option>
              </select>
            </div>
          </div>

          {/* Filtres par catégorie (boutons interactifs fonctionnels) */}
          <div
            role="tablist"
            aria-label="Filtrer par domaine de formation"
            className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setCategory('all')}
              className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm ${
                activeCategory === 'all'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-[#F6F8FB] text-slate-700 hover:bg-[#EEF2F6] hover:text-[#0B1F3A]'
              }`}
            >
              Tous ({PROGRAMS.length})
            </button>
            {PROGRAM_CATEGORIES.map((category) => {
              const count = PROGRAMS.filter((p) => p.categoryId === category.id).length;
              const selected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setCategory(category.id)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm ${
                    selected
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-[#F6F8FB] text-slate-700 hover:bg-[#EEF2F6] hover:text-[#0B1F3A]'
                  }`}
                >
                  {category.shortLabel} ({count})
                </button>
              );
            })}
          </div>

          {/* Résumé du filtrage */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600 tabular-nums">
              {filteredPrograms.length}{' '}
              {filteredPrograms.length > 1 ? 'formations affichées' : 'formation affichée'}
              {activeCategory !== 'all' && ` · ${getCategoryById(activeCategory).label}`}
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Réinitialiser les filtres</span>
              </button>
            )}
          </div>

          {/* Grille des formations */}
          {filteredPrograms.length === 0 ? (
            <div className="mt-10 rounded-lg border border-slate-200 bg-[#F6F8FB] px-6 py-16 text-center">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Aucune formation ne correspond à votre recherche
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Essayez un autre mot-clé ou affichez l’ensemble des 19 programmes disponibles.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex min-h-[44px] items-center rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#132D52]"
              >
                Afficher toutes les formations
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPrograms.map((program) => {
                const category = getCategoryById(program.categoryId);
                const totalFee = getProgramTotalFee(program);

                return (
                  <article
                    key={program.id}
                    className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors duration-150 hover:border-[#0B1F3A]/40"
                  >
                    <div className="h-44 overflow-hidden bg-slate-100">
                      {program.image ? (
                        <SafeImage
                          src={program.image}
                          alt={program.imageAlt ?? program.title}
                          fallbackTitle={program.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <DomainVisual
                          categoryId={program.categoryId}
                          label={category.shortLabel}
                          compact
                        />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-medium text-slate-500">
                        <span className="tabular-nums">N° {String(program.id).padStart(2, '0')}</span>
                        <span className="mx-2" aria-hidden="true">
                          ·
                        </span>
                        <span>{category.shortLabel}</span>
                      </p>

                      <h2 className="mt-2 font-display text-xl font-semibold leading-snug text-[#0B1F3A]">
                        <Link
                          to={`/formations/${program.slug}`}
                          className="transition-colors hover:text-[#1D4ED8]"
                        >
                          {program.title}
                        </Link>
                      </h2>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {program.description}
                      </p>

                      <dl className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm">
                        <div className="flex items-start justify-between gap-4">
                          <dt className="text-slate-500">Durée</dt>
                          <dd className="text-right font-medium text-slate-800">
                            {formatProgramDurationSummary(program)}
                            {program.totalDurationNote && (
                              <span className="block text-xs font-normal text-slate-500">
                                {program.totalDurationNote}
                              </span>
                            )}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                          <dt className="text-slate-500">Formation</dt>
                          <dd className="font-medium text-slate-800 tabular-nums">
                            {formatFCFA(program.tuitionFeeFCFA)}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                          <dt className="text-slate-500">Inscription (tenue incl.)</dt>
                          <dd className="text-slate-700 tabular-nums">
                            {formatFCFA(SITE_CONFIG.registrationFeeFCFA)}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4 border-t border-slate-100 pt-2">
                          <dt className="font-semibold text-[#0B1F3A]">Coût total</dt>
                          <dd className="font-semibold text-[#0B1F3A] tabular-nums">
                            {formatFCFA(totalFee)}
                          </dd>
                        </div>
                      </dl>

                      <p className="mt-3 text-xs text-slate-500">
                        {program.attestation}
                      </p>

                      {program.pricingNotice && (
                        <p className="mt-3 rounded-md bg-[#F6F8FB] p-3 text-xs leading-relaxed text-slate-600">
                          {program.pricingNotice}
                        </p>
                      )}

                      <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                        <Link
                          to={`/inscription?formation=${program.slug}`}
                          className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-md bg-[#0B1F3A] px-4 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-[#132D52] sm:text-sm"
                        >
                          S’inscrire
                        </Link>
                        <Link
                          to={`/formations/${program.slug}`}
                          className="inline-flex min-h-[42px] items-center gap-1 rounded-md border border-slate-300 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] whitespace-nowrap transition-colors hover:border-[#0B1F3A] sm:text-sm"
                        >
                          <span>Détails</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Note attestation et distinction projet */}
          <div className="mt-14 space-y-2 border-t border-slate-200 pt-6 text-xs leading-relaxed text-slate-500">
            <p>
              Information sur l’attestation : une attestation de fin de formation est remise par{' '}
              {SITE_CONFIG.companyName} à l’issue de chaque programme. Elle n’est pas présentée comme
              un diplôme reconnu par l’État ou une certification officielle externe.
            </p>
            <p>
              Ce catalogue présente les formations de {SITE_CONFIG.companyName}. Il est distinct
              du futur projet{' '}
              <Link to="/ecole-des-batisseurs" className="font-medium text-[#1D4ED8] hover:underline">
                {SITE_CONFIG.schoolName}
              </Link>{' '}
              (actuellement en préparation).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
