import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageSquare } from 'lucide-react';
import { Link, usePageSeo, useRouter } from '../lib/router';
import {
  PROGRAMS,
  formatProgramDurationSummary,
  getProgramBySlug,
  getProgramTotalFee,
} from '../data/programs';
import {
  SITE_CONFIG,
  buildWhatsappUrl,
  formatFCFA,
  hasConfiguredWhatsapp,
} from '../config/siteConfig';

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  programSlug: string;
  level: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  programSlug?: string;
}

export function RegistrationPage() {
  usePageSeo(
    'Inscription – Hakeem Corporation SARL',
    'Déposez une demande d’inscription à une formation proposée par Hakeem Corporation SARL avec calcul automatique des frais (inscription 10 000 FCFA tenue comprise).'
  );

  const { getSearchParam } = useRouter();
  const requestedSlug = getSearchParam('formation') ?? '';
  const initialProgram = getProgramBySlug(requestedSlug) ?? PROGRAMS[0];

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    programSlug: initialProgram.slug,
    level: initialProgram.levelOptions?.[0] ?? '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedProgram = getProgramBySlug(form.programSlug) ?? PROGRAMS[0];
  const totalFee = getProgramTotalFee(selectedProgram);

  useEffect(() => {
    const paramProgram = getProgramBySlug(requestedSlug);
    if (paramProgram) {
      setForm((prev) => ({
        ...prev,
        programSlug: paramProgram.slug,
        level: paramProgram.levelOptions?.[0] ?? '',
      }));
    }
  }, [requestedSlug]);

  const handleProgramChange = (slug: string) => {
    const next = getProgramBySlug(slug);
    setForm((prev) => ({
      ...prev,
      programSlug: slug,
      level: next?.levelOptions?.[0] ?? '',
    }));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Veuillez renseigner votre nom et prénom.';
    }
    const phoneDigits = form.phone.replace(/[^\d]/g, '');
    if (phoneDigits.length < 7) {
      nextErrors.phone = 'Veuillez indiquer un numéro de téléphone valide.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Le format de l’adresse e-mail semble invalide.';
    }
    if (!getProgramBySlug(form.programSlug)) {
      nextErrors.programSlug = 'Veuillez sélectionner une formation.';
    }
    return nextErrors;
  };

  const buildSummaryMessage = () => {
    const lines = [
      `Demande d'inscription — ${SITE_CONFIG.companyName}`,
      `Nom et prénom : ${form.fullName.trim()}`,
      `Téléphone : ${form.phone.trim()}`,
    ];
    if (form.email.trim()) {
      lines.push(`E-mail : ${form.email.trim()}`);
    }
    lines.push(`Formation souhaitée : ${selectedProgram.title}`);
    lines.push(`Durée : ${formatProgramDurationSummary(selectedProgram)}`);
    if (selectedProgram.levelOptions && form.level) {
      lines.push(`Niveau souhaité : ${form.level}`);
    }
    lines.push(
      `Frais de formation : ${formatFCFA(selectedProgram.tuitionFeeFCFA)}`,
      `Frais d'inscription (tenue comprise) : ${formatFCFA(SITE_CONFIG.registrationFeeFCFA)}`,
      `Coût total estimatif : ${formatFCFA(totalFee)}`
    );
    if (form.message.trim()) {
      lines.push(`Message complémentaire : ${form.message.trim()}`);
    }
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = buildWhatsappUrl(buildSummaryMessage());

  return (
    <div className="page-enter">
      {/* En-tête */}
      <section className="bg-[#0B1F3A] py-16 text-white">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-sm font-medium text-[#D9B44A]">
            {SITE_CONFIG.companyName} · Demande d’inscription
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight text-white">
            Soumettre une demande d’inscription
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Ce formulaire concerne exclusivement le catalogue actuel de{' '}
            {SITE_CONFIG.companyName}. L’envoi vaut demande de renseignement ou de pré-inscription
            et ne constitue pas une inscription définitive. Pour suivre le futur projet{' '}
            <Link
              to="/ecole-des-batisseurs"
              className="underline underline-offset-4 hover:text-[#D9B44A]"
            >
              {SITE_CONFIG.schoolName}
            </Link>
            , utilisez sa liste d’intérêt dédiée.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-lg border border-slate-200 bg-[#F6F8FB] p-8 sm:p-10">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F3A] text-white">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-display text-3xl font-semibold text-[#0B1F3A]">
                  Demande prête à être transmise
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-700">
                  Merci <strong>{form.fullName.trim()}</strong>. Votre demande concernant{' '}
                  <strong>{selectedProgram.title}</strong> a bien été préparée.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Attention : l’envoi de ce formulaire ne vaut pas inscription définitive. La
                  confirmation s’effectue directement auprès de l’équipe de {SITE_CONFIG.companyName}{' '}
                  après validation des modalités et des disponibilités.
                </p>

                <pre className="mt-6 overflow-x-auto whitespace-pre-wrap rounded-md border border-slate-200 bg-white p-4 font-sans text-sm leading-relaxed text-slate-700">
                  {buildSummaryMessage()}
                </pre>

                <div className="mt-7 flex flex-wrap gap-3">
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#0B1F3A] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#132D52]"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Envoyer sur WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="w-full rounded-md border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-600">
                      Le numéro WhatsApp officiel n’est pas encore configuré sur cette version du
                      site. Vous pouvez copier le récapitulatif ci-dessous pour le transmettre dès
                      que les coordonnées officielles seront communiquées.
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#0B1F3A] transition-colors hover:border-[#0B1F3A]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                        <span>Récapitulatif copié</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copier le récapitulatif</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex min-h-[46px] items-center px-4 py-2.5 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF]"
                  >
                    Modifier ma demande
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-[#0B1F3A]"
                    >
                      Nom et prénom <span className="text-[#9F7308]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Votre nom complet"
                      aria-invalid={Boolean(errors.fullName)}
                      className="mt-2 min-h-[46px] w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#0B1F3A]">
                      Téléphone <span className="text-[#9F7308]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Votre numéro de téléphone"
                      aria-invalid={Boolean(errors.phone)}
                      className="mt-2 min-h-[46px] w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 tabular-nums focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#0B1F3A]">
                    Adresse e-mail <span className="font-normal text-slate-400">(facultatif)</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="exemple@domaine.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 min-h-[46px] w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="programSlug" className="block text-sm font-medium text-[#0B1F3A]">
                    Formation souhaitée <span className="text-[#9F7308]">*</span>
                  </label>
                  <select
                    id="programSlug"
                    value={form.programSlug}
                    onChange={(e) => handleProgramChange(e.target.value)}
                    className="mt-2 min-h-[46px] w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                  >
                    {PROGRAMS.map((program) => (
                      <option key={program.slug} value={program.slug}>
                        {String(program.id).padStart(2, '0')}. {program.title} — Total{' '}
                        {formatFCFA(getProgramTotalFee(program))}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedProgram.levelOptions && (
                  <div>
                    <label htmlFor="level" className="block text-sm font-medium text-[#0B1F3A]">
                      Niveau souhaité
                    </label>
                    <select
                      id="level"
                      value={form.level}
                      onChange={(e) => setForm({ ...form, level: e.target.value })}
                      className="mt-2 min-h-[46px] w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    >
                      {selectedProgram.levelOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#0B1F3A]">
                    Message complémentaire{' '}
                    <span className="font-normal text-slate-400">(facultatif)</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Précisez vos disponibilités ou vos questions éventuelles…"
                    className="mt-2 w-full rounded-md border border-slate-300 bg-white p-3.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#0B1F3A] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#132D52] sm:w-auto"
                  >
                    Valider et préparer ma demande
                  </button>
                  <p className="mt-3 text-xs text-slate-500">
                    {hasConfiguredWhatsapp()
                      ? 'À l’étape suivante, vous pourrez transmettre directement votre demande sur WhatsApp.'
                      : 'À l’étape suivante, vous obtiendrez un récapitulatif structuré prêt à être envoyé sur le canal officiel dès sa configuration.'}
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Récapitulatif tarifaire automatique */}
          <aside className="lg:col-span-5">
            <div className="rounded-lg border border-slate-200 bg-[#F6F8FB] p-7 lg:sticky lg:top-24">
              <p className="text-xs font-medium text-[#9F7308]">Récapitulatif automatique</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B1F3A]">
                {selectedProgram.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                {formatProgramDurationSummary(selectedProgram)}
              </p>

              <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate-600">Frais de formation</dt>
                  <dd className="font-medium text-[#0B1F3A] tabular-nums">
                    {formatFCFA(selectedProgram.tuitionFeeFCFA)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate-600">
                    Frais d’inscription
                    <span className="block text-xs text-slate-500">Tenue comprise</span>
                  </dt>
                  <dd className="font-medium text-[#0B1F3A] tabular-nums">
                    {formatFCFA(SITE_CONFIG.registrationFeeFCFA)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-slate-200 pt-3">
                  <dt className="text-base font-semibold text-[#0B1F3A]">Total estimatif</dt>
                  <dd className="font-display text-2xl font-semibold text-[#0B1F3A] tabular-nums">
                    {formatFCFA(totalFee)}
                  </dd>
                </div>
              </dl>

              {selectedProgram.pricingNotice && (
                <p className="mt-5 rounded-md border border-[#C59B27]/40 bg-white p-3.5 text-xs leading-relaxed text-slate-700">
                  {selectedProgram.pricingNotice}
                </p>
              )}

              <div className="mt-6 border-t border-slate-200 pt-5 text-xs leading-relaxed text-slate-600">
                <p>{selectedProgram.attestation}.</p>
                <p className="mt-2">
                  L’envoi du formulaire ne vaut pas inscription définitive et n’implique aucun
                  paiement en ligne sur ce site.
                </p>
                <Link
                  to={`/formations/${selectedProgram.slug}`}
                  className="mt-3 inline-block font-medium text-[#1D4ED8] hover:text-[#1E40AF]"
                >
                  Consulter la fiche détaillée du programme
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
