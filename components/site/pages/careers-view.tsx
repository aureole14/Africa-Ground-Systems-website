'use client';

import { HeroVideo } from '@/components/site/ui/hero-video';
import React, { useState, FormEvent } from 'react';
import { useSiteNavigate } from '@/components/site/use-site-navigate';
import { submitApplication } from '@/lib/actions';
import { checkFileBeforeUpload } from '@/components/site/ui/file-check';
import { CaptchaWidget } from '@/components/site/ui/captcha-widget';
import { APPLICATION_ATTACHMENT_KINDS, MAX_APPLICATION_FILE_BYTES } from '@/lib/upload-limits';
import { privacyConfig } from '@/lib/privacy-config';
import { BrandPatternWatermark, BrandMotifUnit } from '@/components/site/brand/brand-frieze';
import { jobOffersData, tradeCategories, JobOffer } from '@/data/site/careers';
import { TextReveal } from '@/components/site/ui/text-animations';
import { JobOfferModal } from '@/components/site/ui/job-offer-modal';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Briefcase,
  MapPin,
  Clock,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Upload,
  CheckCircle,
  Users,
  ShieldCheck,
  Send,
  FileText,
  Eye,
  RotateCcw,
} from 'lucide-react';

const EXPERIENCE_PILLARS = [
  {
    number: '01',
    title: 'Transmission & Évolution',
    description:
      'Développer ses compétences, apprendre de nouvelles technologies et progresser au contact de professionnels expérimentés.',
    icon: Users,
  },
  {
    number: '02',
    title: 'Sécurité & Respect',
    description:
      'Évoluer dans un environnement de travail où la sécurité, la dignité et la considération humaine sont des priorités.',
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Projets d’Envergure',
    description:
      'Participer à la réalisation d’infrastructures sportives et paysagères ambitieuses à travers l’Afrique.',
    icon: Briefcase,
  },
];

const OFFERS_PER_PAGE = 3;

export function CareersView() {
  const onNavigate = useSiteNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [selectedOffer, setSelectedOffer] = useState<JobOffer | null>(null);
  const [detailOffer, setDetailOffer] = useState<{ offer: JobOffer; number: string } | null>(null);
  const [isPaginationExpanded, setIsPaginationExpanded] = useState(false);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [pageDirection, setPageDirection] = useState(1);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  // Fichiers réellement transmis au serveur (CV et lettre, facultatifs) et consentement.
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [letterFile, setLetterFile] = useState<File | null>(null);
  const [letterName, setLetterName] = useState('');
  const [consent, setConsent] = useState(false);
  // Jeton du CAPTCHA discret (vide tant qu'il n'est pas configuré).
  const [captchaToken, setCaptchaToken] = useState('');

  const totalOffers = jobOffersData.length;
  const totalPages = Math.max(1, Math.ceil(totalOffers / OFFERS_PER_PAGE));
  const safePageIndex = Math.min(currentPageIndex, totalPages - 1);
  const visibleOffers = isPaginationExpanded
    ? jobOffersData.slice(
        safePageIndex * OFFERS_PER_PAGE,
        safePageIndex * OFFERS_PER_PAGE + OFFERS_PER_PAGE
      )
    : jobOffersData.slice(0, OFFERS_PER_PAGE);

  const handleExpandOffers = () => {
    setPageDirection(1);
    setCurrentPageIndex(totalPages > 1 ? 1 : 0);
    setIsPaginationExpanded(true);
  };

  const handleGoToOfferPage = (targetPage: number) => {
    if (targetPage < 0 || targetPage >= totalPages || targetPage === safePageIndex) return;
    setPageDirection(targetPage > safePageIndex ? 1 : -1);
    setCurrentPageIndex(targetPage);
  };

  const handleCollapseOffers = () => {
    setPageDirection(-1);
    setCurrentPageIndex(0);
    setIsPaginationExpanded(false);
  };

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: 'Côte d’Ivoire',
    trade: 'Conducteur de travaux / Chef de chantier',
    availability: 'Immédiate',
    experienceYears: '3 à 5 ans',
    message: '',
    fileName: '',
    botTrap: '',
  });

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleApplyToOffer = (offer: JobOffer) => {
    setSelectedOffer(offer);
    updateField('trade', offer.title);
    const element = document.getElementById('candidature-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const pickFile = (
    file: File | undefined,
    label: string,
    onValid: (file: File | null, name: string) => void,
    input: HTMLInputElement
  ) => {
    if (!file) return;
    const problem = checkFileBeforeUpload(file, {
      label,
      accepted: APPLICATION_ATTACHMENT_KINDS,
      maxBytes: MAX_APPLICATION_FILE_BYTES,
    });
    if (problem) {
      setErrorMessage(problem);
      onValid(null, '');
      input.value = '';
      return;
    }
    setErrorMessage('');
    onValid(file, file.name);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
      setErrorMessage('Merci de renseigner tous les champs obligatoires (*).');
      return;
    }
    if (!consent) {
      setErrorMessage('Merci d’accepter le traitement de vos données pour transmettre votre candidature.');
      return;
    }

    // Envoi réel : la confirmation ne s'affiche qu'après l'enregistrement
    // de la candidature et de ses pièces jointes côté serveur.
    const payload = new FormData();
    payload.set('firstName', formData.firstName);
    payload.set('lastName', formData.lastName);
    payload.set('email', formData.email);
    payload.set('phone', formData.phone);
    payload.set('country', formData.country);
    payload.set('trade', formData.trade);
    payload.set('availability', formData.availability);
    payload.set('experienceYears', formData.experienceYears);
    payload.set('message', formData.message);
    payload.set('website', formData.botTrap);
    payload.set('cf-turnstile-response', captchaToken);
    payload.set('consent', 'on');
    if (selectedOffer) payload.set('offerId', selectedOffer.id);
    if (cvFile) payload.set('cv', cvFile);
    if (letterFile) payload.set('lettre', letterFile);

    setSubmitting(true);
    try {
      const result = await submitApplication(null, payload);
      if (result?.status === 'success') {
        setFormSubmitted(true);
      } else {
        setErrorMessage(result?.message ?? 'La transmission a échoué. Réessayez.');
      }
    } catch {
      setErrorMessage(
        'La transmission a échoué (connexion interrompue ou fichiers trop volumineux). Votre candidature n’a pas été enregistrée : réessayez.'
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
        {/* Fullscreen Background Video - Teams & Engineering Works */}
        <div className="absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">
          <HeroVideo src="/videos/carrieres-equipe-terrain.mp4" poster="/videos/carrieres-equipe-terrain_poster.jpg" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/40" />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center py-12 md:py-16">
          <div className="max-w-3xl space-y-5">
            {/* Ultra-short Kicker */}
            <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-[#da8500]">
              TALENTS & CARRIÈRES
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display text-white tracking-tight leading-[1.08] drop-shadow-md">
              <TextReveal
                text="Façonnez les grands ouvrages du continent."
                shimmerWord="grands ouvrages"
              />
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed font-body max-w-2xl drop-shadow-sm">
              Rejoignez une communauté d’ingénieurs, conducteurs de travaux, agronomes et géomètres
              dédiés à l’exécution d’infrastructures de premier ordre en Côte d’Ivoire et au Sénégal.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#postes-ouverts"
                className="group btn-primary-ags inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-[#da8500] text-[#512a03] font-bold text-sm hover:bg-[#ea940e] active:scale-95 transition-all shadow-lg shadow-[#da8500]/30 cursor-pointer"
              >
                <span>Consulter les opportunités ouvertes</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>

              <a
                href="#candidature-form"
                className="group btn-secondary-ags inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-sm backdrop-blur-sm transition-all cursor-pointer"
              >
                <span>Déposer une candidature spontanée</span>
                <Upload className="w-4 h-4 text-[#da8500] transition-transform duration-300 group-hover:-translate-y-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Clean Signature Line - Citations preserved on the right, no clunky left text */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-end text-xs text-white/75 pb-2">
          <div className="italic font-display font-medium text-xs sm:text-sm text-white/85 text-right">
            « Faire grandir les compétences et bâtir l’autonomie technique du continent »
          </div>
        </div>
      </section>

      {/* SECTION 1: POURQUOI REJOINDRE AGS ? (L'EXPÉRIENCE AGS) */}
      <section className="py-16 md:py-24 bg-white border-b border-[#e6dfd5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Editorial Introduction */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mb-12 md:mb-16 space-y-3"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#da8500] font-body">
              L’expérience AGS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-[#512a03] tracking-tight leading-[1.12] [text-wrap:balance]">
              Bien plus qu’un emploi, une aventure professionnelle.
            </h2>
            <p className="text-sm sm:text-base text-[#4a3a2c] leading-relaxed font-body max-w-2xl pt-1">
              Rejoindre Africa Ground Systems, c’est participer à des projets ambitieux, développer ses compétences
              et contribuer à la transformation des infrastructures sportives et paysagères en Afrique.
            </p>
          </motion.div>

          {/* Three Horizontal Editorial Blocks (Vertical on Mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {EXPERIENCE_PILLARS.map((pillar, index) => {
              const IconComponent = pillar.icon;
              return (
                <motion.article
                  key={pillar.number}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.45,
                    delay: shouldReduceMotion ? 0 : index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative flex flex-col justify-between p-7 lg:p-8 rounded-2xl bg-[#faf8f5] border border-[#e6dfd5] hover:bg-white hover:border-[#da8500]/65 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                >
                  <div>
                    {/* Top Row: Representative Icon + Discrete Editorial Numbering */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white border border-[#e6dfd5] flex items-center justify-center text-[#da8500] group-hover:bg-[#512a03] group-hover:text-[#fff6e2] group-hover:border-[#512a03] group-hover:scale-105 transition-all duration-300 shadow-2xs">
                        <IconComponent className="w-5 h-5 transition-transform duration-300 group-hover:scale-105" />
                      </div>
                      <span
                        className="font-display text-2xl sm:text-3xl tabular-nums text-[#512a03]/20 group-hover:text-[#da8500] transition-colors duration-300 select-none"
                        aria-label={`Pilier ${pillar.number}`}
                      >
                        {pillar.number}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div className="mt-7 space-y-3">
                      <h3 className="text-xl font-display text-[#512a03] tracking-tight leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#4a3a2c] leading-relaxed font-body">
                        {pillar.description}
                      </p>
                    </div>
                  </div>

                  {/* Subtle Ochre Hairline Accent Reveal */}
                  <div className="mt-7 pt-4 border-t border-[#e6dfd5]/80">
                    <div className="h-[2px] w-full bg-[#e6dfd5]/60 overflow-hidden rounded-full">
                      <div className="h-full w-full bg-[#da8500] origin-left scale-x-[0.18] group-hover:scale-x-100 transition-transform duration-500 ease-out" />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: POSTES ACTUELLEMENT OUVERTS */}
      <section id="postes-ouverts" className="py-16 md:py-24 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Editorial Introduction */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12 pb-6 border-b border-[#e6dfd5]"
          >
            <div className="max-w-2xl space-y-2">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#da8500] font-body">
                Opportunités en cours
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-[#512a03] tracking-tight leading-[1.15]">
                Postes actuellement ouverts
              </h2>
              <p className="text-sm text-[#6b5f54] leading-relaxed font-body pt-0.5">
                Si aucun poste ne correspond exactement à votre profil, utilisez le formulaire de candidature spontanée ci-dessous.
              </p>
            </div>

            {jobOffersData.length > 0 && (
              <div className="text-xs font-bold uppercase tracking-wider text-[#512a03]/75 font-body tabular-nums whitespace-nowrap shrink-0">
                {jobOffersData.length}{' '}
                {jobOffersData.length > 1 ? 'postes ouverts' : 'poste ouvert'}
              </div>
            )}
          </motion.div>

          {/* Offers List or Empty State */}
          {totalOffers > 0 ? (
            <div className="space-y-8">
              <div className="overflow-hidden">
                <AnimatePresence mode="wait" initial={false} custom={pageDirection}>
                  <motion.div
                    key={isPaginationExpanded ? `page-${safePageIndex}` : 'initial-view'}
                    custom={pageDirection}
                    variants={{
                      enter: (dir: number) =>
                        shouldReduceMotion
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: dir >= 0 ? 32 : -32 },
                      center: { opacity: 1, x: 0 },
                      exit: (dir: number) =>
                        shouldReduceMotion
                          ? { opacity: 0, x: 0 }
                          : { opacity: 0, x: dir >= 0 ? -32 : 32 },
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.3,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="space-y-5"
                  >
                    {visibleOffers.map((offer, idx) => {
                      const globalIndex = (isPaginationExpanded ? safePageIndex * OFFERS_PER_PAGE : 0) + idx;
                      const offerNumber = String(globalIndex + 1).padStart(2, '0');
                      return (
                        <article
                          key={offer.id}
                          className="group p-6 sm:p-7 lg:p-8 rounded-2xl bg-white border border-[#e6dfd5] shadow-xs hover:border-[#da8500] hover:shadow-md transition-all duration-300 grid grid-cols-1 lg:grid-cols-[200px_1fr_auto] lg:items-center gap-6 lg:gap-8"
                        >
                          {/* ZONE 1 — Identification */}
                          <div className="flex flex-row lg:flex-col items-baseline lg:items-start justify-between lg:justify-start gap-2 lg:gap-1.5 pb-4 lg:pb-0 border-b lg:border-b-0 lg:border-r border-[#e6dfd5]/80 lg:pr-6">
                            <span className="text-xs font-bold uppercase tracking-widest text-[#da8500] tabular-nums font-body">
                              Offre {offerNumber}
                            </span>
                            {offer.department && (
                              <span className="text-sm font-bold text-[#512a03] font-body leading-snug">
                                {offer.department}
                              </span>
                            )}
                          </div>

                          {/* ZONE 2 — Informations principales */}
                          <div className="space-y-3 min-w-0">
                            <h3 className="text-xl sm:text-2xl font-display text-[#512a03] tracking-tight leading-snug">
                              <button
                                type="button"
                                onClick={() => setDetailOffer({ offer, number: offerNumber })}
                                className="text-left hover:text-[#da8500] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#da8500] rounded-sm"
                              >
                                {offer.title}
                              </button>
                            </h3>

                            {offer.description && (
                              <p className="text-sm text-[#4a3a2c] leading-relaxed font-body">
                                {offer.description}
                              </p>
                            )}

                            {/* Discreet typographic metadata line */}
                            {(offer.contractType || offer.experienceLevel || offer.location) && (
                              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 pt-1 text-xs text-[#6b5f54] font-body">
                                {offer.contractType && (
                                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#512a03]">
                                    <FileText className="w-3.5 h-3.5 text-[#da8500] shrink-0" />
                                    <span>{offer.contractType}</span>
                                  </span>
                                )}

                                {offer.contractType && offer.experienceLevel && (
                                  <span aria-hidden="true" className="text-[#da8500]">
                                    ·
                                  </span>
                                )}

                                {offer.experienceLevel && (
                                  <span className="inline-flex items-center gap-1.5">
                                    <Clock className="w-3.5 h-3.5 text-[#da8500] shrink-0" />
                                    <span>{offer.experienceLevel}</span>
                                  </span>
                                )}

                                {(offer.contractType || offer.experienceLevel) && offer.location && (
                                  <span aria-hidden="true" className="text-[#da8500]">
                                    ·
                                  </span>
                                )}

                                {offer.location && (
                                  <span className="inline-flex items-center gap-1.5">
                                    <MapPin className="w-3.5 h-3.5 text-[#da8500] shrink-0" />
                                    <span>{offer.location}</span>
                                  </span>
                                )}
                              </div>
                            )}
                          </div>

                          {/* ZONE 3 — Actions */}
                          <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 pt-2 lg:pt-0 border-t lg:border-t-0 border-[#e6dfd5]/60">
                            <button
                              type="button"
                              onClick={() => handleApplyToOffer(offer)}
                              className="group/apply btn-brown-ags w-full sm:w-auto lg:min-w-[205px] px-6 py-2.5 rounded-full text-[#512a03] hover:text-[#fff6e2] text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer whitespace-nowrap"
                            >
                              <span className="relative z-10">Postuler à cette offre</span>
                              <ArrowRight className="relative z-10 w-4 h-4 text-[#da8500] transition-transform duration-300 group-hover/apply:translate-x-1.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => setDetailOffer({ offer, number: offerNumber })}
                              className="btn-secondary-ags w-full sm:w-auto lg:min-w-[205px] px-5 py-2.5 rounded-full border border-[#e6dfd5] bg-[#faf8f5] text-[#512a03] hover:border-[#da8500] hover:bg-[#fff6e2]/70 text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                            >
                              <Eye className="w-3.5 h-3.5 text-[#da8500]" />
                              <span>Voir les détails</span>
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Pagination Controls (rendered ONLY when totalOffers > 3) */}
              {totalOffers > OFFERS_PER_PAGE && (
                <div className="pt-2">
                  {!isPaginationExpanded ? (
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={handleExpandOffers}
                        className="group btn-brown-ags px-8 py-3 rounded-full text-[#512a03] hover:text-[#fff6e2] text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2.5 shadow-xs cursor-pointer"
                      >
                        <span className="relative z-10">Voir plus</span>
                        <ArrowRight className="relative z-10 w-4 h-4 text-[#da8500] transition-transform duration-300 group-hover:translate-x-1.5" />
                      </button>
                    </div>
                  ) : (
                    <nav
                      aria-label="Pagination des offres d’emploi"
                      className="flex flex-col items-center gap-4 pt-4 border-t border-[#e6dfd5]"
                    >
                      <div className="w-full flex flex-wrap items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => handleGoToOfferPage(safePageIndex - 1)}
                          disabled={safePageIndex === 0}
                          className="btn-secondary-ags inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#e6dfd5] bg-white text-[#512a03] hover:border-[#da8500] hover:bg-[#fff6e2]/50 disabled:opacity-40 disabled:pointer-events-none text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <ArrowLeft className="w-3.5 h-3.5 text-[#da8500]" />
                          <span>Précédent</span>
                        </button>

                        <div className="flex flex-wrap items-center justify-center gap-3">
                          <span className="text-xs font-bold tracking-widest text-[#512a03] tabular-nums font-body px-2">
                            {String(safePageIndex + 1).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
                          </span>

                          <div className="flex items-center gap-1.5" role="group" aria-label="Accès direct aux vues">
                            {Array.from({ length: totalPages }).map((_, idx) => {
                              const isCurrent = idx === safePageIndex;
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => handleGoToOfferPage(idx)}
                                  aria-label={`Afficher la vue ${idx + 1} sur ${totalPages}`}
                                  aria-current={isCurrent ? 'page' : undefined}
                                  className={`h-8 min-w-[32px] px-2 rounded-full text-xs font-bold tabular-nums transition-all cursor-pointer ${
                                    isCurrent
                                      ? 'bg-[#512a03] text-[#fff6e2] shadow-xs'
                                      : 'bg-white border border-[#e6dfd5] text-[#512a03]/70 hover:border-[#da8500] hover:text-[#512a03]'
                                  }`}
                                >
                                  {String(idx + 1).padStart(2, '0')}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleGoToOfferPage(safePageIndex + 1)}
                          disabled={safePageIndex >= totalPages - 1}
                          className="btn-secondary-ags inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#e6dfd5] bg-white text-[#512a03] hover:border-[#da8500] hover:bg-[#fff6e2]/50 disabled:opacity-40 disabled:pointer-events-none text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>Suivant</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#da8500]" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={handleCollapseOffers}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6b5f54] hover:text-[#512a03] transition-colors cursor-pointer py-1"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-[#da8500]" />
                        <span>Revenir à la présentation initiale</span>
                      </button>
                    </nav>
                  )}
                </div>
              )}
            </div>
          ) : (
            /* Empty State when no positions are currently open */
            <div className="max-w-2xl mx-auto text-center p-8 sm:p-12 rounded-2xl bg-white border border-[#e6dfd5] shadow-xs space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-[#faf8f5] border border-[#e6dfd5] flex items-center justify-center mx-auto text-[#da8500]">
                <Briefcase className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-display text-[#512a03] tracking-tight">
                  Aucune opportunité disponible pour le moment.
                </h3>
                <p className="text-sm text-[#4a3a2c] leading-relaxed font-body max-w-lg mx-auto">
                  Nos équipes ne recrutent pas actuellement sur ces postes. Vous pouvez néanmoins nous
                  transmettre une candidature spontanée pour rejoindre notre vivier de talents.
                </p>
              </div>
              <div className="pt-2">
                <a
                  href="#candidature-form"
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.getElementById('candidature-form');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="group btn-brown-ags inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-[#512a03] hover:text-[#fff6e2] text-xs font-bold uppercase tracking-wider transition-all shadow-xs cursor-pointer"
                >
                  <span className="relative z-10">DÉPOSER UNE CANDIDATURE</span>
                  <ArrowRight className="relative z-10 w-4 h-4 text-[#da8500] transition-transform duration-300 group-hover:translate-x-1.5" />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: CANDIDATURE SPONTANÉE — COMPOSITION ÉDITORIALE & FORMULAIRE */}
      <section id="candidature-form" className="py-16 md:py-24 bg-[#f2eee9] border-t border-[#e6dfd5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start">
            {/* Partie gauche : Contenu éditorial complémentaire (sans répétition des sections précédentes) */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 lg:sticky lg:top-[calc(var(--header-h)+2.75rem)] space-y-6"
            >
              <div className="space-y-3">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#da8500] font-body">
                  Votre profil nous intéresse
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-[#512a03] tracking-tight leading-[1.12] [text-wrap:balance]">
                  Et si votre prochain défi commençait ici ?
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#4a3a2c] leading-relaxed font-body">
                <p>
                  Vous souhaitez nous faire découvrir votre parcours et vos compétences ? Présentez-nous votre
                  profil à travers notre formulaire de candidature spontanée. Chaque parcours est unique :
                  prenez le temps de nous parler de votre expérience, de vos qualifications et de ce que vous
                  pourriez apporter à nos équipes.
                </p>
                <p className="text-sm text-[#6b5f54]">
                  Prenez soin de renseigner les informations demandées et de joindre les documents nécessaires
                  à la présentation de votre candidature.
                </p>
              </div>

              {/* Détail visuel architectural & repères pratiques de préparation */}
              <div className="pt-6 border-t border-[#512a03]/15 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#512a03] font-body">
                    Préparer votre dossier
                  </span>
                  <BrandMotifUnit color="#512a03" accentColor="#da8500" width={46} height={16} />
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-[#4a3a2c] font-body">
                  <li className="flex items-baseline gap-2.5">
                    <span className="font-display text-sm text-[#da8500] tabular-nums shrink-0">01</span>
                    <span>Indiquez votre spécialité métier, votre pays de résidence et votre disponibilité.</span>
                  </li>
                  <li className="flex items-baseline gap-2.5">
                    <span className="font-display text-sm text-[#da8500] tabular-nums shrink-0">02</span>
                    <span>Joignez un CV à jour (PDF, DOC ou DOCX) et précisez vos expériences terrain marquantes.</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Partie droite : Formulaire existant strictement préservé */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-[#e6dfd5] shadow-sm p-6 sm:p-10 relative overflow-hidden">
                <BrandPatternWatermark className="top-0 right-0 w-80 h-80 text-[#da8500]/5" />
            {formSubmitted ? (
              <div className="py-12 text-center space-y-4 relative z-10">
                <div className="w-16 h-16 rounded-full bg-[#da8500]/15 text-[#da8500] flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-display font-bold text-[#512a03]">
                  Candidature bien reçue !
                </h3>
                <p className="text-sm text-[#4a3a2c] max-w-md mx-auto leading-relaxed font-body">
                  Merci <strong>{formData.firstName}</strong> pour votre intérêt envers Africa Ground Systems.
                  Notre équipe des ressources humaines examinera votre profil avec attention et vous recontactera.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({
                        firstName: '',
                        lastName: '',
                        email: '',
                        phone: '',
                        country: 'Côte d’Ivoire',
                        trade: 'Conducteur de travaux / Chef de chantier',
                        availability: 'Immédiate',
                        experienceYears: '3 à 5 ans',
                        message: '',
                        fileName: '',
                        botTrap: '',
                      });
                      setCvFile(null);
                      setLetterFile(null);
                      setLetterName('');
                      setConsent(false);
                    }}
                    className="group btn-brown-ags px-7 py-3 rounded-full text-[#512a03] hover:text-[#fff6e2] text-xs font-bold transition-all shadow-md cursor-pointer"
                  >
                    <span className="relative z-10">Envoyer une autre candidature</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="border-b border-[#e6dfd5] pb-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#da8500]">
                    Formulaire de Recrutement Dédié
                  </span>
                  <h3 className="text-2xl font-display font-bold text-[#512a03] mt-1">
                    {selectedOffer ? `Postuler pour : ${selectedOffer.title}` : 'Candidature spontanée'}
                  </h3>
                  <p className="text-xs text-[#6b5f54] mt-1 font-body">
                    Les champs marqués d’un astérisque (*) sont obligatoires.
                  </p>
                </div>

                {/* Honeypot field */}
                <input
                  type="text"
                  name="website"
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
                      placeholder="Ex: Kwame"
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
                      placeholder="Ex: Touré"
                      className="form-control-ags w-full px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                      Adresse e-mail *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="kwame.toure@example.com"
                      className="form-control-ags w-full px-4 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+225 07 00 00 00 00"
                      className="form-control-ags w-full px-4 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                      Pays de résidence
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
                      <option>Mali</option>
                      <option>Autre pays africain</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                      Métier / Discipline
                    </label>
                    <select
                      value={formData.trade}
                      onChange={(e) => updateField('trade', e.target.value)}
                      className="form-control-ags w-full px-3.5 py-2.5 text-sm cursor-pointer"
                    >
                      {tradeCategories.map((trade, i) => (
                        <option key={i} value={trade}>
                          {trade}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                      Disponibilité
                    </label>
                    <select
                      value={formData.availability}
                      onChange={(e) => updateField('availability', e.target.value)}
                      className="form-control-ags w-full px-3.5 py-2.5 text-sm cursor-pointer"
                    >
                      <option>Immédiate</option>
                      <option>Sous 1 mois</option>
                      <option>Sous 3 mois</option>
                    </select>
                  </div>
                </div>

                {/* CV File Upload */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                    Curriculum Vitae (PDF, DOCX)
                  </label>
                  <div className="relative border-2 border-dashed border-[#e6dfd5] hover:border-[#da8500] rounded-xl p-4 bg-[#faf8f5] text-center transition-colors">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) =>
                        pickFile(e.target.files?.[0], 'Le CV', (file, name) => {
                          setCvFile(file);
                          updateField('fileName', name);
                        }, e.target)
                      }
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="flex flex-col items-center justify-center gap-1.5 pointer-events-none">
                      <Upload className="w-5 h-5 text-[#da8500]" />
                      <span className="text-xs font-bold text-[#512a03]">
                        {formData.fileName ? formData.fileName : 'Cliquez pour sélectionner votre CV (max 5 Mo)'}
                      </span>
                      <span className="text-[11px] text-[#6b5f54]">
                        Formats acceptés : PDF, DOC, DOCX
                      </span>
                    </div>
                  </div>
                </div>

                {/* Lettre de motivation (facultative) — même présentation que le champ CV */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                    Lettre de motivation (PDF, DOCX — facultative)
                  </label>
                  <div className="relative border-2 border-dashed border-[#e6dfd5] hover:border-[#da8500] rounded-xl p-4 bg-[#faf8f5] text-center transition-colors">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      aria-label="Lettre de motivation (facultative)"
                      onChange={(e) =>
                        pickFile(e.target.files?.[0], 'La lettre de motivation', (file, name) => {
                          setLetterFile(file);
                          setLetterName(name);
                        }, e.target)
                      }
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="flex flex-col items-center justify-center gap-1.5 pointer-events-none">
                      <Upload className="w-5 h-5 text-[#da8500]" />
                      <span className="text-xs font-bold text-[#512a03]">
                        {letterName ? letterName : 'Cliquez pour sélectionner votre lettre (max 5 Mo)'}
                      </span>
                      <span className="text-[11px] text-[#6b5f54]">
                        Formats acceptés : PDF, DOC, DOCX
                      </span>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#512a03] mb-1.5 font-display">
                    Message ou lettre de motivation (facultatif)
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Présentez brièvement vos réalisations, chantiers précédents et motivations à rejoindre AGS..."
                    className="form-control-ags w-full px-4 py-2.5 text-sm"
                  />
                </div>

                {/* Consentement obligatoire — texte et mention à valider par AGS (lib/privacy-config.ts) */}
                <div className="space-y-1.5">
                  <label className="flex items-start gap-3 text-xs sm:text-sm text-[#4a3a2c] font-body cursor-pointer">
                    <input
                      type="checkbox"
                      name="consent"
                      required
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (e.target.checked) setErrorMessage('');
                      }}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#da8500] cursor-pointer"
                    />
                    <span>
                      {privacyConfig.consentLabel} <span className="text-[#da8500]">*</span>
                    </span>
                  </label>
                  {privacyConfig.applicationNotice && (
                    <p className="pl-7 text-[11px] text-[#6b5f54] font-body leading-relaxed">
                      {privacyConfig.applicationNotice}
                    </p>
                  )}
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
                  className="group btn-brown-ags w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-[#512a03] hover:text-[#fff6e2] text-sm font-bold transition-all shadow-md cursor-pointer disabled:opacity-50"
                >
                  <Send className="relative z-10 w-4 h-4 text-[#da8500] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  <span className="relative z-10">{submitting ? 'Transmission en cours...' : 'Transmettre ma candidature à AGS'}</span>
                </button>
              </form>
            )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CTA FINAL INSTITUTIONNEL — DÉCOUVRIR AGS (À PROPOS) */}
      <section className="relative py-12 sm:py-14 md:py-16 bg-[#512A03] text-[#FFF6E2] overflow-hidden border-t border-[#da8500]/30">
        <BrandPatternWatermark color="#da8500" opacity={0.045} />

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4"
        >
          <div className="text-xs font-bold uppercase tracking-[0.24em] text-[#da8500] font-body">
            Africa Ground Systems
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display text-[#FFF6E2] tracking-tight leading-[1.15] [text-wrap:balance]">
            Construire aujourd’hui les infrastructures qui façonneront demain.
          </h2>

          <p className="text-sm md:text-base text-[#FFF6E2]/80 max-w-xl mx-auto leading-relaxed font-body">
            Découvrez notre vision, notre savoir-faire et les engagements qui guident chacune de nos
            réalisations à travers l’Afrique.
          </p>

          <div className="pt-1.5 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('a-propos')}
              className="group btn-primary-ags inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#DA8500] hover:bg-[#ea940e] text-[#512A03] font-bold text-xs sm:text-sm tracking-wider uppercase transition-all shadow-lg shadow-[#da8500]/25 cursor-pointer font-body active:scale-95"
            >
              <span>DÉCOUVRIR AGS</span>
              <ArrowUpRight className="w-4 h-4 text-[#512A03] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Job Offer Detail Modal */}
      <JobOfferModal
        offer={detailOffer?.offer ?? null}
        offerNumber={detailOffer?.number}
        onClose={() => setDetailOffer(null)}
        onApply={handleApplyToOffer}
      />
    </div>
  );
}
