'use client';

import { HeroVideo } from '@/components/site/ui/hero-video';
import React, { useState, FormEvent } from 'react';
import { useSiteNavigate } from '@/components/site/use-site-navigate';
import { submitContact } from '@/lib/actions';
import { checkFileBeforeUpload } from '@/components/site/ui/file-check';
import { CaptchaWidget } from '@/components/site/ui/captcha-widget';
import { CONTACT_ATTACHMENT_KINDS, MAX_CONTACT_ATTACHMENT_BYTES } from '@/lib/upload-limits';
import {
  BrandFrieze,
  BrandPatternWatermark,
} from '@/components/site/brand/brand-frieze';
import { TextReveal } from '@/components/site/ui/text-animations';
import {
  Mail,
  MessageCircle,
  MapPin,
  Send,
  Upload,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

interface ContactViewProps {
  prefilledProjectTitle?: string;
}

export function ContactView({ prefilledProjectTitle }: ContactViewProps) {
  const onNavigate = useSiteNavigate();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  // Fichier réellement transmis au serveur (et non plus seulement son nom).
  const [attachment, setAttachment] = useState<File | null>(null);
  // Jeton du CAPTCHA discret (vide tant qu'il n'est pas configuré).
  const [captchaToken, setCaptchaToken] = useState('');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    organization: '',
    email: '',
    phone: '',
    country: 'Côte d’Ivoire',
    projectLocation: '',
    projectType: prefilledProjectTitle
      ? `Projet similaire à : ${prefilledProjectTitle}`
      : 'Infrastructures sportives (football, athlétisme, multisports)',
    surfaceEstimate: '',
    message: prefilledProjectTitle
      ? `Bonjour, nous aimerions échanger avec l'équipe technique AGS concernant un projet similaire à "${prefilledProjectTitle}".`
      : '',
    attachmentName: '',
    botTrap: '',
  });

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
      setErrorMessage('Merci de compléter tous les champs obligatoires (*).');
      return;
    }

    // Envoi réel : la confirmation ne s'affiche qu'après l'enregistrement côté serveur.
    const payload = new FormData();
    payload.set('firstName', formData.firstName);
    payload.set('lastName', formData.lastName);
    payload.set('organization', formData.organization);
    payload.set('email', formData.email);
    payload.set('phone', formData.phone);
    payload.set('country', formData.country);
    payload.set('projectLocation', formData.projectLocation);
    payload.set('projectType', formData.projectType);
    payload.set('surfaceEstimate', formData.surfaceEstimate);
    payload.set('message', formData.message);
    payload.set('website', formData.botTrap);
    payload.set('cf-turnstile-response', captchaToken);
    if (attachment) payload.set('attachment', attachment);

    setSubmitting(true);
    try {
      const result = await submitContact(null, payload);
      if (result?.status === 'success') {
        setFormSubmitted(true);
      } else {
        setErrorMessage(result?.message ?? 'La transmission a échoué. Réessayez.');
      }
    } catch {
      setErrorMessage(
        'La transmission a échoué (connexion interrompue ou fichier trop volumineux). Votre demande n’a pas été enregistrée : réessayez.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#faf8f5] space-y-0">
      {/* =========================================================================
          FULLSCREEN VIDEO HERO (Punchy Title, Clean Floating Citation)
          ========================================================================= */}
      <section data-header="overlay" className="relative min-h-svh flex flex-col justify-between bg-black text-white overflow-hidden pt-[calc(var(--header-h)+2rem)] pb-8">
        {/* Fullscreen Background Video - Strategic Consultations & Landscapes */}
        <div className="absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">
          <HeroVideo src="/videos/consultation_cadrage-web.mp4" poster="/videos/consultation_cadrage_poster.jpg" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/40" />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center py-12 md:py-16">
          <div className="max-w-3xl space-y-5">
            {/* Ultra-short Kicker */}
            <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-[#da8500]">
              CONTACT & CADRAGE
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display text-white tracking-tight leading-[1.08] drop-shadow-md">
              <TextReveal
                text="Donnons vie à votre prochain chantier."
                shimmerWord="prochain chantier"
              />
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed font-body max-w-2xl drop-shadow-sm">
              Vous pilotez la réalisation d’une infrastructure sportive, d’un complexe hôtelier ou d’un
              aménagement paysager ? Nos directeurs techniques vous soumettent une première note de cadrage.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#formulaire-contact"
                className="group btn-primary-ags inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-[#da8500] text-[#512a03] font-bold text-sm hover:bg-[#ea940e] active:scale-95 transition-all shadow-lg shadow-[#da8500]/30 cursor-pointer"
              >
                <span>Remplir le dossier de cadrage</span>
                <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              {/* Official WhatsApp emerald button */}
              <a
                href="https://wa.me/2250123456789"
                target="_blank"
                rel="noreferrer"
                className="group btn-secondary-ags inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md shadow-[#25D366]/25 transition-all cursor-pointer active:scale-95"
              >
                <MessageCircle className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                <span>Ligne directe WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Clean Signature Line - Citations preserved on the right, no clunky left text */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-end text-xs text-white/75 pb-2">
          <div className="italic font-display font-medium text-xs sm:text-sm text-white/85 text-right">
            « La rigueur de l’écoute au fondement de l’ouvrage livré »
          </div>
        </div>
      </section>

      {/* Decorative Frieze */}
      <div className="bg-[#faf8f5] py-2 border-b border-[#e6dfd5]">
        <BrandFrieze color="#512a03" accentColor="#da8500" repeat={16} />
      </div>

      {/* Main Grid: Form + Contact Info */}
      <section id="formulaire-contact" className="py-16 md:py-24 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Contact Info & Agency details */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#da8500] block mb-1">
                  Échangeons
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#512a03] tracking-tight">
                  Chaque aménagement commence par une écoute attentive.
                </h2>
                <p className="text-sm text-[#4a3a2c] mt-3 leading-relaxed font-body">
                  Nos bureaux d’études basés à Abidjan et Dakar accompagnent les maîtres d’ouvrage publics,
                  les promoteurs privés et les fédérations sportives dans toute la sous-région.
                </p>
              </div>

              {/* Direct channels */}
              <div className="space-y-4 border-t border-[#e6dfd5] pt-6">
                <a
                  href="mailto:contact@ags-africa.com"
                  className="p-5 rounded-2xl bg-white border border-[#e6dfd5] flex items-center gap-4 hover:border-[#da8500] transition-colors shadow-xs group"
                >
                  <div className="w-11 h-11 rounded-full bg-[#512a03] text-[#da8500] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-[#6b5f54] uppercase tracking-wider block">
                      Par e-mail
                    </span>
                    <strong className="text-sm text-[#512a03] group-hover:text-[#da8500] transition-colors font-body">
                      contact@ags-africa.com
                    </strong>
                  </div>
                </a>

                {/* WhatsApp with official brand color */}
                <a
                  href="https://wa.me/2250123456789"
                  target="_blank"
                  rel="noreferrer"
                  className="p-5 rounded-2xl bg-white border border-[#e6dfd5] flex items-center gap-4 hover:border-[#25D366] hover:shadow-md transition-all shadow-xs group"
                >
                  <div className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm shadow-[#25D366]/30">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-[#25D366] uppercase tracking-wider block">
                      WhatsApp Commercial Officiel
                    </span>
                    <strong className="text-sm text-[#512a03] group-hover:text-[#25D366] transition-colors font-body">
                      Échanger directement avec nos ingénieurs
                    </strong>
                  </div>
                </a>
              </div>

              {/* Physical locations */}
              <div className="space-y-4 border-t border-[#e6dfd5] pt-6">
                <div className="text-xs font-bold text-[#6b5f54] uppercase tracking-wider">
                  Nos Pôles Régionaux :
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#e6dfd5] space-y-1 shadow-xs card-tint-hover">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#512a03]">
                    <MapPin className="w-4 h-4 text-[#da8500]" />
                    <span>Côte d’Ivoire — Abidjan</span>
                  </div>
                  <p className="text-xs text-[#6b5f54] pl-6 font-body">
                    Cocody Danga / Riviera, Abidjan · Tél : +225 01 23 45 67 89
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#e6dfd5] space-y-1 shadow-xs card-tint-hover">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#512a03]">
                    <MapPin className="w-4 h-4 text-[#da8500]" />
                    <span>Sénégal — Dakar</span>
                  </div>
                  <p className="text-xs text-[#6b5f54] pl-6 font-body">
                    Route des Almadies, Dakar · Tél : +221 77 123 45 67
                  </p>
                </div>
              </div>

              {/* Recruitment redirect notice */}
              <div className="p-6 rounded-2xl bg-[#da8500]/10 border border-[#da8500]/30 space-y-2">
                <div className="text-xs font-bold text-[#da8500] uppercase tracking-wider">
                  Vous cherchez un emploi ou un stage ?
                </div>
                <p className="text-xs text-[#512a03] leading-relaxed font-body">
                  Pour garantir un traitement rapide de votre CV, merci d’utiliser notre espace de candidature dédié.
                </p>
                <button
                  onClick={() => onNavigate('recrutement')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#512a03] hover:text-[#da8500] hover:underline pt-1 cursor-pointer font-body"
                >
                  <span>Accéder à l’espace recrutement & candidatures</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right: Commercial Project Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-[#e6dfd5] shadow-sm p-6 sm:p-10 relative overflow-hidden">
                <BrandPatternWatermark className="top-0 right-0 w-80 h-80 text-[#da8500]/5" />
                {formSubmitted ? (
                  <div className="py-12 text-center space-y-4 relative z-10">
                    <div className="w-16 h-16 rounded-full bg-[#da8500]/15 text-[#da8500] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-[#512a03]">
                      Demande bien transmise à l’équipe AGS !
                    </h3>
                    <p className="text-sm text-[#4a3a2c] max-w-md mx-auto leading-relaxed font-body">
                      Merci <strong>{formData.firstName} {formData.lastName}</strong>. Notre direction technique
                      va étudier les éléments de votre projet et vous recontactera sous 48 heures ouvrées.
                    </p>
                    <div className="pt-4">
                      <button
                        onClick={() => {
                          setFormSubmitted(false);
                          setFormData({
                            firstName: '',
                            lastName: '',
                            organization: '',
                            email: '',
                            phone: '',
                            country: 'Côte d’Ivoire',
                            projectLocation: '',
                            projectType: 'Infrastructures sportives (football, athlétisme, multisports)',
                            surfaceEstimate: '',
                            message: '',
                            attachmentName: '',
                            botTrap: '',
                          });
                          setAttachment(null);
                        }}
                        className="btn-brown-ags px-7 py-3 rounded-full text-xs cursor-pointer"
                      >
                        <span className="relative z-10">Envoyer un autre message</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="border-b border-[#e6dfd5] pb-5">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#da8500]">
                        Formulaire Projet & Devis
                      </span>
                      <h3 className="text-2xl font-display font-bold text-[#512a03] mt-1">
                        Présentez votre cahier des charges
                      </h3>
                      <p className="text-xs text-[#6b5f54] mt-1 font-body">
                        Les champs avec un astérisque (*) sont obligatoires pour qualifier votre étude.
                      </p>
                    </div>

                    {/* Honeypot field */}
                    <input
                      type="text"
                      name="company_url"
                      value={formData.botTrap}
                      onChange={(e) => updateField('botTrap', e.target.value)}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                          Prénom *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={(e) => updateField('firstName', e.target.value)}
                          placeholder="Ex: Amadou"
                          className="form-control-ags w-full px-4 py-2.5 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                          Nom *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={(e) => updateField('lastName', e.target.value)}
                          placeholder="Ex: Diallo"
                          className="form-control-ags w-full px-4 py-2.5 text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                          Entreprise / Organisme / Ministère
                        </label>
                        <input
                          type="text"
                          value={formData.organization}
                          onChange={(e) => updateField('organization', e.target.value)}
                          placeholder="Ex: Ministère des Sports / Mairie / Promoteur"
                          className="form-control-ags w-full px-4 py-2.5 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                          Pays d’intervention
                        </label>
                        <select
                          value={formData.country}
                          onChange={(e) => updateField('country', e.target.value)}
                          className="form-control-ags w-full px-3.5 py-2.5 text-sm cursor-pointer"
                        >
                          <option>Côte d’Ivoire</option>
                          <option>Sénégal</option>
                          <option>Bénin</option>
                          <option>Togo</option>
                          <option>Cameroun</option>
                          <option>Ghana</option>
                          <option>Burkina Faso</option>
                          <option>Guinée</option>
                          <option>Mali</option>
                          <option>Autre pays</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                          Adresse e-mail professionnelle *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder="amadou.diallo@organisation.org"
                          className="form-control-ags w-full px-4 py-2.5 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                          Téléphone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          placeholder="+225 00 00 00 00"
                          className="form-control-ags w-full px-4 py-2.5 text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                          Nature du projet
                        </label>
                        <select
                          value={formData.projectType}
                          onChange={(e) => updateField('projectType', e.target.value)}
                          className="form-control-ags w-full px-3.5 py-2.5 text-sm cursor-pointer"
                        >
                          <option>Infrastructures sportives (football, athlétisme, multisports)</option>
                          <option>Pelouse hybride / FiberSoil de compétition</option>
                          <option>Complexes golfiques ou centre équestre</option>
                          <option>Aménagement paysager d’exception & parc</option>
                          <option>Pépinière & génie végétal</option>
                          <option>Restauration des sols & travaux hydrauliques</option>
                          <option>Autre prestation technique</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                          Localisation précise du site & superficie
                        </label>
                        <input
                          type="text"
                          value={formData.projectLocation}
                          onChange={(e) => updateField('projectLocation', e.target.value)}
                          placeholder="Ex: Yamoussoukro, env. 15 000 m²"
                          className="form-control-ags w-full px-4 py-2.5 text-sm"
                        />
                      </div>
                    </div>

                    {/* Detailed Message */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                        Détails de votre besoin ou cahier des charges *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => updateField('message', e.target.value)}
                        placeholder="Précisez votre calendrier souhaité, les objectifs d'usage (compétition, loisirs, réhabilitation), l'état actuel du terrain..."
                        className="form-control-ags w-full px-4 py-2.5 text-sm"
                      />
                    </div>

                    {/* Attachment (PDF / Plans / Specs) */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                        Plan masse ou cahier des charges préliminaire (facultatif)
                      </label>
                      <div className="relative border-2 border-dashed border-[#e6dfd5] hover:border-[#da8500] rounded-xl p-3.5 bg-[#faf8f5] text-center transition-colors">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx,.dwg,.jpg,.png"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const problem = checkFileBeforeUpload(file, {
                                label: 'La pièce jointe',
                                accepted: CONTACT_ATTACHMENT_KINDS,
                                maxBytes: MAX_CONTACT_ATTACHMENT_BYTES,
                              });
                              if (problem) {
                                setErrorMessage(problem);
                                setAttachment(null);
                                updateField('attachmentName', '');
                                e.target.value = '';
                                return;
                              }
                              setErrorMessage('');
                              setAttachment(file);
                              updateField('attachmentName', file.name);
                            }
                          }}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="flex items-center justify-center gap-2 pointer-events-none text-xs">
                          <Upload className="w-4 h-4 text-[#da8500]" />
                          <span className="font-bold text-[#512a03]">
                            {formData.attachmentName
                              ? formData.attachmentName
                              : 'Joindre un document (PDF, plans DWG/JPG, max 25 Mo)'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <CaptchaWidget onToken={setCaptchaToken} />

                    {errorMessage && (
                      <div className="p-3 rounded-lg bg-red-100 border border-red-300 text-xs text-red-700 font-semibold">
                        {errorMessage}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group btn-primary-ags w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#da8500] text-[#512a03] text-sm font-bold hover:bg-[#ea940e] active:scale-95 transition-all shadow-md cursor-pointer disabled:opacity-50"
                    >
                      <Send className="w-4 h-4 text-[#512a03] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      <span>{submitting ? 'Transmission en cours...' : 'Transmettre notre demande de projet'}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
