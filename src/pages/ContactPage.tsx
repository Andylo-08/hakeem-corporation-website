import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, MessageSquare } from 'lucide-react';
import { usePageSeo, useRouter } from '../lib/router';
import {
  SITE_CONFIG,
  buildWhatsappUrl,
  hasAnySocialLink,
  hasConfiguredWhatsapp,
} from '../config/siteConfig';

interface ContactFormState {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactPage() {
  usePageSeo(
    'Contact – Hakeem Corporation SARL',
    'Contactez Hakeem Corporation SARL pour toute demande d’information sur ses formations actuelles, un devis de service ou le futur projet L’École des Bâtisseurs.'
  );

  const { getSearchParam } = useRouter();
  const sujetParam = getSearchParam('sujet');
  const serviceParam = getSearchParam('service');
  const formationParam = getSearchParam('formation');

  const computeDefaultSubject = () => {
    if (sujetParam === 'devis') return 'Demande de devis';
    if (sujetParam === 'information') return 'Renseignement sur une formation';
    return 'Demande générale';
  };

  const computeDefaultMessage = () => {
    if (serviceParam) {
      return `Bonjour, je souhaite obtenir un devis concernant la prestation : ${serviceParam}.`;
    }
    if (formationParam) {
      return `Bonjour, je souhaite obtenir des informations complémentaires sur la formation : ${formationParam}.`;
    }
    return '';
  };

  const [form, setForm] = useState<ContactFormState>({
    fullName: '',
    phone: '',
    email: '',
    subject: computeDefaultSubject(),
    message: computeDefaultMessage(),
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (sujetParam || serviceParam || formationParam) {
      setForm((prev) => ({
        ...prev,
        subject: computeDefaultSubject(),
        message: computeDefaultMessage() || prev.message,
      }));
    }
  }, [sujetParam, serviceParam, formationParam]);

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Veuillez renseigner votre nom et prénom.';
    }
    if (form.phone.replace(/[^\d]/g, '').length < 7) {
      next.phone = 'Veuillez indiquer un numéro de téléphone valide.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Le format de l’adresse e-mail semble invalide.';
    }
    if (form.message.trim().length < 8) {
      next.message = 'Veuillez préciser brièvement votre demande.';
    }
    return next;
  };

  const buildMessageText = () => {
    const lines = [
      `Contact — ${SITE_CONFIG.companyName}`,
      `Objet : ${form.subject}`,
      `Nom et prénom : ${form.fullName.trim()}`,
      `Téléphone : ${form.phone.trim()}`,
    ];
    if (form.email.trim()) {
      lines.push(`E-mail : ${form.email.trim()}`);
    }
    lines.push(`Message : ${form.message.trim()}`);
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildMessageText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const { contact, social } = SITE_CONFIG;
  const socialEntries = [
    { key: 'facebook', label: 'Facebook', url: social.facebook },
    { key: 'instagram', label: 'Instagram', url: social.instagram },
    { key: 'linkedin', label: 'LinkedIn', url: social.linkedin },
    { key: 'tiktok', label: 'TikTok', url: social.tiktok },
  ].filter((item) => Boolean(item.url));

  const whatsappUrl = buildWhatsappUrl(buildMessageText());

  return (
    <div className="page-enter">
      {/* En-tête */}
      <section className="bg-[#0B1F3A] py-16 text-white">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-sm font-medium text-[#D9B44A]">Relations &amp; demandes</p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-tight text-white">
            Contact
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Pour toute question sur nos formations, une demande de devis ou un partenariat,
            préparez votre message ci-dessous.
          </p>
        </div>
      </section>

      {/* Coordonnées + Formulaire */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* Coordonnées officielles pilotées par config */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Coordonnées de l’entreprise
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Les informations ci-dessous sont centralisées dans le fichier de configuration et
              affichées dès leur validation officielle.
            </p>

            <dl className="mt-7 divide-y divide-slate-200 border-y border-slate-200 text-sm">
              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500">Téléphone</dt>
                <dd className="mt-1 font-medium text-[#0B1F3A] tabular-nums">
                  {contact.phoneDisplay ? (
                    <a href={contact.phoneHref} className="hover:text-[#1D4ED8]">
                      {contact.phoneDisplay}
                    </a>
                  ) : (
                    <span className="font-normal text-slate-500">À confirmer</span>
                  )}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500">WhatsApp</dt>
                <dd className="mt-1 font-medium text-[#0B1F3A] tabular-nums">
                  {hasConfiguredWhatsapp() ? (
                    <a
                      href={`https://wa.me/${contact.whatsappDigits}`}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-[#1D4ED8] hover:text-[#1E40AF]"
                    >
                      <span>+{contact.whatsappDigits}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-normal text-slate-500">À confirmer</span>
                  )}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500">Adresse physique</dt>
                <dd className="mt-1 font-medium text-[#0B1F3A]">
                  {contact.address || contact.city ? (
                    [contact.address, contact.city, SITE_CONFIG.country]
                      .filter(Boolean)
                      .join(', ')
                  ) : (
                    <span className="font-normal text-slate-500">
                      {SITE_CONFIG.country} — adresse exacte à confirmer
                    </span>
                  )}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500">Adresse e-mail</dt>
                <dd className="mt-1 font-medium text-[#0B1F3A]">
                  {contact.email ? (
                    <a href={`mailto:${contact.email}`} className="hover:text-[#1D4ED8]">
                      {contact.email}
                    </a>
                  ) : (
                    <span className="font-normal text-slate-500">À confirmer</span>
                  )}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500">Horaires d’ouverture</dt>
                <dd className="mt-1 font-medium text-[#0B1F3A]">
                  {contact.hours || (
                    <span className="font-normal text-slate-500">À communiquer</span>
                  )}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500">Réseaux sociaux</dt>
                <dd className="mt-1.5">
                  {hasAnySocialLink() ? (
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                      {socialEntries.map((item) => (
                        <a
                          key={item.key}
                          href={item.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="font-medium text-[#1D4ED8] hover:text-[#1E40AF]"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <span className="text-slate-500">Liens officiels à venir</span>
                  )}
                </dd>
              </div>
            </dl>
          </div>

          {/* Formulaire de contact */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Envoyer un message ou demander un devis
            </h2>

            {submitted ? (
              <div className="mt-6 rounded-lg border border-slate-200 bg-[#F6F8FB] p-7">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1F3A] text-white">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#0B1F3A]">
                  Message préparé avec succès
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Merci {form.fullName.trim()}. Votre demande est prête à être transmise à{' '}
                  {SITE_CONFIG.companyName}.
                </p>
                <pre className="mt-5 whitespace-pre-wrap rounded-md border border-slate-200 bg-white p-4 font-sans text-sm leading-relaxed text-slate-700">
                  {buildMessageText()}
                </pre>
                <div className="mt-6 flex flex-wrap gap-3">
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#0B1F3A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#132D52]"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Envoyer via WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="w-full text-xs text-slate-600">
                      Le canal WhatsApp sera activé automatiquement dès l’ajout du numéro officiel
                      dans la configuration du site.
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#0B1F3A] hover:border-[#0B1F3A]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                        <span>Copié</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copier le message</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF]"
                  >
                    Nouveau message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#0B1F3A]"
                    >
                      Nom et prénom <span className="text-[#9F7308]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="mt-2 min-h-[46px] w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">{errors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#0B1F3A]"
                    >
                      Téléphone <span className="text-[#9F7308]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="mt-2 min-h-[46px] w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 tabular-nums focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#0B1F3A]"
                    >
                      E-mail <span className="font-normal text-slate-400">(facultatif)</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-2 min-h-[46px] w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[#0B1F3A]"
                    >
                      Objet
                    </label>
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="mt-2 min-h-[46px] w-full rounded-md border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    >
                      <option value="Demande générale">Demande générale</option>
                      <option value="Renseignement sur une formation">
                        Renseignement sur une formation
                      </option>
                      <option value="Demande de devis">Demande de devis</option>
                      <option value="Partenariat / entreprise">Partenariat / entreprise</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#0B1F3A]"
                  >
                    Votre message <span className="text-[#9F7308]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Décrivez votre besoin ou votre question…"
                    className="mt-2 w-full rounded-md border border-slate-300 bg-white p-3.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#0B1F3A] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#132D52]"
                >
                  Préparer l’envoi du message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Emplacement carte de localisation (affiché seulement après confirmation) */}
      <section className="border-t border-slate-200 bg-[#F6F8FB] py-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">Localisation</h2>
          {contact.mapsEmbedUrl ? (
            <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-white">
              <iframe
                title={`Carte de localisation de ${SITE_CONFIG.companyName}`}
                src={contact.mapsEmbedUrl}
                className="h-[360px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-14 text-center">
              <MapPin className="h-6 w-6 text-[#9F7308]" aria-hidden="true" />
              <p className="mt-3 font-display text-lg font-medium text-[#0B1F3A]">
                Carte en attente de confirmation d’adresse
              </p>
              <p className="mt-1.5 max-w-md text-sm text-slate-500">
                La carte interactive s’affichera automatiquement dès que l’adresse physique
                officielle de {SITE_CONFIG.companyName} ({SITE_CONFIG.country}) sera renseignée.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
