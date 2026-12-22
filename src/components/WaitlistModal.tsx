import React, { useEffect, useState } from 'react';
import { Check, Loader2, X } from 'lucide-react';
import {
  WAITLIST_DOMAINS,
  WAITLIST_LIMITS,
  type WaitlistDomain,
  submitWaitlistEntry,
} from '../lib/waitlistService';

interface WaitlistModalProps {
  open: boolean;
  onClose: () => void;
  defaultDomain?: WaitlistDomain;
}

interface FormErrors {
  fullName?: string;
  whatsapp?: string;
  domain?: string;
  message?: string;
  consent?: string;
}

export function WaitlistModal({
  open,
  onClose,
  defaultDomain = WAITLIST_DOMAINS[0],
}: WaitlistModalProps) {
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [domain, setDomain] = useState<WaitlistDomain>(defaultDomain);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setSubmitError(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, submitting, onClose]);

  if (!open) return null;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedName = fullName.trim();
    const trimmedPhone = whatsapp.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < WAITLIST_LIMITS.fullNameMin) {
      next.fullName = 'Veuillez renseigner votre nom et prénom.';
    } else if (trimmedName.length > WAITLIST_LIMITS.fullNameMax) {
      next.fullName = `Maximum ${WAITLIST_LIMITS.fullNameMax} caractères.`;
    }

    if (
      trimmedPhone.length < WAITLIST_LIMITS.whatsappMin ||
      trimmedPhone.length > WAITLIST_LIMITS.whatsappMax ||
      !WAITLIST_LIMITS.whatsappPattern.test(trimmedPhone)
    ) {
      next.whatsapp = 'Veuillez indiquer un numéro WhatsApp valide (ex. +227 XX XX XX XX).';
    }

    if (!WAITLIST_DOMAINS.includes(domain)) {
      next.domain = 'Veuillez sélectionner un domaine de formation.';
    }

    if (trimmedMessage.length > WAITLIST_LIMITS.messageMax) {
      next.message = `Votre message ne doit pas dépasser ${WAITLIST_LIMITS.messageMax} caractères.`;
    }

    if (!consent) {
      next.consent =
        'Veuillez accepter d’être contacté(e) au sujet du lancement de L’École des Bâtisseurs.';
    }

    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const id = await submitWaitlistEntry({
        fullName,
        whatsapp,
        domain,
        message,
        consent,
      });
      setSavedId(id);
    } catch (err) {
      const raw = err instanceof Error ? err.message : '';
      if (raw.toLowerCase().includes('quota exceeded')) {
        setSubmitError(
          'La capacité d’enregistrement quotidienne est temporairement atteinte. Veuillez réessayer ultérieurement.'
        );
      } else if (raw.toLowerCase().includes('offline')) {
        setSubmitError(
          'Connexion à la base de données indisponible. Vérifiez votre connexion internet et réessayez.'
        );
      } else {
        setSubmitError(
          'Votre demande n’a pas pu être enregistrée pour le moment. Merci de vérifier vos informations et de réessayer.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    if (submitting) return;
    setSavedId(null);
    setFullName('');
    setWhatsapp('');
    setDomain(defaultDomain);
    setMessage('');
    setConsent(false);
    setErrors({});
    setSubmitError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071528]/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#9F7308] uppercase">
              Projet en préparation
            </p>
            <h2
              id="waitlist-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-[#0B1F3A]"
            >
              Être informé du lancement
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Fermer la fenêtre"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0B1F3A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-6">
          {savedId ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0B1F3A] text-white">
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-5 text-base leading-relaxed text-slate-800">
                Merci pour votre intérêt ! Votre demande a bien été enregistrée. Vous serez
                informé(e) des prochaines actualités concernant le lancement de l’École des
                Bâtisseurs.
              </p>
              <p className="mt-3 text-xs text-slate-500">
                Cette inscription concerne uniquement la liste d’information préalable au lancement
                et ne constitue pas une inscription définitive.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-7 inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#0B1F3A] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#132D52]"
              >
                Fermer
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <p className="text-sm leading-relaxed text-slate-600">
                Laissez vos coordonnées pour recevoir les actualités officielles de préparation et
                d’ouverture de <strong>L’École des Bâtisseurs</strong>.
              </p>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  {submitError}
                </div>
              )}

              <div>
                <label
                  htmlFor="waitlist-fullname"
                  className="block text-sm font-medium text-[#0B1F3A]"
                >
                  Nom et prénom <span className="text-[#9F7308]">*</span>
                </label>
                <input
                  id="waitlist-fullname"
                  type="text"
                  required
                  maxLength={WAITLIST_LIMITS.fullNameMax}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Votre nom complet"
                  aria-invalid={Boolean(errors.fullName)}
                  disabled={submitting}
                  className="mt-1.5 min-h-[46px] w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 disabled:opacity-60"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="waitlist-whatsapp"
                  className="block text-sm font-medium text-[#0B1F3A]"
                >
                  Numéro WhatsApp <span className="text-[#9F7308]">*</span>
                </label>
                <input
                  id="waitlist-whatsapp"
                  type="tel"
                  required
                  maxLength={WAITLIST_LIMITS.whatsappMax}
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="Ex. +227 XX XX XX XX"
                  aria-invalid={Boolean(errors.whatsapp)}
                  disabled={submitting}
                  className="mt-1.5 min-h-[46px] w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 tabular-nums focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 disabled:opacity-60"
                />
                {errors.whatsapp && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">{errors.whatsapp}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="waitlist-domain"
                  className="block text-sm font-medium text-[#0B1F3A]"
                >
                  Domaine de formation souhaité <span className="text-[#9F7308]">*</span>
                </label>
                <select
                  id="waitlist-domain"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value as WaitlistDomain)}
                  disabled={submitting}
                  className="mt-1.5 min-h-[46px] w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 disabled:opacity-60"
                >
                  {WAITLIST_DOMAINS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {errors.domain && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">{errors.domain}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="waitlist-message"
                  className="block text-sm font-medium text-[#0B1F3A]"
                >
                  Message <span className="font-normal text-slate-400">(facultatif)</span>
                </label>
                <textarea
                  id="waitlist-message"
                  rows={3}
                  maxLength={WAITLIST_LIMITS.messageMax}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Vos attentes ou questions au sujet du futur projet…"
                  disabled={submitting}
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white p-3.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 disabled:opacity-60"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">{errors.message}</p>
                )}
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-slate-700">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    disabled={submitting}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-[#0B1F3A] focus:ring-[#1D4ED8]"
                  />
                  <span>
                    J’accepte que mes coordonnées soient enregistrées afin d’être contacté(e) par
                    Hakeem Corporation SARL au sujet du lancement de L’École des Bâtisseurs.{' '}
                    <span className="text-[#9F7308]">*</span>
                  </span>
                </label>
                {errors.consent && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">{errors.consent}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#0B1F3A] px-6 py-3 text-sm font-semibold tracking-wide text-white uppercase transition-colors hover:bg-[#132D52] disabled:opacity-65"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Enregistrement en cours…</span>
                  </>
                ) : (
                  <span>Rejoindre la liste d’intérêt</span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
