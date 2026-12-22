import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, usePageSeo } from '../lib/router';
import { SafeImage } from '../components/SafeImage';
import { CORPORATE_SERVICES } from '../data/services';
import { SITE_CONFIG } from '../config/siteConfig';

export function ServicesPage() {
  usePageSeo(
    'Nos services – Hakeem Corporation SARL',
    'Découvrez les prestations de Hakeem Corporation SARL : pâtisserie et conception de gâteaux, cuisine, restauration et services liés aux activités de l’entreprise.'
  );

  return (
    <div className="page-enter">
      {/* En-tête */}
      <section className="bg-[#0B1F3A] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-sm font-medium text-[#D9B44A]">Prestations &amp; savoir-faire</p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight text-white">
            Nos services
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            En complément de ses programmes de formation, {SITE_CONFIG.companyName} répond aux
            besoins des particuliers et des organisations à travers des prestations étudiées sur
            devis.
          </p>
        </div>
      </section>

      {/* Liste éditoriale des services */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1280px] space-y-20 px-5 sm:px-8">
          {CORPORATE_SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            const quoteUrl = `/contact?sujet=devis&service=${encodeURIComponent(service.title)}`;

            if (!service.image) {
              return (
                <article
                  key={service.id}
                  className="rounded-lg border border-slate-200 bg-[#F6F8FB] p-8 sm:p-12"
                >
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7">
                      <span className="text-sm font-medium text-[#9F7308] tabular-nums">
                        {service.index}.
                      </span>
                      <h2 className="mt-2 font-display text-3xl font-semibold text-[#0B1F3A]">
                        {service.title}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-slate-600">
                        {service.shortDescription}
                      </p>
                    </div>
                    <div className="lg:col-span-5">
                      <ul className="space-y-2.5 text-sm text-slate-700">
                        {service.details.map((item) => (
                          <li key={item} className="border-b border-slate-200 pb-2.5 last:border-b-0">
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6">
                        <Link
                          to={quoteUrl}
                          className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#0B1F3A] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#132D52]"
                        >
                          <span>{service.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={service.id}
                className="grid gap-10 lg:grid-cols-12 lg:items-center"
              >
                <div
                  className={`overflow-hidden rounded-lg border border-slate-200 lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="aspect-[4/3]">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt ?? service.title}
                      fallbackTitle={service.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="bg-[#F6F8FB] px-4 py-2 text-xs text-slate-500">
                    Photographie illustrative du domaine.
                  </p>
                </div>

                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'}`}>
                  <span className="text-sm font-medium text-[#9F7308] tabular-nums">
                    {service.index}.
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-[#0B1F3A]">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    {service.shortDescription}
                  </p>
                  <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-sm text-slate-700">
                    {service.details.map((item) => (
                      <li key={item} className="py-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link
                      to={quoteUrl}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#0B1F3A] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#132D52]"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Modalités commerciales neutres */}
      <section className="border-t border-slate-200 bg-[#F6F8FB] py-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Un besoin sur mesure ?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Les tarifs, délais et conditions commerciales de chaque prestation sont établis
                après étude précise de votre demande. Aucune condition n’est fixée à l’avance sans
                validation de l’entreprise.
              </p>
            </div>
            <Link
              to="/contact?sujet=devis"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#1D4ED8] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#1E40AF]"
            >
              <span>Nous contacter</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
