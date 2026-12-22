import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { SITE_CONFIG } from '../config/siteConfig';

const DESKTOP_LINKS = [
  { to: '/a-propos', label: 'À propos' },
  { to: '/formations', label: 'Formations' },
  { to: '/ecole-des-batisseurs', label: "L'École" },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

const MOBILE_LINKS = [
  { to: '/', label: 'Accueil' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/formations', label: 'Nos formations' },
  { to: '/ecole-des-batisseurs', label: "L'École des Bâtisseurs" },
  { to: '/services', label: 'Nos services' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1 : Wordmark typographique pur (sans faux logo) */}
        <Link
          to="/"
          className="font-display text-base font-semibold tracking-wide text-[#0B1F3A] whitespace-nowrap shrink-0 sm:text-lg"
          aria-label="Accueil — Hakeem Corporation SARL"
        >
          {SITE_CONFIG.companyName}
        </Link>

        {/* Zone 2 : Navigation principale (5 liens concis sur une ligne) */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 lg:flex"
        >
          {DESKTOP_LINKS.map((link) => {
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'text-[#0B1F3A] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#C59B27]'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3 : Action principale unique + bouton menu mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/inscription"
            className="hidden rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#132D52] lg:inline-flex"
          >
            S’inscrire
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#0B1F3A] transition-colors hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Menu mobile accessible */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="border-t border-slate-200 bg-white px-5 pb-6 pt-3 lg:hidden"
        >
          <ul className="divide-y divide-slate-100">
            {MOBILE_LINKS.map((link) => {
              const active = isActive(link.to);
              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[48px] items-center justify-between text-base font-medium transition-colors ${
                      active ? 'text-[#1D4ED8]' : 'text-slate-800 hover:text-[#0B1F3A]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-5">
            <Link
              to="/inscription"
              className="flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#0B1F3A] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#132D52]"
            >
              S’inscrire à une formation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
