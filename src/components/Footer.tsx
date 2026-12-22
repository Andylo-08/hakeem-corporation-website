import React from 'react';
import { Link } from '../lib/router';
import { SITE_CONFIG, hasAnySocialLink } from '../config/siteConfig';

export function Footer() {
  const { contact, social } = SITE_CONFIG;
  const socialEntries = [
    { key: 'facebook', label: 'Facebook', url: social.facebook },
    { key: 'instagram', label: 'Instagram', url: social.instagram },
    { key: 'linkedin', label: 'LinkedIn', url: social.linkedin },
    { key: 'tiktok', label: 'TikTok', url: social.tiktok },
  ].filter((item) => Boolean(item.url));

  return (
    <footer className="bg-[#0B1F3A] text-slate-200">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Colonne institutionnelle */}
          <div className="lg:col-span-5">
            <p className="font-display text-xl font-semibold tracking-wide text-white">
              {SITE_CONFIG.companyName}
            </p>
            <div className="mt-3 h-px w-12 bg-[#D9B44A]" aria-hidden="true" />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-300">
              Entreprise active dans la formation professionnelle et les services de pâtisserie,
              cuisine et restauration au {SITE_CONFIG.country}.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              <span className="text-slate-200">{SITE_CONFIG.schoolName}</span> est un futur projet
              éducatif en cours de préparation, porté par {SITE_CONFIG.companyName}.
            </p>
          </div>

          {/* Navigation */}
          <div className="sm:grid sm:grid-cols-2 sm:gap-10 lg:col-span-4 lg:gap-8">
            <div>
              <h3 className="font-sans text-sm font-semibold text-white">Navigation</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/" className="transition-colors hover:text-white">
                    Accueil
                  </Link>
                </li>
                <li>
                  <Link to="/a-propos" className="transition-colors hover:text-white">
                    À propos
                  </Link>
                </li>
                <li>
                  <Link to="/formations" className="transition-colors hover:text-white">
                    Nos formations (19)
                  </Link>
                </li>
                <li>
                  <Link to="/ecole-des-batisseurs" className="transition-colors hover:text-white">
                    L’École des Bâtisseurs
                  </Link>
                </li>
              </ul>
            </div>

            <div className="mt-8 sm:mt-0">
              <h3 className="font-sans text-sm font-semibold text-white">Accès rapides</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link to="/services" className="transition-colors hover:text-white">
                    Nos services
                  </Link>
                </li>
                <li>
                  <Link to="/inscription" className="transition-colors hover:text-white">
                    Inscription
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-white">
                    Contact &amp; devis
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Coordonnées pilotées par configuration */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-white">Coordonnées</h3>
            <dl className="mt-4 space-y-3 text-sm text-slate-300">
              <div>
                <dt className="text-xs text-slate-400">Téléphone</dt>
                <dd className="mt-0.5 tabular-nums">
                  {contact.phoneDisplay ? (
                    <a href={contact.phoneHref} className="transition-colors hover:text-white">
                      {contact.phoneDisplay}
                    </a>
                  ) : (
                    <span className="text-slate-400">À communiquer</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Adresse e-mail</dt>
                <dd className="mt-0.5">
                  {contact.email ? (
                    <a
                      href={`mailto:${contact.email}`}
                      className="break-all transition-colors hover:text-white"
                    >
                      {contact.email}
                    </a>
                  ) : (
                    <span className="text-slate-400">À communiquer</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Localisation</dt>
                <dd className="mt-0.5">
                  {contact.address || contact.city ? (
                    <span>
                      {[contact.address, contact.city, SITE_CONFIG.country]
                        .filter(Boolean)
                        .join(', ')}
                    </span>
                  ) : (
                    <span className="text-slate-400">{SITE_CONFIG.country} — adresse à confirmer</span>
                  )}
                </dd>
              </div>
            </dl>

            {hasAnySocialLink() && (
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-300">
                {socialEntries.map((item) => (
                  <a
                    key={item.key}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="transition-colors hover:text-[#D9B44A]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.companyName}. Tous droits réservés.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>
              Photographies présentées à titre illustratif des métiers et domaines d’activité.
            </p>
            <Link
              to="/admin/liste-interet"
              className="text-slate-400 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Administration
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
