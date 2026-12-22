/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { RouterProvider, Link, useRouter } from './lib/router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { ProgramDetailPage } from './pages/ProgramDetailPage';
import { SchoolPage } from './pages/SchoolPage';
import { ServicesPage } from './pages/ServicesPage';
import { RegistrationPage } from './pages/RegistrationPage';
import { ContactPage } from './pages/ContactPage';
import { AdminWaitlistPage } from './pages/AdminWaitlistPage';

function PageSwitch() {
  const { pathname } = useRouter();

  if (pathname === '/') return <HomePage />;
  if (pathname === '/a-propos') return <AboutPage />;
  if (pathname === '/formations') return <ProgramsPage />;
  if (pathname.startsWith('/formations/')) {
    const slug = pathname.replace('/formations/', '').trim();
    return <ProgramDetailPage slug={slug} />;
  }
  if (pathname === '/ecole-des-batisseurs') return <SchoolPage />;
  if (pathname === '/services') return <ServicesPage />;
  if (pathname === '/inscription') return <RegistrationPage />;
  if (pathname === '/contact') return <ContactPage />;
  if (pathname === '/admin/liste-interet') return <AdminWaitlistPage />;

  return (
    <section className="page-enter mx-auto max-w-[1280px] px-5 py-24 text-center sm:px-8">
      <p className="text-sm font-medium text-[#9F7308] tabular-nums">404</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-[#0B1F3A]">
        Page introuvable
      </h1>
      <p className="mt-3 text-base text-slate-600">
        La page que vous recherchez n’est pas disponible.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[46px] items-center rounded-md bg-[#0B1F3A] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#132D52]"
        >
          Retour à l’accueil
        </Link>
        <Link
          to="/formations"
          className="inline-flex min-h-[46px] items-center rounded-md border border-slate-300 px-6 py-2.5 text-sm font-medium text-[#0B1F3A] hover:border-[#0B1F3A]"
        >
          Voir nos formations
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <RouterProvider>
        <div className="flex min-h-screen flex-col bg-white text-slate-800">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#0B1F3A] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
          >
            Aller au contenu principal
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            <PageSwitch />
          </main>
          <Footer />
        </div>
      </RouterProvider>
    </ErrorBoundary>
  );
}
