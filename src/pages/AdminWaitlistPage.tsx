import React, { useEffect, useMemo, useState } from 'react';
import { Download, Loader2, LogOut, RefreshCw, Search, ShieldCheck, Trash2 } from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import {
  WAITLIST_DOMAINS,
  type WaitlistRecord,
  type WaitlistStatus,
  checkCurrentUserIsAdmin,
  deleteWaitlistEntry,
  fetchWaitlistEntries,
  updateWaitlistStatus,
} from '../lib/waitlistService';
import { usePageSeo } from '../lib/router';

const STATUS_LABELS: Record<WaitlistStatus, string> = {
  nouveau: 'Nouveau',
  contacte: 'Contacté',
  archive: 'Archivé',
};

function formatDate(record: WaitlistRecord): string {
  if (!record.createdAt) return 'À l’instant';
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(record.createdAt.toDate());
  } catch {
    return '—';
  }
}

function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function AdminWaitlistPage() {
  usePageSeo(
    'Administration — Liste d’intérêt | Hakeem Corporation SARL',
    'Espace sécurisé permettant de consulter et suivre les personnes intéressées par le lancement de L’École des Bâtisseurs.'
  );

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [records, setRecords] = useState<WaitlistRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [domainFilter, setDomainFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        const adminOk = await checkCurrentUserIsAdmin();
        setIsAdmin(adminOk);
      } else {
        setIsAdmin(false);
        setRecords([]);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const loadEntries = async () => {
    setLoadingData(true);
    setDataError(null);
    try {
      const items = await fetchWaitlistEntries();
      setRecords(items);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.toLowerCase().includes('quota exceeded')) {
        setDataError(
          'Quota quotidien de lecture atteint. La consultation reprendra après réinitialisation.'
        );
      } else {
        setDataError(
          'Impossible de charger les demandes. Vérifiez que votre compte dispose des droits administrateur.'
        );
      }
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (authReady && user && isAdmin) {
      void loadEntries();
    }
  }, [authReady, user, isAdmin]);

  const handleSignIn = async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthError('Connexion interrompue ou refusée. Veuillez réessayer.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleStatusChange = async (id: string, nextStatus: WaitlistStatus) => {
    setBusyId(id);
    setDataError(null);
    try {
      await updateWaitlistStatus(id, nextStatus);
      setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, status: nextStatus } : r)));
    } catch {
      setDataError('La mise à jour du statut a échoué.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    setDataError(null);
    try {
      await deleteWaitlistEntry(id);
      setRecords((prev) => prev.filter((r) => r.id !== id));
      setConfirmDeleteId(null);
    } catch {
      setDataError('La suppression de la demande a échoué.');
    } finally {
      setBusyId(null);
    }
  };

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      if (domainFilter !== 'all' && rec.domain !== domainFilter) return false;
      if (statusFilter !== 'all' && rec.status !== statusFilter) return false;
      if (!q) return true;
      return [rec.fullName, rec.whatsapp, rec.domain, rec.message ?? '']
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [records, domainFilter, statusFilter, searchQuery]);

  const handleExportCsv = () => {
    const header = ['Nom et prénom', 'WhatsApp', 'Domaine', 'Statut', 'Date', 'Message'];
    const rows = filteredRecords.map((r) => [
      r.fullName,
      r.whatsapp,
      r.domain,
      STATUS_LABELS[r.status],
      formatDate(r),
      r.message ?? '',
    ]);
    const csv = [header, ...rows].map((row) => row.map(escapeCsvCell).join(';')).join('\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'liste-interet-ecole-des-batisseurs.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const counts = useMemo(() => {
    const nouveau = records.filter((r) => r.status === 'nouveau').length;
    const contacte = records.filter((r) => r.status === 'contacte').length;
    return { total: records.length, nouveau, contacte };
  }, [records]);

  return (
    <div className="page-enter">
      <section className="bg-[#0B1F3A] py-14 text-white">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div>
            <p className="text-sm font-medium text-[#D9B44A]">
              Espace administrateur sécurisé
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
              Liste d’intérêt — L’École des Bâtisseurs
            </h1>
          </div>
          {user && (
            <div className="flex items-center gap-4 text-sm text-slate-200">
              <span className="truncate max-w-[220px]">{user.email}</span>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/25 px-3.5 py-2 text-xs font-medium text-white hover:border-white/60"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Déconnexion</span>
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          {!authReady ? (
            <div className="flex items-center justify-center py-20 text-slate-500">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
              <span>Vérification de la session…</span>
            </div>
          ) : !user ? (
            <div className="mx-auto max-w-md rounded-lg border border-slate-200 bg-[#F6F8FB] p-8 text-center">
              <ShieldCheck className="mx-auto h-8 w-8 text-[#0B1F3A]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-2xl font-semibold text-[#0B1F3A]">
                Accès réservé
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Les coordonnées enregistrées sont protégées. Connectez-vous avec le compte Google
                administrateur autorisé pour consulter les demandes.
              </p>
              {authError && (
                <p className="mt-4 text-xs font-medium text-red-700">{authError}</p>
              )}
              <button
                type="button"
                onClick={handleSignIn}
                disabled={signingIn}
                className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#132D52] disabled:opacity-60"
              >
                {signingIn ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Connexion en cours…</span>
                  </>
                ) : (
                  <span>Se connecter avec Google</span>
                )}
              </button>
            </div>
          ) : !isAdmin ? (
            <div className="mx-auto max-w-md rounded-lg border border-amber-200 bg-amber-50 p-8 text-center">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Compte non autorisé
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Le compte <strong>{user.email}</strong> ne dispose pas des droits de lecture sur la
                liste d’intérêt. Déconnectez-vous pour utiliser le compte administrateur.
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="mt-6 inline-flex min-h-[44px] items-center rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#132D52]"
              >
                Changer de compte
              </button>
            </div>
          ) : (
            <div>
              {/* Compteurs synthétiques */}
              <div className="grid grid-cols-1 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-[#F6F8FB] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="p-6">
                  <p className="text-xs font-medium text-slate-500">Total enregistré</p>
                  <p className="mt-1 font-display text-3xl font-semibold text-[#0B1F3A] tabular-nums">
                    {counts.total}
                  </p>
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-slate-500">À recontacter (nouveau)</p>
                  <p className="mt-1 font-display text-3xl font-semibold text-[#1D4ED8] tabular-nums">
                    {counts.nouveau}
                  </p>
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-slate-500">Déjà contactés</p>
                  <p className="mt-1 font-display text-3xl font-semibold text-[#0B1F3A] tabular-nums">
                    {counts.contacte}
                  </p>
                </div>
              </div>

              {/* Barre de contrôle */}
              <div className="mt-8 grid gap-4 md:grid-cols-12 md:items-center">
                <div className="relative md:col-span-5">
                  <label htmlFor="admin-search" className="sr-only">
                    Rechercher dans la liste
                  </label>
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="admin-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher un nom ou numéro…"
                    className="min-h-[44px] w-full rounded-md border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div className="md:col-span-3">
                  <select
                    aria-label="Filtrer par domaine"
                    value={domainFilter}
                    onChange={(e) => setDomainFilter(e.target.value)}
                    className="min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                  >
                    <option value="all">Tous les domaines</option>
                    {WAITLIST_DOMAINS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <select
                    aria-label="Filtrer par statut"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                  >
                    <option value="all">Tous statuts</option>
                    <option value="nouveau">Nouveau</option>
                    <option value="contacte">Contacté</option>
                    <option value="archive">Archivé</option>
                  </select>
                </div>
                <div className="flex items-center gap-2 md:col-span-2 md:justify-end">
                  <button
                    type="button"
                    onClick={() => void loadEntries()}
                    disabled={loadingData}
                    title="Actualiser"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:border-[#0B1F3A] disabled:opacity-50"
                  >
                    <RefreshCw
                      className={`h-4 w-4 ${loadingData ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    disabled={filteredRecords.length === 0}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[#0B1F3A] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#132D52] disabled:opacity-50 whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>CSV</span>
                  </button>
                </div>
              </div>

              {dataError && (
                <div
                  role="alert"
                  className="mt-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  {dataError}
                </div>
              )}

              {/* Tableau */}
              <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200">
                {loadingData && records.length === 0 ? (
                  <div className="flex items-center justify-center py-16 text-sm text-slate-500">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Chargement des demandes…</span>
                  </div>
                ) : filteredRecords.length === 0 ? (
                  <div className="py-16 text-center text-sm text-slate-500">
                    Aucune demande enregistrée ne correspond à vos filtres.
                  </div>
                ) : (
                  <table className="w-full min-w-[780px] divide-y divide-slate-200 text-left text-sm">
                    <thead className="bg-[#F6F8FB] text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-5 py-3.5">Contact</th>
                        <th className="px-5 py-3.5">Domaine souhaité</th>
                        <th className="px-5 py-3.5">Message</th>
                        <th className="px-5 py-3.5">Date</th>
                        <th className="px-5 py-3.5">Statut</th>
                        <th className="px-5 py-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {filteredRecords.map((rec) => {
                        const isBusy = busyId === rec.id;
                        const whatsappDigits = rec.whatsapp.replace(/[^\d]/g, '');
                        return (
                          <tr key={rec.id} className="align-top hover:bg-slate-50/70">
                            <td className="px-5 py-4">
                              <p className="font-semibold text-[#0B1F3A]">{rec.fullName}</p>
                              <a
                                href={`https://wa.me/${whatsappDigits}`}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="mt-0.5 block text-xs text-[#1D4ED8] tabular-nums hover:underline"
                              >
                                {rec.whatsapp}
                              </a>
                            </td>
                            <td className="px-5 py-4 text-slate-700">{rec.domain}</td>
                            <td className="max-w-xs px-5 py-4 text-xs leading-relaxed text-slate-600">
                              {rec.message || <span className="text-slate-400">—</span>}
                            </td>
                            <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500 tabular-nums">
                              {formatDate(rec)}
                            </td>
                            <td className="px-5 py-4">
                              <select
                                aria-label={`Statut pour ${rec.fullName}`}
                                value={rec.status}
                                disabled={isBusy}
                                onChange={(e) =>
                                  void handleStatusChange(rec.id, e.target.value as WaitlistStatus)
                                }
                                className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-[#1D4ED8] focus:outline-none disabled:opacity-50"
                              >
                                <option value="nouveau">Nouveau</option>
                                <option value="contacte">Contacté</option>
                                <option value="archive">Archivé</option>
                              </select>
                            </td>
                            <td className="px-5 py-4 text-right">
                              {confirmDeleteId === rec.id ? (
                                <div className="inline-flex items-center gap-2 text-xs">
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => void handleDelete(rec.id)}
                                    className="font-semibold text-red-700 hover:underline disabled:opacity-50"
                                  >
                                    Confirmer
                                  </button>
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="text-slate-500 hover:text-slate-800"
                                  >
                                    Annuler
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => setConfirmDeleteId(rec.id)}
                                  aria-label={`Supprimer ${rec.fullName}`}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded text-slate-400 transition-colors hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
                                >
                                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
